var o;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.BHSJ_item = undefined;
var $BHSJ_config = require("BHSJ_config");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_BHSJ_item = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.color = null;
    t.blur = null;
    t.cardFrame = null;
    t.spineNode = null;
    t.kuang = null;
    t.frame = null;
    t.light = null;
    t.shine = null;
    t.num = null;
    t.cardType = -1;
    t.isBlur = false;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    this.shine.active = false;
    this.light.active = false;
    this.frame.active = false;
    this.kuang.active = false;
    this.reset();
  };
  _ctor.prototype.reset = function () {
    this.setBlur(false);
    this.frame.active = false;
    this.num.node.active = false;
    this.spineNode.active = false;
    this.kuang.active = false;
  };
  _ctor.prototype.setType = function (e) {
    this.cardType = e;
    this.setBlur(this.isBlur);
    this.checkSpecail();
  };
  _ctor.prototype.setBlur = function (e) {
    this.isBlur = e;
    this.blur.node.active = e;
    this.updateColor();
    e || this.checkSpecail();
  };
  _ctor.prototype.setNum = function (e) {
    var t = e;
    this.num.node.active = t;
    t && (this.num.string = e);
  };
  _ctor.prototype.updateColor = function () {
    $BHSJ_config.BHSJ_config.item_type;
    var e = $BHSJ_config.BHSJ_config.item_frame[this.cardType];
    if (e) {
      this.color.spriteFrame = this.cardFrame.getSpriteFrame(e);
      if (this.isBlur) {
        e += "_blur";
        this.color.node.active = true;
        this.spineNode.active = false;
        this.blur.spriteFrame = this.cardFrame.getSpriteFrame(e);
      }
    }
  };
  _ctor.prototype.randomType = function () {
    var e = $BHSJ_config.BHSJ_config;
    var t = gHelper.random(0, e.item_cnt - 1);
    this.setType(t);
  };
  _ctor.prototype.isSpecail = function (e) {
    var t = $BHSJ_config.BHSJ_config.item_type;
    var i = [t.wild, t.free];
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
    $BHSJ_config.BHSJ_config.item_type;
    if (this.isSpecail(this.cardType)) {
      this.setSpineAni("idle", true);
    } else {
      this.spineNode.active = false;
    }
  };
  _ctor.prototype.playLineAni = function (e) {
    var t = this;
    undefined === e && (e = 0);
    if (e > 0) {
      this.num.node.active = true;
      this.num.node.opacity = 0;
      var i = cc.fadeTo(.3, 255);
      this.num.node.runAction(i);
      this.num.string = "" + e.toFixed(2);
    } else {
      this.num.node.active = false;
    }
    this.shine.active = true;
    this.shine.opacity = 255;
    var o = cc.fadeTo(.3, 0);
    this.shine.runAction(o);
    this.kuang.active = true;
    this.playAnimClip(this.kuang, true);
    this.frame.active = true;
    this.playAnimClip(this.frame, true);
    var n = cc.delayTime(.4);
    var c = cc.callFunc(function () {
      t.frame.active = false;
    });
    this.frame.runAction(cc.sequence(n, c));
    this.setSpineAni("win", false, function () {
      t.setSpineAni("win_idle", true);
    });
  };
  _ctor.prototype.playWildAni = function () {
    var e = this;
    this.light.active = true;
    this.playAnimClip(this.light, false);
    var t = cc.delayTime(.8);
    var i = cc.callFunc(function () {
      e.light.active = false;
    });
    this.light.runAction(cc.sequence(t, i));
  };
  _ctor.prototype.playWinAni = function () {
    this.reset();
    var e = $BHSJ_config.BHSJ_config.item_type;
    if (this.cardType <= e.free) {
      this.setSpineAni("idle", true);
    } else {
      this.setSpineAni("win_idle", true);
    }
  };
  _ctor.prototype.playFreeDownAni = function (e) {
    var t = this;
    if (this.cardType == $BHSJ_config.BHSJ_config.item_type.free) {
      if (1 == e) {
        this.setSpineAni("fastspin_start", false, function () {
          t.setSpineAni("fastspin_idle", true);
        });
      } else if (2 == e) {
        this.setSpineAni("spawn", false, function () {
          t.setSpineAni("idle", true);
        });
      } else if (3 == e) {
        this.setSpineAni("pulse", true);
      } else if (4 == e) {
        var i = cc.scaleTo(.15, 1.1);
        var o = cc.callFunc(function () {
          t.setSpineAni("spawn", false, function () {
            t.setSpineAni("idle", true);
          });
        });
        var n = cc.scaleTo(.15, 1);
        this.node.runAction(cc.sequence(i, o, n));
      } else {
        5 == e && this.setSpineAni("idle", true);
      }
    }
  };
  _ctor.prototype.setSpineAni = function (e, t, i) {
    var o = this;
    this.spineNode.active = true;
    var n = $BHSJ_config.BHSJ_config.item_spine_path[this.cardType];
    $BHSJ_config.BHSJ_config.bundle.load(n, sp.SkeletonData, function (n, c) {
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
  cc__decorate([ccp_property(cc.Sprite)], _ctor.prototype, "blur", undefined);
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "cardFrame", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "spineNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "kuang", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "frame", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "light", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "shine", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "num", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.BHSJ_item = exp_BHSJ_item;