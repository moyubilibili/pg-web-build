var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.DOUJI_recordMap = undefined;
var $DOUJI_config = require("DOUJI_config");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_DOUJI_recordMap = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.cardFrame = null;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {};
  _ctor.prototype.init = function (e) {
    this.node.getChildByName("mask").active = e.score > 0;
    this.node.getChildByName("frame2").active = e.score > 0;
    for (var t = 0; t < e.map.length; ++t) {
      for (var o = 0; o < e.map[t].length; ++o) {
        var i = e.map[t][o];
        var n = (u = (d = this.node.getChildByName("frame").getChildByName("line" + (t + 1))).getChildByName(o.toString())).getChildByName("bg");
        (h = u.getChildByName("hu")).active = false;
        h.scale = 1.2;
        n.active = true;
        if (n.active) {
          var r = n.getChildByName("color");
          var a = e.map[t][o];
          if (-1 == a) {
            a = $DOUJI_config.DOUJI_config.item_type.it_wild;
          } else if (-2 == a) {
            a = $DOUJI_config.DOUJI_config.item_type.it_wild2;
          } else if (-3 == a) {
            a = $DOUJI_config.DOUJI_config.item_type.it_wild3;
          } else if (-4 == a) {
            a = $DOUJI_config.DOUJI_config.item_type.it_wild4;
          } else {
            -5 == a && (a = $DOUJI_config.DOUJI_config.item_type.it_wild5);
          }
          14 == a && (a = 15);
          if (13 == a) {
            u.zIndex = 20;
          } else if (a > 13) {
            u.zIndex = 10;
          } else if (h.active) {
            u.zIndex = 5;
          } else {
            u.zIndex = 0;
          }
          var l = $DOUJI_config.DOUJI_config.item_frame[a];
          r.getComponent(cc.Sprite).spriteFrame = this.cardFrame.getSpriteFrame(l);
        }
      }
    }
    if (e.score > 0) {
      var s = e.disappear;
      for (t = 0; t < e.map.length; t++) {
        var d = this.node.getChildByName("frame2").getChildByName("line" + (t + 1));
        for (o = 0; o < e.map[t].length; o++) {
          var u;
          (u = d.getChildByName(o.toString())).active = false;
          for (var p = 0; p < s.length; ++p) {
            var h;
            var g = Math.floor(s[p] / 10);
            var m = s[p] % 10;
            if (g == t && m == o) {
              u.active = true;
              n = u.getChildByName("bg");
              (h = u.getChildByName("hu")).active = true;
              h.scale = 1.2;
              n.active = true;
              if (n.active) {
                r = n.getChildByName("color");
                if (-1 == (i = e.map[t][o])) {
                  i = $DOUJI_config.DOUJI_config.item_type.it_wild;
                } else if (-2 == i) {
                  i = $DOUJI_config.DOUJI_config.item_type.it_wild2;
                } else if (-3 == i) {
                  i = $DOUJI_config.DOUJI_config.item_type.it_wild3;
                } else if (-4 == i) {
                  i = $DOUJI_config.DOUJI_config.item_type.it_wild4;
                } else {
                  -5 == i && (i = $DOUJI_config.DOUJI_config.item_type.it_wild5);
                }
                14 == i && (i = 15);
                if (13 == i) {
                  u.zIndex = 20;
                } else if (i > 13) {
                  u.zIndex = 10;
                } else if (h.active) {
                  u.zIndex = 5;
                } else {
                  u.zIndex = 0;
                }
                l = $DOUJI_config.DOUJI_config.item_frame[i];
                r.getComponent(cc.Sprite).spriteFrame = this.cardFrame.getSpriteFrame(l);
              }
            }
          }
        }
      }
    }
  };
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "cardFrame", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.DOUJI_recordMap = exp_DOUJI_recordMap;