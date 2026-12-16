Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Proto = undefined;
var $protobufjs = require("protobufjs");
$protobufjs.Util.IS_NODE = cc.sys.isNative;
var o = parseFloat(cc.ENGINE_VERSION.match(/\d+\.\d+/)[0]);
console.log("引擎版本:", o);
$protobufjs.Util.IS_NODE = false;
$protobufjs.Util.cccVer = o;
var r = $protobufjs.loadProto.bind($protobufjs);
$protobufjs.loadProto = function (e, t, n) {
  try {
    if ("string" == typeof e) {
      r(e, t, n);
    } else {
      e.text && r(e.text, t, n);
    }
  } catch (i) {
    cc.warn(n + ": protobuf syntax error");
  }
};
$protobufjs.loadJsonFile = function (e, t, n) {
  if (t && "object" == typeof t) {
    n = t;
    t = null;
  } else {
    t && "function" == typeof t || (t = null);
  }
  if (t) {
    return $protobufjs.Util.fetch("string" == typeof e ? e : e.root + "/" + e.file, function (o) {
      if (null !== o) {
        try {
          t(null, $protobufjs.loadJson(JSON.parse(o), n, e));
        } catch (r) {
          t(r);
        }
      } else {
        t(Error("Failed to fetch file"));
      }
    });
  }
  var o;
  var r;
  var a = "object" == typeof e ? e.root + "/" + e.file : e;
  if ($protobufjs.preloaded) {
    r = cc.loader.getRes(a, cc.JsonAsset);
    if (r) {
      o = cc.JsonAsset ? r.json : r;
    }
  } else {
    r = $protobufjs.Util.fetch(a);
    if (r) {
      o = JSON.parse(r);
    }
  }
  if (o) {
    return $protobufjs.loadJson(o, n, e);
  } else {
    return null;
  }
};
var exp_Proto = function () {
  function _ctor() {
    this.root = "pb";
  }
  _ctor.prototype.preload = function (e) {
    var t = this;
    $protobufjs.Util.fetch = cc.loader.getRes.bind(cc.loader);
    cc.loader.loadResDir(this.root, function (n, o, r) {
      $protobufjs.preloaded = !n;
      t.urls = r;
      e();
    });
  };
  _ctor.prototype.loadFromFile = function (e, t) {
    if (!cc.sys.isNative && cc.sys.platform !== cc.sys.WECHAT_GAME || $protobufjs.preloaded) {
      "string" == typeof e && (e = [e]);
      var n = $protobufjs.newBuilder();
      if (o >= 2 || o >= 1.1 && o < 1.2 && $protobufjs.preloaded) {
        n.importRoot = this.root;
      } else {
        n.importRoot = cc.url.raw("resources/" + this.root);
      }
      e.forEach(function (e) {
        var t = cc.path.extname(e);
        var r = n.importRoot + "/" + e;
        o >= 2.4 && (r = cc.path.mainFileName(r));
        if (".proto" === t) {
          $protobufjs.loadProtoFile(r, n);
        } else if (".json" === t) {
          $protobufjs.loadJsonFile(r, n);
        } else {
          cc.log("nonsupport file extname, only support 'proto' or 'json'");
        }
      });
      return n.build(t);
    }
    cc.error("原生或微信小游戏上，需要先调用preload函数");
  };
  _ctor.prototype.loadAll = function (e, t) {
    var n = this;
    undefined === e && (e = "proto");
    undefined === t && (t = "");
    (this.root.endsWith("/") || this.root.endsWith("\\")) && (this.root = this.root.substr(0, this.root.length - 1));
    var i = this.urls.concat();
    i = i.map(function (t) {
      return t.substr(n.root.length + 1) + "." + e;
    });
    return this.loadFromFile(i, t);
  };
  _ctor.prototype.loadData = function (e, t) {
    if (cc.sys.isNative) {
      var n = jsb.fileUtils.getDataFromFile(e);
      setTimeout(function () {
        t(n);
      }, 0);
    } else {
      var o = $protobufjs.Util.XHR();
      o.open("GET", e, true);
      o.setRequestHeader("Accept", "text/plain");
      o.responseType = "arraybuffer";
      "function" == typeof o.overrideMimeType && o.overrideMimeType("text/plain");
      if (t) {
        o.onreadystatechange = function () {
          if (4 == o.readyState) {
            if (200 == o.status || 0 == o.status) {
              t(o.response);
            } else {
              t(null);
            }
          }
        };
        if (4 == o.readyState) {
          return;
        }
        o.send(null);
      }
    }
  };
  return _ctor;
}();
exports.Proto = exp_Proto;