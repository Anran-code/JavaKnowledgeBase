---
title: 匿名子类与匿名实现类
description: 只用一次的实现可以当场创建
prev:
  text: 静态内部类
  link: /inner-classes/static
next:
  text: 事件监听与排序比较器
  link: /inner-classes/callbacks
---
<ReadingTools chapter="内部类" chapterLink="/inner-classes/" />

# 匿名子类与匿名实现类

匿名内部类没有显式类名，语法一边定义子类或实现类，一边创建它的对象。它适合局部、一次性的实现。

## 继承抽象类

<SourceCode id="inner-animal" />
<SourceCode id="inner-anon-animal" />

`new Animal() { ... }` **不是直接创建抽象 Animal 对象**，而是创建它的匿名子类对象。这个子类实现了 `cry()`，因此可以赋给 `Animal` 引用。

## 实现接口并传参

<SourceCode id="inner-anon-interface" />

`new Swim() { ... }` 临时生成接口实现类对象。`start(Swim s)` 只知道有 `swimming()`，运行时执行传入对象的实现。这又是一次接口多态。

有名字的 `Student`、`Teacher` 也实现了 `Swim`，适合需要复用或添加更多状态的场景；只用一次的短实现放在调用处更直观。

---
依据：`notes/07内部类.md` 与对应 Java 源码。[下载原笔记](/notes/inner-classes.md){download} · [返回本章目录](/inner-classes/)
