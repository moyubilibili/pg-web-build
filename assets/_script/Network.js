Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.NetWork = undefined;
var $Events = require("Events");
var $PlayerInfoMgr = require("PlayerInfoMgr");
var $Http = require("Http");
var $NetInterface = require("NetInterface");
var $NetNode = require("NetNode");
var c = {
  kick_login: 1,
  tip: 2,
  kick_game: 3
};
var exp_NetWork = function () {
  function _ctor() {
    this.http = null;
    this.socket = null;
    cc.game.on(cc.game.EVENT_SHOW, this.onShow, this);
    cc.game.on(cc.game.EVENT_HIDE, this.onHide, this);
    this.http = new $Http.Http();
  }
  _ctor.prototype.request = function (e, t, n) {
    undefined === t && (t = {});
    e = gConfig.server.http + e;
    (n = n || {}).mask = Boolean(n.mask);
    n.crypto = Boolean(n.crypto);
    n.method = n.method || "POST";
    var i = n.failTip;
    undefined === n.failTip && (i = true);
    n.mask && gUI.enableMask(e, true);
    this.http.request(e, t, n.method, function (t) {
      console.log("data: ", t);
      gUI.enableMask(e, false);
      if (200 == t.code) {
        n.success && n.success(t.data);
      } else {
        i && gUI.showTip(t.info);
        n.fail && n.fail(t);
      }
    }, function (t) {
      gUI.enableMask(e, false);
      i && gUI.showConfrim({
        title: "提示",
        content: t,
        sure: function () {}
      });
      n.fail && n.fail(t);
    }, n.crypto);
  };
  _ctor.prototype.connect = function (e) {
    this.socket || (this.socket = new $NetNode.NetNode(this.onStateCall.bind(this), this.onMessageCall.bind(this)));
    return this.socket.connect(e);
  };
  _ctor.prototype.send = function (e, t, n) {
    undefined === n && (n = false);
    if (!this.socket) {
      console.error("socket 未连接! 调用发送接口");
      return false;
    }
    n && gUI.enableMask(e, true);
    $Events.ExLogEvent[e] || console.log(e, t);
    var o = this.socket.send(e, t);
    gConfig.contorlTets && (gPlayer.finalSend = {
      type: e,
      data: t
    });
    return o;
  };
  _ctor.prototype.rejectReconnect = function () {
    if (this.socket) {
      this.socket.rejectReconnect();
    } else {
      console.error("socket 未连接! 调用取消重连接口");
    }
  };
  _ctor.prototype.close = function () {
    if (this.socket) {
      this.socket.close();
    } else {
      console.error("socket 未连接! 调用关闭接口");
    }
  };
  _ctor.prototype.quitGame = function () {
    this.send($Events.GameEvent.QUIT_ROOM, {}, true);
  };
  _ctor.prototype.onShow = function () {
    console.log("切换到前台");
  };
  _ctor.prototype.onHide = function () {
    console.log("切换到后台");
    this.socket;
  };
  _ctor.prototype.onStateCall = function (e) {
    var t = this;
    console.log(e);
    if (!(e == $NetInterface.NetWorkState.CLOSED)) {
      if (e == $NetInterface.NetWorkState.CLOSEDING) {
        gUI.showMask("网路繁忙...");
      } else if (e == $NetInterface.NetWorkState.CONNECTING) {
        gUI.showMask("网路繁忙...");
      } else if (e == $NetInterface.NetWorkState.CONNECTSUCCESS || e == $NetInterface.NetWorkState.RECONNECTSUCCESS) {
        this.send($Events.GameEvent.CONNECT, {
          token: gPlayer.getInfo("token")
        }, true);
      } else {
        e == $NetInterface.NetWorkState.RECONNECT || e == $NetInterface.NetWorkState.RECONNECTFAIL && (gUI.hideMask(), gUI.showConfrim({
          content: "网络连接失败, 请检查网络后重试",
          sure: function () {
            if (gPlayer.getPos() != $PlayerInfoMgr.PlayerPos.login) {
              t.rejectReconnect();
              t.close();
              gUI.clearLayer();
              gUI.showLayer(gConfig.layer.login, false);
            }
          }
        }));
      }
    }
    gEvent.emit($Events.GameEvent.SOCKET_STATE, e);
  };
  _ctor.prototype.onMessageCall = function (e) {
    var t = $Events.GameEvent;
    var n = e.event;
    if (n != t.HEART) {
      gUI.enableMask(n, false);
      $Events.ExLogEvent[n] || console.log(e);
      if (n == t.CONNECT) {
        gUI.hideMask();
        gPlayer.updateAllInfo(e.data);
        if (gPlayer.getPos() == $PlayerInfoMgr.PlayerPos.game) {
          if (!gPlayer.getInfo("rid")) {
            return void gUI.showConfrim({
              content: "房间已经解散。",
              sure: function () {
                gUI.quitGame();
              }
            });
          }
          var r = gPlayer.getGame();
          this.send($Events.GameEvent.ENTER_ROOM, {
            gtype: gConfig.getGameIdByName(r),
            level: 1
          }, true);
        }
        gNotice.setSysNotice(e.data.agent_notice);
      } else if (n == t.ERROR) {
        var a = e.data.state;
        var s = c;
        gUI.hideMask();
        switch (a) {
          case s.kick_login:
            this.rejectReconnect();
            this.close();
            gUI.showConfrim({
              content: e.data.info,
              sure: function () {
                if (gPlayer.getPos() != $PlayerInfoMgr.PlayerPos.login) {
                  gUI.clearLayer();
                  gUI.showLayer(gConfig.layer.login, false);
                }
              }
            });
            break;
          case s.kick_game:
            gUI.showConfrim({
              content: e.data.info,
              sure: function () {
                gUI.quitGame();
              }
            });
            break;
          case s.tip:
            gUI.showConfrim({
              content: e.data.info,
              sure: function () {
                gPlayer.getPos() == $PlayerInfoMgr.PlayerPos.loading && gUI.quitGame();
              }
            });
        }
      } else if (n == t.GOLD) {
        gPlayer.setInfo("gold", e.data.gold);
        gPlayer.setInfo("bank", e.data.bank);
      } else if (n == t.OTHER_GAME_QUIT) {
        gPlayer.setInfo("gold", e.data.gold);
      } else if (n == t.ENTER_ROOM) {
        gPlayer.setInfo("rid", e.data.rid);
      } else if (n == t.ROOM_INFO) {
        if (typeof gConfig !== "undefined" && gConfig.unlimitedGold) { e.data.gold = 999999999; }
        gPlayer.setInfo("roomInfo", e.data);
      } else if (n == t.GAME_HOT) {
        gPlayer.setHotGame(e.data.gtypes);
      } else if (!(n == t.GAME_COLLECT)) {
        if (n == t.QUIT_ROOM) {
          gUI.quitGame();
          gPlayer.setInfo("gold", e.data.gold);
          gPlayer.setInfo("bank", e.data.bank);
        } else if (n == t.NICK_NAME) {
          gPlayer.setInfo("nickname", e.data.name);
        } else if (n == t.BANK_INOUT) {
          gUI.showTip("操作成功");
          gPlayer.setInfo("gold", e.data.gold);
          gPlayer.setInfo("bank", e.data.bank);
        } else if (n == t.BANK_TRANS) {
          gUI.showTip("赠送成功");
          gPlayer.setInfo("gold", e.data.gold);
          gPlayer.setInfo("bank", e.data.bank);
        } else if (n == t.AGENT_LV) {
          gPlayer.setInfo("power", e.data.power);
        } else {
          n == t.GET_GAME_TIME && gPlayer.updateAllInfo(e.data);
        }
      }
      gEvent.emit(n, e);
      gConfig.contorlTets && gEvent.emit($Events.GameEvent.CONTROL_TEST, e);
    }
  };
  return _ctor;
}();
exports.NetWork = exp_NetWork;