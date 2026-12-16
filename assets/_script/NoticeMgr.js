Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.NoticeMgr = exports.NoticeType = undefined;
var i;
var $Events = require("Events");
(function (e) {
  e[e.game = 1] = "game";
  e[e.default = 2] = "default";
})(i = exports.NoticeType || (exports.NoticeType = {}));
var exp_NoticeMgr = function () {
  function _ctor() {
    var e = this;
    this.gameNotice = [];
    this._speed = 1.5;
    this.sysNotice = "";
    this.defNotice = "欢迎来到 <color=#04E5FE>KGames<color=#04E5FE> <color=#ffffff>祝您玩得开心，狂爆金币，一路发发发！<color=#ffffff>";
    gEvent.on($Events.GameEvent.ROLL_NOTICE, this.onGameNoticeMsg, this);
    gEvent.on($Events.GameEvent.SYS_NOTICE, function (t) {
      e.sysNotice = t.data.string;
    }, this);
  }
  _ctor.prototype.getGameNotice = function () {
    if (this.gameNotice.length > 0) {
      return this.gameNotice.shift();
    } else {
      return {
        type: i.default,
        default: this.defNotice
      };
    }
  };
  _ctor.prototype.getSysNotice = function () {
    return this.sysNotice;
  };
  _ctor.prototype.setSysNotice = function (e) {
    this.sysNotice = e;
  };
  Object.defineProperty(_ctor.prototype, "speed", {
    get: function () {
      return this._speed;
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.onGameNoticeMsg = function (e) {
    var t = e.data;
    t.type = i.game;
    this.gameNotice.push(t);
  };
  return _ctor;
}();
exports.NoticeMgr = exp_NoticeMgr;