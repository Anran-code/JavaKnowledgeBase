---
title: 智能家居的结构
description: Switch、Device、四种设备与控制器
prev:
  text: 本章导读
  link: /oop-practice/
next:
  text: 状态与构造方法
  link: /oop-practice/state
---
<ReadingTools chapter="面向对象与接口实践" chapterLink="/oop-practice/" />

# 智能家居的结构

你的系统把“能按开关”“设备共同数据”“具体设备”“统一控制”分到不同的类里。

```text
Switch（规定 press()）
  ↑ Device（名称、状态、通用开关实现）
      ├─ Lamp        ├─ Television
      ├─ WashMachine └─ AirCondition
Status（CLOSE / OPEN）
SmartHomeControl（统一显示和控制设备）
```

<SourceCode id="home-switch" />
<SourceCode id="home-device" />

`Device implements Switch`，直接实现了 `press()`；四个设备类继承 `Device`，因此当前都共享同一套开关逻辑，不必重复写。若某种设备以后有特殊行为，它可以重写 `press()`。

这里的 `Switch` 是能力约定；运行时统一控制目前用的是 `Device` 类型。两者分工不同，不能把 `control(Device)` 描述成接口类型参数。

---
依据：`notes/06面向对象与接口实践.md` 与 `08-interface` 的实际源码。[下载原笔记](/notes/oop-practice.md){download} · [返回本章目录](/oop-practice/)
