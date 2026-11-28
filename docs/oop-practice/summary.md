---
title: 练习复盘与改进
description: 分清已实现的能力和未来可扩展点
prev:
  text: 显示、选择和输入校验
  link: /oop-practice/interaction
next:
  text: 下一章：内部类
  link: /chapters/inner-classes
---
<ReadingTools chapter="面向对象与接口实践" chapterLink="/oop-practice/" />

# 练习复盘与改进

这个练习把前几章的知识放在一条运行路径上：创建 `Device[]` → 显示状态 → 读入序号 → 取得设备 → 调用 `press()` → 显示结果。

| 技术 | 现在的作用 | 当前代码中的位置 |
| --- | --- | --- |
| 接口 | 规定开关能力 | `Switch.press()` |
| 继承与封装 | 共享名称、状态和实现 | `Device`、四个子类 |
| 枚举 | 约束两种状态 | `Status` |
| 多态 | 用父类类型接收四种设备 | `Device[]`、`control(Device)` |
| 单例 | 提供同一个控制器入口 | `SmartHomeControl.getInstance()` |
| 输入校验 | 避免无效序号直接访问数组 | `choose()` |

### 读代码时别混淆三件事

1. **有接口，不等于调用处就用了接口多态。** `Device implements Switch`；但这里的统一数组和控制参数用的是父类 `Device`。
2. **有子类，不等于已经有不同的运行行为。** 四种设备目前继承相同的 `press()`；只有重写后，开关行为才会按实际子类分开。
3. **单例控制器不保存全部设备。** 设备存在 `Test.main()` 的数组里，控制器通过参数临时接收它们。

若想继续练习，可让一台设备重写 `press()` 并观察 `control(Device)` 的运行结果，再把输入用的 Scanner 提到入口统一创建。这些是后续练习建议，页面展示的源码仍是当前原版。

[下一章：内部类](/chapters/inner-classes)继续整理成员内部类、静态内部类和匿名内部类。

---
依据：`notes/06面向对象与接口实践.md` 与 `08-interface` 的实际源码。[下载原笔记](/notes/oop-practice.md){download} · [返回本章目录](/oop-practice/)
