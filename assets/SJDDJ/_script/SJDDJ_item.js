var n;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SJDDJ_item = undefined;
var $SJDDJ_config = require("SJDDJ_config");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_SJDDJ_item = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.star = null;
    t.color = null;
    t.scatterLight = null;
    t.scatterDown = null;
    t.cardFrame = null;
    t.rewardAnim = null;
    t.anims = null;
    t.cardType = -1;
    t.isGold = false;
    t.isBlur = false;
    t.onPlayHuDown = false;
    t.isShake = false;
    t.shakePos = {
      x: 0,
      y: 0
    };
    t.shakeSpace = {
      cur: 0,
      max: .045
    };
    t.shakeRange = {
      x: 2,
      y: 2
    };
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    this.reset();
  };
  _ctor.prototype.reset = function () {
    this.isShake = false;
    this.shakePos = {
      x: 0,
      y: 0
    };
    this.rewardAnim.node.active = false;
    this.color.node.active = true;
    this.setGold(false);
    this.setBlur(false);
  };
  _ctor.prototype.setType = function (e) {
    var t = $SJDDJ_config.SJDDJ_config.item_cnt;
    this.isGold = e > t;
    0 == (e %= t) && (e = $SJDDJ_config.SJDDJ_config.item_type.baida);
    this.cardType = e;
    this.hideAllAnim();
    this.setBlur(this.isBlur);
    this.setGold(this.isGold);
    if (e != $SJDDJ_config.SJDDJ_config.item_type.free) {
      this.scatterLight.node.active = false;
      this.scatterDown.node.active = false;
    }
  };
  _ctor.prototype.setGold = function (e) {
    this.isGold = e;
    this.star.node.active = e;
  };
  _ctor.prototype.setBlur = function (e) {
    this.isBlur = e;
    this.updateStar();
    this.updateColor();
  };
  _ctor.prototype.updateStar = function () {
    var e = "s_wild_frame";
    this.isBlur && (e += "_blur");
    this.star.spriteFrame = this.cardFrame.getSpriteFrame(e);
  };
  _ctor.prototype.updateColor = function () {
    var e = $SJDDJ_config.SJDDJ_config.item_frame[this.cardType];
    if (e) {
      this.isBlur && (e += "_blur");
      this.color.spriteFrame = this.cardFrame.getSpriteFrame(e);
    }
    this.color.node.active = true;
  };
  _ctor.prototype.playWin = function () {
    var e = this.anims.getChildByName("" + this.cardType);
    e.active = true;
    e.getComponent(sp.Skeleton).setCompleteListener(null);
    e.getComponent(sp.Skeleton).setAnimation(0, "win", true);
    return e;
  };
  _ctor.prototype.randomType = function (e) {
    undefined === e && (e = true);
    var t = JSON.parse(JSON.stringify($SJDDJ_config.SJDDJ_config.item_weight));
    var o = Object.keys(t);
    !e && delete t["" + $SJDDJ_config.SJDDJ_config.item_type.free];
    var n = 0;
    for (var i = 0; i < o.length; ++i) {
      n += t[s = Number(o[i])];
    }
    var r = gHelper.random(1, n);
    var a = 0;
    var l = -1;
    for (i = 0; i < o.length; ++i) {
      var s;
      if (r <= (a += t[s = Number(o[i])])) {
        l = s;
        break;
      }
    }
    this.setType(l);
    return l;
  };
  _ctor.prototype.randomTypeGold = function () {
    var e = gHelper.random(11, 18);
    this.setType(e);
    return e;
  };
  _ctor.prototype.isSpecail = function (e) {
    var t = $SJDDJ_config.SJDDJ_config.item_type;
    var o = [t.baida, t.free];
    var n = false;
    for (var i = 0; i < o.length; ++i) {
      if (e == o[i]) {
        n = true;
        break;
      }
    }
    return n;
  };
  _ctor.prototype.playDownAnim = function (e) {
    var t = this;
    if (this.cardType == $SJDDJ_config.SJDDJ_config.item_type.free) {
      this.scatterDown.node.active = true;
      this.scatterLight.node.active = true;
      this.scatterDown.setAnimation(0, "db-icon-start-qian", false);
      this.scatterDown.setCompleteListener(function () {
        t.scatterDown.setCompleteListener(null);
        t.scatterDown.setAnimation(0, "db-icon-start-loop", true);
      });
      this.scatterLight.setAnimation(0, "db-icon-start", false);
      this.onPlayHuDown = true;
      this.scatterLight.setCompleteListener(function () {
        t.onPlayHuDown = false;
        t.scatterLight.setCompleteListener(null);
        t.scatterLight.setAnimation(0, "db-icon-loop", true);
      });
      var o = this.anims.getChildByName("" + this.cardType);
      o.active = true;
      this.color.node.active = false;
      if (1 == e) {
        o.getComponent(sp.Skeleton).setAnimation(0, "fastspin_start", false);
        o.getComponent(sp.Skeleton).setCompleteListener(function () {
          o.getComponent(sp.Skeleton).setAnimation(0, "fastspin_idle", true);
        });
      } else if (2 == e) {
        o.getComponent(sp.Skeleton).setAnimation(0, "spawn", false);
        o.getComponent(sp.Skeleton).setCompleteListener(function () {
          o.getComponent(sp.Skeleton).setAnimation(0, "idle", true);
        });
      } else if (3 == e) {
        o.getComponent(sp.Skeleton).setAnimation(0, "idle", true);
      } else if (4 == e) {
        o.getComponent(sp.Skeleton).setAnimation(0, "idle", true);
        this.scatterDown.node.active = false;
        this.scatterLight.node.active = false;
      }
    }
  };
  _ctor.prototype.playWildAni = function (e) {
    if (this.cardType == $SJDDJ_config.SJDDJ_config.item_type.baida) {
      var t = this.anims.getChildByName("" + this.cardType);
      t.active = true;
      this.color.node.active = false;
      if (1 == e) {
        t.getComponent(sp.Skeleton).setAnimation(0, "spawn", false);
        t.getComponent(sp.Skeleton).setCompleteListener(function () {
          t.getComponent(sp.Skeleton).setAnimation(0, "idle", true);
        });
      } else if (2 == e) {
        t.getComponent(sp.Skeleton).setAnimation(0, "exit", false);
      } else if (3 == e) {
        t.getComponent(sp.Skeleton).setAnimation(0, "win", false);
        t.getComponent(sp.Skeleton).setCompleteListener(function () {
          t.getComponent(sp.Skeleton).setAnimation(0, "idle", true);
        });
      } else {
        4 == e && t.getComponent(sp.Skeleton).setAnimation(0, "idle", true);
      }
    }
  };
  _ctor.prototype.playRewardAnim = function (e, t) {
    var o = this;
    var n = this.playWin();
    n.stopAllActions();
    this.color.node.active = false;
    cc.Tween.stopAllByTarget(this.anims);
    cc.tween(this.anims).delay(.8).call(function () {
      gHelper.fadeTo(.3, 0, n, function () {
        n.active = false;
        n.opacity = 255;
      });
      e();
    }).start();
    var i = 1 == gHelper.random(1, 2) ? "zhongjiang-01" : "zhongjiang-02";
    this.rewardAnim.setCompleteListener(null);
    this.rewardAnim.node.active = true;
    this.rewardAnim.setAnimation(0, i, false);
    this.rewardAnim.setCompleteListener(function () {
      o.rewardAnim.setCompleteListener(null);
      t();
    });
  };
  _ctor.prototype.update = function (e) {
    if (this.isShake && (this.shakeSpace.cur += e, this.shakeSpace.cur > this.shakeSpace.max)) {
      this.shakeSpace.cur = 0;
      var t = gHelper.randomFloat(-this.shakeRange.x, this.shakeRange.x);
      var o = gHelper.randomFloat(-this.shakeRange.y, this.shakeRange.y);
      this.node.setPosition(t + this.shakePos.x, o + this.shakePos.y);
    }
  };
  _ctor.prototype.playIdle = function () {
    if (this.cardType == $SJDDJ_config.SJDDJ_config.item_type.baida || this.cardType == $SJDDJ_config.SJDDJ_config.item_type.free) {
      var e = this.anims.getChildByName("" + this.cardType);
      if (!e.active) {
        e.active = true;
        this.color.node.active = false;
        this.star.node.active = false;
        e.getComponent(sp.Skeleton).setCompleteListener(null);
        e.getComponent(sp.Skeleton).setAnimation(0, "idle", true);
        if (this.cardType == $SJDDJ_config.SJDDJ_config.item_type.free) {
          this.scatterLight.node.active = true;
          this.scatterDown.node.active = true;
          this.scatterLight.setCompleteListener(null);
          this.scatterLight.setAnimation(0, "db-icon-loop", true);
          this.scatterDown.setCompleteListener(null);
          this.scatterDown.setAnimation(0, "db-icon-start-loop", true);
        }
      }
    }
  };
  _ctor.prototype.shakeStart = function () {
    if (!this.isShake) {
      this.isShake = true;
      this.shakePos.x = this.node.x;
      this.shakePos.y = this.node.y;
      this.shakeSpace.cur = 0;
    }
  };
  _ctor.prototype.shakeStop = function () {
    if (this.isShake) {
      this.isShake = false;
      this.node.x = this.shakePos.x;
      this.node.y = this.shakePos.y;
      this.shakeSpace.cur = 0;
    }
  };
  _ctor.prototype.hideAllAnim = function () {
    for (var e = 0; e < this.anims.childrenCount; ++e) {
      this.anims.children[e].active = false;
    }
  };
  cc__decorate([ccp_property(cc.Sprite)], _ctor.prototype, "star", undefined);
  cc__decorate([ccp_property(cc.Sprite)], _ctor.prototype, "color", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "scatterLight", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "scatterDown", undefined);
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "cardFrame", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "rewardAnim", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "anims", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.SJDDJ_item = exp_SJDDJ_item;