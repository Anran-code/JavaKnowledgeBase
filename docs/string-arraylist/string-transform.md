---
title: 替换、空白、拆分与转换
description: 常用 String API 的返回值和输入规则
prev:
  text: 长度、查找与截取
  link: /string-arraylist/string-search
next:
  text: 登录名与号码脱敏
  link: /string-arraylist/string-practice
---
<ReadingTools chapter="String 与 ArrayList" chapterLink="/string-arraylist/" />

# 替换、空白、拆分与转换

许多常用字符串 API 都返回新值。下面的写法来自你的原笔记，**并非 `StringDemo1` 中已调用的全部方法**。

| 需求 | API | 注意点 |
| --- | --- | --- |
| 替换普通文字 | `replace(old,new)` | 按字面内容替换 |
| 首尾去空白 | `trim()`、`strip()` | `strip()` 能处理更多 Unicode 空白 |
| 拆成数组 | `split(regex)` | 参数是正则表达式 |
| 拼接多项 | `String.join(delimiter, items...)` | 返回新字符串 |
| 重复文本 | `repeat(count)` | 次数不能为负 |
| 格式化 | `String.format(...)` | 按占位符生成新字符串 |

```java
String cleaned = "  Java  ".trim();       // Java
String[] parts = "a,b,c".split(",");
String address = "192.168.1.1";
String[] numbers = address.split("\\."); // Java 字符串里用 \ 表示正则转义
```

`split()`、`replaceAll()` 接收正则表达式，点号等特殊字符不能照普通文字直接写；只想按普通文本替换时用 `replace()`。`toUpperCase()`、`toLowerCase()`、`strip()` 等也不改变原对象。

类型转换常见写法：`String.valueOf(123)` 得到字符串；`Integer.parseInt("123")` 得到整数。后者收到非数字文本会抛 `NumberFormatException`。从字节数组解码或编码成字节时，应指定相同字符集。

---
依据：`notes/09String和ArrayList.md` 与对应 Java 源码。[下载原笔记](/notes/string-arraylist.md){download} · [返回本章目录](/string-arraylist/)
