var o;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.HHSC_BigWin = undefined;
var $GoldRoll = require("GoldRoll");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_HHSC_BigWin = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.animBg = null;
    t.light = null;
    t.winCount = null;
    t.curStep = 0;
    t.maxStep = 0;
    t.onFade = false;
    t.endCount = 0;
    t.isPlayEndSound = false;
    t.endListener = null;
    t.playMul = [10, 20, 40];
    t.animName1 = ["win_big_in", "win_huge_in", "win_super_in"];
    t.animName2 = ["win_big_idle", "win_huge_idle", "win_super_idle"];
    t.animName3 = ["win_big_end", "win_huge_end", "win_super_end"];
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {};
  _ctor.prototype.play = function (e, t, i) {
    var o = this;
    i || (i = this.playMul);
    e = Number(e);
    t = Number(t);
    var n = Math.floor(e / t);
    var r = -1;
    for (var l = i.length - 1; l >= 0; --l) {
      if (n >= i[l]) {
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
      this.winCount.node.scale = 0;
      this.winCount.node.stopAllActions();
      var a = [7, 7, 7];
      gAudio.playSound("sound/bigwin_bgm", "HHSC");
      var s = [];
      var u = cc.fadeTo(.2, 255);
      s.push(u);
      var d = cc.callFunc(function () {
        var t = o.winCount.node.getComponent($GoldRoll.GoldRoll);
        t.play(0, e, p);
        t.endCall = function () {
          o.animEnd();
        };
      });
      s.push(d);
      var p = 0;
      var h = function (e) {
        var t = cc.callFunc(function () {
          o.animBg.node.active = true;
          o.light.node.active = true;
          o.goldScaleAnim(o.winCount.node);
          o.curStep++;
          o.animBg.setAnimation(0, o.animName1[o.curStep], false);
          o.animBg.setCompleteListener(function () {
            o.animBg.setCompleteListener(null);
            o.animBg.setAnimation(0, o.animName2[o.curStep], true);
          });
          if (0 == e) {
            o.light.setAnimation(0, "animation", false);
          } else {
            o.light.setAnimation(0, "animation2", false);
          }
        });
        s.push(t);
        var i = a[e];
        p += i;
        var n = cc.delayTime(i);
        s.push(n);
      };
      for (l = 0; l <= this.maxStep; ++l) {
        h(l);
      }
      this.node.stopAllActions();
      this.node.runAction(cc.sequence(s));
    }
  };
  _ctor.prototype.goldScaleAnim = function (e) {
    e.stopAllActions();
    e.scale = 0;
    var t = cc.scaleTo(.2, 1.3);
    var i = cc.scaleTo(.1, .85);
    var o = cc.scaleTo(.1, 1).easing(cc.easeBackOut());
    e.runAction(cc.sequence(t, i, o));
  };
  _ctor.prototype.fadeAnim = function () {
    var e = this;
    if (!this.onFade) {
      this.onFade = true;
      var t = cc.delayTime(2);
      var i = cc.fadeTo(.5, 0);
      var o = cc.callFunc(function () {
        gAudio.stopSound("sound/bigwin_bgm_end");
        gAudio.resumeMusic();
        e.node.active = false;
        e.endListener && e.endListener();
      });
      this.node.stopAllActions();
      this.node.runAction(cc.sequence(t, i, o));
    }
  };
  _ctor.prototype.animEnd = function () {
    var e = this;
    if (!this.isPlayEndSound) {
      this.isPlayEndSound = true;
      gAudio.playSound("sound/bigwin_bgm_end", "HHSC");
      var t = cc.scaleTo(.5, 1.2).easing(cc.easeSineOut());
      var i = cc.scaleTo(.2, 1);
      this.winCount.node.stopAllActions();
      this.winCount.node.runAction(cc.sequence(t, i));
    }
    gAudio.stopSound("sound/bigwin_bgm");
    if (this.curStep < this.maxStep) {
      this.curStep = this.maxStep;
      this.animBg.setAnimation(0, this.animName1[this.curStep], false);
      this.animBg.setCompleteListener(function () {
        e.animBg.setCompleteListener(null);
        e.animBg.setAnimation(0, e.animName2[e.curStep], false);
      });
      if (1 == this.curStep) {
        this.light.setAnimation(0, "animation", false);
      } else {
        this.light.setAnimation(0, "animation2", false);
      }
    }
    this.winCount.getComponent($GoldRoll.GoldRoll).pause();
    this.winCount.string = this.endCount.toFixed(2);
    this.fadeAnim();
  };
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "animBg", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "light", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "winCount", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.HHSC_BigWin = exp_HHSC_BigWin;