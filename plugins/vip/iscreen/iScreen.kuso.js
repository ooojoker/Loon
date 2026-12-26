/**
 * iScreen 全站 kuso.xyz 响应改写（v4 诊断版）
 * 适用：Loon 响应脚本（http-response）
 *
 * 覆盖 *.kuso.xyz 的 JSON 响应：
 *   1) 配置接口（/configs、/configs2/default）→ 套用去广告与会员开关
 *   2) 其余接口（/user/info*、/user/infos、/widget/* 等）→ 递归把所有会员标记改为已开通
 * 把改动计数写进 Loon 脚本日志，便于判断某个接口是否被命中/改了多少处。
 */
(function () {
  "use strict";

  var VIP_EXPIRE = 2013017600; // 2033-10-09，远大于当前时间
  var marked = 0;
  var isConfig = false;

  function has(obj, key) {
    return Object.prototype.hasOwnProperty.call(obj, key);
  }

  // 配置接口的会员/广告/弹窗开关
  function applyConfig(data) {
    isConfig = true;

    // 去广告
    data.FeedBanner = "3333";
    data.IsandBannerAd = 0;
    data.noAds = 1;
    data.main_pop_ad_interval = 0;
    data.launchAd = 0;
    data.FeedAd = 0;
    data.BannerAd = 0;
    data.rewardAd = 0;
    data.ThemeFeedAd = 4;
    data.showOurApp = 1;
    data.review_pop_interval = 300;
    data.SplashInter = 300;
    data.indexAdShowRate = 0;
    data.WidgetviewAD = 0;

    // 会员与弹窗
    data.vipPopupType = 3;
    data.ai_painting = 1;
    data.ai_painting_wp = 1;
    data.lockscreen_noVip = "0,1";
    data.pic_lock_count = 50;
    data.Hudong_Interval = 900;
    data.showRing = 1;
    data.activityUpdateTime = 1687959242;
    data.lang = "zh";
    data.country = "cn";
    data.iapVipPopupEnable = 0;
    data.iapVipPopupInterval = 999999999;
    data.iapRetainPopupInterval = 999999999;
    data.ShowVipClaimViewInterval = 999999999;
    data.iapPageOpenCountLimit = 0;
    data.bottomFloatingIAP = 0;
  }

  function isConfigLike(data) {
    return !!data && typeof data === "object" && (
      has(data, "noAds") ||
      has(data, "vipPopupType") ||
      has(data, "iapVipPopupEnable") ||
      has(data, "ai_painting")
    );
  }

  // 递归遍历整棵 JSON：凡是带会员字段的对象，一律改成已开通
  function mark(node) {
    if (!node || typeof node !== "object") return;

    if (Array.isArray(node)) {
      for (var i = 0; i < node.length; i++) mark(node[i]);
      return;
    }

    var vipKeys = ["vip", "vip_type", "vip_expire", "is_vip", "isVip", "isVIP", "svip", "vip_level", "vip_level_type"];
    var hit = false;
    for (var k = 0; k < vipKeys.length; k++) {
      if (has(node, vipKeys[k])) { hit = true; break; }
    }

    if (hit) {
      if (has(node, "vip")) node.vip = 1;
      if (has(node, "vip_type")) {
        node.vip_type = Number(node.vip_type) > 0 ? Number(node.vip_type) : 1;
      }
      if (has(node, "vip_expire")) node.vip_expire = VIP_EXPIRE;
      if (has(node, "is_vip")) {
        node.is_vip = typeof node.is_vip === "boolean" ? true : 1;
      }
      if (has(node, "isVip")) {
        node.isVip = typeof node.isVip === "boolean" ? true : 1;
      }
      if (has(node, "isVIP")) {
        node.isVIP = typeof node.isVIP === "boolean" ? true : 1;
      }
      if (has(node, "svip")) {
        node.svip = typeof node.svip === "boolean" ? true : 1;
      }
      if (has(node, "vip_level")) {
        node.vip_level = Number(node.vip_level) > 0 ? Number(node.vip_level) : 1;
      }
      if (has(node, "vip_level_type")) {
        node.vip_level_type = Number(node.vip_level_type) > 0 ? Number(node.vip_level_type) : 1;
      }
      if (has(node, "open_diy_theme")) node.open_diy_theme = 1;
      marked++;
    }

    for (var key in node) {
      if (has(node, key) && node[key] && typeof node[key] === "object") {
        mark(node[key]);
      }
    }
  }

  var raw = $response && $response.body;
  if (!raw || typeof raw !== "string") {
    $done({});
    return;
  }

  var json;
  try {
    json = JSON.parse(raw);
  } catch (e) {
    $done({});
    return;
  }

  if (!json || typeof json !== "object") {
    $done({});
    return;
  }

  var data = json.data;
  if (isConfigLike(data)) {
    applyConfig(data);
  }

  mark(json);
  console.log("iScreen.kuso patched: config=" + isConfig + ", marked=" + marked);

  $done({ body: JSON.stringify(json) });
})();
