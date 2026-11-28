---
title: 借阅汇总与项目边界
description: 多集合汇总、校验和初始数据
prev:
  text: 管理界面与搜索
  link: /library/topic-03
next:
  text: 网络聊天室
  link: /chat/
---
<ReadingTools chapter="图书管理系统" chapterLink="/library/" />

# 借阅汇总与项目边界

## 9.全部借阅情况怎样汇总？

设计稿曾提出 `Map<String, String>` 保存“用户 ID → ISBN”，但同一个用户可以借多本书，单个值会覆盖之前的 ISBN。**当前实现没有用这个 Map 作为借阅数据源**。

`collectLoans()` 遍历每个 Member，再遍历其 `getRentList()`，把会员和图书组成 `LoanEntry`，生成展示用列表。可按某个会员或某本图书筛选，也可以传 null 表示不过滤。

```text
memberList → 每位会员的 rentList → LoanEntry(Member, Book) → 借阅表
```

因此不需要同时维护另一套独立借阅账本；展示信息从已有集合汇总，实际还书仍调用该会员的 `returnBook()`。

## 10.输入校验与初始数据：

充值时把字符串解析成 double，捕获 `NumberFormatException`；还要拒绝非正数、NaN、无穷大和导致余额溢出的金额。检查通过后调用 `topUp()`。当前 `topUp()` 本身只是加法，这些检查主要在界面入口。

LibraryData 用静态初始化准备账号、会员与图书，再调用真实的 `rentBook()` 生成示例借阅记录，而不是分别手写库存和借书数量，这样多处状态保持一致。

## 11.技术总结与当前边界：

| 技术 | 项目用途 |
| --- | --- |
| 抽象类、继承、重写、多态 | 不同会员使用不同计费与上限规则 |
| ArrayList 与对象引用 | 保存账号、馆藏和借阅记录 |
| 静态共享数据 | 不同窗口使用同一份数据 |
| 内部类 LoanEntry | 临时组合会员和图书，供表格展示 |
| Swing 事件与模型刷新 | 用户操作驱动业务，再更新界面 |
| 返回 boolean 与异常 | 表示业务成功失败，处理非法输入等情况 |

当前没有数据库，重启程序会恢复初始数据；没有自动到期、真实支付或完整的账号安全机制。金额用 double 是本次练习的简化，真实计费应考虑精确金额表示。

这个项目的重点是：**一份业务数据、多种界面视图；统一调用业务方法，保持余额、库存和借阅记录一致。**

### 对照自己的源码

<SourceCode id="library-04" />

---
依据：`notes/实战02-图书管理系统.md` 与对应练习源码。[下载原笔记](/notes/library.md){download} · [返回本章目录](/library/)
