---
title: 聊天室技术复盘
description: 当前实现与后续可扩展之处
prev:
  text: 未读提示与最近历史
  link: /chat/topic-03
next:
  text: 语法与 ASCII
  link: /syntax/
---
<ReadingTools chapter="网络聊天室" chapterLink="/chat/" />

# 聊天室技术复盘

## 12.技术复盘与当前边界：

| 技术 | 项目中的用途 |
| --- | --- |
| Socket / ServerSocket | 建立客户端和服务端连接 |
| 数据流与协议编号 | 识别消息类型，保证字段读写顺序一致 |
| 线程与 invokeLater | 网络等待和 Swing 更新分工 |
| Map / ConcurrentHashMap | 在线连接、私聊窗口、未读数量 |
| synchronized | 防止同一连接写入交错、保护历史文件读写 |
| TreeMap | 私聊历史按 ID 排序和去重 |
| 文件流、临时文件 | 保存有限历史，减少覆盖中途失败造成的数据丢失 |

当前仅用昵称识别用户，没有密码认证；同名登录没有在入口统一禁止，历史会话也以昵称作为身份，不能当作真实账号系统。私聊仅支持向在线对象发送，没有离线消息投递、自动重连或端到端加密；群聊也没有实现文件历史。

排查聊天异常时，优先检查：**两端字段顺序是否一致、同一输入流是否被多个线程读取、同一输出流是否发生交错、业务错误是否被误当成断线。**

### 对照自己的源码

<SourceCode id="chat-04" />

---
依据：`notes/实战03-网络聊天室.md` 与对应练习源码。[下载原笔记](/notes/chat.md){download} · [返回本章目录](/chat/)
