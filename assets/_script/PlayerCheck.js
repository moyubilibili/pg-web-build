var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.PlayerCheck = undefined;
var $LayerBase = require("LayerBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_PlayerCheck = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.head = null;
    t.id = null;
    t.nickname = null;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.init = function (e) {
    gHelper.loadPic("texture/head/" + e.headimgurl, this.head);
    this.id.string = "ID:" + e.uid;
    this.nickname.string = e.nickname;
  };
  _ctor.prototype.closeClick = function () {
    this.close();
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
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "head", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "id", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "nickname", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.PlayerCheck = exp_PlayerCheck;