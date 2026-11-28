---
title: 集合、借还书与会员升级
description: 共享状态与更新顺序
prev:
  text: 项目结构、继承与会员
  link: /library/topic-01
next:
  text: 管理界面与搜索
  link: /library/topic-03
---
<ReadingTools chapter="图书管理系统" chapterLink="/library/" />

# 集合、借还书与会员升级

## 4.集合与共享对象：

| 数据 | 用途 |
| --- | --- |
| `loginList` | 保存 LoginUser，包含普通账号和管理员 |
| `memberList` | 保存 Member，包含普通会员和 VIP |
| `bookList` | 保存馆藏 Book 对象 |
| 每位会员的 `rentList` | 保存这个会员借到的 Book 引用 |

Book 包含书名、ISBN、总量 count、可借量 available。借书只减少 available，还书只增加 available，总馆藏数量 count 不因借还变化。

借阅列表保存的是馆藏中的**同一个 Book 对象**。若复制一个 Book 再修改库存，改到的可能只是副本，馆藏表就不会同步。

`getRentList()` 返回新 ArrayList，防止外部直接增删会员内部列表；但元素仍是原 Book 引用，这是浅拷贝。`LibraryData.getBooks()` 等返回不可增删的列表视图，也不意味着其中 Book 的字段不可修改。

## 5.借书与还书的更新顺序：

借书：检查参数、上限、库存 → 未持卡时检查并扣费 → 添加借阅记录 → 根据列表 size 更新借书数量 → 可借库存减 1。

关键是**先检查能否成功，再修改状态**，不能借书失败了却已经扣费或减少库存。

还书：按 ISBN 查找自己的借阅记录 → 删除其中一条 → 更新借阅数量 → 把记录中原 Book 的库存加 1。没有找到记录就返回 false，不增加库存；有多条同 ISBN 记录时，一次归还一本。

借还操作成功后，界面再刷新馆藏表、个人信息和借阅表。表格是数据的显示结果，不是业务数据本身。

## 6.会员升级为什么要替换对象？

NormalUser 不能通过一次类型转换就变成 VipUser。`toBeVipUser()` 创建新的 VipUser，保留姓名、ID、持卡状态和借阅记录，并扣除升级费用。

```java
VipUser vip = member.toBeVipUser();
memberList.set(index, vip);
```

用户界面还需要同步更新引用：

```java
currentMember = LibraryData.upgradeToVip((NormalUser) currentMember);
```

只创建新对象而不替换集合和窗口中的旧引用，后续操作就仍可能按普通用户规则执行。复制借阅记录使用 `addAll()`，保留的仍是相同馆藏对象引用。

### 对照自己的源码

<SourceCode id="library-02" />

---
依据：`notes/实战02-图书管理系统.md` 与对应练习源码。[下载原笔记](/notes/library.md){download} · [返回本章目录](/library/)
