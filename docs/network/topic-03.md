---
title: TCP 连接与多客户端
description: Socket、服务端接入与线程
prev:
  text: UDP 数据包收发
  link: /network/topic-02
next:
  text: 浏览器访问与线程池
  link: /network/topic-04
---
<ReadingTools chapter="网络通信" chapterLink="/network/" />

# TCP 连接与多客户端

## 8.TCP：建立连接后通过流通信

TCP 提供可靠、有序的**字节流**通信，先建立连接，再通过 Socket 的输入流和输出流传输数据。连接中断等情况仍可能导致通信失败，写入正常返回也不代表对方的业务代码已经处理完成。

| API | 作用 |
| --- | --- |
| `new ServerSocket(9999)` | 服务端绑定 TCP 端口并监听连接 |
| `ss.accept()` | 等待并接收一个连接，返回服务端这一侧的 `Socket` |
| `new Socket("127.0.0.1", 9999)` | 客户端连接本机的 TCP `9999` 端口 |
| `socket.getInputStream()` | 取得当前连接的字节输入流 |
| `socket.getOutputStream()` | 取得当前连接的字节输出流 |
| `socket.getInetAddress()` / `getPort()` | 获取对端 IP / 对端端口 |

`ServerSocket` 负责接待新连接；`accept()` 返回的 `Socket` 负责与**本次连接的客户端**通信。客户端和服务端各有自己的 Socket 对象，分别代表连接两端。一个 TCP 连接支持双向通信，当前示例只实现客户端发送、服务端接收。

### 一次收发：`demo4tcp1`

客户端取得输出流并包装为 `DataOutputStream`，先写编号，再写消息；服务端用 `DataInputStream` 按相同顺序读取：

```java
// 客户端
dos.writeInt(1);
dos.writeUTF("你好");

// 服务端
int id = dis.readInt();
String msg = dis.readUTF();
```

两边的**数据类型与顺序必须一致**。TCP 本身不保留应用消息边界，不能认为每次 `write()` 就一定对应对方一次普通 `read()`。本例的 `writeUTF()` 写入长度信息和特定 UTF 编码的数据，`readUTF()` 按此格式读取一条完整字符串；它们需要配对使用，不能简单替换为原始 UTF-8 字节读写。

### 循环收发：`demo5tcp2`

客户端在循环中读键盘输入，再调用 `writeUTF()`；服务端在循环中调用 `readUTF()`，可以持续读取**同一个客户端**的消息。

`accept()` 等待的是新连接；`readUTF()` 等待的是当前连接上的完整字符串。没有足够数据、也没有遇到流结束或错误时，当前线程会停在那里等待。

## 9.对话重点：为什么 UDP 能接多个客户端，TCP 要加线程

关键在于**这次读取在等谁的数据**：

| 当前示例 | 接收范围 | 等待行为 |
| --- | --- | --- |
| UDP 的 `socket.receive(packet)` | 不同客户端发往这个 UDP Socket 的数据包 | 等下一个数据包，不固定等某个客户端 |
| TCP 的 `socket` 输入流 | 只属于这一个客户端连接的数据 | 当前客户端不发消息，就等待这个连接 |

`demo5tcp2` 只在循环外执行了一次 `ss.accept()`。假设接收的是 A，后面的循环就一直读取 A 的消息，B 的消息不会进入 A 的输入流。其他客户端可能已经建立连接、正在等待服务端接待，但这段程序没有再次 `accept()` 并处理它们。

即使把 `accept()` 放进外层循环，若同一线程接收 A 后就进入读取 A 的内层循环，也无法及时回到外层接待 B。因此 `demo6tcp3` 把工作分给不同线程：

```java
while (true) {
    Socket socket = ss.accept();
    new ServerReader(socket).start();
}
```

```text
主线程：循环 accept()，接收新连接并交给子线程
线程 A：读取客户端 A 的消息
线程 B：读取客户端 B 的消息
线程 C：读取客户端 C 的消息
```

`ServerReader` 用成员变量保存分配给自己的 `socket`，在 `run()` 中持续读取。A 没发消息时，只让负责 A 的线程等待；主线程仍能接待新客户端，其他读取线程也能继续工作。这里要调用 `start()`；直接 `run()` 会让主线程自己执行读取循环。

**UDP 也会阻塞，只是等待范围不同；TCP 也不是协议上强制要求多线程。** 当前学的是阻塞式 IO，用独立线程处理各连接容易理解。以后还可以用 NIO 等方式让一个线程管理多个连接。UDP 如果处理一个包耗时很长，也可能需要线程池协助处理。

## 10.TCP 示例的退出与资源关闭

`demo5tcp2` / `demo6tcp3` 客户端输入 `exit` 时，没有把该文本发送出去，而是调用 `dos.close()`：关闭 Socket 输出流也会关闭关联的 Socket。服务端读完已有数据后，再执行 `readUTF()` 通常会因流结束抛出 `EOFException`。

`demo6tcp3.ServerReader` 捕获异常、打印下线提示后结束当前读取线程；主线程仍在 `accept()`，所以服务端可以继续接收其他客户端。当前代码把所有异常统一打印为“下线”，但其他读取错误也可能进入这里，不能仅凭提示认定都是正常退出。

`demo4tcp1`～`demo6tcp3` 的服务端尚未完整关闭资源：单连接示例用完应关闭连接和监听 Socket；多客户端示例应在每个读取线程结束时关闭它负责的 Socket，监听 Socket 则在服务端整体停止时关闭。这三个 TCP 服务端都绑定 `9999`，按当前写法一次运行一个即可。

### 对照自己的源码

<SourceCode id="network-03" />

---
依据：`notes/17网络通信.md` 与对应练习源码。[下载原笔记](/notes/network.md){download} · [返回本章目录](/network/)
