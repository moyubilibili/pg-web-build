var o;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.JYMT_bigWin = undefined;
var $GoldRoll = require("GoldRoll");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_JYMT_bigWin = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.bgs = [];
    t.ani = null;
    t.winCount = null;
    t.curStep = 0;
    t.maxStep = 0;
    t.onFade = false;
    t.endCount = 0;
    t.isPlayEndSound = false;
    t.isEnd = false;
    t.endListener = null;
    t.playMul = [10, 20, 40];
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
    for (var l = i.length - 1; l >= 0; --l) {
      if (n >= i[l]) {
        c = l;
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
      this.ani.active = false;
      this.node.active = true;
      this.node.opacity = 0;
      this.winCount.node.scale = 0;
      for (l = 0; l < this.bgs.length; l++) {
        this.bgs[l].active = false;
        var a = 0;
        for (var s = this.bgs[l].children; a < s.length; a++) {
          s[a].active = false;
        }
      }
      var d = [6, 6, 6];
      gAudio.playSound("sound/bgm_bigwin_main", "JYMT");
      var u = [];
      var h = cc.fadeTo(.2, 255);
      u.push(h);
      var p = cc.callFunc(function () {
        var t = o.winCount.node.getComponent($GoldRoll.GoldRoll);
        t.play(0, e, g);
        t.endCall = function () {
          o.animEnd();
        };
      });
      u.push(p);
      var g = 0;
      var f = function (e) {
        var t = cc.callFunc(function () {
          o.curStep++;
          o.ani.active = true;
          o.playAnimClip(o.ani);
          var t = 0 == o.curStep ? .1 : 0;
          o.showAniNode(o.bgs[e], t);
          if (o.bgs[e - 1] && o.bgs[e - 1].active) {
            var i = cc.delayTime(0);
            var n = cc.fadeTo(.1, 0);
            var c = cc.callFunc(function () {
              o.bgs[e - 1].active = false;
            });
            o.bgs[e - 1].runAction(cc.sequence(i, n, c));
          }
        });
        u.push(t);
        var i = d[e];
        g += i;
        var n = cc.delayTime(i);
        u.push(n);
      };
      for (l = 0; l <= this.maxStep; ++l) {
        f(l);
      }
      this.node.stopAllActions();
      this.node.runAction(cc.sequence(u));
    }
  };
  _ctor.prototype.showAniNode = function (e) {
    var t = this;
    e.active = true;
    e.opacity = 0;
    var i = cc.fadeTo(.1, 255);
    var o = cc.callFunc(function () {
      var i = e.getChildByName("bg0");
      i.active = true;
      i.opacity = 0;
      i.runAction(cc.fadeTo(.2, 255));
      var o = e.getChildByName("midbg");
      o.active = true;
      o.opacity = 0;
      o.runAction(cc.fadeTo(.2, 255));
      var n = e.getChildByName("midbg2");
      n.active = true;
      n.opacity = 0;
      n.runAction(cc.fadeTo(.2, 255));
      var c = e.getChildByName("light");
      c.active = true;
      t.playAnimClip(c);
      var r = e.getChildByName("bg");
      r.active = true;
      r.opacity = 0;
      var l = r.getChildByName("bg1");
      var a = r.getChildByName("bg2");
      l.y = 142;
      a.y = -67;
      var s = cc.fadeTo(.1, 255);
      var d = cc.callFunc(function () {
        var e = cc.moveTo(.2, cc.v2(0, 312)).easing(cc.easeOut(1));
        var t = cc.moveTo(.2, cc.v2(0, 292)).easing(cc.easeOut(1));
        l.runAction(cc.sequence(e, t));
        e = cc.moveTo(.2, cc.v2(0, -237)).easing(cc.easeOut(1));
        t = cc.moveTo(.2, cc.v2(0, -217)).easing(cc.easeOut(1));
        a.runAction(cc.sequence(e, t));
      });
      r.runAction(cc.sequence(s, d));
      var u = e.getChildByName("lightani");
      u.active = true;
      u.opacity = 0;
      u.runAction(cc.fadeTo(.2, 255));
      t.playAnimClip(u, true);
      var h = e.getChildByName("mid");
      h.active = true;
      h.opacity = 0;
      h.runAction(cc.fadeTo(.2, 255));
      var p = e.getChildByName("ani");
      p.active = true;
      t.playAnimClip(p, true);
      var g = e.getChildByName("ani2");
      if (g) {
        g.active = true;
        t.playAnimClip(g, true);
      }
      var f = e.getChildByName("text");
      f.active = true;
      f.scale = 0;
      var m = cc.scaleTo(.3, 1.1);
      var v = cc.scaleTo(.3, 1);
      f.stopAllActions();
      f.runAction(cc.sequence(m, v));
      var y = cc.scaleTo(.3, 1.1);
      var C = cc.scaleTo(.3, 1);
      t.winCount.node.stopAllActions();
      t.winCount.node.runAction(cc.sequence(y, C));
    });
    e.stopAllActions();
    e.runAction(cc.sequence(i, o));
  };
  _ctor.prototype.playAnimClip = function (e, t) {
    e.getComponent(cc.Animation).play().wrapMode = t ? cc.WrapMode.Loop : cc.WrapMode.Normal;
  };
  _ctor.prototype.fadeAnim = function () {
    var e = this;
    if (!this.onFade) {
      this.onFade = true;
      var t = cc.delayTime(3);
      var i = cc.callFunc(function () {});
      var o = cc.fadeTo(.2, 0);
      var n = cc.callFunc(function () {
        gAudio.stopSound("sound/bgm_bigwin_end");
        gAudio.resumeMusic();
        e.node.active = false;
        e.endListener && e.endListener();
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
        gAudio.playSound("sound/bgm_bigwin_end", "JYMT");
      }
      this.isEnd = true;
      gAudio.stopSound("sound/bgm_bigwin_main");
      var t = true;
      if (this.curStep < this.maxStep) {
        t = false;
        var i = this.curStep;
        var o = cc.delayTime(0);
        var n = cc.fadeTo(.1, 0);
        var c = cc.callFunc(function () {
          e.bgs[i].active = false;
        });
        this.node.stopAllActions();
        this.bgs[i].runAction(cc.sequence(o, n, c));
        this.curStep = this.maxStep;
        this.showAniNode(this.bgs[this.curStep], 0);
      }
      this.winCount.getComponent($GoldRoll.GoldRoll).pause();
      this.winCount.string = this.endCount.toFixed(2);
      if (t) {
        var l = cc.scaleTo(.5, 1.1).easing(cc.easeSineOut());
        var a = cc.scaleTo(.2, 1);
        this.winCount.node.stopAllActions();
        this.winCount.node.runAction(cc.sequence(l, a));
      }
      this.fadeAnim();
    }
  };
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "bgs", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "ani", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "winCount", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.JYMT_bigWin = exp_JYMT_bigWin;