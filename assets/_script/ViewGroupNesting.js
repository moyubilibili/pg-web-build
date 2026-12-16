var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ViewGroupNesting = undefined;
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var exp_ViewGroupNesting = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.events = [];
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    this.node.on(cc.Node.EventType.TOUCH_START, this.onTouchHandle, this, true);
    this.node.on(cc.Node.EventType.TOUCH_MOVE, this.onTouchHandle, this, true);
    this.node.on(cc.Node.EventType.TOUCH_END, this.onTouchHandle, this, true);
    this.node.on(cc.Node.EventType.TOUCH_CANCEL, this.onTouchHandle, this, true);
  };
  _ctor.prototype.onTouchHandle = function (e) {
    if (!e.sham && !e.simulate && e.target !== this.node) {
      var t = new cc.Event.EventTouch(e.getTouches(), e.bubbles);
      t.type = e.type;
      t.touch = e.touch;
      t.sham = true;
      this.events.push(t);
    }
  };
  _ctor.prototype.update = function () {
    if (0 !== this.events.length) {
      for (var e = 0; e < this.events.length; e++) {
        this.node.dispatchEvent(this.events[e]);
      }
      this.events.length = 0;
    }
  };
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.ViewGroupNesting = exp_ViewGroupNesting;