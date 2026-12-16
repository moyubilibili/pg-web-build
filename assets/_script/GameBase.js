var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.GameBase = undefined;
var $Events = require("Events");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var exp_GameBase = function (e) {
  function _ctor() {
    return null !== e && e.apply(this, arguments) || this;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.reconnect = function () {};
  _ctor.prototype.show = function (e) {
    e();
  };
  _ctor.prototype.hide = function (e) {
    e();
  };
  _ctor.prototype.close = function (e) {
    var t = this;
    this.hide(function () {
      cc.isValid(t.node) && t.node.destroy();
      e && e();
    });
  };
  _ctor.prototype.startListener = function () {
    var e = this;
    gEvent.on($Events.GameEvent.ROOM_INFO, function (t) {
      e.reconnect(t);
    }, this);
  };
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.GameBase = exp_GameBase;