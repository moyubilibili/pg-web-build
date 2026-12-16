var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.HeadSelect = undefined;
var $Events = require("Events");
var $LayerBase = require("LayerBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_HeadSelect = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.content = null;
    t.preSelct = 0;
    t.curSelect = 0;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {};
  _ctor.prototype.init = function () {
    var e = this;
    var t = Number(gPlayer.getInfo("headimgurl"));
    t || (t = 0);
    this.preSelct = t;
    this.curSelect = this.preSelct;
    for (var n = 1; n <= 97; ++n) {
      var i = this.content.children[n - 1];
      i || ((i = cc.instantiate(this.content.children[0])).parent = this.content);
      i.active = true;
      i.children[0].active = n == t;
      i.on("click", this.headClick.bind(this, n));
      gHelper.loadPic("texture/head/" + n, i);
    }
    gEvent.on($Events.GameEvent.CHANGE_HEAD, function () {
      e.close();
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
  _ctor.prototype.sureClick = function () {
    if (this.preSelct != this.curSelect) {
      gNetWork.send($Events.GameEvent.CHANGE_HEAD, {
        head: this.curSelect
      }, true);
    } else {
      this.close();
    }
  };
  _ctor.prototype.closeClick = function () {
    this.close();
  };
  _ctor.prototype.headClick = function (e) {
    if (e != this.curSelect) {
      var t = this.content.children[this.curSelect - 1];
      t && (t.children[0].active = false);
      this.content.children[e - 1].children[0].active = true;
      this.curSelect = e;
      gAudio.playSound("sound/btn_click");
    }
  };
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "content", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.HeadSelect = exp_HeadSelect;