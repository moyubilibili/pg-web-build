Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Http = exports.HttpState = undefined;
exports.HttpState = {
  error: "网络错误",
  timeover: "请求超时",
  fail: "请求失败",
  success: "请求成功"
};
var exp_Http = function () {
  function _ctor() {}
  _ctor.prototype.request = function (e, t, i, o, r, a) {
    var s = this;
    undefined === a && (a = false);
    var c = new XMLHttpRequest();
    c.timeout = 1e4;
    c.responseType = "json";
    console.log(e, i);
    c.onload = function () {
      if (200 == c.status) {
        var e = c.response;
        a && (e = gHelper.decrypt(e));
        var t = s.parse(e);
        o(t);
      } else {
        r(exports.HttpState.fail);
      }
    };
    c.onerror = function () {
      r(exports.HttpState.error);
    };
    c.ontimeout = function () {
      r(exports.HttpState.timeover);
    };
    c.open(i, e, true);
    var l = {
      "Content-Type": "application/x-www-form-urlencoded"
    };
    for (var h in l) {
      c.setRequestHeader(h, l[h]);
    }
    c.send("data=" + JSON.stringify(t));
  };
  _ctor.prototype.parse = function (e) {
    var t = typeof e;
    if ("string" == t) {
      try {
        var n = JSON.parse(e);
        if ("object" == typeof n && n) {
          return n;
        } else {
          return "";
        }
      } catch (i) {
        return "";
      }
    } else if ("object" == t) {
      return e;
    }
    return "";
  };
  return _ctor;
}();
exports.Http = exp_Http;