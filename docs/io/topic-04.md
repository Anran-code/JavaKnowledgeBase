---
title: 乱序句子重排
description: 对照文件读写综合练习
prev:
  text: 字符流与缓冲流
  link: /io/topic-03
next:
  text: 转换流、数据流与 Commons IO
  link: /io/topic-05
---
<ReadingTools chapter="文件与 IO 流" chapterLink="/io/" />

# 乱序句子重排

## 9.实践：乱序句子重排

`BufferedTest2` 的流程是：从 `practice.txt` **逐行读取** → 放进 `List<String>` → 按编号排序 → 写入 `out.txt`。这把缓冲字符流、集合和 `Comparator` 结合起来了。

```java
list.sort((a, b) -> Character.compare(a.charAt(0), b.charAt(0)));
```

这段比较器只看每行的**第一个字符**。当前输入恰好是 `1.`～`9.`，所以能得到正确顺序；若出现 `10.`、空行或行首空格，就需要先解析完整编号再比较。这里直接 `list.sort(null)` 也能按当前文本的字典顺序排好，因为编号都是一位数。

要兼容多位编号和多余空格，可以读取时跳过空行，排序时取出句号前的完整数字：

```java
while ((line = br.readLine()) != null) {
    if (!line.isBlank()) {
        list.add(line);
    }
}

list.sort((a, b) -> {
    String left = a.trim();
    String right = b.trim();
    int numA = Integer.parseInt(left.substring(0, left.indexOf('.')));
    int numB = Integer.parseInt(right.substring(0, right.indexOf('.')));
    return Integer.compare(numA, numB);
});
```

`trim()` 去掉编号前后的空格；`indexOf('.')` 找到编号结束位置；`substring()` 截出编号，再由 `Integer.parseInt()` 转为整数。因此 `2.` 会排在 `10.` 前面。此写法仍假设每个非空行都有“整数`.`正文”的格式。

写出时使用 `bw.write(s)` 再写 `"\r\n"`，因为 `readLine()` 已去掉原来的换行符。跨系统运行可改用 `bw.newLine()`。此案例只整理文本顺序，不改变原来的 `practice.txt`。

### 对照自己的源码

<SourceCode id="io-04" />

---
依据：`notes/15文件与IO流.md` 与对应练习源码。[下载原笔记](/notes/io.md){download} · [返回本章目录](/io/)
