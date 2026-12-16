var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Logo = undefined;
var $LayerBase = require("LayerBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_Logo = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.anim = null;
    t.playCount = 2;
    t.curCount = 0;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {};
  _ctor.prototype.init = function (e) {
    var t = this;
    this.playCount = gHelper.random(2, 3);
    this.anim.setAnimation(0, "bg", true);
    this.anim.setCompleteListener(function () {
      t.curCount++;
      if (t.curCount >= t.playCount) {
        e && e();
        t.anim.setCompleteListener(null);
        t.stopAtFrame(1);
        t.close();
      }
    });
    setTimeout(function () {
      gHelper.fadeTo(.5, 255, t.node.getChildByName("txt"));
    }, 700);
  };
  _ctor.prototype.show = function () {};
  _ctor.prototype.hide = function (e) {
    gHelper.fadeTo(.4, 0, this.node, e);
  };
  _ctor.prototype.stopAtFrame = function (e) {
    var t;
    var n = this.anim.getCurrent(0);
    (t = -1 === e ? n.animation.duration : e > 1 ? (e - 1) / 30 : 0) < 0 && (t = 0);
    t >= n.animation.duration && (t = n.animation.duration - .01);
    n.timeScale = 0;
    n.trackTime = t;
  };
  _ctor.prototype.start = function () {};
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "anim", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.Logo = exp_Logo;