var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.MenuList = undefined;
var $Events = require("Events");
var $LayerBase = require("LayerBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_MenuList = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.list = null;
    t.id = null;
    t.nickname = null;
    t.gold = null;
    t.bank = null;
    t.muisc = null;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    var e = this;
    gEvent.on($Events.GameEvent.UPD_USER, function (t) {
      e.gold.string = t.gold;
      e.bank.string = t.bank || 0;
    }, this);
  };
  _ctor.prototype.init = function () {
    this.id.string = "ID: " + gPlayer.getInfo("uid");
    this.nickname.string = gPlayer.getInfo("nickname");
    this.gold.string = gHelper.addThousand(gPlayer.getInfo("gold").toFixed(2));
    this.bank.string = gHelper.addThousand((gPlayer.getInfo("bank") || 0).toFixed(2));
    var e = Boolean(gAudio.getSoundVolume());
    this.setSoundState(e);
  };
  _ctor.prototype.show = function (e) {
    this.list.opacity = 0;
    this.list.x = 259;
    var t = cc.moveTo(.15, 209, this.list.y);
    var n = cc.fadeTo(.15, 255);
    var i = cc.callFunc(function () {
      e && e();
    });
    this.list.runAction(cc.sequence(cc.spawn(t, n), i));
    var o = this.node.getChildByName("bg");
    o.opacity = 0;
    o.runAction(cc.fadeTo(.1, 128));
  };
  _ctor.prototype.hide = function (e) {
    this.list.opacity = 255;
    this.list.x = 209;
    var t = cc.moveTo(.15, 259, this.list.y);
    var n = cc.fadeTo(.15, 0);
    var i = cc.callFunc(function () {
      e && e();
    });
    this.list.runAction(cc.sequence(cc.spawn(t, n), i));
    var o = this.node.getChildByName("bg");
    o.opacity = 128;
    o.runAction(cc.fadeTo(.1, 0));
  };
  _ctor.prototype.btnClick = function (e, t) {
    if ("id" == t) {
      gNative.copy(gPlayer.getInfo("uid"));
    } else if ("gold" == t) {
      ;
    } else if ("bank" == t) {
      ;
    } else if ("music" == t) {
      var n = gAudio.getMusicVolume();
      var i = !Boolean(n);
      this.setSoundState(i);
    }
  };
  _ctor.prototype.setSoundState = function (e) {
    gAudio.setMusicVolume(e ? 1 : 0);
    gAudio.setSoundVolume(e ? 1 : 0);
    var t = e ? "icon-kai" : "icon-guan";
    gHelper.loadPic("texture/menulist/" + t, this.muisc.getChildByName("state"));
  };
  _ctor.prototype.closeClick = function () {
    this.close();
  };
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "list", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "id", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "nickname", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "gold", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "bank", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "muisc", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.MenuList = exp_MenuList;