var o;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.BHSJ_loading = undefined;
var $LoadingBase = require("LoadingBase");
var $BHSJ_config = require("BHSJ_config");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var exp_BHSJ_loading = function (e) {
  function _ctor() {
    return null !== e && e.apply(this, arguments) || this;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.start = function () {
    this.preload("prefab/BHSJ_main");
    cc.assetManager.loadBundle("BHSJ", function (e, t) {
      if (e) {
        console.error("加载资源包失败：", e);
      } else {
        $BHSJ_config.BHSJ_config.bundle = t;
      }
    });
  };
  return cc__decorate([ccp_ccclass], _ctor);
}($LoadingBase.LoadingBase);
exports.BHSJ_loading = exp_BHSJ_loading;