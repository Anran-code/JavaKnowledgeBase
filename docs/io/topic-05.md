---
title: 转换流、数据流与 Commons IO
description: 编码转换、专用流和框架
prev:
  text: 乱序句子重排
  link: /io/topic-04
next:
  text: IO 知识串联
  link: /io/topic-06
---
<ReadingTools chapter="文件与 IO 流" chapterLink="/io/" />

# 转换流、数据流与 Commons IO

## 10.转换流：指定文本的编码

`demo12inputstreamreader.Demo1` 用 `InputStreamReader` 把**字节输入流转换成字符输入流**，并指定源文件的编码，再用 `BufferedReader` 按行读取：

```java
try (BufferedReader br = new BufferedReader(
        new InputStreamReader(
                new FileInputStream("15-file-io/src/test1_GBK.txt"), "GBK"))) {
    String line;
    while ((line = br.readLine()) != null) {
        System.out.println(line);
    }
}
```

关键是**解码使用的字符集要与文件实际编码一致**。程序源代码使用 UTF-8，并不意味着读取的每个文件都是 UTF-8。`InputStreamReader` 负责解码，`BufferedReader` 在外层提供 `readLine()`；反向写文本时，可用 `OutputStreamWriter` 指定编码。

## 11.打印流与数据流

### `PrintStream`：方便地打印文本

`PrintStreamDemo1` 把 `97`、`'a'`、`true` 用 `println()` 写入文件，每次会转成可读文本并换行。`new PrintStream(path)` 默认覆盖文件；示例中注释的 `new PrintStream(new FileOutputStream(path, true))` 可追加。与 `FileOutputStream.write(97)` 写单个字节 `a` 不同，`ps.println(97)` 写的是文本 `97`。`PrintStream` 的写入方法通常不抛 `IOException`，需检查写入错误时可调用 `checkError()`。

### `DataOutputStream` / `DataInputStream`：按类型写读数据

`DataStreamDemo2` 依次写入 `byte`、`char`、UTF 字符串、`double`；`DataStreamDemo3` 按**相同顺序和类型**读取：

```java
dos.writeByte(34);
dos.writeChar(97);
dos.writeUTF("你好");
dos.writeDouble(98.8);

// 读取端：readByte() → readChar() → readUTF() → readDouble()
```

数据流保存的是带类型约定的**二进制数据**，示例文件虽叫 `dos.txt`，也不能把它当普通文本直接打开阅读。读取顺序或类型不一致会得到错误数据或抛异常；文件读完继续读取也会抛 `EOFException`。`writeUTF()` 使用数据流规定的 UTF 格式，与直接写 UTF-8 字节不同。

## 12.简单 IO 框架：Apache Commons IO

`demo14commonsioframe.CommonsIoDemo1` 使用外部 JAR `15-file-io/lib/commons-io-2.22.0.jar` 提供的 `FileUtils`。这是第三方库，使用前要把 JAR 加入项目依赖或类路径。

| 示例调用 | 作用 |
| --- | --- |
| `FileUtils.copyFile(source, destination)` | 复制文件，省去自己写字节循环 |
| `FileUtils.delete(file)` | 删除指定文件或目录；属于实际磁盘操作 |

`FileUtils` 帮你封装常见 IO 步骤，但路径、目标文件和异常仍要正确处理。当前 `CommonsIoDemo1` 的删除目标是桌面上的截图，运行它会尝试删除那个真实文件；练习复制时可单独运行复制操作。

### 对照自己的源码

<SourceCode id="io-05" />

---
依据：`notes/15文件与IO流.md` 与对应练习源码。[下载原笔记](/notes/io.md){download} · [返回本章目录](/io/)
