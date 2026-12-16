var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.MJHL2_BigWin = undefined;
var $GoldRoll = require("GoldRoll");
var $MJHL2_config = require("MJHL2_config");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_MJHL2_BigWin = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.winCount = null;
    t.curStep = 0;
    t.maxStep = 0;
    t.onFade = false;
    t.endCount = 0;
    t.isPlayEndSound = false;
    t.endListener = null;
    t.playMul = [10, 20, 40];
    t.animName = ["dajiang", "jujiang", "chaojijujiang"];
    t.animNodes = [];
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    for (var e = 0; e < 2; ++e) {
      var t = this.node.getChildByName("anim" + (e + 1)).getComponent(sp.Skeleton);
      t.node.active = false;
      this.animNodes.push(t);
    }
  };
  _ctor.prototype.play = function (e, t, o) {
    var i = this;
    o || (o = this.playMul);
    e = Number(e);
    t = Number(t);
    var n = Math.floor(e / t);
    var r = -1;
    for (var c = o.length - 1; c >= 0; --c) {
      if (n >= o[c]) {
        r = c;
        break;
      }
    }
    if (r < 0) {
      this.endListener && this.endListener();
    } else {
      this.maxStep = r;
      this.curStep = -1;
      this.onFade = false;
      this.isPlayEndSound = false;
      this.endCount = e;
      this.node.active = true;
      this.node.opacity = 0;
      for (c = 0; c < this.animNodes.length; ++c) {
        this.animNodes[c].node.active = false;
      }
      this.winCount.node.stopAllActions();
      this.winCount.node.scale = 0;
      var s = [5, 5, 5];
      gAudio.playSound("sound/1/bigwin", $MJHL2_config.MJHL2_config.bundleName);
      var u = [];
      var d = cc.fadeTo(.2, 255);
      u.push(d);
      var h = cc.callFunc(function () {
        var t = i.winCount.node.getComponent($GoldRoll.GoldRoll);
        t.play(0, e, p);
        t.endCall = function () {
          i.animEnd(null, "");
        };
      });
      u.push(h);
      var p = 0;
      for (c = 0; c <= this.maxStep; ++c) {
        var f = cc.callFunc(function () {
          i.animNodes[0].node.active = true;
          i.animNodes[1].node.active = true;
          i.goldScaleAnim(i.winCount.node);
          i.curStep++;
          var e = i.animName[i.curStep];
          i.animNodes[0].setAnimation(0, e + "-start-eff", false);
          i.animNodes[1].setAnimation(0, e + "-start-icon", false);
          i.animNodes[0].setCompleteListener(function () {
            i.animNodes[0].setCompleteListener(null);
            i.animNodes[0].setAnimation(0, e + "-loop-eff", true);
            i.animNodes[1].setAnimation(0, e + "-loop-icon", true);
          });
        });
        u.push(f);
        var m = s[c];
        p += m;
        var g = cc.delayTime(m);
        u.push(g);
      }
      this.node.stopAllActions();
      this.node.runAction(cc.sequence(u));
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
        e.endListener && e.endListener();
      });
      this.node.stopAllActions();
      this.node.runAction(cc.sequence(t, o, i));
    }
  };
  _ctor.prototype.animEnd = function (e, t) {
    var o = this;
    if (!this.isPlayEndSound && (this.isPlayEndSound = true, gAudio.playSound("sound/1/bigwinend", $MJHL2_config.MJHL2_config.bundleName), "force" != t)) {
      var i = cc.scaleTo(.5, 1.24).easing(cc.easeSineOut());
      var n = cc.scaleTo(.2, 1);
      this.winCount.node.stopAllActions();
      this.winCount.node.runAction(cc.sequence(i, n));
    }
    gAudio.stopSound("sound/1/bigwin");
    if (this.curStep < this.maxStep) {
      this.curStep = this.maxStep;
      var r = this.animName[this.curStep];
      this.animNodes[0].setAnimation(0, r + "-start-eff", false);
      this.animNodes[1].setAnimation(0, r + "-start-icon", false);
      this.animNodes[0].setCompleteListener(function () {
        o.animNodes[0].setCompleteListener(null);
        o.animNodes[0].setAnimation(0, r + "-loop-eff", true);
        o.animNodes[1].setAnimation(0, r + "-loop-icon", true);
      });
    }
    this.winCount.getComponent($GoldRoll.GoldRoll).pause();
    this.winCount.string = gHelper.addThousand(this.endCount.toFixed(2));
    this.fadeAnim();
  };
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "winCount", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.MJHL2_BigWin = exp_MJHL2_BigWin;