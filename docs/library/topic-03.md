---
title: 管理界面与搜索
description: 按钮事件、表格行和当前记录
prev:
  text: 集合、借还书与会员升级
  link: /library/topic-02
next:
  text: 借阅汇总与项目边界
  link: /library/topic-04
---
<ReadingTools chapter="图书管理系统" chapterLink="/library/" />

# 管理界面与搜索

## 7.界面与事件：

| 界面 | 主要功能 |
| --- | --- |
| LoginFrame | 校验空输入、账号重复和密码，区分登录身份 |
| 用户界面：图书页 | 搜索书名或 ISBN，右键借书 |
| 用户界面：个人页 | 查看自己的资料与借阅记录、还书、充值、办卡、升级 VIP |
| 管理员：图书页 | 指定会员 ID 借书，查看该书被谁借走并操作还书 |
| 管理员：用户页 | 搜索用户、查看借阅情况、充值、办卡 |
| 管理员：全部借阅页 | 汇总借阅记录，选择一条还书 |

两个主界面都有退出登录入口：关闭当前窗口，回到 LoginFrame。同一次运行内共享集合仍保留。

`JTabbedPane` 组织不同页面；`JTable + DefaultTableModel` 展示数据；`JPopupMenu` 提供行右键操作。无库存时禁用借书菜单，业务方法中也再次检查库存。

## 8.搜索与表格行的对应：

用户界面维护 `visibleBooks` 和 `visibleRentBooks`，与表格模型中的行一一对应。刷新时同时清空显示列表和模型，再把匹配对象与显示行一起加入。

```java
String keyword = searchField.getText().trim().toLowerCase(Locale.ROOT);
if (book.getName().toLowerCase(Locale.ROOT).contains(keyword)
        || book.getISBN().toLowerCase(Locale.ROOT).contains(keyword)) {
    visibleBooks.add(book);
    bookTableModel.addRow(new Object[]{book.getName(), book.getISBN(),
            book.getCount(), book.getAvailable()});
}
```

上面是遍历馆藏时的筛选片段。空字符串是任意字符串的子串，所以搜索为空时会显示全部图书。选中视图行后使用 `convertRowIndexToModel()` 转成模型行，再取得对应显示列表中的对象，不能把筛选后的行号直接当原始馆藏集合下标。

### 对照自己的源码

<SourceCode id="library-03" />

---
依据：`notes/实战02-图书管理系统.md` 与对应练习源码。[下载原笔记](/notes/library.md){download} · [返回本章目录](/library/)
