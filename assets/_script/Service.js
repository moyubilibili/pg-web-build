var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.webView = undefined;
var $LayerBase = require("LayerBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_webView = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.webView = null;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.init = function () {
    var e = gPlayer.getInfo("uid") + "";
    var t = "https://www.zofdkf.fun/index/index/home?visiter_id=" + e + "&visiter_name=" + e + "&avatar=&business_id=1&groupid=2&special=11";
    this.webView.url = t;
  };
  _ctor.prototype.closeWebView = function () {
    this.close();
  };
  cc__decorate([ccp_property(cc.WebView)], _ctor.prototype, "webView", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.webView = exp_webView;