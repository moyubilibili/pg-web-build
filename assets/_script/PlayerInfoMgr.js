Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.PlayerInfoMgr = exports.PlayerPos = undefined;
var i;
var $Events = require("Events");
(function (e) {
  e[e.none = 0] = "none";
  e[e.login = 1] = "login";
  e[e.hall = 2] = "hall";
  e[e.loading = 3] = "loading";
  e[e.game = 4] = "game";
})(i = exports.PlayerPos || (exports.PlayerPos = {}));
var exp_PlayerInfoMgr = function () {
  function _ctor() {
    this.info = {};
    this.timeSpace = 0;
    this.timer = null;
    this.pos = i.none;
    this.onGameName = "";
    this.hotGames = null;
    this.gameVsersion = {};
    this.onUpdateGame = "";
    this.finalSend = null;
    this.getCodeTime = {
      cur: 0,
      space: 30
    };
  }
  _ctor.prototype.init = function () {
    this.timeSpace = 1 / cc.game.getFrameRate();
    this.timer = setInterval(this.update.bind(this), 1e3 * this.timeSpace);
    gEvent.on($Events.GameEvent.PHONE_CODE, this.startCodeTime, this);
  };
  _ctor.prototype.updateAllInfo = function (e, t) {
    undefined === t && (t = true);
    for (var n in e) {
      this.setInfo(n, e[n], false);
    }
    if (typeof gConfig !== "undefined" && gConfig.unlimitedGold) { this.info.gold = 999999999; this.info.bank = 0; }
    t && gEvent.emit($Events.GameEvent.UPD_USER, this.info);
  };
  _ctor.prototype.getInfo = function (e) {
    undefined === e && (e = "");
    if (e) {
      return this.info[e];
    } else {
      return this.info;
    }
  };
  _ctor.prototype.setInfo = function (e, t, n) {
    undefined === n && (n = true);
    if (typeof gConfig !== "undefined" && gConfig.unlimitedGold && e === "gold") { t = 999999999; }
    this.info[e] = t;
    n && gEvent.emit($Events.GameEvent.UPD_USER, this.info);
  };
  _ctor.prototype.codeTime = function () {
    return Math.ceil(this.getCodeTime.cur);
  };
  _ctor.prototype.canGetCode = function () {
    return this.getCodeTime.cur <= 0;
  };
  _ctor.prototype.setPos = function (e) {
    this.pos = e;
  };
  _ctor.prototype.getPos = function () {
    return this.pos;
  };
  _ctor.prototype.setGame = function (e) {
    this.onGameName = e;
  };
  _ctor.prototype.getGame = function () {
    return this.onGameName;
  };
  _ctor.prototype.getLikeGamesCache = function () {
    var e = this.info.uid;
    var t = cc.sys.localStorage.getItem("likegame_" + e);
    if (t) {
      return t.split("|");
    } else {
      return [];
    }
  };
  _ctor.prototype.getHotGames = function () {
    if (!this.hotGames) {
      var e = this.info.hot;
      var t = [];
      for (var n = 0; n < e.length; ++n) {
        t.push(gConfig.getGameNameById(e[n]));
      }
      this.hotGames = t;
    }
    return this.hotGames;
  };
  _ctor.prototype.setHotGame = function (e) {
    this.info.hot = e;
    this.hotGames = null;
  };
  _ctor.prototype.startCodeTime = function () {
    this.getCodeTime.cur = this.getCodeTime.space;
  };
  _ctor.prototype.update = function () {
    if (this.getCodeTime.cur > 0) {
      this.getCodeTime.cur -= this.timeSpace;
      this.getCodeTime.cur <= 0 && (this.getCodeTime.cur = 0);
    }
  };
  return _ctor;
}();
exports.PlayerInfoMgr = exp_PlayerInfoMgr;