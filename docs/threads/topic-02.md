---
title: 共享数据与加锁
description: 锁对象、同步方法和 Lock
prev:
  text: 线程创建与常用 API
  link: /threads/topic-01
next:
  text: 线程池
  link: /threads/topic-03
---
<ReadingTools chapter="线程与线程池" chapterLink="/threads/" />

# 共享数据与加锁

## 4.线程安全：共享账户取款

`demo3threadsafe` 中，两条 `DrawThread` 共用同一个 `Account acc`，账户有 10 万，每人尝试取 10 万。

如果没有同步，可能出现这样的交错：小明判断余额足够 → 小红也判断余额足够 → 两个人都执行扣款。**检查余额与扣款不是自动不可分割的一步**，因此可能重复取款、余额为负或出现其他错误结果。偶尔运行正常，也不能证明代码线程安全。

解决思路：把“判断余额 → 扣款 → 展示本次结果”放到同一段受锁保护的代码中，让操作同一账户的线程依次进入。

## 5.同步代码块与锁对象

`demo4synchronized_code` 使用：

```java
public void drawMoney(double amount) {
    synchronized (this) {
        if (this.money >= amount) {
            this.money -= amount;
        }
    }
}
```

同一时间，只有一个线程能持有同一对象的监视器锁。离开同步代码块时会自动释放锁，包括抛异常离开时；随后取得同一把锁的线程能看到之前受保护的修改。

### 为什么实例方法常用 `this`

`this` 是当前账户对象。两个人调用同一个 `acc.drawMoney()`，`this` 就是同一个 `acc`，使用同一把锁。不同账户是不同对象，可以分别处理取款。

**关键是锁对象相同，不是代码看起来相同。** 不能在方法里每次 `new Object()` 作为锁，否则每次拿的是不同锁。锁也不会自动保护对象所有操作：其他读写共享数据的路径，仍需遵守相同的同步规则。

你之前写的 `synchronized ("")` 也能起作用，因为字符串字面量对应共享的对象；但不同账户甚至其他代码都可能争抢这个锁，所以此例用 `this` 更合适。`ThreadDemo1` 注释里保留的负余额输出，是无锁时的例子。

### 静态数据可以使用 `类名.class`

静态方法没有 `this`。如果保护的是整个类共享的静态数据，可以用代表该类的 `Account.class` 对象作为锁：

```java
synchronized (Account.class) {
    // 操作所有账户共享的静态数据
}
```

`this` 与 `Account.class` 是两把不同的锁，不能用它们分别保护同一份数据，并期待相互排斥。

## 6.同步方法

`demo5synchronized_method` 直接在方法上加 `synchronized`：

```java
public synchronized void drawMoney(double money) {
    // 判断余额并扣款
}
```

| 写法 | 锁对象 |
| --- | --- |
| 实例同步方法 | 当前对象 `this` |
| 静态同步方法 | 当前类的 `类名.class` 对象 |
| 同步代码块 | 括号中指定的对象 |

同步方法写法简洁，保护整个方法；同步代码块可以只保护真正需要同步的部分。

## 7.`Lock`：显式上锁与解锁

`demo6lock` 在每个 `Account` 对象里保存一把 `ReentrantLock`：

```java
private final Lock lock = new ReentrantLock();

public void drawMoney(double amount) {
    lock.lock();
    try {
        if (this.money >= amount) {
            this.money -= amount;
        }
    } finally {
        lock.unlock();
    }
}
```

`lock()` 获取锁，`unlock()` 释放锁。解锁必须放进 `finally`，防止扣款代码发生异常时一直占着锁。`final` 防止锁字段被重新赋值，让同一账户始终使用同一把锁；**真正实现同步的是加锁操作，单独写 `final` 不会让余额线程安全**。

三种写法都能解决当前共享账户的取款问题：同步代码块、同步方法自动释放锁；`Lock` 需要显式释放。它们都不意味着线程一定按启动顺序获得锁。

### 对照自己的源码

<SourceCode id="threads-02" />

---
依据：`notes/16线程.md` 与对应练习源码。[下载原笔记](/notes/threads.md){download} · [返回本章目录](/threads/)
