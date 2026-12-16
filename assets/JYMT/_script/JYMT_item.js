var o;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.JYMT_item = undefined;
var $JYMT_config = require("JYMT_config");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_JYMT_item = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.color = null;
    t.cardFrame = null;
    t.specialCardFrame = null;
    t.spineNode = null;
    t.bg = null;
    t.bg2 = null;
    t.shineAni = null;
    t.glowAni = null;
    t.glowAni2 = null;
    t.boomAni = null;
    t.boomAni2 = null;
    t.wildAni = null;
    t.wildAni2 = null;
    t.freeBg = null;
    t.num = null;
    t.cardType = -1;
    t.isBlur = false;
    t.bundle = null;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    this.reset();
  };
  _ctor.prototype.reset = function () {
    this.setBlur(false);
    this.num.node.active = false;
    this.spineNode.active = false;
    this.bg.active = false;
    this.bg2.active = false;
    this.shineAni.active = false;
    this.glowAni.active = false;
    this.glowAni2.active = false;
    this.boomAni.active = false;
    this.boomAni2.active = false;
    this.freeBg.active = false;
    this.wildAni.active = false;
    this.wildAni2.active = false;
  };
  _ctor.prototype.setType = function (e, t) {
    undefined === t && (t = -1);
    this.cardType = e;
    this.setBlur(this.isBlur);
    this.checkSpecail();
    if (t > 0 && this.cardType == t) {
      this.setZhuanHua(true);
    } else {
      this.setZhuanHua(false);
    }
  };
  _ctor.prototype.setWild = function () {
    this.cardType = $JYMT_config.JYMT_config.item_type.wild;
    this.isBlur = false;
    this.num.node.active = false;
    this.spineNode.active = false;
    this.bg.active = false;
    this.bg2.active = false;
    this.shineAni.active = false;
    this.glowAni.active = false;
    this.glowAni2.active = false;
    this.boomAni.active = false;
    this.boomAni2.active = false;
    this.freeBg.active = false;
    this.wildAni.active = false;
    this.wildAni2.active = false;
    this.checkSpecail(false);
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
    var e = $JYMT_config.JYMT_config.item_type;
    var t = $JYMT_config.JYMT_config.item_frame[this.cardType];
    if (t) {
      if (this.isBlur) {
        t += "_blur";
        this.color.node.scale = 1.2;
        this.color.node.active = true;
        this.spineNode.active = false;
      } else {
        this.color.node.scale = .66;
      }
      if (this.isSpecail(this.cardType)) {
        this.bg.active = false;
        this.bg2.active = true;
        this.color.spriteFrame = this.specialCardFrame.getSpriteFrame(t);
        if (this.cardType == e.free || this.cardType == e.duobao) {
          this.bg2.getComponent(cc.Sprite).spriteFrame = this.cardFrame.getSpriteFrame("s_scatter_block_blur");
          this.bg2.children[0].active = true;
          this.bg2.children[1].active = true;
        } else if (this.cardType == e.wild) {
          this.bg2.getComponent(cc.Sprite).spriteFrame = this.cardFrame.getSpriteFrame("s_scatter_glow_blur"), this.bg2.children[0].active = false, this.bg2.children[1].active = false;
        }
      } else {
        this.color.spriteFrame = this.cardFrame.getSpriteFrame(t);
      }
    }
  };
  _ctor.prototype.randomType = function () {
    var e = $JYMT_config.JYMT_config;
    var t = gHelper.random(1, e.item_cnt - 1);
    this.setType(t);
  };
  _ctor.prototype.isSpecail = function (e) {
    var t = $JYMT_config.JYMT_config.item_type;
    var i = [t.wild, t.duobao, t.free];
    var o = false;
    for (var n = 0; n < i.length; ++n) {
      if (e == i[n]) {
        o = true;
        break;
      }
    }
    return o;
  };
  _ctor.prototype.checkSpecail = function (e) {
    undefined === e && (e = true);
    var t = $JYMT_config.JYMT_config.item_type;
    var i = this.isSpecail(this.cardType);
    this.color.node.active = !i;
    this.bg.active = i;
    this.bg2.active = false;
    if (i) {
      if (this.cardType == t.free || this.cardType == t.duobao) {
        this.bg.getComponent(cc.Sprite).spriteFrame = this.cardFrame.getSpriteFrame("s_scatter_block");
        this.bg.children[0].active = true;
        this.bg.children[1].active = true;
      } else if (this.cardType == t.wild) {
        this.bg.getComponent(cc.Sprite).spriteFrame = this.cardFrame.getSpriteFrame("s_wild_block");
        this.bg.children[0].active = false;
        this.bg.children[1].active = false;
      }
      this.bg.scale = .66;
      this.setSpineAni("idle", e);
    } else {
      this.spineNode.active = false;
    }
  };
  _ctor.prototype.setZhuanHua = function (e) {
    this.shineAni.active = e;
    this.shineAni.children[0].active = false;
  };
  _ctor.prototype.setZhuanHuaAni = function () {
    this.shineAni.active = true;
    this.shineAni.children[0].active = true;
    this.playAnimClip(this.shineAni.children[0], true);
  };
  _ctor.prototype.playWildAni = function () {
    var e = this;
    this.node.scale = .1;
    var t = cc.scaleTo(.2, 1);
    var i = cc.callFunc(function () {
      e.wildAni.active = true;
      e.wildAni2.active = true;
      e.playAnimClip(e.wildAni);
      e.playAnimClip(e.wildAni2);
      e.setSpineAni("spawn", false);
    });
    this.node.runAction(cc.sequence(t, i));
  };
  _ctor.prototype.changeZhuanHuaAni = function () {
    var e = this;
    this.node.scale = 0;
    var t = cc.scaleTo(.3, 1);
    var i = cc.callFunc(function () {
      e.boomAni.active = true;
      e.boomAni2.active = true;
      e.playAnimClip(e.boomAni);
      e.playAnimClip(e.boomAni2);
    });
    this.node.runAction(cc.sequence(t, i));
  };
  _ctor.prototype.playFreeAni = function () {
    var e = this;
    this.reset();
    this.color.node.active = false;
    this.bg.active = true;
    this.bg.getComponent(cc.Sprite).spriteFrame = this.cardFrame.getSpriteFrame("s_scatter_block");
    this.bg.children[0].active = true;
    this.bg.children[1].active = true;
    this.setSpineAni("spawn", false);
    this.glowAni.active = true;
    this.glowAni.opacity = 0;
    var t = cc.fadeTo(.2, 255);
    var i = cc.callFunc(function () {
      e.playAnimClip(e.glowAni, true);
    });
    this.glowAni.runAction(cc.sequence(t, i));
    this.freeBg.active = true;
    this.playAnimClip(this.freeBg);
  };
  _ctor.prototype.playLineAni = function (e) {
    var t = this;
    undefined === e && (e = 0);
    this.reset();
    if (e > 0) {
      this.num.node.active = true;
      this.num.string = "" + e.toFixed(2);
    } else {
      this.num.node.active = false;
    }
    this.color.node.active = false;
    this.glowAni2.active = true;
    this.glowAni2.scale = 0;
    this.glowAni2.opacity = 255;
    var i = cc.scaleTo(.3, .7).easing(cc.easeOut(1));
    var o = cc.fadeTo(.1, 0);
    this.glowAni2.runAction(cc.sequence(i, o));
    this.glowAni.active = true;
    this.playAnimClip(this.glowAni, true);
    if (this.cardType == $JYMT_config.JYMT_config.item_type.wild) {
      this.setSpineAni("win", false);
    } else {
      this.setSpineAni("win", false, function () {
        t.setSpineAni("win", false);
      });
    }
  };
  _ctor.prototype.playLineAni2 = function () {
    this.reset();
    var e = this.isSpecail(this.cardType);
    e && this.setSpineAni("spawn", false);
    this.color.node.active = !e;
    this.glowAni2.active = true;
    this.playAnimClip(this.glowAni2);
    this.glowAni.active = true;
    this.playAnimClip(this.glowAni, true);
  };
  _ctor.prototype.playWinAni = function () {
    this.reset();
    this.setSpineAni("win", true);
    this.color.node.active = false;
    var e = $JYMT_config.JYMT_config.item_type;
    if (this.cardType == e.free || this.cardType == e.duobao) {
      this.bg.active = true;
      this.bg.getComponent(cc.Sprite).spriteFrame = this.cardFrame.getSpriteFrame("s_scatter_block");
      this.bg.children[0].active = false;
      this.bg.children[1].active = false;
    } else if (this.cardType == e.wild) {
      this.bg.active = true;
      this.bg.getComponent(cc.Sprite).spriteFrame = this.cardFrame.getSpriteFrame("s_wild_block");
      this.bg.children[0].active = false;
      this.bg.children[1].active = false;
    }
  };
  _ctor.prototype.setSpineAni = function (e, t, i) {
    var o = this;
    this.spineNode.active = true;
    var n = $JYMT_config.JYMT_config.item_spine_path[this.cardType];
    $JYMT_config.JYMT_config.bundle.load(n, sp.SkeletonData, function (n, c) {
      if (n) {
        console.error("加载资源失败：", n);
      } else {
        var r = o.spineNode.getComponent(sp.Skeleton);
        r.skeletonData = c;
        r.setAnimation(0, e, t);
        t || r.setCompleteListener(function () {
          r.setCompleteListener(null);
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
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "bg", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "bg2", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "shineAni", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "glowAni", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "glowAni2", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "boomAni", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "boomAni2", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "wildAni", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "wildAni2", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeBg", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "num", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.JYMT_item = exp_JYMT_item;