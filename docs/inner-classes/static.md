---
title: 静态内部类
description: 不依附外部对象时，访问规则怎样变化
prev:
  text: 成员内部类与外部对象
  link: /inner-classes/member
next:
  text: 匿名子类与匿名实现类
  link: /inner-classes/anonymous
---
<ReadingTools chapter="内部类" chapterLink="/inner-classes/" />

# 静态内部类

静态内部类用 `static` 修饰，创建它不需要一个外部类对象。

<SourceCode id="inner-static-outer" />
<SourceCode id="inner-static-demo" />

`new Outer.Inner()` 就能创建。`Inner.show()` 可以直接读 `Outer.name` 这样的静态成员；不能直接读 `Outer.age`，因为没有自动关联的 `Outer` 实例。要读某个对象的年龄，必须先取得那个具体对象，再通过合适的访问方式读取。

| 问题 | 成员内部类 | 静态内部类 |
| --- | --- | --- |
| 创建 | `outer.new Inner()` | `new Outer.Inner()` |
| 自动关联外部对象 | 有 | 没有 |
| 直接访问外部实例成员 | 可以 | 不可以 |
| 使用 `Outer.this` | 可以 | 不可以 |

静态内部类仍然是一个类，只是被放在 `Outer` 的命名空间里；它不是某个 `Outer` 对象的一部分。

---
依据：`notes/07内部类.md` 与对应 Java 源码。[下载原笔记](/notes/inner-classes.md){download} · [返回本章目录](/inner-classes/)
