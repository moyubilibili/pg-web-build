Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.EventDispatcher = undefined;
var exp_EventDispatcher = function () {
  function _ctor() {
    this.events = new Map();
    this.noNodeEvent = {};
  }
  _ctor.prototype.on = function (e, t, n) {
    this.events.has(e) || this.events.set(e, {
      auto: 0,
      listeners: {}
    });
    var i = this.events.get(e);
    var o = ++i.auto;
    i.listeners[o] = {
      cb: t.bind(n),
      target: n
    };
    var r = {
      name: e,
      id: o,
      target: n
    };
    if (!n.node) {
      var a = gPlayer.getPos();
      this.noNodeEvent[a] || (this.noNodeEvent[a] = []);
      this.noNodeEvent[a].push(r);
    }
    return r;
  };
  _ctor.prototype.off = function (e) {
    var t = e.name;
    this.events.has(t) && delete this.events.get(t).listeners[e.id];
  };
  _ctor.prototype.emit = function (e) {
    var t = [];
    for (var n = 1; n < arguments.length; n++) {
      t[n - 1] = arguments[n];
    }
    var i = this.events.has(e);
    if (i) {
      var o = this.events.get(e);
      Object.keys(o.listeners).forEach(function (e) {
        var n = o.listeners[e];
        if (cc.isValid(n.target, true)) {
          n.cb.apply(n, t);
        } else {
          delete o.listeners[e];
        }
      });
    }
  };
  _ctor.prototype.clearByName = function (e) {
    this.events.delete(e);
  };
  _ctor.prototype.clearByPos = function (e) {
    var t = this.noNodeEvent[e];
    if (t && t.length > 0) {
      for (var n = 0; n < t.length; ++n) {
        var i = t[n];
        this.off(i);
      }
    }
  };
  return _ctor;
}();
exports.EventDispatcher = exp_EventDispatcher;