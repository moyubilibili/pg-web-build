var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ControlBox = undefined;
var $Events = require("Events");
var $LayerBase = require("LayerBase");
var c = {
  control: -1,
  normal: 0
};
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_ControlBox = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.head = null;
    t.id = null;
    t.nickname = null;
    t.gold = null;
    t.bank = null;
    t.control = null;
    t.controlBtn = null;
    t.normalBtn = null;
    t.valueEdit = null;
    t.ctrlType = c.control;
    t.userData = null;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.init = function (e) {
    this.userData = e;
    gHelper.loadPic("texture/head/" + e.head, this.head);
    this.id.string = "ID:" + e.uid;
    this.nickname.string = e.nickname;
    this.gold.string = e.gold;
    this.bank.string = e.bank;
    this.control.string = e.control;
    this.valueEdit.string = "";
    this.setSelectType(c.control);
  };
  _ctor.prototype.show = function () {
    var e = this.node.getChildByName("mask");
    var t = this.node.getChildByName("box");
    t.active = true;
    e.opacity = 0;
    e.active = true;
    t.scale = .4;
    t.runAction(cc.scaleTo(.3, 1).easing(cc.easeBackOut()));
    gHelper.fadeTo(.2, 150, e);
  };
  _ctor.prototype.btnClick = function (e, t) {
    if ("sure" == t) {
      if (this.ctrlType == c.control) {
        var n = Number(this.valueEdit.string);
        if (!n || isNaN(n) || n <= 0) {
          return gUI.showTip("请输入正确的值");
        }
        gNetWork.send($Events.GameEvent.CONTROL, {
          uid: this.userData.uid,
          level: this.ctrlType,
          flagget: n
        }, true);
      } else {
        gNetWork.send($Events.GameEvent.CONTROL, {
          uid: this.userData.uid,
          level: this.ctrlType,
          flagget: 0
        }, true);
      }
      gNetWork.send($Events.GameEvent.CONTROL_LIST_ONE, {
        uid: this.userData.uid
      }, true);
      this.close();
    } else if ("close" == t) {
      this.close();
    } else if ("kong" == t) {
      this.setSelectType(c.control);
      gAudio.playSound("sound/btn_click");
    } else if ("zhengchang" == t) {
      this.setSelectType(c.normal);
      gAudio.playSound("sound/btn_click");
    }
  };
  _ctor.prototype.setSelectType = function (e) {
    this.ctrlType = e;
    this.controlBtn.children[0].active = e == c.control;
    this.normalBtn.children[0].active = e == c.normal;
    this.valueEdit.node.parent.children[1].active = e == c.control;
    this.valueEdit.node.getChildByName("mask").active = e == c.normal;
    this.valueEdit.string = "0";
  };
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "head", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "id", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "nickname", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "gold", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "bank", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "control", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "controlBtn", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "normalBtn", undefined);
  cc__decorate([ccp_property(cc.EditBox)], _ctor.prototype, "valueEdit", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.ControlBox = exp_ControlBox;