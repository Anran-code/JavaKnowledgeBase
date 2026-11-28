---
title: 线程池
description: 任务执行与线程复用
prev:
  text: 共享数据与加锁
  link: /threads/topic-02
next:
  text: 抢红包综合练习
  link: /threads/topic-04
---
<ReadingTools chapter="线程与线程池" chapterLink="/threads/" />

# 线程池

## 8.线程池：复用线程执行任务

`demo7executorService` 使用线程池统一管理线程：把任务提交给池，线程完成一个任务后可以继续处理下一个任务，减少反复创建、销毁线程的开销，并控制同时工作的线程数量。

`ExecutorService` 是常用接口，`ThreadPoolExecutor` 是实现类；`Executors` 是创建线程池的工具类。任务提交后由线程池安排执行，不需要自己再为每个任务 `new Thread(...).start()`。

### `ThreadPoolExecutor` 的七个参数

你的两个示例使用同一组配置：

```java
ExecutorService pool = new ThreadPoolExecutor(
        3, 5, 10, TimeUnit.SECONDS,
        new ArrayBlockingQueue<>(3),
        Executors.defaultThreadFactory(),
        new ThreadPoolExecutor.AbortPolicy());
```

| 参数 | 本例取值 | 含义 |
| --- | --- | --- |
| `corePoolSize` | `3` | 核心线程数量，默认随提交任务逐步创建 |
| `maximumPoolSize` | `5` | 池内线程总数上限，包含核心线程 |
| `keepAliveTime` | `10` | 超出核心数量的线程允许空闲多久；不是任务最多执行多久 |
| `unit` | `SECONDS` | 空闲时间的单位 |
| `workQueue` | 容量为 `3` 的队列 | 暂存等待执行的任务 |
| `threadFactory` | 默认线程工厂 | 负责创建工作线程 |
| `handler` | `AbortPolicy` | 拒绝任务时抛出 `RejectedExecutionException` |

默认情况下，提交任务大致遵循：**线程数不足核心数量就创建线程 → 尝试放入队列 → 队列已满且未到最大线程数时再创建线程 → 无法接收则执行拒绝策略**。线程池关闭后再提交任务也会被拒绝。

如果任务一直未完成，本例可以有 5 个任务运行、3 个任务排队，再来任务就会被拒绝。但你的 `MyRunnable` 很短，提交过程中可能已有任务完成，因此“第 7、8 个必然创建临时线程，第 9 个必然被拒绝”并不一定发生，要看提交当时的状态。

### 提交任务、接收结果和关闭

| 方法 | 用途 |
| --- | --- |
| `execute(Runnable)` | 提交不需要返回结果的任务，没有 `Future` 返回值 |
| `submit(Callable<T>)` | 提交有结果的任务，返回 `Future<T>` |
| `future.get()` | 获取结果；未完成时让调用者等待，任务异常会通过 `ExecutionException` 传出 |
| `shutdown()` | 停止接收新任务，让已接收的任务继续完成；调用本身不等待全部完成 |

`ExecutorServiceDemo1` 多次提交同一个 `MyRunnable`，多个线程可能同时执行这个对象的 `run()`。本例没有共享的可变成员，能这样复用；如果任务对象里有共享状态，仍要考虑同步，线程池不会自动使业务代码线程安全。

`ExecutorServiceDemo2` 用 `submit(new MyCallable(100))` 取得 `Future<String>`，不需要自己再创建 `FutureTask`。按 `f1.get()`、`f2.get()` 的顺序打印，只决定接收结果的顺序，不代表任务串行执行。

线程池应在**不再使用时关闭**。当前 `ExecutorServiceDemo2` 和 `ExecutorsDemo3` 未调用 `shutdown()`，默认工作线程可能让主方法结束后程序仍保持运行。`ExecutorServiceDemo1` 若提交任务时抛出拒绝异常，也可能跳过末尾的关闭代码；可用 `finally` 确保关闭：

```java
ExecutorService pool = Executors.newFixedThreadPool(3);
try {
    Future<String> result = pool.submit(new MyCallable(100));
    System.out.println(result.get()); // 相关受检异常仍需 catch 或 throws
} finally {
    pool.shutdown();
}
```

### `Executors.newFixedThreadPool(3)`

`ExecutorsDemo3` 创建固定大小的线程池，最多 3 个工作线程，其他任务排队等待。它使用容量实际上很大的队列，持续提交超过处理能力的任务会导致任务积压和内存压力；自己构造 `ThreadPoolExecutor` 时，可以明确限制队列容量。

### 对照自己的源码

<SourceCode id="threads-03" />

---
依据：`notes/16线程.md` 与对应练习源码。[下载原笔记](/notes/threads.md){download} · [返回本章目录](/threads/)
