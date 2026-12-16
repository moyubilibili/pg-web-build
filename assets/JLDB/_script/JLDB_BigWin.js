var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.JLDB_BigWin = undefined;
var $GoldRoll = require("GoldRoll");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_JLDB_BigWin = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.animBg = null;
    t.light = null;
    t.cjlight = null;
    t.winCount = null;
    t.curStep = 0;
    t.maxStep = 0;
    t.onFade = false;
    t.endCount = 0;
    t.isPlayEndSound = false;
    t.onClick = true;
    t.endListener = null;
    t.playMul = [20, 35, 50];
    t.animName1 = ["da-jiang", "ju-jiang", "cjju-jiang"];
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
    var l = -1;
    for (var c = o.length - 1; c >= 0; --c) {
      if (n >= o[c]) {
        l = c;
        break;
      }
    }
    if (l < 0) {
      this.endListener && this.endListener(false);
    } else {
      gAudio.pauseMusic();
      this.maxStep = l;
      this.curStep = -1;
      this.onFade = false;
      this.isPlayEndSound = false;
      this.endCount = e;
      this.node.active = true;
      this.node.opacity = 255;
      this.animBg.node.active = false;
      this.light.node.active = false;
      this.cjlight.node.active = false;
      this.winCount.node.scale = 0;
      this.winCount.node.stopAllActions();
      var a = [6, 6, 6];
      var s = this.node.getChildByName("bg");
      s.opacity = 0;
      var u = [];
      var d = cc.delayTime(.3);
      u.push(d);
      this.scheduleOnce(function () {
        i.onClick = false;
      }, 1.1);
      var h = cc.callFunc(function () {
        gAudio.playSound("sound/bgm_bigwin", "JLDB");
        s.runAction(cc.fadeTo(.1, 150));
      });
      u.push(h);
      var p = 0;
      var m = function (t) {
        var o = cc.callFunc(function () {
          if (0 == t) {
            i.goldScaleAnim(i.winCount.node);
            var o = i.winCount.node.getComponent($GoldRoll.GoldRoll);
            o.play(0, e, p);
            o.endCall = function () {
              i.animEnd();
            };
          }
          if (2 == t) {
            i.cjlight.node.active = true;
            i.cjlight.setAnimation(0, "cjju-jiang2", true);
          }
          i.animBg.node.active = true;
          i.curStep++;
          i.animBg.setAnimation(0, i.animName1[i.curStep], false);
        });
        u.push(o);
        var n = a[t];
        p += n;
        var l = cc.delayTime(n);
        u.push(l);
      };
      for (c = 0; c <= this.maxStep; ++c) {
        m(c);
      }
      this.node.stopAllActions();
      this.node.runAction(cc.sequence(u));
    }
  };
  _ctor.prototype.goldScaleAnim = function (e) {
    e.stopAllActions();
    e.scale = 0;
    var t = cc.scaleTo(.3, 1).easing(cc.easeBackOut());
    e.runAction(t);
  };
  _ctor.prototype.fadeAnim = function () {
    var e = this;
    if (!this.onFade) {
      gAudio.resumeMusic();
      this.onFade = true;
      var t = cc.delayTime(6);
      var o = cc.fadeTo(.5, 0);
      var i = cc.callFunc(function () {
        gAudio.stopSound("sound/bgm_bigwin_end");
        gAudio.stopSound("sound/fireworkBigwinEnd");
        e.node.active = false;
        e.endListener && e.endListener(true);
      });
      this.node.stopAllActions();
      this.node.runAction(cc.sequence(t, o, i));
    }
  };
  _ctor.prototype.animEnd = function () {
    var e = this;
    if (!this.onClick) {
      this.onClick = true;
      if (!this.isPlayEndSound) {
        this.isPlayEndSound = true;
        gAudio.playSound("sound/bgm_bigwin_end", "JLDB");
        gAudio.playSound("sound/fireworkBigwinEnd", "JLDB");
      }
      gAudio.stopSound("sound/bgm_bigwin");
      if (this.curStep < this.maxStep) {
        this.curStep = this.maxStep;
        this.animBg.setAnimation(0, this.animName1[this.curStep], false);
        if (2 == this.curStep) {
          this.cjlight.node.active = true;
          this.cjlight.setAnimation(0, "cjju-jiang2", true);
        }
      }
      this.light.node.active = true;
      this.light.setAnimation(0, "stop-glow", false);
      this.light.setCompleteListener(function () {
        e.light.setCompleteListener(null);
        e.light.node.active = false;
      });
      this.winCount.getComponent($GoldRoll.GoldRoll).pause();
      this.winCount.string = gHelper.addThousand(this.endCount.toFixed(2));
      this.fadeAnim();
    }
  };
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "animBg", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "light", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "cjlight", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "winCount", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.JLDB_BigWin = exp_JLDB_BigWin;