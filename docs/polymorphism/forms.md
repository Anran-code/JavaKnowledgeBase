---
title: 三种运行时多态
description: 普通父类、抽象类与接口
prev:
  text: 本章导读
  link: /polymorphism/
next:
  text: 方法分派与安全转型
  link: /polymorphism/dispatch
---
<ReadingTools chapter="多态" chapterLink="/polymorphism/" />

# 三种运行时多态

运行时多态的共同结构是：**较通用的引用类型接收较具体的对象**，并调用被具体类重写的实例方法。

| 形式 | 左侧引用 | 右侧对象 | 实际行为 |
| --- | --- | --- | --- |
| 普通父类 | `Animal` | `Wolf` / `Tortoise` | `run()` |
| 抽象父类 | 抽象 `Animal` | `Dog` | `cry()` |
| 接口 | `ClassDataInter` | 两套实现类 | `printAverageScore()` |

<SourceCode id="adv-poly-test" />
<SourceCode id="adv-abstract-animal" />
<SourceCode id="adv-abstract-dog" />
<SourceCode id="iface-contract" />
<SourceCode id="iface-data-test" />

普通类和抽象类走的是继承关系；接口由实现类履约。三者的动态分派原则相同：调用重写的实例方法时，实际对象决定执行哪一份。

`Driver d = new Student()` 虽然能展示接口引用指向实现类对象，但课程源码中的 `Driver` 是**空接口**；班级数据的 `ClassDataInter` 才具体展示了不同实现行为。

---
依据：`notes/多态.md` 与对应 Java 源码。[下载原笔记](/notes/polymorphism.md){download} · [返回本章目录](/polymorphism/)
