var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Hall = undefined;
var a;
var $Events = require("Events");
var $NoticeMgr = require("NoticeMgr");
var $PlayerInfoMgr = require("PlayerInfoMgr");
var $LayerBase = require("LayerBase");
var $GameItem = require("GameItem");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
(function (e) {
  e[e.home = 0] = "home";
  e[e.wallet = 1] = "wallet";
  e[e.my = 2] = "my";
  e[e.friend = 3] = "friend";
})(a || (a = {}));
var exp_Hall = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.gameList = null;
    t.rollNotice = null;
    t.bottomBtn = null;
    t.gameItem = null;
    t.bannerPage = null;
    t.typeList = null;
    t.id = null;
    t.nickname = null;
    t.gold = null;
    t.bank = null;
    t.head = null;
    t.btnTop = null;
    t.popTip = null;
    t.gameListType = 0;
    t.onRollNotice = false;
    t.curPage = -1;
    t.onPageChange = false;
    t.showEndCall = null;
    t.bannerConfig = {
      index: 0,
      changeTime: 3,
      curTime: 0
    };
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    var e = this;
    gEvent.on($Events.GameEvent.UPD_USER, function (t) {
      e.gold.string = t.gold;
      e.bank.string = t.bank || 0;
    }, this);
  };
  _ctor.prototype.applyTheme = function () {
    var node = this.node;
    var size = cc.winSize;
    var canvas = cc.find("Canvas") || node.parent;
    var bg = canvas.getChildByName("qh_theme_bg");
    if (!bg) {
      bg = new cc.Node("qh_theme_bg");
      bg.parent = canvas;
      bg.zIndex = -100000;
      bg.setSiblingIndex(0);
      bg.setContentSize(size.width, size.height);
      var gr = bg.addComponent(cc.Graphics);
      gr.fillColor = cc.color(8, 18, 40);
      gr.rect(-size.width / 2, -size.height / 2, size.width, size.height);
      gr.fill();
      gr.fillColor = cc.color(12, 30, 62);
      gr.rect(-size.width / 2, size.height / 2 - 420, size.width, 420);
      gr.fill();
      gr.fillColor = cc.color(15, 40, 84);
      gr.rect(-size.width / 2, -size.height / 2, size.width, 180);
      gr.fill();
    }
    var oldBg = node.getChildByName("bg");
    if (oldBg) oldBg.active = false;
    var logo = node.getChildByName("logo1");
    if (logo) logo.active = false;
    var top = node.getChildByName("top");
    if (top) top.active = false;
    var title = node.getChildByName("qh_title");
    if (!title) {
      title = new cc.Node("qh_title");
      title.parent = node;
      title.zIndex = 10000;
      title.y = 618;
      var lb = title.addComponent(cc.Label);
      lb.string = "\u79cb\u534e\u7fbd\u843d\u5a31\u4e50\u57ce";
      lb.fontSize = 34;
      lb.lineHeight = 40;
      lb.horizontalAlign = cc.Label.HorizontalAlign.CENTER;
      title.color = cc.color(233, 208, 150);
      var sub = new cc.Node("qh_sub");
      sub.parent = node;
      sub.zIndex = 10000;
      sub.y = 588;
      var lb2 = sub.addComponent(cc.Label);
      lb2.string = "QIU HUA YU LUO  \u00b7  CASINO";
      lb2.fontSize = 12;
      lb2.lineHeight = 14;
      lb2.horizontalAlign = cc.Label.HorizontalAlign.CENTER;
      sub.color = cc.color(120, 160, 220);
    }
  };
  _ctor.prototype.init = function (e) {
    var t = this;
    this.applyTheme();
    gAudio.playMusic("sound/hall_bgm");
    gPlayer.setPos($PlayerInfoMgr.PlayerPos.hall);
    this.initTypeSelet();
    this.typeSelClick(gConfig.game_type.slot, false);
    this.pageClick(null, a.home, false);
    this.showEndCall = e;
    gEvent.on($Events.GameEvent.SYS_NOTICE, function (e) {
      gUI.showSysNotice(e.data.string);
    }, this);
    gEvent.on($Events.GameEvent.ONLINE_NOTICE, function (e) {
      gPlayer.setInfo("cur_level", e.data.level);
      gPlayer.setInfo("cur_reward", e.data.cur_reward);
      gPlayer.setInfo("task", 1);
    }, this);
    gEvent.on($Events.GameEvent.ONLINE_REWARD, function (e) {
      gPlayer.setInfo("gold", e.data.gold);
      gPlayer.setInfo("bank", e.data.bank);
      gPlayer.setInfo("task", 0);
      gPlayer.setInfo("cur_level", gPlayer.getInfo("cur_level") + 1);
      t.showPoptip(e.data.reward);
      gAudio.playSound("sound/effect_coins");
    }, this);
    gEvent.on($Events.GameEvent.OTHER_GAME, this.otherGameStart, this);
    gEvent.on($Events.GameEvent.BANK_BACK, function (e) {
      if (1 == e.status) {
        if (1 == e.data.type) {
          gUI.showTip("充值成功：" + e.data.money + "元");
        } else {
          2 == e.data.type && gUI.showTip("提现成功：" + e.data.money + "元");
        }
      }
    }, this);
    gEvent.on($Events.GameEvent.SELF_PERCENT, function (e) {
      if (e.data.percent > 0) {
        t.bottomBtn.getChildByName("node").getChildByName("friend").active = true;
        gPlayer.setInfo("self_percent", e.data.percent);
      }
    }, this);
    gPlayer.getInfo("binding") && gUI.closeWeb();
    this.bannerPage.node.on(cc.Node.EventType.TOUCH_START, this.resetBannerTime.bind(this));
    this.bannerPage.node.on("scrolling", this.resetBannerTime.bind(this));
    this.bannerPage.node.on("scroll-ended", this.updateBannerIndex.bind(this));
    this.bottomBtn.getChildByName("node").getChildByName("friend").active = gPlayer.getInfo("self_percent") > 0;
    this.id.string = "ID: " + gPlayer.getInfo("uid");
    this.nickname.string = gPlayer.getInfo("nickname");
    this.gold.string = gHelper.addThousand(gPlayer.getInfo("gold"));
    this.bank.string = gHelper.addThousand(gPlayer.getInfo("bank") || 0);
    var n = Number(gPlayer.getInfo("headimgurl"));
    n || (n = 0);
    gHelper.loadPic("texture/head/" + n, this.head);
    var i = function () {
      var e = gPlayer.getInfo("is_binding");
      cc.find("actity/bdsj", t.node).active = 2 != e;
    };
    gEvent.on($Events.GameEvent.GET_GAME_TIME, function () {
      i();
    }, this);
    i();
  };
  _ctor.prototype.start = function () {
    this.showEndCall && this.showEndCall();
    var e = gNotice.getSysNotice();
    e && gUI.showSysNotice(e);
  };
  _ctor.prototype.initTypeSelet = function () {
    for (var e = 0; e < this.typeList.childrenCount; ++e) {
      (t = this.typeList.children[e]).getChildByName("bg2").active = false;
    }
    for (e = 0; e < this.typeList.childrenCount; ++e) {
      var t;
      (t = this.typeList.children[e]).off("click");
      t.on("click", this.typeSelClick.bind(this, e));
    }
  };
  _ctor.prototype.refreshGameList = function (e, t) {
    undefined === t && (t = {});
    var n = this.gameList.content;
    for (var i = 0; i < n.childrenCount; ++i) {
      n.children[i].active = false;
    }
    for (i = 0; i < e.length; ++i) {
      var o = e[i];
      var r = n.getChildByName(o);
      var a = gConfig.getGameConfigByName(o);
      if (!r) {
        (r = cc.instantiate(this.gameItem)).parent = n;
        r.name = o;
        r.getComponent($GameItem.GameItem).init(o);
      }
      var s = t[o];
      r.zIndex = "number" != typeof s ? a.sort : s;
      r.active = true;
    }
    this.gameList.scrollToTop(.2);
  };
  _ctor.prototype.typeSelClick = function (e, t) {
    undefined === t && (t = true);
    this.gameListType = e;
    for (var n = 0; n < this.typeList.childrenCount; ++n) {
      var i = this.typeList.children[n];
      i.getChildByName("bg2").active = n == e;
      i.getChildByName("bg1").active = n != e;
    }
    var o = [];
    var r = gConfig.getGameAllConfig("name");
    for (var a in r) {
      r[a].type == e && o.push(a);
    }
    this.refreshGameList(o, {});
    t && gAudio.playSound("sound/btn_click");
  };
  _ctor.prototype.btnClick = function (e, t) {
    if ("menu" == t) {
      gUI.showLayer(gConfig.layer.menu);
    } else if ("kf" == t) {
      gUI.showLayer(gConfig.layer.service);
    } else if ("recharge" == t) {
      gUI.showLayer(gConfig.layer.recharge);
    } else if ("withdrawal" == t) {
      gNetWork.send($Events.GameEvent.BANK_CARD, {}, true);
      var n = gEvent.on($Events.GameEvent.BANK_CARD, function (e) {
        gEvent.off(n);
        if (1 == e.status) {
          if ("" == e.data.cardnumber) {
            gUI.showLayer(gConfig.layer.addBankcard, {
              type: 1
            });
          } else {
            gPlayer.setInfo("bankcard", e.data);
            gUI.showLayer(gConfig.layer.withdrawal);
          }
        } else {
          gUI.showTip("获取银行卡信息失败");
        }
      }, this);
    } else if ("record" == t) {
      gUI.showLayer(gConfig.layer.record);
    } else if ("top" == t) {
      this.gameList.scrollToTop(.2);
    } else if ("setting" == t) {
      gUI.showLayer(gConfig.layer.setting);
    } else if ("fuli" == t) {
      gUI.showLayer(gConfig.layer.online_reward);
    } else if ("first" == t) {
      gUI.showLayer(gConfig.layer.zhuanpan);
    } else if ("leiji" == t) {
      gUI.showLayer(gConfig.layer.egg);
    } else if ("bdsj" == t) {
      gUI.showLayer(gConfig.layer.bind_gift);
    } else {
      "qiandao" == t && gUI.showLayer(gConfig.layer.sign);
    }
    gAudio.playSound("sound/btn_click");
  };
  _ctor.prototype.pageClick = function (e, t, n) {
    var i = this;
    undefined === n && (n = true);
    if (Number(t) != this.curPage && !this.onPageChange) {
      this.curPage = Number(t);
      var o = this.bottomBtn.getChildByName("node");
      var r = o.getChildByName("home");
      var s = o.getChildByName("my");
      var c = o.getChildByName("wallet");
      var l = o.getChildByName("friend");
      var h = this.node.getChildByName("layer");
      r.getChildByName("bg").active = true;
      r.getChildByName("sel").active = false;
      s.getChildByName("bg").active = true;
      s.getChildByName("sel").active = false;
      c.getChildByName("bg").active = true;
      c.getChildByName("sel").active = false;
      l.getChildByName("bg").active = true;
      l.getChildByName("sel").active = false;
      this.onPageChange = true;
      if (this.curPage == a.home) {
        this.onPageChange = false;
        r.getChildByName("bg").active = false;
        r.getChildByName("sel").active = true;
        var u = r.getChildByName("sel").getChildByName("ani").getComponent(sp.Skeleton);
        u.setAnimation(0, "idle_game", false);
        u.setCompleteListener(function () {
          u.setCompleteListener(null);
          u.setAnimation(0, "loop_game", true);
        });
        gUI.closeHallLayer(h, gConfig.layer.my);
        gUI.closeHallLayer(h, gConfig.layer.wallet);
        gUI.closeHallLayer(h, gConfig.layer.friend);
      } else if (this.curPage == a.wallet) {
        c.getChildByName("bg").active = false;
        c.getChildByName("sel").active = true;
        var f = c.getChildByName("sel").getChildByName("ani").getComponent(sp.Skeleton);
        f.setAnimation(0, "idle_qianbao", false);
        f.setCompleteListener(function () {
          f.setCompleteListener(null);
          f.setAnimation(0, "loop_qianbao", true);
        });
        gUI.showHallLayer(h, gConfig.layer.wallet, function () {
          gUI.closeHallLayer(h, gConfig.layer.my);
          gUI.closeHallLayer(h, gConfig.layer.friend);
          i.onPageChange = false;
        });
      } else if (this.curPage == a.my) {
        s.getChildByName("bg").active = false;
        s.getChildByName("sel").active = true;
        var p = s.getChildByName("sel").getChildByName("ani").getComponent(sp.Skeleton);
        p.setAnimation(0, "idle_wode", false);
        p.setCompleteListener(function () {
          p.setCompleteListener(null);
          p.setAnimation(0, "loop_wode", true);
        });
        gUI.showHallLayer(h, gConfig.layer.my, function () {
          gUI.closeHallLayer(h, gConfig.layer.wallet);
          gUI.closeHallLayer(h, gConfig.layer.friend);
          i.onPageChange = false;
        });
      } else if (this.curPage == a.friend) {
        l.getChildByName("bg").active = false;
        l.getChildByName("sel").active = true;
        var d = l.getChildByName("sel").getChildByName("ani").getComponent(sp.Skeleton);
        d.setAnimation(0, "idle_events", false);
        d.setCompleteListener(function () {
          d.setCompleteListener(null);
          d.setAnimation(0, "loop_events", true);
        });
        gUI.showHallLayer(h, gConfig.layer.friend, function () {
          gUI.closeHallLayer(h, gConfig.layer.wallet);
          gUI.closeHallLayer(h, gConfig.layer.my);
          i.onPageChange = false;
        });
      }
      n && gAudio.playSound("sound/btn_click");
    }
  };
  _ctor.prototype.pageClickAnim = function (e, t, n) {
    var i = this;
    e.stopAllActions();
    e.runAction(cc.sequence(cc.moveTo(.2, t, 56), cc.callFunc(function () {
      i.curPage == a.home && (i.onPageChange = false);
    })));
    var o = e.getChildByName("bg");
    var r = e.getChildByName("label");
    o.stopAllActions();
    r.stopAllActions();
    if (n) {
      o.runAction(cc.spawn(cc.scaleTo(.2, 1, 1), cc.fadeTo(.22, 255)));
      r.runAction(cc.fadeTo(.2, 255));
    } else {
      o.runAction(cc.spawn(cc.scaleTo(.2, 0, 1), cc.fadeTo(.15, 0)));
      r.runAction(cc.fadeTo(.2, 0));
    }
  };
  _ctor.prototype.update = function (e) {
    this.updateNotice(e);
    this.updateBanner(e);
    this.btnTop.active = !this.isAtTop();
  };
  _ctor.prototype.updateNotice = function () {
    var e = cc.find("mask/des", this.rollNotice);
    if (this.onRollNotice) {
      e.x -= gNotice.speed;
      var t = e.getBoundingBox();
      e.x < -t.width && (this.onRollNotice = false);
    } else {
      var n = gNotice.getGameNotice();
      var i = "";
      if (n.type == $NoticeMgr.NoticeType.game) {
        var o = gConfig.getGameConfigById(n.gtype).zh_name;
        i = "恭喜 <color=#00ff00>" + n.nickname + "</c> 在 <color=#ff0000>" + o + "</c> 中赢得的 <color=#ffdb00>" + n.score + "</c> 金币！";
      } else {
        i = n.default;
      }
      e.getComponent(cc.RichText).string = i;
      e.x = e.parent.width + 1;
      this.onRollNotice = true;
    }
  };
  _ctor.prototype.updateBanner = function (e) {
    this.bannerConfig.curTime += e;
    if (this.bannerConfig.curTime >= this.bannerConfig.changeTime) {
      this.bannerConfig.curTime = 0;
      this.bannerConfig.index++;
      this.bannerConfig.index >= this.bannerPage.content.childrenCount && (this.bannerConfig.index = 0);
      this.bannerPage.setCurrentPageIndex(this.bannerConfig.index);
    }
  };
  _ctor.prototype.resetBannerTime = function () {
    this.bannerConfig.curTime = 0;
  };
  _ctor.prototype.updateBannerIndex = function () {
    this.bannerConfig.index = this.bannerPage.getCurrentPageIndex();
  };
  _ctor.prototype.otherGameStart = function (e) {
    console.log("三方游戏:", e);
    var t = e.data.game_url;
    if (!t) {
      return gUI.showTip("进入游戏失败,请稍后重试");
    }
    var n = gConfig.getGameConfigById(e.data.gtype);
    gUI.loadGame_web(n.bundle, t);
    gAudio.stopMusic();
  };
  _ctor.prototype.isAtTop = function () {
    return !!this.gameList && this.gameList.content.position.y <= 1;
  };
  _ctor.prototype.showPoptip = function (e) {
    var t = this;
    cc.find("New Node/des2", this.popTip).getComponent(cc.Label).string = e;
    this.popTip.active = true;
    this.popTip.scale = 1.1;
    this.popTip.opacity = 255;
    var n = cc.scaleTo(.1, 1.25);
    var i = cc.scaleTo(.1, 1);
    var o = cc.delayTime(2);
    var r = cc.fadeTo(1, 0);
    var a = cc.callFunc(function () {
      t.popTip.active = false;
    });
    this.popTip.stopAllActions();
    this.popTip.runAction(cc.sequence(n, i, o, r, a));
    gAudio.playSound("sound/effect_coins");
  };
  cc__decorate([ccp_property(cc.ScrollView)], _ctor.prototype, "gameList", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "rollNotice", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "bottomBtn", undefined);
  cc__decorate([ccp_property(cc.Prefab)], _ctor.prototype, "gameItem", undefined);
  cc__decorate([ccp_property(cc.PageView)], _ctor.prototype, "bannerPage", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "typeList", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "id", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "nickname", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "gold", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "bank", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "head", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "btnTop", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "popTip", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.Hall = exp_Hall;