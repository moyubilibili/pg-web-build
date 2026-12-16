var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.MJHL_recordMap = undefined;
var $MJHL_config = require("MJHL_config");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_MJHL_recordMap = function (e) {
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
    var c = 0;
    var a = e.isfree ? i : [1, 2, 3, 5];
    for (n = 0; n < a.length; ++n) {
      if (e.reward_bei == a[n]) {
        c = n;
        break;
      }
    }
    r.getChildByName("mul" + (c + 1)).getChildByName("light").active = true;
    $MJHL_config.MJHL_config.w;
    $MJHL_config.MJHL_config.h;
    for (n = 0; n < e.map.length; ++n) {
      for (var s = 0; s < e.map[n].length - 1; ++s) {
        var u = e.map[n][s];
        var d = this.node.getChildByName("line" + (n + 1)).children[$MJHL_config.MJHL_config.h - s - 1];
        var h = d.getChildByName("bg");
        var p = d.getChildByName("hu");
        var f = u == $MJHL_config.MJHL_config.item_type.free;
        var m = u == $MJHL_config.MJHL_config.item_type.baida;
        if (f) {
          gHelper.loadPic("image/card/hu", p, $MJHL_config.MJHL_config.bundleName);
        } else {
          m && gHelper.loadPic("image/card/baida", p, $MJHL_config.MJHL_config.bundleName);
        }
        p.active = f || m;
        h.active = !f && !m;
        if (h.active) {
          var g = h.getChildByName("color");
          var v = u > $MJHL_config.MJHL_config.item_cnt;
          0 == (u %= 10) && (u = $MJHL_config.MJHL_config.item_type.baida);
          var y = $MJHL_config.MJHL_config.item_frame[u];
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
exports.MJHL_recordMap = exp_MJHL_recordMap;