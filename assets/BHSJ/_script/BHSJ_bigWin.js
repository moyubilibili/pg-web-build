var o;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.BHSJ_bigWin = undefined;
var $GoldRoll = require("GoldRoll");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_BHSJ_bigWin = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.bg = null;
    t.winCount = null;
    t.text = null;
    t.midNode = null;
    t.light = null;
    t.textImgs = [];
    t.lightImgs = [];
    t.shineImgs = [];
    t.midBg = null;
    t.midBg2 = null;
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
      this.midBg.x = -1965;
      this.midBg2.x = -4147;
      this.midBg.stopAllActions();
      this.midBg.runAction(cc.repeatForever(cc.sequence(cc.moveBy(1, cc.v2(100, 0)), cc.callFunc(function () {
        o.midBg.x > 275 && (o.midBg.x = -4147);
      }))));
      this.midBg2.stopAllActions();
      this.midBg2.runAction(cc.repeatForever(cc.sequence(cc.moveBy(1, cc.v2(100, 0)), cc.callFunc(function () {
        o.midBg2.x > 275 && (o.midBg2.x = -4147);
      }))));
      this.isEnd = false;
      this.maxStep = c;
      this.curStep = -1;
      this.onFade = false;
      this.isPlayEndSound = false;
      this.endCount = e;
      this.text.spriteFrame = this.textImgs[0];
      this.midNode.active = true;
      this.midNode.scale = 0;
      this.node.active = true;
      this.node.opacity = 0;
      this.bg.angle = 0;
      this.bg.scale = 0;
      var a = [6, 6, 6];
      gAudio.playSound("sound/bgm_bigwin_main", "BHSJ");
      var s = this.node.getChildByName("shine");
      s.active = false;
      var d = [];
      var u = cc.fadeTo(.2, 255);
      d.push(u);
      var h = cc.callFunc(function () {
        var t = o.bg.getChildByName("fire");
        var i = o.bg.getChildByName("ice");
        o.playAnimClip(t, true);
        o.playAnimClip(i, true);
        var n = o.node.getChildByName("firelizi");
        var c = o.node.getChildByName("icelizi");
        n.active = true;
        c.active = true;
        o.playAnimClip(n, false);
        o.playAnimClip(c, false);
        var l = cc.delayTime(.8);
        var a = cc.callFunc(function () {
          n.active = false;
          c.active = false;
        });
        n.runAction(cc.sequence(l, a));
        var s = cc.rotateTo(18, 180);
        o.light.node.stopAllActions();
        o.light.node.runAction(cc.repeatForever(s));
        var d = o.winCount.node.getComponent($GoldRoll.GoldRoll);
        d.play(0, e, f);
        d.endCall = function () {
          o.animEnd();
        };
      });
      d.push(h);
      var p = cc.callFunc(function () {
        var e = cc.scaleTo(.5, 1);
        o.midNode.runAction(e);
        e = cc.scaleTo(.5, 1);
        var t = cc.callFunc(function () {
          var e = cc.rotateBy(20, 360);
          o.bg.runAction(e);
        });
        o.bg.stopAllActions();
        o.bg.runAction(cc.sequence(e, t));
      });
      d.push(p);
      var f = 0;
      for (l = 0; l <= this.maxStep; ++l) {
        var m = cc.callFunc(function () {
          o.curStep++;
          o.text.spriteFrame = o.textImgs[o.curStep];
          o.light.spriteFrame = o.lightImgs[o.curStep];
          o.text.node.scale = 0;
          var e = cc.scaleTo(.3, 1).easing(cc.easeOut(1));
          o.text.node.runAction(e);
          if (o.curStep > 0) {
            s.active = true;
            s.opacity = 0;
            s.scale = 1;
            s.getComponent(cc.Sprite).spriteFrame = o.shineImgs[o.curStep];
            var t = cc.fadeTo(.1, 255);
            var i = cc.scaleTo(.5, 20).easing(cc.easeIn(1));
            var n = cc.fadeTo(.5, 0);
            var c = cc.callFunc(function () {
              s.active = false;
            });
            s.stopAllActions();
            s.runAction(cc.sequence(t, cc.spawn(i, n), c));
          }
        });
        d.push(m);
        var g = a[l];
        f += g;
        var y = cc.delayTime(g);
        d.push(y);
      }
      this.node.stopAllActions();
      this.node.runAction(cc.sequence(d));
    }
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
    if (!this.isEnd) {
      if (!this.isPlayEndSound) {
        this.isPlayEndSound = true;
        gAudio.playSound("sound/bgm_bigwin_end", "BHSJ");
      }
      this.isEnd = true;
      gAudio.stopSound("sound/bgm_bigwin_main");
      if (this.curStep < this.maxStep) {
        this.node.stopAllActions();
        this.curStep = this.maxStep;
        this.text.spriteFrame = this.textImgs[this.curStep];
        var e = cc.scaleTo(.3, 1.15);
        var t = cc.scaleTo(.2, 1);
        this.text.node.runAction(cc.sequence(e, t));
      }
      this.winCount.getComponent($GoldRoll.GoldRoll).pause();
      this.winCount.string = this.endCount.toFixed(2);
      var i = this.node.getChildByName("light2");
      i.active = true;
      i.opacity = 0;
      i.scale = 1;
      var o = cc.fadeTo(.1, 255);
      var n = cc.scaleTo(.5, 6).easing(cc.easeIn(1));
      var c = cc.fadeTo(.5, 0);
      var l = cc.callFunc(function () {
        i.active = false;
      });
      i.stopAllActions();
      i.runAction(cc.sequence(o, cc.spawn(n, c), l));
      var a = cc.scaleTo(.3, 1.2).easing(cc.easeSineOut());
      var s = cc.scaleTo(.2, 1);
      this.winCount.node.stopAllActions();
      this.winCount.node.runAction(cc.sequence(a, s));
      this.fadeAnim();
    }
  };
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "bg", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "winCount", undefined);
  cc__decorate([ccp_property(cc.Sprite)], _ctor.prototype, "text", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "midNode", undefined);
  cc__decorate([ccp_property(cc.Sprite)], _ctor.prototype, "light", undefined);
  cc__decorate([ccp_property(cc.SpriteFrame)], _ctor.prototype, "textImgs", undefined);
  cc__decorate([ccp_property(cc.SpriteFrame)], _ctor.prototype, "lightImgs", undefined);
  cc__decorate([ccp_property(cc.SpriteFrame)], _ctor.prototype, "shineImgs", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "midBg", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "midBg2", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.BHSJ_bigWin = exp_BHSJ_bigWin;