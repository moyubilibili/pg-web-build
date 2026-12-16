var n;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SJDDJ_recordItem = undefined;
var $SJDDJ_config = require("SJDDJ_config");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_SJDDJ_recordItem = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.bg = null;
    t.color = null;
    t.hu = null;
    t.cardFrame = null;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {};
  _ctor.prototype.setType = function (e) {
    if (e != $SJDDJ_config.SJDDJ_config.item_type.free) {
      this.bg.active = true;
      this.hu.active = false;
      var t = $SJDDJ_config.SJDDJ_config.item_frame[e];
      this.color.getComponent(cc.Sprite).spriteFrame = this.cardFrame.getSpriteFrame(t);
    } else {
      this.bg.active = false;
      this.hu.active = true;
    }
  };
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "bg", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "color", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "hu", undefined);
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "cardFrame", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.SJDDJ_recordItem = exp_SJDDJ_recordItem;