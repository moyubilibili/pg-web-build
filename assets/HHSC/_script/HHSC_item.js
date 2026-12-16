var o;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.HHSC_item = undefined;
var $HHSC_config = require("HHSC_config");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_HHSC_item = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.color = null;
    t.spineNode = null;
    t.cardFrame = null;
    t.rewardAnim = null;
    t.rewardAnim2 = null;
    t.rewardAnim3 = null;
    t.num = null;
    t.cardType = -1;
    t.isGold = false;
    t.isBlur = false;
    t.onPlayHuDown = false;
    t.bundle = null;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    this.num.node.active = false;
    this.spineNode.active = false;
    this.rewardAnim.node.active = false;
    this.rewardAnim2.node.active = false;
    this.rewardAnim3.node.active = false;
    this.reset();
  };
  _ctor.prototype.reset = function () {
    this.setBlur(false);
  };
  _ctor.prototype.setType = function (e) {
    this.cardType = e;
    this.spineNode.active = false;
    this.rewardAnim.node.active = false;
    this.rewardAnim2.node.active = false;
    this.rewardAnim3.node.active = false;
    if (0 == e) {
      this.color.node.active = false;
    } else {
      this.setBlur(this.isBlur);
      this.checkSpecail();
    }
  };
  _ctor.prototype.setBlur = function (e) {
    this.isBlur = e;
    this.updateColor();
    this.checkSpecail();
  };
  _ctor.prototype.updateColor = function () {
    var e = $HHSC_config.HHSC_config.item_frame[this.cardType];
    if (e) {
      this.isBlur && (e += "_blur");
      this.color.spriteFrame = this.cardFrame.getSpriteFrame(e);
    }
  };
  _ctor.prototype.randomType = function () {
    var e = $HHSC_config.HHSC_config;
    var t = gHelper.random(1, e.item_cnt - 1);
    this.setType(t);
  };
  _ctor.prototype.isSpecail = function (e) {
    var t = [$HHSC_config.HHSC_config.item_type.baida];
    var i = false;
    for (var o = 0; o < t.length; ++o) {
      if (e == t[o]) {
        i = true;
        break;
      }
    }
    return i;
  };
  _ctor.prototype.checkSpecail = function () {
    $HHSC_config.HHSC_config.item_type;
    var e = this.isSpecail(this.cardType);
    this.color.node.active = !e;
    this.spineNode.active = false;
    e && this.setSpineAni("idle", true);
  };
  _ctor.prototype.setSpineAni = function (e, t, i) {
    var o = this;
    this.spineNode.active = true;
    var n = $HHSC_config.HHSC_config.item_spine_path[this.cardType];
    $HHSC_config.HHSC_config.bundle.load(n, sp.SkeletonData, function (n, r) {
      if (n) {
        console.error("加载资源失败：", n);
      } else {
        var c = o.spineNode.getComponent(sp.Skeleton);
        c.skeletonData = r;
        c.setAnimation(0, e, t);
        t || c.setCompleteListener(function () {
          c.setCompleteListener(null);
          i && i();
        });
      }
    });
  };
  _ctor.prototype.playRewardAnim = function (e) {
    var t = this;
    undefined === e && (e = 0);
    e > 0 && (this.num.string = "" + e.toFixed(2));
    this.num.node.active = e > 0;
    this.color.node.active = false;
    this.rewardAnim.node.active = true;
    this.rewardAnim3.node.active = true;
    this.rewardAnim2.node.active = false;
    this.rewardAnim.setAnimation(0, "animation", true);
    this.rewardAnim3.setAnimation(0, "animation", false);
    this.setSpineAni("win", false, function () {
      if (t.cardType == $HHSC_config.HHSC_config.item_type.baida) {
        t.setSpineAni("idle", true);
      } else {
        t.setSpineAni("win_idle", true);
      }
    });
  };
  _ctor.prototype.playWinAnim = function () {
    this.color.node.active = false;
    this.rewardAnim.node.active = false;
    this.rewardAnim3.node.active = false;
    this.rewardAnim2.node.active = false;
    if (this.cardType == $HHSC_config.HHSC_config.item_type.baida) {
      this.setSpineAni("idle", true);
    } else {
      this.setSpineAni("win_idle", true);
    }
  };
  _ctor.prototype.playFuAnim = function () {
    var e = this;
    this.color.node.active = false;
    this.rewardAnim.node.active = false;
    this.rewardAnim3.node.active = false;
    this.rewardAnim2.node.active = true;
    this.rewardAnim2.setAnimation(0, "big_in", false);
    this.rewardAnim2.setCompleteListener(function () {
      e.rewardAnim2.setCompleteListener(null);
      e.rewardAnim2.setAnimation(0, "big_idle", true);
    });
    this.setSpineAni("spawn", false);
  };
  cc__decorate([ccp_property(cc.Sprite)], _ctor.prototype, "color", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "spineNode", undefined);
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "cardFrame", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "rewardAnim", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "rewardAnim2", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "rewardAnim3", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "num", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.HHSC_item = exp_HHSC_item;