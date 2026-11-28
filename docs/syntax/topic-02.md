---
title: ASCII 码速查
description: 数字、大小写字母与常见符号
prev:
  text: 读取字符与数字
  link: /syntax/topic-01
next:
  text: StringBuilder
  link: /syntax/topic-03
---
<ReadingTools chapter="语法与 ASCII" chapterLink="/syntax/" />

# ASCII 码速查

## 2.ASCII 码表：

ASCII 是一套将字符映射为数字的编码表。标准 ASCII 使用十进制 `0~127`，共 128 个值，能表示英文、数字、常用标点和控制字符，不能表示中文。

1.控制字符：

`0~31` 和 `127` 是控制字符，通常不会直接显示在屏幕上。

```text
  0 NUL    1 SOH    2 STX    3 ETX
  4 EOT    5 ENQ    6 ACK    7 BEL
  8 BS     9 TAB   10 LF    11 VT
 12 FF    13 CR    14 SO    15 SI
 16 DLE   17 DC1   18 DC2   19 DC3
 20 DC4   21 NAK   22 SYN   23 ETB
 24 CAN   25 EM    26 SUB   27 ESC
 28 FS    29 GS    30 RS    31 US
127 DEL
```

其中常见的控制字符：`TAB` 表示制表符，`LF` 表示换行，`CR` 表示回车。

2.可显示字符：

```text
 32 空格   33 !      34 "      35 #
 36 $      37 %      38 &      39 '
 40 (      41 )      42 *      43 +
 44 ,      45 -      46 .      47 /
 48 0      49 1      50 2      51 3
 52 4      53 5      54 6      55 7
 56 8      57 9      58 :      59 ;
 60 <      61 =      62 >      63 ?
 64 @

 65 A      66 B      67 C      68 D
 69 E      70 F      71 G      72 H
 73 I      74 J      75 K      76 L
 77 M      78 N      79 O      80 P
 81 Q      82 R      83 S      84 T
 85 U      86 V      87 W      88 X
 89 Y      90 Z      91 [      92 \
 93 ]      94 ^      95 _      96 `

 97 a      98 b      99 c     100 d
101 e     102 f     103 g     104 h
105 i     106 j     107 k     108 l
109 m     110 n     111 o     112 p
113 q     114 r     115 s     116 t
117 u     118 v     119 w     120 x
121 y     122 z     123 {     124 |
125 }     126 ~
```

3.常用规律：

```text
'0' ~ '9'：48 ~ 57
'A' ~ 'Z'：65 ~ 90
'a' ~ 'z'：97 ~ 122
```

小写字母比对应的大写字母大 `32`。数字字符是连续排列的，因此可以使用字符相减得到对应的数字。

```java
System.out.println((int) 'A'); // 65
System.out.println((int) 'a'); // 97
System.out.println('a' - 'A'); // 32

char c = '7';
int number = c - '0';
System.out.println(number); // 7
```

注意：`'7'` 是字符，ASCII 值为 `55`；`7` 是整数数值。Java 的 `char` 实际使用 Unicode（UTF-16）表示字符，ASCII 只是 Unicode 的前 128 个字符，中文不属于 ASCII。

### 对照自己的源码

<SourceCode id="syntax-02" />

---
依据：`notes/语法.md` 与对应练习源码。[下载原笔记](/notes/syntax.md){download} · [返回本章目录](/syntax/)
