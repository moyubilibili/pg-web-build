Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ProtocolHelper = exports.NetWorkState = undefined;
(function (e) {
  e.CLOSED = "socket---已关闭";
  e.CLOSEDING = "socket---关闭中";
  e.CONNECTING = "socket---连接中";
  e.CONNECTSUCCESS = "socket---连接成功";
  e.RECONNECT = "socket---重新连接中";
  e.RECONNECTSUCCESS = "socket---重新连接成功";
  e.RECONNECTFAIL = "socket---重新连接失败";
})(exports.NetWorkState || (exports.NetWorkState = {}));
var i = function () {
  function e() {}
  e.prototype.package = function (e, t) {
    var n = {
      event: e,
      area: 0,
      uid: gPlayer.getInfo("uid") || 0,
      data: t
    };
    return Base64.encode(JSON.stringify(n));
  };
  e.prototype.unPackage = function (e) {
    return JSON.parse(Base64.decode(e));
  };
  return e;
}();
exports.ProtocolHelper = new i();