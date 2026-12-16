var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.WLDD_loading = undefined;
var $LoadingBase = require("LoadingBase");
var $WLDD_config = require("WLDD_config");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var exp_WLDD_loading = function (e) {
  function _ctor() {
    return null !== e && e.apply(this, arguments) || this;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.enterCall = function () {
    gPlayer.setInfo("freeData", {});
  };
  _ctor.prototype.start = function () {
    this.preload("prefab/WLDD_main");
    cc.assetManager.loadBundle("WLDD", function (e, t) {
      if (e) {
        console.error("加载资源包失败：", e);
      } else {
        $WLDD_config.WLDD_config.bundle = t;
      }
    });
  };
  return cc__decorate([ccp_ccclass], _ctor);
}($LoadingBase.LoadingBase);
exports.WLDD_loading = exp_WLDD_loading;