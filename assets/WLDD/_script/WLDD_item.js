var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.WLDD_item = undefined;
var $WLDD_config = require("WLDD_config");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_WLDD_item = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.color = null;
    t.di = null;
    t.spineNode = null;
    t.cardFrame = null;
    t.rewardAnim = null;
    t.removeAnim = null;
    t.wildChangeAnim = null;
    t.cardType = -1;
    t.isGold = false;
    t.isBlur = false;
    t.onPlayHuDown = false;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    this.spineNode.active = false;
    this.rewardAnim.node.active = false;
    this.removeAnim.node.active = false;
    this.wildChangeAnim.node.active = false;
    this.reset();
  };
  _ctor.prototype.reset = function () {
    this.spineNode.active = false;
    this.setGold(false);
    this.setBlur(false);
  };
  _ctor.prototype.setType = function (e) {
    this.setGold(e > $WLDD_config.WLDD_config.item_cnt);
    e > 100 && (e %= 100);
    0 == e && (e = $WLDD_config.WLDD_config.item_type.baida);
    this.cardType = e;
    this.setBlur(this.isBlur);
    this.setGold(this.isGold);
    this.checkSpecail();
  };
  _ctor.prototype.setGold = function (e) {
    this.isGold = e;
    this.di.active = e && !this.isSpecail(this.cardType);
  };
  _ctor.prototype.setBlur = function (e) {
    this.isBlur = e;
    this.updateColor();
    this.checkSpecail();
  };
  _ctor.prototype.updateColor = function () {
    var e = $WLDD_config.WLDD_config.item_frame[this.cardType];
    if (e) {
      if (this.isBlur) {
        e += "_blur";
        this.color.node.scale = 1.4;
      } else {
        this.color.node.scale = 1;
      }
      this.color.spriteFrame = this.cardFrame.getSpriteFrame(e);
    }
  };
  _ctor.prototype.randomType = function () {
    var e = $WLDD_config.WLDD_config;
    var t = gHelper.random(1, e.item_cnt - 1);
    this.setType(t);
  };
  _ctor.prototype.isSpecail = function (e) {
    var t = $WLDD_config.WLDD_config.item_type;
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
    var e = $WLDD_config.WLDD_config.item_type;
    var t = this.isSpecail(this.cardType);
    this.color.node.active = !t;
    this.di.active = !t && this.isGold;
    this.spineNode.active = false;
    if (t) {
      if (this.cardType == e.free) {
        this.isBlur && (this.onPlayHuDown = false);
        this.onPlayHuDown || this.setSpineAni("idle", true);
      } else {
        this.setSpineAni("idle", true);
      }
    }
  };
  _ctor.prototype.setSpineAni = function (e, t, o) {
    var i = this;
    if (this.isSpecail(this.cardType)) {
      this.spineNode.scale = .48;
    } else {
      this.spineNode.scale = 1.4;
    }
    this.spineNode.active = true;
    var n = $WLDD_config.WLDD_config.item_spine_path[this.cardType];
    $WLDD_config.WLDD_config.bundle.load(n, sp.SkeletonData, function (n, r) {
      if (n) {
        console.error("加载资源失败：", n);
      } else {
        var l = i.spineNode.getComponent(sp.Skeleton);
        l.skeletonData = r;
        l.setAnimation(0, e, t);
        t || l.setCompleteListener(function () {
          l.setCompleteListener(null);
          o && o();
        });
      }
    });
  };
  _ctor.prototype.playWildDownAnim = function (e) {
    var t = this;
    if (this.cardType == $WLDD_config.WLDD_config.item_type.free) {
      if (1 == e) {
        this.setSpineAni("fastspin_idle", true);
      } else if (2 == e) {
        this.setSpineAni("spawn", false, function () {
          t.onPlayHuDown = false;
        });
      } else {
        3 == e && this.setSpineAni("win_idle", false, function () {
          t.onPlayHuDown = false;
        });
      }
    }
  };
  _ctor.prototype.playWildChangeAnim = function () {
    var e = this;
    this.wildChangeAnim.node.active = true;
    this.wildChangeAnim.setAnimation(0, "animation", false);
    this.wildChangeAnim.setCompleteListener(function () {
      e.wildChangeAnim.setCompleteListener(null);
      e.wildChangeAnim.node.active = false;
    });
  };
  _ctor.prototype.playRewardAnim = function (e, t) {
    var o = this;
    if (1 == e) {
      var i = $WLDD_config.WLDD_config.item_winName[this.cardType];
      this.color.node.active = false;
      this.setSpineAni(i, false);
      this.rewardAnim.node.active = true;
      this.rewardAnim.setAnimation(0, "animation", false);
      this.rewardAnim.setCompleteListener(function () {
        o.rewardAnim.setCompleteListener(null);
        o.rewardAnim.node.active = false;
        t && t(e);
      });
    } else if (2 == e) {
      this.spineNode.active = false;
      this.color.node.active = false;
      this.di.active = false;
      this.removeAnim.node.active = true;
      this.removeAnim.setAnimation(0, "animation2", false);
      this.removeAnim.setCompleteListener(function () {
        o.removeAnim.setCompleteListener(null);
        o.removeAnim.node.active = false;
        t && t(e);
      });
    }
  };
  cc__decorate([ccp_property(cc.Sprite)], _ctor.prototype, "color", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "di", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "spineNode", undefined);
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "cardFrame", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "rewardAnim", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "removeAnim", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "wildChangeAnim", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.WLDD_item = exp_WLDD_item;