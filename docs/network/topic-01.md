---
title: 通信角色、地址与端口
description: IP、端口和 InetAddress
prev:
  text: 本章导读
  link: /network/
next:
  text: UDP 数据包收发
  link: /network/topic-02
---
<ReadingTools chapter="网络通信" chapterLink="/network/" />

# 通信角色、地址与端口

## 1.网络通信的基本要素

网络通信需要知道**对方在哪里、交给哪个通信端点、遵守什么协议**。

| 要素 | 作用 | 本例 |
| --- | --- | --- |
| IP 地址 | 定位通信的主机地址 | `InetAddress.getLocalHost()` 取得本机地址 |
| 端口 | 配合 IP、协议找到对应的 Socket | 接收端绑定 UDP 端口 `8080` |
| 协议 | 规定数据通信方式 | UDP |

同一台电脑也可以运行发送端和接收端进行通信。本机练习可使用回环地址 `127.0.0.1`；跨电脑通信时，发送端应填写接收端电脑可达的 IP，不能仍把自己的本机地址当作目标。

## 2.`InetAddress`：表示 IP 地址

`InetAddressDemo1` 先查询本机，再用域名查询另一台主机的地址。

| API | 作用 |
| --- | --- |
| `InetAddress.getLocalHost()` | 根据本机主机名获取本机地址，不保证就是 `127.0.0.1` |
| `InetAddress.getByName("www.github.com")` | 根据域名或 IP 字符串获取地址对象；域名通常需要解析 |
| `getHostAddress()` | 返回 IP 地址字符串 |
| `getHostName()` | 获取主机名，可能涉及名称查询 |
| `isReachable(5000)` | 在给定超时时间内尝试探测地址是否可达，单位毫秒 |

`isReachable()` 返回 `false` 不一定表示网站打不开，也可能是探测被防火墙等限制；它并不检查某个业务端口是否正常服务。域名解析也不等于已连接到对方的应用程序。

### 对照自己的源码

<SourceCode id="network-01" />

---
依据：`notes/17网络通信.md` 与对应练习源码。[下载原笔记](/notes/network.md){download} · [返回本章目录](/network/)
