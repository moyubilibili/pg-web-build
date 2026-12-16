var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.NickaName = undefined;
var $Events = require("Events");
var $LayerBase = require("LayerBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_NickaName = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.newNickname = null;
    t.preNickname = null;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {};
  _ctor.prototype.init = function () {
    this.newNickname.string = "";
    this.preNickname.string = gPlayer.getInfo("nickname");
  };
  _ctor.prototype.editBegan = function () {
    this.newNickname.node.parent.children[1].active = true;
  };
  _ctor.prototype.editEnd = function () {
    this.newNickname.node.parent.children[1].active = false;
  };
  _ctor.prototype.show = function () {
    var e = this.node.getChildByName("mask");
    var t = this.node.getChildByName("bg");
    t.active = true;
    e.opacity = 0;
    e.active = true;
    t.scale = .4;
    t.runAction(cc.scaleTo(.2, 1).easing(cc.easeBackOut()));
    gHelper.fadeTo(.2, 150, e);
  };
  _ctor.prototype.btnClick = function (e, t) {
    if ("sure" == t) {
      this.reqNickname();
    } else {
      "close" == t && this.close();
    }
  };
  _ctor.prototype.reqNickname = function () {
    var e = this.newNickname.string;
    if (gHelper.checkSpecialChar(e)) {
      gUI.showTip("不能包含特殊字符");
    } else {
      var t = gHelper.strlen(e);
      if (t < 1 || t > 12) {
        gUI.showTip("请输入1-6位字符");
      } else {
        var n = {
          name: e
        };
        gNetWork.send($Events.GameEvent.NICK_NAME, n, true);
        this.close();
      }
    }
  };
  cc__decorate([ccp_property(cc.EditBox)], _ctor.prototype, "newNickname", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "preNickname", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.NickaName = exp_NickaName;