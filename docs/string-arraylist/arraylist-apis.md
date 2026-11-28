---
title: ArrayList 常用 API
description: 查找、排序、转换和易错重载
prev:
  text: 添加、修改与删除
  link: /string-arraylist/arraylist-mutate
next:
  text: 本章速查与自测
  link: /string-arraylist/summary
---
<ReadingTools chapter="String 与 ArrayList" chapterLink="/string-arraylist/" />

# ArrayList 常用 API

原笔记还列出了源码练习未全部使用的 API，可以按问题记忆，而不必一次背完。

| 问题 | 常用方法 |
| --- | --- |
| 是否为空、含有元素 | `isEmpty()`、`contains(x)` |
| 元素在哪 | `indexOf(x)`、`lastIndexOf(x)`，找不到为 `-1` |
| 批量添加、清空 | `addAll(other)`、`clear()` |
| 按内容删除 | `remove(object)`，删除第一个匹配项 |
| 按条件删除 | `removeIf(predicate)` |
| 遍历 | 普通 `for`、增强 `for`、`forEach()` |
| 排序 | `sort(comparator)` 或 `Collections.sort(list)` |
| 转数组 | `toArray(new String[0])` |

`contains()`、按内容的 `remove()` 等依靠元素的 `equals()` 判断匹配；自定义对象若希望按字段判断相同，要理解它的 `equals()` 行为。

### `ArrayList<Integer>` 的 remove 重载

```java
numbers.remove(1);                   // 按下标 1 删除
numbers.remove(Integer.valueOf(30)); // 按内容删除 30
```

因为整数实参优先匹配 `remove(int index)`，直接写 `remove(30)` 可能误删位置或越界。需要按内容删除时显式传入 `Integer` 对象。当前 `ArrayListDemo` 只演示按下标删除。

---
依据：`notes/09String和ArrayList.md` 与对应 Java 源码。[下载原笔记](/notes/string-arraylist.md){download} · [返回本章目录](/string-arraylist/)
