var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SetPartner = undefined;
var $Events = require("Events");
var $LayerBase = require("LayerBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_SetPartner = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.myBili = null;
    t.valueEdit = null;
    t.tips2 = null;
    t.bili2 = null;
    t.userData = null;
    t.type = 0;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.init = function (e) {
    this.cb = e.cb;
    this.type = e.type;
    this.userData = e;
    this.valueEdit.string = "";
    this.myBili.string = gPlayer.getInfo("self_percent") + "%";
    this.tips2.active = 2 == this.type;
    2 == this.type && (this.bili2.string = e.percent + "%");
    gEvent.on($Events.GameEvent.ADD_PARTNER, function (e) {
      if (1 == e.status) {
        gUI.showTip("添加成功!");
      } else {
        gUI.showTip(e.msg);
      }
    }, this);
    gEvent.on($Events.GameEvent.UPDATE_PERCENT, function (e) {
      if (1 == e.status) {
        gUI.showTip("修改成功!");
      } else {
        gUI.showTip(e.msg);
      }
    }, this);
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
      var n = Number(this.valueEdit.string);
      if (!n || isNaN(n) || n <= 0) {
        return gUI.showTip("请输入正确的比例");
      }
      if (1 == this.type) {
        gNetWork.send($Events.GameEvent.ADD_PARTNER, {
          uid: this.userData.uid,
          percent: n
        }, true);
      } else {
        if (n < this.userData.percent) {
          return gUI.showTip("请输入正确的比例");
        }
        gNetWork.send($Events.GameEvent.UPDATE_PERCENT, {
          uid: this.userData.uid,
          percent: n
        }, true);
      }
      this.close(this.cb);
    } else {
      "close" == t && this.close();
    }
  };
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "myBili", undefined);
  cc__decorate([ccp_property(cc.EditBox)], _ctor.prototype, "valueEdit", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "tips2", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "bili2", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.SetPartner = exp_SetPartner;