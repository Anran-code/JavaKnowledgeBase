---
title: 状态与构造方法
description: 枚举、封装和设备初始状态
prev:
  text: 智能家居的结构
  link: /oop-practice/architecture
next:
  text: 多态数组与单例控制器
  link: /oop-practice/controller
---
<ReadingTools chapter="面向对象与接口实践" chapterLink="/oop-practice/" />

# 状态与构造方法

设备状态只允许“关闭”与“打开”，因此用枚举限制取值，比到处传字符串更明确。

<SourceCode id="home-status" />

`Device` 把 `name`、`status` 声明为 private，并提供构造方法、getter 和 setter。声明处的 `status = Status.CLOSE` 是默认值：只传名称时，设备初始为关闭；传名称与状态时，以构造参数为准。

<SourceCode id="home-lamp" />
<SourceCode id="home-air" />

`Lamp` 和 `AirCondition` 构造方法调用 `super(...)` 让父类初始化共同字段。`Television`、`WashMachine` 采用相同结构，可以在[源码索引](/sources)里对照。

`press()` 用 `status == Status.CLOSE` 判断后切换为另一枚举值；枚举常量是固定实例，这种比较方式合适。当前 setter 接受 `null`，所以代码依赖调用方传入有效的 `Status` 值。

---
依据：`notes/06面向对象与接口实践.md` 与 `08-interface` 的实际源码。[下载原笔记](/notes/oop-practice.md){download} · [返回本章目录](/oop-practice/)
