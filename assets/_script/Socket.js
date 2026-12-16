Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Socket = undefined;
var exp_Socket = function () {
  function _ctor() {
    this._ws = null;
    this.onConnected = null;
    this.onMessage = null;
    this.onError = null;
    this.onClosed = null;
  }
  _ctor.prototype.connect = function (e) {
    var t = this;
    if (this._ws && this._ws.readyState === WebSocket.CONNECTING) {
      console.log("websocket connecting, wait for a moment...");
      return false;
    } else {
      this._ws = new WebSocket(e);
      this._ws.onmessage = function (e) {
        t.onMessage(e.data);
      };
      this._ws.onopen = this.onConnected;
      this._ws.onerror = this.onError;
      this._ws.onclose = this.onClosed;
      return true;
    }
  };
  _ctor.prototype.send = function (e) {
    return this._ws.readyState == WebSocket.OPEN && (this._ws.send(e), true);
  };
  _ctor.prototype.close = function () {
    this._ws.close();
  };
  return _ctor;
}();
exports.Socket = exp_Socket;