---
title: 按钮事件与回调
description: 点击后才调用 actionPerformed
prev:
  text: 什么时候使用 JPanel
  link: /gui/panel-composition
next:
  text: 键盘焦点与按键绑定
  link: /gui/keyboard
---
<ReadingTools chapter="GUI 编程" chapterLink="/gui/" />

# 按钮事件与回调

点击按钮会产生 `ActionEvent`。注册监听器时把处理者交给按钮；**点击发生后**才由 Swing 调用 `actionPerformed()`。

<SourceCode id="gui-action" />

当前 `Test` 用匿名内部类实现 `ActionListener`，点击后打印事件编号，并用 `JOptionPane.showMessageDialog(jf, ...)` 弹出提示。`e` 是这次事件对象，可用 `getSource()` 判断来自哪个按钮。

```java
jb.addActionListener(e -> JOptionPane.showMessageDialog(jf, "有人点击了登录"));
```

这是把同一类简单处理写成 Lambda 的**改写示意**，不是 `Test.java` 当前的原始代码。因为 `ActionListener` 只有一个抽象方法，它可以作为 Lambda 的目标类型。逻辑较长或要共享状态时，单独写监听器类也合理。

---
依据：`notes/10GUI编程.md` 与对应 Java 源码。[下载原笔记](/notes/gui.md){download} · [返回本章目录](/gui/)
