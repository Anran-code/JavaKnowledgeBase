---
title: 本章总结与自测
description: 把继承、重写、多态和抽象串起来
prev:
  text: 抽象类与模板方法
  link: /advanced-oop/abstract
next:
  text: 下一章：接口
  link: /chapters/interfaces
---
<ReadingTools chapter="高级面向对象" chapterLink="/advanced-oop/" />

# 本章总结与自测

这一章从“一个类的对象”延伸到“多个相关类怎样共用、怎样变化”。

## 概念连起来看

| 概念 | 一句话作用 | 练习 |
| --- | --- | --- |
| 继承 | 子类沿用父类可访问的能力 | Teacher extends People |
| super / this | 串接父类与本类构造过程 | Teacher、Student |
| 重写 | 子类提供已有实例方法的新版本 | Dog.cry、Wolf.run |
| 多态 | 同一父类引用调用不同实际对象 | go(Animal) |
| final | 限制重写、继承或变量重新赋值 | FinalDemo |
| 单例 | 控制获取实例的入口 | A、B |
| 枚举 | 限定可选值 | Direction |
| 抽象类 | 共享结构并要求子类实现方法 | Animal、Dog |

## 合上笔记想一想

<details><summary>Animal a = new Wolf()，a.run() 与 a.name 分别按哪个类型决定？</summary>

`run()` 是重写的实例方法，运行时按 Wolf；字段 `name` 按左边 Animal 类型。

</details>

<details><summary>父类只写了有参构造方法，子类省略 super(...) 会怎样？</summary>

编译器尝试补 `super()`，但父类没有无参构造方法，会编译失败。子类要在构造方法第一句调用匹配的父类构造方法。

</details>

<details><summary>为什么 Card 的空 consume() 值得回看？</summary>

调用 Card 本身的消费方法不会做事。若要求每种卡都必须实现消费规则，学完抽象类后可以将该方法设计为抽象方法。

</details>

[下一章：接口](/chapters/interfaces)会把“规定能力”从单一父类继承中进一步拆出来，继续联系多态。

---
依据：`notes/04高级面向对象.md` 与 `06-advanced-oop`、`07-more-advanced-oop` 实际源码。[下载原笔记](/notes/advanced-oop.md){download} · [返回本章目录](/advanced-oop/)
