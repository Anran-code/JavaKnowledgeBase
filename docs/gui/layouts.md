---
title: 四种布局管理器
description: Flow、Border、Grid、Box 的使用场景
prev:
  text: JFrame、JPanel 与 JButton
  link: /gui/frame-panel
next:
  text: 什么时候使用 JPanel
  link: /gui/panel-composition
---
<ReadingTools chapter="GUI 编程" chapterLink="/gui/" />

# 四种布局管理器

布局管理器决定容器中组件的排列和尺寸，窗口大小变化时也会参与重新布局。

<SourceCode id="gui-flow" />
<SourceCode id="gui-border" />
<SourceCode id="gui-grid" />
<SourceCode id="gui-box" />

| 布局 | 源码体现 | 适合放什么 |
| --- | --- | --- |
| `FlowLayout` | 按加入顺序横向排列，空间不足换行 | 少量按钮、表单的一行 |
| `BorderLayout` | `NORTH`、`SOUTH`、`EAST`、`WEST`、`CENTER` | 窗口的主要区域 |
| `GridLayout(2,3)` | 两行三列、各格同大小 | 规则网格或表单 |
| `BoxLayout.Y_AXIS` | 沿竖直方向，配合 `createVerticalStrut(10)` 留白 | 纵向排列的一组组件 |

一个 `BorderLayout` 区域通常只能放一个组件；若一块区域要放多个按钮，先把它们放到 JPanel，再把这个 JPanel 放进该区域。`GridLayout` 会统一格子尺寸，不适合要求输入框宽度各异的复杂表单。

---
依据：`notes/10GUI编程.md` 与对应 Java 源码。[下载原笔记](/notes/gui.md){download} · [返回本章目录](/gui/)
