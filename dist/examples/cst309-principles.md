---
type: principles
course: CST309
title: "CST309 计算机网络与通信：原理与推导"
date: 大三上
source_lectures:
  - "[[L00_course_information]]"
  - "[[L01_introduction_part_1]]"
  - "[[L01B_introduction_part_2]]"
  - "[[L02_physical_layer]]"
  - "[[L03_link_layer_part_1]]"
  - "[[L03B_link_layer_part_2_wireless]]"
  - "[[L04_ip_address]]"
  - "[[L04B_network_layer_part_2_ip_icmp]]"
  - "[[L04C_network_layer_part_3_routing]]"
---

# CST309 计算机网络与通信：原理与推导

## 符号说明 / Nomenclature

### Roman
| 符号 | 中文 | English |
|---|---|---|
| $B$ | 信道带宽 §1.1 / 子网区块大小 §4.1 | Channel bandwidth / Subnet block size |
| $b$ | 主机借位数 | Borrowed bits from host ID |
| $C$ | 信道最大理论传输速率（容量） | Channel capacity (bit/s) |
| $c(u,v)$ | 节点 $u$ 到 $v$ 的链路代价 | Link cost from node $u$ to $v$ |
| $d$ | 链路物理传播距离（**不要与时延混淆**） | Link physical distance |
| $d_{\text{nodal}}$ | 节点单跳总时延 | Total nodal delay |
| $d_{\text{proc}}$ | 节点处理时延 | Nodal processing delay |
| $d_{\text{prop}}$ | 介质传播时延 | Medium propagation delay |
| $d_{\text{queue}}$ | 缓冲区排队时延 | Buffer queuing delay |
| $d_{\text{trans}}$ | 分组传输（推入）时延 | Packet transmission delay |
| $D(v)$ | 源节点到目的节点 $v$ 的最短开销估计 | Shortest-path distance estimate to $v$ |
| $F$ | 传输文件总大小（bit） | Total file size in bits |
| $h_l, h_n, h_t$ | 链路层、网络层、传输层首部字节数 | Link, network, transport header sizes |
| $H$ | IP 数据报首部长度（字节） | IP datagram header length |
| $K$ | 退避槽数 §3.2 / 目标子网数 §4.1 | Backoff slot multiplier / Target subnet count |
| $L$ | 分组或数据长度（bit） | Packet or data length in bits |
| $m$ | 有效载荷长度 §1.3 / 退避指数 §3.2 | Payload length / Backoff exponent |
| $N_{\text{usable}}$ | 单个子网内可用主机地址数 | Usable host address count per subnet |
| $n$ | 连续碰撞次数 | Number of successive collisions |
| $p$ | CIDR 网络前缀位数 | CIDR network prefix length |
| $P$ | 信号或噪声功率 §1.1 / 片有效载荷 §4.2 | Power / Fragment payload size |
| $R$ | 链路数据传输速率（带宽，bit/s） | Link transmission rate |
| $s$ | 信号在介质中的传播速率 | Signal propagation speed in medium |
| $T_{\text{bit}}$ | 单比特发送时间 | Bit transmission time |
| $T_{\text{wait}}$ | 碰撞后的退避等待时间 | Backoff waiting time |
| $V$ | 离散信号电平级数 | Discrete signal levels |

### Greek
| 符号 | 中文 | English |
|---|---|---|
| $\text{SNR}$ | 信噪比（信号功率与噪声功率之比） | Signal-to-noise ratio |

### 下标 / 上标 (Subscripts & Superscripts)
| 标记 | 中文 | English |
|---|---|---|
| $\text{trans}$ | 传输（推入介质耗时） | Transmission |
| $\text{prop}$ | 传播（波在介质中飞行耗时） | Propagation |
| $\text{proc}$ | 处理（差错检验与转发表查找） | Nodal processing |
| $\text{queue}$ | 排队（在输出队列等待发射） | Queueing |
| $\text{nodal}$ | 节点（单跳路由器总耗时） | Single router nodal delay |
| $\text{end-end}$ | 端到端（全程累加） | End-to-end |
| $\text{dB}$ | 分贝（对数比率单位） | Decibel |
| $\text{usable}$ | 可分配的主机编号 | Usable addresses |
| $\text{wait}$ | 等待时延 | Waiting time |
| $\text{bit}$ | 单个比特 | Single bit |

---

## §1 根本起点与公理

计算机网络体系建立在物理信号限制、统计复用分组交换、分层抽象以及层次化拓扑四个根本公理之上。

### §1.1 物理信道极限（奈奎斯特与香农定理）

任何物理信道均存在带宽限制与热噪声，通信速率无法无限提升。

对于带宽为 $B$、具有 $V$ 种离散电平的理想无噪声信道，奈奎斯特（Nyquist）定理给出无码间串扰时的极限传输速率：

$$C_{\text{Nyquist}} = 2B\log_2 V \tag{1.1}$$

真实物理信道不可避免存在随机高斯白噪声。香农（Shannon）定理给出带宽为 $B$、信噪比为 $\text{SNR}$ 的高斯加性噪声信道的信道容量绝对上界：

$$C_{\text{Shannon}} = B\log_2(1+\text{SNR}) \tag{1.2}$$

工程上信噪比常以对数分贝值表示：

$$\text{SNR}_{\text{dB}} = 10\log_{10}(\text{SNR}) \tag{1.3}$$

> **常见错**：香农公式 (1.2) 中的 $\text{SNR}$ 必须使用线性无量纲比值，若已知分贝值需先由 (1.3) 逆算，切勿直接将分贝数值代入 (1.2)。

### §1.2 统计复用与分组交换模型

网络核心采用分组交换（Packet Switching），报文被切分为长度为 $L$ 的分组独立转发，无须端到端独占物理电路。每个分组推入速率为 $R$ 的物理链路所需耗时定义为传输时延：

$$d_{\text{trans}} = \frac{L}{R} \tag{1.4}$$

电磁波在长度为 $d$、传播速度为 $s$ 的物理介质中单向传播耗时定义为传播时延：

$$d_{\text{prop}} = \frac{d}{s} \tag{1.5}$$

> **常见错**：$d_{\text{trans}}$ 与链路物理长度无关，$d_{\text{prop}}$ 与分组大小和带宽无关，二者物理机制完全独立。

### §1.3 分层职责分离与逐层封装公理

分布式异构系统按层划分功能，上层调用下层服务，发送端自顶向下添加协议首部，接收端自底向上剥离首部。若应用层报文长为 $m$，传输层、网络层、链路层首部长度分别为 $h_t, h_n, h_l$，则最终物理帧长度满足累加守恒：

$$L_{\text{frame}} = h_l + h_n + h_t + m \tag{1.6}$$

### §1.4 层次化编址与子网掩码判定公理

网络层采用 32 位分层地址（IPv4），通过子网掩码（Mask）将地址逻辑分割为网络号与主机号。主机或路由器通过按位与运算提取目的网络地址：

$$\text{NetID} = \text{IP} \mathbin{\&} \text{Mask} \tag{1.7}$$

---

## §2 网络性能与多跳时延推导

本章公式均由公理 (1.4)、(1.5) 派生。共同假设如下：

| 条件 | 假设内容 |
|---|---|
| 节点工作模式 | 存储-转发（Store-and-Forward），整包接收完成后才启动发送 |
| 缓冲行为 | 输出队列按 FIFO 调度，缓存溢出时丢包 |
| 链路特性 | 链路传输速率恒定，传播速度由导线或光纤材料决定 |

### §2.1 节点单跳总时延分解

分组到达中间路由器时经历四个独立时延分量：节点处理时延 $d_{\text{proc}}$（校验和检查与转发表查找）、排队时延 $d_{\text{queue}}$、传输时延与传播时延。单跳节点时延为代数和：

$$d_{\text{nodal}} = d_{\text{proc}} + d_{\text{queue}} + d_{\text{trans}} + d_{\text{prop}} \tag{2.1}$$

### §2.2 端到端多跳时延流水线

考虑源端经 $Q-1$ 台交换机（共 $Q$ 段链路）发送单个分组的简单路径。

**推导**：
1. 分组在每一段链路 $i$ 均需完整推入链路，耗费传输时延 $L/R_i$。
2. 分组在每段链路 $i$ 介质中飞行，耗费传播时延 $d_i/s_i$。
3. 沿途 $Q-1$ 台交换机各产生处理时延 $d_{\text{proc}, j}$。
4. 忽略排队时延，多跳累加即得端到端时延：

$$d_{\text{end-end}} = \sum_{i=1}^{Q}\frac{L}{R_i} + \sum_{i=1}^{Q}\frac{d_i}{s_i} + \sum_{j=1}^{Q-1} d_{\text{proc}, j} \tag{2.2}$$

> **常见错**：存储转发网络中前一跳必须发完全部比特后一跳才能转发，因此多跳传输时延是串行累加而非仅取最大值。

### §2.3 瓶颈吞吐量与文件传输时间

端到端持续数据流的吞吐量受限于整条路径上可用传输速率最小的链路（瓶颈链路）：

$$\text{Throughput} = \min\{R_1, R_2, \dots, R_Q\} \tag{2.3}$$

在忽略协议首部开销与往返握手时，传输大小为 $F$ 比特的大文件所需理论时间为：

$$T_{\text{transfer}} = \frac{F}{\text{Throughput}} \tag{2.4}$$

---

## §3 链路层介质访问控制推导

本章公式由分层与共享介质公理 (1.6) 派生。共同假设如下：

| 条件 | 假设内容 |
|---|---|
| 信道环境 | 广播式共享物理介质，各站地位对等 |
| 接入机制 | 载波侦听多路访问 / 碰撞检测（CSMA/CD）与碰撞避免（CSMA/CA） |
| 时隙基准 | 以太网标准时隙时间定为 512 比特时间 |

### §3.1 比特时间基准

数据速率为 $R$ 的以太网中，发送单个比特在介质上占据的时间称为比特时间：

$$T_{\text{bit}} = \frac{1}{R} \tag{3.1}$$

### §3.2 二进制指数退避算法

当两个或多个节点同时发送发生碰撞后，节点停止发送并随机退避。

**推导**：
1. 节点记录当前分组经历的连续碰撞次数 $n$。
2. 计算退避阶数 $m = \min(n, 10)$。
3. 整数 $K$ 在离散集合 $\{0, 1, \dots, 2^m - 1\}$ 中等概率均匀随机抽取。
4. 实际退避等待时间取 $K$ 个标准时隙时间：

$$T_{\text{wait}} = K \cdot 512 \cdot T_{\text{bit}} = \frac{512 K}{R} \tag{3.2}$$

第 $m$ 次碰撞后抽取特定整数值 $k$ 的概率由等概率分布确定：

$$P(K=k) = \frac{1}{2^m} \tag{3.3}$$

> **常见错**：经历 10 次碰撞后退避窗口上限保持在 1023 不再翻倍；若达到 16 次碰撞仍失败，网卡直接放弃并上报传输错误。

### §3.3 无线局域网与 CSMA/CA 机制

在 802.11 无线局域网中，由于信号衰减与隐蔽站（Hidden Terminal）问题无法实现可靠的碰撞检测，必须采用载波侦听多路访问 / 碰撞避免（CSMA/CA）。站点侦听到信道空闲需等待分布式协调帧间间隔（DIFS）后才发送；接收端正确接收后等待短帧间间隔（SIFS）返回确认帧（ACK）。利用短控制帧预约信道（RTS/CTS）彻底避免长数据帧发生碰撞。

---

## §4 层次化子网划分与 MTU 分片推导

本章由层次化寻址公理 (1.7) 及分层封装公理 (1.6) 派生。

### §4.1 子网借位与可用主机容量

给定前缀长度为 $p$ 的无分类网段（CIDR），地址空间按 32 位全长细分。

**推导**：
1. 剩余主机位数为 $32 - p$。
2. 该网段所覆盖的连续 IP 地址总块大小为 $2^{32-p}$：

$$B = 2^{32-p} \tag{4.1}$$

3. 扣除全 0 网络地址与全 1 广播地址两个特殊保留项，实际可用主机数为：

$$N_{\text{usable}} = 2^{32-p} - 2 = B - 2 \tag{4.2}$$

4. 若需将前缀为 $p$ 的网络划分为至少 $K$ 个子网，需向主机位借取 $b$ 位，借位数由对数向上取整决定：

$$b = \lceil\log_2 K\rceil \tag{4.3}$$

此时新子网前缀扩展为 $p_{\text{new}} = p + b$。

### §4.2 链路 MTU 约束与分片偏移量

当网络层数据报总长超过下层物理链路的最大传输单元（MTU）时，必须在路由器执行分片。

**推导**：
1. IPv4 首部含 3 位标志位，片偏移（Fragment Offset）字段仅保留 13 位。
2. 13 位字段需表示最大 65535 字节的偏移位置，因而偏移量以 8 字节为量化单位。
3. 设 IP 首部长度为 $H$（无选项时为 20 字节），非末片的最大有效载荷必须是 8 的整倍数：

$$P_{\max} = 8 \left\lfloor \frac{\text{MTU} - H}{8} \right\rfloor \tag{4.4}$$

4. 连续分片按序切片，第 $k$ 个分片的片偏移字段填入该片载荷起点相对于原始报文载荷起点的字节偏移除以 8：

$$\text{Offset}_k = \frac{\sum_{i=1}^{k-1} P_i}{8} \tag{4.5}$$

> **常见错**：计算片偏移时只统计前序分片的数据载荷长度，绝对不能把前序分片的 20 字节 IP 首部计入偏移。

---

## §5 路由选择算法与最优路径推导

本章公式由拓扑连通图与层次化转发公理 (1.7) 派生。将网络抽象为有向加权图 $G=(V,E)$，边权 $c(u,v) \ge 0$ 表示链路时延或开销。

### §5.1 链路状态算法（Dijkstra 松弛方程）

在全网拓扑已知的链路状态路由（如 OSPF）中，节点通过贪心松弛逐步扩充最短路径树。在每一步迭代中，选取未定集合中距源点最近的节点 $u$，并对所有邻居 $v$ 执行距离更新：

$$D(v) \leftarrow \min\{D(v), D(u) + c(u,v)\} \tag{5.1}$$

### §5.2 距离向量算法（Bellman-Ford 方程）

在仅知直连邻居开销的距离向量路由（如 RIP）中，各节点 $x$ 维护到全网所有目的节点 $y$ 的估计开销向量。节点收到邻居 $v \in \mathcal{N}(x)$ 的向量后，依据动态规划最优子结构更新自身转发表：

$$D_x(y) \leftarrow \min_{v \in \mathcal{N}(x)}\{c(x,v) + D_v(y)\} \tag{5.2}$$

---

## §6 公式索引

| 主题 | 公式编号 | 物理意义与核心规则 | 出处 |
|---|---|---|---|
| 物理层信道极限 | (1.1) | 奈奎斯特无噪声信道理论最大速率 | [[L02_physical_layer]] |
| 物理层信道极限 | (1.2) | 香农高斯白噪声信道容量上界 | [[L02_physical_layer]] |
| 物理层信道极限 | (1.3) | 信噪比分贝值与线性值换算 | [[L02_physical_layer]] |
| 性能与时延 | (1.4) | 分组交换单跳传输时延 $L/R$ | [[L01_introduction_part_1]], [[L02_physical_layer]], [[T04_tutorial1_layers_switching_delay]] |
| 性能与时延 | (1.5) | 介质电磁波传播时延 $d/s$ | [[L02_physical_layer]], [[T04_tutorial1_layers_switching_delay]] |
| 分层与封装 | (1.6) | 协议栈逐层封装总帧长守恒 | [[L01_introduction_part_1]], [[L01B_introduction_part_2]] |
| 寻址与子网 | (1.7) | 子网掩码按位与提取网络号 | [[L04_ip_address]], [[T07_ip_subnetting_ensp]], [[T09_tutorial3_ipv4_subnetting_fragmentation]] |
| 性能与时延 | (2.1) | 单路由器节点时延四分量分解 | [[L02_physical_layer]], [[T04_tutorial1_layers_switching_delay]] |
| 性能与时延 | (2.2) | 存储转发流水线多跳端到端时延 | [[T04_tutorial1_layers_switching_delay]] |
| 性能与时延 | (2.3) | 路径瓶颈链路吞吐量 | [[L01B_introduction_part_2]], [[L02_physical_layer]], [[T04_tutorial1_layers_switching_delay]] |
| 性能与时延 | (2.4) | 大文件传输耗时理论下界 | [[T04_tutorial1_layers_switching_delay]] |
| 介质访问控制 | (3.1) | 以太网单比特发送持续时间 | [[L03_link_layer_part_1]], [[T05_tutorial2_csma_cd_arp_switch]] |
| 介质访问控制 | (3.2) | CSMA/CD 二进制指数退避等待时间 | [[L03_link_layer_part_1]], [[T05_tutorial2_csma_cd_arp_switch]] |
| 介质访问控制 | (3.3) | 退避时隙均匀随机抽取概率 | [[L03_link_layer_part_1]], [[T05_tutorial2_csma_cd_arp_switch]] |
| 寻址与子网 | (4.1) | CIDR 子网地址区块总容量 | [[L04_ip_address]], [[T09_tutorial3_ipv4_subnetting_fragmentation]] |
| 寻址与子网 | (4.2) | 子网实际可用主机数（扣除网络与广播） | [[L04_ip_address]], [[T07_ip_subnetting_ensp]], [[T09_tutorial3_ipv4_subnetting_fragmentation]] |
| 寻址与子网 | (4.3) | 划分 $K$ 个子网需借取的主机位数 | [[L04_ip_address]], [[T09_tutorial3_ipv4_subnetting_fragmentation]] |
| 分片与传输 | (4.4) | 链路 MTU 约束下非末片最大载荷（8 字节对齐） | [[L04B_network_layer_part_2_ip_icmp]], [[T09_tutorial3_ipv4_subnetting_fragmentation]] |
| 分片与传输 | (4.5) | IP 分片片偏移字段计算值（字节偏移除以 8） | [[L04B_network_layer_part_2_ip_icmp]], [[T09_tutorial3_ipv4_subnetting_fragmentation]] |
| 路由与路径 | (5.1) | Dijkstra 算法链路状态松弛方程 | [[L04C_network_layer_part_3_routing]], [[T10_tutorial4_routing_udp_tcp]] |
| 路由与路径 | (5.2) | Bellman-Ford 算法距离向量动态规划方程 | [[L04C_network_layer_part_3_routing]], [[T10_tutorial4_routing_udp_tcp]] |
