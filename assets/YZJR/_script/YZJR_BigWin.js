var o;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.YZJR_BigWin = undefined;
var $GoldRoll = require("GoldRoll");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_YZJR_BigWin = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.animBg = null;
    t.animWin = null;
    t.winCount = null;
    t.aniTitles = [];
    t.onClick = true;
    t.curStep = 0;
    t.maxStep = 0;
    t.onFade = false;
    t.endCount = 0;
    t.isPlayEndSound = false;
    t.endListener = null;
    t.playMul = [20, 35, 50];
    t.animName1 = ["dajiang", "jujiang", "cj-jj"];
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
    var a = -1;
    for (var c = i.length - 1; c >= 0; --c) {
      if (n >= i[c]) {
        a = c;
        break;
      }
    }
    if (a < 0) {
      this.endListener && this.endListener();
    } else {
      this.maxStep = a;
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
      var s = [16, 14, 14];
      gAudio.playSound("sound/bgm_bigwin_main", "YZJR");
      for (c = 0; c < this.aniTitles.length; c++) {
        this.aniTitles[c].node.active = false;
      }
      var l = [];
      var u = cc.fadeTo(.2, 255);
      l.push(u);
      this.scheduleOnce(function () {
        o.onClick = false;
        o.winCount.node.active = true;
        var t = cc.fadeTo(.2, 255);
        var i = cc.scaleTo(.2, 1);
        o.winCount.node.runAction(cc.spawn(t, i));
        var n = o.winCount.node.getComponent($GoldRoll.GoldRoll);
        n.play(0, e, d);
        n.endCall = function () {
          o.animEnd(null, "");
        };
      }, .2);
      var d = 0;
      var h = function (e) {
        var t = cc.callFunc(function () {
          o.animBg.node.active = true;
          o.animWin.node.active = true;
          o.goldScaleAnim(o.winCount.node);
          o.curStep++;
          o.animBg.setAnimation(0, o.animName1[o.curStep] + "-start", false);
          o.animBg.setCompleteListener(function () {
            o.animBg.setCompleteListener(null);
            o.animBg.setAnimation(0, o.animName1[o.curStep] + "-loop", true);
          });
          for (var t = 0; t < o.aniTitles.length; t++) {
            o.aniTitles[t].node.active = false;
          }
          o.aniTitles[o.curStep].node.active = true;
          o.aniTitles[o.curStep].setAnimation(0, o.animName1[o.curStep] + "-start-txt", false);
          o.aniTitles[o.curStep].setCompleteListener(function () {
            o.aniTitles[o.curStep].setCompleteListener(null);
            o.aniTitles[o.curStep].setAnimation(0, o.animName1[o.curStep] + "-loop-txt", true);
          });
          if (0 == e) {
            o.animWin.setAnimation(0, "jinbiyu-start", false);
            o.animWin.setCompleteListener(function () {
              o.animWin.setCompleteListener(null);
              o.animWin.setAnimation(0, "jinbiyu-loop", true);
            });
          }
        });
        l.push(t);
        var i = s[e];
        d += i;
        var n = cc.delayTime(i);
        l.push(n);
      };
      for (c = 0; c <= this.maxStep; ++c) {
        h(c);
      }
      this.node.stopAllActions();
      this.node.runAction(cc.sequence(l));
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
        e.node.active = false;
        e.endListener && e.endListener();
      });
      this.node.stopAllActions();
      this.node.runAction(cc.sequence(t, i, o));
    }
  };
  _ctor.prototype.animEnd = function (e, t) {
    var i = this;
    if (!this.onClick) {
      this.onClick = true;
      if (!this.isPlayEndSound && (this.isPlayEndSound = true, gAudio.playSound("sound/bgm_bigwin_end", "YZJR"), "force" != t)) {
        var o = cc.scaleTo(.5, 1.24).easing(cc.easeSineOut());
        var n = cc.scaleTo(.2, 1);
        this.winCount.node.stopAllActions();
        this.winCount.node.runAction(cc.sequence(o, n));
      }
      gAudio.stopSound("sound/bgm_bigwin_main");
      if (this.curStep < this.maxStep) {
        this.curStep = this.maxStep;
        this.animBg.setAnimation(0, this.animName1[this.curStep] + "-start", false);
        this.animBg.setCompleteListener(function () {
          i.animBg.setCompleteListener(null);
          i.animBg.setAnimation(0, i.animName1[i.curStep] + "-loop", true);
        });
        for (var a = 0; a < this.aniTitles.length; a++) {
          this.aniTitles[a].node.active = false;
        }
        this.aniTitles[this.curStep].node.active = true;
        this.aniTitles[this.curStep].setAnimation(0, this.animName1[this.curStep] + "-start-txt", false);
        this.aniTitles[this.curStep].setCompleteListener(function () {
          i.aniTitles[i.curStep].setCompleteListener(null);
          i.aniTitles[i.curStep].setAnimation(0, i.animName1[i.curStep] + "-loop-txt", true);
        });
      }
      this.winCount.getComponent($GoldRoll.GoldRoll).pause();
      this.winCount.string = gHelper.addThousand(this.endCount.toFixed(2));
      this.fadeAnim();
    }
  };
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "animBg", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "animWin", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "winCount", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "aniTitles", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.YZJR_BigWin = exp_YZJR_BigWin;