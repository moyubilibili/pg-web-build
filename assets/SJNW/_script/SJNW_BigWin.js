var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SJNW_BigWin = undefined;
var $GoldRoll = require("GoldRoll");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_SJNW_BigWin = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.animBg = null;
    t.animWin = null;
    t.winCount = null;
    t.curStep = 0;
    t.maxStep = 0;
    t.onFade = false;
    t.endCount = 0;
    t.isPlayEndSound = false;
    t.endListener = null;
    t.playMul = [20, 35, 50];
    t.animName1 = ["jin-bi-", "jin-bi-", "jin-bi-"];
    t.animName2 = ["dj-", "jj-", "cj-jj-"];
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
    for (var a = o.length - 1; a >= 0; --a) {
      if (n >= o[a]) {
        r = a;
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
      this.animWin.node.active = false;
      this.winCount.node.stopAllActions();
      this.winCount.node.scale = 0;
      var c = [5, 5, 5];
      gAudio.playSound("sound/bgm_bigwin_main", "SJNW");
      var s = [];
      var d = cc.fadeTo(.2, 255);
      s.push(d);
      this.winCount.node.active = false;
      this.scheduleOnce(function () {
        i.winCount.node.active = true;
        i.winCount.node.scale = 1;
        var t = i.winCount.node.getComponent($GoldRoll.GoldRoll);
        t.play(0, e, u);
        t.endCall = function () {
          i.animEnd(null, "");
        };
      }, 1.1);
      var u = 0;
      for (a = 0; a <= this.maxStep; ++a) {
        var h = cc.callFunc(function () {
          i.animBg.node.active = true;
          i.animWin.node.active = true;
          i.curStep++;
          i.animBg.node.active = i.curStep > 0;
          i.animBg.setAnimation(0, i.animName1[i.curStep] + "start", false);
          i.animBg.setCompleteListener(function () {
            i.animBg.setCompleteListener(null);
            i.animBg.setAnimation(0, i.animName1[i.curStep] + "loop", true);
          });
          i.animWin.setAnimation(0, i.animName2[i.curStep] + "start", false);
          i.animWin.setCompleteListener(function () {
            i.animWin.setCompleteListener(null);
            i.animWin.setAnimation(0, i.animName2[i.curStep] + "loop", true);
          });
        });
        s.push(h);
        var p = c[a];
        u += p;
        var g = cc.delayTime(p);
        s.push(g);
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
        e.node.active = false;
        e.endListener && e.endListener(true);
      });
      this.node.stopAllActions();
      this.node.runAction(cc.sequence(t, o, i));
    }
  };
  _ctor.prototype.animEnd = function (e, t) {
    var o = this;
    if (!this.isPlayEndSound && (this.isPlayEndSound = true, gAudio.playSound("sound/bgm_bigwin_end", "SJNW"), "force" != t)) {
      var i = cc.scaleTo(.5, 1.24).easing(cc.easeSineOut());
      var n = cc.scaleTo(.2, 1);
      this.winCount.node.stopAllActions();
      this.winCount.node.runAction(cc.sequence(i, n));
    }
    gAudio.stopSound("sound/bgm_bigwin_main");
    if (this.curStep < this.maxStep) {
      this.curStep = this.maxStep;
      if (!this.animBg.node.active) {
        this.animBg.setAnimation(0, this.animName1[this.curStep] + "start", false);
        this.animBg.setCompleteListener(function () {
          o.animBg.setCompleteListener(null);
          o.animBg.setAnimation(0, o.animName1[o.curStep] + "loop", true);
        });
      }
      this.animBg.node.active = this.curStep > 0;
      this.animWin.setAnimation(0, this.animName2[this.curStep] + "end", false);
      this.animWin.setCompleteListener(function () {
        o.animWin.setCompleteListener(null);
        o.animWin.setAnimation(0, o.animName2[o.curStep] + "end-loop", true);
      });
    }
    this.winCount.getComponent($GoldRoll.GoldRoll).pause();
    this.winCount.string = gHelper.addThousand(this.endCount.toFixed(2));
    this.fadeAnim();
  };
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "animBg", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "animWin", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "winCount", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.SJNW_BigWin = exp_SJNW_BigWin;