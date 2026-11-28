---
title: 浏览器访问与线程池
description: HTTP 请求与并发任务处理
prev:
  text: TCP 连接与多客户端
  link: /network/topic-03
next:
  text: 客户端与服务端怎么确定
  link: /network/topic-05
---
<ReadingTools chapter="网络通信" chapterLink="/network/" />

# 浏览器访问与线程池

## 11.浏览器访问：TCP 上的 HTTP 通信

`demo7tcp4` 练习 B/S 架构（Browser/Server，浏览器与服务端）：浏览器访问 `http://127.0.0.1:8080`，Java 服务端读取请求头，然后返回一份固定的 HTML 页面。

这里仍使用 TCP Socket 通信，但双方还要遵守 **HTTP 的消息格式**。浏览器不会按之前的 `DataInputStream.readUTF()` 格式读取数据，所以服务端需要写出 HTTP 响应：

```text
HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
Connection: close

<html>……页面内容……</html>
```

| 部分 | 作用 |
| --- | --- |
| 状态行 `HTTP/1.1 200 OK` | 协议版本、状态码和说明，`200` 表示请求成功 |
| `Content-Type` | 声明正文是 HTML，并指定字符集 |
| `Connection: close` | 告知浏览器本次响应后关闭连接 |
| 空行 | 分隔响应头与正文，不能省略 |
| HTML 正文 | 浏览器解析后展示的页面 |

HTTP/1.1 头部各行使用 `\r\n` 分隔；当前 Windows 环境的 `println()` 正好使用这种换行，跨系统编写时应明确使用协议要求的换行。这个简单示例没有设置 `Content-Length`，通过关闭连接表示响应正文结束。

### `ServerReader` 的处理流程

读取请求行与请求头，直到遇到空行 → 输出响应头与 HTML → `flush()` → 自动关闭资源。本例只处理浏览器获取固定页面的场景，暂未解析不同路径或请求正文。

`PrintStream` 显式指定 UTF-8，使实际输出字节与 `charset=utf-8` 一致。`try-with-resources` 关闭 Socket 的流时，也会关闭关联的 Socket。浏览器一次访问可能还会请求网站图标等资源，因此控制台看到多次连接不一定是程序重复执行了同一个请求。

### 本次排错：为什么浏览器下载文件而不显示文字

- 原来写成 `Content-Type::text/html...`，多了一个冒号，内容类型无法被正确识别，浏览器可能按下载处理。应写 `Content-Type: text/html; charset=utf-8`。
- `<title>` 是标签页标题；页面上的标题文字应放在 `<body>` 内的 `<h1>` 中。
- CSS 属性用冒号，字号应写 `font-size:20px`，不是 `font-size=20px`。
- 先读完浏览器请求头，再发送响应并关闭连接，避免尚未读取的请求数据导致连接被重置。修改后需要停止旧服务端、重新编译运行。

## 12.线程池优化：一个连接对应一个任务

之前是每接收一个连接，就 `new ServerReader(socket).start()` 创建一条新线程。现在主线程继续负责 `accept()`，将连接封装成任务交给线程池：

```java
ExecutorService pool = new ThreadPoolExecutor(
        3, 10, 10, TimeUnit.SECONDS,
        new ArrayBlockingQueue<>(100),
        Executors.defaultThreadFactory(),
        new ThreadPoolExecutor.AbortPolicy());

while (true) {
    Socket socket = ss.accept();
    pool.execute(new ServerReader(socket));
}
```

| 配置 | 本例含义 |
| --- | --- |
| 核心线程数 `3` | 默认随任务提交逐步创建，通常保留的工作线程数 |
| 最大线程数 `10` | 工作线程总数上限，包含核心线程 |
| 空闲时间 `10 SECONDS` | 默认仅针对超过核心数量的线程，空闲超时后回收 |
| 队列容量 `100` | 暂存最多 100 个等待执行的连接处理任务 |
| `AbortPolicy` | 无法接收任务时抛出拒绝异常 |

线程池先创建核心线程，再尝试让任务排队；队列满时才尝试增加线程至上限。**线程数到核心数量后，不会因为还有空余的最大线程名额就立刻扩容。** 工作线程完成响应后可以继续执行下一项任务，减少创建、销毁线程的开销；排队的任务暂时还没有开始读取对应 Socket。

### 为什么 `Thread` 对象也能作为任务提交

`Thread` 实现了 `Runnable`，所以当前 `ServerReader extends Thread` 可以传给 `execute(Runnable)`。此时线程池工作线程调用该对象的 `run()`，**没有启动这个 `ServerReader` 对象自身代表的新线程**。使用线程池时不再调用它的 `start()`；以后也可以直接改成 `implements Runnable`，更明确地表示它只是任务。

此优化控制了工作线程数量，但阻塞读取仍会占用工作线程，不能理解为自动支持无限客户端。当前示例尚未处理任务拒绝：如果 `execute()` 抛异常，主线程会退出接收循环，该连接也没有交给任务关闭。进一步完善时应处理拒绝并关闭未接收的 Socket，服务端整体退出时关闭监听 Socket 和线程池；不要每处理完一个请求就关闭线程池。

### 对照自己的源码

<SourceCode id="network-04" />

---
依据：`notes/17网络通信.md` 与对应练习源码。[下载原笔记](/notes/network.md){download} · [返回本章目录](/network/)
