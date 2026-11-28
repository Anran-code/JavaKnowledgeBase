---
title: 员工增删改与项目边界
description: 弹窗输入、行映射和内存数据限制
prev:
  text: 表格数据与搜索
  link: /employee/topic-03
next:
  text: 图书管理系统
  link: /library/
---
<ReadingTools chapter="人事管理系统" chapterLink="/employee/" />

# 员工增删改与项目边界

## 7.添加、编辑与删除：

### 添加职员

`AddEmployeeUI.showDialog(...)` 负责显示表单、检查必填项和数字格式，并验证 ID 是否重复。确认有效输入后，它返回一个新的 `Employee`；`EmployeeSystemFrame` 再执行：

```java
allEmplotees.add(employee);
refreshEmployeeTable();
```

这种分工让弹窗负责**收集数据**，主窗口负责**保存数据和刷新列表**。

### 编辑职员

右键选择“修改”后，程序通过表格选中行取得职员 ID，再从 `allEmplotees` 找到原对象。`EditEmployeeUI` 预填全部字段，允许修改；确认后返回**新对象**，主窗口用 `allEmplotees.set(i, updated)` 替换原对象并刷新表格。取消时返回 `null`，原对象保持不变。修改 ID 时会检查是否与**其他职员**重复。

### 删除职员

右键选择“删除”并确认后，程序通过 ID 在集合中找到职员，调用：

```java
allEmplotees.remove(i);
refreshEmployeeTable();
```

`ArrayList.remove(i)` 会自动让后面的元素在集合中前移；表格重新读取集合后，该行也会被后续行填上，**不需要手动搬移元素**。前移的是集合下标和表格位置，职员 ID 不会重新编号。

表格行号和职员 ID 不是一回事。`getSelectedEmployeeId()` 先取得选中行，再通过 `convertRowIndexToModel(...)` 找到模型行并读取 ID；实际编辑、删除都以 ID 查找职员，而不是把表格行号当作 `ArrayList` 下标。

## 8.本项目用到的技术：

| 技术 | 在项目中的用途 |
| --- | --- |
| 封装、构造方法 | 用 `User`、`Employee` 表示数据 |
| `ArrayList`、静态代码块 | 保存练习用户和初始 20 位职员 |
| `JFrame`、`JPanel`、布局管理器 | 组织两个主界面 |
| `JLabel`、`JTextField`、`JPasswordField` | 展示提示文字，读取登录输入 |
| `JTable`、`DefaultTableModel`、`JScrollPane` | 展示和刷新职员列表 |
| `ActionListener`、Lambda | 处理登录、注册、搜索、添加按钮 |
| `MouseAdapter`、`JPopupMenu` | 处理表格行右键菜单 |
| `JOptionPane` | 表单弹窗、确认删除和结果提示 |
| `Integer.parseInt()`、`Double.parseDouble()` | 把输入框的字符串转成数值 |

## 9.当前版本的边界：

- 数据只在内存中：关闭程序后，新增用户和职员、编辑及删除的结果都会丢失；重新启动会恢复静态代码块中的初始数据。
- 初始职员是虚构练习数据，电话号码做了脱敏。
- 入职时间目前按字符串保存，界面提示 `yyyy-MM-dd`，但尚未检查日期是否真实有效。
- 密码目前用普通字符串保存在内存中，没有数据库、密码哈希或权限控制，适合作为 Swing 与集合练习，不适合作为真实人事系统直接使用。

这个练习的核心思路是：**数据放在集合中，表格只负责显示；用户操作先修改集合，再刷新表格。**

### 对照自己的源码

<SourceCode id="employee-04" />

---
依据：`notes/实战01-人事系统.md` 与对应练习源码。[下载原笔记](/notes/employee.md){download} · [返回本章目录](/employee/)
