---
title: Set 与去重顺序
description: HashSet、LinkedHashSet、TreeSet
prev:
  text: 电影管理练习
  link: /collections/topic-04
next:
  text: Map 的键值关系
  link: /collections/topic-06
---
<ReadingTools chapter="集合" chapterLink="/collections/" />

# Set 与去重顺序

## 8.`Set` 集合专题：

`Set` 不保留重复元素，也没有索引；它可以像 `Collection` 一样用 `add()`、`remove()`、`contains()` 和增强 `for` 等方法。具体的**迭代顺序和判重规则**要看实现类，不能把所有 `Set` 都理解成“随机摆放”。

### `HashSet` 与 `LinkedHashSet`

`SetDemo1` 对比了两者：

```java
Set<String> names = new LinkedHashSet<>();
names.add("Anran");
names.add("Anran");
names.add("Bobo");
System.out.println(names); // [Anran, Bobo]
```

两者都不重复、无索引。`HashSet` **不保证遍历顺序**，不能依赖某一次打印结果；`LinkedHashSet` 保留元素的**插入顺序**。对于自定义对象，`HashSet` 要正确去重，通常需要让对象的 `equals()` 和 `hashCode()` 配合：

1. `hashCode()` 帮助集合定位元素；哈希值相同**不一定**代表对象相等。
2. 再用 `equals()` 判断两个对象在业务意义上是否相同。
3. 若两个对象 `equals()` 为 `true`，它们的 `hashCode()` 必须相同。

`SetDemo2` 两次添加字段相同的 `Student`。类上的 Lombok `@Data` 生成了 `equals()` 和 `hashCode()`，因此相同字段的学生会被当作重复对象，只保留一份。`SetDemo1` 打印字符串的 `hashCode()`，只是帮助观察哈希值；**不能单看哈希值就判定两个对象相等**。

从实现结构看，可以先把 `HashSet` 理解为借助哈希表存储元素；哈希冲突时会用链表等结构，条件满足时也可能用树结构。学习应用时，先掌握“去重依赖 `equals()`/`hashCode()`”比记内部细节更重要。

### `TreeSet`：排序与比较规则

`TreeSet` 也不重复、无索引，但遍历时按比较规则排序。`SetDemo1` 的 `TreeSet<Integer>` 会按整数的自然顺序输出；自定义的 `Teacher` 则需要提供比较规则，常见两种方式：

| 方式 | 写在哪里 | 对应示例 |
| --- | --- | --- |
| 自然排序：实现 `Comparable<Teacher>` 并重写 `compareTo()` | `Teacher` 类内部 | 你的 `Teacher.compareTo()` 按年龄比较 |
| 外部排序：创建 `TreeSet` 时传入 `Comparator<Teacher>` | 集合创建处 | `SetDemo3` 中的匿名内部类按年龄比较 |

```java
TreeSet<Teacher> teachers = new TreeSet<>(
        (a, b) -> Integer.compare(a.getAge(), b.getAge()));
```

**当前 `SetDemo3` 传入了 `Comparator`，所以采用的是这个外部规则；`Teacher.compareTo()` 此时不会参与排序。** 比较结果小于 `0`、等于 `0`、大于 `0`，分别表示排在前面、视为相等、排在后面。

`TreeSet` 把**比较结果为 `0`** 的两个元素视为重复。你的比较器只比较年龄，因此“老陈”和“老李”虽然姓名、薪水不同，但都为 40 岁，只会保留一个。如果想按年龄排序，同时保留不同姓名的老师，可以在年龄相同时继续比较姓名：

```java
TreeSet<Teacher> teachers = new TreeSet<>((a, b) -> {
    int result = Integer.compare(a.getAge(), b.getAge());
    return result != 0 ? result : a.getName().compareTo(b.getName());
});
```

这里仍会把**同年龄且同姓名**的两位老师视为重复；如果业务上连他们也要区分，就需要再比较一个能区分身份的字段。与 `HashSet` 不同，`TreeSet` 的这个判重依据来自比较规则，不是单纯看对象的 `equals()`。

**选用提示：需要普通去重用 `HashSet`；还要保持插入顺序用 `LinkedHashSet`；要排序去重用 `TreeSet`，并特别留意比较结果为 `0` 的含义。**

### 对照自己的源码

<SourceCode id="collections-05" />

---
依据：`notes/13集合.md` 与对应练习源码。[下载原笔记](/notes/collections.md){download} · [返回本章目录](/collections/)
