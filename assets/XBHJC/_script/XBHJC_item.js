var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.XBHJC_item = undefined;
var $XBHJC_config = require("XBHJC_config");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_XBHJC_item = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.color = null;
    t.glow = null;
    t.di = null;
    t.gold = null;
    t.silver = null;
    t.spineNode = null;
    t.cardFrame = null;
    t.backFrame = null;
    t.glowFrame = null;
    t.rewardAnim1 = null;
    t.rewardAnim2 = null;
    t.removeAnim = null;
    t.changeAnim1 = null;
    t.changeAnim2 = null;
    t.changeAnim3 = null;
    t.changeAnim4 = null;
    t.goldAni = null;
    t.scatterAni = null;
    t.downAni = null;
    t.cardType = -1;
    t.isGold = false;
    t.isSilver = false;
    t.isBlur = false;
    t.index = 1;
    t.scrType = -1;
    t.showani = true;
    t.removeYPos = [0, 50, 105, 158];
    t.colorYPos = [0, 52, 104, 156];
    t.rewardHeight = [116, 221, 326, 429];
    t.goldHeight = [105, 210, 315, 420];
    t.spineYPos = [0, 52, 105, 158];
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    this.downAni.active = false;
    this.scatterAni.active = false;
    this.goldAni.active = false;
    this.glow.node.active = false;
    this.spineNode.active = false;
    this.rewardAnim1.active = false;
    this.rewardAnim2.node.active = false;
    this.removeAnim.node.active = false;
    this.changeAnim1.node.active = false;
    this.changeAnim2.node.active = false;
    this.changeAnim3.node.active = false;
    this.changeAnim4.node.active = false;
    this.reset();
  };
  _ctor.prototype.reset = function () {
    this.showani = true;
    this.setSilver(false);
    this.setGold(false);
    this.setBlur(false);
  };
  _ctor.prototype.setShowAni = function (e) {
    this.showani = e;
  };
  _ctor.prototype.setType = function (e) {
    this.scrType = e;
    this.index = e > 1e3 ? Math.floor(e / 1e3) : 1;
    e %= 1e3;
    this.cardType = e % 100;
    this.setGold(2 == Math.floor(e / 100));
    this.setSilver(1 == Math.floor(e / 100));
    this.cardType == $XBHJC_config.XBHJC_config.item_type.free && (this.glow.node.active = false);
    this.glow.node.active = false;
    this.setBlur(this.isBlur);
    this.checkSpecail();
  };
  _ctor.prototype.setGold = function (e) {
    this.isGold = e;
    this.gold.active = e && !this.isSpecail(this.cardType);
    this.gold.height = this.goldHeight[this.index - 1];
  };
  _ctor.prototype.setSilver = function (e) {
    this.isSilver = e;
    this.silver.active = e && !this.isSpecail(this.cardType);
    this.silver.height = this.goldHeight[this.index - 1];
  };
  _ctor.prototype.setBlur = function (e) {
    this.isBlur = e;
    this.updateBg();
    this.updateColor();
    this.checkSpecail();
  };
  _ctor.prototype.updateBg = function () {
    if (!this.isSpecail(this.cardType)) {
      var e = $XBHJC_config.XBHJC_config.item_back_color[this.cardType];
      var t = $XBHJC_config.XBHJC_config.item_back[this.cardType];
      t += this.index;
      this.di.getComponent(cc.Sprite).spriteFrame = this.backFrame.getSpriteFrame(t);
      this.cardType >= 0 && (this.di.color = e);
    }
  };
  _ctor.prototype.updateColor = function () {
    var e = $XBHJC_config.XBHJC_config.item_frame[this.cardType];
    this.glow.spriteFrame = this.glowFrame.getSpriteFrame(e + "_glow_add");
    this.glow.node.y = this.colorYPos[this.index - 1];
    if (this.cardType == $XBHJC_config.XBHJC_config.item_type.yellow && this.index > 1) {
      e += "_b";
    } else {
      this.isSpecail(this.cardType) && (e += this.index);
    }
    if (e) {
      if (this.isBlur) {
        e += "_blur";
        this.color.node.scale = 1.3;
      } else {
        this.color.node.scale = 1;
      }
      this.color.spriteFrame = this.cardFrame.getSpriteFrame(e);
      this.color.node.y = this.colorYPos[this.index - 1];
      this.color.node.active = !this.isSpecail(this.cardType);
    }
  };
  _ctor.prototype.randomType = function () {
    var e = $XBHJC_config.XBHJC_config;
    var t = gHelper.random(1, e.item_cnt - 1);
    this.setType(t);
  };
  _ctor.prototype.isSpecail = function (e) {
    var t = $XBHJC_config.XBHJC_config.item_type;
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
    $XBHJC_config.XBHJC_config.item_type;
    var e = this.isSpecail(this.cardType);
    this.color.node.active = !e;
    this.di.active = !e;
    this.spineNode.active = false;
    e && this.showani && this.setSpineAni("idle", true);
  };
  _ctor.prototype.setSpineAni = function (e, t, o) {
    this.spineNode.active = true;
    for (var i = 0; i < this.spineNode.childrenCount; i++) {
      this.spineNode.children[i].active = false;
    }
    var n = this.cardType + this.index;
    var r = this.spineNode.getChildByName(n.toString());
    r.active = true;
    var c = r.getComponent(sp.Skeleton);
    c.setAnimation(0, e, t);
    t || c.setCompleteListener(function () {
      c.setCompleteListener(null);
      o && o();
    });
  };
  _ctor.prototype.playWildDownAnim = function (e) {
    if (this.cardType == $XBHJC_config.XBHJC_config.item_type.free && this.showani) {
      if (1 == e) {
        this.setSpineAni("spawn", false);
      } else if (2 == e) {
        this.setSpineAni("idle", true);
      } else {
        3 == e && this.setSpineAni("win", false);
      }
    }
  };
  _ctor.prototype.playScatterAni = function () {
    var e = this;
    if (this.cardType == $XBHJC_config.XBHJC_config.item_type.free && this.showani) {
      this.scatterAni.active = true;
      this.playAnimClip(this.scatterAni, false);
      var t = cc.delayTime(.8);
      var o = cc.callFunc(function () {
        e.scatterAni.active = false;
      });
      this.scatterAni.runAction(cc.sequence(t, o));
    }
  };
  _ctor.prototype.playChangeGoldAnim = function () {
    var e = this;
    if (this.showani && 1 != this.index) {
      this.changeAnim1.node.y = this.removeYPos[this.index - 1];
      this.changeAnim2.node.y = this.removeYPos[this.index - 1];
      this.changeAnim3.node.y = this.removeYPos[this.index - 1];
      this.changeAnim4.node.y = this.removeYPos[this.index - 1];
      var t = cc.scaleTo(.1, 1.05);
      var o = cc.scaleTo(.1, 1);
      this.node.runAction(cc.sequence(t, o));
      this.changeAnim1.node.active = true;
      this.changeAnim1.node.opacity = 0;
      var i = cc.fadeTo(.1, 255);
      var n = cc.callFunc(function () {
        e.goldAni.active = true;
        e.goldAni.height = e.goldHeight[e.index - 1];
        e.playAnimClip(e.goldAni, true);
        gAudio.playSound("sound/symRouletteStart", "XBHJC");
        e.changeAnim1.setAnimation(0, "bg_x" + e.index, true);
      });
      var r = cc.delayTime(.5);
      var c = cc.callFunc(function () {
        gAudio.playSound("sound/infobarTotalwinMedMain", "XBHJC");
      });
      var l = cc.delayTime(1);
      var a = cc.callFunc(function () {
        gAudio.stopSound("sound/infobarTotalwinMedMain");
        gAudio.playSound("sound/symRouletteEnd", "XBHJC");
      });
      this.changeAnim1.node.runAction(cc.sequence(i, n, r, c, l, a));
      this.changeAnim2.node.active = true;
      this.changeAnim2.setAnimation(0, "blg_x" + this.index, false);
      this.changeAnim2.setCompleteListener(function () {
        e.changeAnim2.setCompleteListener(null);
        e.changeAnim2.node.active = false;
      });
      this.changeAnim4.node.active = true;
      this.changeAnim4.setAnimation(0, "tx_x" + this.index, false);
      this.changeAnim4.setCompleteListener(function () {
        e.changeAnim4.setCompleteListener(null);
        e.changeAnim4.node.active = false;
      });
      this.changeAnim3.node.active = true;
      this.changeAnim3.node.opacity = 0;
      var s = cc.delayTime(1.5);
      var d = cc.callFunc(function () {
        e.goldAni.active = false;
        e.changeAnim3.node.opacity = 255;
        e.changeAnim3.setAnimation(0, "kzg_x" + e.index, false);
        e.changeAnim3.setCompleteListener(function () {
          e.changeAnim3.setCompleteListener(null);
          e.changeAnim3.node.active = false;
        });
        var t = cc.fadeTo(.2, 0);
        var o = cc.callFunc(function () {
          e.changeAnim1.node.active = false;
        });
        e.changeAnim1.node.runAction(cc.sequence(t, o));
      });
      this.changeAnim3.node.runAction(cc.sequence(s, d));
    }
  };
  _ctor.prototype.playRewardAnim = function (e, t) {
    var o = this;
    if (this.showani) {
      if (1 == e) {
        this.glow.node.active = true;
        this.glow.node.opacity = 255;
        var i = cc.scaleTo(.2, 1.2);
        var n = cc.fadeTo(.1, 0);
        l = cc.callFunc(function () {
          o.rewardAnim2.node.active = false;
          o.rewardAnim1.active = false;
          t && t(e);
        });
        this.glow.node.runAction(cc.sequence(i, n, l));
        this.rewardAnim1.active = true;
        this.rewardAnim1.height = this.rewardHeight[this.index - 1];
        this.playAnimClip(this.rewardAnim1, false);
        this.rewardAnim2.node.active = true;
        this.rewardAnim2.node.y = this.removeYPos[this.index - 1];
        this.rewardAnim2.setAnimation(0, "xz_x" + this.index, false);
      } else if (2 == e) {
        this.gold.active = false;
        this.silver.active = false;
        this.spineNode.active = false;
        this.color.node.active = false;
        this.di.active = false;
        this.removeAnim.node.y = this.removeYPos[this.index - 1];
        this.rewardAnim2.node.y = this.removeYPos[this.index - 1];
        this.removeAnim.node.active = true;
        this.removeAnim.setAnimation(0, "zjxc_x" + this.index, false);
        this.removeAnim.setCompleteListener(function () {
          o.removeAnim.setCompleteListener(null);
          o.removeAnim.node.active = false;
          t && t(e);
        });
        this.rewardAnim2.node.active = true;
        this.rewardAnim2.setAnimation(0, "xz_x" + this.index, false);
        this.rewardAnim2.setCompleteListener(function () {
          o.rewardAnim2.setCompleteListener(null);
          o.rewardAnim2.node.active = false;
        });
      }
    } else {
      this.gold.active = false;
      this.silver.active = false;
      this.spineNode.active = false;
      this.color.node.active = false;
      this.di.active = false;
      var r = 1 == e ? .3 : .5;
      var c = cc.delayTime(r);
      var l = cc.callFunc(function () {
        t && t(e);
      });
      this.node.runAction(cc.sequence(c, l));
    }
  };
  _ctor.prototype.playDownAni = function () {
    var e = this;
    this.downAni.active = true;
    var t = this.downAni.getComponent(sp.Skeleton);
    t.setAnimation(0, "luoxia_yanwu", false);
    t.setCompleteListener(function () {
      t.setCompleteListener(null);
      e.downAni.active = false;
    });
  };
  _ctor.prototype.playAnimClip = function (e, t) {
    e.getComponent(cc.Animation).play().wrapMode = t ? cc.WrapMode.Loop : cc.WrapMode.Normal;
  };
  cc__decorate([ccp_property(cc.Sprite)], _ctor.prototype, "color", undefined);
  cc__decorate([ccp_property(cc.Sprite)], _ctor.prototype, "glow", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "di", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "gold", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "silver", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "spineNode", undefined);
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "cardFrame", undefined);
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "backFrame", undefined);
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "glowFrame", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "rewardAnim1", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "rewardAnim2", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "removeAnim", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "changeAnim1", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "changeAnim2", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "changeAnim3", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "changeAnim4", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "goldAni", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "scatterAni", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "downAni", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.XBHJC_item = exp_XBHJC_item;