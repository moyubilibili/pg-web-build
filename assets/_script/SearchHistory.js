var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SearchHistory = undefined;
var $LayerBase = require("LayerBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_SearchHistory = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.list = null;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.init = function (e) {
    var t = this;
    var n = this.list.content;
    var i = 0;
    var o = gConfig.getGameAllConfig("name");
    var r = function (r) {
      var a = n.children[i];
      a || ((a = cc.instantiate(n.children[0])).parent = n);
      a.active = true;
      a.children[0].getComponent(cc.Label).string = o[r].zh_name;
      a.off("click");
      a.on("click", function () {
        e(r, o[r].id, o[r].zh_name);
        t.close();
      });
      i++;
    };
    for (var a in o) {
      r(a);
    }
  };
  _ctor.prototype.show = function (e) {
    this.list.node.opacity = 0;
    this.list.node.x = 260;
    var t = cc.moveTo(.15, 233, this.list.node.y);
    var n = cc.fadeTo(.15, 255);
    var i = cc.callFunc(function () {
      e && e();
    });
    this.list.node.runAction(cc.sequence(cc.spawn(t, n), i));
    var o = this.node.getChildByName("bg");
    o.opacity = 0;
    o.runAction(cc.fadeTo(.1, 128));
  };
  _ctor.prototype.hide = function (e) {
    this.list.node.opacity = 255;
    this.list.node.x = 233;
    var t = cc.moveTo(.15, 260, this.list.node.y);
    var n = cc.fadeTo(.15, 0);
    var i = cc.callFunc(function () {
      e && e();
    });
    this.list.node.runAction(cc.sequence(cc.spawn(t, n), i));
    var o = this.node.getChildByName("bg");
    o.opacity = 128;
    o.runAction(cc.fadeTo(.1, 0));
  };
  _ctor.prototype.btnClick = function () {};
  _ctor.prototype.closeClick = function () {
    this.close();
  };
  cc__decorate([ccp_property(cc.ScrollView)], _ctor.prototype, "list", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.SearchHistory = exp_SearchHistory;