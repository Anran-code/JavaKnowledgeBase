---
title: 线程排错与总结
description: 从共享资源判断同步范围
prev:
  text: 抢红包综合练习
  link: /threads/topic-04
next:
  text: 网络通信
  link: /network/
---
<ReadingTools chapter="线程与线程池" chapterLink="/threads/" />

# 线程排错与总结

## 10.本次排错与小结

之前同一个包里存在 `MyThread` 和 `Mythread`，仅大小写不同。Java 区分大小写，但 Windows 通常不区分文件名大小写，编译产物发生冲突，导致 `NoClassDefFoundError ... wrong name`。已把创建示例中的类改为 `MyThread1`；以后避免同包类名只差大小写。

- 创建线程：`Thread` / `Runnable` / `Callable + FutureTask`，最终调用 `start()`。
- 等待：`sleep()` 暂停当前线程；`join()` 等目标线程结束；`get()` 等任务结果。
- 同步：共享数据的相关操作要使用同一把锁，并把检查与修改一起保护。
- 账户数据可锁 `this`，类级共享数据可锁 `类名.class`；独立的 `Lock` 对象也必须被相关线程共用。
- 线程池复用工作线程，任务通过 `execute()` / `submit()` 提交，不再使用时调用 `shutdown()`。
- 抢红包保护整段判空与删除操作；汇总排行榜前，要等所有抢取线程结束。

### 对照自己的源码

<SourceCode id="threads-05" />

---
依据：`notes/16线程.md` 与对应练习源码。[下载原笔记](/notes/threads.md){download} · [返回本章目录](/threads/)
