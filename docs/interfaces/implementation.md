---
title: 实现多个接口
description: 一个类怎样同时完成多套行为规范
prev:
  text: 接口定义与常量
  link: /interfaces/contract
next:
  text: 接口类型与多态
  link: /interfaces/polymorphism
---
<ReadingTools chapter="接口" chapterLink="/interfaces/" />

# 实现多个接口

一个类只能直接继承一个父类，但可以 `implements` 多个接口。每套接口的抽象方法都要得到实现。

<SourceCode id="iface-b" />
<SourceCode id="iface-impl" />

源码中的 `C implements A, B`，所以它实现了 `run()`、`run1()`、`play()` 三个方法。`@Override` 帮编译器检查方法签名。实现接口的 public 抽象方法时，不能把访问权限缩小。

如果类暂时没有实现全部抽象方法，这个类本身必须声明为 `abstract`。同一个方法签名若被多个接口共同要求，写一份兼容的实现即可。

接口像可装配的能力模块，但 `implements` 不会自动生成业务逻辑：具体行为仍由实现类负责。

---
依据：`notes/05接口.md` 与 `08-interface` 的实际源码。[下载原笔记](/notes/interfaces.md){download} · [返回本章目录](/interfaces/)
