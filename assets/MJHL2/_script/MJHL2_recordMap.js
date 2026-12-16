var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.MJHL2_recordMap = undefined;
var $MJHL2_config = require("MJHL2_config");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_MJHL2_recordMap = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.cardFrame = null;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {};
  _ctor.prototype.init = function (e) {
    var t = this.node.getChildByName("mul2");
    t.active = e.isfree;
    var o = this.node.getChildByName("mul1");
    o.active = !e.isfree;
    var i = [2, 4, 6, 10];
    for (var n = 0; n < i.length; ++n) {
      t.getChildByName("mul" + (n + 1)).getChildByName("light").active = false;
      o.getChildByName("mul" + (n + 1)).getChildByName("light").active = false;
    }
    var r = e.isfree ? t : o;
    var l = 0;
    var c = e.isfree ? i : [1, 2, 3, 5];
    for (n = 0; n < c.length; ++n) {
      if (e.reward_bei == c[n]) {
        l = n;
        break;
      }
    }
    r.getChildByName("mul" + (l + 1)).getChildByName("light").active = true;
    for (n = 0; n < e.map.length; ++n) {
      for (var s = 0; s < e.map[n].length - 1; ++s) {
        var u = e.map[n][s];
        var d = this.node.getChildByName("line" + (n + 1)).children[$MJHL2_config.MJHL2_config.h - s - 1];
        var h = d.getChildByName("bg");
        var p = d.getChildByName("hu");
        var f = u == $MJHL2_config.MJHL2_config.item_type.free;
        var m = u == $MJHL2_config.MJHL2_config.item_type.baida;
        if (f) {
          gHelper.loadPic("image/card/hu", p, $MJHL2_config.MJHL2_config.bundleName);
          p.scale = 1.43;
        } else if (m) {
          gHelper.loadPic("image/card/baida", p, $MJHL2_config.MJHL2_config.bundleName);
          p.scale = 1;
        }
        p.active = f || m;
        h.active = !f && !m;
        if (h.active) {
          var g = h.getChildByName("color");
          var v = u > $MJHL2_config.MJHL2_config.item_cnt;
          u %= 100;
          var y = $MJHL2_config.MJHL2_config.item_frame[u];
          g.getComponent(cc.Sprite).spriteFrame = this.cardFrame.getSpriteFrame(y);
          h.getChildByName("bao").active = v;
          y = v ? "symbol_base_gold" : "symbol_base_white";
          h.getComponent(cc.Sprite).spriteFrame = this.cardFrame.getSpriteFrame(y);
        }
      }
    }
  };
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "cardFrame", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.MJHL2_recordMap = exp_MJHL2_recordMap;