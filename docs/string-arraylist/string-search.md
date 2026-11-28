---
title: 长度、查找与截取
description: 下标和 substring 的结束位置
prev:
  text: 内容比较与常量池
  link: /string-arraylist/string-compare
next:
  text: 替换、空白、拆分与转换
  link: /string-arraylist/string-transform
---
<ReadingTools chapter="String 与 ArrayList" chapterLink="/string-arraylist/" />

# 长度、查找与截取

字符串与数组一样从下标 `0` 开始。`length()` 返回长度，`charAt(i)` 取指定位置的字符；合法字符下标为 `0` 到 `length()-1`。

<SourceCode id="str-mask" />

`substring(begin, end)` 包含起点，不包含终点。手机号示例中的 `substring(0,3)` 取前 3 位，`substring(7)` 从下标 7 取到末尾，再与 `"****"` 拼接。原字符串没有被修改。

| API | 用途 | 找不到时 |
| --- | --- | --- |
| `contains(text)` | 是否包含指定片段 | `false` |
| `startsWith(text)`、`endsWith(text)` | 判断首尾 | `false` |
| `indexOf(text)`、`lastIndexOf(text)` | 查首次、末次位置 | `-1` |

```java
"banana".indexOf("na")      // 2
"banana".lastIndexOf("na")  // 4
"HelloWorld".substring(0,5) // Hello
```

`substring` 的边界不合法、`charAt` 下标越界时会抛异常。笔记中的这些 API 是扩展速查；当前 `StringDemo1` 实际使用了 `length()`、`equals()`、`substring()`。

---
依据：`notes/09String和ArrayList.md` 与对应 Java 源码。[下载原笔记](/notes/string-arraylist.md){download} · [返回本章目录](/string-arraylist/)
