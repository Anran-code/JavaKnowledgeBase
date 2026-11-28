---
title: IO 知识串联
description: 按数据类型和用途选择流
prev:
  text: 转换流、数据流与 Commons IO
  link: /io/topic-05
next:
  text: 线程与线程池
  link: /threads/
---
<ReadingTools chapter="文件与 IO 流" chapterLink="/io/" />

# IO 知识串联

## 13.目前的知识串联

```text
File：定位、创建、遍历文件与目录
递归：进入多级目录
编码/解码：字符 ↔ 字节
输入流：文件 → 程序；输出流：程序 → 文件
复制文件：循环 read(buffer) → write(buffer, 0, len)
字符流：Reader 读文本；Writer 写文本
缓冲流：包装基础流；按行读写文本；辅助文件复制
转换流：按指定字符集把字节转换为字符
打印流：把值打印为文本；数据流：按类型写读二进制值
Commons IO：用第三方工具方法完成常见文件操作
```

读取文件时先判断内容是**字节数据还是文本**；文本必须按正确字符集解码，图片等二进制文件应直接用字节流。处理文本的行时可用 `BufferedReader` / `BufferedWriter`。

### 对照自己的源码

<SourceCode id="io-06" />

---
依据：`notes/15文件与IO流.md` 与对应练习源码。[下载原笔记](/notes/io.md){download} · [返回本章目录](/io/)
