var o;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ZCM_item = undefined;
var $ZCM_config = require("ZCM_config");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_ZCM_item = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.color = null;
    t.di = null;
    t.gold = null;
    t.silver = null;
    t.spineNode = null;
    t.specialSpineNode = null;
    t.cardFrame = null;
    t.backFrame = null;
    t.rewardAnim = null;
    t.changeAnim = null;
    t.goldAni = null;
    t.scatterBgAni = null;
    t.scatterAni2 = null;
    t.scatterAni3 = null;
    t.scatterfsAni2 = null;
    t.light = null;
    t.mul = null;
    t.mulAnim = null;
    t.cardType = -1;
    t.isGold = false;
    t.isSilver = false;
    t.isBlur = false;
    t.index = 1;
    t.scrType = -1;
    t.showani = true;
    t.colorYPos = [52, 104, 156, 207];
    t.removeYPos = [0, 54, 106, 156];
    t.aniName = ["a", "b", "c", "d"];
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    this.mulAnim.node.active = false;
    this.light.active = false;
    this.scatterfsAni2.active = false;
    this.mul.active = false;
    this.scatterAni2.active = false;
    this.scatterAni3.active = false;
    this.scatterBgAni.active = false;
    this.goldAni.active = false;
    this.spineNode.active = false;
    this.specialSpineNode.active = false;
    this.rewardAnim.node.active = false;
    this.changeAnim.node.active = false;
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
    this.setBlur(this.isBlur);
    this.checkSpecail();
    this.mulAnim.node.active = false;
  };
  _ctor.prototype.setGold = function (e) {
    this.isGold = e;
    this.gold.active = e && !this.isSpecail(this.cardType);
    this.gold.getComponent(cc.Sprite).spriteFrame = this.backFrame.getSpriteFrame("s_gold_" + this.index);
  };
  _ctor.prototype.setSilver = function (e) {
    this.isSilver = e;
    this.silver.active = e && !this.isSpecail(this.cardType);
    this.silver.getComponent(cc.Sprite).spriteFrame = this.backFrame.getSpriteFrame("s_silver_" + this.index);
  };
  _ctor.prototype.setBlur = function (e) {
    this.isBlur = e;
    this.updateBg();
    this.updateColor();
    this.checkSpecail();
  };
  _ctor.prototype.updateBg = function () {
    if (!this.isSpecail(this.cardType)) {
      var e = $ZCM_config.ZCM_config.item_back[this.cardType];
      e += this.index;
      this.di.getComponent(cc.Sprite).spriteFrame = this.backFrame.getSpriteFrame(e);
    }
  };
  _ctor.prototype.updateColor = function () {
    var e = $ZCM_config.ZCM_config.item_frame[this.cardType];
    if (this.cardType == $ZCM_config.ZCM_config.item_type.cat && this.index > 1) {
      e += "_b";
    } else {
      this.isSpecail(this.cardType) && (e += this.index);
    }
    if (e) {
      this.color.spriteFrame = this.cardFrame.getSpriteFrame(e);
      this.color.node.active = !this.isSpecail(this.cardType);
      this.color.node.y = this.colorYPos[this.index - 1];
      if (this.cardType >= $ZCM_config.ZCM_config.item_type.icon10 && this.cardType <= $ZCM_config.ZCM_config.item_type.iconA) {
        if (this.index > 1) {
          this.color.node.scale = .8;
        } else {
          this.color.node.scale = .7;
        }
      } else if (this.index > 1) {
        this.color.node.scale = .7;
      } else {
        this.color.node.scale = .6;
      }
      if (this.cardType == $ZCM_config.ZCM_config.item_type.cat) {
        this.mul.active = true;
      } else {
        this.mul.active = false;
      }
    }
  };
  _ctor.prototype.randomType = function () {
    var e = $ZCM_config.ZCM_config;
    var t = gHelper.random(1, e.item_cnt - 1);
    this.setType(t);
  };
  _ctor.prototype.isSpecail = function (e) {
    var t = $ZCM_config.ZCM_config.item_type;
    var i = [t.baida, t.free];
    var o = false;
    for (var n = 0; n < i.length; ++n) {
      if (e == i[n]) {
        o = true;
        break;
      }
    }
    return o;
  };
  _ctor.prototype.checkSpecail = function () {
    $ZCM_config.ZCM_config.item_type;
    var e = this.isSpecail(this.cardType);
    this.color.node.active = !e;
    this.di.active = !e;
    this.spineNode.active = false;
    this.specialSpineNode.active = false;
    this.scatterfsAni2.active = false;
    this.light.active = false;
    if (e && this.showani) {
      var t = $ZCM_config.ZCM_config.item_frame[this.cardType];
      t += this.index;
      this.setSpineAni(this.specialSpineNode, t, "idle", true);
    } else {
      this.scatterBgAni.active = false;
      this.scatterBgAni.stopAllActions();
    }
  };
  _ctor.prototype.setSpineAni = function (e, t, i, o, n) {
    e.active = true;
    for (var r = 0; r < e.childrenCount; r++) {
      e.children[r].active = false;
    }
    e.getChildByName(t).active = true;
    var c = e.getChildByName(t).getComponent(sp.Skeleton);
    c.setAnimation(0, i, o);
    o || c.setCompleteListener(function () {
      c.setCompleteListener(null);
      n && n();
    });
  };
  _ctor.prototype.playWildDownAnim = function (e) {
    var t = this;
    if (this.cardType == $ZCM_config.ZCM_config.item_type.free && this.showani) {
      var i = $ZCM_config.ZCM_config.item_frame[this.cardType];
      i += this.index;
      this.scatterAni2.active = false;
      this.light.active = false;
      this.scatterfsAni2.active = false;
      if (1 == e) {
        this.scatterfsAni2.active = true;
        this.playAnimClip(this.scatterfsAni2, true);
        this.light.active = true;
        this.light.runAction(cc.repeatForever(cc.rotateTo(30, 5)));
        var o = this.node.getChildByName("scatterfsAni");
        o.active = true;
        this.playAnimClip(o, false);
        var n = cc.scaleTo(.2, 1.2);
        var r = cc.scaleTo(.2, 1).easing(cc.easeBackOut());
        var l = cc.callFunc(function () {
          o.active = false;
        });
        this.node.runAction(cc.sequence(n, r, l));
        this.setSpineAni(this.specialSpineNode, i, "spawn", false, function () {
          t.setSpineAni(t.specialSpineNode, i, "fastspin_idle", true);
        });
      } else if (2 == e) {
        this.setSpineAni(this.specialSpineNode, i, "idle", true);
      } else if (3 == e) {
        n = cc.scaleTo(.2, 1.2);
        r = cc.scaleTo(.2, 1).easing(cc.easeBackOut());
        this.node.runAction(cc.sequence(n, r));
        this.setSpineAni(this.specialSpineNode, i, "win", false);
      } else if (4 == e) {
        this.scatterAni2.active = true;
        this.playAnimClip(this.scatterAni2, false);
        var a = cc.delayTime(.8);
        l = cc.callFunc(function () {
          t.scatterAni2.active = false;
        });
        this.scatterAni2.runAction(cc.sequence(a, l));
        this.scatterAni3.active = true;
        this.playAnimClip(this.scatterAni3, true);
        this.setSpineAni(this.specialSpineNode, i, "idle", true);
      }
      this.playWildBgAnim();
    }
  };
  _ctor.prototype.playWildBgAnim = function () {
    if (this.cardType == $ZCM_config.ZCM_config.item_type.free) {
      this.scatterBgAni.active = true;
      this.scatterBgAni.getChildByName("up").y = 1 == this.index ? 75 : 179;
      var e = cc.fadeTo(.3, 30);
      var t = cc.fadeTo(.3, 160);
      this.scatterBgAni.stopAllActions();
      this.scatterBgAni.runAction(cc.repeatForever(cc.sequence(e, t)));
    }
  };
  _ctor.prototype.hideWildBgAnim = function () {
    if (this.cardType == $ZCM_config.ZCM_config.item_type.free) {
      this.scatterBgAni.stopAllActions();
      this.scatterBgAni.active = false;
    }
  };
  _ctor.prototype.hideAni = function () {
    this.scatterAni3.active = false;
  };
  _ctor.prototype.playWinAni = function () {
    this.color.node.active = false;
    var e = $ZCM_config.ZCM_config.item_frame[this.cardType];
    if (this.isSpecail(this.cardType)) {
      e += this.index;
      this.setSpineAni(this.specialSpineNode, e, "win", true);
    } else {
      e += "_" + (1 == this.index ? 1 : 2);
      this.setSpineAni(this.spineNode, e, "win", true);
      this.spineNode.y = this.colorYPos[this.index - 1];
    }
  };
  _ctor.prototype.playChangeWildAnim = function () {
    if (this.showani && 1 != this.index) {
      var e = this.node.getChildByName("wild" + this.index);
      e.active = true;
      this.playAnimClip(e, false);
      var t = cc.delayTime(.47);
      var i = cc.callFunc(function () {
        e.active = false;
      });
      e.runAction(cc.sequence(t, i));
      var o = this.node.getChildByName("wildgold" + this.index);
      o.active = true;
      this.playAnimClip(o, false);
      var n = cc.delayTime(.64);
      var r = cc.callFunc(function () {
        o.active = false;
      });
      o.runAction(cc.sequence(n, r));
    }
  };
  _ctor.prototype.playChangeGoldAnim = function () {
    var e = this;
    if (this.showani && 1 != this.index) {
      this.changeAnim.node.y = this.removeYPos[this.index - 1];
      var t = this.aniName[this.index - 1];
      this.changeAnim.node.active = true;
      this.changeAnim.setAnimation(0, "zhongjiang-" + t + "-bh", false);
      var i = this.di.getChildByName("shuffle" + this.index);
      var o = cc.delayTime(.5);
      var n = cc.callFunc(function () {
        i.active = true;
        i.opacity = 0;
        i.runAction(cc.fadeTo(.1, 255));
        e.playAnimClip(i, true);
        e.goldAni.active = true;
        e.goldAni.y = e.colorYPos[e.index - 1];
        e.playAnimClip(e.goldAni, true);
        var t = cc.scaleTo(.1, 1.1);
        var o = cc.scaleTo(.1, 1).easing(cc.easeBackOut());
        e.node.runAction(cc.sequence(t, o));
        gAudio.playSound("sound/symRouletteStart", "ZCM");
      });
      var r = cc.delayTime(.5);
      var c = cc.callFunc(function () {
        gAudio.playSound("sound/infobarTotalwinMedMain", "ZCM");
      });
      var l = cc.delayTime(1);
      var a = cc.callFunc(function () {
        gAudio.stopSound("sound/infobarTotalwinMedMain");
        gAudio.playSound("sound/symRouletteEnd", "ZCM");
        var o = cc.fadeTo(.1, 0);
        var n = cc.callFunc(function () {
          i.active = false;
          e.goldAni.active = false;
        });
        i.runAction(cc.sequence(o, n));
        e.changeAnim.setAnimation(0, "zhongjiang-" + t + "-bh-end", false);
        e.changeAnim.setCompleteListener(function () {
          e.changeAnim.setCompleteListener(null);
          e.changeAnim.node.active = false;
        });
      });
      this.changeAnim.node.runAction(cc.sequence(o, n, r, c, l, a));
    }
  };
  _ctor.prototype.hideAll = function () {
    this.gold.active = false;
    this.silver.active = false;
    this.di.active = false;
    this.mul.active = false;
    this.scatterAni2.active = false;
    this.scatterAni3.active = false;
    this.scatterBgAni.active = false;
    this.goldAni.active = false;
    this.spineNode.active = false;
    this.specialSpineNode.active = false;
    this.rewardAnim.node.active = false;
    this.changeAnim.node.active = false;
  };
  _ctor.prototype.playRewardAnim = function (e, t) {
    var i = this;
    var o = 1 == e ? .3 : .7;
    var n = cc.delayTime(o);
    var r = cc.callFunc(function () {
      2 == e && (i.rewardAnim.node.active = false);
      t && t(e);
    });
    this.node.runAction(cc.sequence(n, r));
    if (!this.showani) {
      this.mul.active = false;
      this.gold.active = false;
      this.silver.active = false;
      this.di.active = false;
      this.scatterBgAni.active = false;
      return void (this.specialSpineNode.active = false);
    }
    this.rewardAnim.node.y = this.removeYPos[this.index - 1];
    var c = this.aniName[this.index - 1];
    if (1 == e) {
      this.rewardAnim.node.active = true;
      this.rewardAnim.setAnimation(0, "zhongjiang-" + c + "-bs-start", false);
      this.rewardAnim.setCompleteListener(function () {
        i.rewardAnim.setCompleteListener(null);
        i.rewardAnim.setAnimation(0, "zhongjiang-" + c + "-bs-loop", true);
      });
    } else if (2 == e) {
      this.gold.active = false;
      this.silver.active = false;
      this.di.active = false;
      this.rewardAnim.node.active = true;
      this.rewardAnim.setAnimation(0, "zhongjiang-" + c + "-bs-end", false);
      this.rewardAnim.setCompleteListener(function () {
        i.rewardAnim.setCompleteListener(null);
        i.rewardAnim.node.active = false;
      });
    }
  };
  _ctor.prototype.playCatAni = function () {
    var e = this;
    if (this.cardType == $ZCM_config.ZCM_config.item_type.cat) {
      this.mulAnim.node.active = true;
      this.mulAnim.setAnimation(0, "tishi", false);
      this.mulAnim.setCompleteListener(function () {
        e.mulAnim.setCompleteListener(null);
        e.mulAnim.node.active = false;
      });
    }
  };
  _ctor.prototype.hideMul = function () {
    this.mul.active = false;
  };
  _ctor.prototype.showMul = function () {
    this.mul.active = true;
  };
  _ctor.prototype.playAnimClip = function (e, t) {
    e.getComponent(cc.Animation).play().wrapMode = t ? cc.WrapMode.Loop : cc.WrapMode.Normal;
  };
  cc__decorate([ccp_property(cc.Sprite)], _ctor.prototype, "color", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "di", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "gold", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "silver", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "spineNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "specialSpineNode", undefined);
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "cardFrame", undefined);
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "backFrame", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "rewardAnim", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "changeAnim", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "goldAni", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "scatterBgAni", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "scatterAni2", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "scatterAni3", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "scatterfsAni2", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "light", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "mul", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "mulAnim", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.ZCM_item = exp_ZCM_item;