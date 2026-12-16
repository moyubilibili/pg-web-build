var o;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SBJN_item = undefined;
var $SBJN_config = require("SBJN_config");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_SBJN_item = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.color = null;
    t.cardFrame = null;
    t.spineNode = null;
    t.aniNode = null;
    t.num = null;
    t.shineNode = null;
    t.cardType = -1;
    t.isBlur = false;
    t.wildAni = false;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    this.reset();
  };
  _ctor.prototype.reset = function () {
    this.setBlur(false);
    this.shineNode.active = false;
    this.num.node.active = false;
    this.aniNode.active = false;
    this.spineNode.active = false;
  };
  _ctor.prototype.hideAll = function () {
    this.reset();
    this.color.node.active = false;
  };
  _ctor.prototype.setType = function (e, t) {
    this.cardType = e;
    10 == e && (this.cardType = 7);
    this.wildAni = t;
    this.setBlur(this.isBlur);
    this.checkSpecail();
  };
  _ctor.prototype.setBlur = function (e) {
    this.isBlur = e;
    this.updateColor();
    e || this.checkSpecail();
  };
  _ctor.prototype.setNum = function (e) {
    var t = e;
    this.num.node.active = t;
    t && (this.num.string = e);
  };
  _ctor.prototype.updateColor = function () {
    var e = $SBJN_config.SBJN_config.item_frame[this.cardType];
    if (e) {
      if (this.isBlur) {
        e += "_blur";
        this.color.node.scale = 1.3;
        this.color.node.active = true;
        this.spineNode.active = false;
      } else {
        this.color.node.scale = .7;
      }
      this.color.spriteFrame = this.cardFrame.getSpriteFrame(e);
    }
  };
  _ctor.prototype.randomType = function () {
    var e = $SBJN_config.SBJN_config;
    var t = gHelper.random(1, e.item_cnt - 1);
    this.setType(t);
  };
  _ctor.prototype.isSpecail = function (e) {
    var t = [$SBJN_config.SBJN_config.item_type.wild];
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
    var e = this;
    var t = $SBJN_config.SBJN_config.item_type;
    var i = this.isSpecail(this.cardType);
    this.color.node.active = !i;
    if (i) {
      var o = this.cardType == t.wild;
      this.color.node.active = !o;
      if (this.wildAni) {
        this.setSpineAni("win_bg", false, function () {
          e.setSpineAni("idle base_bg", true);
        });
      } else {
        this.setSpineAni("idle base_bg", true);
      }
    } else {
      this.spineNode.active = false;
    }
  };
  _ctor.prototype.playRewardAnim = function () {
    this.color.node.active = false;
    this.setSpineAni("win_bg", true);
  };
  _ctor.prototype.playBackAni = function () {
    this.playAnimClip(this.aniNode);
    this.playAnimClip(this.aniNode.getChildByName("kuang"));
    this.playAnimClip(this.aniNode.getChildByName("circle"), true);
  };
  _ctor.prototype.playShineAni = function () {
    this.shineNode.active = true;
    this.playAnimClip(this.shineNode);
  };
  _ctor.prototype.playLineAni = function (e) {
    var t = this;
    undefined === e && (e = 0);
    if (e > 0) {
      this.num.node.active = true;
      this.num.string = "" + e.toFixed(2);
    } else {
      this.num.node.active = false;
    }
    this.aniNode.active = true;
    this.playAnimClip(this.aniNode);
    this.playAnimClip(this.aniNode.children[1], true);
    this.playAnimClip(this.aniNode.children[3], true);
    if (this.cardType == $SBJN_config.SBJN_config.item_type.wild) {
      this.node.scale = 1;
      var i = cc.scaleTo(.5, 1.1).easing(cc.easeOut(1));
      var o = cc.callFunc(function () {
        t.setSpineAni("win", false, function () {
          t.setSpineAni("idle base", false);
        });
      });
      this.node.runAction(cc.spawn(i, o));
    } else {
      this.setSpineAni("win_bg", false, function () {
        t.setSpineAni("win_bg", false);
      });
    }
  };
  _ctor.prototype.playCollectAni = function () {
    var e = this;
    var t = cc.scaleTo(.15, 1.2);
    var i = cc.callFunc(function () {
      e.setSpineAni("spawn", false);
    });
    var o = cc.scaleTo(.15, 1).easing(cc.easeBackOut());
    this.node.runAction(cc.sequence(t, i, o));
  };
  _ctor.prototype.setSpineAni = function (e, t, i) {
    var o = this;
    this.spineNode.active = true;
    var n = $SBJN_config.SBJN_config.item_spine_path[this.cardType];
    $SBJN_config.SBJN_config.bundle.load(n, sp.SkeletonData, function (n, c) {
      if (n) {
        console.error("加载资源失败：", n);
      } else {
        var l = o.spineNode.getComponent(sp.Skeleton);
        l.skeletonData = c;
        l.setAnimation(0, e, t);
        t || l.setCompleteListener(function () {
          l.setCompleteListener(null);
          i && i();
        });
      }
    });
  };
  _ctor.prototype.playAnimClip = function (e, t) {
    e.getComponent(cc.Animation).play().wrapMode = t ? cc.WrapMode.Loop : cc.WrapMode.Normal;
  };
  cc__decorate([ccp_property(cc.Sprite)], _ctor.prototype, "color", undefined);
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "cardFrame", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "spineNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "aniNode", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "num", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "shineNode", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.SBJN_item = exp_SBJN_item;