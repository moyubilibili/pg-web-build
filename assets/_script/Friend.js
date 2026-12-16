var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Friend = undefined;
var a;
var s;
var c;
var $Events = require("Events");
var $LayerBase = require("LayerBase");
(function (e) {
  e[e.overview = 0] = "overview";
  e[e.my_player = 1] = "my_player";
  e[e.my_partner = 2] = "my_partner";
  e[e.gold_detail = 3] = "gold_detail";
  e[e.game_record = 4] = "game_record";
  e[e.agent_rebate = 5] = "agent_rebate";
  e[e.rebate = 6] = "rebate";
  e[e.control = 7] = "control";
})(a || (a = {}));
(function (e) {
  e[e.all = 0] = "all";
  e[e.online = 1] = "online";
  e[e.offline = 2] = "offline";
  e[e.ban = 3] = "ban";
})(s || (s = {}));
(function (e) {
  e[e.agent = 1] = "agent";
  e[e.player = 2] = "player";
})(c || (c = {}));
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_Friend = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.goldCount = null;
    t.bankCount = null;
    t.typeList = null;
    t.infoView = null;
    t.onlineType = s.online;
    t.agentRebateType = c.player;
    t.needReset = false;
    t.showType = -1;
    t.infoInitCB = {};
    t.showCB = null;
    t.contorlRefreshMap = {};
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    var e;
    var t = this;
    gEvent.on($Events.GameEvent.UPD_USER, function (e) {
      t.goldCount.string = e.gold;
      t.bankCount.string = e.bank || 0;
      t.updatePower();
    }, this);
    gEvent.on($Events.GameEvent.MY_PLAYER, function (e) {
      t.initMyPlayer(e.data);
    }, this);
    gEvent.on($Events.GameEvent.ONE_PLAYER, function (e) {
      t.initMyPlayer(e.data);
    }, this);
    gEvent.on($Events.GameEvent.TEN_REBATE, function (e) {
      t.initRebate(e.data);
    }, this);
    gEvent.on($Events.GameEvent.OVER_VIEW, function (e) {
      t.initOverview(e.data);
    }, this);
    gEvent.on($Events.GameEvent.SELF_PERCENT, function (e) {
      t.initMyPercent(e.data);
    }, this);
    gEvent.on($Events.GameEvent.BANK_DETAIL, function (e) {
      t.refreshBankDetail(e.data);
    }, this);
    gEvent.on($Events.GameEvent.GAME_RECORD_CHECK, function (e) {
      t.refreshGameRecord(e.data);
    }, this);
    gEvent.on($Events.GameEvent.CONTROL_LIST, function (e) {
      t.initControlList(e.data);
    }, this);
    gEvent.on($Events.GameEvent.CONTROL, function () {}, this);
    gEvent.on($Events.GameEvent.CONTROL_LIST_ONE, function (e) {
      t.contorlRefreshMap[e.data.uid] = 10;
      t.refreshControlUser(e.data);
    }, this);
    gEvent.on($Events.GameEvent.AGENT_REBATE, function (e) {
      t.initAgentRebate(e.data);
    }, this);
    this.infoInitCB = ((e = {})[a.my_player] = this.reqMyPlayer.bind(this, a.my_player, s.online, 1, 0), e[a.my_partner] = this.reqMyPlayer.bind(this, a.my_partner, s.online, 1, 0), e[a.rebate] = this.reqRebate.bind(this), e[a.overview] = this.reqOverview.bind(this), e[a.agent_rebate] = this.reqAgentRebate.bind(this, c.player, 1), e);
    this.agentRebateType = c.player;
    this.onlineType = s.online;
    this.initTypeList();
    this.setTypeSelect(a.overview, false);
    this.initGoldDetail();
    this.initGameRecord();
  };
  _ctor.prototype.init = function (e) {
    this.showCB = e;
    this.goldCount.string = gPlayer.getInfo("gold");
    this.bankCount.string = gPlayer.getInfo("bank") || 0;
    this.updatePower();
  };
  _ctor.prototype.show = function (e) {
    this.showCB && this.showCB();
    e && e();
  };
  _ctor.prototype.initTypeList = function () {
    var e = this;
    var t = function (t) {
      var i = n.typeList.children[t];
      i.stopAllActions();
      var o = i.getChildByName("sel");
      o.active = false;
      o.scaleX = 0;
      o.opacity = 0;
      i.off("click");
      i.on("click", function () {
        e.setTypeSelect(t);
      });
      i.getChildByName("des").color = cc.color(255, 166, 252);
    };
    var n = this;
    for (var i = 0; i < this.typeList.childrenCount; ++i) {
      t(i);
    }
  };
  _ctor.prototype.setTypeSelect = function (e, t) {
    undefined === t && (t = true);
    if (e != this.showType) {
      var n = this.typeList.children[this.showType];
      if (n) {
        var i = n.getChildByName("sel");
        i.stopAllActions();
        var o = cc.scaleTo(.2, 0, 1);
        var r = cc.fadeTo(.2, 0);
        i.active = true;
        i.runAction(cc.spawn(o, r));
        n.getChildByName("des").color = cc.color(255, 166, 252);
      }
      this.showType = e;
      var c = this.typeList.children[e];
      var l = c.getChildByName("sel");
      l.stopAllActions();
      var h = cc.scaleTo(.2, 1, 1);
      var u = cc.fadeTo(.2, 255);
      l.active = true;
      l.runAction(cc.spawn(h, u));
      c.getChildByName("des").color = cc.color(255, 255, 255);
      for (var f = 0; f < this.infoView.childrenCount; ++f) {
        this.infoView.children[f].active = false;
      }
      this.infoView.children[e].active = true;
      this.infoInitCB[e] && this.infoInitCB[e]();
      if (this.showType == a.my_partner || this.showType == a.my_player) {
        var p = this.infoView.children[this.showType];
        cc.find("online/on/sel", p).active = true;
        cc.find("online/off/sel", p).active = false;
        cc.find("id/edit", p).getComponent(cc.EditBox).string = "";
        this.needReset = true;
        this.onlineType = s.online;
      }
      t && gAudio.playSound("sound/btn_click");
    }
  };
  _ctor.prototype.selectOnline = function (e, t) {
    var n = this.infoView.children[this.showType];
    var i = cc.find("online/on", n);
    var o = cc.find("online/off", n);
    switch (t) {
      case "online":
        if (this.onlineType == s.online) {
          return;
        }
        i.getChildByName("sel").active = true;
        o.getChildByName("sel").active = false;
        this.onlineType = s.online;
        this.needReset = true;
        this.reqMyPlayer(this.showType, s.online, 1);
        break;
      case "offline":
        if (this.onlineType == s.offline) {
          return;
        }
        this.onlineType = s.offline;
        i.getChildByName("sel").active = false;
        o.getChildByName("sel").active = true;
        this.needReset = true;
        this.reqMyPlayer(this.showType, s.offline, 1);
        break;
      case "refresh":
        var r = cc.find("refresh", n);
        r.getComponent(cc.Button).interactable = false;
        var a = r.getChildByName("count");
        a.active = true;
        this.countDown(a, 10, function () {
          a.active = false;
          r.getComponent(cc.Button).interactable = true;
        });
        this.reqMyPlayer(this.showType, this.onlineType, 1);
        break;
      case "refresh_control":
        var c = cc.find("refresh", n);
        c.getComponent(cc.Button).interactable = false;
        var l = c.getChildByName("count");
        l.active = true;
        this.countDown(l, 10, function () {
          l.active = false;
          c.getComponent(cc.Button).interactable = true;
        });
        this.reqControlList(1);
        break;
      case "search":
        var h = cc.find("id/edit", n).getComponent(cc.EditBox);
        var u = Number(h.string);
        if (!u) {
          return void gUI.showTip("请输入正确的ID");
        }
        this.reqMyPlayer(this.showType, s.all, 1, u);
    }
    gAudio.playSound("sound/btn_click");
  };
  _ctor.prototype.reqMyPlayer = function (e, t, n, i) {
    undefined === i && (i = 0);
    var o = this.infoView.children[e].getChildByName("list").getComponent(cc.ScrollView);
    var r = Math.ceil(o.node.getContentSize().height / 70);
    gNetWork.send($Events.GameEvent.MY_PLAYER, {
      page: n,
      pagenum: r,
      agent: e,
      type: t,
      uid: i
    }, true);
  };
  _ctor.prototype.reqOnePlayer = function (e, t, n, i) {
    var o = this.infoView.children[e].getChildByName("list").getComponent(cc.ScrollView);
    var r = Math.ceil(o.node.getContentSize().height / 70);
    gNetWork.send($Events.GameEvent.ONE_PLAYER, {
      page: n,
      pagenum: r,
      agent: e,
      type: t,
      uid: i
    }, true);
  };
  _ctor.prototype.reqRebate = function () {
    gNetWork.send($Events.GameEvent.TEN_REBATE, {}, true);
  };
  _ctor.prototype.reqOverview = function () {
    gNetWork.send($Events.GameEvent.OVER_VIEW, {}, true);
  };
  _ctor.prototype.reqAgentRebate = function (e, t) {
    this.agentRebateType = e;
    var n = this.infoView.children[this.showType].getChildByName("list").getComponent(cc.ScrollView);
    var i = Math.ceil(n.node.getContentSize().height / 70);
    gNetWork.send($Events.GameEvent.AGENT_REBATE, {
      agent: e,
      page: t,
      pagenum: i
    }, true);
  };
  _ctor.prototype.reqGameRecord = function () {};
  _ctor.prototype.reqGoldDetail = function () {};
  _ctor.prototype.initRebate = function (e) {
    var t = this.showType;
    var n = this.infoView.children[t];
    var i = cc.find("scroll/view/content", n);
    var o = cc.find("box/cur_time", i);
    var r = cc.find("box/cur_rebate", i);
    var a = cc.find("box10/rule", i);
    e.start = e.start.replace(/-/g, "/");
    e.end = e.end.replace(/-/g, "/");
    o.getComponent(cc.Label).string = e.start + " - " + e.end;
    r.getComponent(cc.Label).string = e.gold_out;
    var s = e.min_gold;
    if (s >= 1e8) {
      s = (s / 1e8).toFixed(0) + "亿";
    } else {
      s >= 1e4 && (s = (s / 1e4).toFixed(0) + "万");
    }
    a.getComponent(cc.Label).string = "返利周期内(10日内)，净销达到" + s + "，且销售笔数达到" + e.count + "笔，且近期销售数据正常，可以领取返利周期内净销售数量" + 100 * e.percent + "%的返利！";
  };
  _ctor.prototype.initGoldDetail = function () {
    var e = a.gold_detail;
    var t = this.infoView.children[e];
    var n = cc.find("id/edit", t).getComponent(cc.EditBox);
    var i = cc.find("id/check", t).getComponent(cc.Button);
    var o = cc.find("list", t).getComponent(cc.ScrollView);
    var r = cc.find("page_count", t).getComponent(cc.Label);
    var s = cc.find("next", t).getComponent(cc.Button);
    var c = cc.find("pre", t).getComponent(cc.Button);
    cc.find("nodata", t).active = true;
    r.string = "1/1";
    n.string = "";
    i.node.off("click");
    s.node.off("click");
    c.node.off("click");
    for (var h = 0; h < o.content.childrenCount; ++h) {
      o.content.children[h].active = false;
    }
    var u = Math.ceil(o.node.getContentSize().height / 70);
    i.node.on("click", function () {
      var e = Number(n.string);
      if (!isNaN(e) && e) {
        gNetWork.send($Events.GameEvent.GOLD_DETAIL, {
          type: 0,
          uid: e,
          page: 1,
          pagenum: u
        }, true);
      } else {
        gUI.showTip("请输入正确的ID");
      }
    });
  };
  _ctor.prototype.initGameRecord = function () {
    var e = a.game_record;
    var t = this.infoView.children[e];
    var n = cc.find("id/edit", t).getComponent(cc.EditBox);
    var i = cc.find("id/check", t).getComponent(cc.Button);
    var o = cc.find("list", t).getComponent(cc.ScrollView);
    var r = cc.find("page_count", t).getComponent(cc.Label);
    var s = cc.find("next", t).getComponent(cc.Button);
    var c = cc.find("pre", t).getComponent(cc.Button);
    cc.find("nodata", t).active = true;
    r.string = "1/1";
    n.string = "";
    i.node.off("click");
    s.node.off("click");
    c.node.off("click");
    for (var h = 0; h < o.content.childrenCount; ++h) {
      o.content.children[h].active = false;
    }
    var u = Math.ceil(o.node.getContentSize().height / 70);
    i.node.on("click", function () {
      var e = Number(n.string);
      if (!isNaN(e) && e) {
        gNetWork.send($Events.GameEvent.GAME_RECORD_CHECK, {
          uid: e,
          page: 1,
          pagenum: u
        }, true);
      } else {
        gUI.showTip("请输入正确的ID");
      }
    });
  };
  _ctor.prototype.refreshGameRecord = function (e) {
    var t = a.game_record;
    var n = this.infoView.children[t];
    var i = cc.find("id/edit", n).getComponent(cc.EditBox);
    var o = cc.find("id/check", n).getComponent(cc.Button);
    var r = cc.find("list", n).getComponent(cc.ScrollView);
    var s = cc.find("page_count", n).getComponent(cc.Label);
    var c = cc.find("next", n).getComponent(cc.Button);
    var h = cc.find("pre", n).getComponent(cc.Button);
    var u = cc.find("nodata", n);
    s.string = e.page + "/" + e.totalpage;
    o.node.off("click");
    c.node.off("click");
    h.node.off("click");
    for (var f = 0; f < r.content.childrenCount; ++f) {
      r.content.children[f].active = false;
    }
    u.active = e.list.length <= 0;
    for (f = 0; f < e.list.length; ++f) {
      var p = e.list[f];
      var d = r.content.children[f];
      d || ((d = cc.instantiate(r.content.children[0])).parent = r.content);
      d.active = true;
      d.getChildByName("name").getComponent(cc.Label).string = gConfig.getGameConfigById(p.gtype).zh_name;
      d.getChildByName("time_in").getComponent(cc.Label).string = p.begintime;
      d.getChildByName("time_out").getComponent(cc.Label).string = p.endtime;
      var g = Number((p.endgold - p.begingold).toFixed(0));
      var y = g >= 0 ? "+" : "-";
      d.getChildByName("gold").getComponent(cc.Label).string = y + g;
      d.getChildByName("gold").color = g > 0 ? cc.color(0, 255, 0) : cc.color(255, 0, 0);
      d.getChildByName("bg").active = f % 1 == 0;
    }
    var v = Math.ceil(r.node.getContentSize().height / 70);
    c.node.on("click", function () {
      var t = e.page + 1;
      if (!(t > e.totalpage)) {
        gNetWork.send($Events.GameEvent.GAME_RECORD_CHECK, {
          uid: e.uid,
          page: t,
          pagenum: v
        }, true);
        gAudio.playSound("sound/btn_click");
      }
    });
    h.node.on("click", function () {
      var t = e.page - 1;
      if (!(t <= 0)) {
        gNetWork.send($Events.GameEvent.GAME_RECORD_CHECK, {
          uid: e.uid,
          page: t,
          pagenum: v
        }, true);
        gAudio.playSound("sound/btn_click");
      }
    });
    o.node.on("click", function () {
      var e = Number(i.string);
      if (!isNaN(e) && e) {
        gNetWork.send($Events.GameEvent.GAME_RECORD_CHECK, {
          uid: e,
          page: 1,
          pagenum: v
        }, true);
      } else {
        gUI.showTip("请输入正确的ID");
      }
    });
  };
  _ctor.prototype.refreshGoldDetail = function (e) {
    var t = a.gold_detail;
    var n = this.infoView.children[t];
    var i = cc.find("id/edit", n).getComponent(cc.EditBox);
    var o = cc.find("id/check", n).getComponent(cc.Button);
    var r = cc.find("list", n).getComponent(cc.ScrollView);
    var s = cc.find("page_count", n).getComponent(cc.Label);
    var c = cc.find("next", n).getComponent(cc.Button);
    var h = cc.find("pre", n).getComponent(cc.Button);
    var u = cc.find("nodata", n);
    s.string = e.page + " / " + e.totalpage;
    o.node.off("click");
    c.node.off("click");
    h.node.off("click");
    for (var f = 0; f < r.content.childrenCount; ++f) {
      r.content.children[f].active = false;
    }
    u.active = e.list.length <= 0;
    for (f = 0; f < e.list.length; ++f) {
      var p = e.list[f];
      var d = r.content.children[f];
      d || ((d = cc.instantiate(r.content.children[0])).parent = r.content);
      d.active = true;
      d.getChildByName("gold").getComponent(cc.Label).string = p.num;
      d.getChildByName("nickname").getComponent(cc.Label).string = p.nickname;
      d.getChildByName("time").getComponent(cc.Label).string = p.created;
      d.getChildByName("id").getComponent(cc.Label).string = "ID:" + p.uid;
      d.getChildByName("state").getComponent(cc.Label).string = 2 == p.type ? "充值" : "提现";
      d.getChildByName("state").color = 2 == p.type ? cc.color(0, 255, 0) : cc.color(255, 0, 0);
      d.getChildByName("bg").active = f % 1 == 0;
    }
    var g = Math.ceil(r.node.getContentSize().height / 70);
    c.node.on("click", function () {
      var t = e.page + 1;
      if (!(t > e.totalpage)) {
        gNetWork.send($Events.GameEvent.GOLD_DETAIL, {
          type: 0,
          uid: e.uid,
          page: t,
          pagenum: g
        }, true);
        gAudio.playSound("sound/btn_click");
      }
    });
    h.node.on("click", function () {
      var t = e.page - 1;
      if (!(t <= 0)) {
        gNetWork.send($Events.GameEvent.GOLD_DETAIL, {
          type: 0,
          uid: e.uid,
          page: t,
          pagenum: g
        }, true);
        gAudio.playSound("sound/btn_click");
      }
    });
    o.node.on("click", function () {
      var e = Number(i.string);
      if (!isNaN(e) && e) {
        gNetWork.send($Events.GameEvent.GOLD_DETAIL, {
          type: 0,
          uid: e,
          page: 1,
          pagenum: g
        }, true);
      } else {
        gUI.showTip("请输入正确的ID");
      }
    });
  };
  _ctor.prototype.refreshBankDetail = function (e) {
    var t = a.gold_detail;
    var n = this.infoView.children[t];
    var i = cc.find("id/edit", n).getComponent(cc.EditBox);
    var o = cc.find("id/check", n).getComponent(cc.Button);
    var r = cc.find("list", n).getComponent(cc.ScrollView);
    var s = cc.find("page_count", n).getComponent(cc.Label);
    var c = cc.find("next", n).getComponent(cc.Button);
    var h = cc.find("pre", n).getComponent(cc.Button);
    var u = cc.find("nodata", n);
    s.string = e.page + " / " + e.totalpage;
    o.node.off("click");
    c.node.off("click");
    h.node.off("click");
    for (var f = 0; f < r.content.childrenCount; ++f) {
      r.content.children[f].active = false;
    }
    u.active = e.list.length <= 0;
    for (f = 0; f < e.list.length; ++f) {
      var p = e.list[f];
      var d = r.content.children[f];
      d || ((d = cc.instantiate(r.content.children[0])).parent = r.content);
      d.active = true;
      d.getChildByName("gold").getComponent(cc.Label).string = p.fact_num;
      d.getChildByName("time").getComponent(cc.Label).string = p.created;
      d.getChildByName("state").getComponent(cc.Label).string = 14 == p.type ? "充值" : "提现";
      d.getChildByName("state").color = 2 == p.type ? cc.color(0, 255, 0) : cc.color(255, 0, 0);
      d.getChildByName("bg").active = f % 1 == 0;
    }
    var g = Math.ceil(r.node.getContentSize().height / 70);
    c.node.on("click", function () {
      var t = e.page + 1;
      if (!(t > e.totalpage)) {
        gNetWork.send($Events.GameEvent.GOLD_DETAIL, {
          type: 0,
          uid: e.uid,
          page: t,
          pagenum: g
        }, true);
        gAudio.playSound("sound/btn_click");
      }
    });
    h.node.on("click", function () {
      var t = e.page - 1;
      if (!(t <= 0)) {
        gNetWork.send($Events.GameEvent.GOLD_DETAIL, {
          type: 0,
          uid: e.uid,
          page: t,
          pagenum: g
        }, true);
        gAudio.playSound("sound/btn_click");
      }
    });
    o.node.on("click", function () {
      var e = Number(i.string);
      if (!isNaN(e) && e) {
        gNetWork.send($Events.GameEvent.GOLD_DETAIL, {
          type: 0,
          uid: e,
          page: 1,
          pagenum: g
        }, true);
      } else {
        gUI.showTip("请输入正确的ID");
      }
    });
  };
  _ctor.prototype.initOverview = function (e) {
    var t = this.showType;
    var n = this.infoView.children[t];
    cc.find("layout/my_player/player/count", n).getComponent(cc.Label).string = e.player_count + "人";
    cc.find("layout/my_player/state/count", n).getComponent(cc.RichText).string = "<color=#00ff00>" + e.player_online + "</c><color=#FFA6FC>/" + e.player_off + "人</c>";
    cc.find("layout/my_player/ten/count", n).getComponent(cc.Label).string = e.player_insert + "人";
    cc.find("layout/my_partner/player/count", n).getComponent(cc.Label).string = e.agent_count + "人";
    cc.find("layout/my_partner/state/count", n).getComponent(cc.RichText).string = "<color=#00ff00>" + e.agent_online + "</c><color=#FFA6FC>/" + e.agent_off + "人</c>";
    cc.find("layout/my_partner/ten/count", n).getComponent(cc.Label).string = e.agent_insert + "人";
    var i = gPlayer.getInfo("self_percent");
    cc.find("layout/ten_data/bl/count", n).getComponent(cc.Label).string = i + "%";
    var o = gConfig.server.shareUrl + "/register/register?uid=" + gPlayer.getInfo("uid");
    cc.find("layout/share_link/state/count", n).getComponent(cc.Label).string = o;
    var r = cc.find("layout/share_link/btn", n);
    r.off("click");
    r.on("click", function () {
      gAudio.playSound("sound/btn_click");
      gNative.copy(o);
    });
  };
  _ctor.prototype.initMyPercent = function (e) {
    var t = this.showType;
    var n = this.infoView.children[t];
    cc.find("layout/ten_data/bl/count", n).getComponent(cc.Label).string = e.percent + "%";
    gPlayer.setInfo("self_percent", e.percent);
  };
  _ctor.prototype.initMyPlayer = function (e) {
    var t = this;
    var n = this.showType;
    var i = this.infoView.children[n];
    var o = i.getChildByName("list").getComponent(cc.ScrollView).content;
    var r = cc.find("online/on", i);
    var a = cc.find("online/off", i);
    if (e.list) {
      for (var c = 0; c < o.childrenCount; ++c) {
        o.children[c].active = false;
      }
      i.getChildByName("nodata").active = e.list.length <= 0;
      var l = function (i) {
        var c = e.list[i];
        var l = o.children[i];
        l || ((l = cc.instantiate(o.children[0])).parent = o);
        l.active = true;
        l.getChildByName("id").getComponent(cc.Label).string = c.uid;
        l.getChildByName("name").getComponent(cc.Label).string = c.nickname;
        l.getChildByName("gold").getComponent(cc.Label).string = c.gold;
        l.getChildByName("bank").getComponent(cc.Label).string = c.bank;
        l.getChildByName("online").color = 1 == c.online ? cc.color(0, 255, 0) : cc.color(125, 125, 125);
        l.getChildByName("bg").active = i % 1 == 0;
        if (1 == c.online) {
          r.getChildByName("sel").active = true;
          a.getChildByName("sel").active = false;
          h.onlineType = s.online;
          if (c.possition < 10) {
            l.getChildByName("pos").getComponent(cc.Label).string = "大厅";
          } else {
            var u = Math.floor(c.possition / 10);
            l.getChildByName("pos").getComponent(cc.Label).string = gConfig.getGameConfigById(u).zh_name;
          }
        } else {
          h.onlineType = s.offline;
          r.getChildByName("sel").active = false;
          a.getChildByName("sel").active = true;
          l.getChildByName("pos").getComponent(cc.Label).string = "离线";
        }
        l.getChildByName("id").off("click");
        l.getChildByName("id").on("click", function () {
          gNative.copy(c.uid);
        });
        var f = l.getChildByName("refresh");
        var p = f.getChildByName("count");
        var d = f.getChildByName("icon");
        if (h.needReset) {
          d.color = cc.color(0, 255, 0);
          p.active = false;
          f.getComponent(cc.Button).interactable = true;
        }
        f.off("click");
        f.on("click", function () {
          d.color = cc.color(125, 125, 125);
          t.needReset = false;
          p.active = true;
          f.getComponent(cc.Button).interactable = false;
          t.countDown(p, 10, function () {
            d.color = cc.color(0, 255, 0);
            p.active = false;
            f.getComponent(cc.Button).interactable = true;
          });
          t.reqOnePlayer(t.showType, t.onlineType, 1, c.uid);
        });
        var g = l.getChildByName("bili");
        g && (g.getComponent(cc.Label).string = c.self_percent + "%");
        var y = l.getChildByName("set");
        y.off("click");
        y.on("click", function () {
          gAudio.playSound("sound/btn_click");
          gUI.showLayer(gConfig.layer.set_partner, {
            type: n,
            uid: c.uid,
            percent: c.self_percent,
            cb: function () {
              t.reqMyPlayer(t.showType, t.onlineType, e.page);
            }
          });
        });
        l.off("click");
        l.on("click", function () {
          if (Boolean(gPlayer.getInfo("power"))) {
            gUI.showLayer(gConfig.layer.control_box, {
              head: c.headimgurl,
              gold: c.gold,
              bank: c.bank,
              control: c.control_gold,
              uid: c.uid,
              nickname: c.nickname
            });
            gAudio.playSound("sound/btn_click");
          }
        });
      };
      var h = this;
      for (c = 0; c < e.list.length; ++c) {
        l(c);
      }
      i.getChildByName("page_count").getComponent(cc.Label).string = e.page + " / " + e.totalpage;
      var u = i.getChildByName("pre");
      u.off("click");
      u.on("click", function () {
        var n = e.page - 1;
        if (!(n <= 0)) {
          t.needReset = true;
          t.reqMyPlayer(t.showType, t.onlineType, n);
          gAudio.playSound("sound/btn_click");
        }
      });
      var f = i.getChildByName("next");
      f.off("click");
      f.on("click", function () {
        var n = e.page + 1;
        if (!(n > e.totalpage)) {
          t.needReset = true;
          t.reqMyPlayer(t.showType, t.onlineType, n);
          gAudio.playSound("sound/btn_click");
        }
      });
    } else {
      var p = e;
      for (c = 0; c < o.childrenCount; c++) {
        var d = o.children[c];
        var g = d.getChildByName("id").getComponent(cc.Label).string;
        if (d.active && p.uid == g) {
          d.getChildByName("id").getComponent(cc.Label).string = p.uid;
          d.getChildByName("name").getComponent(cc.Label).string = p.nickname;
          d.getChildByName("gold").getComponent(cc.Label).string = p.gold;
          d.getChildByName("bank").getComponent(cc.Label).string = p.bank;
          d.getChildByName("online").color = 1 == p.online ? cc.color(0, 255, 0) : cc.color(125, 125, 125);
          if (1 == p.online) {
            if (p.possition < 10) {
              d.getChildByName("pos").getComponent(cc.Label).string = "大厅";
            } else {
              var y = Math.floor(p.possition / 10);
              d.getChildByName("pos").getComponent(cc.Label).string = gConfig.getGameConfigById(y).zh_name;
            }
          } else {
            d.getChildByName("pos").getComponent(cc.Label).string = "离线";
          }
          d.off("click");
          d.on("click", function () {
            Boolean(gPlayer.getInfo("power")) && gUI.showLayer(gConfig.layer.control_box, {
              head: p.headimgurl,
              gold: p.gold,
              bank: p.bank,
              control: p.control_gold,
              uid: p.uid,
              nickname: p.nickname
            });
          });
          break;
        }
      }
    }
  };
  _ctor.prototype.reqControlList = function (e) {
    var t = this.infoView.children[a.control].getChildByName("list").getComponent(cc.ScrollView);
    var n = Math.ceil(t.node.getContentSize().height / 100);
    gNetWork.send($Events.GameEvent.CONTROL_LIST, {
      page: e,
      pagenum: n
    }, true);
  };
  _ctor.prototype.initControlList = function (e) {
    var t = this;
    var n = a.control;
    var i = this.infoView.children[n];
    var o = cc.find("list", i).getComponent(cc.ScrollView);
    var r = cc.find("page_count", i).getComponent(cc.Label);
    var s = cc.find("next", i).getComponent(cc.Button);
    var c = cc.find("pre", i).getComponent(cc.Button);
    var h = cc.find("nodata", i);
    r.string = e.page + " / " + e.totalpage;
    s.node.off("click");
    c.node.off("click");
    for (var u = 0; u < o.content.childrenCount; ++u) {
      o.content.children[u].active = false;
    }
    h.active = e.list.length <= 0;
    var f = function (t) {
      var n = e.list[t];
      var i = o.content.children[t];
      i || ((i = cc.instantiate(o.content.children[0])).parent = o.content);
      i.active = true;
      if (n.possition) {
        i.getChildByName("pos").getComponent(cc.Label).string = gConfig.getGameConfigById(n.possition).zh_name;
      } else {
        i.getChildByName("pos").getComponent(cc.Label).string = "大厅";
      }
      i.getChildByName("name").getComponent(cc.Label).string = n.nickname;
      i.getChildByName("id").getComponent(cc.Label).string = n.uid;
      i.getChildByName("gold").getComponent(cc.Label).string = gHelper.goldFormat(n.gold);
      i.getChildByName("bank").getComponent(cc.Label).string = gHelper.goldFormat(n.bank);
      var r = gHelper.goldFormat(n.control_gold);
      n.control_gold < 0 && (r = "-" + r);
      i.getChildByName("control").getComponent(cc.Label).string = r;
      var a = i.getChildByName("refresh");
      var s = p.contorlRefreshMap[n.uid];
      if (s) {
        a.children[0].color = cc.color(125, 125, 125);
        a.children[1].active = true;
        a.children[1].getComponent(cc.Label).string = s;
        a.getComponent(cc.Button).interactable = false;
      } else {
        a.children[0].color = cc.color(0, 255, 0);
        a.children[1].active = false;
        a.getComponent(cc.Button).interactable = true;
      }
      i.getChildByName("online").color = n.online ? cc.color(0, 255, 0) : cc.color(125, 125, 125);
      i.getChildByName("bg").active = t % 1 == 0;
      a.off("click");
      a.on("click", function () {
        gNetWork.send($Events.GameEvent.CONTROL_LIST_ONE, {
          uid: n.uid
        }, true);
      });
      var c = i.getChildByName("set");
      c.off("click");
      c.on("click", function () {
        gUI.showLayer(gConfig.layer.control_box, {
          head: n.headimgurl,
          gold: n.gold,
          bank: n.bank,
          control: n.control_gold,
          uid: n.uid,
          nickname: n.nickname
        });
        gAudio.playSound("sound/btn_click");
      });
    };
    var p = this;
    for (u = 0; u < e.list.length; ++u) {
      f(u);
    }
    s.node.on("click", function () {
      var n = e.page + 1;
      if (!(n > e.totalpage)) {
        t.reqControlList(n);
        gAudio.playSound("sound/btn_click");
      }
    });
    c.node.on("click", function () {
      var n = e.page - 1;
      if (!(n <= 0)) {
        t.reqControlList(n);
        gAudio.playSound("sound/btn_click");
      }
    });
  };
  _ctor.prototype.initAgentRebate = function (e) {
    var t = this;
    var n = a.agent_rebate;
    var i = this.infoView.children[n];
    var o = cc.find("list", i).getComponent(cc.ScrollView);
    var r = cc.find("list2", i).getComponent(cc.ScrollView);
    var s = cc.find("page_count", i).getComponent(cc.Label);
    var l = cc.find("next", i).getComponent(cc.Button);
    var h = cc.find("pre", i).getComponent(cc.Button);
    var u = cc.find("nodata", i);
    var f = i.getChildByName("top");
    var p = f.getChildByName("money").getComponent(cc.Label);
    var d = f.getChildByName("player");
    var g = d.getChildByName("zongyin").getComponent(cc.Label);
    var y = d.getChildByName("zongshu").getComponent(cc.Label);
    var v = f.getChildByName("agent");
    var m = v.getChildByName("fanli").getComponent(cc.Label);
    f.getChildByName("time").getComponent(cc.Label).string = this.getLastWeekRange();
    o.node.active = false;
    r.node.active = false;
    var b = this.agentRebateType == c.player ? o : r;
    b.node.active = true;
    m.string = gHelper.goldFormat(e.total_num);
    p.string = gHelper.goldFormat(e.total_num);
    g.string = gHelper.goldFormat(e.total_recharge);
    y.string = gHelper.goldFormat(e.total_withdrawal);
    d.active = this.agentRebateType == c.player;
    v.active = this.agentRebateType == c.agent;
    var _ = i.getChildByName("online");
    var C = function (e) {
      var n = _.children[e];
      n.getChildByName("sel").active = false;
      n.off("click");
      n.on("click", function () {
        var n = 1;
        if (0 == e) {
          n = 2;
        } else {
          1 == e && (n = 1);
        }
        t.reqAgentRebate(n, 1);
      });
    };
    for (var w = 0; w < _.childrenCount; ++w) {
      C(w);
    }
    if (this.agentRebateType == c.agent) {
      _.children[1].getChildByName("sel").active = true;
    } else {
      this.agentRebateType == c.player && (_.children[0].getChildByName("sel").active = true);
    }
    s.string = e.page + " / " + e.totalpage;
    l.node.off("click");
    h.node.off("click");
    for (w = 0; w < b.content.childrenCount; ++w) {
      b.content.children[w].active = false;
    }
    u.active = e.list.length <= 0;
    for (w = 0; w < e.list.length; ++w) {
      var E = e.list[w];
      var T = b.content.children[w];
      T || ((T = cc.instantiate(b.content.children[0])).parent = b.content);
      T.active = true;
      T.getChildByName("name").getComponent(cc.Label).string = E.nickname;
      T.getChildByName("id").getComponent(cc.Label).string = E.uid;
      var N = E.total_num < 0 ? "-" : "+";
      T.getChildByName("fanli").getComponent(cc.Label).string = N + gHelper.goldFormat(E.total_num);
      T.getChildByName("fanli").color = E.total_num < 0 ? cc.color(255, 0, 0) : cc.color(0, 255, 0);
      this.agentRebateType == c.player && (T.getChildByName("tixian").getComponent(cc.RichText).string = "<color=#ff0000>" + gHelper.goldFormat(E.user_recharge) + "/</c><color=#00ff00>" + gHelper.goldFormat(E.user_withdrawal) + "</color>");
    }
    l.node.on("click", function () {
      var n = e.page + 1;
      if (!(n > e.totalpage)) {
        t.reqAgentRebate(t.agentRebateType, n);
        gAudio.playSound("sound/btn_click");
      }
    });
    h.node.on("click", function () {
      var n = e.page - 1;
      if (!(n <= 0)) {
        t.reqAgentRebate(t.agentRebateType, n);
        gAudio.playSound("sound/btn_click");
      }
    });
  };
  _ctor.prototype.refreshControlUser = function (e) {
    var t = a.control;
    var n = this.infoView.children[t];
    var i = cc.find("list", n).getComponent(cc.ScrollView);
    for (var o = 0; o < i.content.childrenCount; ++o) {
      var r = i.content.children[o];
      var s = r.getChildByName("id").getComponent(cc.Label).string;
      if (e.uid == s && r.active) {
        if (e.possition) {
          r.getChildByName("pos").getComponent(cc.Label).string = gConfig.getGameConfigById(e.possition).zh_name;
        } else {
          r.getChildByName("pos").getComponent(cc.Label).string = "大厅";
        }
        r.getChildByName("name").getComponent(cc.Label).string = e.nickname;
        r.getChildByName("id").getComponent(cc.Label).string = e.uid;
        r.getChildByName("gold").getComponent(cc.Label).string = gHelper.goldFormat(e.gold);
        r.getChildByName("bank").getComponent(cc.Label).string = gHelper.goldFormat(e.bank);
        var c = gHelper.goldFormat(e.control_gold);
        e.control_gold < 0 && (c = "-" + c);
        r.getChildByName("control").getComponent(cc.Label).string = c;
        r.getChildByName("online").color = e.online ? cc.color(0, 255, 0) : cc.color(125, 125, 125);
      }
    }
  };
  _ctor.prototype.countDown = function (e, t, n) {
    e instanceof cc.Node && (e = e.getComponent(cc.Label));
    cc.Tween.stopAllByTarget(e);
    e.string = t + "s";
    cc.tween(e).repeat(t, cc.tween().delay(1).call(function () {
      e.string = --t + "s";
    })).call(function () {
      cc.Tween.stopAllByTarget(e);
      n && n();
    }).start();
  };
  _ctor.prototype.update = function (e) {
    var t = a.control;
    var n = this.infoView.children[t];
    var i = cc.find("list", n).getComponent(cc.ScrollView);
    for (var o in this.contorlRefreshMap) {
      this.contorlRefreshMap[Number(o)] -= e;
    }
    for (var o in this.contorlRefreshMap) {
      this.contorlRefreshMap[Number(o)] <= 0 && delete this.contorlRefreshMap[Number(o)];
    }
    for (var r = 0; r < i.content.childrenCount; ++r) {
      var s = i.content.children[r];
      if (s.active) {
        o = s.getChildByName("id").getComponent(cc.Label).string;
        var c = s.getChildByName("refresh");
        var l = this.contorlRefreshMap[Number(o)];
        if (l) {
          c.children[0].color = cc.color(125, 125, 125);
          c.children[1].active = true;
          c.children[1].getComponent(cc.Label).string = "" + Math.ceil(l);
          c.getComponent(cc.Button).interactable = false;
        } else {
          c.children[0].color = cc.color(0, 255, 0);
          c.children[1].active = false;
          c.getComponent(cc.Button).interactable = true;
        }
      }
    }
  };
  _ctor.prototype.updatePower = function () {
    var e = gPlayer.getInfo("power");
    var t = this.node.getChildByName("type").children[a.control];
    var n = Boolean(e);
    t.active = false;
    if (!n) {
      this.showType == a.control && this.setTypeSelect(a.overview);
      gUI.closeLayer(gConfig.layer.control_box);
    }
  };
  _ctor.prototype.share = function () {
    gUI.showLayer(gConfig.layer.share);
  };
  _ctor.prototype.showSetting = function () {
    gUI.showLayer(gConfig.layer.setting);
    gAudio.playSound("sound/btn_click");
  };
  _ctor.prototype.getLastWeekRange = function () {
    var e = new Date();
    var t = e.getDay();
    var n = new Date(e);
    n.setDate(e.getDate() - t - 6);
    var i = new Date(n);
    i.setDate(n.getDate() + 6);
    var o = function (e) {
      return e.getFullYear() + "-" + (e.getMonth() + 1).toString().padStart(2, "0") + "-" + e.getDate().toString().padStart(2, "0");
    };
    return o(n) + " 至 " + o(i);
  };
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "goldCount", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "bankCount", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "typeList", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "infoView", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.Friend = exp_Friend;