# TCP 拥塞控制小型文献梳理（1988–2016）

## 实际检索

- 平台与日期：Crossref REST API，2026-11-30
- 检索参数：`query.bibliographic=TCP congestion control`，发表日期范围为 1988-01-01 至 2016-12-31，`rows=5`
- API 返回 `total-results=1217025`。本次请求读取了第一页的 5 条，返回总数是 Crossref 对该宽泛查询的匹配数。
- 请求：[Crossref 查询](<https://api.crossref.org/works?query.bibliographic=TCP%20congestion%20control&filter=from-pub-date%3A1988-01-01%2Cuntil-pub-date%3A2016-12-31&rows=5>)

## 人工选定的里程碑

下表的 5 篇论文按主题人工选定，与检索接口返回的排序和首页结果独立。每篇 DOI 均通过 Crossref 内容协商复核题名、年份和出处。

| 作者与年份 | 论文标题 | 出处 | 机制与观察信号 | DOI |
|---|---|---|---|---|
| Jacobson（1988） | Congestion avoidance and control | Symposium proceedings on Communications architectures and protocols（SIGCOMM ’88 会议论文集） | 慢启动与拥塞避免。发送端借助 ACK 维持发送节奏，并在推断出拥塞后收缩窗口。 | [10.1145/52324.52356](https://doi.org/10.1145/52324.52356) |
| Floyd 与 Jacobson（1993） | Random early detection gateways for congestion avoidance | IEEE/ACM Transactions on Networking | RED。路由器根据平均队列长度，在队列满之前以概率方式发出拥塞信号。 | [10.1109/90.251892](https://doi.org/10.1109/90.251892) |
| Brakmo 与 Peterson（1995） | TCP Vegas: end to end congestion avoidance on a global Internet | IEEE Journal on Selected Areas in Communications | Vegas。发送端比较预期与实际吞吐量，利用随往返时延上升产生的差异判断排队。 | [10.1109/49.464716](https://doi.org/10.1109/49.464716) |
| Ha 等（2008） | CUBIC: a new TCP-friendly high-speed TCP variant | ACM SIGOPS Operating Systems Review | CUBIC。拥塞窗口以距上次拥塞事件的时间为自变量，按三次函数增长。 | [10.1145/1400097.1400105](https://doi.org/10.1145/1400097.1400105) |
| Cardwell 等（2016） | BBR: Congestion-Based Congestion Control | Queue | BBR。发送端估计瓶颈带宽与往返传播时延，据此调整发送速率和在途数据。 | [10.1145/3012426.3022184](https://doi.org/10.1145/3012426.3022184) |

## 从信号理解五篇论文

Jacobson 的工作讨论发送端如何在网络拥塞时调整窗口。RED 从路由器的队列观察出发，在缓冲区填满前发出信号。Vegas 在发送端利用往返时延反映排队状态。CUBIC 调整丢包后窗口的增长曲线，BBR 则用瓶颈带宽和传播时延估计指导发送。这组文献提供了理解这些机制的起点。各论文的实验环境与对照条件不同，表中的机制描述无法直接用于排序性能。
