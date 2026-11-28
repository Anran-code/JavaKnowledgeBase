---
title: 多态怎样帮助扩展
description: 宠物练习、重载与运行时多态
prev:
  text: 方法分派与安全转型
  link: /polymorphism/dispatch
next:
  text: 下一章：String 与 ArrayList
  link: /string-arraylist/
---
<ReadingTools chapter="多态" chapterLink="/polymorphism/" />

# 多态怎样帮助扩展

宠物练习把几种抽象组合在一起，能看出多态不是某一种关键字的专利。

<SourceCode id="pet-base" />
<SourceCode id="pet-trainable" />
<SourceCode id="pet-test" />

`Pet[]` 通过**抽象父类类型**装下 Cat 和 Dog；循环调用 `makeSound()` 时，按实际宠物对象执行。`startTraining(Trainable t)` 通过**接口类型**接收 Cat、Dog，或一个匿名实现类对象；调用 `perform()` 也按实际对象执行。比较器 `PetScoreComparator` 则是另一个接口 `Comparator<Pet>` 的实现，用于决定排序顺序。

## 重载与运行时多态不是同一个选择时机

<SourceCode id="overload" />

`MethodOverload.java` 的同名方法按参数列表在**编译期**选择；`Pet.makeSound()` 的重写实现按对象实际类型在**运行期**选择。学习资料有时把重载称为“编译时多态”，但本专题主要讨论后者。

记住两层问题：**左边类型决定能写哪些调用；右边对象决定重写的实例方法怎样执行。** 对已有共同能力，先考虑父类或接口方法；只有确实需要具体类型独有能力时才安全向下转型。

[返回面向对象分部](/parts/oop)可以按章节重新回看继承、接口、内部类和 Lambda；[下一章：String 与 ArrayList](/string-arraylist/)进入常用类。

---
依据：`notes/多态.md` 与对应 Java 源码。[下载原笔记](/notes/polymorphism.md){download} · [返回本章目录](/polymorphism/)
