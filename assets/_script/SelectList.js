var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
var $LayerBase = require("LayerBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var def_SelectList = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.content = null;
    t.item = null;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.init = function (e) {
    var t = this;
    this.cb = e.cb;
    var n = e.data;
    e.id;
    var i = this.item;
    this.content.removeAllChildren();
    var o = function (e) {
      if (!Object.prototype.hasOwnProperty.call(n, e)) {
        return "continue";
      }
      var o = cc.instantiate(i);
      o.active = true;
      o.children[0].getComponent(cc.Label).string = n[e];
      o.x = 0;
      o.parent = r.content;
      o.on("click", function () {
        t.cb(e);
        t.node.active = false;
      });
    };
    var r = this;
    for (var a in n) {
      o(a);
    }
  };
  _ctor.prototype.onClick = function (e, t) {
    "close" != t || (this.node.active = false);
  };
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "content", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "item", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.default = def_SelectList;