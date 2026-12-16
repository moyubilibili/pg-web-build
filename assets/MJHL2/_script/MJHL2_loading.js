var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.MJHL2_loading = undefined;
var $LoadingBase = require("LoadingBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var exp_MJHL2_loading = function (e) {
  function _ctor() {
    return null !== e && e.apply(this, arguments) || this;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.enterCall = function () {
    gPlayer.setInfo("freeData", {});
  };
  _ctor.prototype.start = function () {
    this.preload("prefab/MJHL2_main");
  };
  return cc__decorate([ccp_ccclass], _ctor);
}($LoadingBase.LoadingBase);
exports.MJHL2_loading = exp_MJHL2_loading;