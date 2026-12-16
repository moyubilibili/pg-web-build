var o;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SBJN_loading = undefined;
var $LoadingBase = require("LoadingBase");
var $SBJN_config = require("SBJN_config");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var exp_SBJN_loading = function (e) {
  function _ctor() {
    return null !== e && e.apply(this, arguments) || this;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.start = function () {
    this.preload("prefab/SBJN_main");
    cc.assetManager.loadBundle("SBJN", function (e, t) {
      if (e) {
        console.error("加载资源包失败：", e);
      } else {
        $SBJN_config.SBJN_config.bundle = t;
      }
    });
  };
  return cc__decorate([ccp_ccclass], _ctor);
}($LoadingBase.LoadingBase);
exports.SBJN_loading = exp_SBJN_loading;