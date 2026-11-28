---
title: 本章速查与自测
description: String 与 ArrayList 何时各自使用
prev:
  text: ArrayList 常用 API
  link: /string-arraylist/arraylist-apis
next:
  text: 下一章：GUI 编程
  link: /gui/
---
<ReadingTools chapter="String 与 ArrayList" chapterLink="/string-arraylist/" />

# 本章速查与自测

| 内容 | String | ArrayList |
| --- | --- | --- |
| 保存 | 一段字符 | 一组元素 |
| 长度 | `length()` | `size()` |
| 按下标取值 | `charAt(i)` | `get(i)` |
| 修改 | 处理后得到新 String | `set()` 修改已有位置 |
| 增减 | 拼接得到新 String | `add()`、`remove()` 改变元素数量 |

记住最常用的三条：**String 内容比较用 `equals()`；String 的处理结果要接收；ArrayList 删除后后续元素下标会前移。**

<details><summary>为什么 `text.trim();` 后直接打印 text 仍有空格？</summary>

String 不可变，`trim()` 返回处理后的字符串。写 `text = text.trim();` 才让变量指向结果。

</details>

<details><summary>为什么整数集合中的 `remove(1)` 容易误会？</summary>

参数是基本类型 int，会选择按下标删除的重载；按值删除应传 `Integer` 对象。

</details>

[下一章：GUI 编程](/gui/)会把已学的数据和事件连接到可交互窗口。

---
依据：`notes/09String和ArrayList.md` 与对应 Java 源码。[下载原笔记](/notes/string-arraylist.md){download} · [返回本章目录](/string-arraylist/)
