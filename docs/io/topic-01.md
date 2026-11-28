---
title: File、递归与编码
description: 路径对象、遍历和字符编码
prev:
  text: 本章导读
  link: /io/
next:
  text: 字节流与文件复制
  link: /io/topic-02
---
<ReadingTools chapter="文件与 IO 流" chapterLink="/io/" />

# File、递归与编码

## 1.`File`：表示文件或目录的路径

`new File(路径)` 创建的是**路径对象**，不会自动在磁盘上创建文件或文件夹。相对路径通常相对于程序运行时的工作目录；在本项目根目录运行时，`15-file-io/src/anran.txt` 指向该模块中的文件。也可以使用绝对路径。

| 方法 | 含义 |
| --- | --- |
| `exists()` | 路径是否存在 |
| `isFile()` / `isDirectory()` | 是否为普通文件 / 目录 |
| `getName()` / `getAbsolutePath()` | 名称 / 绝对路径 |
| `length()` | 文件大小，单位是**字节** |
| `createNewFile()` | 文件不存在时创建空文件，可能抛出 `IOException` |
| `mkdir()` / `mkdirs()` | 创建单级目录 / 连同缺失的父目录一起创建 |
| `delete()` | 删除文件或**空目录**；返回是否成功，不会自动删除非空目录 |

```java
File file = new File("15-file-io/src/anran.txt");
System.out.println(file.exists());
System.out.println(file.length());
```

`File` 负责描述和管理路径，不负责读取或写入文件内容；读写内容要用后面的 IO 流。

### 遍历目录

- `list()` 返回当前目录下的一级名称数组 `String[]`。
- `listFiles()` 返回当前目录下的一级 `File[]`，便于继续判断文件类型或递归进入子目录。
- 空目录通常返回空数组；路径不存在、不是目录或无法访问时，可能返回 `null`。遍历前要判断 `files != null`。

## 2.递归与文件搜索

递归就是方法调用自身，关键是**终止条件**和**问题逐步变小**。`RecursionDemo1` 用 `f(n) = n * f(n - 1)` 计算阶乘，并用 `n == 0 || n == 1` 结束递归。

`FileSearchDemo1` 的搜索步骤：检查目录参数 → `listFiles()` 取一级内容 → 遇到文件则检查名称 → 遇到子目录则递归搜索。目录不可访问时 `listFiles()` 可返回 `null`，因此代码先判断再遍历。

注意：当前 `searchFile()` 在找到匹配文件后使用的 `return` 只结束**当前这一次方法调用**，外层递归仍可能继续搜索其他目录；它不是“找到一个就终止整个搜索”的实现。另外，`contains(filename)` 是包含匹配；需要精确文件名时可用 `equals(filename)`。

## 3.字符编码：`String` 与字节之间转换

**编码**：字符 → 字节；**解码**：字节 → 字符。写入和读取文本时应使用相同字符集，否则可能出现乱码。

```java
byte[] bytes = "我爱你中国".getBytes("GBK"); // 按 GBK 编码
String text = new String(bytes, "GBK"); // 按 GBK 解码
```

`CharSetDemo1` 还用 `Arrays.toString(bytes)` 观察编码后的字节。`getBytes()` 和 `new String(bytes)` 不指定字符集时使用默认字符集，不要依赖运行环境碰巧一致；实际项目通常明确指定，例如 `StandardCharsets.UTF_8`。

### 对照自己的源码

<SourceCode id="io-01" />

---
依据：`notes/15文件与IO流.md` 与对应练习源码。[下载原笔记](/notes/io.md){download} · [返回本章目录](/io/)
