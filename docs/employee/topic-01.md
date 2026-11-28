---
title: 项目结构与数据模型
description: User、Employee 与集合的职责
prev:
  text: 本章导读
  link: /employee/
next:
  text: 登录注册与 Swing 布局
  link: /employee/topic-02
---
<ReadingTools chapter="人事管理系统" chapterLink="/employee/" />

# 项目结构与数据模型

## 1.项目结构：

```text
anran-employee-sys/
├── design.txt                         需求说明
└── src/
    ├── App.java                       程序入口
    └── com/ranan/
        ├── bean/
        │   ├── User.java              登录用户的数据类
        │   └── Employee.java          职员的数据类
        └── ui/
            ├── LoginFrame.java        登录、注册界面
            ├── EmployeeSystemFrame.java  职员列表与操作入口
            ├── AddEmployeeUI.java     添加职员弹窗
            └── EditEmployeeUI.java    编辑职员弹窗
```

`App` 使用 `SwingUtilities.invokeLater(LoginFrame::new)`，让 Swing 界面在事件派发线程中创建。`bean` 包中的类负责保存数据，`ui` 包中的类负责界面和用户操作。

## 2.数据设计：

| 类 | 保存的信息 |
| --- | --- |
| `User` | 用户名 `username`、密码 `password`、登录名 `loginName` |
| `Employee` | ID、姓名、性别、年龄、电话、职位、入职时间、薪水、部门 |

登录和注册实际使用的是 **`loginName`**，不是 `username`。当前注册界面没有单独填写用户名的输入框，所以注册时暂时把 `username` 设为与 `loginName` 相同。

`Employee` 将字段设为 `private`，通过构造方法和 getter、setter 读写，是封装的应用。表格显示 ID、姓名、性别、电话、职位、入职时间、薪水和部门；年龄保存在 `Employee` 中，并能在添加、编辑弹窗里填写，但目前不显示在表格中。

### 对照自己的源码

<SourceCode id="employee-01" />

---
依据：`notes/实战01-人事系统.md` 与对应练习源码。[下载原笔记](/notes/employee.md){download} · [返回本章目录](/employee/)
