---
title: 登录注册与 Swing 布局
description: 登录流程和界面组织
prev:
  text: 项目结构与数据模型
  link: /employee/topic-01
next:
  text: 表格数据与搜索
  link: /employee/topic-03
---
<ReadingTools chapter="人事管理系统" chapterLink="/employee/" />

# 登录注册与 Swing 布局

## 3.登录与注册：

`LoginFrame` 继承 `JFrame`，同时实现 `ActionListener`。登录和注册按钮都注册 `this`，再通过 `e.getSource()` 判断点击了哪个按钮：

```java
if (e.getSource() == loginButton) {
    handleLogin();
} else if (e.getSource() == registerButton) {
    handleRegister();
}
```

登录流程：读取登录名和密码 → 检查是否为空 → 按 `loginName` 查找用户 → 比对密码 → 创建职员管理窗口，并关闭登录窗口。密码输入框使用 `getPassword()` 读取。

注册流程：读取输入 → 检查登录名是否重复 → 创建 `User` → 加入 `allUsers`。`allUsers` 是静态 `ArrayList<User>`，启动时由静态代码块放入几个练习用户；新注册用户只在本次程序运行期间保留。

登录成功时，传给 `EmployeeSystemFrame` 的是 `loginName`，用于显示欢迎信息。其构造方法的参数目前叫 `username`，但实际传入的值仍是登录名。

## 4.界面布局：

登录界面把 `BorderLayout` 和多个 `JPanel` 组合起来：

```text
LoginFrame（JFrame）
├── NORTH：系统标题 JLabel
├── CENTER：表单面板
│   ├── 登录名：JLabel + JTextField
│   └── 密码：  JLabel + JPasswordField
└── SOUTH：登录按钮 + 注册按钮
```

职员管理界面上方是搜索框、搜索按钮和添加按钮；中间是放在 `JScrollPane` 中的 `JTable`。右键职员行会出现“修改 / 删除”菜单。右键时先选中鼠标所在行，再显示菜单，因此后续操作能定位正确职员。

添加和编辑界面使用 `JOptionPane.showConfirmDialog(...)` 弹出表单。添加弹窗从空白输入开始；编辑弹窗先把原职员的全部字段填入输入框。点击取消或关闭时返回 `null`，不修改数据。

### 对照自己的源码

<SourceCode id="employee-02" />

---
依据：`notes/实战01-人事系统.md` 与对应练习源码。[下载原笔记](/notes/employee.md){download} · [返回本章目录](/employee/)
