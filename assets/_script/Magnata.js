var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Magnata = undefined;
var $Events = require("Events");
var $LayerBase = require("LayerBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_Magnata = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.list = null;
    t.bglight = null;
    t.light1 = null;
    t.light2 = null;
    t.zhuanpan = null;
    t.count = null;
    t.money1 = null;
    t.btn = null;
    t.rollNode = null;
    t.spinBtn = null;
    t.popTip = null;
    t.tip = null;
    t.zpValues = [10, 15, 10, 15, 10, 20, 15, 30];
    t.bottomindex = 0;
    t.isRoll = false;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    var e = this;
    var t = cc.winSize;
    var n = this.list;
    n.width = t.width;
    n.height = t.height;
    gEvent.on($Events.GameEvent.GET_TURN, function (t) {
      e.spinWheel(t.data);
    }, this);
    gEvent.on($Events.GameEvent.HALL_TYCOON, function (t) {
      e.initRollNode(t.data);
    }, this);
  };
  _ctor.prototype.init = function () {
    var e = gPlayer.getInfo("first_recharge") || "0";
    this.count.string = e;
    var t = Number(e);
    this.tip.active = t > 0;
    this.tip.getComponent(cc.Label).string = "";
    this.spinBtn.interactable = false;
    this.popTip.active = false;
    this.playBgAni();
    gNetWork.send($Events.GameEvent.HALL_TYCOON, {});
  };
  _ctor.prototype.show = function () {
    this.node.opacity = 0;
    this.node.runAction(cc.fadeTo(.2, 255));
  };
  _ctor.prototype.hide = function (e) {
    var t = cc.fadeTo(.2, 0);
    var n = cc.callFunc(function () {
      e && e();
    });
    this.node.runAction(cc.sequence(t, n));
  };
  _ctor.prototype.initRollNode = function (e) {
    var t = Number(e.self_recharge);
    isNaN(t) && (t = 0);
    this.money1.string = "" + t;
    this.btn.active = t <= 0;
    var n = this.rollNode.content;
    var i = 0;
    for (var o = 0; o < 50; o++) {
      f = n.children[o];
      if (!f) {
        (f = cc.instantiate(n.children[0])).parent = n;
      }
      f.active = true;
      f.y = -25 - o * f.getContentSize().height;
      f.name = o.toString();
      var r = f.getChildByName("id").getComponent(cc.Label);
      var a = f.getChildByName("label").getComponent(cc.Label);
      var s = gHelper.random(1e6, 9999999);
      r.string = "8" + s.toString().replace(/(\d{2})(\d{3})(\d{2})/, "$3***$2");
      var c = gHelper.random(0, this.zpValues.length - 1);
      a.string = this.zpValues[c] + "%";
    }
    var l = gPlayer.getInfo("uid");
    var h = 0;
    for (var u in e.winner_user) {
      var f = n.children[i];
      var p = e.winner_user[u];
      r = f.getChildByName("id").getComponent(cc.Label);
      a = f.getChildByName("label").getComponent(cc.Label);
      r.string = this.maskString(u);
      a.string = p + "%";
      l == u && (h = p);
      i++;
    }
    this.bottomindex = n.childrenCount - 1;
    this.spinBtn.interactable = true;
    if (0 != h) {
      this.tip.getComponent(cc.Label).string = "已经完成该次活动, 获得奖励：" + h + "%";
      this.spinBtn.interactable = false;
    } else {
      1 == gPlayer.getInfo("first_recharge") && (this.tip.getComponent(cc.Label).string = "当前可转动");
    }
  };
  _ctor.prototype.maskString = function (e) {
    return e.slice(0, 3) + "***" + e.slice(-3);
  };
  _ctor.prototype.lateUpdate = function () {
    if (this.rollNode.node.active) {
      var e = this.rollNode.content;
      var t = undefined;
      for (var n = 0; n < e.childrenCount; n++) {
        (i = e.getChildByName(n.toString())).y += .5;
        i.y > 0 + i.getContentSize().height && (t = i);
      }
      if (t) {
        var i;
        var o = e.getChildByName(this.bottomindex.toString());
        (i = t).y = o.y - 50;
        this.bottomindex++;
        this.bottomindex > e.childrenCount - 1 && (this.bottomindex = 0);
      }
    }
  };
  _ctor.prototype.rotateRollNode = function () {
    var e = this;
    var t = this.rollNode.content;
    var n = .5 * t.childrenCount;
    var i = t.getBoundingBox().height;
    var o = cc.moveTo(n, cc.v2(0, i - 296));
    var r = cc.callFunc(function () {
      t.y = 0;
      e.rotateRollNode();
    });
    t.runAction(cc.sequence(o, r));
  };
  _ctor.prototype.playBgAni = function () {
    var e = this;
    var t = cc.rotateBy(15, 360);
    this.bglight.runAction(cc.repeatForever(t));
    var n = cc.callFunc(function () {
      e.light1.active = true;
      e.light2.active = false;
    });
    var i = cc.delayTime(.5);
    var o = cc.callFunc(function () {
      e.light1.active = false;
      e.light2.active = true;
    });
    var r = cc.delayTime(.5);
    this.node.runAction(cc.repeatForever(cc.sequence(n, i, o, r)));
  };
  _ctor.prototype.closeClick = function () {
    if (this.isRoll) {
      return gUI.showTip("请等待转动完毕！");
    }
    this.close();
  };
  _ctor.prototype.btnReceber = function () {
    gUI.showLayer(gConfig.layer.recharge);
  };
  _ctor.prototype.btnSpin = function () {
    if (!this.isRoll) {
      if (Number(this.money1.string) <= 0) {
        return gUI.showTip("还未进行任何充值！");
      }
      gAudio.playSound("sound/btn_click");
      gNetWork.send($Events.GameEvent.GET_TURN, {}, true);
    }
  };
  _ctor.prototype.spinWheel = function (e) {
    var t = this;
    var n = this.zpValues.indexOf(e.get_percent);
    if (-1 !== n) {
      this.isRoll = true;
      var i = Number(this.count.string) - 1;
      this.count.string = i.toString();
      this.tip.active = false;
      var o = 45 * n - 1800;
      this.zhuanpan.angle %= 360;
      var r = cc.tween().to(5, {
        angle: o
      }, {
        easing: "cubicInOut"
      });
      var a = cc.tween().call(function () {
        t.isRoll = false;
        t.showPoptip(e.get_bouns);
        t.tip.active = true;
        t.tip.getComponent(cc.Label).string = "已经完成该次活动, 获得奖励：" + e.get_percent + "%";
        t.spinBtn.interactable = Number(i) > 0;
      });
      cc.tween(this.zhuanpan).sequence(r, a).start();
    } else {
      cc.log("目标值不存在！");
    }
  };
  _ctor.prototype.showPoptip = function (e) {
    cc.find("New Node/money", this.popTip).getComponent(cc.Label).string = e;
    this.popTip.active = true;
    this.popTip.scale = 1;
    this.popTip.opacity = 255;
    var t = cc.scaleTo(.1, 1);
    var n = cc.scaleTo(.1, 1.25);
    this.popTip.stopAllActions();
    this.popTip.runAction(cc.spawn(t, n));
    gAudio.playSound("sound/effect_coins");
  };
  _ctor.prototype.closeTip = function () {
    gAudio.playSound("sound/btn_close");
    this.popTip.active = false;
  };
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "list", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "bglight", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "light1", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "light2", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "zhuanpan", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "count", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "money1", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "btn", undefined);
  cc__decorate([ccp_property(cc.ScrollView)], _ctor.prototype, "rollNode", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "spinBtn", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "popTip", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "tip", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.Magnata = exp_Magnata;