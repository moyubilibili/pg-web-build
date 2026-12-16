var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.DOUJI_item = undefined;
var $DOUJI_config = require("DOUJI_config");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_DOUJI_item = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.bg = null;
    t.color = null;
    t.count = null;
    t.cardFrame = null;
    t.anims = null;
    t.commonAnim = null;
    t.rewardAnim = null;
    t.cardType = 0;
    t.isGold = false;
    t.isBlur = false;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    this.commonAnim.node.active = false;
    this.rewardAnim.node.active = false;
    this.reset();
  };
  _ctor.prototype.hideAllAnim = function () {
    for (var e = 0; e < this.anims.childrenCount; ++e) {
      this.anims.children[e].active = false;
    }
    this.anims.parent.getChildByName("star").active = false;
  };
  _ctor.prototype.reset = function () {
    this.setBlur(false);
    this.hideAllAnim();
  };
  _ctor.prototype.setType = function (e) {
    this.cardType <= 0 && (this.cardType = gHelper.random(1, 9));
    this.cardType = e;
    this.setBlur(this.isBlur);
    this.checkSpecail();
  };
  _ctor.prototype.setBlur = function (e) {
    this.isBlur = e;
    this.updateBg();
    this.updateColor();
  };
  _ctor.prototype.checkSpecail = function () {
    $DOUJI_config.DOUJI_config.item_type;
    var e = this.isSpecail(this.cardType);
    this.color.node.active = true;
    if (e) {
      var t = this.anims.getChildByName(Math.min(this.cardType, $DOUJI_config.DOUJI_config.item_type.it_wild).toString());
      t.active = true;
      t.getComponent(sp.Skeleton).setAnimation(0, "idle", true);
    } else {
      this.hideAllAnim();
    }
  };
  _ctor.prototype.setAnim = function (e, t) {
    if (t && "number" == typeof t) {
      this.hideAllAnim();
      if (e) {
        this.color.node.active = true;
      } else {
        if (t <= 0) {
          return void (this.anims.getChildByName(gHelper.random(1, 9).toString()).active = true);
        }
        this.color.node.active = false;
        if (t < $DOUJI_config.DOUJI_config.item_type.it_scatter) {
          this.anims.getChildByName(t.toString()).active = true;
        } else {
          var o = this.anims.getChildByName(Math.min(t, $DOUJI_config.DOUJI_config.item_type.it_wild).toString());
          o.active = true;
          o.getComponent(sp.Skeleton).setAnimation(0, "idle", true);
          if (t > $DOUJI_config.DOUJI_config.item_type.it_scatter) {
            this.count.node.active = true;
            var i = Math.floor(t / 10);
            1 <= i && i <= 5 && (this.count.string = Math.floor(t / 10).toString());
          }
        }
      }
    }
  };
  _ctor.prototype.updateBg = function () {
    var e = "l_block";
    this.isBlur && (e += "_blur");
    this.bg.spriteFrame = this.cardFrame.getSpriteFrame(e);
    this.bg.node.getChildByName("spec").active = false;
    if (this.cardType >= $DOUJI_config.DOUJI_config.item_type.it_scatter) {
      this.bg.node.active = true;
      this.bg.node.getChildByName("spec").active = true;
    }
  };
  _ctor.prototype.updateColor = function () {
    var e = $DOUJI_config.DOUJI_config.item_frame[this.cardType];
    if (e) {
      this.isBlur && (e += "_blur");
      this.color.spriteFrame = this.cardFrame.getSpriteFrame(e);
    }
    if (this.cardType > $DOUJI_config.DOUJI_config.item_type.it_scatter) {
      this.count.node.active = true;
      var t = Math.floor(this.cardType / 10);
      1 <= t && t <= 5 && (this.count.string = Math.floor(this.cardType / 10).toString());
    } else {
      this.count.node.active = false;
    }
  };
  _ctor.prototype.randomType = function (e) {
    undefined === e && (e = true);
    var t = JSON.parse(JSON.stringify($DOUJI_config.DOUJI_config.item_weight));
    var o = Object.keys(t);
    !e && delete t["" + $DOUJI_config.DOUJI_config.item_type.it_scatter];
    var i = 0;
    for (var n = 0; n < o.length; ++n) {
      i += t[s = Number(o[n])];
    }
    var r = gHelper.random(1, i);
    var a = 0;
    var l = -1;
    for (n = 0; n < o.length; ++n) {
      var s;
      if (r <= (a += t[s = Number(o[n])])) {
        l = s;
        break;
      }
    }
    this.setType(l);
    return l;
  };
  _ctor.prototype.isSpecail = function (e) {
    return e >= $DOUJI_config.DOUJI_config.item_type.it_scatter;
  };
  _ctor.prototype.playIdle = function () {
    var e = this.anims.getChildByName(Math.min(this.cardType, $DOUJI_config.DOUJI_config.item_type.it_wild).toString());
    e.active = true;
    e.getComponent(sp.Skeleton).setAnimation(0, "idle", true);
    if (this.cardType > $DOUJI_config.DOUJI_config.item_type.it_scatter) {
      this.count.node.active = true;
      var t = Math.floor(this.cardType / 10);
      1 <= t && t <= 5 && (this.count.string = Math.floor(this.cardType / 10).toString());
    }
  };
  _ctor.prototype.playScatterAnim = function (e) {
    if (this.cardType == $DOUJI_config.DOUJI_config.item_type.it_scatter) {
      this.anims.active = true;
      var t = this.anims.getChildByName(this.cardType.toString());
      var o = t.getComponent(sp.Skeleton);
      t.active = true;
      this.color.node.active = false;
      this.bg.node.active = false;
      if (1 == e) {
        o.setAnimation(0, "win", true);
      } else if (2 == e) {
        o.setAnimation(0, "fastspin_start", false);
        o.setCompleteListener(function () {
          o.setCompleteListener(null);
          o.setAnimation(0, "fastspin_idle", true);
        });
        var i = this.node.getChildByName("star").getComponent(sp.Skeleton);
        i.node.active = true;
        i.setAnimation(0, "animation", true);
        this.bg.node.active = true;
        this.bg.node.children[0].active = true;
      } else if (3 == e) {
        o.setAnimation(0, "spawn", false);
        o.setCompleteListener(function () {
          o.setAnimation(0, "idle", true);
          o.setCompleteListener(null);
        });
      } else if (4 == e) {
        o.setAnimation(0, "fastspin_idle", true);
        this.bg.node.active = true;
        this.bg.node.children[0].active = true;
      }
    }
  };
  _ctor.prototype.playStarAni = function () {
    var e = this.node.getChildByName("star").getComponent(sp.Skeleton);
    e.node.active = true;
    e.setAnimation(0, "animation", false);
  };
  _ctor.prototype.playSpawnAnim = function () {
    var e = this;
    this.anims.active = true;
    if (this.cardType >= $DOUJI_config.DOUJI_config.item_type.it_scatter) {
      var t = this.anims.getChildByName(Math.min(this.cardType, $DOUJI_config.DOUJI_config.item_type.it_wild).toString());
      t.active = true;
      t.getComponent(sp.Skeleton).setAnimation(0, "idle", true);
      if (this.cardType > $DOUJI_config.DOUJI_config.item_type.it_scatter) {
        this.count.node.active = true;
        var o = Math.floor(this.cardType / 10);
        1 <= o && o <= 5 && (this.count.string = Math.floor(this.cardType / 10).toString());
      }
    } else {
      var i = this.cardType;
      i <= 0 && (i = gHelper.random(1, 9));
      var n = this.anims.getChildByName(i.toString());
      var r = n.getComponent(sp.Skeleton);
      n.active = true;
      r.setAnimation(0, "spawn", false);
      r.setCompleteListener(function () {
        r.setCompleteListener(null);
        if (e.cardType >= $DOUJI_config.DOUJI_config.item_type.it_scatter) {
          r.setAnimation(0, "idle", true);
          e.color.node.active = false;
        }
      });
    }
  };
  _ctor.prototype.playCheck = function () {
    var e = this;
    if (this.cardType >= $DOUJI_config.DOUJI_config.item_type.it_scatter) {
      var t = this.anims.getChildByName(Math.min(this.cardType, $DOUJI_config.DOUJI_config.item_type.it_wild).toString());
      t.active = true;
      t.getComponent(sp.Skeleton).setAnimation(0, "spawn", false);
      t.getComponent(sp.Skeleton).setCompleteListener(function () {
        t.getComponent(sp.Skeleton).setCompleteListener(null);
        t.getComponent(sp.Skeleton).setAnimation(0, "idle", true);
      });
      if (this.cardType > $DOUJI_config.DOUJI_config.item_type.it_scatter) {
        this.count.node.active = true;
        var o = Math.floor(this.cardType / 10);
        1 <= o && o <= 5 && (this.count.string = Math.floor(this.cardType / 10).toString());
      }
    } else {
      var i = this.cardType;
      i <= 0 && (i = gHelper.random(1, 9));
      var n = this.anims.getChildByName(i.toString());
      var r = n.getComponent(sp.Skeleton);
      n.active = true;
      r.setAnimation(0, "spawn", false);
      r.setCompleteListener(function () {
        r.setCompleteListener(null);
        if (e.cardType >= $DOUJI_config.DOUJI_config.item_type.it_scatter) {
          r.setAnimation(0, "idle", true);
          e.color.node.active = false;
        }
      });
    }
  };
  _ctor.prototype.setAnimToNone = function () {
    var e = this.cardType;
    e <= 0 && (e = gHelper.random(1, 9));
    var t = this.anims.getChildByName(e.toString());
    var o = t.getComponent(sp.Skeleton);
    t.active = true;
    var i = o.setAnimation(0, "spawn", false);
    if (i) {
      i.animationStart = 0;
      i.animationEnd = 0;
    }
  };
  _ctor.prototype.playRewardAnimAbove = function (e) {
    var t = this;
    this.rewardAnim.node.active = true;
    this.rewardAnim.setAnimation(0, "zj_shang", false);
    this.rewardAnim.setCompleteListener(function () {
      t.rewardAnim.setCompleteListener(null);
      e && e();
    });
    this.bg.node.active = true;
    var o = this.anims.getChildByName(Math.min(this.cardType, $DOUJI_config.DOUJI_config.item_type.it_wild).toString()).getComponent(sp.Skeleton);
    o.node.active = true;
    o.setAnimation(0, "win", false);
    this.scheduleOnce(function () {
      t.color.node.active = false;
      t.bg.node.active = false;
      t.count.string = (Number(t.count.string) - 1).toString();
      if (t.cardType < $DOUJI_config.DOUJI_config.item_type.it_wild2) {
        o.node.active = false;
      } else {
        o.setAnimation(0, "idle", true);
      }
    }, 1);
  };
  _ctor.prototype.playRewardAnimBelow = function (e) {
    var t = this;
    this.commonAnim.node.active = true;
    this.commonAnim.setAnimation(0, "zj_xia", false);
    this.commonAnim.setCompleteListener(function () {
      t.commonAnim.setCompleteListener(null);
      e && e();
    });
  };
  cc__decorate([ccp_property(cc.Sprite)], _ctor.prototype, "bg", undefined);
  cc__decorate([ccp_property(cc.Sprite)], _ctor.prototype, "color", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "count", undefined);
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "cardFrame", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "anims", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "commonAnim", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "rewardAnim", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.DOUJI_item = exp_DOUJI_item;