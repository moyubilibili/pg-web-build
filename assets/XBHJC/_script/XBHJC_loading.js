var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.XBHJC_loading = undefined;
var $LoadingBase = require("LoadingBase");
var $XBHJC_config = require("XBHJC_config");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var exp_XBHJC_loading = function (e) {
  function _ctor() {
    return null !== e && e.apply(this, arguments) || this;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.start = function () {
    this.preload("prefab/XBHJC_main");
    cc.assetManager.loadBundle("XBHJC", function (e, t) {
      if (e) {
        console.error("加载资源包失败：", e);
      } else {
        $XBHJC_config.XBHJC_config.bundle = t;
      }
    });
  };
  return cc__decorate([ccp_ccclass], _ctor);
}($LoadingBase.LoadingBase);
exports.XBHJC_loading = exp_XBHJC_loading;