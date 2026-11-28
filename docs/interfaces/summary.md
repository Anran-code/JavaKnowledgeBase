---
title: 接口与抽象类怎么选
description: 把接口、多态与抽象类连起来
prev:
  text: 多继承与同名冲突
  link: /interfaces/conflicts
next:
  text: 下一章：面向对象与接口实践
  link: /oop-practice/
---
<ReadingTools chapter="接口" chapterLink="/interfaces/" />

# 接口与抽象类怎么选

接口和抽象类都能作为引用类型，也都不能直接创建对象。选择时先问：**需要共享什么？**

| 需求 | 更常见的选择 | 本项目例子 |
| --- | --- | --- |
| 规定某类对象必须提供的能力 | 接口 | `ClassDataInter` 规定两种输出能力 |
| 共享字段、构造过程、部分基础实现 | 抽象类或父类 | 上章 `Animal`、本练习 `Device` |
| 一种对象要同时拥有多种能力 | 多个接口 | `Student` 同时实现 `Driver` 与 `BoyFriend` |

“抽象类像祖宗，接口像可安装的模块”适合帮助记忆，但不是硬规则。接口也可以有默认方法；父类也可以规定抽象方法。接口多态的关键是：左侧接口限定可用操作，右侧实现类给出实际行为。

<details><summary>为什么 ClassDataInter 变量能切换两套统计方案？</summary>

两套实现都遵守 `ClassDataInter` 的方法约定。变量重新指向另一实现类对象后，同样的方法调用会执行新对象的方法。

</details>

<details><summary>Driver d = new Student() 在当前源码中展示了完整的行为多态吗？</summary>

它只展示了接口引用可以指向实现类对象。`Driver` 目前没有方法，要观察不同行为还得在接口中定义方法并由不同类实现；班级数据练习已经做到了这一点。

</details>

[下一章：面向对象与接口实践](/oop-practice/)把接口、继承、枚举、多态和单例放进同一个小系统。

---
依据：`notes/05接口.md` 与 `08-interface` 的实际源码。[下载原笔记](/notes/interfaces.md){download} · [返回本章目录](/interfaces/)
