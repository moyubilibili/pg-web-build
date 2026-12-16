var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Balance = undefined;
var $LayerBase = require("LayerBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_Balance = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.gold = null;
    t.viewData = null;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.init = function (e) {
    this.viewData = e;
  };
  _ctor.prototype.show = function (e) {
    this.node.active = true;
    var t = this.node.getChildByName("bg");
    t.opacity = 0;
    var n = cc.fadeTo(.2, 119);
    t.stopAllActions();
    t.runAction(n);
    var i = this.node.getChildByName("panel");
    var o = cc.find("top/gold", i);
    for (var r = 0; r < o.childrenCount; ++r) {
      o.children[r].color = this.viewData.color;
    }
    o.getChildByName("gold").getComponent(cc.Label).string = "" + this.viewData.gold;
    o.getChildByName("gold").color = this.viewData.color;
    var a = i.getBoundingBox();
    i.y = 0;
    var s = .47 * cc.Canvas.instance.node.getContentSize().height;
    s > a.height && (s = a.height);
    var c = cc.moveTo(.2, cc.v2(0, s)).easing(cc.easeSineOut());
    var l = cc.callFunc(function () {
      e && e();
    });
    i.stopAllActions();
    i.runAction(cc.sequence(c, l));
  };
  _ctor.prototype.hide = function (e) {
    var t = this;
    var n = this.node.getChildByName("panel");
    n.getBoundingBox();
    n.y = .47 * cc.Canvas.instance.node.getContentSize().height;
    var i = cc.moveTo(.2, cc.v2(0, 0)).easing(cc.easeSineOut());
    var o = cc.callFunc(function () {
      var n = t.node.getChildByName("bg");
      n.opacity = 119;
      n.stopAllActions();
      var i = cc.fadeTo(.2, 0);
      var o = cc.callFunc(function () {
        e && e();
      });
      n.runAction(cc.sequence(i, o));
    });
    n.stopAllActions();
    n.runAction(cc.sequence(i, o));
  };
  _ctor.prototype.closeClick = function () {
    gAudio.playSound("sound/slider_effect");
    this.close();
  };
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "gold", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.Balance = exp_Balance;