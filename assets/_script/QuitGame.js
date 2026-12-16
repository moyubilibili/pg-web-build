var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.QuitGame = undefined;
var $LayerBase = require("LayerBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_QuitGame = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.cancel = null;
    t.sure = null;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {};
  _ctor.prototype.init = function (e) {
    var t = e.color || e;
    this.cb = e.cb;
    var n = [this.cancel, this.sure];
    for (var i = 0; i < n.length; ++i) {
      n[i].node.color = t;
      n[i].normalColor = t;
      n[i].pressedColor = cc.color(t.r, t.g, t.b, .65 * t.a);
      n[i].hoverColor = t;
      n[i].disabledColor = t;
    }
  };
  _ctor.prototype.cancleClick = function () {
    this.close();
  };
  _ctor.prototype.sureClick = function () {
    this.close(this.cb);
    gNetWork.quitGame();
  };
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "cancel", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "sure", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.QuitGame = exp_QuitGame;