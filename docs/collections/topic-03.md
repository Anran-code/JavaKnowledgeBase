---
title: LinkedList 作为队列和栈
description: 首尾操作对应的使用场景
prev:
  text: Collection API 与遍历
  link: /collections/topic-02
next:
  text: 电影管理练习
  link: /collections/topic-04
---
<ReadingTools chapter="集合" chapterLink="/collections/" />

# LinkedList 作为队列和栈

## 6.`LinkedList` 实现队列和栈：

你的 `LinkListDemo1/2` 用 `LinkedList` 练习了两种数据进出规则。

| 结构 | 规则 | 入 | 出 |
| --- | --- | --- | --- |
| 队列 | 先进先出（FIFO） | `addLast(e)` 或 `add(e)` | `removeFirst()` |
| 栈 | 后进先出（LIFO） | `addFirst(e)` 或 `push(e)` | `removeFirst()` 或 `pop()` |

```java
LinkedList<String> queue = new LinkedList<>();
queue.add("a");
queue.add("b");
System.out.println(queue.removeFirst()); // a：先入先出

LinkedList<String> stack = new LinkedList<>();
stack.push("a");
stack.push("b");
System.out.println(stack.pop()); // b：后入先出
```

`push(e)` 相当于把元素放到链表头部，`pop()` 从头部取出并删除。`removeFirst()`、`pop()` 在空集合上调用会抛异常，取之前可先判断是否为空。

**本章核心：先区分 `List` 与 `Set` 的需求，再选具体实现；遍历中删除元素时，注意使用迭代器的 `remove()` 或集合的 `removeIf()`。**

### 对照自己的源码

<SourceCode id="collections-03" />

---
依据：`notes/13集合.md` 与对应练习源码。[下载原笔记](/notes/collections.md){download} · [返回本章目录](/collections/)
