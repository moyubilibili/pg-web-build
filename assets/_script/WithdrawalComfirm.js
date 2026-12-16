var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.WithdrawalComfirm = undefined;
var $Events = require("Events");
var $LayerBase = require("LayerBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_WithdrawalComfirm = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.num = null;
    t.bankName = null;
    t.zhihangName = null;
    t.accountName = null;
    t.account = null;
    t.money = "0";
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {};
  _ctor.prototype.init = function (e) {
    var t = gPlayer.getInfo("bankcard");
    this.money = e.money;
    this.num.string = this.money;
    this.bankName.string = t.bankname;
    this.zhihangName.string = t.subbranch;
    this.accountName.string = t.accountname;
    this.account.string = t.cardnumber;
  };
  _ctor.prototype.show = function (e) {
    e && e();
  };
  _ctor.prototype.back = function () {
    this.close();
  };
  _ctor.prototype.confirm = function () {
    gNetWork.send($Events.GameEvent.WITHDRAWAL, {
      money: this.money
    }, true);
    this.back();
  };
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "num", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "bankName", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "zhihangName", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "accountName", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "account", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.WithdrawalComfirm = exp_WithdrawalComfirm;