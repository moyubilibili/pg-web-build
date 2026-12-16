var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Withdrawal = undefined;
var $Events = require("Events");
var $LayerBase = require("LayerBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_Withdrawal = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.goldCount = null;
    t.bankCount = null;
    t.typeList = null;
    t.edit = null;
    t.tips = null;
    t.showCB = null;
    t.money = "0";
    t.limitMin = 100;
    t.limitMax = 49999;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    var e = this;
    gEvent.on($Events.GameEvent.UPD_USER, function (t) {
      e.goldCount.string = t.gold;
      e.bankCount.string = t.bank || 0;
    }, this);
    gEvent.on($Events.GameEvent.WITHDRAWAL, function (e) {
      gUI.showConfrim({
        content: "提现申请成功，款项将自动到账对应账户信息，请耐心等候。",
        sure: function () {}
      });
      gPlayer.updateAllInfo(e.data);
    }, this);
  };
  _ctor.prototype.init = function (e) {
    this.showCB = e;
    this.goldCount.string = gPlayer.getInfo("gold");
    this.bankCount.string = gPlayer.getInfo("bank") || 0;
    var t = Number(gPlayer.getInfo("bank")) / 1e4;
    this.tips.string = "提示：当前可提现最大金额为：" + Math.floor(t) + "元";
    this.edit.placeholder = "请输入" + this.limitMin + "-" + this.limitMax + "的整数";
    this.initTypeList();
  };
  _ctor.prototype.show = function (e) {
    this.showCB && this.showCB();
    e && e();
  };
  _ctor.prototype.initTypeList = function () {
    var e = this;
    var t = function (t) {
      var i = n.typeList.children[t];
      i.getChildByName("sel").active = false;
      i.off("click");
      i.on("click", function () {
        for (var t = 0; t < e.typeList.childrenCount; t++) {
          e.typeList.children[t].getChildByName("sel").active = false;
        }
        i.getChildByName("sel").active = true;
        e.edit.string = i.getChildByName("bg").getChildByName("des").getComponent(cc.Label).string;
        gAudio.playSound("sound/btn_click");
      });
    };
    var n = this;
    for (var i = 0; i < this.typeList.childrenCount; ++i) {
      t(i);
    }
  };
  _ctor.prototype.back = function () {
    this.close();
  };
  _ctor.prototype.confirm = function () {
    if ("" != this.edit.string) {
      if (Number(this.edit.string) < this.limitMin) {
        gUI.showTip("提现金额不得小于" + this.limitMin + "元");
      } else if (Number(this.edit.string) > this.limitMax) {
        gUI.showTip("提现金额不得大于" + this.limitMax + "元");
      } else {
        var e = Number(gPlayer.getInfo("bank")) / 1e4;
        if (Number(this.edit.string) > e) {
          gUI.showTip("当前可提现金额不足" + Number(this.edit.string) + "元");
        } else {
          this.money = this.edit.string;
          gUI.showLayer(gConfig.layer.withdrawalComfirm, {
            money: this.money
          });
          gAudio.playSound("sound/btn_click");
        }
      }
    } else {
      gUI.showTip("请输入提现金额");
    }
  };
  _ctor.prototype.showInfo = function () {
    gUI.showLayer(gConfig.layer.withdrawalInfo);
    gAudio.playSound("sound/btn_click");
  };
  _ctor.prototype.showRecord = function () {
    gUI.showLayer(gConfig.layer.record);
    gAudio.playSound("sound/btn_click");
  };
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "goldCount", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "bankCount", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "typeList", undefined);
  cc__decorate([ccp_property(cc.EditBox)], _ctor.prototype, "edit", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "tips", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.Withdrawal = exp_Withdrawal;