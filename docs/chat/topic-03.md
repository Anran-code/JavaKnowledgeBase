---
title: 未读提示与最近历史
description: 样式、历史格式、去重和保留范围
prev:
  text: 群聊私聊与完整消息锁
  link: /chat/topic-02
next:
  text: 聊天室技术复盘
  link: /chat/topic-04
---
<ReadingTools chapter="网络聊天室" chapterLink="/chat/" />

# 未读提示与最近历史

## 8.未读提示与消息样式：

- 私聊窗口已打开：把收到的消息交给对应窗口。
- 窗口未打开：`unreadMessages` 按对方昵称累计条数，在列表后显示数字。
- 新建窗口：向服务端查询历史，成功加载后才清除未读数；失败时保留提示。

当前未打开窗口时主要保存未读计数，消息正文由服务端历史负责提供。超过 50 条时只保留最近 50 条，因此未读数字可能大于最终可加载的消息数。

ChatMessagePane 使用 JTextPane 的样式：发送人和时间用较小的宋体、深灰色；自己发送的消息右对齐、绿色，别人的消息左对齐、蓝色。消息头和正文分开插入，避免时间重复拼接到正文末尾。

## 9.私聊历史的数据格式：

PrivateMessage 保存：会话内递增 ID、发送时间 sentAt、发送者、接收者、正文。文件与网络共用这套顺序：

```java
out.writeLong(id);
out.writeLong(sentAt);
out.writeUTF(sender);
out.writeUTF(recipient);
out.writeUTF(content);
```

读取时依次 `readLong()`、`readLong()`、三个 `readUTF()`。原始数据与显示文本分离，时间格式只在展示时生成。

历史文件默认放在服务端模块的 `chat-data/private`。双方昵称先排序，再计算 SHA-256 作为文件名，让 A 与 B、B 与 A 共用一份记录，也避免昵称中的特殊字符变成路径。哈希文件名不是内容加密。

每次保存：读取旧记录 → 分配新 ID → 添加消息 → 超过 50 条则移除最早一条 → 写临时文件 → 替换原文件。优先使用原子移动，环境不支持时退回普通替换。

文件还包含格式标识、版本和条数；读取时检查会话与 ID 等信息。损坏文件会报告错误，不直接当作空记录覆盖。共享的 PrivateHistoryStore 用 synchronized 保护读、改、写全过程。

## 10.历史与实时消息如何避免重复？

查询历史的同时可能收到实时消息。PrivateChatFrame 使用：

```java
TreeMap<Long, PrivateMessage> messages = new TreeMap<>();
messages.put(message.getId(), message);
```

以消息 ID 为键，相同 ID 会合并为一条，TreeMap 又能按 ID 升序展示；超出 50 条时通过 `pollFirstEntry()` 删除最早记录。

每次创建窗口生成一个 UUID 请求编号。响应必须同时匹配对方昵称和当前窗口的请求编号，避免旧窗口已经关闭、服务端的迟到结果却覆盖新窗口。

## 11.历史保留范围与退出清理：

当前按你的要求设计为：**仅在本次服务端运行期间保留历史，服务器关闭后清空。**

- 私聊窗口关闭：只销毁窗口，不删除服务端记录；再次打开可加载最近 50 条。
- 服务端正常退出：shutdown hook 清理历史；接收循环异常结束也尝试清理。
- 强制终止或断电：退出钩子可能不执行，下次服务端启动时再次清理残留。
- 服务端先成功绑定端口，再开始清理，避免误开第二个服务端删掉正在使用的记录。

`closeAndClear()` 先禁止继续读写，再清理该存储生成的文件，防止清理结束后仍有线程写回数据。这不是跨服务端重启永久保留历史的方案。

### 对照自己的源码

<SourceCode id="chat-03" />

---
依据：`notes/实战03-网络聊天室.md` 与对应练习源码。[下载原笔记](/notes/chat.md){download} · [返回本章目录](/chat/)
