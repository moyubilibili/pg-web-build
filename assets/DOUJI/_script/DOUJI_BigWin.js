var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.DOUJI_BigWin = undefined;
var $GoldRoll = require("GoldRoll");
var $DOUJI_config = require("DOUJI_config");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_DOUJI_BigWin = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.winCount = null;
    t.animBg = null;
    t.curStep = 0;
    t.maxStep = 0;
    t.onFade = false;
    t.endCount = 0;
    t.isPlayEndSound = false;
    t.endListener = null;
    t.playMul = [20, 35, 50];
    t.animName = ["dajiang", "jujiang", "chaojijujiang"];
    t.onClick = true;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {};
  _ctor.prototype.play = function (e, t, o) {
    var i = this;
    o || (o = this.playMul);
    e = Number(e);
    t = Number(t);
    var n = Math.floor(e / t);
    var r = -1;
    for (var l = o.length - 1; l >= 0; --l) {
      if (n >= o[l]) {
        r = l;
        break;
      }
    }
    if (r < 0) {
      this.endListener && this.endListener(false);
    } else {
      this.maxStep = r;
      this.curStep = -1;
      this.onFade = false;
      this.isPlayEndSound = false;
      this.endCount = e;
      this.node.active = true;
      this.node.opacity = 0;
      this.animBg.node.active = false;
      this.winCount.node.stopAllActions();
      this.winCount.node.scale = 0;
      var s = [5, 5, 5];
      gAudio.pauseMusic();
      gAudio.playSound("sound/bgm_bigwin_main", $DOUJI_config.DOUJI_config.bundleName);
      var d = [];
      var u = cc.fadeTo(.2, 255);
      d.push(u);
      this.scheduleOnce(function () {
        i.onClick = false;
      }, 1.1);
      var p = cc.callFunc(function () {
        var t = i.winCount.node.getComponent($GoldRoll.GoldRoll);
        t.play(0, e, h);
        t.endCall = function () {
          i.animEnd(null, "");
        };
      });
      d.push(p);
      var h = 0;
      var g = function (e) {
        var t = cc.callFunc(function () {
          i.animBg.node.active = true;
          0 == e && i.goldScaleAnim(i.winCount.node);
          i.curStep++;
          i.animBg.setAnimation(0, i.animName[i.curStep], false);
        });
        d.push(t);
        var o = s[e];
        h += o;
        var n = cc.delayTime(o);
        d.push(n);
      };
      for (l = 0; l <= this.maxStep; ++l) {
        g(l);
      }
      this.node.stopAllActions();
      this.node.runAction(cc.sequence(d));
    }
  };
  _ctor.prototype.goldScaleAnim = function (e) {
    e.stopAllActions();
    e.scale = 0;
    var t = cc.scaleTo(.3, 1);
    e.runAction(t);
  };
  _ctor.prototype.fadeAnim = function () {
    var e = this;
    if (!this.onFade) {
      this.onFade = true;
      var t = cc.delayTime(5);
      var o = cc.fadeTo(.5, 250);
      var i = cc.callFunc(function () {
        e.node.active = false;
        e.endListener && e.endListener(true);
      });
      this.node.stopAllActions();
      this.node.runAction(cc.sequence(t, o, i));
    }
  };
  _ctor.prototype.animEnd = function () {
    if (!this.onClick) {
      this.onClick = true;
      if (!this.isPlayEndSound) {
        this.isPlayEndSound = true;
        gAudio.playSound("sound/bgm_bigwin_end", $DOUJI_config.DOUJI_config.bundleName);
        var e = cc.scaleTo(.2, 1.1).easing(cc.easeSineOut());
        var t = cc.scaleTo(.1, 1);
        this.winCount.node.stopAllActions();
        this.winCount.node.runAction(cc.sequence(e, t));
      }
      gAudio.stopSound("sound/bgm_bigwin_main");
      if (this.curStep < this.maxStep) {
        this.curStep = this.maxStep;
        this.animBg.setAnimation(0, this.animName[this.curStep], false);
      }
      this.winCount.getComponent($GoldRoll.GoldRoll).pause();
      this.winCount.string = gHelper.addThousand(this.endCount.toFixed(2));
      this.fadeAnim();
    }
  };
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "winCount", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "animBg", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.DOUJI_BigWin = exp_DOUJI_BigWin;