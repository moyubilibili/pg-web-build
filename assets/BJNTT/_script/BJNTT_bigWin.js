var o;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.BJNTT_bigWin = undefined;
var $GoldRoll = require("GoldRoll");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_BJNTT_bigWin = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.bgs = [];
    t.winCount = null;
    t.text = null;
    t.water1 = null;
    t.water2 = null;
    t.water3 = null;
    t.waterLoop = null;
    t.beigin = null;
    t.midNode = null;
    t.textImgs = [];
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
      this.water1.active = false;
      this.water2.active = false;
      this.water3.active = false;
      this.beigin.active = false;
      this.waterLoop.active = false;
      this.text.spriteFrame = this.textImgs[0];
      this.midNode.active = true;
      this.midNode.scale = 0;
      this.node.active = true;
      this.node.opacity = 0;
      for (r = 0; r < this.bgs.length; r++) {
        this.bgs[r].active = false;
        var a = 0;
        for (var s = this.bgs[r].children; a < s.length; a++) {
          s[a].active = false;
        }
      }
      var d = [6, 6, 6];
      gAudio.playSound("sound/bgmBigwinMain", "BJNTT");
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
      var m = function (e) {
        var t = cc.callFunc(function () {
          o.showAniNode(o.bgs[e], e);
          if (o.bgs[e - 1] && o.bgs[e - 1].active) {
            var t = cc.delayTime(.2);
            var i = cc.fadeTo(.2, 0);
            var n = cc.callFunc(function () {
              o.bgs[e - 1].active = false;
            });
            o.bgs[e - 1].runAction(cc.sequence(t, i, n));
          }
          o.curStep++;
        });
        u.push(t);
        var i = d[e];
        g += i;
        var n = cc.delayTime(i);
        u.push(n);
      };
      for (r = 0; r <= this.maxStep; ++r) {
        m(r);
      }
      this.node.stopAllActions();
      this.node.runAction(cc.sequence(u));
    }
  };
  _ctor.prototype.showAniNode = function (e, t, i) {
    var o = this;
    undefined === i && (i = false);
    e.active = true;
    e.opacity = 255;
    this.water1.active = false;
    this.water2.active = false;
    this.water3.active = false;
    this.beigin.active = false;
    var n = e.getChildByName("light1");
    var c = e.getChildByName("light2");
    n.active = false;
    c.active = false;
    var l = e.getChildByName("light");
    l.active = true;
    l.scale = 0;
    l.stopAllActions();
    var r = e.getChildByName("board");
    r.active = true;
    r.stopAllActions();
    r.x = 0;
    r.y = -1070;
    var a = cc.moveTo(.3, cc.v2(0, 88));
    r.runAction(a);
    this.beigin.active = true;
    this.playAnimClip(this.beigin);
    if (t > 0 && !i) {
      var s = cc.delayTime(.2);
      var d = cc.scaleTo(.1, 0);
      var u = cc.callFunc(function () {
        o.text.spriteFrame = o.textImgs[t];
      });
      this.midNode.runAction(cc.sequence(s, d, u));
    }
    var h = i ? 0 : .3;
    var p = cc.delayTime(h);
    var g = cc.callFunc(function () {
      o.water1.active = true;
      o.playAnimClip(o.water1);
      var e = cc.scaleTo(.3, 1.1);
      var i = cc.callFunc(function () {
        n.active = true;
        c.active = true;
        n.x = -378;
        c.x = 378;
        var e = cc.moveTo(5, cc.v2(-415, n.y));
        n.runAction(e);
        e = cc.moveTo(5, cc.v2(415, c.y));
        c.runAction(e);
      });
      var a = cc.scaleTo(.2, 1);
      o.midNode.runAction(cc.sequence(e, i, a));
      l.opacity = 170;
      e = cc.scaleTo(.3, 2.5);
      var s = cc.delayTime(.1);
      var d = cc.fadeTo(.3, 0);
      var u = cc.callFunc(function () {
        o.waterLoop.active = true;
        o.playAnimClip(o.waterLoop, true);
        var e = cc.moveTo(2, cc.v2(-40, r.y));
        var t = cc.moveTo(2, cc.v2(40, r.y));
        var i = cc.delayTime(.5);
        r.runAction(cc.repeatForever(cc.sequence(e, t, i)));
      });
      l.runAction(cc.sequence(e, s, d, u));
      if (t >= 1) {
        var h = cc.callFunc(function () {
          l.scale = 0;
          l.opacity = 170;
        });
        var p = cc.delayTime(.4);
        var g = cc.scaleTo(.8, 2.5);
        var m = cc.fadeTo(.4, 0);
        l.runAction(cc.repeatForever(cc.sequence(h, p, g, m)));
      }
    });
    var m = cc.delayTime(.2);
    var f = cc.callFunc(function () {
      o.water2.active = true;
      o.playAnimClip(o.water2);
    });
    var v = cc.delayTime(.2);
    var y = cc.callFunc(function () {
      o.water3.active = true;
      o.playAnimClip(o.water3);
    });
    e.runAction(cc.sequence(p, g, m, f, v, y));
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
        gAudio.stopSound("sound/bgmBigwinEnd");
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
        gAudio.playSound("sound/bgmBigwinEnd", "BJNTT");
      }
      this.isEnd = true;
      gAudio.stopSound("sound/bgmBigwinMain");
      var t = true;
      if (this.curStep < this.maxStep) {
        t = false;
        var i = this.curStep;
        var o = cc.delayTime(.2);
        var n = cc.fadeTo(.2, 0);
        var c = cc.callFunc(function () {
          e.bgs[i].active = false;
        });
        this.midNode.scale = 0;
        this.node.stopAllActions();
        this.bgs[i].runAction(cc.sequence(o, n, c));
        this.curStep = this.maxStep;
        this.text.spriteFrame = this.textImgs[this.curStep];
        this.showAniNode(this.bgs[this.curStep], this.curStep, true);
      }
      this.winCount.getComponent($GoldRoll.GoldRoll).pause();
      this.winCount.string = this.endCount.toFixed(2);
      if (t) {
        var r = cc.scaleTo(.3, 1.2).easing(cc.easeSineOut());
        var a = cc.scaleTo(.2, 1);
        this.winCount.node.stopAllActions();
        this.winCount.node.runAction(cc.sequence(r, a));
      }
      this.fadeAnim();
    }
  };
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "bgs", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "winCount", undefined);
  cc__decorate([ccp_property(cc.Sprite)], _ctor.prototype, "text", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "water1", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "water2", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "water3", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "waterLoop", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "beigin", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "midNode", undefined);
  cc__decorate([ccp_property(cc.SpriteFrame)], _ctor.prototype, "textImgs", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.BJNTT_bigWin = exp_BJNTT_bigWin;