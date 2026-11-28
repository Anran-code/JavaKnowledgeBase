---
title: 组合操作与接收结果
description: 对照 StreamDemo3 和 StreamDemo4
prev:
  text: 创建流与常见 API
  link: /streams/topic-02
next:
  text: Collections 与扑克牌排序
  link: /streams/topic-04
---
<ReadingTools chapter="Stream 流" chapterLink="/streams/" />

# 组合操作与接收结果

## 6.结合 `StreamDemo3`：中间操作与合并流

```java
scores.stream().sorted().forEach(System.out::println); // Double 的自然顺序：升序
scores.stream().sorted((a, b) -> Double.compare(b, a))
        .limit(2).forEach(System.out::println);          // 降序后只取前两个
scores.stream().distinct().forEach(System.out::println); // 去重
scores.stream().map(s -> "加十分后：" + (s + 10))
        .forEach(System.out::println);                    // Double 转成 String
```

`sorted(比较器)` 可以临时指定排序规则；`map()` 可以改变流中的元素类型。这里的 `forEach()` 是终结操作，负责逐个输出，并不返回一个集合。

不同类型的流也能合并：

```java
Stream<String> names = Stream.of("Andy", "DouBao");
Stream<Integer> numbers = Stream.of(1, 2);
Stream<Object> both = Stream.concat(names, numbers);
```

合并后元素的共同类型是 `Object`；`names` 和 `numbers` 已作为合并流的输入，不要再单独使用它们。`concat()` 得到的流仍需终结操作才会处理。

## 7.结合 `StreamDemo4`：怎样接收处理结果

**中间操作返回的还是 Stream；真正接收结果，要看终结操作的返回类型。**

| 需求 | 写法 | 接收类型 |
| --- | --- | --- |
| 统计人数 | `teachers.stream().filter(t -> t.getAge() < 25).count()` | `long` |
| 找最高工资的老师 | `teachers.stream().max((a, b) -> Double.compare(a.getSalary(), b.getSalary()))` | `Optional<Teacher>` |
| 收集成列表 | `stream.collect(Collectors.toList())` | `List<Teacher>` |
| 收集成集合 | `stream.collect(Collectors.toSet())` | `Set<Teacher>` |
| 收集成数组 | `stream.toArray()` | `Object[]` |
| 收集成映射 | `stream.collect(Collectors.toMap(Teacher::getName, Teacher::getSalary))` | `Map<String, Double>` |
| 只逐个处理 | `stream.forEach(System.out::println)` | 没有返回值（`void`） |

`toMap()` 的两个参数分别是**从元素取得键**、**从元素取得值**的函数。`Teacher::getName` 和 `Teacher::getSalary` 是方法引用。若两个老师同名，默认 `toMap()` 会因重复键抛异常，需要另行指定合并规则；也不要依据普通 `Map` 的打印顺序判断流的排序结果。

```java
List<Teacher> result = teachers.stream()
        .filter(t -> t.getName().startsWith("A"))
        .collect(Collectors.toList());

Teacher highest = teachers.stream()
        .max((a, b) -> Double.compare(a.getSalary(), b.getSalary()))
        .orElse(null); // 空流时使用默认值；直接 get() 可能抛异常
```

一个 Stream 只能终结一次。`StreamDemo4` 中 `s1.collect(...)` 后若还要收集为 `Set`，必须重新从 `teachers.stream()` 建立流水线。若想得到 `Teacher[]`，可用 `toArray(Teacher[]::new)`；无参数的 `toArray()` 得到 `Object[]`。

### 对照自己的源码

<SourceCode id="streams-03" />

---
依据：`notes/14Stream流.md` 与对应练习源码。[下载原笔记](/notes/streams.md){download} · [返回本章目录](/streams/)
