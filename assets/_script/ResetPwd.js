var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ResetPwd = undefined;
var $Events = require("Events");
var $LayerBase = require("LayerBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_ResetPwd = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.phone = null;
    t.newPass = null;
    t.code = null;
    t.getCode = null;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {};
  _ctor.prototype.init = function (e) {
    this.phone.string = "";
    this.code.string = "";
    this.newPass.string = "";
    if (e) {
      this.phone.node.getChildByName("mask").active = true;
      this.phone.string = gHelper.maskPhone(e);
    } else {
      this.phone.node.getChildByName("mask").active = false;
      this.phone.string = "";
    }
    var t = [this.phone, this.newPass, this.code];
    for (var n = 0; n < t.length; ++n) {
      ;
    }
    this.newPass.inputFlag = cc.EditBox.InputFlag.DEFAULT;
    this.passEyeTouch();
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
      this.reqReset();
    } else if ("code" == t) {
      if (!gPlayer.canGetCode()) {
        return;
      }
      var n = this.phone.string;
      var i = gPlayer.getInfo("isbind");
      i && (n = i);
      if (!gHelper.checkMobile(n)) {
        return void gUI.showTip("请输入正确的手机号码");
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
    } else if ("close" == t) {
      this.close();
    } else {
      "pass_eye" == t && this.passEyeTouch();
    }
  };
  _ctor.prototype.passEyeTouch = function () {
    var e = cc.EditBox.InputFlag;
    var t = this.newPass.inputFlag == e.PASSWORD ? e.DEFAULT : e.PASSWORD;
    this.newPass.inputFlag = t;
    var n = this.newPass.node.parent.getChildByName("eye");
    n.children[0].active = t == e.DEFAULT;
    n.children[1].active = t == e.PASSWORD;
  };
  _ctor.prototype.reqReset = function () {
    var e = this;
    var t = gPlayer.getInfo("isbind");
    t || (t = this.phone.string);
    var n = t;
    if (gHelper.checkMobile(n)) {
      var i = this.newPass.string;
      if (!i || i.length < 6) {
        gUI.showTip("请输入6-20位密码");
      } else {
        var o = this.code.string;
        if (o) {
          var r = {
            telephone: n,
            code: o,
            password: i
          };
          gNetWork.request("login/login/forgetuserpass", r, {
            mask: true,
            success: function () {
              gUI.showTip("密码修改成功");
              gPlayer.setInfo("ispass", 1);
              e.close();
            }
          });
        } else {
          gUI.showTip("请输入验证码");
        }
      }
    } else {
      gUI.showTip("请输入正确的手机号码");
    }
  };
  _ctor.prototype.update = function () {
    var e = gPlayer.codeTime();
    var t = e.toString();
    e <= 0 && (t = "验证码");
    this.getCode.node.children[0].getComponent(cc.Label).string = t;
  };
  cc__decorate([ccp_property(cc.EditBox)], _ctor.prototype, "phone", undefined);
  cc__decorate([ccp_property(cc.EditBox)], _ctor.prototype, "newPass", undefined);
  cc__decorate([ccp_property(cc.EditBox)], _ctor.prototype, "code", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "getCode", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.ResetPwd = exp_ResetPwd;