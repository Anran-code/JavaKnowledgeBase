---
title: 多态数组与单例控制器
description: 统一保存和控制不同设备
prev:
  text: 状态与构造方法
  link: /oop-practice/state
next:
  text: 显示、选择和输入校验
  link: /oop-practice/interaction
---
<ReadingTools chapter="面向对象与接口实践" chapterLink="/oop-practice/" />

# 多态数组与单例控制器

四种设备都继承 `Device`，因此可以放在同一个 `Device[]` 中；数组元素的声明类型相同，实际对象可以不同。

<SourceCode id="home-test" />
<SourceCode id="home-controller" />

`SmartHomeControl.control(Device device)` 对任何设备都执行“显示当前状态 → `press()` → 显示新状态”。若子类将来重写 `press()`，这次调用会在运行时选中子类实现。**当前四种子类都没有重写**，因此现在用的是 `Device.press()`。

控制器还通过私有构造方法、静态字段和 `getInstance()` 提供单例入口。这是饿汉式写法，实例在类初始化时创建。`static final` 固定字段引用，不意味着对象不可变；当前控制器也没有保存设备列表，而是由方法参数接收 `Device` 或 `Device[]`。

如果以后只想要求“能开关”，可以让控制方法参数接收 `Switch`；但那样不能直接调用 `getName()`、`getStatus()`，还需要重新设计这些信息怎样取得。当前 `Device` 参数符合这份练习的显示需求。

---
依据：`notes/06面向对象与接口实践.md` 与 `08-interface` 的实际源码。[下载原笔记](/notes/oop-practice.md){download} · [返回本章目录](/oop-practice/)
