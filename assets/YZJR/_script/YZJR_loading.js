var o;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.YZJR_loading = undefined;
var $LoadingBase = require("LoadingBase");
var $YZJR_config = require("YZJR_config");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var exp_YZJR_loading = function (e) {
  function _ctor() {
    return null !== e && e.apply(this, arguments) || this;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.start = function () {
    this.preload("prefab/YZJR_main");
    cc.assetManager.loadBundle("YZJR", function (e, t) {
      if (e) {
        console.error("加载资源包失败：", e);
      } else {
        $YZJR_config.YZJR_config.bundle = t;
      }
    });
  };
  return cc__decorate([ccp_ccclass], _ctor);
}($LoadingBase.LoadingBase);
exports.YZJR_loading = exp_YZJR_loading;