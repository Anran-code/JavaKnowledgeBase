---
title: 抢红包综合练习
description: 并发分配、等待结束与金额汇总
prev:
  text: 线程池
  link: /threads/topic-03
next:
  text: 线程排错与总结
  link: /threads/topic-05
---
<ReadingTools chapter="线程与线程池" chapterLink="/threads/" />

# 抢红包综合练习

## 9.综合练习：100 人抢 200 个红包

`demo8test` 当前使用 100 个 `PeopleGetRedPacket` 线程，共享同一个 `List<Integer>`，不是通过线程池执行。

| 代码部分 | 实现内容 |
| --- | --- |
| `ThreadTest.getRedPacket()` | 创建 160 个 1～30 元红包、40 个 31～100 元红包，共 200 个 |
| `r.nextInt(30) + 1` | 产生 `[1, 30]` 的金额 |
| `r.nextInt(70) + 31` | 产生 `[31, 100]` 的金额 |
| 每位员工的 `while (true)` | 允许同一个人多次抢红包 |
| 随机索引 + `remove(index)` | 抢走一个红包，同时从共享集合中删除 |
| 删除最后一个红包后提示 | 输出一次“活动结束” |

抢红包时，把**判断集合是否为空 → 随机取索引 → 删除红包**放进同一个同步块：

```java
synchronized (redPacket) {
    if (redPacket.isEmpty()) break;
    int index = (int) (Math.random() * redPacket.size());
    int money = redPacket.remove(index);
    // 打印抢取结果、检查是否抢完
}
```

100 个线程共享同一个 `redPacket` 对象，也就共享同一把锁。判空必须在锁内：等待锁的线程进入时，红包可能已经被其他人抢完，需要根据最新状态判断。本例通过所有线程共用一把锁，避免对 `ArrayList` 的并发删除及索引失效。

抢到后在**同步块外** `sleep(1000)`，给其他员工继续抢的机会。`sleep()` 不释放锁，如果放在同步块内，其他人就只能一起等。暂停能影响抢取节奏，但不保证公平，也不保证人人都能抢到红包。

### 排行榜：累计金额、等待结束后排序

当前已实现“按 100 名员工的红包总额降序展示”：每个 `PeopleGetRedPacket` 用成员变量 `totalMoney` 累计自己抢到的金额，并提供 `getTotalMoney()`。主线程把员工对象保存到 `people` 列表中，先启动全部线程，再逐个 `join()`，最后排序输出：

```java
people.sort((a, b) -> Integer.compare(b.getTotalMoney(), a.getTotalMoney()));
```

不要创建一个员工就立即 `join()`，否则会等这个员工结束才启动下一个。红包被抢光与所有线程结束不是同一时刻，有的线程可能仍在睡眠；`join()` 后再读取总金额，能确保统计的是最终结果。所有员工都保留在列表里，没抢到的显示 `0` 元。

```java
// 所有员工已在前面的循环中 start()
for (PeopleGetRedPacket person : people) {
    person.join(); // 主线程等这位员工结束，其他员工仍继续抢红包
}
// 循环正常结束后，所有员工都已结束，可以排序并展示最终金额
```

例如主线程等待员工 1 时，员工 2 可能已经抢完。之后执行员工 2 的 `join()` 就直接通过，不会再等待一次。**顺序等待各员工结束，不代表员工按顺序执行。** 不写这段等待，就可能在员工还在累加金额时提前排序、输出。

若用 `Map<员工, 总金额>` 保存结果，`TreeMap` 只能按**键**排序，不能直接按金额值排序。可以将 `entrySet()` 转成列表，再按值降序：

```java
List<Map.Entry<String, Integer>> ranking =
        new ArrayList<>(totals.entrySet());
ranking.sort((a, b) -> Integer.compare(b.getValue(), a.getValue()));
```

如果员工各自在自己的线程对象中记录总额，主线程可在 `join()` 后汇总；若多个线程直接写同一个普通 `HashMap`，也必须处理同步。要展示全部 100 人，没抢到红包的员工也应保留金额 `0`。

### 对照自己的源码

<SourceCode id="threads-04" />

---
依据：`notes/16线程.md` 与对应练习源码。[下载原笔记](/notes/threads.md){download} · [返回本章目录](/threads/)
