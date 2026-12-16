var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.MyDama = undefined;
var $Events = require("Events");
var $LayerBase = require("LayerBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_MyDama = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.content = null;
    t.sureBtn = null;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    var e = this;
    gEvent.on($Events.GameEvent.GET_ALL_BET, function (t) {
      e.content.string = t.data.all_bet;
    }, this);
  };
  _ctor.prototype.init = function () {
    gNetWork.send($Events.GameEvent.GET_ALL_BET, {});
  };
  _ctor.prototype.show = function () {
    var e = this.node.getChildByName("mask");
    var t = this.node.getChildByName("box");
    t.active = true;
    e.opacity = 0;
    e.active = true;
    t.scale = .4;
    t.runAction(cc.scaleTo(.3, 1).easing(cc.easeBackOut()));
    gHelper.fadeTo(.2, 150, e);
  };
  _ctor.prototype.sureClick = function () {
    this.close();
  };
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "content", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "sureBtn", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.MyDama = exp_MyDama;