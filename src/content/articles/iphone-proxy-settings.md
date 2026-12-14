---
title: "iPhone 网络代理设置全解：系统 Wi-Fi 代理、PAC 与 Shadowrocket VPN 接口深度对比"
description: "深度解析 iPhone 网络代理设置的三种底层机制：系统 Wi-Fi 手动 HTTP 代理、PAC 自动脚本与 Shadowrocket 基于 Network Extension 的虚拟网卡接管原理，彻底解决代理冲突与热共享问题。"
primaryKeyword: "iPhone网络代理设置"
keywords: ["iPhone网络代理设置", "iOS代理设置", "Wi-Fi配置代理", "PAC自动代理", "Shadowrocket VPN配置"]
category: "knowledge"
intent: "全面科普 iPhone 系统级代理选项与 Shadowrocket 的协同及排障逻辑"
updatedAt: "2026-12-14"
readingTime: "11 分钟"
---

很多 iPhone 用户在研究网络配置时，都会在「设置 -> 无线局域网（Wi-Fi）」点击网络右侧的 `i` 图标后，滑到最底部看到一个名为「配置代理」的选项，里面包含**关闭 / 手动 / 自动**三种模式；而在「设置 -> 通用 -> VPN 与设备管理」中，又会看到 Shadowrocket 等客户端创建的 VPN 配置。

不少新手会陷入困惑：**用小火箭时，Wi-Fi 里的「配置代理」要不要打开？手动代理和自动 PAC 有什么用？为什么有时候开了小火箭却依然上不了网，或者电脑连着同一个局域网却想共享 iPhone 的代理？**

本文将系统梳理 **iPhone 网络代理设置** 的底层架构，拆解 iOS 原生代理机制与 Shadowrocket 虚拟网卡接口之间的本质差异，并给出常见场景下的标准配置建议。

---

## 一、iOS 系统自带的三层网络代理体系

在 Apple 的 iOS 网络栈设计中，与代理（Proxy）相关的控制入口分布在三个完全不同的层级，各自承担不同的职责与权限边界。

### 1. 第一层：Wi-Fi 接口级「HTTP 代理」（手动 / 自动 PAC）

这是普通用户最容易在系统设置里直接看到的入口，位于 `设置 -> 无线局域网 -> 点击当前 Wi-Fi 右侧 (i) -> 配置代理`。它提供三种状态：
- **关闭**：默认状态，所有请求直接通过 Wi-Fi 网关发出。
- **手动**：用户填入局域网内某台代理服务器的 IP 地址与端口（例如同一 Wi-Fi 下电脑端 Clash 开启“允许局域网连接”后的 `192.168.1.100:7890`），支持可选的 HTTP Basic 身份认证。
- **自动（PAC，Proxy Auto-Config）**：填入一个指向 `.pac` 脚本的 URL，iOS 系统会通过内置的 JavaScript 引擎执行脚本中的 `FindProxyForURL(url, host)` 函数，动态返回 `DIRECT` 或 `PROXY host:port`。

**核心局限性：**
1. **作用域仅限当前 Wi-Fi SSID**：一旦离开 Wi-Fi 切换到 4G/5G 蜂窝移动网络，或者连入另一个未知的 Wi-Fi，该设置立即失效。
2. **仅覆盖标准 HTTP/HTTPS 应用层协议**：它依托于 `CFNetwork` / `NSURLSession` 等高层系统框架。大量使用底层 BSD Socket、QUIC/UDP 协议的 App（如在线游戏、实时语音、部分即时通讯与自定义网络库应用）根本不会读取系统 Wi-Fi HTTP 代理设置，流量会直接绕过。
3. **无法直接对接机场加密协议**：系统原生 Wi-Fi 代理既不支持 Shadowsocks AEAD、Trojan，也不支持 VLESS Reality 或 Hysteria2。你不能把机场节点的域名和端口直接填进这里。

### 2. 第二层：VPN 与 Network Extension 虚拟隧道（Shadowrocket 所在层）

位于 `设置 -> 通用 -> VPN 与设备管理 -> VPN`（以及旧版 iOS 的个人 VPN 列表）。

Shadowrocket、Quantumult X、Surge、Stash 等 iOS 专业网络工具，均通过苹果官方的 **Network Extension 框架（具体为 `NEPacketTunnelProvider`）** 向系统申请建立一个虚拟网络接口（`utun` 接口）。

**技术特征：**
- **IP 层全域接管**：无论是 Wi-Fi 还是 5G 蜂窝网络，只要开启连接开关，系统路由表就会将全局 IP 数据包导向该虚拟隧道（详见 [TUN 模式与系统代理区别解析](/articles/tun-vs-system-proxy/)）。
- **状态栏「VPN」标识**：虽然我们在 iOS 顶部或控制中心看到它显示为 `VPN` 图标，但它与传统企业 L2TP/IPSec VPN 不同，它允许应用内嵌完整的加密协议栈与本地规则分流引擎。

### 3. 第三层：系统级隐私网络特性（iCloud 专用代理与隐藏 IP）

从 iOS 15 起，苹果在 iCloud+ 订阅中引入了**专用代理（iCloud Private Relay）**，并在 Wi-Fi 与蜂窝设置中加入了「限制 IP 地址跟踪」开关。
- **作用机制**：主要针对 Safari 浏览器流量及部分系统 DNS 解析，通过双跳中继（Double-Hop）隐藏用户的真实 IP 与浏览记录。
- **与 Shadowrocket 的关系**：在开启 Shadowrocket 等第三方 `NEPacketTunnelProvider` 隧道后，第三方代理隧道通常拥有更高优先级的路由接管权，但在某些网络切换瞬间，iCloud 专用代理或系统内置的「限制 IP 地址跟踪」可能与小火箭内置的 DNS 劫持逻辑产生策略竞争，导致 Safari 提示“专用代理不可用”或局部网页加载缓慢。

---

## 二、三种常见 iPhone 代理设置场景实战对照

理解了上述三层架构后，不同需求下的正确设置路径就非常清晰了。

### 场景 A：日常使用 Shadowrocket 连接机场节点（99% 用户的标准做法）

这是最常见的单机使用场景，核心原则是**“让专业工具统一接管，关闭多余的系统代理”**：
1. **Wi-Fi「配置代理」保持「关闭」**：绝对不要在连着小火箭的同时，又在 Wi-Fi 里手动填一个旧的局域网代理地址，否则会导致流量环路或浏览器全部断网。
2. **仅保留一个主力的 VPN 配置**：在 `设置 -> 通用 -> VPN 与设备管理` 中，只启用当前需要使用的 Shadowrocket，避免同时安装多个代理类 App 后来回误触覆盖隧道。
3. **在 Shadowrocket 内完成分流**：通过「配置 -> 规则」实现国内外分流，而不是靠系统 PAC。

如果你刚下载小火箭还不清楚如何导入机场订阅，可以参考 [iPhone 机场设置完整教程](/tutorials/iphone-airport-setup/) 与 [iOS 订阅导入步骤](/tutorials/ios-subscription-import/)。

### 场景 B：局域网共享代理（用电脑/软路由带 iPhone，不装小火箭）

如果你在测试一台没有安装 Shadowrocket 的备用机，或者希望 iPhone 直接复用同一 Wi-Fi 下电脑端 Clash / v2rayN 的代理通道：
1. 在电脑端代理客户端中开启 **Allow LAN（允许局域网连接）**，确认局域网内网 IP（例如 `192.168.31.50`）与 HTTP 代理端口（例如 `7890`）。
2. 确保电脑防火墙放行该端口的入站流量。
3. 在 iPhone 的 `设置 -> 无线局域网 -> (i) -> 配置代理` 中选择 **手动**，服务器填 `192.168.31.50`，端口填 `7890`，点击右上角「存储」。
4. **注意**：这种方式仅适用于该局域网下的 Safari 与支持系统 HTTP 代理的 App，且电脑休眠或关闭代理软件后 iPhone 网页会立刻打不开（此时需改回「关闭」）。

### 场景 C：iPhone 开启“本地代理共享”，让局域网其他设备或个人热点使用

Shadowrocket 内置了**代理共享（Proxy Share）**功能，可以将 iPhone 变成一台微型局域网代理服务器：
1. 在 Shadowrocket 底部进入 `设置 -> 代理 -> 代理共享`。
2. 开启 **启用共享**，查看下方显示的端口（如 `1082`）及当前 iPhone 的局域网 IP。
3. **同 Wi-Fi 下共享**：局域网内的电脑、电视盒子（如 Apple TV 未装代理客户端时）或游戏机，可在其网络设置中填入 iPhone 的 IP 和该端口作为 HTTP/SOCKS5 代理。
4. **个人热点共享局限**：需要注意的是，受限于 iOS 系统对个人热点（Personal Hotspot）网络桥接接口（`bridge100`）的沙盒隔离策略，iPhone 开启个人热点给另一台手机或电脑使用时，热点设备的默认流量通常不会自动穿过小火箭的 `utun` 隧道；若需借用小火箭网络，往往需要在被连入的设备端手动配置 iPhone 热点网关 IP（常见为 `172.20.10.1`）及小火箭共享端口作为 HTTP 代理。

---

## 三、深入解析 iOS 局域网与蜂窝网络下的底层代理交互

为了避免在日常切换网络时出现莫名其妙的断网，有必要进一步了解 iOS 内部是如何协调 Wi-Fi、5G 蜂窝网络与 Shadowrocket 隧道的。

### 1. Wi-Fi 与蜂窝网络的“多路径”切换行为
当 iPhone 开启「无线局域网助理（Wi-Fi Assist）」且当前 Wi-Fi 信号微弱时，iOS 系统会在底层悄悄把部分新连接切向 5G 蜂窝接口。此时如果 Shadowrocket 没有开启「包含所有网络」或处于重连窗口期，部分 App 的长连接就会出现短暂的 `Socket Closed` 错误。在信号边缘地带使用代理时，建议检查系统的 Wi-Fi 助理状态，并在小火箭设置中保持按需连接的合理配置。

### 2. 企业级 MDM 与 `NEAppProxyProvider`（逐应用代理）
除了普通消费者接触最多的全局虚拟网卡（`NEPacketTunnelProvider`）之外，苹果还为企业 MDM（移动设备管理）提供了 `NEAppProxyProvider` 接口，允许管理员指定“只有某几个企业 App 走指定代理，其余 App 完全不经过隧道”。由于普通 App Store 个人版工具无法脱离 MDM 托管直接使用逐应用代理，因此 Shadowrocket 等个人客户端统一采用 `NEPacketTunnelProvider` 接管整机流量，再通过内部**域名规则与 IP 规则**来实现变相的“按应用/按服务分流”。

### 3. 本地代理共享下的端口与协议细节
在上一节提到的“场景 C：使用 Shadowrocket 代理共享”时，局域网内其他设备连接 iPhone 共享出来的端口（默认如 `1082`）时需要注意：
- **同时兼容 HTTP 与 SOCKS5**：Shadowrocket 的代理共享端口通常支持自动识别 HTTP CONNECT 与 SOCKS5 协议握手，但部分老旧电视盒子或游戏主机（如 Switch、PS5）仅支持输入 **HTTP 代理**，且不支持用户名密码鉴权。
- **避免锁屏断流**：iOS 为了省电，在手机锁屏且未插电一段时间后，可能会对部分后台网络活动降频。如果你需要把 iPhone 当作临时局域网代理网关给电脑或主机下载大文件，建议保持 iPhone 连接电源并适当调高自动锁定时间，防止屏幕熄灭后共享连接中断。

---

## 四、iPhone 网络代理设置中的五大高频冲突与排障

很多用户反馈“小火箭显示已连接，但 Safari 打不开网页”或“微信一直转圈”，排查时应重点检查以下五个系统级开关：

| 冲突来源 | 常见异常表现 | 正确排查与处理方式 |
| --- | --- | --- |
| **Wi-Fi 残留手动代理** | 连接家里/公司 Wi-Fi 无法上网，切到 5G 蜂窝却正常 | 进入当前 Wi-Fi 的 `配置代理`，将其改回 **关闭** |
| **多个 VPN 描述文件争抢** | 小火箭开关刚打开几秒就自动断开 | 检查系统 `VPN` 列表，关闭其他 VPN 的「按需连接（Connect On Demand）」 |
| **iOS「按需连接」死循环** | 断网或无可用节点时无法彻底关闭 VPN | 在 Shadowrocket `设置 -> 按需连接` 中暂时关闭，排除规则异常后再开启 |
| **公司/校园网 802.1X 认证** | 连上 Wi-Fi 弹不出登录认证页 | 先关闭 Shadowrocket，完成校园网/机场公共 Wi-Fi 的 Captive Portal 认证后再开启 |
| **系统 DNS 与小火箭 DNS 冲突** | 域名解析极慢或国内网站被解析到海外 IP | 在小火箭配置文件中确认启用了规范的国内 DoH/UDP DNS 规则，避免全部交由远程节点解析 |

关于 DNS 解析导致的加载卡顿，可进一步参阅 [DNS 解析问题全解与排查指南](/articles/dns-troubleshooting/)。

---

## 五、特殊网络环境下的 iPhone 代理应对指南

除了家庭宽带与日常 5G 网络外，iPhone 在机场、高铁、酒店、校园网以及企业办公内网等特殊网络环境下，常常会遇到代理连不上或整个手机断网的情况。针对这些场景，建议掌握以下四套标准处理流程：

### 1. 公共 Wi-Fi 登录认证页（Captive Portal）无法弹出
在机场、咖啡厅、酒店或学校连上公共 Wi-Fi 时，路由器会拦截未认证设备的 HTTP 请求并重定向到登录页面。如果你提前在 Shadowrocket 中开启了「按需连接」或处于已连接状态，系统发送的认证探测请求（如 `captive.apple.com`）可能会被虚拟网卡强行送入尚未连通的代理隧道，导致认证页死活弹不出来。
- **正确做法**：先在 Shadowrocket 中关闭代理开关（若开启了按需连接需先在设置中临时关闭），待 iPhone 自动弹出登录窗口并完成验证能够正常上网后，再重新打开 Shadowrocket。

### 2. 企业内网与校园网屏蔽常见代理端口
许多高校校园网或公司防火墙会对出站流量进行端口白名单限制（例如只放行 80、443 端口的常见网页流量，封锁高位随机端口或 UDP 流量）。
- **正确做法**：在机场节点列表中优先选择使用 **443 端口** 且基于标准 TLS 伪装的节点（如 Trojan 443、VLESS Reality 443 或 WS+TLS 443），避免使用冷门高位端口或纯 UDP 协议（如 Hysteria2 在严格 UDP 阻断环境下会直接超时）。

### 3. 双卡双待（主副卡）iPhone 的蜂窝数据与 VPN 切换
使用双 SIM 卡的 iPhone 用户如果在「设置 -> 蜂窝网络 -> 蜂窝数据」中开启了「允许切换蜂窝数据」，在通话或信号弱时手机会自动把数据通道从主卡切到副卡。网络接口 IP 的突然变化会导致当前代理长连接中断。此时若遇到网页卡住，只需在 Shadowrocket 首页关闭再重新打开连接开关，或开启「包含所有网络」以强制重建隧道套接字即可。

### 4. Apple TV / 家庭局域网设备借用 iPhone 代理的注意事项
当家里没有软路由、而 Apple TV 或游戏主机又需要临时更新系统或登录海外账号时，可以将 iPhone 接入同一 Wi-Fi 并开启 Shadowrocket 的「代理共享」。需要特别提醒的是：Apple TV 在设置手动 HTTP 代理时，部分视频应用或系统更新进程依然会忽略手动 HTTP 代理而直连。因此这种方式最适合临时登录账号、拉取商店列表或下载基础应用；若追求全家多设备长期稳定代理，仍建议在路由器层或独立终端上分别部署客户端。

---

## 六、iOS 代理隐私与权限边界：授予 VPN 权限安全吗？

初次安装 Shadowrocket 并点击连接时，iOS 会弹出系统级警告框：**“Shadowrocket”想要添加 VPN 配置**，并要求验证面容 ID（Face ID）或锁屏密码。这是苹果安全机制的正常提示。

从权限模型来看：
- **本地透明可控**：Shadowrocket 等正规本地客户端本身不自带节点服务器，所有的流量路由、规则匹配均在你的 iPhone 本地内存中完成；只有命中 `PROXY` 规则的加密数据包，才会发往你自行导入的机场节点。
- **切勿使用来路不明的描述文件（`.mobileconfig`）**：部分不正规服务会诱导用户在 Safari 下载并安装系统级 VPN 或根证书描述文件。相比 App Store 下载的客户端，恶意描述文件可能篡改全局 DNS 或安装不可信的 CA 根证书（导致 HTTPS 流量被中间人解密）。**始终坚持从正规 Apple ID 下载客户端并管理订阅**，是保障 iPhone 网络安全的第一准则。

如果在使用过程中遇到连接成功但所有应用均提示无网络，建议按 [Shadowrocket 连上但无法上网排查教程](/tutorials/shadowrocket-connected-no-internet/) 逐步核查系统时间、节点可用性与规则配置。

---

## 七、iPhone 代理健康度自检清单（6 步快速定位）

当你发现 iPhone 网络异常、部分软件打不开或代理连接后无响应时，不必急着重装 App 或重置手机，按以下六步顺序排查即可覆盖绝大多数系统级设置冲突：

1. **检查 Wi-Fi HTTP 代理是否归零**：进入 `设置 -> 无线局域网 -> 当前网络 (i) -> 配置代理`，确认其处于「关闭」状态，防止旧的手动代理或 PAC 脚本残留抢占流量。
2. **核对系统日期与时间设置**：进入 `设置 -> 通用 -> 日期与时间`，确保开启「自动设置」。若手机系统时间与真实标准时间偏差超过 90 秒，基于 TLS/Trojan/VMess/Reality 的加密握手会直接被服务端拒绝，表现为全部节点超时。
3. **检查多个 VPN 描述文件是否打架**：进入 `设置 -> 通用 -> VPN 与设备管理 -> VPN`，确认没有其他客户端开启了「按需连接」，避免隧道开关刚打开就被系统强制抢占关闭。
4. **测试蜂窝网络与 Wi-Fi 切换对比**：暂时关闭 Wi-Fi，使用 4G/5G 蜂窝数据测试同一节点。如果蜂窝网络下一切正常而仅在某一个 Wi-Fi 下无法连接，说明问题出在该 Wi-Fi 的路由器防火墙、802.1X 认证或本地 DNS 限制，而非手机或机场问题。
5. **临时关闭 iCloud 专用代理与「限制 IP 地址跟踪」排查**：若仅在 Safari 浏览器出现部分网页加载异常，可在当前 Wi-Fi 详情页临时关闭「限制 IP 地址跟踪」以排除系统级双跳中继干扰。
6. **核查 Shadowrocket 全局路由状态**：确认主界面「全局路由」处于「配置」或目标所需模式，并检查当前选中的机场节点在连通性测试（URL Test）中是否有正常延迟数值返回。

---

## 八、常见问题解答（FAQ）

### Q1：用小火箭时，iPhone 设置里的「低数据模式」会有影响吗？
会。如果你为当前 Wi-Fi 或 5G 蜂窝开启了「低数据模式」，iOS 系统会限制后台 App 刷新与部分网络预取任务，可能导致 Shadowrocket 在后台被挂起时自动更新订阅失败。日常使用建议保持关闭，或仅在流量极其紧张时对蜂窝网络启用。

### Q2：为什么我打开小火箭后，iPhone 顶部状态栏有时候不显示 VPN 图标？
在配备刘海屏或灵动岛（Dynamic Island）的现代 iPhone 上，由于顶部状态栏空间紧凑，系统默认隐藏了 `VPN` 徽章，只在下拉打开「控制中心」时才会在左上角或顶部状态区看到 `VPN` 标识。这属于 iOS 界面显示逻辑，不代表代理未生效。

### Q3：系统更新 iOS 大版本后，Shadowrocket 突然无法开启 VPN 开关怎么办？
大版本系统升级偶尔会导致 Network Extension 的底层配置缓存失效。常规解决步骤是：先进入 iPhone `设置 -> 通用 -> VPN 与设备管理`，删除旧的 Shadowrocket VPN 配置（或点击右侧 `i` 图标移除），然后重新打开 Shadowrocket 点击连接并重新授权添加 VPN 配置，最后重启一次手机即可恢复。

### Q4：iPhone 上用 Shadowrocket，需要把「全局路由」改成「代理」吗？
绝大多数日常场景不需要。选择「配置」模式（即规则分流）可以保证国内 App 直连不卡顿、海外流量走代理。只有当你明确需要让所有流量（包括国内站点）都强制通过节点 IP 出口时，才临时切换为「代理」。详细区别可阅读 [Shadowrocket 规则模式怎么设置](/articles/tun-vs-system-proxy/)。

### Q5：Apple Watch 配对 iPhone 后，手表上的流量会走小火箭吗？
当 Apple Watch 通过蓝牙与 iPhone 保持连接并依赖 iPhone 共享网络时，大部分经由 iPhone 转发的网络请求会受到 iPhone 侧网络栈的影响；但当手表独立连接已知 Wi-Fi 或使用自身的蜂窝网络（eSIM）时，手表拥有独立的网络栈，不会经过 iPhone 上的 Shadowrocket。

### Q6：在 iPhone「设置 -> 无线局域网 -> 配置代理 -> 自动（PAC）」里填入在线脚本，能代替小火箭吗？
不能。PAC 脚本只能告诉 iOS 的系统浏览器“哪些 HTTP/HTTPS 域名要转发到某台已知的 HTTP/SOCKS 代理服务器”。PAC 本身既不包含任何加密代理协议（如 Shadowsocks、Trojan 或 VLESS），也无法接管非 HTTP 的底层应用和 UDP 流量，因此它通常只用于企业内网分流或搭配局域网内已部署好的软路由代理网关使用。

### Q7：重置 iPhone 的「还原网络设置」会删掉 Shadowrocket 里的订阅和配置吗？
不会删除 Shadowrocket App 本身内部保存的订阅节点和 `.conf` 配置文件，但会清除 iOS 系统保存的所有 Wi-Fi 密码、蜂窝 APN 配置以及系统 VPN 描述文件授权。执行「还原网络设置」后，你只需要重新打开 Shadowrocket 点击连接开关，按系统提示重新验证面容 ID 添加一次 VPN 配置即可恢复正常。

### Q8：为什么把 iPhone 借给电脑连个人热点时，电脑端还是无法访问海外网站？
如前文所述，iOS 系统处于安全与沙盒隔离考虑，默认不让个人热点（`bridge100` 接口）的下游设备自动穿入主机的 `NEPacketTunnelProvider` 隧道。如果电脑端需要通过 iPhone 热点代理上网，必须在电脑端同时运行代理客户端，或者在 Shadowrocket 中开启「代理共享」并在电脑网络代理设置中手动填入 iPhone 热点网关地址与共享端口，同时关闭电脑端冲突的代理工具。

---

## 参考与延伸资料

1. Apple Developer Documentation — *Network Extension Framework & NEPacketTunnelProvider*: [https://developer.apple.com/documentation/networkextension](https://developer.apple.com/documentation/networkextension)
2. Apple Platform Security — *VPN and Network Security Architecture*: [https://support.apple.com/guide/security/welcome/web](https://support.apple.com/guide/security/welcome/web)
3. 本站相关指南：
   - [iPhone 与 iOS 机场使用全指南](/articles/iphone-ios-airport-guide/)
   - [TUN 模式和系统代理区别：Shadowrocket 规则模式怎么设置](/articles/tun-vs-system-proxy/)
   - [Shadowrocket 常见使用问题 FAQ](/tutorials/shadowrocket-faq/)
