---
title: 内部类的选择与回顾
description: 比较四种写法并衔接 Lambda
prev:
  text: 宠物训练综合练习
  link: /inner-classes/pets
next:
  text: 下一章：函数式编程
  link: /functional/
---
<ReadingTools chapter="内部类" chapterLink="/inner-classes/" />

# 内部类的选择与回顾

| 写法 | 是否依附外部对象 | 典型用途 | 本章源码 |
| --- | --- | --- | --- |
| 成员内部类 | 是 | 与外部对象紧密相关的状态和行为 | `People.Heart` |
| 静态内部类 | 否 | 逻辑上归属外部类，但不用实例状态 | `Outer.Inner` |
| 匿名内部类 | 视定义位置而定 | 一次性子类或接口实现 | `Animal`、`Swim`、监听器、比较器 |

匿名内部类仍然是一种**类的实现方式**；它可以继承抽象类，也可以实现接口。下一章的 Lambda 只能用于函数式接口，两者的适用范围不同。

<details><summary>为什么 new Animal() { ... } 可以写，new Animal() 不行？</summary>

前者创建的是当场定义的匿名子类对象，并实现了抽象方法；后者尝试直接创建抽象类对象。

</details>

<details><summary>静态内部类为什么不能直接写 Outer.this？</summary>

它没有自动依附任何 `Outer` 对象，因此不存在可指向的外部实例。

</details>

[下一章：函数式编程](/functional/)会把排序比较器的匿名类写法逐步简化。

---
依据：`notes/07内部类.md` 与对应 Java 源码。[下载原笔记](/notes/inner-classes.md){download} · [返回本章目录](/inner-classes/)
