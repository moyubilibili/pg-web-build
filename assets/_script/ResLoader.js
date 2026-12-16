var cc__spreadArrays = __spreadArrays;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ResLoader = undefined;
var exp_ResLoader = function () {
  function _ctor() {}
  _ctor.prototype.loadRes = function () {
    var e = cc__spreadArrays(arguments);
    e[e.length - 1] || e.pop();
    if (e.length > 1 && "string" == typeof e[e.length - 1]) {
      this.loadBundleRes(e.pop(), e);
    } else {
      cc.resources.load.apply(cc.resources, e);
    }
  };
  _ctor.prototype.loadResDir = function () {
    var e = cc__spreadArrays(arguments);
    e[e.length - 1] || e.pop();
    if (e.length > 1 && "string" == typeof e[e.length - 1]) {
      this.loadBundleDir(e.pop(), e);
    } else {
      cc.resources.loadDir.apply(cc.resources, e);
    }
  };
  _ctor.prototype.loadRemoteRes = function () {
    cc.assetManager.loadRemote.apply(cc.assetManager, arguments);
  };
  _ctor.prototype.releaseArray = function (e) {
    for (var t = 0; t < e.length; ++t) {
      this.releaseAsset(e[t]);
    }
  };
  _ctor.prototype.releaseAsset = function (e) {
    e.decRef();
  };
  _ctor.prototype.releaseBundle = function (e) {
    var t = cc.assetManager.getBundle(e);
    if (t) {
      t.releaseAll();
      cc.assetManager.removeBundle(t);
    }
  };
  _ctor.prototype.loadBundle = function (e, t) {
    if (cc.sys.isBrowser) {
      gConfig.server.hotUpd && (e = gConfig.server.hotUpd + e);
    } else {
      gConfig.isHotupdate && (e = jsb.fileUtils.getWritablePath() + "/" + e);
    }
    cc.assetManager.loadBundle(e, function (e, n) {
      if (e) {
        console.error(e);
      } else {
        t(e, n);
      }
    });
  };
  _ctor.prototype.preloadBundle = function (e, t, n, i) {
    this.loadBundle(i, function (i, o) {
      o.preload(e, t, n);
    });
  };
  _ctor.prototype.loadBundleRes = function (e, t) {
    this.loadBundle(e, function (e, n) {
      n.load.apply(n, t);
    });
  };
  _ctor.prototype.loadBundleDir = function (e, t) {
    this.loadBundle(e, function (e, n) {
      n.loadDir.apply(n, t);
    });
  };
  return _ctor;
}();
exports.ResLoader = exp_ResLoader;