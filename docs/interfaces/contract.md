---
title: 接口定义与常量
description: interface、抽象方法和实现类的基本写法
prev:
  text: 本章导读
  link: /interfaces/
next:
  text: 实现多个接口
  link: /interfaces/implementation
---
<ReadingTools chapter="接口" chapterLink="/interfaces/" />

# 接口定义与常量

接口先声明一组可调用的方法；普通实现类再写出方法体。它描述的是对象提供的**能力**。

## 你的第一个接口 A

<SourceCode id="iface-a" />

`run()` 与 `run1()` 都是抽象方法，默认带 `public abstract`。`SCHOOL_NAME` 默认带 `public static final`，调用时使用 `A.SCHOOL_NAME`。常量不宜被当作每个对象各自的状态。

接口本身不能 `new A()`。要执行行为，需要创建实现类对象；接口可以放在变量声明、方法参数、返回值的位置。

```java
A runner = new C(); // C 是本练习中的实现类
runner.run();        // 编译时检查 A，运行时执行 C.run()
```

这里的 `C` 定义在 `interface1/Test.java` 中。接口规定“有这个方法”，并不规定具体打印什么。

---
依据：`notes/05接口.md` 与 `08-interface` 的实际源码。[下载原笔记](/notes/interfaces.md){download} · [返回本章目录](/interfaces/)
