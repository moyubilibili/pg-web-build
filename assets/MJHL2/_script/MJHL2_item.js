var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.MJHL2_item = undefined;
var $MJHL2_config = require("MJHL2_config");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_MJHL2_item = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.bg = null;
    t.color = null;
    t.yuanbao = null;
    t.cardFrame = null;
    t.anim = null;
    t.remove_anim = null;
    t.commonAnim = null;
    t.rewardAnim = null;
    t.removeIcon = null;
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
    this.remove_anim.node.active = false;
    this.anim.node.active = false;
    this.isShake = false;
    this.commonAnim.node.active = false;
    this.rewardAnim.node.active = false;
    this.shakePos = {
      x: 0,
      y: 0
    };
    this.reset();
  };
  _ctor.prototype.reset = function () {
    this.isShake = false;
    this.shakePos = {
      x: 0,
      y: 0
    };
    this.setGold(false);
    this.setBlur(false);
  };
  _ctor.prototype.setType = function (e) {
    var t = $MJHL2_config.MJHL2_config.item_cnt;
    this.setGold(e > t);
    e %= 100;
    this.cardType = e;
    this.setBlur(this.isBlur);
    this.setGold(this.isGold);
    this.checkSpecail();
  };
  _ctor.prototype.setGold = function (e) {
    this.isGold = e;
    this.updateBg();
    this.yuanbao.active = e && !this.isSpecail(this.cardType);
  };
  _ctor.prototype.setBlur = function (e) {
    this.isBlur = e;
    this.updateBg();
    this.updateColor();
    this.checkSpecail();
  };
  _ctor.prototype.updateBg = function () {
    var e = this.isGold ? "symbol_base_gold" : "symbol_base_white";
    this.isBlur && (e += "_blur");
    this.bg.spriteFrame = this.cardFrame.getSpriteFrame(e);
  };
  _ctor.prototype.updateColor = function () {
    var e = $MJHL2_config.MJHL2_config.item_frame[this.cardType];
    if (e) {
      this.isBlur && (e += "_blur");
      this.color.spriteFrame = this.cardFrame.getSpriteFrame(e);
    }
  };
  _ctor.prototype.randomType = function () {
    $MJHL2_config.MJHL2_config;
    var e = gHelper.random(1, 9);
    var t = gHelper.random(0, 60);
    if (1 == t) {
      e = 10;
    } else {
      1 == (t = gHelper.random(0, 50)) && (e += 100);
    }
    this.setType(e);
    return e;
  };
  _ctor.prototype.randomTypeGold = function () {
    var e = gHelper.random(101, 109);
    this.setType(e);
    return e;
  };
  _ctor.prototype.isSpecail = function (e) {
    var t = $MJHL2_config.MJHL2_config.item_type;
    var o = [t.baida, t.free];
    var i = false;
    for (var n = 0; n < o.length; ++n) {
      if (e == o[n]) {
        i = true;
        break;
      }
    }
    return i;
  };
  _ctor.prototype.checkSpecail = function () {
    var e = $MJHL2_config.MJHL2_config.item_type;
    var t = this.isSpecail(this.cardType);
    this.bg.node.active = !t;
    this.color.node.active = !t;
    this.yuanbao.active = !t && this.isGold;
    this.commonAnim.node.active = t;
    this.anim.node.active = false;
    this.remove_anim.node.active = false;
    if (t) {
      this.commonAnim.setAnimation(0, "com_idle", true);
      var o = this.cardType == e.free;
      this.color.node.active = !o;
      if (o) {
        this.anim.node.active = true;
        var i = this.isBlur ? "hu_idle_blur" : "hu_idle";
        this.isBlur && (this.onPlayHuDown = false);
        this.onPlayHuDown || this.anim.setAnimation(0, i, true);
      }
    }
  };
  _ctor.prototype.playHuDownAnim = function () {
    var e = this;
    if (this.cardType == $MJHL2_config.MJHL2_config.item_type.free) {
      this.anim.setAnimation(0, "hu_luoxia", false);
      this.onPlayHuDown = true;
      this.anim.setCompleteListener(function () {
        e.onPlayHuDown = false;
        e.anim.setCompleteListener(null);
        e.anim.setAnimation(0, "hu_idle", true);
      });
    }
  };
  _ctor.prototype.playRewardAnim = function (e, t) {
    var o = this;
    this.rewardAnim.node.active = true;
    var i = 1 == e ? "com_zhongjiang" : "com_zhongjiang2";
    this.rewardAnim.setAnimation(0, i, false);
    if (1 == e) {
      this.rewardAnim.setCompleteListener(function () {
        o.rewardAnim.setCompleteListener(null);
        t && t(e);
      });
    } else if (2 == e) {
      var n = cc.delayTime(1);
      var r = cc.callFunc(function () {
        t && t(e);
      });
      this.rewardAnim.node.runAction(cc.sequence(n, r));
    }
  };
  _ctor.prototype.playRemoveAnim = function (e) {
    var t = this;
    var o = this.isGold ? "mj_jinse_xiaoshi" : "mj_lvse_xiaoshi";
    var i = this.cardType == $MJHL2_config.MJHL2_config.item_type.baida;
    if (i) {
      o = "baida_xiaoshi";
      this.removeIcon.node.active = false;
    } else {
      this.removeIcon.node.active = true;
      var n = cc.delayTime(.2);
      var r = cc.callFunc(function () {
        t.removeIcon.node.active = false;
      });
      this.removeIcon.node.runAction(cc.sequence(n, r));
    }
    this.remove_anim.setAnimation(0, o, false);
    this.remove_anim.setCompleteListener(function () {
      t.remove_anim.setCompleteListener(null);
      e && e();
    });
    this.remove_anim.node.active = true;
    this.bg.node.active = false;
    this.color.node.active = false;
    this.yuanbao.active = false;
    if (!i) {
      var l = $MJHL2_config.MJHL2_config.item_frame[this.cardType];
      var c = this.cardFrame.getSpriteFrame(l);
      this.removeIcon.spriteFrame = c;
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
  cc__decorate([ccp_property(cc.Sprite)], _ctor.prototype, "bg", undefined);
  cc__decorate([ccp_property(cc.Sprite)], _ctor.prototype, "color", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "yuanbao", undefined);
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "cardFrame", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "anim", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "remove_anim", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "commonAnim", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "rewardAnim", undefined);
  cc__decorate([ccp_property(cc.Sprite)], _ctor.prototype, "removeIcon", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.MJHL2_item = exp_MJHL2_item;