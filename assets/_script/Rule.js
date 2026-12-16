var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Rule = undefined;
var $LayerBase = require("LayerBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var exp_Rule = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.viewData = null;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    var e = cc.winSize;
    this.node.getChildByName("bg").width = e.width;
    this.node.getChildByName("bg").height = e.height;
  };
  _ctor.prototype.init = function (e) {
    this.viewData = e;
  };
  _ctor.prototype.show = function (e) {
    this.node.active = true;
    var t = this.node.getChildByName("bg").getChildByName("list").getComponent(cc.ScrollView).content;
    for (var n = 0; n < this.viewData.pics.length; ++n) {
      var i = this.viewData.pics[n];
      var o = t.children[n];
      o || ((o = cc.instantiate(t.children[0])).parent = t);
      o.active = true;
      gHelper.loadPic(i, o, this.viewData.game);
    }
    var r = this.node.getChildByName("bg");
    cc.find("top/title", r).color = this.viewData.color;
    var a = r.getBoundingBox();
    r.y = -a.height;
    r.x = 0;
    var s = cc.moveTo(.3, cc.v2(0, 0)).easing(cc.easeSineOut());
    var c = cc.callFunc(function () {
      e && e();
    });
    r.stopAllActions();
    r.runAction(cc.sequence(s, c));
  };
  _ctor.prototype.hide = function (e) {
    var t = this.node.getChildByName("bg");
    var n = t.getBoundingBox();
    t.y = 0;
    var i = cc.moveTo(.3, cc.v2(0, -n.height)).easing(cc.easeSineOut());
    var o = cc.callFunc(function () {
      e && e();
    });
    t.stopAllActions();
    t.runAction(cc.sequence(i, o));
  };
  _ctor.prototype.closeClick = function () {
    gAudio.playSound("sound/menu_icon_press");
    this.close();
  };
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.Rule = exp_Rule;