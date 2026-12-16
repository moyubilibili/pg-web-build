// _process
var n;
  var i;
  var o = module.exports = {};
  function r() {
    throw new Error("setTimeout has not been defined");
  }
  function a() {
    throw new Error("clearTimeout has not been defined");
  }
  function s(e) {
    if (n === setTimeout) {
      return setTimeout(e, 0);
    }
    if ((n === r || !n) && setTimeout) {
      n = setTimeout;
      return setTimeout(e, 0);
    }
    try {
      return n(e, 0);
    } catch (t) {
      try {
        return n.call(null, e, 0);
      } catch (t) {
        return n.call(this, e, 0);
      }
    }
  }
  function c(e) {
    if (i === clearTimeout) {
      return clearTimeout(e);
    }
    if ((i === a || !i) && clearTimeout) {
      i = clearTimeout;
      return clearTimeout(e);
    }
    try {
      return i(e);
    } catch (t) {
      try {
        return i.call(null, e);
      } catch (t) {
        return i.call(this, e);
      }
    }
  }
  (function () {
    try {
      n = "function" == typeof setTimeout ? setTimeout : r;
    } catch (e) {
      n = r;
    }
    try {
      i = "function" == typeof clearTimeout ? clearTimeout : a;
    } catch (e) {
      i = a;
    }
  })();
  var l;
  var h = [];
  var u = false;
  var f = -1;
  function p() {
    if (u && l) {
      u = false;
      if (l.length) {
        h = l.concat(h);
      } else {
        f = -1;
      }
      h.length && d();
    }
  }
  function d() {
    if (!u) {
      var e = s(p);
      u = true;
      for (var t = h.length; t;) {
        l = h;
        for (h = []; ++f < t;) {
          l && l[f].run();
        }
        f = -1;
        t = h.length;
      }
      l = null;
      u = false;
      c(e);
    }
  }
  function g(e, t) {
    this.fun = e;
    this.array = t;
  }
  function y() {}
  o.nextTick = function (e) {
    var t = new Array(arguments.length - 1);
    if (arguments.length > 1) {
      for (var n = 1; n < arguments.length; n++) {
        t[n - 1] = arguments[n];
      }
    }
    h.push(new g(e, t));
    1 !== h.length || u || s(d);
  };
  g.prototype.run = function () {
    this.fun.apply(null, this.array);
  };
  o.title = "browser";
  o.browser = true;
  o.env = {};
  o.argv = [];
  o.version = "";
  o.versions = {};
  o.on = y;
  o.addListener = y;
  o.once = y;
  o.off = y;
  o.removeListener = y;
  o.removeAllListeners = y;
  o.emit = y;
  o.prependListener = y;
  o.prependOnceListener = y;
  o.listeners = function () {
    return [];
  };
  o.binding = function () {
    throw new Error("process.binding is not supported");
  };
  o.cwd = function () {
    return "/";
  };
  o.chdir = function () {
    throw new Error("process.chdir is not supported");
  };
  o.umask = function () {
    return 0;
  };