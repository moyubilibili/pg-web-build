var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.GoldRoll = undefined;
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var exp_GoldRoll = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.timeInfo = {
      cur: 0,
      tar: 0
    };
    t.countInfo = {
      cur: 0,
      tar: 0,
      add: 0
    };
    t.onPlay = false;
    t.dir = true;
    t.isInt = false;
    t.endCall = null;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.play = function (e, t, n, i) {
    undefined === i && (i = false);
    e = Number(e);
    t = Number(t);
    n = Number(n);
    var o = this.node.getComponent(cc.Label);
    if (o) {
      var r = cc.game.getFrameRate();
      this.countInfo.add = (t - e) / n / r;
      this.countInfo.cur = e;
      this.countInfo.tar = t;
      this.timeInfo.cur = 0;
      this.timeInfo.tar = n;
      this.dir = this.countInfo.add >= 0;
      this.isInt = i;
      o.string = i ? e : e.toFixed(2);
      this.onPlay = true;
    } else {
      console.error("goldroll label not found");
    }
  };
  _ctor.prototype.pause = function () {
    this.onPlay = false;
  };
  _ctor.prototype.resume = function () {
    this.onPlay = true;
  };
  _ctor.prototype.stop = function () {
    this.pause();
  };
  _ctor.prototype.update = function (e) {
    if (this.onPlay) {
      var t = this.node.getComponent(cc.Label);
      var n = this.countInfo;
      this.timeInfo.cur += e;
      if (this.timeInfo.cur > this.timeInfo.tar) {
        this.onPlay = false;
        t.string = this.isInt ? n.tar.toString() : n.tar.toFixed(2);
        this.endCall && this.endCall();
      } else {
        t.string = this.isInt ? Math.ceil(n.cur).toString() : n.cur.toFixed(2);
        var i = n.cur + n.add;
        n.cur = Number(i);
        (this.dir ? n.cur > n.tar : n.cur < n.tar) && (n.cur = n.tar);
      }
    }
  };
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.GoldRoll = exp_GoldRoll;