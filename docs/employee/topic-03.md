---
title: 表格数据与搜索
description: ArrayList、TableModel 和过滤视图
prev:
  text: 登录注册与 Swing 布局
  link: /employee/topic-02
next:
  text: 员工增删改与项目边界
  link: /employee/topic-04
---
<ReadingTools chapter="人事管理系统" chapterLink="/employee/" />

# 表格数据与搜索

## 5.集合与表格的分工：

```text
ArrayList<Employee> allEmplotees  →  保存完整职员数据
DefaultTableModel tableModel      →  保存当前表格要显示的行
JTable employeeTable             →  把 tableModel 显示在窗口中
```

程序启动时，20 个虚构的职员对象先加入 `allEmplotees`，表格再从集合读取。`allEmplotees` 是 `static`，同一次运行中由管理窗口共享；`employeeTable` 和 `tableModel` 不是 `static`，每个管理窗口各有自己的表格。

刷新表格时，先清空模型中的旧行，再根据集合重新添加：

```java
tableModel.setRowCount(0);
for (Employee employee : allEmplotees) {
    tableModel.addRow(createTableRow(employee));
}
```

`setRowCount(0)` **只清空表格模型**，不会删除 `ArrayList` 中的职员。`DefaultTableModel` 发生变化时会通知 `JTable` 更新显示，不必重新创建窗口或手动调用 `repaint()`。

## 6.搜索功能：

点击“搜索”或在搜索框按回车，都会调用 `refreshEmployeeTable()`：

1.读取搜索框内容，并用 `trim()` 去掉首尾空格。
2.清空 `tableModel` 中当前显示的行。
3.如果输入的是现有职员的完整 ID，优先只显示该职员。
4.否则遍历 `allEmplotees`，检查表格各列的文字是否包含搜索词；匹配的职员才重新加入表格。

搜索词为空时，`keyword.isEmpty()` 为 `true`，遍历得到的每一行都会加入模型，因此显示全部职员。搜索只是**筛选显示**，不会修改集合中的原始数据。英文比较前使用 `toLowerCase(Locale.ROOT)`，实现不区分大小写的包含匹配。

### 对照自己的源码

<SourceCode id="employee-03" />

---
依据：`notes/实战01-人事系统.md` 与对应练习源码。[下载原笔记](/notes/employee.md){download} · [返回本章目录](/employee/)
