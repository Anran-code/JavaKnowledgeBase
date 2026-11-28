---
title: final 与单例
description: 不可重写、引用固定，以及唯一实例
prev:
  text: 银行卡练习复盘
  link: /advanced-oop/cards
next:
  text: 枚举与固定选项
  link: /advanced-oop/enums
---
<ReadingTools chapter="高级面向对象" chapterLink="/advanced-oop/" />

# final 与单例

`final` 限制修改或继承；单例模式控制对象创建数量。这是两个不同的主题，都在 `07-more-advanced-oop` 中练习。

## final 固定的是什么？

<SourceCode id="adv-final" />

| 用法 | 效果 |
| --- | --- |
| `final class A` | 类不能被继承 |
| `final void show()` | 子类不能重写方法 |
| `final double PI` | 变量只能赋值一次 |
| `final int[] arr` | 引用不能指向新数组，但元素仍能修改 |

公共常量通常用 `public static final`，并用大写下划线命名。`final` 修饰引用不等于对象本身不可变。

## 饿汉与懒汉单例

<SourceCode id="adv-single-a" />
<SourceCode id="adv-single-b" />

两者都私有化构造方法，并通过 `getInstance()` 给外部同一个实例。A 在类初始化时创建；B 第一次调用时才创建。

```java
A first = A.getInstance();
A second = A.getInstance();
System.out.println(first == second); // true
```

当前 B 的 `if (b == null) b = new B();` 没有同步控制：多个线程同时首次调用时可能各自创建对象，因此它只适合作为单线程版练习。单例保证的是获取入口返回同一实例，不应把它理解为“全程序只有这一个对象”或自动具备线程安全。

---
依据：`notes/04高级面向对象.md` 与 `06-advanced-oop`、`07-more-advanced-oop` 实际源码。[下载原笔记](/notes/advanced-oop.md){download} · [返回本章目录](/advanced-oop/)
