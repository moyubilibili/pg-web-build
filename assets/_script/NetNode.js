Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.NetNode = undefined;
var $Events = require("Events");
var $NetInterface = require("NetInterface");
var $Socket = require("Socket");
var exp_NetNode = function () {
  function _ctor(e, t) {
    this._isSocketInit = false;
    this._socket = null;
    this._state = $NetInterface.NetWorkState.CLOSED;
    this._socketUrl = null;
    this._keepAliveTimer = null;
    this._receiveMsgTimer = null;
    this._reconnectTimer = null;
    this._heartTime = 5e3;
    this._receiveTime = 1e4;
    this._reconnetTimeOut = 2e3;
    this._autoReconnect = 10;
    this._isReconnet = false;
    this._reconnectCount = 10;
    console.log("创建 socket");
    this._socket = new $Socket.Socket();
    this.netWorkStateCB = e;
    this.onMessageCB = t;
  }
  _ctor.prototype.connect = function (e) {
    return !(!this._socket || this._state != $NetInterface.NetWorkState.CLOSED || (this.netWorkStateCB($NetInterface.NetWorkState.CONNECTING), this._isSocketInit || this.initSocket(), this._state = $NetInterface.NetWorkState.CONNECTING, !this._socket.connect(e) || (this._socketUrl = e, 0)));
  };
  _ctor.prototype.close = function () {
    if (this._state != $NetInterface.NetWorkState.CLOSED) {
      this.clearTimer();
      this.netWorkStateCB($NetInterface.NetWorkState.CLOSEDING);
      this._state = $NetInterface.NetWorkState.CLOSED;
      this._socket && this._socket.close();
    }
  };
  _ctor.prototype.onClosed = function () {
    var e = this;
    this.clearTimer();
    this._state = $NetInterface.NetWorkState.CLOSED;
    this.netWorkStateCB($NetInterface.NetWorkState.CLOSED);
    if (this.isAutoReconnect()) {
      this._isReconnet = true;
      this.netWorkStateCB($NetInterface.NetWorkState.RECONNECT);
      this._reconnectTimer = setTimeout(function () {
        e._socket.close();
        e.connect(e._socketUrl);
        if (e._autoReconnect > 0) {
          e._autoReconnect -= 1;
          console.log("第" + (e._reconnectCount - e._autoReconnect) + "次重新连接");
        }
      }, this._reconnetTimeOut);
    } else if (this._isReconnet) {
      console.log("重新连接失败");
      this.netWorkStateCB($NetInterface.NetWorkState.RECONNECTFAIL);
      this.rejectReconnect();
    }
  };
  _ctor.prototype.maxReConnect = function () {
    return this._reconnectCount;
  };
  _ctor.prototype.curReConnect = function () {
    return this._reconnectCount - this._autoReconnect;
  };
  _ctor.prototype.onConnected = function () {
    this._state = $NetInterface.NetWorkState.CONNECTSUCCESS;
    if (this._isReconnet) {
      this.netWorkStateCB($NetInterface.NetWorkState.RECONNECTSUCCESS);
    } else {
      this.netWorkStateCB($NetInterface.NetWorkState.CONNECTSUCCESS);
    }
    this.openReconnect();
    this._isReconnet = false;
    this.resetHearbeatTimer();
  };
  _ctor.prototype.onMessage = function (e) {
    e = $NetInterface.ProtocolHelper.unPackage(e);
    this.onMessageCB(e);
    this.resetReceiveMsgTimer();
  };
  _ctor.prototype.send = function (e, t) {
    if (this._state == $NetInterface.NetWorkState.CONNECTSUCCESS) {
      var n = $NetInterface.ProtocolHelper.package(e, t);
      this._socket.send(n);
      return true;
    }
    console.log("发送失败:", e, this._state);
    return false;
  };
  _ctor.prototype.onError = function () {};
  _ctor.prototype.resetReceiveMsgTimer = function () {
    var e = this;
    null !== this._receiveMsgTimer && clearTimeout(this._receiveMsgTimer);
    this._receiveMsgTimer = setTimeout(function () {
      e._socket.close();
    }, this._receiveTime);
  };
  _ctor.prototype.resetHearbeatTimer = function () {
    var e = this;
    null !== this._keepAliveTimer && clearTimeout(this._keepAliveTimer);
    this._keepAliveTimer = setInterval(function () {
      e.send($Events.GameEvent.HEART, []);
    }, this._heartTime);
  };
  _ctor.prototype.clearTimer = function () {
    null !== this._receiveMsgTimer && clearTimeout(this._receiveMsgTimer);
    null !== this._keepAliveTimer && clearTimeout(this._keepAliveTimer);
    null !== this._reconnectTimer && clearTimeout(this._reconnectTimer);
  };
  _ctor.prototype.isAutoReconnect = function () {
    return 0 != this._autoReconnect;
  };
  _ctor.prototype.rejectReconnect = function () {
    this._autoReconnect = 0;
    this.clearTimer();
  };
  _ctor.prototype.openReconnect = function () {
    this._autoReconnect = this._reconnectCount;
    this.clearTimer();
  };
  _ctor.prototype.initSocket = function () {
    var e = this;
    this._socket.onConnected = function (t) {
      e.onConnected(t);
    };
    this._socket.onMessage = function (t) {
      e.onMessage(t);
    };
    this._socket.onError = function (t) {
      e.onError(t);
    };
    this._socket.onClosed = function (t) {
      e.onClosed(t);
    };
    this._isSocketInit = true;
  };
  return _ctor;
}();
exports.NetNode = exp_NetNode;