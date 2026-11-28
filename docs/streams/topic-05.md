---
title: Stream 使用总结
description: 什么时候用流，什么时候保留普通循环
prev:
  text: Collections 与扑克牌排序
  link: /streams/topic-04
next:
  text: 文件与 IO 流
  link: /io/
---
<ReadingTools chapter="Stream 流" chapterLink="/streams/" />

# Stream 使用总结

## 10.现阶段记住这些

```text
集合/数组 → 获取 Stream → 中间操作（可接多个）→ 终结操作
```

- Stream 是一次性的处理流水线，不是集合；执行终结操作后，要从数据源重新获取流。
- `filter()` 负责筛选，`map()` 负责转换，`sorted()` 负责排序。
- 终结操作的返回值决定接收类型：`count()` 是 `long`，`max()` 是 `Optional<T>`，`collect(...)` 由收集器决定。
- `Comparable` 写对象自身的默认顺序；`Comparator` 写可独立使用的比较规则。

### 对照自己的源码

<SourceCode id="streams-05" />

---
依据：`notes/14Stream流.md` 与对应练习源码。[下载原笔记](/notes/streams.md){download} · [返回本章目录](/streams/)
