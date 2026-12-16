var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SysNotice = undefined;
var $PlayerInfoMgr = require("PlayerInfoMgr");
var $LayerBase = require("LayerBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_SysNotice = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.switchBtn = null;
    t.sureBtn = null;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {};
  _ctor.prototype.init = function () {
    var e = Boolean(gAudio.getSoundVolume());
    this.setSoundState(e);
  };
  _ctor.prototype.setSoundState = function (e) {
    gAudio.setMusicVolume(e ? 1 : 0);
    gAudio.setSoundVolume(e ? 1 : 0);
    var t = this.switchBtn.getChildByName("on");
    var n = this.switchBtn.getChildByName("off");
    t.active = e;
    n.active = !e;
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
  _ctor.prototype.musicClick = function () {
    var e = gAudio.getMusicVolume();
    var t = !Boolean(e);
    this.setSoundState(t);
  };
  _ctor.prototype.sureClick = function () {
    this.close();
  };
  _ctor.prototype.quitGame = function () {
    gUI.showConfrim({
      content: "确认退出游戏?",
      sure: function () {
        if (gPlayer.getPos() != $PlayerInfoMgr.PlayerPos.login) {
          gNetWork.rejectReconnect();
          gNetWork.close();
          gUI.clearLayer();
          gUI.showLayer(gConfig.layer.login, false);
        }
      },
      cancel: function () {}
    });
    gAudio.playSound("sound/btn_click");
  };
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "switchBtn", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "sureBtn", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.SysNotice = exp_SysNotice;