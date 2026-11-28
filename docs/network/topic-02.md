---
title: UDP 数据包收发
description: 单次通信、循环通信与运行顺序
prev:
  text: 通信角色、地址与端口
  link: /network/topic-01
next:
  text: TCP 连接与多客户端
  link: /network/topic-03
---
<ReadingTools chapter="网络通信" chapterLink="/network/" />

# UDP 数据包收发

## 3.UDP：以数据包为单位通信

UDP 发送前不需要先建立连接，发送端把数据和目标地址放入数据包，再通过 Socket 发出去。UDP 本身**不保证送达、顺序或不重复**；`send()` 正常返回，不等于接收端已经收到。

| Java 类 | 作用 |
| --- | --- |
| `DatagramSocket` | 通信端点，负责发送或接收数据包 |
| `DatagramPacket` | 保存待发送的数据与目标地址，或保存收到的数据与发送方地址 |

这两者可以理解为“收发工具”和“装消息的包”。发送端与接收端都使用 `DatagramSocket`，本例称作客户端、服务端，是代码分工，并不是 UDP 限制它们只能发或只能收。

## 4.一次发送：`demo2udp1.UDPClientDemo1`

流程：创建发送端 → 把字符串编码成字节 → 封装目标 IP 与端口 → 发送 → 关闭。

```java
try (DatagramSocket socket = new DatagramSocket(7777)) {
    byte[] bytes = "Hello World!".getBytes(StandardCharsets.UTF_8);
    DatagramPacket packet = new DatagramPacket(
            bytes, bytes.length,
            InetAddress.getByName("127.0.0.1"), 8080);
    socket.send(packet);
}
```

`new DatagramSocket(7777)` 绑定的是**发送端自己的本地端口**；数据包里的 `8080` 才是接收端目标端口。构造数据包时传入 `bytes.length`，单位是字节，不能拿字符串的字符数代替。

当前源码使用 `getBytes()` 的默认字符集；笔记示例显式使用 `StandardCharsets.UTF_8`，接收端也应一致。该常量需要导入 `java.nio.charset.StandardCharsets`。

## 5.一次接收：`demo2udp1.UDPServiceDemo2`

流程：绑定接收端口 → 准备接收缓冲区和数据包 → 等待数据 → 按实际长度解码。

```java
try (DatagramSocket socket = new DatagramSocket(8080)) {
    byte[] buffer = new byte[1024 * 4];
    DatagramPacket packet = new DatagramPacket(buffer, buffer.length);
    socket.receive(packet);

    String text = new String(packet.getData(), packet.getOffset(),
            packet.getLength(), StandardCharsets.UTF_8);
    System.out.println(text);
}
```

`receive()` 默认会**阻塞当前线程**，也就是停在这一句等待数据；收到数据包后才继续执行。它不会自动创建新线程。当前例子只调用一次，所以只接收一个数据包。

| 接收后读取的方法 | 含义 |
| --- | --- |
| `packet.getLength()` | 本次实际收到的字节数，不是缓冲区总容量 |
| `packet.getData()` / `getOffset()` | 存放数据的字节数组 / 本次数据的起始位置 |
| `packet.getAddress()` | 发送方的 IP 地址 |
| `packet.getPort()` | 发送方的端口 |

只解码实际收到的那一段，避免把未使用的缓冲区也当文本。每次 `receive()` 接收一个数据报；如果数据报超过本次接收容量，超出部分会被截断，并不会像文件流那样留到下次继续读取。

## 6.循环收发：`demo3udp2`

发送端用 `Scanner.nextLine()` 在循环中读输入，每输入一行就发送一个数据包。这里使用无参数的 `new DatagramSocket()`，本地端口由系统分配，因此服务端打印的发送方端口不一定是 `7777`。

接收端将 `receive()` 放进 `while (true)`，收到一个包就解析、打印，然后等待下一个。多个客户端可以把消息发往同一个接收端；这个服务端按包逐个处理，不代表每个客户端都有一个专属线程。

客户端输入 `exit` 时，代码先判断、关闭客户端 Socket 并退出循环，**没有把 `exit` 发给服务端**。所以服务端不会跟着退出，仍会在下一次 `receive()` 等待数据；它的循环目前需要手动停止程序。

## 7.运行示例时注意什么

- 先启动对应的服务端，再启动客户端；服务端未准备好时发送的 UDP 消息可能丢失。
- 两个包中的服务端都绑定本机 UDP `8080`，按当前写法不要同时运行，否则通常会出现端口被占用的绑定异常。
- 目标 IP 和目标端口都要对应接收端；端口号是 `8080` 并不意味着本例使用 HTTP，这里仍是 UDP。
- 字符集要一致。尤其跨电脑发送中文时，可在编码和解码两侧都明确指定 UTF-8。
- Socket 不再使用时应关闭，释放本地端口等资源；一次接收的源码目前没有显式关闭，笔记示例用 `try-with-resources` 自动关闭。

### 对照自己的源码

<SourceCode id="network-02" />

---
依据：`notes/17网络通信.md` 与对应练习源码。[下载原笔记](/notes/network.md){download} · [返回本章目录](/network/)
