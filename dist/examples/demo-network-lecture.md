---
type: lecture
course: "NET101"
week: 1
lecture: L01
title: "Protocol Layering, Switching, and IPv4 Addressing"
title_zh: "协议分层、交换方式与 IPv4 寻址"
date: 2026-11-30
source_ppt: "[[_attachments/source/demo-network-slides-en.pdf]]"
related: []
---

# 协议分层、交换方式与 IPv4 寻址 / Protocol Layering, Switching, and IPv4 Addressing

> [!abstract] 本节定位
> - **在课程中的位置**: 第 1 周, L01
> - **前置知识**: [[计算机系统基础]], [[二进制与位运算]]
> - **本节核心**: 理解网络数据如何逐层封装、链路如何在电路交换与分组交换之间权衡共享，以及如何用子网掩码与 CIDR 划分 IPv4 地址。
> - **后续联系**: 为传输层可靠传输、网络层最长前缀匹配（LPM）与路由聚合提供基础模型。

---

## 知识结构

```mermaid
graph TD
    A["网络通信基础（L01）"] --> B["协议分层与封装（p.1）"]
    A --> C["电路交换与分组交换（p.2）"]
    A --> D["IPv4 子网掩码与 CIDR（pp.3–4）"]
    B --> B1["PDU：报文 → 报文段 → 数据报 → 帧"]
    B --> B2["中间节点：交换机（2 层）/ 路由器（3 层）"]
    C --> C1["电路交换：预留资源 / 阻塞"]
    C --> C2["分组交换：按需共享 / 缓存排队"]
    D --> D1["按位与（AND）求网络地址"]
    D --> D2["CIDR 前缀 /p ↔ 点分十进制掩码"]
```

---

## 知识块 1 — 协议分层与端到端封装 / 解封（p.1）

**一句话直觉**: 寄国际包裹时，里层写信（应用层），外面套信封写收件人端口（传输层），再装进纸箱写目的地城市（网络层），最后贴上本段快递单（链路层）；途中中转站只拆最外几层看地址，收件人再由外向内逐层拆开。

**为什么需要它**: 如果所有网络硬件与软件细节都混成一团，每换一种物理媒介（光纤、Wi-Fi、以太网）就要重写上层应用程序。分层后，每一层只需专注自己的职责并向上一层提供标准服务，各层之间通过首部（Header）传递控制信息。

根据课件示意的五层协议栈（p.1），从上到下依次为：[[Application Layer|应用层（Application）]]、[[Transport Layer|传输层（Transport）]]、[[Network Layer|网络层（Network）]]、[[Link Layer|链路层（Link）]] 和 [[Physical Layer|物理层（Physical）]]。各层数据单元（PDU，Protocol Data Unit）名称与封装过程如下：

- **发送端封装（Encapsulation）**：应用层生成原始报文 **message（M）**；传输层添加传输层首部 `Ht` 形成 **segment（报文段）**；网络层添加网络层首部 `Hn` 形成 **datagram（数据报）**；链路层添加链路层首部 `Hl` 形成 **frame（帧）**，随后交由物理层发送（p.1）。
- **中间节点按层查看**：并非所有设备都要处理全部五层。[[Link-Layer Switch|交换机（Switch）]] 仅包含链路层与物理层；[[Router|路由器（Router）]] 包含网络层、链路层与物理层，因此路由器只读取并处理网络层首部 `Hn`（`Router reads Hn`，p.1），无需拆解传输层首部 `Ht` 或应用层载荷 `M`。
- **接收端解封（Decapsulation）**：目的主机（Destination Host）自物理层向上逐层剥离与本层匹配的首部——链路层去掉 `Hl`、网络层去掉 `Hn`、传输层去掉 `Ht`，最终将纯净的应用层报文 `M` 交给应用程序（p.1）。

**走一遍例子**: 假设 Source Host 发送一份包含网页请求的报文 `M` 到 Destination Host：
1. Source Host 自顶向下封装：`M` → `Ht | M`（segment）→ `Hn | Ht | M`（datagram）→ `Hl | Hn | Ht | M`（frame），从物理层发出。
2. 帧到达 Switch：Switch 解封到链路层检查 `Hl` 后将其转发，不解析 `Hn` 和 `Ht`。
3. 数据进入 Router：Router 自物理层、链路层向上处理到网络层，读取 `Hn` 中的目的 IP 地址完成选路，再重新封装新的链路层首部发往下一跳（p.1 图示展示路由器拆出 `Hn | Ht | M` 读取 `Hn`）。
4. Destination Host 收到帧后，自底向上依次剥离 `Hl`、`Hn`、`Ht`，把还原出的 `M` 交给目标应用进程。

> [!warning] 常见坑
> 1. **误以为路由器会检查应用数据 `M` 或传输层端口 `Ht`**：在标准分层模型中，传统三层路由器只看网络层首部 `Hn` 做转发决策，不介入端到端传输层状态。
> 2. **把每层的 PDU 名字混用**：`message` 属于应用层、`segment` 属于传输层、`datagram` 属于网络层、`frame` 属于链路层，考试和排错时常通过名称直接区分所在层级。

---

## 知识块 2 — 电路交换与分组交换（p.2）

**一句话直觉**: 电路交换像打电话前先为你单独包下整条专属车道，不管你此刻有没有说话车道都占着；分组交换像所有快递包裹混装上同一条高速公路，谁有货谁上路，车多时就在收费站排队。

**为什么需要它**: 早期电话网面向恒定速率的语音通话，需要严格稳定的带宽和极小抖动；而计算机数据通信大多是突发性的（例如刷网页时点一下加载几秒、随后静默阅读几十秒）。如果为突发流量长期预留整条路径，链路利用率会极低，因此需要按需共享的分组交换。

- **[[Circuit Switching|电路交换（Circuit Switching）]]**：在整个通信会话期间，为端到端路径预先保留专用资源，包括链路带宽与路由器缓存（p.2）。若链路当前可用资源已满，新的会话请求将被直接阻塞（New session blocked if full）。
- **[[Packet Switching|分组交换（Packet Switching）]]**：不预先为任何数据流预留容量，所有用户按需共享网络链路（p.2）。数据切分为一个个独立分组发送；当多个分组同时到达一条繁忙的输出链路时，后到的分组先进入输出端口的缓存队列（Buffer Queue）排队，等待逐个发送（p.2）。

**代入算一次**: 假设一条共享链路的传输速率为 $10\text{ Mbps}$，每位用户活跃发送时需要 $1\text{ Mbps}$，且平时仅在 $10\%$ 的时间发送数据：
- 采用**电路交换**：链路必须为每位用户固定预留 $1\text{ Mbps}$ 带宽，因此同时最多只允许 $10$ 个会话接入；第 $11$ 位用户发起会话时会被阻塞，即使其余 $10$ 位用户此时大多数处于静默状态。
- 采用**分组交换**：由于每位用户同时活跃的概率只有 $0.1$，系统可以接入远多于 $10$ 个用户（例如 $35$ 个用户同时活跃超过 $10$ 人的概率极低），链路在绝大多数时刻都能按需共享；偶尔瞬时并发超过 $10$ 个分组时，多余分组暂存缓存队列依次发送。

| 对比维度 | 电路交换（Circuit Switching） | 分组交换（Packet Switching） | 什么时候用哪个 / 怎么区分 |
|---|---|---|---|
| 路径资源分配 | 整个会话期间预留链路带宽与缓存（p.2） | 按需共享网络链路，不提前预留（p.2） | 看建链阶段是否锁定专用带宽 |
| 输出链路繁忙时 | 资源已满时新会话被阻塞（p.2） | 后到分组进入缓存队列排队等待发送（p.2） | 电路交换“拒之门外”，分组交换“进队等候” |
| 适用特征 | 连续恒定流量、要求零排队抖动（如传统语音电路） | 突发性互联网数据流，追求高链路利用率 | 现代互联网核心采用分组交换 |

> [!warning] 常见坑
> 分组交换“不预留资源”并不等于“永远不会拥塞或丢包”。当多个分组集中涌向同一繁忙输出链路时，缓存队列变长会导致**排队时延**增加；如果并发突发流量持续超出缓存队列容量，后续到达的分组甚至会被丢弃。

---

## 知识块 3 — IPv4 子网掩码与 CIDR 记法（pp.3–4）

**一句话直觉**: 子网掩码就像一把“二进制尺子”，用左边一串连续的 `1` 框出“所在街道（网络前缀）”，用右边一串连续的 `0` 留给“门牌号（主机标识）”；CIDR 斜线后面的数字，只是直接报出这把尺子里有几个 `1`。

**为什么需要它**: 路由器转发表不需要记住全球几十亿台具体主机的地址，只需知道“发往某一片网络前缀的流量走哪个出口”。把 32 位 IPv4 地址切分成网络前缀和主机标识两部分，就能让同属一个子网的主机共享同一条路由表项。

### 3.1 子网掩码与按位与运算（p.3）

- **结构规则**：[[Subnet Mask|子网掩码（Subnet Mask）]] 同样是一个 32 位二进制数，前面连续的 `1` 比特标记**网络部分（Network Prefix）**，后面连续的 `0` 比特标记**主机部分（Host Identifier）**（p.3）。
- **求网络地址**：将 32 位 IPv4 地址与 32 位子网掩码做**按位与（Bitwise AND）**运算。任何比特与 `1` 相与保持不变，与 `0` 相与必定归 `0`，从而清零主机位、直接得到该主机所在的网络地址（p.3）。

$$\text{Network Address} = \text{IP Address} \mathbin{\&} \text{Subnet Mask}$$

**解读**: $\text{IP Address}$ 为主机的 32 位 IPv4 地址，$\text{Subnet Mask}$ 为 32 位子网掩码，$\mathbin{\&}$ 表示逐比特执行逻辑与运算。

**走一遍例子（Slide 3 二进制算例）**: 计算 `10.24.56.77` 在掩码 `255.255.255.0`（24 个网络位 `1` + 8 个主机位 `0`）下的网络地址：
1. 转为二进制：
   - IPv4 地址 `10.24.56.77` = `00001010.00011000.00111000.01001101`
   - 子网掩码 `255.255.255.0` = `11111111.11111111.11111111.00000000`
2. 逐位做 AND：前 24 位与 `1` 相与保持原值 `00001010.00011000.00111000`，最后 8 位 `01001101` 与 `00000000` 相与全部清零为 `00000000`。
3. 转回点分十进制：得到网络地址 `10.24.56.0`（p.3）。

### 3.2 CIDR 无类别域间路由记法（p.4）

- **定义**：[[CIDR|无类别域间路由（Classless Inter-Domain Routing, CIDR）]] 记法在 IPv4 地址后添加一个正斜线 `/` 和网络前缀的比特位数 $p$（即 `a.b.c.d/p`），用来直接指明对应子网掩码中前面连续 `1` 的数量（p.4）。
- **示例**：`10.24.56.77/24` 中，前缀 `/24` 表示 24 个连续的 `1`，对应子网掩码 `255.255.255.0`；保留前 24 位、将后 8 位置 0，得到网络地址 `10.24.56.0`（p.4）。

该子网的可用主机数公式为：

$$\text{Usable Hosts} = 2^{32 - p} - 2$$

**解读**: $p$ 为 CIDR 前缀长度（网络位位数），$32 - p$ 为主机位位数；$2^{32-p}$ 是子网总地址数，减去的 $2$ 个特殊地址分别是全 `0` 主机位的**网络地址**和全 `1` 主机位的**广播地址**。

**代入算一次**:
- 对课件示例 `/24`：主机位 $32 - 24 = 8$ 位，共有 $2^8 - 2 = 254$ 个可用主机地址（网络地址 `10.24.56.0`，广播地址 `10.24.56.255`）。
- 拓展非整字节掩码 `/26`：若同一 IP 写成 `10.24.56.77/26`，前 26 位为 `1`（掩码第四字节为 `11000000` = $128+64 = 192$，即 `255.255.255.192`）。第 4 字节 `77`（`01001101`）保留前 2 位 `01`、清零后 6 位得 `01000000` = `64`，故网络地址为 `10.24.56.64`，可用主机数为 $2^{32-26} - 2 = 62$ 个。

课件给出的常用前缀与掩码对照（p.4）：

| CIDR 前缀 | 网络位 `1` 个数 | 主机位 `0` 个数 | 点分十进制子网掩码 | 总地址数 ($2^{32-p}$) |
|---|---|---|---|---|
| `/8` | 8 | 24 | `255.0.0.0` | $16{,}777{,}216$ |
| `/16` | 16 | 16 | `255.255.0.0` | $65{,}536$ |
| `/24` | 24 | 8 | `255.255.255.0` | $256$ |

> [!warning] 常见坑
> 1. **误把子网掩码当成只能 8 位一整段划分**：虽然 `/8`、`/16`、`/24` 最常见，但 CIDR 之所以叫“无类别（Classless）”，就是因为它支持从 `0` 到 `32` 之间任意长度的前缀（如 `/20` 对应 `255.255.240.0`、`/26` 对应 `255.255.255.192`）。
> 2. **忘记减去网络地址与广播地址**：题目问“最多能分配给多少台主机”时，必须用 $2^{32-p} - 2$，而不是直接写 $2^{32-p}$。

> [!tip] 延伸（非 PPT 内容）
> 在路由器转发表中，使用 CIDR 后不同前缀可能发生重叠；路由器通过**最长前缀匹配（Longest Prefix Matching, LPM）**选择匹配位数最多的表项转发，并能将多个连续小前缀聚合成一条大前缀通告，从而缩减全球路由表规模。

---

## 对比与总结

| 核心主题 | 关键机制 | 常见误区 |
|---|---|---|
| 协议分层与封装（p.1） | 发送端逐层加 `Ht`/`Hn`/`Hl`；交换机看到链路层，路由器读取 `Hn`；接收端逐层去首部 | 误以为路由器会解封装并读取传输层首部 `Ht` |
| 电路 vs 分组交换（p.2） | 电路交换预留带宽与缓存（满则阻塞）；分组交换按需共享（忙则入队等待） | 误以为分组交换完全不会出现延迟或拥塞 |
| 子网掩码与 CIDR（pp.3–4） | 连续 `1` 标网络位、`0` 标主机位；IP 与掩码按位与得网络地址；`/p` 指定前缀位数 | 把 `/24` 与 IP 相与后误写成 `.1` 或忘记广播地址不可分配 |

---

## 本节引入的核心概念

- [[协议分层与封装]]
- [[电路交换与分组交换]]
- [[子网掩码]]
- [[CIDR]]

---

## 我的疑问

> [!question]
> 1. 在 p.1 封装示意中，为什么路由器只需读取 `Hn` 而不必处理 `Ht`？如果路由器上启用了基于端口号的防火墙或 NAT，它是否需要额外读取 `Ht`？
> 2. 在 p.2 分组交换缓存队列满之后，路由器通常会采用哪种丢包策略（如尾丢弃 Tail Drop 或主动队列管理 AQM）？
> 3. 如果两台主机分别配置为 `10.24.56.77/24` 与 `10.24.56.10/26`，它们分别算出的网络地址相同吗，直接通信时会不会出现路由不一致？

---

## 个人补充

> [!note] 我的理解
> 协议分层把“怎么发到下一跳（链路层）”和“最终去哪个网络（网络层）”彻底解耦，而 CIDR 掩码的二进制按位与本质上就是在硬件路由器中用极快的位运算筛选目标网络。

---

> [!info]- PPT 原文（Slides 1–4）
> **Slide 1 — Protocol Layering and Encapsulation**: At the sender, each layer prepends a header; intermediate nodes inspect up to their layer; the receiver strips headers. Source Host (Application, Transport, Network, Link, Physical; message M, segment Ht+M, datagram Hn+Ht+M, frame Hl+Hn+Ht+M) → Switch (Link, Physical) → Router (Network, Link, Physical; Router reads Hn) → Destination Host. Encapsulation at sender: transport adds Ht, network adds Hn, and link adds Hl. Decapsulation at receiver: each layer strips its matching header on the way up.
> **Slide 2 — Packet Switching and Circuit Switching**: Circuit switching reserves end-to-end path resources, including link bandwidth and router buffers, for the entire session. Packet switching shares network links on demand without reserving capacity in advance for any flow. When several packets arrive at a busy outgoing link, later packets queue in a buffer and wait for transmission. Table: Property (Path resources / Busy outgoing link), Circuit Switching (Reserved for full session / New session blocked if full), Packet Switching (Shared on demand / Packets wait in buffer queue).
> **Slide 3 — IPv4 Subnet Masks**: A subnet mask splits a 32-bit IPv4 address into a network prefix and a host identifier. Leading consecutive 1 bits mark the network portion, while trailing 0 bits mark the host portion. Taking a bitwise AND of the IP address and mask clears the host bits to yield the network address. Binary Example: 24 network bits (1s) + 8 host bits (0s): IPv4 Address 10.24.56.77 (00001010.00011000.00111000.01001101), Subnet Mask 255.255.255.0 (11111111.11111111.11111111.00000000), Network (AND) 10.24.56.0 (00001010.00011000.00111000.00000000).
> **Slide 4 — Classless Inter-Domain Routing (CIDR)**: CIDR notation appends a forward slash and the network prefix bit count after an IPv4 address. The prefix length tells how many leading 1 bits appear in the corresponding subnet mask. Example: 10.24.56.77/24 — Prefix /24 means twenty-four 1 bits, matching subnet mask 255.255.255.0; Keeping the first 24 bits and clearing the last 8 bits yields network address 10.24.56.0. Common prefixes: /8 -> 255.0.0.0, /16 -> 255.255.0.0, /24 -> 255.255.255.0.
