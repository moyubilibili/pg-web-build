var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ConfirmBox = undefined;
var $LayerBase = require("LayerBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_ConfirmBox = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.title = null;
    t.content = null;
    t.sureBtn = null;
    t.cancelBtn = null;
    t.sureCall = null;
    t.cancelCall = null;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {};
  _ctor.prototype.init = function (e) {
    this.sureCall = e.sure;
    this.cancelCall = e.cancel;
    this.title.string = e.title || "提示";
    this.content.string = e.content;
    this.sureBtn.node.active = Boolean(this.sureCall);
    this.cancelBtn.node.active = Boolean(this.cancelCall);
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
    this.sureCall && this.sureCall();
  };
  _ctor.prototype.cancelClick = function () {
    this.close();
    this.cancelCall && this.cancelCall();
  };
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "title", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "content", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "sureBtn", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "cancelBtn", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.ConfirmBox = exp_ConfirmBox;