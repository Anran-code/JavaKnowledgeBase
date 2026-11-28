---
title: 键盘焦点与按键绑定
description: KeyListener 的焦点限制和 rootPane 绑定
prev:
  text: 按钮事件与回调
  link: /gui/events
next:
  text: 监听器的几种写法
  link: /gui/listener-patterns
---
<ReadingTools chapter="GUI 编程" chapterLink="/gui/" />

# 键盘焦点与按键绑定

键盘焦点指当前接收键盘输入的组件。窗口可见并不等于 `JFrame` 自己拿到了焦点；点击按钮后，焦点可能转给按钮。

你早期把 `KeyListener` 直接加在 JFrame 上，于是在 `setVisible(true)` 后用 `requestFocus()` 请求焦点。这个请求不保证成功，而且焦点一转移监听就可能失效。当前 `Test.java` 已改成**按键绑定**：

<SourceCode id="gui-keys" />

`bindArrowKey(...)` 是源码自定义的辅助方法。它把 `rootPane` 的 `InputMap` 设为 `WHEN_IN_FOCUSED_WINDOW`：活动窗口中按下方向键，会查到一个动作名；`ActionMap` 再把动作名映射到打印方向的 `AbstractAction`。

```text
InputMap：上箭头 → "up"
ActionMap："up" → 执行对应 actionPerformed
```

这种写法适合窗口级方向键或快捷键。输入框正在输入文字时，是否要拦截方向键还得按界面需求设计；不能一概替代文本输入组件自己的按键行为。

---
依据：`notes/10GUI编程.md` 与对应 Java 源码。[下载原笔记](/notes/gui.md){download} · [返回本章目录](/gui/)
