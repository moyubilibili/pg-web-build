var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.AutoSet = undefined;
var $LayerBase = require("LayerBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var exp_AutoSet = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.viewData = null;
    t.autoCount = 0;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.init = function (e) {
    this.viewData = e;
  };
  _ctor.prototype.show = function (e) {
    var t = this;
    this.autoCount = 0;
    this.node.active = true;
    var n = this.viewData.autoCount || [10, 30, 50, 80, 1e3];
    var i = cc.find("bg2/box/mid/btns", this.node);
    var o = function (e) {
      for (var n = 0; n < i.childrenCount; ++n) {
        var o = n == e ? t.viewData.color : cc.color(113, 113, 121);
        i.children[n].getChildByName("count").color = o;
      }
    };
    o(-1);
    var r = cc.find("bg2/box/bottom/roll", this.node);
    r.off("click");
    r.on("click", function () {
      0 != t.autoCount && t.close(function () {
        t.viewData.sure && t.viewData.sure(t.autoCount);
      });
    });
    var a = r.getComponent(cc.Button);
    var s = this.viewData.color;
    a.node.color = s;
    a.normalColor = s;
    a.pressedColor = s;
    a.hoverColor = s;
    a.disabledColor = cc.color(s.r, s.g, s.b, .5 * s.a);
    a.interactable = false;
    var c = function (e) {
      i.children[e].getChildByName("count").getComponent(cc.Label).string = n[e].toString();
      i.children[e].off("click");
      i.children[e].on("click", function () {
        o(e);
        t.autoCount = n[e];
        a.interactable = true;
      });
    };
    for (var l = 0; l < i.childrenCount; ++l) {
      c(l);
    }
    var h = cc.find("bg2/box/bottom/gold", this.node);
    h.getChildByName("bet").getChildByName("icon").color = this.viewData.color;
    h.getChildByName("reward").getChildByName("icon").color = this.viewData.color;
    h.getChildByName("gold").getChildByName("icon").color = this.viewData.color;
    var u = ["bet", "reward", "gold"];
    for (l = 0; l < u.length; ++l) {
      var f = h.getChildByName(u[l]).getChildByName("num").getComponent(cc.Label);
      var p = this.viewData[u[l]];
      f.string = "" + p;
    }
    var d = this.node.getChildByName("bg");
    d.opacity = 0;
    var g = cc.fadeTo(.2, 119);
    d.stopAllActions();
    d.runAction(g);
    var y = this.node.getChildByName("bg2");
    var v = y.getBoundingBox();
    y.y = -v.height;
    var m = cc.moveTo(.2, cc.v2(0, -80));
    var b = cc.callFunc(function () {
      e && e();
    });
    y.stopAllActions();
    y.runAction(cc.sequence(m, b));
    var _ = this.node.getChildByName("bg2").getChildByName("box");
    _.opacity = 0;
    var C = cc.delayTime(.32);
    var w = cc.fadeTo(.2, 255);
    _.stopAllActions();
    _.runAction(cc.sequence(C, w));
  };
  _ctor.prototype.hide = function (e) {
    var t = this;
    var n = this.node.getChildByName("bg2");
    var i = n.getBoundingBox();
    var o = cc.moveTo(.2, cc.v2(0, -i.height));
    var r = cc.callFunc(function () {
      var n = t.node.getChildByName("bg");
      n.opacity = 119;
      n.stopAllActions();
      var i = cc.fadeTo(.2, 0);
      var o = cc.callFunc(function () {
        e && e();
      });
      n.runAction(cc.sequence(i, o));
    });
    n.stopAllActions();
    n.runAction(cc.sequence(o, r));
  };
  _ctor.prototype.closeClick = function () {
    gAudio.playSound("sound/slider_effect");
    this.close();
  };
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.AutoSet = exp_AutoSet;