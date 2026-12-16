var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.DOUJI_loading = undefined;
var $LoadingBase = require("LoadingBase");
var $DOUJI_config = require("DOUJI_config");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var exp_DOUJI_loading = function (e) {
  function _ctor() {
    return null !== e && e.apply(this, arguments) || this;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.start = function () {
    this.preload("prefab/DOUJI_main");
    cc.assetManager.loadBundle("DOUJI", function (e, t) {
      if (e) {
        console.error("加载资源包失败：", e);
      } else {
        $DOUJI_config.DOUJI_config.bundle = t;
      }
    });
  };
  return cc__decorate([ccp_ccclass], _ctor);
}($LoadingBase.LoadingBase);
exports.DOUJI_loading = exp_DOUJI_loading;