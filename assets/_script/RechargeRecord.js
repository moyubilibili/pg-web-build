var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.RechargeRecord = undefined;
var a;
var $Events = require("Events");
var $LayerBase = require("LayerBase");
(function (e) {
  e[e.recharge = 0] = "recharge";
  e[e.withdrawal = 1] = "withdrawal";
})(a || (a = {}));
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_RechargeRecord = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.typeList = null;
    t.infoView = null;
    t.showType = -1;
    t.infoInitCB = {};
    t.showCB = null;
    t.rechargeState = ["未成功", "待支付", "已支付", "成功处理"];
    t.withdrawalState = ["未成功", "待处理", "已支付", "已通知", "失败"];
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    var e = this;
    gEvent.on($Events.GameEvent.RECHARGE_RECORD, function (t) {
      e.initRechargeRecord(t.data);
    }, this);
    gEvent.on($Events.GameEvent.WITHDRAWAL_RECORD, function (t) {
      e.initWithdrawalRecord(t.data);
    }, this);
  };
  _ctor.prototype.init = function (e) {
    var t;
    this.showCB = e;
    this.infoInitCB = ((t = {})[a.recharge] = this.reqRechargeRecord.bind(this, 1), t[a.withdrawal] = this.reqWithdrawalRecord.bind(this, 1), t);
    this.initTypeList();
    this.setTypeSelect(a.recharge, false);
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
        n.getChildByName("bg").active = true;
        var i = n.getChildByName("sel");
        i.stopAllActions();
        var o = cc.scaleTo(.2, 0, 1);
        var r = cc.fadeTo(.2, 0);
        i.active = true;
        i.runAction(cc.spawn(o, r));
      }
      this.showType = e;
      var a = this.typeList.children[e];
      a.getChildByName("bg").active = false;
      var s = a.getChildByName("sel");
      s.stopAllActions();
      var c = cc.scaleTo(.2, 1, 1);
      var l = cc.fadeTo(.2, 255);
      s.active = true;
      s.runAction(cc.spawn(c, l));
      for (var h = 0; h < this.infoView.childrenCount; ++h) {
        this.infoView.children[h].active = false;
      }
      this.infoView.children[e].active = true;
      this.infoInitCB[e](e);
      t && gAudio.playSound("sound/btn_click");
    }
  };
  _ctor.prototype.initRechargeRecord = function (e) {
    var t = this;
    var n = this.infoView.children[a.recharge];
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
      s.getChildByName("gold").getComponent(cc.Label).string = r.money;
      s.getChildByName("order").getComponent(cc.Label).string = r.deal_id;
      s.getChildByName("time").getComponent(cc.Label).string = r.created;
      s.getChildByName("state").getComponent(cc.Label).string = this.rechargeState[r.status];
      s.getChildByName("bg").active = o % 1 == 0;
    }
    n.getChildByName("page_count").getComponent(cc.Label).string = e.page + " / " + e.totalpage;
    var c = n.getChildByName("pre");
    c.off("click");
    c.on("click", function () {
      var n = e.page - 1;
      if (!(n <= 0)) {
        t.reqRechargeRecord(n);
        gAudio.playSound("sound/btn_click");
      }
    });
    var l = n.getChildByName("next");
    l.off("click");
    l.on("click", function () {
      var n = e.page + 1;
      if (!(n > e.totalpage)) {
        t.reqRechargeRecord(n);
        gAudio.playSound("sound/btn_click");
      }
    });
  };
  _ctor.prototype.initWithdrawalRecord = function (e) {
    var t = this;
    var n = this.infoView.children[a.withdrawal];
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
      s.getChildByName("gold").getComponent(cc.Label).string = r.money;
      s.getChildByName("order").getComponent(cc.Label).string = r.deal_id;
      s.getChildByName("time").getComponent(cc.Label).string = r.created;
      s.getChildByName("state").getComponent(cc.Label).string = this.withdrawalState[r.status];
      s.getChildByName("bg").active = o % 1 == 0;
    }
    n.getChildByName("page_count").getComponent(cc.Label).string = e.page + " / " + e.totalpage;
    var c = n.getChildByName("pre");
    c.off("click");
    c.on("click", function () {
      var n = e.page - 1;
      n <= 0 || t.reqWithdrawalRecord(n);
    });
    var l = n.getChildByName("next");
    l.off("click");
    l.on("click", function () {
      var n = e.page + 1;
      n > e.totalpage || t.reqWithdrawalRecord(n);
    });
  };
  _ctor.prototype.reqRechargeRecord = function (e) {
    var t = this.infoView.children[a.recharge].getChildByName("list").getComponent(cc.ScrollView);
    var n = Math.ceil(t.node.getContentSize().height / 70);
    gNetWork.send($Events.GameEvent.RECHARGE_RECORD, {
      page: e,
      pagenum: n
    }, true);
  };
  _ctor.prototype.reqWithdrawalRecord = function (e) {
    var t = this.infoView.children[a.withdrawal].getChildByName("list").getComponent(cc.ScrollView);
    var n = Math.ceil(t.node.getContentSize().height / 70);
    gNetWork.send($Events.GameEvent.WITHDRAWAL_RECORD, {
      page: e,
      pagenum: n
    }, true);
  };
  _ctor.prototype.back = function () {
    this.close();
  };
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "typeList", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "infoView", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.RechargeRecord = exp_RechargeRecord;