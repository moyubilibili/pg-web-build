var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ChangePhone = undefined;
var $Events = require("Events");
var $LayerBase = require("LayerBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_ChangePhone = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.prePhone = null;
    t.newPhone = null;
    t.preCode = null;
    t.newCode = null;
    t.preGetCode = null;
    t.newGetCode = null;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    var e = [this.prePhone, this.newPhone, this.preCode, this.newCode];
    for (var t = 0; t < e.length; ++t) {
      ;
    }
  };
  _ctor.prototype.init = function () {
    this.prePhone.string = gHelper.maskPhone(gPlayer.getInfo("isbind"));
    this.newPhone.string = "";
    this.newCode.string = "";
    this.preCode.string = "";
  };
  _ctor.prototype.editBegan = function (e) {
    e.node.parent.children[1].active = true;
  };
  _ctor.prototype.editEnd = function (e) {
    e.node.parent.children[1].active = false;
  };
  _ctor.prototype.show = function () {
    var e = this.node.getChildByName("mask");
    var t = this.node.getChildByName("bg");
    t.active = true;
    e.opacity = 0;
    e.active = true;
    t.scale = .4;
    t.runAction(cc.scaleTo(.2, 1).easing(cc.easeBackOut()));
    gHelper.fadeTo(.2, 150, e);
  };
  _ctor.prototype.btnClick = function (e, t) {
    if ("sure" == t) {
      this.reqChange();
    } else if ("code_pre" == t) {
      if (!gPlayer.canGetCode()) {
        return;
      }
      var n = gPlayer.getInfo("isbind");
      if (!gHelper.checkMobile(n)) {
        return void gUI.showTip("请输入正确的原手机号码");
      }
      gNetWork.request("login/login/get_code", {
        telephone: n
      }, {
        mask: true,
        success: function () {
          gUI.showTip("验证码成功发送至手机");
          gEvent.emit($Events.GameEvent.PHONE_CODE);
        }
      });
      gAudio.playSound("sound/btn_click");
    } else if ("code_new" == t) {
      if (!gPlayer.canGetCode()) {
        return;
      }
      n = this.newPhone.string;
      if (!gHelper.checkMobile(n)) {
        return void gUI.showTip("请输入正确的新手机号码");
      }
      gNetWork.request("login/login/get_code", {
        telephone: n
      }, {
        mask: true,
        success: function () {
          gUI.showTip("验证码成功发送至手机");
          gEvent.emit($Events.GameEvent.PHONE_CODE);
        }
      });
      gAudio.playSound("sound/btn_click");
    } else {
      "close" == t && this.close();
    }
  };
  _ctor.prototype.reqChange = function () {
    var e = this;
    var t = gPlayer.getInfo("isbind");
    if (gHelper.checkMobile(t)) {
      var n = this.newPhone.string;
      if (gHelper.checkMobile(n)) {
        var i = this.preCode.string;
        if (i) {
          var o = this.newCode.string;
          if (o) {
            var r = {
              old_telephone: t,
              new_telephone: n,
              old_code: i,
              new_code: o
            };
            gNetWork.request("login/api/uptel", r, {
              mask: true,
              success: function () {
                gUI.showTip("修改成功");
                gPlayer.setInfo("isbind", n);
                e.close();
              },
              fail: function () {
                e.preCode.string = "";
                e.newCode.string = "";
              }
            });
          } else {
            gUI.showTip("请输入新手机验证码");
          }
        } else {
          gUI.showTip("请输入原手机验证码");
        }
      } else {
        gUI.showTip("请输入正确的新手机号码");
      }
    } else {
      gUI.showTip("请输入正确的原手机号码");
    }
  };
  _ctor.prototype.update = function () {
    var e = gPlayer.codeTime();
    var t = e.toString();
    e <= 0 && (t = "验证码");
    this.preGetCode.node.children[0].getComponent(cc.Label).string = t;
    this.newGetCode.node.children[0].getComponent(cc.Label).string = t;
  };
  cc__decorate([ccp_property(cc.EditBox)], _ctor.prototype, "prePhone", undefined);
  cc__decorate([ccp_property(cc.EditBox)], _ctor.prototype, "newPhone", undefined);
  cc__decorate([ccp_property(cc.EditBox)], _ctor.prototype, "preCode", undefined);
  cc__decorate([ccp_property(cc.EditBox)], _ctor.prototype, "newCode", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "preGetCode", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "newGetCode", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.ChangePhone = exp_ChangePhone;