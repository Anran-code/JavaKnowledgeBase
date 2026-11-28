---
title: 成员内部类与外部对象
description: 先有外部类对象，再创建依附它的内部类
prev:
  text: 本章导读
  link: /inner-classes/
next:
  text: 静态内部类
  link: /inner-classes/static
---
<ReadingTools chapter="内部类" chapterLink="/inner-classes/" />

# 成员内部类与外部对象

成员内部类定义在类的成员位置，没有 `static`。它的对象依附某个外部类对象。

<SourceCode id="inner-outer" />
<SourceCode id="inner-member-demo" />

`Outer.Inner oi = new Outer().new Inner()` 先创建 `Outer`，再在这个对象上创建 `Inner`。内部类方法能直接访问所依附外部对象的实例成员，也能通过 `Outer.this` 明确取得该外部对象。

## 三个同名变量分别是谁？

<SourceCode id="inner-heart" />

`People.Heart.show()` 里的 `heartBeat` 有三层：

| 写法 | 读取值 | 所属位置 |
| --- | --- | --- |
| `heartBeat` | 300 | `show()` 局部变量 |
| `this.heartBeat` | 200 | 当前 Heart 对象 |
| `People.this.heartBeat` | 100 | 依附的 People 对象 |

平时不必故意取相同名字；这里的练习是为了看清 `this` 与 `外部类名.this` 指向的不同对象。

---
依据：`notes/07内部类.md` 与对应 Java 源码。[下载原笔记](/notes/inner-classes.md){download} · [返回本章目录](/inner-classes/)
