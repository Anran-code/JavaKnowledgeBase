---
title: 添加、修改与删除
description: 插入和删除后，下标怎样变化
prev:
  text: ArrayList 的创建与遍历
  link: /string-arraylist/arraylist-basics
next:
  text: ArrayList 常用 API
  link: /string-arraylist/arraylist-apis
---
<ReadingTools chapter="String 与 ArrayList" chapterLink="/string-arraylist/" />

# 添加、修改与删除

`ArrayListDemo` 按“添加 → 遍历 → 删除 → 修改”的顺序练习，能直接看到删除后元素向前补位。

<SourceCode id="list-basics" />
<SourceCode id="list-mutate" />

| 操作 | 示例 | 结果 |
| --- | --- | --- |
| 末尾添加 | `add("Java")` | 新元素排在末尾 |
| 指定位置插入 | `add(1,"C++")` | 原下标 1 起后移 |
| 读取 | `get(0)` | 返回元素 |
| 修改 | `set(0,"Java SE")` | 替换并返回旧元素 |
| 按下标删除 | `remove(2)` | 删除并返回旧元素，后续前移 |

源码 `list.remove(2)` 删除第三个元素“安染”；后面的 “Anran” 会前移。之后 `list.set(0,"java3")` 修改已存在的第一个位置。`set()` 不会把集合增长一格；要增加元素必须用 `add()`。

循环中按下标删除多个元素时，下一个元素会前移到当前下标；需要据此调整循环，或者使用 `removeIf()`。这也是动态数组在增删时要特别注意的地方。

---
依据：`notes/09String和ArrayList.md` 与对应 Java 源码。[下载原笔记](/notes/string-arraylist.md){download} · [返回本章目录](/string-arraylist/)
