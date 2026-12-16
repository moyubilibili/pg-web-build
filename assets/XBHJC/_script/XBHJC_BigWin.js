var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.XBHJC_BigWin = undefined;
var $GoldRoll = require("GoldRoll");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_XBHJC_BigWin = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.animBg = null;
    t.light = null;
    t.light2 = null;
    t.winCount = null;
    t.curStep = 0;
    t.maxStep = 0;
    t.onFade = false;
    t.endCount = 0;
    t.isPlayEndSound = false;
    t.endListener = null;
    t.playMul = [10, 20, 40];
    t.animName1 = ["dj-start", "jj-start", "cj-jj-start"];
    t.animName2 = ["dj-loop", "jj-loop", "cj-jj-loop"];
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
      this.endListener && this.endListener();
    } else {
      gAudio.pauseMusic();
      this.maxStep = r;
      this.curStep = -1;
      this.onFade = false;
      this.isPlayEndSound = false;
      this.endCount = e;
      this.node.active = true;
      this.node.opacity = 0;
      this.animBg.node.active = false;
      this.light.node.active = false;
      this.light2.node.active = false;
      this.winCount.node.scale = 0;
      this.winCount.node.stopAllActions();
      var a = [5, 5, 5];
      gAudio.playSound("sound/bgm_bigwin_main", "XBHJC");
      var s = [];
      var d = cc.fadeTo(.2, 255);
      s.push(d);
      var u = cc.callFunc(function () {
        var t = i.winCount.node.getComponent($GoldRoll.GoldRoll);
        t.play(0, e, h);
        t.endCall = function () {
          i.animEnd();
        };
      });
      s.push(u);
      var h = 0;
      for (l = 0; l <= this.maxStep; ++l) {
        var p = cc.callFunc(function () {
          i.animBg.node.active = true;
          i.light.node.active = true;
          i.goldScaleAnim(i.winCount.node);
          i.curStep++;
          i.animBg.setAnimation(0, i.animName1[i.curStep], false);
          i.animBg.setCompleteListener(function () {
            i.animBg.setCompleteListener(null);
            i.animBg.setAnimation(0, i.animName2[i.curStep], true);
          });
          i.light.setAnimation(0, "lizi-bg", true);
        });
        s.push(p);
        var g = a[l];
        h += g;
        var m = cc.delayTime(g);
        s.push(m);
      }
      this.node.stopAllActions();
      this.node.runAction(cc.sequence(s));
    }
  };
  _ctor.prototype.goldScaleAnim = function (e) {
    e.stopAllActions();
    e.scale = 0;
    var t = cc.scaleTo(.2, 1.3);
    var o = cc.scaleTo(.1, .85);
    var i = cc.scaleTo(.1, 1).easing(cc.easeBackOut());
    e.runAction(cc.sequence(t, o, i));
  };
  _ctor.prototype.fadeAnim = function () {
    var e = this;
    if (!this.onFade) {
      this.onFade = true;
      var t = cc.delayTime(2);
      var o = cc.fadeTo(.5, 0);
      var i = cc.callFunc(function () {
        gAudio.stopSound("sound/bgm_bigwin_end");
        gAudio.resumeMusic();
        e.node.active = false;
        e.endListener && e.endListener();
      });
      this.node.stopAllActions();
      this.node.runAction(cc.sequence(t, o, i));
    }
  };
  _ctor.prototype.animEnd = function () {
    var e = this;
    if (!this.isPlayEndSound) {
      this.isPlayEndSound = true;
      gAudio.playSound("sound/bgm_bigwin_end", "XBHJC");
      var t = cc.scaleTo(.5, 1.2).easing(cc.easeSineOut());
      var o = cc.scaleTo(.2, 1);
      this.winCount.node.stopAllActions();
      this.winCount.node.runAction(cc.sequence(t, o));
    }
    gAudio.stopSound("sound/bgm_bigwin_main");
    if (this.curStep < this.maxStep) {
      this.curStep = this.maxStep;
      this.animBg.setAnimation(0, this.animName1[this.curStep], false);
      this.animBg.setCompleteListener(function () {
        e.animBg.setCompleteListener(null);
        e.animBg.setAnimation(0, e.animName2[e.curStep], true);
      });
    }
    this.light2.node.active = true;
    this.light2.setAnimation(0, "ty-baoji", false);
    this.winCount.getComponent($GoldRoll.GoldRoll).pause();
    this.winCount.string = this.endCount.toFixed(2);
    this.fadeAnim();
  };
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "animBg", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "light", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "light2", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "winCount", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.XBHJC_BigWin = exp_XBHJC_BigWin;