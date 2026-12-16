var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SJCZ_item = undefined;
var $SJCZ_config = require("SJCZ_config");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_SJCZ_item = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.color = null;
    t.cardFrame = null;
    t.anims = null;
    t.rewardAnim = null;
    t.cardType = -1;
    t.isGold = false;
    t.isBlur = false;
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
    t.onPlayHuDown = false;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    this.isShake = false;
    this.rewardAnim.node.active = false;
    this.shakePos = {
      x: 0,
      y: 0
    };
    this.reset();
  };
  _ctor.prototype.reset = function () {
    this.isShake = false;
    this.color.node.active = true;
    this.shakePos = {
      x: 0,
      y: 0
    };
    this.setBlur(false);
    this.hideAllAnim();
  };
  _ctor.prototype.hideAllAnim = function () {
    for (var e = 0; e < this.anims.childrenCount; ++e) {
      this.anims.children[e].active = false;
    }
  };
  _ctor.prototype.setType = function (e, t) {
    undefined === t && (t = false);
    this.cardType = e;
    if (e != $SJCZ_config.SJCZ_config.item_type.baida && e != $SJCZ_config.SJCZ_config.item_type.free) {
      this.hideAllAnim();
    } else if (e == $SJCZ_config.SJCZ_config.item_type.free) {
      var o = $SJCZ_config.SJCZ_config.item_type.baida;
      this.anims.getChildByName("" + o).active = false;
    }
    this.updateColor();
  };
  _ctor.prototype.setBlur = function (e) {
    this.isBlur = e;
    this.updateColor();
  };
  _ctor.prototype.updateColor = function () {
    var e = $SJCZ_config.SJCZ_config.item_frame[this.cardType];
    if (e) {
      this.isBlur && (e += "_blur");
      this.color.spriteFrame = this.cardFrame.getSpriteFrame(e);
    }
    this.color.node.active = true;
    if (!(this.cardType != $SJCZ_config.SJCZ_config.item_type.free && this.cardType != $SJCZ_config.SJCZ_config.item_type.baida)) {
      this.color.node.active = false;
      this.playIdle();
    }
  };
  _ctor.prototype.randomType = function (e) {
    var t = -1;
    var o = $SJCZ_config.SJCZ_config;
    var i = gHelper.random(1, 100);
    if (i <= 5) {
      t = o.item_type.free;
      (i = gHelper.random(1, 2)) <= 1 && e > 0 && e < o.w - 1 && (t = o.item_type.baida);
    } else {
      t = gHelper.random(o.item_type.Q, o.item_type.pirate);
    }
    this.setType(t);
  };
  _ctor.prototype.playRewardAnim = function (e, t) {
    var o = this;
    this.color.node.active = false;
    var i = this.anims.getChildByName("" + this.cardType);
    i.active = true;
    i.scale = 1;
    i.getComponent(sp.Skeleton).setCompleteListener(null);
    i.getComponent(sp.Skeleton).setAnimation(0, "win", false);
    i.getComponent(sp.Skeleton).setCompleteListener(function () {
      i.getComponent(sp.Skeleton).setCompleteListener(null);
      e();
      i.active = false;
    });
    this.scheduleOnce(function () {
      o.rewardAnim.node.active = true;
      o.rewardAnim.setAnimation(0, "animation", false);
      o.rewardAnim.setCompleteListener(null);
      o.rewardAnim.setCompleteListener(function () {
        o.rewardAnim.setCompleteListener(null);
        t();
      });
    }, .1);
  };
  _ctor.prototype.playWin = function () {
    var e = this.anims.getChildByName("" + this.cardType);
    e.active = true;
    e.getComponent(sp.Skeleton).setCompleteListener(null);
    e.getComponent(sp.Skeleton).setAnimation(0, "win", true);
  };
  _ctor.prototype.playSpecial = function () {
    if (this.cardType == $SJCZ_config.SJCZ_config.item_type.baida || this.cardType == $SJCZ_config.SJCZ_config.item_type.free) {
      var e = this.anims.getChildByName("" + this.cardType);
      this.color.node.active = false;
      e.active = true;
      e.getComponent(sp.Skeleton).setCompleteListener(null);
      e.getComponent(sp.Skeleton).setAnimation(0, "spawn", false);
      e.getComponent(sp.Skeleton).setCompleteListener(function () {
        e.getComponent(sp.Skeleton).setCompleteListener(null);
        e.getComponent(sp.Skeleton).setAnimation(0, "idle", true);
      });
    }
  };
  _ctor.prototype.playCheck = function () {
    if (this.cardType == $SJCZ_config.SJCZ_config.item_type.baida || this.cardType == $SJCZ_config.SJCZ_config.item_type.free) {
      var e = this.anims.getChildByName("" + this.cardType);
      e.active = true;
      e.getComponent(sp.Skeleton).setCompleteListener(null);
      e.getComponent(sp.Skeleton).setAnimation(0, "idle", true);
    }
  };
  _ctor.prototype.playIdle = function () {
    if (this.cardType == $SJCZ_config.SJCZ_config.item_type.baida || this.cardType == $SJCZ_config.SJCZ_config.item_type.free) {
      var e = this.anims.getChildByName("" + this.cardType);
      if (!e.active) {
        e.active = true;
        e.getComponent(sp.Skeleton).setCompleteListener(null);
        e.getComponent(sp.Skeleton).setAnimation(0, "idle", true);
      }
    }
  };
  _ctor.prototype.update = function (e) {
    if (this.isShake && (this.shakeSpace.cur += e, this.shakeSpace.cur > this.shakeSpace.max)) {
      this.shakeSpace.cur = 0;
      var t = gHelper.randomFloat(-this.shakeRange.x, this.shakeRange.x);
      var o = gHelper.randomFloat(-this.shakeRange.y, this.shakeRange.y);
      this.node.setPosition(t + this.shakePos.x, o + this.shakePos.y);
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
  cc__decorate([ccp_property(cc.Sprite)], _ctor.prototype, "color", undefined);
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "cardFrame", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "anims", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "rewardAnim", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.SJCZ_item = exp_SJCZ_item;