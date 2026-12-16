var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.BindPhone = undefined;
var $Events = require("Events");
var $LayerBase = require("LayerBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_BindPhone = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.phone = null;
    t.code = null;
    t.getCode = null;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    var e = [this.phone, this.code];
    for (var t = 0; t < e.length; ++t) {
      ;
    }
  };
  _ctor.prototype.init = function () {
    this.phone.string = "";
    this.code.string = "";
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
      this.reqBind();
    } else if ("code" == t) {
      if (!gPlayer.canGetCode()) {
        return;
      }
      var n = this.phone.string;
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
    } else {
      "close" == t && this.close();
    }
  };
  _ctor.prototype.reqBind = function () {
    var e = this;
    var t = this.phone.string;
    if (gHelper.checkMobile(t)) {
      var n = this.code.string;
      if (n) {
        var i = {
          uid: gPlayer.getInfo("uid"),
          telephone: t,
          code: n
        };
        gNetWork.request("login/login/tourist_register", i, {
          mask: true,
          success: function () {
            gUI.showTip("绑定手机成功");
            gPlayer.setInfo("isbind", t);
            gNetWork.send($Events.GameEvent.GET_GAME_TIME, {});
            e.close();
          },
          fail: function () {
            e.code.string = "";
          }
        });
      } else {
        gUI.showTip("请输入验证码");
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
  cc__decorate([ccp_property(cc.EditBox)], _ctor.prototype, "code", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "getCode", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.BindPhone = exp_BindPhone;