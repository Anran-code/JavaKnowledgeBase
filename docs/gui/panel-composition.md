---
title: 什么时候使用 JPanel
description: 分组、组合布局与整体居中
prev:
  text: 四种布局管理器
  link: /gui/layouts
next:
  text: 按钮事件与回调
  link: /gui/events
---
<ReadingTools chapter="GUI 编程" chapterLink="/gui/" />

# 什么时候使用 JPanel

`JPanel` 的作用是把组件变成**一组**，并给这一组设置自己的布局、边距与背景。决定是否使用它时，先画出容器层级。

```text
JFrame（BorderLayout）
├── NORTH：标题 JLabel
├── CENTER：表单 JPanel
│   ├── 登录名：JLabel + JTextField
│   └── 密码：JLabel + JPasswordField
└── SOUTH：按钮 JPanel
    ├── 登录 JButton
    └── 注册 JButton
```

这个结构来自你在原笔记中梳理的登录窗口布局，**不是当前 `12-GUI` 模块已经实现的完整表单**。例如 `BorderLayoutExample` 只需要给五个区域各放一个按钮，所以直接往窗口添加即可；`JFrameDemo1` 希望按钮按自然大小显示，就加了一层 JPanel。

<SourceCode id="gui-border" />
<SourceCode id="gui-frame" />

如果左右两列的“标签 + 输入框”整体偏右，应该调整整组表单面板在父容器中的位置或总宽度；只改标签内部文字对齐，改变不了整组的位置。复杂界面通常让不同 JPanel 各用自己的布局，再组合到 JFrame。

---
依据：`notes/10GUI编程.md` 与对应 Java 源码。[下载原笔记](/notes/gui.md){download} · [返回本章目录](/gui/)
