---
title: 监听器的几种写法
description: 实现类、匿名类、Lambda 与 this
prev:
  text: 键盘焦点与按键绑定
  link: /gui/keyboard
next:
  text: JLabel 与输入框
  link: /gui/form-fields
---
<ReadingTools chapter="GUI 编程" chapterLink="/gui/" />

# 监听器的几种写法

`addActionListener(...)` 需要一个 `ActionListener` 对象。你写过的几种形式，最后都是把符合接口的对象交给按钮。

<SourceCode id="gui-listener-class" />
<SourceCode id="gui-self" />
<SourceCode id="gui-self-main" />

| 写法 | 位置 | 适用情况 |
| --- | --- | --- |
| 单独实现类 | `MyActionListener` | 逻辑较长，需要复用或持有窗口引用 |
| 匿名内部类 | `Test` 的 `new ActionListener(){...}` | 注册处直接写完整实现 |
| Lambda | `e -> ...` | 一次性简短处理 |
| 窗口自己实现接口 | `LoginFrame implements ActionListener` | 小窗口自己管理自己的按钮 |

`LoginFrame` 同时是 JFrame 和 ActionListener，所以 `jb.addActionListener(this)` 中的 `this` 就是**当前窗口对象**，不必另建监听器。点击后执行的是这个对象的 `actionPerformed(e)`；`showMessageDialog(this,...)` 又把同一对象作为弹窗父窗口。`this.add(panel)` 则是调用继承来的容器方法。

多个按钮都注册 `this` 时会进入同一个回调，通常用 `e.getSource()` 区分来源。当前 `12-GUI` 的 `LoginFrame` 只有一个按钮。

---
依据：`notes/10GUI编程.md` 与对应 Java 源码。[下载原笔记](/notes/gui.md){download} · [返回本章目录](/gui/)
