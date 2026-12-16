var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.WithdrawalInfo = undefined;
var $LayerBase = require("LayerBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_WithdrawalInfo = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.bankName = null;
    t.zhihangName = null;
    t.accountName = null;
    t.account = null;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {};
  _ctor.prototype.init = function () {
    var e = gPlayer.getInfo("bankcard");
    this.bankName.string = e.bankname;
    this.zhihangName.string = e.subbranch;
    this.accountName.string = e.accountname;
    this.account.string = e.cardnumber;
  };
  _ctor.prototype.show = function (e) {
    e && e();
  };
  _ctor.prototype.back = function () {
    this.close();
  };
  _ctor.prototype.confirm = function () {
    this.back();
  };
  _ctor.prototype.change = function () {
    this.back();
    gUI.showLayer(gConfig.layer.addBankcard, {
      type: 2
    });
  };
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "bankName", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "zhihangName", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "accountName", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "account", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.WithdrawalInfo = exp_WithdrawalInfo;