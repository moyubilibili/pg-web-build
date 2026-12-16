var n;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SJDDJ_recordMap = undefined;
var $SJDDJ_config = require("SJDDJ_config");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_SJDDJ_recordMap = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.cardFrame = null;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {};
  _ctor.prototype.init = function (e) {
    var t = this.node.getChildByName("bg");
    var o = this.node.getChildByName("freebg");
    var n = this.node.getChildByName("bgmask");
    var i = this.node.getChildByName("freemask");
    t.active = !e.isfree;
    o.active = e.isfree;
    n.active = false;
    i.active = false;
    var r = this.node.getChildByName("normalMap");
    var a = this.node.getChildByName("rewardlMap");
    a.active = false;
    for (var l = 0; l < e.map.length; l++) {
      var s = r.getChildByName("line" + (l + 1));
      for (var u = 0; u < e.map[l].length; u++) {
        var d = (v = s.getChildByName(u.toString())).getChildByName("guan1");
        var p = v.getChildByName("guan2");
        var h = v.getChildByName("bg");
        var m = v.getChildByName("hu");
        p.active = false;
        var g = (_ = e.map[l][u]) > $SJDDJ_config.SJDDJ_config.item_cnt;
        0 == (_ %= 10) && (_ = $SJDDJ_config.SJDDJ_config.item_type.baida);
        var f = $SJDDJ_config.SJDDJ_config.item_frame[_];
        m.getComponent(cc.Sprite).spriteFrame = this.cardFrame.getSpriteFrame(f);
        h.active = g;
        d.active = _ == $SJDDJ_config.SJDDJ_config.item_type.free && 0 == e.score;
      }
    }
    if (e.score > 0) {
      n.active = !e.isfree;
      i.active = e.isfree;
      a.active = true;
      var y = e.disappear;
      for (l = 0; l < e.map.length; l++) {
        s = a.getChildByName("line" + (l + 1));
        for (u = 0; u < e.map[l].length; u++) {
          var v;
          (v = s.getChildByName(u.toString())).active = false;
          for (var S = 0; S < y.length; ++S) {
            var _;
            var C = Math.floor(y[S] / 10);
            var D = y[S] % 10;
            if (C == l && D == u) {
              v.active = true;
              d = v.getChildByName("guan1");
              p = v.getChildByName("guan2");
              h = v.getChildByName("bg");
              m = v.getChildByName("hu");
              p.active = true;
              g = (_ = e.map[l][u]) > $SJDDJ_config.SJDDJ_config.item_cnt;
              0 == (_ %= 10) && (_ = $SJDDJ_config.SJDDJ_config.item_type.baida);
              f = $SJDDJ_config.SJDDJ_config.item_frame[_];
              m.getComponent(cc.Sprite).spriteFrame = this.cardFrame.getSpriteFrame(f);
              h.active = g;
              d.active = _ == $SJDDJ_config.SJDDJ_config.item_type.free && 0 == e.score;
            }
          }
        }
      }
    }
  };
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "cardFrame", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.SJDDJ_recordMap = exp_SJDDJ_recordMap;