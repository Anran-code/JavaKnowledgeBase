---
title: 项目结构、继承与会员
description: 用户、会员、图书的对象关系
prev:
  text: 本章导读
  link: /library/
next:
  text: 集合、借还书与会员升级
  link: /library/topic-02
---
<ReadingTools chapter="图书管理系统" chapterLink="/library/" />

# 项目结构、继承与会员

## 1.项目结构：

```text
anran-library-sys/
├── src/design.txt                 需求设计
├── src/App.java                   启动入口
├── src/com/ranan/library/
│   ├── bean/                      账号、会员、图书
│   ├── data/LibraryData.java      共享数据与账号、会员管理
│   └── ui/
│       ├── LoginFrame.java
│       ├── UserLibrarySystemFrame.java
│       └── AdminLibrarySystemFrame.java
└── test/                          业务与数据测试
```

数据类保存状态并提供业务方法，LibraryData 管理共享集合，界面负责收集输入、调用方法、展示结果。

## 2.两套继承体系：

```text
LoginUser（登录身份）             Member（抽象类，借阅业务）
├── Admin：管理员                ├── NormalUser：普通用户规则
└── User：普通用户账号             └── VipUser：VIP 规则
```

`User` 和 `Member` 不是同一个对象：前者保存登录名和密码，后者保存会员编号、余额、持卡状态和借阅记录。`LibraryData.findMember(User)` 通过同名关联两者。

注册时必须同步创建 User 和 NormalUser，否则可能出现“登录成功，却没有会员资料”的问题。登录后按 `instanceof User / Admin` 打开不同界面。

## 3.会员规则与多态：

| 规则 | NormalUser | VipUser |
| --- | --- | --- |
| 未持卡时每次借书费用 | 1 元 | 0.8 元 |
| 最多同时借书数量 | 5 本 | 10 本 |
| 办卡费用 | 20 元 | 15 元 |
| 升级 | 扣除 50 元，创建 VIP 资料 | 已经是 VIP |

持卡时借书不再按次扣费，但仍受库存和借书上限限制。**借书卡状态由手动维护，系统不自动计算到期日或月费。** 设计中的“月卡”目前只用 boolean 表示是否有效。

```java
Member currentMember = LibraryData.findMember(account);
boolean success = currentMember.rentBook(book);
```

左边用父类 Member 统一接收，实际调用 NormalUser 或 VipUser 重写的方法。界面不用分别写两套借书流程，这就是继承、抽象方法与多态的结合。

### 对照自己的源码

<SourceCode id="library-01" />

---
依据：`notes/实战02-图书管理系统.md` 与对应练习源码。[下载原笔记](/notes/library.md){download} · [返回本章目录](/library/)
