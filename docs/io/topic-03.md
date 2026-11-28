---
title: 字符流与缓冲流
description: 按字符处理文本与缓冲层
prev:
  text: 字节流与文件复制
  link: /io/topic-02
next:
  text: 乱序句子重排
  link: /io/topic-04
---
<ReadingTools chapter="文件与 IO 流" chapterLink="/io/" />

# 字符流与缓冲流

## 7.字符流：按字符读写文本

`Reader` / `Writer` 是字符输入流 / 输出流的父类；`FileReader` / `FileWriter` 用于读取、写入文本文件。字符流负责在**文件字节**和**Java 字符**之间进行解码或编码，适合文本；图片等二进制文件仍用字节流。

### `FileReaderDemo1`：读取文本

```java
try (Reader reader = new FileReader("15-file-io/src/test1.txt")) {
    char[] buffer = new char[3];
    int len;
    while ((len = reader.read(buffer)) != -1) {
        System.out.println(new String(buffer, 0, len));
    }
}
```

`read(buffer)` 返回本次读入的**字符数**，到文件结尾返回 `-1`。最后一次可能不足 3 个字符，所以构造字符串时要用 `len`。与每批字节直接解码相比，`FileReader` 会按字符集处理跨批次的字节，不会把一个汉字的编码字节拆开后分别解码。Java 的 `char` 是 UTF-16 代码单元，少数补充字符（如部分 emoji）仍可能占两个 `char`，不能认为每个 `char` 都是一个完整的可见字符。

### `FileWriterDemo1`：写入文本

| 写法 | 作用 |
| --- | --- |
| `write('s')`、`write(98)` | 写一个字符；整数 `98` 对应字符 `b`，不是文字 `98` |
| `write("abc")` | 写字符串 |
| `write(char[])` | 写字符数组 |
| `write("\r\n")` | 写入换行字符 |
| `flush()` | 将流中尚未写出的内容刷新出去，流仍可继续使用 |
| `close()` | 关闭流；关闭时也会刷新 |

`new FileWriter(path)` 默认覆盖原文件；`new FileWriter(path, true)` 用于追加。示例中的 `try-with-resources` 会自动关闭流，因此末尾单独的 `flush()` 不是必须的；需要**保持流打开并让已写内容及时可见**时才主动调用。`FileReader` / `FileWriter` 不指定字符集时使用默认字符集，实际读写应确保字符集与文件一致，必要时使用可指定 `Charset` 的构造方法。

## 8.缓冲流：给基础流加一层缓冲

缓冲流用**包装**的方式增强已有的文件流：先创建基础流，再把它交给对应的 `Buffered...` 流。它们仍按原来的方向读写，字节流处理字节，字符流处理文本。

| 基础流 | 缓冲流 | 用途 |
| --- | --- | --- |
| `FileInputStream` | `BufferedInputStream` | 缓冲读取字节 |
| `FileOutputStream` | `BufferedOutputStream` | 缓冲写入字节 |
| `FileReader` | `BufferedReader` | 缓冲读取字符，并提供 `readLine()` |
| `FileWriter` | `BufferedWriter` | 缓冲写入字符，并提供 `newLine()` |

`demo9bufferedinputstream.CopyDemo1` 用 `BufferedInputStream` 和 `BufferedOutputStream` 包装文件流，再循环 `read(buffer)` / `write(buffer, 0, len)` 复制图片。缓冲可减少底层读写操作；代码里的计数 `i` 统计的是**循环读取次数**，不是实际磁盘访问次数。输出流中的数据可能还停留在缓冲区，`flush()` 会将其送往下层流，正常 `close()` 也会刷新。

```java
try (BufferedInputStream in = new BufferedInputStream(new FileInputStream(src));
     BufferedOutputStream out = new BufferedOutputStream(new FileOutputStream(dest))) {
    byte[] buffer = new byte[1024];
    int len;
    while ((len = in.read(buffer)) != -1) {
        out.write(buffer, 0, len);
    }
}
```

关闭外层缓冲流时，也会关闭其包装的基础流。你的示例把内外两层都放进 `try (...)`，能运行；只管理最外层通常更简洁。`BufferedWriterDemo1` 与之前的 `FileWriterDemo1` 写法相似，只是把 `FileWriter` 包装为 `BufferedWriter`。

### 按行读取与写入

`BufferedReader.readLine()` 一次返回一行**不含换行符**的文本，文件结束时返回 `null`。不能用 `-1` 判断，因为它返回的是 `String`。写回多行时，要自己补换行；`BufferedWriter.newLine()` 可写入当前系统的行分隔符。

```java
String line;
while ((line = reader.readLine()) != null) {
    writer.write(line);
    writer.newLine();
}
```

### 对照自己的源码

<SourceCode id="io-03" />

---
依据：`notes/15文件与IO流.md` 与对应练习源码。[下载原笔记](/notes/io.md){download} · [返回本章目录](/io/)
