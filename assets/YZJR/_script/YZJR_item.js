var o;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.YZJR_item = undefined;
var $YZJR_config = require("YZJR_config");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_YZJR_item = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.color = null;
    t.di = null;
    t.spineNode = null;
    t.cardFrame = null;
    t.backFrame = null;
    t.rewardAnim = null;
    t.wild = null;
    t.glow1 = null;
    t.glow2 = null;
    t.index = 1;
    t.scrType = -1;
    t.cardType = -1;
    t.isGold = false;
    t.isBlur = false;
    t.showani = true;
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
    t.colorYPos = [0, 57, 117, 175];
    t.removeYPos = [2.5, 62, 120, 179];
    t.aniName = ["a", "b", "c", "d"];
    t.wlidYPos1 = [0, 70, 125, 180];
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    this.glow1.active = false;
    this.glow2.active = false;
    this.wild.node.active = false;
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
    this.shakePos = {
      x: 0,
      y: 0
    };
    this.setGold(false);
    this.setBlur(false);
  };
  _ctor.prototype.setType = function (e) {
    this.scrType = e;
    this.index = e > 1e3 ? Math.floor(e / 1e3) : 1;
    e %= 1e3;
    this.cardType = e % 100;
    this.setGold(1 == Math.floor(e / 100));
    this.setBlur(this.isBlur);
    this.checkSpecail();
  };
  _ctor.prototype.setGold = function (e) {
    this.isGold = e;
  };
  _ctor.prototype.setBlur = function (e) {
    this.isBlur = e;
    this.updateBg();
    this.updateColor();
    this.checkSpecail();
  };
  _ctor.prototype.updateBg = function () {
    if (!this.isSpecail(this.cardType)) {
      if (this.isGold) {
        var e = "back_gold_" + this.index;
        this.di.getComponent(cc.Sprite).spriteFrame = this.backFrame.getSpriteFrame(e);
      } else {
        e = (e = $YZJR_config.YZJR_config.item_back[this.cardType]) + "_" + this.index;
        this.di.getComponent(cc.Sprite).spriteFrame = this.backFrame.getSpriteFrame(e);
      }
    }
  };
  _ctor.prototype.updateColor = function () {
    var e = $YZJR_config.YZJR_config.item_type;
    var t = $YZJR_config.YZJR_config.item_frame[this.cardType];
    if (t) {
      if (this.isBlur) {
        if (this.cardType >= e.J1 || this.cardType == e.baida) {
          t += "_" + this.index + "_blur";
        } else {
          t += "_blur";
        }
      } else {
        (this.cardType >= e.J1 || this.cardType == e.baida) && (t += "_" + this.index);
      }
      this.color.node.active = true;
      this.color.spriteFrame = this.cardFrame.getSpriteFrame(t);
      this.color.node.y = this.colorYPos[this.index - 1];
      this.glow1.active = false;
      this.glow2.active = false;
    }
  };
  _ctor.prototype.randomType = function () {
    var e = $YZJR_config.YZJR_config;
    var t = gHelper.random(1, e.item_cnt - 2);
    this.setType(t);
  };
  _ctor.prototype.isSpecail = function (e) {
    var t = $YZJR_config.YZJR_config.item_type;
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
    $YZJR_config.YZJR_config.item_type;
    var e = this.isSpecail(this.cardType);
    this.color.node.active = !e;
    this.di.active = !e;
    this.spineNode.active = false;
    e && this.showani && this.setSpineAni("idle", true);
  };
  _ctor.prototype.playFreeAni = function (e) {
    var t = this;
    if (this.cardType == $YZJR_config.YZJR_config.item_type.free && this.showani) {
      this.di.active = false;
      this.color.node.active = false;
      this.glow1.active = true;
      this.glow2.active = true;
      if (1 == e) {
        this.setSpineAni("fastspin_start", false, function () {
          t.setSpineAni("fastspin_idle", true);
        });
      } else if (2 == e) {
        this.setSpineAni("fastspin_exit", false);
      } else if (3 == e) {
        this.setSpineAni("win", false, function () {
          t.setSpineAni("win_idle", true);
        });
      } else if (4 == e) {
        this.setSpineAni("spawn", false, function () {
          t.setSpineAni("idle", true);
        });
      } else {
        5 == e && this.setSpineAni("idle", true);
      }
    }
  };
  _ctor.prototype.playWildAni = function (e) {
    var t = this;
    if (this.cardType == $YZJR_config.YZJR_config.item_type.baida && this.showani) {
      this.di.active = false;
      this.color.node.active = false;
      this.rewardAnim.node.active = false;
      if (1 == e) {
        this.setSpineAni("awaken", false, function () {
          t.setSpineAni("idle", true);
        });
      } else if (2 == e) {
        this.setSpineAni("spawn", false, function () {
          t.setSpineAni("idle", true);
        });
      } else {
        3 == e && this.setSpineAni("idle", true);
      }
    }
  };
  _ctor.prototype.changeWildAni = function (e) {
    var t = this;
    if (this.showani) {
      this.scrType = e;
      this.index = e > 1e3 ? Math.floor(e / 1e3) : 1;
      e %= 1e3;
      this.cardType = e % 100;
      this.setGold(1 == Math.floor(e / 100));
      this.color.node.active = false;
      this.rewardAnim.node.active = false;
      this.di.active = true;
      var i = "back_gold_" + this.index;
      this.di.getComponent(cc.Sprite).spriteFrame = this.backFrame.getSpriteFrame(i);
      this.scheduleOnce(function () {
        t.setSpineAni("awaken", false, function () {
          t.setSpineAni("idle", true);
        });
      }, .3);
      var o = "icon-" + this.aniName[this.index - 1] + "-die";
      this.rewardAnim.setAnimation(0, o, false);
    }
  };
  _ctor.prototype.playRewardAnim = function (e, t) {
    var i = this;
    var o = $YZJR_config.YZJR_config.item_type;
    this.rewardAnim.clearTracks();
    this.rewardAnim.setToSetupPose();
    if (this.showani) {
      this.rewardAnim.node.active = true;
      this.rewardAnim.node.y = this.removeYPos[this.index - 1];
      if (1 == e) {
        this.color.node.active = false;
        this.setSpineAni("win", false);
        if (this.cardType == $YZJR_config.YZJR_config.item_type.baida) {
          this.wild.node.active = true;
          this.wild.node.opacity = 255;
          this.wild.node.y = this.wlidYPos1[this.index - 1];
          var n = "bada-" + this.aniName[this.index - 1];
          this.wild.setAnimation(0, n, false);
        } else {
          var a = "icon-" + this.aniName[this.index - 1] + "-start";
          this.rewardAnim.setAnimation(0, a, false);
          this.rewardAnim.setCompleteListener(function () {
            i.rewardAnim.setCompleteListener(null);
            a = "icon-" + i.aniName[i.index - 1] + "-loop";
            i.rewardAnim.setAnimation(0, a, false);
          });
          y = cc.delayTime(.6);
          C = cc.callFunc(function () {
            t && t(e);
          });
          this.node.runAction(cc.sequence(y, C));
          this.cardType;
          if (this.cardType >= $YZJR_config.YZJR_config.item_type.J1) {
            this.cardType;
            this.index;
          }
          var c = this.spineNode;
          if (this.cardType >= o.J1) {
            var s = cc.scaleTo(.1, .8);
            c.runAction(s);
          } else {
            s = cc.scaleTo(.4, .9);
            var l = cc.scaleTo(.2, .85);
            c.runAction(cc.sequence(s, l));
          }
        }
      } else if (2 == e) {
        var u = cc.fadeTo(.1, 0);
        var d = cc.callFunc(function () {
          i.di.active = false;
          i.di.opacity = 255;
        });
        this.di.runAction(cc.sequence(u, d));
        this.color.node.active = false;
        var h = cc.fadeTo(.2, 0);
        var p = cc.callFunc(function () {
          i.wild.node.active = false;
        });
        this.wild.node.runAction(cc.sequence(h, p));
        var m = cc.fadeTo(.2, 0);
        C = cc.callFunc(function () {
          i.spineNode.opacity = 255;
          i.spineNode.active = false;
        });
        this.spineNode.runAction(cc.sequence(m, C));
        var g = "icon-" + this.aniName[this.index - 1] + "-die";
        this.rewardAnim.setAnimation(0, g, false);
        y = cc.delayTime(.3);
        var f = cc.callFunc(function () {
          i.rewardAnim.node.active = false;
          t && t();
        });
        this.node.runAction(cc.sequence(y, f));
      }
    } else {
      this.color.node.active = false;
      this.di.active = false;
      this.spineNode.active = false;
      this.rewardAnim.node.active = false;
      var v = 1 == e ? .6 : .3;
      var y = cc.delayTime(v);
      var C = cc.callFunc(function () {
        t && t(e);
      });
      this.node.runAction(cc.sequence(y, C));
    }
  };
  _ctor.prototype.setSpineNull = function () {
    this.spineNode.children[0].getComponent(sp.Skeleton).skeletonData = null;
  };
  _ctor.prototype.setSpineAni = function (e, t, i) {
    var o = this;
    this.spineNode.active = true;
    this.spineNode.scale = .7;
    var n = this.cardType;
    n = this.cardType >= $YZJR_config.YZJR_config.item_type.J1 || this.cardType == $YZJR_config.YZJR_config.item_type.baida ? 100 * this.index : 0;
    -1 != this.cardType && (this.spineNode.y = this.colorYPos[this.index - 1]);
    var a = $YZJR_config.YZJR_config.item_spine_path[this.cardType + n];
    $YZJR_config.YZJR_config.bundle.load(a, sp.SkeletonData, function (n, a) {
      if (n) {
        console.log("dddddd:", o.cardType, o.index);
        return void console.error("加载资源失败：", n);
      }
      var r = o.spineNode.children[0].getComponent(sp.Skeleton);
      r.skeletonData = a;
      r.setAnimation(0, e, t);
      t || r.setCompleteListener(function () {
        r.setCompleteListener(null);
        i && i();
      });
    });
  };
  _ctor.prototype.setShowAni = function (e) {
    this.showani = e;
  };
  _ctor.prototype.update = function (e) {
    if (this.isShake && (this.shakeSpace.cur += e, this.shakeSpace.cur > this.shakeSpace.max)) {
      this.shakeSpace.cur = 0;
      var t = gHelper.randomFloat(-this.shakeRange.x, this.shakeRange.x);
      var i = gHelper.randomFloat(-this.shakeRange.y, this.shakeRange.y);
      this.node.setPosition(t + this.shakePos.x, i + this.shakePos.y);
    }
  };
  _ctor.prototype.showColor = function () {
    this.color.node.active = true;
    this.spineNode.active = false;
  };
  _ctor.prototype.hideColor = function () {
    this.color.node.active = true;
    this.spineNode.active = false;
    var e = $YZJR_config.YZJR_config.item_frame[1];
    this.color.spriteFrame = this.cardFrame.getSpriteFrame(e);
    e = e + "_" + this.index;
    this.di.getComponent(cc.Sprite).spriteFrame = this.backFrame.getSpriteFrame(e);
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
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "di", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "spineNode", undefined);
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "cardFrame", undefined);
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "backFrame", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "rewardAnim", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "wild", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "glow1", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "glow2", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.YZJR_item = exp_YZJR_item;