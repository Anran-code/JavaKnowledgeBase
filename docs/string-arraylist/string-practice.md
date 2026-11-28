---
title: 登录名与号码脱敏
description: 把 equals 和 substring 放进小练习
prev:
  text: 替换、空白、拆分与转换
  link: /string-arraylist/string-transform
next:
  text: ArrayList 的创建与遍历
  link: /string-arraylist/arraylist-basics
---
<ReadingTools chapter="String 与 ArrayList" chapterLink="/string-arraylist/" />

# 登录名与号码脱敏

`StringDemo1` 里两个小任务刚好展示了“内容比较”和“生成新字符串”。

<SourceCode id="str-equals" />
<SourceCode id="str-mask" />

登录判断用 `equals()`，手机号脱敏用 `substring()` 取前后两段，再拼接四个星号。原号码仍是 `15581572906`，新变量保存的是 `155****2906`。

### 读代码时留意输入方式

当前练习使用 `Scanner.next()` 读取登录名，它按空白分隔，只读下一个词；如果要把含空格的一整行当输入，应考虑 `nextLine()`。作为真实登录名还要明确是否允许空白、是否区分大小写；本例只练习字符串 API，没有完整的账号校验流程。

手机号示例假设字符串已经是 11 位。若输入长度可能变化，先检查长度再取 `substring(7)`，否则可能越界或截错位置。原始源码保持练习时的写法。

---
依据：`notes/09String和ArrayList.md` 与对应 Java 源码。[下载原笔记](/notes/string-arraylist.md){download} · [返回本章目录](/string-arraylist/)
