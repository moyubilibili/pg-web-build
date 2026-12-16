var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Wallet = undefined;
var a;
var s;
var $Events = require("Events");
var $LayerBase = require("LayerBase");
(function (e) {
  e[e.in = 0] = "in";
  e[e.out = 1] = "out";
  e[e.give = 2] = "give";
  e[e.give_record = 3] = "give_record";
  e[e.get_record = 4] = "get_record";
  e[e.exchange = 5] = "exchange";
  e[e.rebate_record = 6] = "rebate_record";
})(a || (a = {}));
(function (e) {
  e[e.get = 1] = "get";
  e[e.give = 2] = "give";
})(s || (s = {}));
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_Wallet = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.goldCount = null;
    t.bankCount = null;
    t.typeList = null;
    t.infoView = null;
    t.showType = -1;
    t.infoInitCB = {};
    t.showCB = null;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    var e = this;
    gEvent.on($Events.GameEvent.UPD_USER, function (t) {
      e.goldCount.string = t.gold;
      e.bankCount.string = t.bank || 0;
    }, this);
    gEvent.on($Events.GameEvent.BANK_INOUT, function () {
      e.initInOut(e.showType);
    }, this);
    gEvent.on($Events.GameEvent.PLAYER_CHECK, function (e) {
      gUI.showLayer(gConfig.layer.player_check, e.data);
    }, this);
    gEvent.on($Events.GameEvent.TEN_REBATE_RECORD, function (t) {
      e.initRebateRecord(t.data);
    }, this);
    gEvent.on($Events.GameEvent.BACK_GIVE, function (t) {
      var n = t.data.status;
      if (0 == n) {
        gUI.showConfrim({
          title: "撤回成功",
          content: "金币已自动返还到钱包",
          sure: function () {}
        });
        gPlayer.setInfo("bank", t.data.bank);
        e.reqRecord(s.give, 1);
      } else if (1 == n) {
        gUI.showConfrim({
          title: "撤回失败",
          content: "超出可撤回时间",
          sure: function () {}
        });
      } else if (2 == n) {
        gUI.showConfrim({
          title: "撤回失败",
          content: "玩家银行金额不足",
          sure: function () {}
        });
        e.reqRecord(s.give, 1);
      }
    }, this);
    gEvent.on($Events.GameEvent.BANK_RECORD, function (t) {
      var n = 1 == t.data.type ? a.get_record : a.give_record;
      e.initRecord(n, t.data);
    }, this);
    gEvent.on($Events.GameEvent.EXCHANGE_GOLD, function (e) {
      gPlayer.setInfo("gold", e.data.gold);
      gPlayer.setInfo("bank", e.data.bank);
      gUI.showTip("兑换成功,获得金币" + e.data.reward);
    }, this);
  };
  _ctor.prototype.init = function (e) {
    var t;
    this.showCB = e;
    this.goldCount.string = gPlayer.getInfo("gold");
    this.bankCount.string = gPlayer.getInfo("bank") || 0;
    this.infoInitCB = ((t = {})[a.in] = this.initInOut.bind(this), t[a.out] = this.initInOut.bind(this), t[a.give] = this.initGive.bind(this), t[a.give_record] = this.reqRecord.bind(this, s.give, 1), t[a.get_record] = this.reqRecord.bind(this, s.get, 1), t[a.exchange] = this.initExchange.bind(this), t[a.rebate_record] = this.reqRebateRecord.bind(this, 1), t);
    this.initTypeList();
    this.setTypeSelect(a.in, false);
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
      var a = this.typeList.children[e];
      var s = a.getChildByName("sel");
      s.stopAllActions();
      var c = cc.scaleTo(.2, 1, 1);
      var l = cc.fadeTo(.2, 255);
      s.active = true;
      s.runAction(cc.spawn(c, l));
      a.getChildByName("des").color = cc.color(255, 255, 255);
      for (var h = 0; h < this.infoView.childrenCount; ++h) {
        this.infoView.children[h].active = false;
      }
      this.infoView.children[e].active = true;
      this.infoInitCB[e](e);
      t && gAudio.playSound("sound/btn_click");
    }
  };
  _ctor.prototype.initInOut = function (e) {
    var t = e == a.in ? Number(this.goldCount.string) : Number(this.bankCount.string);
    var n = this.infoView.children[e];
    var i = cc.find("save/edit", n).getComponent(cc.EditBox);
    i.string = "";
    var o = n.getChildByName("huadong").getComponent(cc.Slider);
    o.progress = 0;
    o.node.off("slide");
    o.node.on("slide", function (e) {
      var n = e.progress;
      var o = Math.round(t * n);
      i.string = o.toString();
    });
    var r = n.getChildByName("sure");
    r.off("click");
    r.on("click", function () {
      var t = Number(i.string);
      if (t) {
        gNetWork.send($Events.GameEvent.BANK_INOUT, {
          gold: e == a.in ? -t : t
        }, true);
        gAudio.playSound("sound/btn_click");
      }
    });
    var s = n.getChildByName("per").getChildByName("max");
    s.off("click");
    s.on("click", function () {
      if (!(t <= 0)) {
        o.progress = 1;
        i.string = t.toString();
        gAudio.playSound("sound/btn_click");
      }
    });
    var l = n.getChildByName("per");
    var h = [10, 20, 50, 70];
    var u = function (e) {
      var n = l.children[e];
      n.children[0].getComponent(cc.Label).string = h[e] + "%";
      n.off("click");
      n.on("click", function () {
        var n = Math.round(t * (h[e] / 100));
        var r = n / t;
        o.progress = r;
        i.string = n.toString();
        gAudio.playSound("sound/btn_click");
      });
    };
    for (var f = 0; f < l.childrenCount - 1; ++f) {
      u(f);
    }
  };
  _ctor.prototype.initGive = function () {
    var e = Number(this.bankCount.string);
    var t = this.infoView.children[a.give];
    var n = cc.find("id/edit", t).getComponent(cc.EditBox);
    n.string = "";
    t.getChildByName("count").getChildByName("chin").getComponent(cc.Label).string = "(零)";
    var i = cc.find("count/edit", t).getComponent(cc.EditBox);
    i.string = "";
    i.node.off("text-changed");
    i.node.on("text-changed", function () {
      var e = Number(i.string);
      var n = t.getChildByName("count").getChildByName("chin");
      if (e && !isNaN(e)) {
        n.getComponent(cc.Label).string = gHelper.smalltoBIG(e);
      } else {
        n.getComponent(cc.Label).string = "(零)";
      }
    });
    var o = t.getChildByName("huadong").getComponent(cc.Slider);
    o.progress = 0;
    o.node.off("slide");
    o.node.on("slide", function (n) {
      var o = n.progress;
      var r = Math.round(e * o);
      i.string = r.toString();
      t.getChildByName("count").getChildByName("chin").getComponent(cc.Label).string = gHelper.smalltoBIG(r);
    });
    var r = t.getChildByName("per");
    var s = [10, 20, 50, 100, 200, 500, 1e3];
    var l = function (e) {
      var n = r.children[e];
      n.children[0].getComponent(cc.Label).string = "" + s[e];
      n.off("click");
      n.on("click", function () {
        var n = 15e3 * s[e];
        var o = Number(i.string);
        o || (o = 0);
        n += o;
        i.string = n.toString();
        t.getChildByName("count").getChildByName("chin").getComponent(cc.Label).string = gHelper.smalltoBIG(n);
      });
    };
    for (var h = 0; h < r.childrenCount - 1; ++h) {
      l(h);
    }
    var u = t.getChildByName("id").getChildByName("check");
    u.off("click");
    u.on("click", function () {
      var e = Number(n.string);
      if (e) {
        gNetWork.send($Events.GameEvent.PLAYER_CHECK, {
          uid: e
        }, true);
      } else {
        gUI.showTip("请输入正确的ID");
      }
    });
    var f = t.getChildByName("sure");
    f.off("click");
    f.on("click", function () {
      var t = Number(i.string);
      if (t) {
        var o = Number(n.string);
        if (o) {
          if (e < t) {
            gUI.showTip("余额不足");
          } else {
            var r = "确认向 ID: " + n.string + "\n赠送: " + t;
            gUI.showConfrim({
              content: r,
              sure: function () {
                gNetWork.send($Events.GameEvent.BANK_TRANS, {
                  touid: o,
                  num: t
                }, true);
              },
              cancel: function () {}
            });
          }
        } else {
          gUI.showTip("请输入正确的ID");
        }
      } else {
        gUI.showTip("请输入正确金额");
      }
    });
  };
  _ctor.prototype.reqRecord = function (e, t) {
    var n = this.infoView.children[a.give_record].getChildByName("list").getComponent(cc.ScrollView);
    var i = Math.ceil(n.node.getContentSize().height / 70);
    gNetWork.send($Events.GameEvent.BANK_RECORD, {
      uid: gPlayer.getInfo("uid"),
      page: t,
      type: e,
      pagenum: i
    }, true);
  };
  _ctor.prototype.reqRebateRecord = function (e) {
    var t = this.infoView.children[a.rebate_record].getChildByName("list").getComponent(cc.ScrollView);
    var n = Math.ceil(t.node.getContentSize().height / 70);
    gNetWork.send($Events.GameEvent.TEN_REBATE_RECORD, {
      page: e,
      pagenum: n
    }, true);
  };
  _ctor.prototype.initRecord = function (e, t) {
    var n = this;
    var i = this.infoView.children[e];
    var o = i.getChildByName("list").getComponent(cc.ScrollView).content;
    for (var r = 0; r < o.childrenCount; ++r) {
      o.children[r].active = false;
    }
    i.getChildByName("nodata").active = t.list.length <= 0;
    var a = function (e) {
      var n = t.list[e];
      var i = o.children[e];
      i || ((i = cc.instantiate(o.children[0])).parent = o);
      i.active = true;
      i.getChildByName("gold").getComponent(cc.Label).string = n.num;
      i.getChildByName("name").getComponent(cc.Label).string = n.nickname;
      i.getChildByName("time").getComponent(cc.Label).string = n.created;
      i.getChildByName("id").getComponent(cc.Label).string = n.uid;
      i.getChildByName("bg").active = e % 1 == 0;
      var r = i.getChildByName("back");
      if (r) {
        var a = i.getChildByName("state");
        var l = new Date(n.created).getTime();
        var h = new Date().getTime() - l;
        if (h >= 3e5) {
          a.active = true;
          r.active = false;
        } else {
          a.active = false;
          r.active = true;
          r.off("click");
          r.on("click", function () {
            gUI.showConfrim({
              content: "是否确认撤回该笔赠送",
              sure: function () {
                gNetWork.send($Events.GameEvent.BACK_GIVE, {
                  id: n.id
                }, true);
              },
              cancel: function () {}
            });
          });
          var u = r.getChildByName("time").getComponent(cc.Label);
          var f = Math.ceil((3e5 - h) / 1e3);
          s.countDown(u, f, function () {
            a.active = true;
            r.active = false;
          });
        }
      }
    };
    var s = this;
    for (r = 0; r < t.list.length; ++r) {
      a(r);
    }
    i.getChildByName("page_count").getComponent(cc.Label).string = t.page + " / " + t.totalpage;
    var l = i.getChildByName("pre");
    l.off("click");
    l.on("click", function () {
      var i = t.page - 1;
      i <= 0 || n.reqRecord(e, i);
    });
    var h = i.getChildByName("next");
    h.off("click");
    h.on("click", function () {
      var i = t.page + 1;
      i > t.totalpage || n.reqRecord(e, i);
    });
  };
  _ctor.prototype.initExchange = function () {
    var e = this.infoView.children[a.exchange];
    var t = cc.find("id/edit", e).getComponent(cc.EditBox);
    t.string = "";
    var n = e.getChildByName("sure");
    n.off("click");
    n.on("click", function () {
      if ("" != t.string) {
        gNetWork.send($Events.GameEvent.EXCHANGE_GOLD, {
          string: t.string
        }, true);
      } else {
        gUI.showTip("请输入正确的兑换码");
      }
    });
  };
  _ctor.prototype.initRebateRecord = function (e) {
    var t = this;
    var n = this.infoView.children[a.rebate_record];
    var i = n.getChildByName("list").getComponent(cc.ScrollView).content;
    for (var o = 0; o < i.childrenCount; ++o) {
      i.children[o].active = false;
    }
    n.getChildByName("nodata").active = e.list.length <= 0;
    for (o = 0; o < e.list.length; ++o) {
      var r = e.list[o];
      var s = i.children[o];
      s || ((s = cc.instantiate(i.children[0])).parent = i);
      s.active = true;
      s.getChildByName("time").getComponent(cc.Label).string = r.start + " " + r.end;
      s.getChildByName("gold1").getComponent(cc.Label).string = r.gold_out;
      s.getChildByName("gold2").getComponent(cc.Label).string = r.gold_in;
      s.getChildByName("bg").active = o % 1 == 0;
    }
    n.getChildByName("page_count").getComponent(cc.Label).string = e.page + " / " + e.totalpage;
    var c = n.getChildByName("pre");
    c.off("click");
    c.on("click", function () {
      var n = e.page - 1;
      n <= 0 || t.reqRebateRecord(n);
    });
    var l = n.getChildByName("next");
    l.off("click");
    l.on("click", function () {
      var n = e.page + 1;
      n > e.totalpage || t.reqRebateRecord(n);
    });
  };
  _ctor.prototype.openKefu = function () {
    gUI.showLayer(gConfig.layer.service);
  };
  _ctor.prototype.openSetting = function () {
    gUI.showLayer(gConfig.layer.setting);
  };
  _ctor.prototype.countDown = function (e, t, n) {
    e instanceof cc.Node && (e = e.getComponent(cc.Label));
    cc.Tween.stopAllByTarget(e);
    var i = gHelper.seconds2HMS(t);
    i[0];
    var o = i[1];
    var r = i[2];
    var a = o.toString().padStart(2, "0");
    var s = r.toString().padStart(2, "0");
    e.string = a + ":" + s;
    cc.tween(e).repeat(t, cc.tween().delay(1).call(function () {
      t--;
      var n = gHelper.seconds2HMS(t);
      n[0];
      var i = n[1];
      var o = n[2];
      var r = i.toString().padStart(2, "0");
      var a = o.toString().padStart(2, "0");
      e.string = r + ":" + a;
    })).call(function () {
      cc.Tween.stopAllByTarget(e);
      n && n();
    }).start();
  };
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "goldCount", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "bankCount", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "typeList", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "infoView", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.Wallet = exp_Wallet;