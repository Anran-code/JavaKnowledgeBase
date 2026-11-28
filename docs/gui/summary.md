---
title: GUI 练习回顾
description: 从布局到事件的一条实现路线
prev:
  text: JLabel 与输入框
  link: /gui/form-fields
next:
  text: 下一分部：异常与集合
  link: /parts/collections
---
<ReadingTools chapter="GUI 编程" chapterLink="/gui/" />

# GUI 练习回顾

做一个 Swing 小窗口，可以按这条顺序理解：

```text
创建 JFrame → 设计 JPanel 层级与布局 → 加组件
→ 注册监听器 → 显示窗口 → 用户操作后处理事件
```

| 问题 | 先检查什么 |
| --- | --- |
| 组件位置不对 | 父容器是什么？它用了哪种布局？ |
| 按钮被拉满 | 是否直接放进 BorderLayout.CENTER？ |
| 整组输入区偏移 | 调整外层面板，而不只调 JLabel 内部文字 |
| 点击无反应 | 是否注册监听器？窗口是否可见？ |
| 键盘事件时有时无 | 焦点在哪？是否应使用窗口级按键绑定？ |

<details><summary>`jb.addActionListener(this)` 为什么能编译？</summary>

当前窗口类实现了 `ActionListener`，因此 `this` 是符合参数要求的监听器对象；执行到这一行只是注册，点击后才回调。

</details>

<details><summary>JPanel 是否每个窗口都必须有？</summary>

不必。需要分组、嵌套多种布局或控制一整组组件时使用；简单窗口也可以直接添加组件。

</details>

[下一分部：异常与集合](/parts/collections)继续整理错误处理和数据组织。

---
依据：`notes/10GUI编程.md` 与对应 Java 源码。[下载原笔记](/notes/gui.md){download} · [返回本章目录](/gui/)
