var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.GameWeb = undefined;
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_GameWeb = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.gameView = null;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {};
  _ctor.prototype.open = function (e) {
    this.gameView.url = e;
    this.gameView.node.active = true;
    this.gameView.setJavascriptInterfaceScheme("closegameevt");
    this.gameView.setOnJSCallback(this.closeWebEvent.bind(this));
  };
  _ctor.prototype.closeWebEvent = function () {
    gUI.closeWeb();
  };
  cc__decorate([ccp_property(cc.WebView)], _ctor.prototype, "gameView", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.GameWeb = exp_GameWeb;