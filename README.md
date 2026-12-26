# Loon 插件仓库

个人 Loon 插件与脚本归档。每个插件一个目录，目录内放 `.plugin` 本体和它用到的 `.js` 脚本；插件里的 `script-path` 均使用本仓库的 `raw.githubusercontent.com` 绝对地址，安装时只需粘贴 `.plugin` 的地址。

## 目录结构

```text
plugins/
  vip/            会员/付费功能解锁
    iscreen/      iScreen（我的桌面）
  adblock/        去广告（预留）
  script/         通用脚本/工具（大杂烩，预留）
```

新增插件约定：放到 `plugins/<分类>/<应用名>/`，内含 `应用名.plugin` 与配套 `.js`，并在下面的表格登记。

## 插件列表

### 会员解锁（`plugins/vip/`）

| 应用 | 插件 | 状态 |
|---|---|---|
| iScreen（我的桌面） | [iScreen.plugin](plugins/vip/iscreen/iScreen.plugin) | 实测中：配置与会员字段可改写，是否生效看 App 是否走客户端收据校验 |

## 安装方式（以 iScreen 为例）

在 Loon → 配置 → 插件 → 右上角 `+` 粘贴：

```text
https://raw.githubusercontent.com/ooojoker/Loon/main/plugins/vip/iscreen/iScreen.plugin
```

raw 被墙时用 jsDelivr：

```text
https://cdn.jsdelivr.net/gh/ooojoker/Loon@main/plugins/vip/iscreen/iScreen.plugin
```

安装后需要：Loon 设置 → MitM 打开开关并生成证书 → 系统设置里信任证书 → 杀掉目标 App 重开。

## 说明

- 本仓库内容仅供学习与测试，下载后请于 24 小时内删除，请勿用于商业用途。
- 插件会解密对应 App 的 HTTPS 流量（MitM hostname 见各插件 `[MitM]` 段），请确认来源可信后再启用。
