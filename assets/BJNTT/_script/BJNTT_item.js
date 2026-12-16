var o;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.BJNTT_item = undefined;
var $BJNTT_config = require("BJNTT_config");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_BJNTT_item = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.color = null;
    t.cardFrame = null;
    t.specialCardFrame = null;
    t.spineNode = null;
    t.specialSpineNode = null;
    t.numNode = null;
    t.bg1 = null;
    t.bg2 = null;
    t.bg3 = null;
    t.aniNode = null;
    t.aniNode2 = null;
    t.wildFrame1 = null;
    t.wildFrame2 = null;
    t.light1 = null;
    t.light2 = null;
    t.cardType = -1;
    t.isBlur = false;
    t.lineindex = 0;
    t.count = 0;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    this.reset();
  };
  _ctor.prototype.reset = function () {
    this.setBlur(false);
    this.numNode.active = false;
    this.spineNode.active = false;
    this.bg1.active = false;
    this.bg2.active = false;
    this.bg3.active = false;
    this.aniNode.active = false;
    this.aniNode2.active = false;
    this.wildFrame1.active = false;
    this.wildFrame2.active = false;
    this.light1.active = false;
    this.light2.active = false;
    this.specialSpineNode.active = false;
  };
  _ctor.prototype.setType = function (e, t, i, o, n) {
    undefined === t && (t = false);
    undefined === i && (i = false);
    undefined === o && (o = 0);
    undefined === n && (n = 0);
    var c = $BJNTT_config.BJNTT_config.item_type;
    this.reset();
    this.cardType = e;
    this.lineindex = o;
    this.count = n;
    if (this.cardType == c.duobao) {
      this.node.zIndex = 99;
    } else {
      this.node.zIndex = 1;
    }
    if (e == c.wild) {
      if (t) {
        this.color.node.active = false;
        var r = $BJNTT_config.BJNTT_config.item_frame[c.wild];
        if (i) {
          this.wildFrame1.active = true;
          this.wildFrame1.getComponent(cc.Sprite).spriteFrame = this.specialCardFrame.getSpriteFrame(r + (o + 1));
        } else {
          this.wildFrame2.y = 150 * (n - 1) - 544;
          this.wildFrame2.active = true;
          this.wildFrame2.getComponent(cc.Sprite).spriteFrame = this.specialCardFrame.getSpriteFrame(r + (o + 1));
        }
        this.node.zIndex = 98;
      } else {
        this.color.node.active = true;
        var a = gHelper.random(1, 10);
        r = $BJNTT_config.BJNTT_config.item_frame[a];
        if (this.isBlur) {
          r += "_blur";
          this.color.node.scale = 1.32;
        } else {
          this.color.node.scale = 1;
        }
        this.color.spriteFrame = this.cardFrame.getSpriteFrame(r);
        this.node.zIndex = 1;
      }
    } else {
      this.setBlur(this.isBlur);
      this.checkSpecail();
    }
  };
  _ctor.prototype.setBlur = function (e) {
    var t = $BJNTT_config.BJNTT_config.item_type;
    if (this.cardType != t.wild) {
      this.isBlur = e;
      this.updateColor();
      e || this.checkSpecail();
    }
  };
  _ctor.prototype.setNum = function (e) {
    var t = e;
    this.numNode.active = t;
    t && (this.numNode.getChildByName("num").getComponent(cc.Label).string = e);
  };
  _ctor.prototype.updateColor = function () {
    var e = $BJNTT_config.BJNTT_config.item_type;
    var t = $BJNTT_config.BJNTT_config.item_frame[this.cardType];
    if (t) {
      if (this.isBlur) {
        t += "_blur";
        this.color.node.active = true;
        this.spineNode.active = false;
        this.specialSpineNode.active = false;
        this.color.node.scale = 1.32;
      } else {
        this.color.node.scale = 1;
      }
      if (this.cardType == e.wild) {
        this.color.node.active = false;
      } else {
        this.color.spriteFrame = this.cardFrame.getSpriteFrame(t);
      }
    }
  };
  _ctor.prototype.randomType = function () {
    var e = $BJNTT_config.BJNTT_config;
    var t = gHelper.random(0, e.item_cnt - 1);
    t != e.item_type.wild && t != e.item_type.duobao || (t = gHelper.random(0, e.item_cnt - 1));
    this.setType(t);
  };
  _ctor.prototype.isSpecail = function (e) {
    var t = [$BJNTT_config.BJNTT_config.item_type.duobao];
    var i = false;
    for (var o = 0; o < t.length; ++o) {
      if (e == t[o]) {
        i = true;
        break;
      }
    }
    return i;
  };
  _ctor.prototype.checkSpecail = function (e) {
    undefined === e && (e = true);
    var t = $BJNTT_config.BJNTT_config.item_type;
    var i = this.isSpecail(this.cardType);
    this.color.node.active = !i;
    if (i) {
      if (this.cardType == t.duobao) {
        this.setSpineAni("idle", e);
      } else {
        this.setSpecialAni(this.lineindex, this.count, "idle", e);
      }
    } else {
      this.spineNode.active = false;
      this.specialSpineNode.active = false;
    }
    this.cardType == t.wild && (this.color.node.active = false);
  };
  _ctor.prototype.playLineAni = function (e) {
    var t = this;
    undefined === e && (e = 0);
    var i = $BJNTT_config.BJNTT_config.item_type;
    if (this.cardType != i.wild) {
      this.reset();
      if (e > 0) {
        this.numNode.active = true;
        this.numNode.opacity = 0;
        this.numNode.y = -50;
        var o = cc.fadeTo(.3, 255);
        this.numNode.runAction(o);
        this.numNode.getChildByName("num").getComponent(cc.Label).string = "" + e.toFixed(2);
      } else {
        this.numNode.active = false;
      }
      if (this.cardType >= i.coin10 && this.cardType <= i.coinA) {
        this.color.node.active = true;
        var n = cc.scaleTo(.2, 1.1);
        var c = cc.scaleTo(.2, 1);
        this.color.node.runAction(cc.sequence(n, c));
      } else {
        this.color.node.active = false;
        this.setSpineAni("win", true);
      }
      this.bg1.active = true;
      this.bg1.opacity = 0;
      var r = cc.fadeTo(.3, 255);
      this.bg1.runAction(r);
      this.aniNode.active = true;
      this.aniNode2.active = true;
      this.playAnimClip(this.aniNode);
      this.playAnimClip(this.aniNode2);
      var a = cc.delayTime(1);
      var s = cc.callFunc(function () {
        t.aniNode.active = false;
        t.aniNode2.active = false;
      });
      this.node.runAction(cc.sequence(a, s));
    }
  };
  _ctor.prototype.playLineAniWild = function (e, t, i, o) {
    var n = this;
    undefined === i && (i = false);
    undefined === o && (o = 0);
    if (o > 0 && !i) {
      this.color.node.active = false;
      this.numNode.active = true;
      this.numNode.opacity = 0;
      var c = cc.fadeTo(.3, 255);
      this.numNode.runAction(c);
      this.numNode.getChildByName("num").getComponent(cc.Label).string = "" + o.toFixed(2);
    } else {
      this.numNode.active = false;
      this.playWildAni(e, t);
      if (i) {
        this.color.node.active = false;
        this.numNode.active = true;
        this.numNode.opacity = 0;
        c = cc.fadeTo(.3, 255);
        this.numNode.runAction(c);
        this.numNode.getChildByName("num").getComponent(cc.Label).string = "" + o.toFixed(2);
      }
      if (e > 5) {
        this.bg3.y = 150 * (t - 1) - 225;
        this.bg3.active = true;
        this.bg3.opacity = 0;
        c = cc.fadeTo(.3, 255);
        var l = cc.callFunc(function () {
          n.playAnimClip(n.bg3.children[0]);
          n.playAnimClip(n.bg3.children[1]);
          n.playAnimClip(n.bg3.children[2]);
        });
        this.bg3.runAction(cc.sequence(c, l));
      } else {
        this.bg2.active = true;
        this.bg2.opacity = 0;
        c = cc.fadeTo(.3, 255);
        l = cc.callFunc(function () {
          n.playAnimClip(n.bg2.children[0]);
          n.playAnimClip(n.bg2.children[1]);
          n.playAnimClip(n.bg2.children[2]);
        });
        this.bg2.runAction(cc.sequence(c, l));
      }
    }
  };
  _ctor.prototype.playWinAni = function () {
    var e = this;
    this.reset();
    var t = $BJNTT_config.BJNTT_config.item_type;
    if (this.cardType < t.maojin) {
      this.color.node.active = true;
    } else {
      this.color.node.active = false;
      if (this.cardType == t.duobao) {
        this.setSpineAni("spawn", false, function () {
          e.setSpineAni("idle", true);
        });
      } else {
        this.setSpineAni("win", true);
      }
    }
  };
  _ctor.prototype.playWildAni = function (e, t) {
    var i = this;
    this.reset();
    this.color.node.active = false;
    this.setSpecialAni(e, t, "win", false, function () {
      i.setSpecialAni(e, t, "idle", true);
    });
  };
  _ctor.prototype.playWildDownAnim = function (e) {
    var t = this;
    if (this.cardType == $BJNTT_config.BJNTT_config.item_type.duobao) {
      this.light1.stopAllActions();
      this.light2.stopAllActions();
      this.light1.active = false;
      this.light2.active = false;
      if (1 == e) {
        this.setSpineAni("spawn", false, function () {
          t.setSpineAni("idle", true);
        });
        this.light1.active = true;
        this.light2.active = true;
        var i = cc.rotateTo(5, 40);
        var o = cc.rotateTo(5, -40);
        this.light1.runAction(cc.repeatForever(i));
        this.light2.runAction(cc.repeatForever(o));
      } else if (2 == e) {
        this.setSpineAni("idle", true);
      } else {
        3 == e && this.setSpineAni("win", false);
      }
    }
  };
  _ctor.prototype.setSpecialAni = function (e, t, i, o, n) {
    var c = this;
    this.spineNode.active = false;
    this.specialSpineNode.active = true;
    if (e > 5) {
      e -= 5;
      this.specialSpineNode.y = 150 * (t - 1) - 225;
      this.specialSpineNode.getChildByName("New Sprite").y = 211 * (4 - t) - 380;
    } else {
      this.specialSpineNode.y = 225;
      this.specialSpineNode.getChildByName("New Sprite").y = -380;
    }
    var r = $BJNTT_config.BJNTT_config.item_spine_path[e];
    $BJNTT_config.BJNTT_config.bundle.load(r, sp.SkeletonData, function (e, t) {
      if (e) {
        console.error("加载资源失败：", e);
      } else {
        var l = c.specialSpineNode.getComponent(sp.Skeleton);
        l.skeletonData = t;
        l.setAnimation(0, i, o);
        o || l.setCompleteListener(function () {
          l.setCompleteListener(null);
          n && n();
        });
      }
    });
  };
  _ctor.prototype.setSpineAni = function (e, t, i) {
    var o = this;
    if (this.cardType == $BJNTT_config.BJNTT_config.item_type.duobao) {
      this.spineNode.scale = .8;
    } else {
      this.spineNode.scale = .7;
    }
    this.specialSpineNode.active = false;
    this.spineNode.active = true;
    var n = $BJNTT_config.BJNTT_config.item_spine_path[this.cardType];
    $BJNTT_config.BJNTT_config.bundle.load(n, sp.SkeletonData, function (n, c) {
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
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "specialCardFrame", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "spineNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "specialSpineNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "numNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "bg1", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "bg2", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "bg3", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "aniNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "aniNode2", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "wildFrame1", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "wildFrame2", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "light1", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "light2", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.BJNTT_item = exp_BJNTT_item;