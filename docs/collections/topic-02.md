---
title: Collection API 与遍历
description: 增删查、迭代器和遍历删除
prev:
  text: 集合体系与 List、Set
  link: /collections/topic-01
next:
  text: LinkedList 作为队列和栈
  link: /collections/topic-03
---
<ReadingTools chapter="集合" chapterLink="/collections/" />

# Collection API 与遍历

## 3.`Collection` 常用方法：

截图中的方法是 `List`、`Set` 等单列集合共享的基础操作。下面按 Java 实际方法签名整理：

| 方法 | 作用 | 常见返回值 |
| --- | --- | --- |
| `add(E e)` | 添加元素 | 是否使集合发生变化 |
| `clear()` | 清空集合 | 无返回值 |
| `remove(Object o)` | 删除一个匹配的元素 | 是否成功删除 |
| `contains(Object o)` | 判断是否包含某元素 | `boolean` |
| `isEmpty()` | 判断集合是否为空 | `boolean` |
| `size()` | 获取元素数量 | `int` |
| `toArray()` | 转为 `Object[]` | `Object[]` |

截图把删除写为 `remove(E e)`，但 `Collection` 中的实际签名是 **`remove(Object o)`**。注意 `Set.add()` 遇到已存在的元素时通常返回 `false`，因为集合没有变化。

你的 `CollectionDemo2` 用 `Collection<String> list = new ArrayList<>();` 说明：**左边用接口类型，也能调用接口规定的通用方法；右边决定实际使用哪种集合实现。**

```java
Collection<String> words = new ArrayList<>();
words.add("a");
words.add("b");
System.out.println(words.size());       // 2
System.out.println(words.contains("a")); // true
words.remove("a");
words.clear();
System.out.println(words.isEmpty());    // true
```

因为变量类型是 `Collection<String>`，它不能直接调用只属于 `List` 的 `get(index)`；要按索引取元素，可以声明为 `List<String>` 或 `ArrayList<String>`。

### 转成数组

```java
Object[] arr1 = words.toArray();
String[] arr2 = words.toArray(String[]::new);
```

无参 `toArray()` 返回 `Object[]`。带 `String[]::new` 的写法按集合元素类型创建 `String[]`，这里的构造器引用与你在函数式编程中学过的知识相连。

## 4.遍历集合：

`CollectionTravelDemo3` 展示了几种写法。

### 迭代器

```java
Iterator<String> it = words.iterator();
while (it.hasNext()) {
    String word = it.next();
    System.out.println(word);
}
```

迭代器刚创建时位于第一个元素之前。`hasNext()` 判断后面是否还有元素，`next()` 取出下一个元素并向前移动。不能在没有下一个元素时继续调用 `next()`。

### 增强 `for`

```java
for (String word : words) {
    System.out.println(word);
}
```

适合只需依次读取元素的场景，不直接提供索引。底层也是利用迭代器进行遍历。

### `forEach`、Lambda 和方法引用

```java
words.forEach(word -> System.out.println(word));
words.forEach(System.out::println);
```

`forEach` 接收一个 `Consumer`，对每个元素执行操作。后一行是前一行的简化方法引用；你的示例也写了 `new Consumer<String>() { ... }` 的匿名内部类形式。

## 5.遍历时删除元素：

`CollectionTravelDemo4` 练习了删除所有包含“枸杞”的字符串。用下标从前往后删除时，后面的元素会前移；如果 `i` 仍继续加一，就可能**漏删**。可以删除后 `i--`，也可以倒序遍历。

使用迭代器遍历时，应通过**迭代器自己的 `remove()`** 删除刚刚由 `next()` 取出的元素：

```java
Iterator<String> it = list.iterator();
while (it.hasNext()) {
    String value = it.next();
    if (value.contains("枸杞")) {
        it.remove();
    }
}
```

不要在迭代器、增强 `for` 或 `forEach` 遍历过程中直接调用 `list.remove(...)` 修改同一个集合；这可能触发 `ConcurrentModificationException`。这里的“并发修改”**不一定涉及多线程**，单线程遍历时结构被其他方式改动也可能发生。

如果只是“按条件删除”，还可以直接用 `list.removeIf(value -> value.contains("枸杞"))`。因此不是说 Lambda 完全不能用于删除，而是不要在 `forEach` 内直接改动正在遍历的集合。

### 对照自己的源码

<SourceCode id="collections-02" />

---
依据：`notes/13集合.md` 与对应练习源码。[下载原笔记](/notes/collections.md){download} · [返回本章目录](/collections/)
