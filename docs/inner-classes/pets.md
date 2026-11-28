---
title: 宠物训练综合练习
description: 抽象类、接口、比较器与匿名对象一起使用
prev:
  text: 事件监听与排序比较器
  link: /inner-classes/callbacks
next:
  text: 内部类的选择与回顾
  link: /inner-classes/summary
---
<ReadingTools chapter="内部类" chapterLink="/inner-classes/" />

# 宠物训练综合练习

`09-more-advanced-oop2/practice` 还包含一个综合练习。它不是单纯的内部类示例，而是把抽象类、接口、多态、比较器和匿名对象接在一起。

<SourceCode id="pet-base" />
<SourceCode id="pet-trainable" />
<SourceCode id="pet-cat" />
<SourceCode id="pet-dog" />

`Pet` 保存共同的名称、年龄和分数，并要求具体宠物实现 `makeSound()` 与 `toString()`。它实现 `Trainable`，因此具体 Cat、Dog 还要提供 `perform()`。`Pet[]` 能保存两种实际对象，循环中 `makeSound()` 会按实际对象执行。

<SourceCode id="pet-comparator" />
<SourceCode id="pet-test" />

`PetScoreComparator` 是**有名字的比较器类**，负责按分数升序；`startTraining(Trainable t)` 接受任何可训练对象。最后的 `new Trainable() { ... }` 则临时创建匿名实现类对象，演示不一定要先定义 Pet 子类才能传给训练方法。

这份练习的比较器与训练接口承担不同工作：前者决定排序，后者规定表演能力。把它们分开，有助于按需求替换。

---
依据：`notes/07内部类.md` 与对应 Java 源码。[下载原笔记](/notes/inner-classes.md){download} · [返回本章目录](/inner-classes/)
