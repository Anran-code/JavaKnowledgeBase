---
title: 群聊私聊与完整消息锁
description: Socket 读取归口与发送错误
prev:
  text: 客户端、服务端与消息协议
  link: /chat/topic-01
next:
  text: 未读提示与最近历史
  link: /chat/topic-03
---
<ReadingTools chapter="网络聊天室" chapterLink="/chat/" />

# 群聊私聊与完整消息锁

## 4.在线名单与群聊：

服务端保存 `Map<Socket, String>`，从连接映射到昵称。当前实际使用 ConcurrentHashMap，支持多客户端线程并发登录、退出和遍历；设计稿中早期的 HashMap 已不再是当前实现。

收到登录消息后记录映射，再广播在线名单。发送名单前先复制出昵称列表，以该快照的 size 和元素编码，保证“人数”与紧随其后的昵称数量一致。

群聊流程：读取正文 → 通过当前 Socket 查发送人 → 服务端添加一次时间 → 广播给所有在线连接，**包括发送者自己**。

客户端用服务端回传的内容显示自己的消息，避免本地先添加一次、收到回传后又重复一次。

## 5.为什么私聊窗口不单独读 Socket？

所有群聊、私聊和名单消息共用登录时建立的连接。客户端只有一个 ClientReaderThread 读取它，再根据类型分发给相应窗口。

如果每个私聊窗口都开线程读取同一个输入流，就可能一个线程读走类型，另一个读走正文，协议立即错位。因此私聊窗口只负责显示与发起操作，不创建新 Socket 或独立接收线程。

## 6.私聊发送与错误处理：

右键在线用户 → 点击“私聊” → 以对方昵称查找或创建 PrivateChatFrame。`privateFrames` 保存“对方昵称 → 窗口”，重复打开时复用已有窗口。

服务端遍历 onlineSocket 的 entrySet，按昵称查目标连接。Map 没有直接“通过 value 唯一查 key”的保证：同一昵称可能对应多个连接。当前代码遇到多个同名接收者时返回错误，不随意选一个。

私聊先保存历史成功，再把同一条 PrivateMessage 发给接收者和发送者。对方离线、昵称歧义或保存失败，返回专门的错误消息；这类业务失败不应直接当作整个连接断开。

写入成功只表示消息已写到本地网络输出流，不等于对方已经阅读。若历史已保存但接收方连接中断，服务端也会返回相应提示。

## 7.锁住一条完整消息：

多个客户端处理线程可能同时给同一目标发送群聊、私聊和名单，必须避免字段交错：

```java
synchronized (target) {
    target.getOutputStream().write(packet);
    target.getOutputStream().flush();
}
```

先用 ByteArrayOutputStream 在内存中编码完整消息，再在同一个 Socket 锁下整条写出。这样既避免并发写入交错，也避免编码中途失败后向连接留下半条消息。

**ConcurrentHashMap 保护集合操作，Socket 锁保护消息写入，两者解决的不是同一个问题。** 客户端不同窗口共用连接发送时也采取同样的整条写入保护。

### 对照自己的源码

<SourceCode id="chat-02" />

---
依据：`notes/实战03-网络聊天室.md` 与对应练习源码。[下载原笔记](/notes/chat.md){download} · [返回本章目录](/chat/)
