var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.JLDB_loading = undefined;
var $LoadingBase = require("LoadingBase");
var $JLDB_config = require("JLDB_config");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var exp_JLDB_loading = function (e) {
  function _ctor() {
    return null !== e && e.apply(this, arguments) || this;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.start = function () {
    this.preload("prefab/JLDB_main");
    cc.assetManager.loadBundle("JLDB", function (e, t) {
      if (e) {
        console.error("加载资源包失败：", e);
      } else {
        $JLDB_config.JLDB_config.bundle = t;
      }
    });
  };
  return cc__decorate([ccp_ccclass], _ctor);
}($LoadingBase.LoadingBase);
exports.JLDB_loading = exp_JLDB_loading;