---
title: 线程创建与常用 API
description: Runnable、Callable、start 与 join
prev:
  text: 本章导读
  link: /threads/
next:
  text: 共享数据与加锁
  link: /threads/topic-02
---
<ReadingTools chapter="线程与线程池" chapterLink="/threads/" />

# 线程创建与常用 API

## 1.线程是什么

进程可以理解为正在运行的程序，线程是进程内执行代码的一条路径。`main()` 由主线程执行；调用 `start()` 启动新线程后，主线程和新线程可以各自执行任务。

多个线程可能交替执行，也可能在多个 CPU 核心上同时执行。**启动顺序不等于执行完成顺序**，控制台输出先后可能每次不同。取款示例中的小明、小红是同一个进程中的两个线程。

## 2.三种创建方式

| 示例 | 方式 | 任务方法 | 特点 |
| --- | --- | --- | --- |
| `ThreadDemo1` | 继承 `Thread` | 重写 `run()` | 直接创建子类对象再 `start()`；占用单继承的位置 |
| `ThreadDemo2` | 实现 `Runnable`，交给 `Thread` | 重写 `run()` | 任务与线程分开，任务类还可以继承其他类 |
| `ThreadDemo3` | 实现 `Callable<T>`，用 `FutureTask<T>` 包装后交给 `Thread` | 重写 `call()` | 可以返回结果，并声明受检异常 |

`run()` 是任务内容，**`start()` 才会启动新线程**。直接调用 `run()`，只是当前线程执行一次普通方法。同一个 `Thread` 对象只能启动一次。

`Runnable` 也可以用 Lambda 表示：

```java
Runnable task = () -> System.out.println("子线程执行任务");
Thread thread = new Thread(task);
thread.start();
```

### `Callable` 与结果接收

```java
Callable<Integer> task = () -> {
    int sum = 0;
    for (int i = 1; i <= 100; i++) sum += i;
    return sum;
};
FutureTask<Integer> future = new FutureTask<>(task);
new Thread(future).start();
Integer result = future.get(); // 需要处理或声明相关受检异常
```

`Callable` 不能直接传给 `Thread`；`FutureTask` 同时承担可执行任务和保存结果的作用。调用 `get()` 时，如果任务没完成，**调用者会等待**；已经完成则直接取得结果。

你的示例先启动两个求和线程，再依次 `get()`：等待第一个结果时，第二个任务仍可继续执行。按顺序取得结果，不代表两个任务按顺序运行。

## 3.常用线程 API

| API | 作用 |
| --- | --- |
| `start()` | 启动新线程，执行任务 |
| `getName()` / `setName(name)` | 获取 / 设置线程名称 |
| `Thread.currentThread()` | 获取当前正在执行这段代码的线程 |
| `Thread.sleep(毫秒)` | 让当前线程暂停一段时间，不释放已持有的锁 |
| `t.join()` | 让当前线程等待 `t` 执行结束 |

`sleep()` 是静态方法，影响的是**当前执行线程**。`sleep(1000)` 表示暂停约一秒，之后何时继续运行仍由调度决定。`sleep()` 和 `join()` 都可能抛出 `InterruptedException`，需要处理或声明。

`ThreadAPIDemo3` 中，主线程输出 `1` 后执行 `t1.join()`，因此主线程的 `2`～`5` 要等 `t1` 结束后才能输出。`join()` 不是强行让目标线程“插队”，也不保证它比其他所有线程先运行；如果 `t1` 已结束，调用会直接返回。

**读 `t.join()` 时要分清两个角色：当前执行这句代码的线程负责等待，`t` 是被等待结束的线程。** 在 `main()` 中调用时，主线程暂停等待，`t` 继续运行。`sleep(1000)` 等一段时间，`t.join()` 等目标线程完成；主线程等待不会暂停其他已启动的线程。

### 对照自己的源码

<SourceCode id="threads-01" />

---
依据：`notes/16线程.md` 与对应练习源码。[下载原笔记](/notes/threads.md){download} · [返回本章目录](/threads/)
