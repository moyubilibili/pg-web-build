var o;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ZCM_BigWin = undefined;
var $GoldRoll = require("GoldRoll");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_ZCM_BigWin = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.animBg = null;
    t.hua = null;
    t.txt = null;
    t.gold = null;
    t.winCount = null;
    t.curStep = 0;
    t.maxStep = 0;
    t.onFade = false;
    t.endCount = 0;
    t.isPlayEndSound = false;
    t.endListener = null;
    t.playMul = [10, 20, 40];
    t.animName1 = ["dajiang-start", "jujiang-start", "chaoji-jujiang-start"];
    t.animName2 = ["dajiang-loop", "jujiang-loop", "chaoji-jujiang-loop"];
    t.animName3 = ["dajiang-end", "jujiang-end", "chaoji-jujiang-end"];
    t.animName4 = ["dajiang-txt-loop", "jujiang-txt-loop", "chaoji-jujiang-txt-loop2"];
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
      this.hua.node.active = false;
      this.txt.node.active = false;
      this.gold.node.active = false;
      this.winCount.node.scale = 0;
      this.winCount.node.stopAllActions();
      var a = [5, 5, 5];
      gAudio.playSound("sound/bgm_bigwin_main", "ZCM");
      var s = [];
      var d = cc.fadeTo(.2, 255);
      s.push(d);
      var u = cc.callFunc(function () {
        var t = o.winCount.node.getComponent($GoldRoll.GoldRoll);
        t.play(0, e, p);
        t.endCall = function () {
          o.animEnd();
        };
      });
      s.push(u);
      var h = cc.callFunc(function () {
        o.hua.setAnimation(0, "huaban-start", false);
        o.hua.setCompleteListener(function () {
          o.hua.setCompleteListener(null);
          o.hua.setAnimation(0, "huaban-loop", true);
        });
        var e = cc.scaleTo(.2, 1.3);
        var t = cc.scaleTo(.1, .85);
        var i = cc.scaleTo(.1, 1).easing(cc.easeBackOut());
        o.winCount.node.runAction(cc.sequence(e, t, i));
      });
      s.push(h);
      var p = 0;
      for (l = 0; l <= this.maxStep; ++l) {
        var g = cc.callFunc(function () {
          o.animBg.node.active = true;
          o.hua.node.active = true;
          o.txt.node.active = false;
          o.curStep++;
          o.animBg.setAnimation(0, o.animName1[o.curStep], false);
          o.animBg.setCompleteListener(function () {
            o.animBg.setCompleteListener(null);
            o.txt.node.active = true;
            o.txt.setAnimation(0, o.animName4[o.curStep], true);
            o.animBg.setAnimation(0, o.animName2[o.curStep], true);
          });
          if (1 == o.curStep) {
            o.gold.node.active = true;
            o.gold.setAnimation(0, "jinbi-start", false);
            o.gold.setCompleteListener(function () {
              o.gold.setCompleteListener(null);
              o.gold.setAnimation(0, "jinbi-loop", true);
            });
          }
        });
        s.push(g);
        var m = a[l];
        p += m;
        var f = cc.delayTime(m);
        s.push(f);
      }
      this.node.stopAllActions();
      this.node.runAction(cc.sequence(s));
    }
  };
  _ctor.prototype.fadeAnim = function () {
    var e = this;
    if (!this.onFade) {
      this.onFade = true;
      var t = cc.delayTime(2);
      var i = cc.fadeTo(.5, 0);
      var o = cc.callFunc(function () {
        gAudio.stopSound("sound/bgm_bigwin_end");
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
      gAudio.playSound("sound/bgm_bigwin_end", "ZCM");
      var t = cc.scaleTo(.5, 1.2).easing(cc.easeSineOut());
      var i = cc.scaleTo(.2, 1);
      this.winCount.node.stopAllActions();
      this.winCount.node.runAction(cc.sequence(t, i));
    }
    gAudio.stopSound("sound/bgm_bigwin_main");
    if (this.curStep < this.maxStep) {
      this.txt.node.active = false;
      if (this.curStep < 1 && this.maxStep >= 1) {
        this.gold.node.active = true;
        this.gold.setAnimation(0, "jinbi-loop", true);
      }
      this.curStep = this.maxStep;
      this.animBg.setAnimation(0, this.animName1[this.curStep], false);
      this.animBg.setCompleteListener(function () {
        e.animBg.setCompleteListener(null);
        e.txt.node.active = true;
        e.txt.setAnimation(0, e.animName4[e.curStep], true);
        e.animBg.setAnimation(0, e.animName2[e.curStep], false);
        e.animBg.setCompleteListener(function () {
          e.animBg.setCompleteListener(null);
          e.animBg.setAnimation(0, e.animName3[e.curStep], false);
        });
      });
    }
    this.curStep > 0 && gAudio.playSound("sound/bgm_bigwin_end_coin", "ZCM");
    this.winCount.getComponent($GoldRoll.GoldRoll).pause();
    this.winCount.string = this.endCount.toFixed(2);
    this.fadeAnim();
  };
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "animBg", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "hua", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "txt", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "gold", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "winCount", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.ZCM_BigWin = exp_ZCM_BigWin;