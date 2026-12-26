# iScreen（我的桌面）会员解锁 v4（诊断增强）

## 安装

```
https://raw.githubusercontent.com/ooojoker/Loon/main/plugins/vip/iscreen/iScreen.plugin
```

CDN 备用：

```
https://cdn.jsdelivr.net/gh/ooojoker/Loon@main/plugins/vip/iscreen/iScreen.plugin
```

## 规则

| tag | 命中正则 | 脚本/动作 | 作用 |
|---|---|---|---|
| iScreen全站解锁 | `^https?://[^/]*kuso\.xyz/` | `iScreen.kuso.js` | 覆盖 `*.kuso.xyz` 全部 JSON 响应：`/configs*` 套用去广告/弹窗/会员开关；其余接口（`/user/info*`、`/widget/*` 等）递归把所有会员字段改为已开通，并在 Loon 脚本日志输出 `iScreen.kuso patched: config=... marked=N` |
| iScreen收据校验 | `^https?://(buy\|sandbox)\.itunes\.apple\.com/verifyReceipt` | `iScreen.receipt.js` | 返回伪造的有效订阅，实测 App 是否走客户端收据校验 |
| ~~（Rewrite）pay-check~~ | — | v4 已注释 | 之前“pay-check 0 条”可能是被 `reject-dict` 在 Loon 本地吞掉；v4 故意放行，用来确认 App 到底有没有调用 `pay.kuso.xyz/pay/pay-check` |

v3 的 `iScreen.config.js` 与 `iScreen.user.js` 仍保留在目录中，但 v4 插件不再引用它们（逻辑已合并进 `iScreen.kuso.js`）。

## 结果判读

- Loon 脚本日志出现 `iScreen.kuso patched: ...`：说明该接口被命中，`marked` 是改写的会员字段数量。
- 点某功能后若出现新的 kuso.xyz 请求且被命中：说明门禁在可改写的响应里；把该请求 URL/响应发我按字段精修。
- 点某功能后没有任何新请求、App 仍弹“开通会员”：门禁在本地（StoreKit 或本地状态），网络层改写无效。
- 出现 `verifyReceipt` 请求并被“iScreen收据校验”命中：App 走客户端收据校验，Mock 有机会生效；仍锁则按真实结构精修 Mock。
