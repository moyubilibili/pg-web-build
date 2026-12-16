var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Sign = undefined;
var $Events = require("Events");
var $LayerBase = require("LayerBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_Sign = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.signList = null;
    t.signBtn = null;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    var e = this;
    gEvent.on($Events.GameEvent.SIGN_LIST, function (t) {
      e.initList(t.data);
    }, this);
    gEvent.on($Events.GameEvent.SIGN_GET, function () {
      gUI.showTip("今日签到成功！");
      gNetWork.send($Events.GameEvent.SIGN_LIST, {});
    }, this);
    for (var t = 0; t < this.signList.childrenCount; ++t) {
      this.signList.children[t].active = false;
    }
    this.signBtn.node.active = false;
  };
  _ctor.prototype.init = function () {
    gNetWork.send($Events.GameEvent.SIGN_LIST, {});
  };
  _ctor.prototype.initList = function (e) {
    var t = new Date();
    var n = t.getFullYear();
    var i = t.getMonth() + 1;
    var o = t.getDate();
    var r = e.last_sign_time.split("-");
    console.log("今天:", n, i, o, " 最后签到时间:", r);
    var a = n == Number(r[0]) && i == Number(r[1]) && o == Number(r[2]);
    for (var s = 0; s < 7; ++s) {
      var c = this.signList.children[s];
      c || ((c = cc.instantiate(this.signList.children[0])).parent = this.signList);
      c.active = true;
      gHelper.loadPic("texture/home/sign/" + (s + 1), c.getChildByName("day"));
      cc.find("reward/money", c).getComponent(cc.Label).string = e.sign_bouns[s + 1];
      if (0 == e.sign_day) {
        if (a) {
          c.getChildByName("sign").active = true;
          c.getChildByName("cur").active = 6 == s;
        } else {
          c.getChildByName("sign").active = false;
          c.getChildByName("cur").active = 0 == s;
        }
      } else {
        c.getChildByName("sign").active = s < e.sign_day;
        c.getChildByName("cur").active = a ? e.sign_day - 1 == s : e.sign_day == s;
      }
    }
    this.signBtn.node.active = true;
    this.signBtn.node.children[0].getComponent(cc.Label).string = a ? "今日已经签到" : "签到领取";
    this.signBtn.interactable = !a;
  };
  _ctor.prototype.show = function () {
    var e = this.node.getChildByName("mask");
    var t = this.node.getChildByName("box");
    t.active = true;
    e.opacity = 0;
    e.active = true;
    t.scale = .4;
    t.runAction(cc.scaleTo(.3, 1.2).easing(cc.easeBackOut()));
    gHelper.fadeTo(.2, 150, e);
  };
  _ctor.prototype.closeClick = function () {
    gAudio.playSound("sound/btn_close");
    this.close();
  };
  _ctor.prototype.getClick = function () {
    gNetWork.send($Events.GameEvent.SIGN_GET, {}, true);
  };
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "signList", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "signBtn", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.Sign = exp_Sign;