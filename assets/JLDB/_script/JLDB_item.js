var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.JLDB_item = undefined;
var $JLDB_config = require("JLDB_config");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_JLDB_item = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.color = null;
    t.shadowNode = null;
    t.spineNode = null;
    t.cardFrame = null;
    t.rewardAnim = null;
    t.numNode = null;
    t.flyAni = null;
    t.cardType = -1;
    t.isBlur = false;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    this.spineNode.active = false;
    this.numNode.active = false;
    this.rewardAnim.node.active = false;
    this.reset();
  };
  _ctor.prototype.reset = function () {
    this.flyAni.node.active = false;
    this.color.node.active = true;
    this.numNode.active = false;
    this.spineNode.active = false;
    this.rewardAnim.node.active = false;
    this.setBlur(false);
  };
  _ctor.prototype.setType = function (e) {
    this.cardType = e;
    this.setBlur(this.isBlur);
  };
  _ctor.prototype.setBlur = function (e) {
    this.isBlur = e;
    this.updateColor();
  };
  _ctor.prototype.updateColor = function () {
    var e = $JLDB_config.JLDB_config.item_frame[this.cardType];
    if (e) {
      this.isBlur && (e += "_blur");
      this.color.spriteFrame = this.cardFrame.getSpriteFrame(e);
    }
  };
  _ctor.prototype.randomType = function () {
    var e = $JLDB_config.JLDB_config;
    var t = gHelper.random(1, e.item_cnt - 1);
    this.setType(t);
  };
  _ctor.prototype.isSpecail = function (e) {
    var t = [$JLDB_config.JLDB_config.item_type.baida];
    var o = false;
    for (var i = 0; i < t.length; ++i) {
      if (e == t[i]) {
        o = true;
        break;
      }
    }
    return o;
  };
  _ctor.prototype.checkSpecail = function () {
    $JLDB_config.JLDB_config.item_type;
    var e = this.isSpecail(this.cardType);
    this.color.node.active = !e;
    this.spineNode.active = false;
    e && this.setSpineAni("idle", true);
  };
  _ctor.prototype.setSpineAni = function (e, t, o) {
    var i = this;
    this.spineNode.active = true;
    this.spineNode.active = true;
    var n = $JLDB_config.JLDB_config.item_spine_path[this.cardType];
    $JLDB_config.JLDB_config.bundle.load(n, sp.SkeletonData, function (n, l) {
      if (n) {
        console.error("加载资源失败：", n);
      } else {
        var r = i.spineNode.getComponent(sp.Skeleton);
        r.skeletonData = l;
        r.setAnimation(0, e, t);
        t || r.setCompleteListener(function () {
          r.setCompleteListener(null);
          o && o();
        });
      }
    });
  };
  _ctor.prototype.setWildColor = function (e) {
    var t = this.spineNode;
    t && (t.color = e);
  };
  _ctor.prototype.showIdle = function () {
    this.numNode.active = false;
    this.rewardAnim.node.active = false;
  };
  _ctor.prototype.playWildDownAnim = function (e) {
    var t = this;
    if (1 == e) {
      this.color.node.active = false;
      this.setSpineAni("spawn", false, function () {
        t.setSpineAni("idle", true);
      });
    } else if (2 == e) {
      this.color.node.active = false;
      this.setSpineAni("idle", true);
    } else {
      3 == e && this.setSpineAni("win_idle", false, function () {});
    }
  };
  _ctor.prototype.playLineAni = function (e) {
    var t = this;
    undefined === e && (e = 0);
    if (e > 0) {
      this.numNode.active = true;
      this.numNode.getChildByName("num").getComponent(cc.Label).string = "" + e.toFixed(2);
    } else {
      this.numNode.active = false;
    }
    this.color.node.active = false;
    this.rewardAnim.node.active = true;
    this.rewardAnim.setAnimation(0, "icon-win-eff", false);
    this.rewardAnim.setCompleteListener(function () {
      t.rewardAnim.setCompleteListener(null);
      t.rewardAnim.setAnimation(0, "icon-win-loop-eff", true);
    });
    this.setSpineAni("win", false, function () {
      t.setSpineAni("win_idle", true);
    });
  };
  _ctor.prototype.playCollectAni = function () {
    var e = this;
    this.color.node.active = false;
    this.setSpineAni("spawn", false, function () {
      e.setSpineAni("idle", true);
    });
    var t = cc.scaleTo(.2, 1.2);
    var o = cc.scaleTo(.1, 1);
    this.node.runAction(cc.sequence(t, o));
    this.flyAni.node.active = true;
    this.flyAni.setAnimation(0, "animation", false);
    this.flyAni.setCompleteListener(function () {
      e.flyAni.setCompleteListener(null);
      e.flyAni.node.active = false;
    });
  };
  _ctor.prototype.playCheck = function () {
    this.color.node.active = false;
    this.setSpineAni("win_idle", true);
  };
  cc__decorate([ccp_property(cc.Sprite)], _ctor.prototype, "color", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "shadowNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "spineNode", undefined);
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "cardFrame", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "rewardAnim", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "numNode", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "flyAni", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.JLDB_item = exp_JLDB_item;