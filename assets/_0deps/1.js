// path
(function (e) {
    function t(e, t) {
      var n = 0;
      for (var i = e.length - 1; i >= 0; i--) {
        var o = e[i];
        if ("." === o) {
          e.splice(i, 1);
        } else if (".." === o) {
          e.splice(i, 1);
          n++;
        } else if (n) {
          e.splice(i, 1), n--;
        }
      }
      if (t) {
        for (; n--; n) {
          e.unshift("..");
        }
      }
      return e;
    }
    function i(e) {
      "string" != typeof e && (e += "");
      var t;
      var n = 0;
      var i = -1;
      var o = true;
      for (t = e.length - 1; t >= 0; --t) {
        if (47 === e.charCodeAt(t)) {
          if (!o) {
            n = t + 1;
            break;
          }
        } else if (-1 === i) {
          o = false;
          i = t + 1;
        }
      }
      if (-1 === i) {
        return "";
      } else {
        return e.slice(n, i);
      }
    }
    function o(e, t) {
      if (e.filter) {
        return e.filter(t);
      }
      var n = [];
      for (var i = 0; i < e.length; i++) {
        t(e[i], i, e) && n.push(e[i]);
      }
      return n;
    }
    exports.resolve = function () {
      var n = "";
      var i = false;
      for (var r = arguments.length - 1; r >= -1 && !i; r--) {
        var a = r >= 0 ? arguments[r] : e.cwd();
        if ("string" != typeof a) {
          throw new TypeError("Arguments to path.resolve must be strings");
        }
        if (a) {
          n = a + "/" + n;
          i = "/" === a.charAt(0);
        }
      }
      return (i ? "/" : "") + (n = t(o(n.split("/"), function (e) {
        return !!e;
      }), !i).join("/")) || ".";
    };
    exports.normalize = function (e) {
      var i = exports.isAbsolute(e);
      var a = "/" === r(e, -1);
      (e = t(o(e.split("/"), function (e) {
        return !!e;
      }), !i).join("/")) || i || (e = ".");
      e && a && (e += "/");
      return (i ? "/" : "") + e;
    };
    exports.isAbsolute = function (e) {
      return "/" === e.charAt(0);
    };
    exports.join = function () {
      var e = Array.prototype.slice.call(arguments, 0);
      return exports.normalize(o(e, function (e) {
        if ("string" != typeof e) {
          throw new TypeError("Arguments to path.join must be strings");
        }
        return e;
      }).join("/"));
    };
    exports.relative = function (e, t) {
      function i(e) {
        for (var t = 0; t < e.length && "" === e[t]; t++) {
          ;
        }
        for (var n = e.length - 1; n >= 0 && "" === e[n]; n--) {
          ;
        }
        if (t > n) {
          return [];
        } else {
          return e.slice(t, n - t + 1);
        }
      }
      e = exports.resolve(e).substr(1);
      t = exports.resolve(t).substr(1);
      var o = i(e.split("/"));
      var r = i(t.split("/"));
      var a = Math.min(o.length, r.length);
      var s = a;
      for (var c = 0; c < a; c++) {
        if (o[c] !== r[c]) {
          s = c;
          break;
        }
      }
      var l = [];
      for (c = s; c < o.length; c++) {
        l.push("..");
      }
      return (l = l.concat(r.slice(s))).join("/");
    };
    exports.sep = "/";
    exports.delimiter = ":";
    exports.dirname = function (e) {
      "string" != typeof e && (e += "");
      if (0 === e.length) {
        return ".";
      }
      var t = e.charCodeAt(0);
      var n = 47 === t;
      var i = -1;
      var o = true;
      for (var r = e.length - 1; r >= 1; --r) {
        if (47 === (t = e.charCodeAt(r))) {
          if (!o) {
            i = r;
            break;
          }
        } else {
          o = false;
        }
      }
      if (-1 === i) {
        if (n) {
          return "/";
        } else {
          return ".";
        }
      } else {
        if (n && 1 === i) {
          return "/";
        } else {
          return e.slice(0, i);
        }
      }
    };
    exports.basename = function (e, t) {
      var n = i(e);
      t && n.substr(-1 * t.length) === t && (n = n.substr(0, n.length - t.length));
      return n;
    };
    exports.extname = function (e) {
      "string" != typeof e && (e += "");
      var t = -1;
      var n = 0;
      var i = -1;
      var o = true;
      var r = 0;
      for (var a = e.length - 1; a >= 0; --a) {
        var s = e.charCodeAt(a);
        if (47 !== s) {
          if (-1 === i) {
            o = false;
            i = a + 1;
          }
          if (46 === s) {
            if (-1 === t) {
              t = a;
            } else {
              1 !== r && (r = 1);
            }
          } else {
            -1 !== t && (r = -1);
          }
        } else if (!o) {
          n = a + 1;
          break;
        }
      }
      if (-1 === t || -1 === i || 0 === r || 1 === r && t === i - 1 && t === n + 1) {
        return "";
      } else {
        return e.slice(t, i);
      }
    };
    var r = "b" === "ab".substr(-1) ? function (e, t, n) {
      return e.substr(t, n);
    } : function (e, t, n) {
      t < 0 && (t = e.length + t);
      return e.substr(t, n);
    };
  }).call(this, require("2"));