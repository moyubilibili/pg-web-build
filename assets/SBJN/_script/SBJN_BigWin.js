var o;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SBJN_BigWin = undefined;
var $GoldRoll = require("GoldRoll");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_SBJN_BigWin = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.animNiu = null;
    t.bg = null;
    t.title = null;
    t.winCount = null;
    t.fireworkNode = null;
    t.confettiNode = null;
    t.sparkNode = null;
    t.lightNode = null;
    t.midNode = null;
    t.spriteFrame = null;
    t.bgFrames = [];
    t.curStep = 0;
    t.maxStep = 0;
    t.onFade = false;
    t.endCount = 0;
    t.isPlayEndSound = false;
    t.isEnd = false;
    t.endListener = null;
    t.playMul = [10, 20, 40];
    t.animName = ["rsg_win_idle2", "rsg_win_exit2", "rs_idle2"];
    t.titleName = ["bw", "mw", "smw"];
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
    var c = -1;
    for (var r = i.length - 1; r >= 0; --r) {
      if (n >= i[r]) {
        c = r;
        break;
      }
    }
    if (c < 0) {
      this.endListener && this.endListener();
    } else {
      gAudio.pauseMusic();
      this.isEnd = false;
      this.maxStep = c;
      this.curStep = -1;
      this.onFade = false;
      this.isPlayEndSound = false;
      this.endCount = e;
      this.lightNode.active = true;
      this.lightNode.opacity = 0;
      this.midNode.opacity = 0;
      this.bg.node.active = false;
      this.node.active = true;
      this.node.opacity = 0;
      this.animNiu.node.setPosition(cc.v2(620, -632));
      var s = [5, 5, 5];
      gAudio.playSound("sound/bgm_bigwin_main", "SBJN");
      var a = cc.delayTime(0);
      var d = cc.moveTo(.2, cc.v2(-50, -632));
      var u = cc.delayTime(.2);
      var p = cc.callFunc(function () {
        o.animNiu.setAnimation(0, o.animName[0], true);
        o.schedule(o.onScheduleEvent, 1, cc.macro.REPEAT_FOREVER, 1);
      });
      this.animNiu.node.runAction(cc.sequence(a, d, u, p));
      var h = [];
      var m = cc.fadeTo(.2, 255);
      h.push(m);
      var g = cc.callFunc(function () {
        var t = o.winCount.node.getComponent($GoldRoll.GoldRoll);
        t.play(0, e, f);
        t.endCall = function () {
          o.animEnd();
        };
      });
      h.push(g);
      var f = 0;
      this.bg.node.scale = 0;
      for (r = 0; r <= this.maxStep; ++r) {
        var v = cc.callFunc(function () {
          o.curStep++;
          o.bg.node.active = true;
          o.bg.spriteFrame = o.bgFrames[o.curStep];
          var e = cc.scaleTo(.1, 0);
          var t = cc.scaleTo(.3, 1.1).easing(cc.easeOut(1));
          var i = cc.scaleTo(.3, 1).easing(cc.easeOut(1));
          var n = [t, cc.callFunc(function () {
            o.midNode.runAction(cc.fadeTo(.3, 255));
            o.lightNode.runAction(cc.fadeTo(.3, 255));
            o.playAnimClip(o.lightNode, true);
          }), i, cc.callFunc(function () {
            o.sparkNode.active = true;
            for (var e = 0; e < o.sparkNode.childrenCount; e++) {
              o.playAnimClip(o.sparkNode.children[e], true);
            }
          })];
          if (o.curStep > 0) {
            n = [e, t, i];
            var c = cc.fadeTo(.1, 0);
            var l = cc.callFunc(function () {
              o.title.spriteFrame = o.spriteFrame.getSpriteFrame(o.titleName[o.curStep]);
            });
            var r = cc.delayTime(.3);
            var s = cc.fadeTo(.3, 255);
            o.title.node.runAction(cc.sequence(c, l, r, s));
            c = cc.fadeTo(.1, 0);
            r = cc.delayTime(.3);
            s = cc.fadeTo(.3, 255);
            o.lightNode.runAction(cc.sequence(c, r, s));
          } else {
            o.title.spriteFrame = o.spriteFrame.getSpriteFrame(o.titleName[o.curStep]);
          }
          o.bg.node.runAction(cc.sequence(n));
        });
        h.push(v);
        var y = s[r];
        f += y;
        var N = cc.delayTime(y);
        h.push(N);
      }
      this.node.stopAllActions();
      this.node.runAction(cc.sequence(h));
    }
  };
  _ctor.prototype.onDestroy = function () {
    this.unschedule(this.onScheduleEvent);
  };
  _ctor.prototype.onScheduleEvent = function () {
    this.confettiNode.active = true;
    var e = gHelper.random(0, 3);
    this.playAnimClip(this.confettiNode.children[e]);
    if (this.curStep >= 1) {
      this.fireworkNode.active = true;
      var t = gHelper.random(0, 3);
      this.playAnimClip(this.fireworkNode.children[t]);
    }
  };
  _ctor.prototype.playAnimClip = function (e, t) {
    e.getComponent(cc.Animation).play().wrapMode = t ? cc.WrapMode.Loop : cc.WrapMode.Normal;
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
      var t = cc.delayTime(5);
      var i = cc.callFunc(function () {
        e.lightNode.active = false;
        e.fireworkNode.active = false;
        e.confettiNode.active = false;
        e.sparkNode.active = false;
      });
      var o = cc.fadeTo(.2, 0);
      var n = cc.callFunc(function () {
        gAudio.stopSound("sound/bgm_bigwin_end");
        e.node.active = false;
        gAudio.resumeMusic();
        e.endListener && e.endListener();
        e.unschedule(e.onScheduleEvent);
      });
      this.node.stopAllActions();
      this.node.runAction(cc.sequence(t, i, o, n));
    }
  };
  _ctor.prototype.animEnd = function () {
    var e = this;
    if (!this.isEnd) {
      if (!this.isPlayEndSound) {
        this.isPlayEndSound = true;
        gAudio.playSound("sound/bgm_bigwin_end", "SBJN");
      }
      this.isEnd = true;
      gAudio.stopSound("sound/bgm_bigwin_main");
      if (this.curStep < this.maxStep) {
        this.curStep = this.maxStep;
        this.bg.spriteFrame = this.bgFrames[this.curStep];
        this.title.spriteFrame = this.spriteFrame.getSpriteFrame(this.titleName[this.curStep]);
      }
      this.animNiu.setAnimation(0, this.animName[1], false);
      this.animNiu.setCompleteListener(function () {
        e.animNiu.setCompleteListener(null);
        e.animNiu.setAnimation(0, e.animName[2], true);
      });
      this.winCount.getComponent($GoldRoll.GoldRoll).pause();
      this.winCount.string = this.endCount.toFixed(2);
      var t = cc.scaleTo(.5, 1.3).easing(cc.easeSineOut());
      var i = cc.scaleTo(.2, 1);
      this.winCount.node.stopAllActions();
      this.winCount.node.runAction(cc.sequence(t, i));
      this.fadeAnim();
    }
  };
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "animNiu", undefined);
  cc__decorate([ccp_property(cc.Sprite)], _ctor.prototype, "bg", undefined);
  cc__decorate([ccp_property(cc.Sprite)], _ctor.prototype, "title", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "winCount", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "fireworkNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "confettiNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "sparkNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "lightNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "midNode", undefined);
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "spriteFrame", undefined);
  cc__decorate([ccp_property(cc.SpriteFrame)], _ctor.prototype, "bgFrames", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.SBJN_BigWin = exp_SBJN_BigWin;