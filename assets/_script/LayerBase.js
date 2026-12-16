var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.LayerBase = undefined;
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var exp_LayerBase = function (e) {
  function _ctor() {
    return null !== e && e.apply(this, arguments) || this;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.show = function (e) {
    e && e();
  };
  _ctor.prototype.hide = function (e) {
    e && e();
  };
  _ctor.prototype.close = function (e) {
    var t = this;
    this.hide(function () {
      cc.isValid(t.node) && t.node.destroy();
      e && e();
    });
    gAudio.playSound("sound/btn_close");
  };
  _ctor.prototype.hallClose = function (e) {
    var t = this;
    this.hide(function () {
      cc.isValid(t.node) && t.node.destroy();
      e && e();
    });
  };
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.LayerBase = exp_LayerBase;