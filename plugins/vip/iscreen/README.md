# iScreen（我的桌面）会员解锁 v3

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
| iScreen配置解锁 | `^https?://cs\.kuso\.xyz/configs` | `iScreen.config.js` | 命中 `/configs` 与 `/configs2/default`；关闭广告位与 IAP 购买弹窗，打开 AI 绘画等开关 |
| iScreen会员状态 | `^https?://hzm\.kuso\.xyz/user/info` | `iScreen.user.js` | 命中 `/user/info` 与 `/user/infos`；递归把所有 `vip / vip_type / vip_expire` 字段改为已开通（`vip=1`、`vip_expire=2013017600`） |
| iScreen收据校验 | `^https?://(buy\|sandbox)\.itunes\.apple\.com/verifyReceipt` | `iScreen.receipt.js` | 返回伪造的有效订阅，实测 App 是否走客户端收据校验 |
| （Rewrite） | `^https?://pay\.kuso\.xyz/pay/pay-check` | `reject-dict` | 返回 200 `{}`，避免服务端把会员状态改回未开通 |

## 结果判读

- 出现 `verifyReceipt` 请求并被“iScreen收据校验”命中：App 走客户端收据校验，Mock 有机会生效；仍锁则需按真实请求/响应结构调整 Mock。
- 全程无 `itunes.apple.com` 请求、`user/infos` 的 `vip` 已为 1 仍弹会员：会员判定在 StoreKit 本地权益（系统签名 JWS），网络层改写无效，此方案到此为止。
