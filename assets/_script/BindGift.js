var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.BindGift = undefined;
var $Events = require("Events");
var $LayerBase = require("LayerBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_BindGift = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.count = null;
    t.bindBtn = null;
    t.getBtn = null;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    var e = this;
    gEvent.on($Events.GameEvent.GET_BINDING_BOUNS, function () {
      e.close();
    }, this);
  };
  _ctor.prototype.init = function () {
    var e = Number(gPlayer.getInfo("is_binding"));
    this.bindBtn.node.active = 0 == e;
    this.getBtn.node.active = 1 == e;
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
  _ctor.prototype.closeClick = function () {
    gAudio.playSound("sound/btn_close");
    this.close();
  };
  _ctor.prototype.bindClick = function () {
    gAudio.playSound("sound/btn_click");
    this.close();
    gUI.showLayer(gConfig.layer.bind_phone);
  };
  _ctor.prototype.getClick = function () {
    gNetWork.send($Events.GameEvent.GET_BINDING_BOUNS, {}, true);
  };
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "count", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "bindBtn", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "getBtn", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.BindGift = exp_BindGift;