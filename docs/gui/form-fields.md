---
title: JLabel 与输入框
description: 显示提示、读取文本与密码
prev:
  text: 监听器的几种写法
  link: /gui/listener-patterns
next:
  text: GUI 练习回顾
  link: /gui/summary
---
<ReadingTools chapter="GUI 编程" chapterLink="/gui/" />

# JLabel 与输入框

`JLabel` 显示提示文字，`JTextField` 接收单行文本，`JPasswordField` 接收密码。下面的表单代码来自你的原笔记，**不是 `12-GUI` 示例当前已有的输入框源码**。

```java
JLabel nameLabel = new JLabel("登录名：");
nameLabel.setFont(new Font("宋体", Font.PLAIN, 18));
nameLabel.setForeground(Color.DARK_GRAY);

JTextField nameField = new JTextField(15);
JPasswordField passwordField = new JPasswordField(15);
```

`15` 是输入框用于估计宽度的列数，不是最多可输 15 个字符。组件最终宽度还受所在布局影响。

```java
String loginName = nameField.getText().trim();
char[] password = passwordField.getPassword();
```

`getText()` 读取普通输入；`getPassword()` 读取密码字符数组。实际界面通常把输入框保存为窗口成员变量，点击事件才容易读取。显示字号用 `setFont()`，文字颜色用 `setForeground()`，`setHorizontalAlignment()` 只控制 JLabel **自身区域内**的文字对齐。

当前章节的真实 `LoginFrame` 源码演示了“窗口自己监听按钮”，没有这些表单字段；你后续的人事系统登录页才把多层 JPanel、输入框和按钮组织在一起。

---
依据：`notes/10GUI编程.md` 与对应 Java 源码。[下载原笔记](/notes/gui.md){download} · [返回本章目录](/gui/)
