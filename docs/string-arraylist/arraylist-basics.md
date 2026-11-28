---
title: ArrayList 的创建与遍历
description: 泛型、可变长度、size 和 get
prev:
  text: 登录名与号码脱敏
  link: /string-arraylist/string-practice
next:
  text: 添加、修改与删除
  link: /string-arraylist/arraylist-mutate
---
<ReadingTools chapter="String 与 ArrayList" chapterLink="/string-arraylist/" />

# ArrayList 的创建与遍历

数组长度固定，`ArrayList<E>` 可以随着添加和删除元素改变大小，并用泛型 `E` 规定元素类型。

<SourceCode id="list-basics" />

源码创建 `ArrayList<String>`，依次添加四个字符串。`size()` 返回当前元素个数，`get(i)` 按从 0 开始的下标取出元素。`ArrayList` 保留插入顺序、允许重复元素；查询不存在下标会抛 `IndexOutOfBoundsException`。

```java
ArrayList<Integer> numbers = new ArrayList<>();
numbers.add(10); // 自动装箱为 Integer
```

泛型参数不能直接写基本类型 `int`，要写包装类 `Integer`。数组用 `arr.length`，String 用 `text.length()`，ArrayList 用 `list.size()`；这三个名字相似，形式不同。

---
依据：`notes/09String和ArrayList.md` 与对应 Java 源码。[下载原笔记](/notes/string-arraylist.md){download} · [返回本章目录](/string-arraylist/)
