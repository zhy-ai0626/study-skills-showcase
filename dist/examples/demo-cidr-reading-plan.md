**ABOUT THIS READING PLAN**

你刚学会用 IPv4 子网掩码按位与和 CIDR 记法划分网络地址，这份三阶段阅读路线将带你从教材基础走向路由聚合与协议标准。

**PHASE 1: Core Reading**

先通过公开教材与课程视频，把子网掩码、CIDR 前缀与 IP 转发基础概念连成体系。

- [Computer Networks: A Systems Approach · 3.3 Internet (IP)](https://book.systemsapproach.org/internetworking/basic-ip.html) — 选读原因：精读 `3.3.5 Subnetting and Classless Addressing`，把掩码按位与和无类别编址衔接到 IP 转发流程。

- [An Introduction to Computer Networks · 9 IP version 4](https://intronetworks.cs.luc.edu/current2/uhtml/ipv4.html) — 选读原因：精读 `9.5 The Classless IP Delivery Algorithm` 与 `9.6 IPv4 Subnets`，手把手练熟非整字节前缀划分。

- [Kurose & Ross：Network Layer - Data Plane](https://gaia.cs.umass.edu/kurose_ross/videos/4/) — 选读原因：观看 `The Internet Protocol.` 配套讲解视频，直观巩固 IPv4 地址结构与 CIDR 前缀记法。

**PHASE 2: Extended Reading**

阅读制定 CIDR 与子网划分的一手 RFC 文档，理解前缀聚合和私有地址分配背后的设计动机。

- [RFC 4632 · Classless Inter-domain Routing (CIDR): The Internet Address Assignment and Aggregation Plan](https://www.rfc-editor.org/rfc/rfc4632.html) — 选读原因：读 Section 3 与 Section 4，理解前缀聚合怎样压缩互联网骨干路由表规模。

- [RFC 950 · Internet Standard Subnetting Procedure](https://www.rfc-editor.org/rfc/rfc950.html) — 选读原因：读 Section 2，回顾早期有类网络内部引入子网掩码位运算的设计动机与标准步骤。

- [RFC 1918 · Address Allocation for Private Internets](https://www.rfc-editor.org/rfc/rfc1918.html) — 选读原因：读 Section 3，了解算例 `10.24.56.77/24` 所属的私有地址空间如何在局域网内自由划分子网。

**PHASE 3: Exploratory Reading**

进一步探索路由器最长前缀匹配实现、CIDR 历史演进与特殊前缀工程实践。

- [RFC 1812 · Requirements for IP Version 4 Routers](https://www.rfc-editor.org/rfc/rfc1812.html) — 选读原因：查阅 Section 5.2.4.3（`Next Hop Address`），掌握多条 CIDR 路由重叠时如何执行最长前缀匹配。

- [RFC 1519 · Classless Inter-Domain Routing (CIDR): an Address Assignment and Aggregation Strategy](https://www.rfc-editor.org/rfc/rfc1519.html) — 选读原因：读 Section 1 与 Section 3，体会 1993 年应对 IPv4 地址枯竭与路由表膨胀的工程权衡。

- [RFC 3021 · Using 31-Bit Prefixes on IPv4 Point-to-Point Links](https://www.rfc-editor.org/rfc/rfc3021.html) — 选读原因：读 Section 1–2，探索点对点链路如何突破“减去网络与广播地址”的常规限制并采用 `/31`。

**OUTLINE SUMMARY**

完成这三阶段阅读后，你将扎实掌握子网掩码位运算与 CIDR 记法，并能独立理解路由聚合与最长前缀匹配机制。
