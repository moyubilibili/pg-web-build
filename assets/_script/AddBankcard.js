var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.AddBankcard = undefined;
var $Events = require("Events");
var $LayerBase = require("LayerBase");
var $SelectList = require("SelectList");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_AddBankcard = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.editZhihang = null;
    t.editNumber = null;
    t.editName = null;
    t.bankName = null;
    t.bankListNode = null;
    t.btnName = null;
    t.arrow1 = null;
    t.arrow2 = null;
    t.showCB = null;
    t.bankList = [];
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    var e = this;
    gEvent.on($Events.GameEvent.BANK_LIST, function (t) {
      if (1 == t.status) {
        e.bankList = t.data;
      } else {
        gUI.showTip("获取银行列表失败");
      }
    }, this);
    gEvent.on($Events.GameEvent.BIND_CARD, function (t) {
      gUI.showTip("绑定成功");
      gPlayer.setInfo("bankcard", t.data);
      e.back();
    }, this);
  };
  _ctor.prototype.init = function (e) {
    this.btnName.string = 1 == e.type ? "添加" : "修改";
    gNetWork.send($Events.GameEvent.BANK_LIST, {}, true);
    this.arrow1.active = true;
    this.arrow2.active = false;
  };
  _ctor.prototype.show = function (e) {
    this.showCB && this.showCB();
    e && e();
  };
  _ctor.prototype.back = function () {
    this.close();
  };
  _ctor.prototype.hideSelect = function () {
    this.bankListNode.active && (this.bankListNode.active = false);
  };
  _ctor.prototype.confirm = function () {
    if ("" != this.bankName.string) {
      if ("" != this.editZhihang.string) {
        if ("" != this.editNumber.string) {
          if (this.isNumber(this.editNumber.string)) {
            if ("" != this.editName.string) {
              if (this.isNumber(this.editName.string)) {
                gUI.showTip("账户名不能为数字");
              } else {
                var e = {
                  bankname: this.bankName.string,
                  subbranch: this.editZhihang.string,
                  accountname: this.editName.string,
                  cardnumber: this.editNumber.string
                };
                gNetWork.send($Events.GameEvent.BIND_CARD, e, true);
              }
            } else {
              gUI.showTip("请输入账户名称");
            }
          } else {
            gUI.showTip("银行卡号必须为数字");
          }
        } else {
          gUI.showTip("请输入银行卡号");
        }
      } else {
        gUI.showTip("请输入支行名称");
      }
    } else {
      gUI.showTip("请选择开户行");
    }
  };
  _ctor.prototype.showBankList = function () {
    var e = this;
    this.arrow1.active = false;
    this.arrow2.active = true;
    this.bankListNode.active = true;
    this.bankListNode.getComponent($SelectList.default).init({
      data: this.bankList,
      cb: function (t) {
        e.bankName.string = e.bankList[t];
        e.arrow1.active = true;
        e.arrow2.active = false;
      }
    });
  };
  _ctor.prototype.isNumber = function (e) {
    return /^[0-9]+$/.test(e);
  };
  cc__decorate([ccp_property(cc.EditBox)], _ctor.prototype, "editZhihang", undefined);
  cc__decorate([ccp_property(cc.EditBox)], _ctor.prototype, "editNumber", undefined);
  cc__decorate([ccp_property(cc.EditBox)], _ctor.prototype, "editName", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "bankName", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "bankListNode", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "btnName", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "arrow1", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "arrow2", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.AddBankcard = exp_AddBankcard;