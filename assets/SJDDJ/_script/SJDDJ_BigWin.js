var n;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SJDDJ_BigWin = undefined;
var $GoldRoll = require("GoldRoll");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_SJDDJ_BigWin = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.animBg = null;
    t.animWin = null;
    t.endAnim = null;
    t.winCount = null;
    t.curStep = 0;
    t.maxStep = 0;
    t.onFade = false;
    t.endCount = 0;
    t.isPlayEndSound = false;
    t.endListener = null;
    t.playMul = [20, 35, 50];
    t.animName2 = ["dj-", "jj-", "cjjj-"];
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    this.endAnim.node.active = false;
  };
  _ctor.prototype.play = function (e, t, o) {
    var n = this;
    o || (o = this.playMul);
    e = Number(e);
    t = Number(t);
    var i = Math.floor(e / t);
    var r = -1;
    for (var a = o.length - 1; a >= 0; --a) {
      if (i >= o[a]) {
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
      var l = [5, 5, 5];
      gAudio.playSound("sound/bgm_bigwin_main", "SJDDJ");
      var s = [];
      var u = cc.fadeTo(.2, 255);
      s.push(u);
      this.winCount.node.active = false;
      this.scheduleOnce(function () {
        n.winCount.node.active = true;
        n.winCount.node.scale = 1;
        var t = n.winCount.node.getComponent($GoldRoll.GoldRoll);
        t.play(0, e, d);
        t.endCall = function () {
          n.animEnd(null, "");
        };
      }, .5);
      var d = 0;
      for (a = 0; a <= this.maxStep; ++a) {
        var p = cc.callFunc(function () {
          n.animBg.node.active = true;
          n.animWin.node.active = true;
          n.curStep++;
          n.animBg.node.active = n.curStep > 0;
          n.animWin.setAnimation(0, n.animName2[n.curStep] + "start", false);
          n.animWin.setCompleteListener(function () {
            n.animWin.setCompleteListener(null);
            n.animWin.setAnimation(0, n.animName2[n.curStep] + "loop", true);
          });
        });
        s.push(p);
        var h = l[a];
        d += h;
        var m = cc.delayTime(h);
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
    var n = cc.scaleTo(.1, 1).easing(cc.easeBackOut());
    e.runAction(cc.sequence(t, o, n));
  };
  _ctor.prototype.fadeAnim = function () {
    var e = this;
    if (!this.onFade) {
      this.onFade = true;
      var t = cc.delayTime(2);
      var o = cc.fadeTo(.5, 0);
      var n = cc.callFunc(function () {
        e.node.active = false;
        e.endListener && e.endListener(true);
      });
      this.node.stopAllActions();
      this.node.runAction(cc.sequence(t, o, n));
    }
  };
  _ctor.prototype.animEnd = function (e, t) {
    var o = this;
    if (!this.isPlayEndSound && (this.isPlayEndSound = true, gAudio.playSound("sound/bgm_bigwin_end", "SJDDJ"), "force" != t)) {
      var n = cc.scaleTo(.5, 1.24).easing(cc.easeSineOut());
      var i = cc.scaleTo(.2, 1);
      this.winCount.node.stopAllActions();
      this.winCount.node.runAction(cc.sequence(n, i));
    }
    gAudio.stopSound("sound/bgm_bigwin_main");
    if (this.curStep < this.maxStep) {
      this.curStep = this.maxStep;
      this.animBg.node.active = this.curStep > 0;
      this.animWin.setAnimation(0, this.animName2[this.curStep] + "start", false);
      this.animWin.setCompleteListener(function () {
        o.animWin.setCompleteListener(null);
        o.animWin.setAnimation(0, o.animName2[o.curStep] + "loop", true);
      });
    }
    this.winCount.getComponent($GoldRoll.GoldRoll).pause();
    this.winCount.string = gHelper.addThousand(this.endCount.toFixed(2));
    this.endAnim.node.active = true;
    this.endAnim.setAnimation(0, "yt-chongji", false);
    this.fadeAnim();
  };
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "animBg", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "animWin", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "endAnim", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "winCount", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.SJDDJ_BigWin = exp_SJDDJ_BigWin;