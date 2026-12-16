var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SJNW_item = undefined;
var $SJNW_config = require("SJNW_config");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_SJNW_item = function (e) {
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
  _ctor.prototype.setType = function (e) {
    this.cardType = e;
    e != $SJNW_config.SJNW_config.item_type.baida && e != $SJNW_config.SJNW_config.item_type.free && this.hideAllAnim();
    this.updateColor();
  };
  _ctor.prototype.setBlur = function (e) {
    this.isBlur = e;
    this.updateColor();
  };
  _ctor.prototype.updateColor = function () {
    var e = $SJNW_config.SJNW_config.item_frame[this.cardType];
    if (e) {
      this.isBlur && (e += "_blur");
      this.color.spriteFrame = this.cardFrame.getSpriteFrame(e);
    }
    this.color.node.active = true;
  };
  _ctor.prototype.randomType = function () {
    var e = -1;
    var t = $SJNW_config.SJNW_config;
    var o = gHelper.random(1, 100);
    if (o <= 5) {
      e = t.item_type.free;
      (o = gHelper.random(1, 2)) <= 1 && (e = t.item_type.baida);
    } else {
      e = gHelper.random(t.item_type.woman, t.item_type.Q);
    }
    this.setType(e);
  };
  _ctor.prototype.playRewardAnim = function (e, t) {
    var o = this;
    this.color.node.active = false;
    var i = this.anims.getChildByName("" + this.cardType);
    i.active = true;
    i.getComponent(sp.Skeleton).setCompleteListener(null);
    i.getComponent(sp.Skeleton).setAnimation(0, "win", true);
    this.rewardAnim.node.active = true;
    this.rewardAnim.setAnimation(0, "icon_zhongjiang", false);
    cc.Tween.stopAllByTarget(this.anims);
    cc.tween(this.anims).delay(.65).call(function () {
      i.active = false;
      e();
    }).start();
    this.rewardAnim.setCompleteListener(null);
    this.rewardAnim.setCompleteListener(function () {
      o.rewardAnim.setCompleteListener(null);
      t();
    });
  };
  _ctor.prototype.playWin = function () {
    var e = this.anims.getChildByName("" + this.cardType);
    e.active = true;
    e.getComponent(sp.Skeleton).setCompleteListener(null);
    e.getComponent(sp.Skeleton).setAnimation(0, "win", true);
  };
  _ctor.prototype.playSpecial = function () {
    if (this.cardType == $SJNW_config.SJNW_config.item_type.baida || this.cardType == $SJNW_config.SJNW_config.item_type.free) {
      this.hideAllAnim();
      var e = this.anims.getChildByName("" + this.cardType);
      if (!e.active) {
        e.active = true;
        var t = this.cardType == $SJNW_config.SJNW_config.item_type.baida ? "symWild" : "symScatter";
        gAudio.playSound("sound/" + t, "SJNW");
        e.getComponent(sp.Skeleton).setCompleteListener(null);
        e.getComponent(sp.Skeleton).setAnimation(0, "spawn", false);
        e.getComponent(sp.Skeleton).setCompleteListener(function () {
          e.getComponent(sp.Skeleton).setCompleteListener(null);
          e.getComponent(sp.Skeleton).setAnimation(0, "idle", true);
        });
      }
    }
  };
  _ctor.prototype.playCheck = function () {
    var e = this.anims.getChildByName("" + this.cardType);
    e.active = true;
    var t = "win";
    this.cardType != $SJNW_config.SJNW_config.item_type.baida && this.cardType != $SJNW_config.SJNW_config.item_type.free || (t = "idle");
    e.getComponent(sp.Skeleton).setCompleteListener(null);
    e.getComponent(sp.Skeleton).setAnimation(0, t, true);
  };
  _ctor.prototype.playIdle = function () {
    if (this.cardType == $SJNW_config.SJNW_config.item_type.baida || this.cardType == $SJNW_config.SJNW_config.item_type.free) {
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
exports.SJNW_item = exp_SJNW_item;