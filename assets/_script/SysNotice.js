var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SysNotice = undefined;
var $LayerBase = require("LayerBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_SysNotice = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.content = null;
    t.sureBtn = null;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {};
  _ctor.prototype.init = function (e) {
    this.content.string = e;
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
    2 != Number(gPlayer.getInfo("is_binding")) && gUI.showLayer(gConfig.layer.bind_gift);
  };
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "content", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "sureBtn", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.SysNotice = exp_SysNotice;