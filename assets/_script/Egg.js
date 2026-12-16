var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Egg = undefined;
var $Events = require("Events");
var $LayerBase = require("LayerBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_Egg = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.count = null;
    t.resetTime = null;
    t.goldDes = null;
    t.rechargeCount = null;
    t.rechargeBar = null;
    t.rollNode = null;
    t.popTip = null;
    t.closebtn = null;
    t.eggNode = null;
    t.tempCoin = [];
    t.bottomindex = 0;
    t.curIndex = 0;
    t.starReset = false;
    t.startTime = 5;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    var e = this;
    this.resetTime.node.active = false;
    gEvent.on($Events.GameEvent.GET_BOUNS, function (t) {
      e.showPoptip(t.data.get_bouns);
    }, this);
    gEvent.on($Events.GameEvent.GET_BOUNS_DATA, function (t) {
      e.initTopInfo(t.data);
      e.initRollNode(t.data);
      e.initEggNode();
    }, this);
    gEvent.on($Events.GameEvent.UPD_USER, function () {
      var t = gPlayer.getInfo("recharge_game");
      e.count.string = t;
    }, this);
    this.starReset = false;
  };
  _ctor.prototype.init = function () {
    var e = gPlayer.getInfo("recharge_game") || 0;
    this.count.string = e.toString();
    gNetWork.send($Events.GameEvent.GET_BOUNS_DATA, {});
  };
  _ctor.prototype.show = function () {
    this.node.opacity = 0;
    this.node.runAction(cc.fadeTo(.1, 255));
  };
  _ctor.prototype.hide = function (e) {
    var t = cc.fadeTo(.1, 0);
    var n = cc.callFunc(function () {
      e && e();
    });
    this.node.runAction(cc.sequence(t, n));
  };
  _ctor.prototype.initEggNode = function () {
    var e = this;
    var t = function (t) {
      var i = n.eggNode.children[t];
      var o = i.getChildByName("light");
      var r = i.getChildByName("egg");
      var s = i.getChildByName("win");
      var c = cc.rotateBy(15, 360);
      o.scale = 1;
      o.active = true;
      o.runAction(cc.repeatForever(c));
      r.active = true;
      s.active = false;
      s.getChildByName("money").getComponent(cc.Label).string = n.tempCoin[t].toString();
      i.getChildByName("win").getChildByName("money").scale = 1;
      i.off("click");
      i.on("click", function () {
        gAudio.playSound("sound/btn_click");
        if (Number(e.count.string) <= 0) {
          gUI.showTip("当前无可用敲蛋次数");
        } else {
          gNetWork.send($Events.GameEvent.GET_BOUNS, {});
          for (var n = 0; n < e.eggNode.childrenCount; n++) {
            var i = e.eggNode.children[n];
            i.off("click");
            t != n && i.getChildByName("light").stopAllActions();
          }
          e.closebtn.interactable = false;
          e.curIndex = t;
          var o = Number(e.count.string) - 1;
          e.count.string = o.toString();
        }
      });
    };
    var n = this;
    for (var i = 0; i < this.eggNode.childrenCount; i++) {
      t(i);
    }
  };
  _ctor.prototype.initTopInfo = function (e) {
    this.goldDes.string = "<color=#ff0000>*</c>金蛋金额最低<color=#00ff00> " + e.all_bouns[0] + "</c>，最高<color=#00ff00> " + e.all_bouns[e.all_bouns.length - 1] + "</c>!";
    var t = 500 - e.need_recharge;
    this.rechargeCount.string = t + "/500";
    var n = t / 500;
    this.rechargeBar.progress = n;
  };
  _ctor.prototype.initRollNode = function (e) {
    this.tempCoin = e.all_bouns;
    var t = this.rollNode.content;
    var n = 0;
    for (var i = 0; i < 50; i++) {
      l = t.children[i];
      if (!l) {
        (l = cc.instantiate(t.children[0])).parent = t;
      }
      l.active = true;
      l.y = -22.5 - 45 * i;
      l.name = i.toString();
      var o = l.getChildByName("id").getComponent(cc.Label);
      var r = l.getChildByName("label").getComponent(cc.Label);
      var a = gHelper.random(1e6, 9999999);
      o.string = "8" + a.toString().replace(/(\d{2})(\d{3})(\d{2})/, "$3***$2");
      var s = gHelper.random(0, this.tempCoin.length - 1);
      r.string = this.tempCoin[s].toString();
    }
    for (var c in e.winner_user) {
      var l;
      l = t.children[n];
      if (!l) {
        (l = cc.instantiate(t.children[0])).parent = t;
      }
      l.active = true;
      l.y = -22.5 - 45 * n;
      l.name = n.toString();
      var h = e.winner_user[c];
      o = l.getChildByName("id").getComponent(cc.Label);
      r = l.getChildByName("label").getComponent(cc.Label);
      o.string = this.maskString(c);
      r.string = h;
      n++;
    }
    this.bottomindex = t.childrenCount - 1;
  };
  _ctor.prototype.maskString = function (e) {
    return e.slice(0, 3) + "***" + e.slice(-3);
  };
  _ctor.prototype.lateUpdate = function (e) {
    if (this.rollNode.node.active) {
      var t = this.rollNode.content;
      var n = undefined;
      for (var i = 0; i < t.childrenCount; i++) {
        (o = t.getChildByName(i.toString())).y += .5;
        o.y > 0 + o.getContentSize().height && (n = o);
      }
      if (n) {
        var o;
        var r = t.getChildByName(this.bottomindex.toString());
        (o = n).y = r.y - 45;
        this.bottomindex++;
        this.bottomindex > t.childrenCount - 1 && (this.bottomindex = 0);
      }
    }
    if (this.starReset) {
      this.resetTime.node.active = true;
      this.startTime = this.startTime - e;
      this.resetTime.string = Math.ceil(this.startTime) + "s 后重置";
      if (this.startTime <= 0) {
        this.starReset = false;
        gNetWork.send($Events.GameEvent.GET_BOUNS_DATA, {});
      }
    } else {
      this.resetTime.node.active = false;
    }
  };
  _ctor.prototype.closeClick = function () {
    this.close();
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
    var i = JSON.parse(JSON.stringify(this.tempCoin));
    i = i.sort(function () {
      return Math.random() - .5;
    });
    for (var o = 0; o < i.length; ++o) {
      if (i[o] == Number(e)) {
        i.splice(o, 1);
        break;
      }
    }
    var r = 0;
    for (o = 0; o < this.eggNode.childrenCount; o++) {
      var a = this.eggNode.children[o];
      var s = a.getChildByName("egg");
      var c = a.getChildByName("win");
      if (o == this.curIndex) {
        s.active = false;
        c.active = true;
        c.getChildByName("money").getComponent(cc.Label).string = e.toString();
      } else {
        c.getChildByName("money").getComponent(cc.Label).string = i[r].toString();
        r++;
      }
    }
  };
  _ctor.prototype.closeTip = function () {
    gAudio.playSound("sound/btn_close");
    this.popTip.active = false;
    for (var e = 0; e < this.eggNode.childrenCount; e++) {
      var t = this.eggNode.children[e];
      var n = t.getChildByName("egg");
      var i = t.getChildByName("win");
      if (e != this.curIndex) {
        n.active = false;
        i.active = true;
        t.getChildByName("light").active = false;
        t.getChildByName("win").getChildByName("money").scale = .7;
      } else {
        t.getChildByName("light").scale = 1.5;
      }
    }
    this.closebtn.interactable = true;
    this.starReset = true;
    this.startTime = 5;
    this.resetTime.string = this.startTime.toString();
  };
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "count", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "resetTime", undefined);
  cc__decorate([ccp_property(cc.RichText)], _ctor.prototype, "goldDes", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "rechargeCount", undefined);
  cc__decorate([ccp_property(cc.ProgressBar)], _ctor.prototype, "rechargeBar", undefined);
  cc__decorate([ccp_property(cc.ScrollView)], _ctor.prototype, "rollNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "popTip", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "closebtn", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "eggNode", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.Egg = exp_Egg;