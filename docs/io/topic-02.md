---
title: 字节流与文件复制
description: 输入输出流、资源关闭和复制
prev:
  text: File、递归与编码
  link: /io/topic-01
next:
  text: 字符流与缓冲流
  link: /io/topic-03
---
<ReadingTools chapter="文件与 IO 流" chapterLink="/io/" />

# 字节流与文件复制

## 4.文件字节输入流：读文件

`InputStream` 是字节输入流的父类；`FileInputStream` 从文件读取字节。**输入**是相对于程序而言：文件 → 程序。`read()` 返回 `int`，读取结束时返回 `-1`。

| 方式 | 示例 | 特点 |
| --- | --- | --- |
| 每次一个字节 | `int b = is.read()` | 简单，但频繁读取效率较低；不能直接把中文的单个字节转成字符 |
| 每次读入缓冲数组 | `int len = is.read(buffer)` | 只使用本次实际读到的 `len` 个字节；汉字等多字节字符可能跨两次读取 |
| 一次性读取 | `byte[] all = is.readAllBytes()` | 可一次解码完整内容；文件较大时会占用大量内存 |

```java
try (InputStream is = new FileInputStream("15-file-io/src/test1.txt")) {
    byte[] bytes = is.readAllBytes();
    System.out.println(new String(bytes, StandardCharsets.UTF_8));
}
```

`read(buffer)` 可能只读入一部分，所以处理时用 `new String(buffer, 0, len, StandardCharsets.UTF_8)`，不能无视 `len`。但即使这样，**每批单独解码**仍可能切断一个汉字；完整文本可先读完再解码，后续还会学到专门处理字符的流。`try` 后的括号是自动关闭资源的写法；当前 `FileInputStreamDemo1/2/3` 尚未关闭输入流，练习后应养成关闭习惯。

## 5.文件字节输出流：写文件

`OutputStream` 是字节输出流的父类；`FileOutputStream` 向文件写入字节。**输出**是程序 → 文件。

```java
try (OutputStream os = new FileOutputStream("15-file-io/src/test2.txt")) {
    os.write(97); // 写入单个字节：字母 a
    os.write("我爱你666".getBytes(StandardCharsets.UTF_8));
}
```

| 方法 | 作用 |
| --- | --- |
| `write(int b)` | 写一个字节；不是把整数转成十进制文字 |
| `write(byte[] bytes)` | 写整个字节数组 |
| `write(bytes, offset, length)` | 从数组的 `offset` 开始写 `length` 个字节 |
| `new FileOutputStream(path, true)` | 追加写入；不传 `true` 时会覆盖原有内容 |

`FileOutputStreamDemo1` 中 `write(bytes, 0, 3)` 写的是**前 3 个字节**，不是前 3 个汉字；若编码是 UTF-8，示例里的第一个汉字通常占 3 字节。`"\r\n"` 是换行的两个控制字符。写完要关闭流，`try-with-resources` 能自动完成。

## 6.复制文件：输入流与输出流配合

`CopyDemo1`、`CopyDemo2` 都用字节流复制图片：从源文件读取一批字节，再把**本次实际读到的字节数**写入目标文件。全程不把图片转成字符串，因此也适用于其他二进制文件。

```java
byte[] buffer = new byte[1024];
int len;
while ((len = fis.read(buffer)) != -1) {
    fos.write(buffer, 0, len);
}
```

最后一次读取可能不足 1024 字节，所以必须写 `len`，不能每次都写完整个 `buffer`。`FileOutputStream(destPath)` 中的目标路径要包含文件名；目标文件已存在时会被覆盖，父目录则须事先存在。复制时不要让源路径和目标路径指向同一个文件。

### 两种关闭资源的写法

| 示例 | 写法 | 要点 |
| --- | --- | --- |
| `CopyDemo1` | `try-catch-finally` | 在 `finally` 中分别判断流是否创建成功，再调用 `close()` |
| `CopyDemo2` | `try-with-resources` | 在 `try (...)` 中声明资源，离开代码块时自动关闭，包括发生异常时 |

`try-with-resources` 可以管理实现 `AutoCloseable` 的对象；`CopyDemo2` 里的 `Myclose implements Closeable` 用于演示自定义对象也能自动调用 `close()`，实际复制只需要管理输入流和输出流。资源按声明的**相反顺序**关闭。

`CopyDemo1` 的 `finally` 中要先判断 `fis != null`：如果创建输入流时就抛异常，`fis` 仍是 `null`，没有资源可关。即使外层有 `try-catch`，直接执行 `fis.close()` 也只会多产生一个无意义的 `NullPointerException`。**判空决定是否需要关闭；内层 `catch` 处理真正调用 `close()` 时可能出现的异常。**

注意当前两个 `copyFile()` 都在方法内部 `catch` 异常并打印，没有再次抛出；因此虽然方法声明了 `throws Exception`，调用方通常收不到复制过程中的异常。并且“复制成功”打印在关闭输出流之前。如果以后要让调用方可靠地判断复制是否成功，可让异常继续传给调用方，并在资源正常关闭后再报告成功。

### 对照自己的源码

<SourceCode id="io-02" />

---
依据：`notes/15文件与IO流.md` 与对应练习源码。[下载原笔记](/notes/io.md){download} · [返回本章目录](/io/)
