Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.HotUpdate = exports.HotUpDateState = undefined;
var i;
var o = function (e, t) {
  cc.error("本地版本号：" + e);
  cc.error("远程版本号：" + t);
  var n = e.split(".");
  var i = t.split(".");
  for (var o = 0; o < n.length; ++o) {
    var r = parseInt(n[o]);
    var a = parseInt(i[o] || 0);
    if (r !== a) {
      return r - a;
    }
  }
  if (i.length > n.length) {
    return -1;
  } else {
    return 0;
  }
};
var r = function (e, t) {
  return t.size == jsb.fileUtils.getFileSize(e);
};
(function (e) {
  e.ISNATIVE = "非原生环境";
  e.NEW_VERSION_FOUND = "找到新版本";
  e.ERROR_NO_LOCAL_MANIFEST = "未找到本地清单文件";
  e.ERROR_PARSE_MANIFEST = "无法下载清单文件";
  e.ALREADY_UP_TO_DATE = "已经是最新的远程版本";
  e.UPDATE_PROGRESSION = "下载中";
  e.UPDATE_FINISHED = "更新完成";
  e.UPDATE_FAILED = "更新失败";
})(i = exports.HotUpDateState || (exports.HotUpDateState = {}));
var a = function () {
  function e() {
    this._storagePath = null;
    this._am = null;
    this._upState = false;
    this._manifest = null;
    this._modularName = null;
    this.cb = null;
  }
  e.prototype.init = function (e, t, n) {
    this.storagePath = e;
    this.manifest = n;
    this.cb = t;
  };
  e.prototype._initAssetsManager = function () {
    if (this._upState) {
      return this._upState;
    }
    this._am && this._am.setEventCallback(null);
    this._am = new jsb.AssetsManager("", this.storagePath, o);
    this._am.setVerifyCallback(r);
    cc.sys.os === cc.sys.OS_ANDROID && this._am.setMaxConcurrentTask(10);
    if (this._am.getState() === jsb.AssetsManager.State.UNINITED) {
      var e = this.manifest;
      cc.assetManager.md5Pipe && (e = cc.assetManager.md5Pipe.transformURL(this.manifest));
      this._am.loadLocalManifest(e);
    }
    return !this._am.getLocalManifest() || !this._am.getLocalManifest().isLoaded() || (this._upState = false, this._upState);
  };
  e.prototype._checkUpdate = function () {
    if (!this._initAssetsManager()) {
      this._am.setEventCallback(this._checkCb.bind(this));
      this._am.checkUpdate();
      this._upState = true;
    }
  };
  e.prototype._checkCb = function (e) {
    switch (e.getEventCode()) {
      case jsb.EventAssetsManager.ERROR_NO_LOCAL_MANIFEST:
        this.cb(i.ERROR_NO_LOCAL_MANIFEST);
        break;
      case jsb.EventAssetsManager.ERROR_DOWNLOAD_MANIFEST:
      case jsb.EventAssetsManager.ERROR_PARSE_MANIFEST:
        this.cb(i.ERROR_PARSE_MANIFEST);
        break;
      case jsb.EventAssetsManager.ALREADY_UP_TO_DATE:
        this.cb(i.ALREADY_UP_TO_DATE);
        break;
      case jsb.EventAssetsManager.NEW_VERSION_FOUND:
        this.cb(i.NEW_VERSION_FOUND);
        break;
      case jsb.EventAssetsManager.UPDATE_FAILED:
      case jsb.EventAssetsManager.ERROR_UPDATING:
        this.cb(i.UPDATE_FAILED);
        break;
      default:
        return;
    }
    this._am.setEventCallback(null);
    this._upState = false;
  };
  e.prototype._hotUpdate = function () {
    if (!this._initAssetsManager()) {
      this._am.setEventCallback(this._updateCb.bind(this));
      this._am.update();
      this._upState = true;
    }
  };
  e.prototype._updateCb = function (e) {
    var t = false;
    switch (e.getEventCode()) {
      case jsb.EventAssetsManager.ERROR_NO_LOCAL_MANIFEST:
        this.cb(i.ERROR_NO_LOCAL_MANIFEST);
        break;
      case jsb.EventAssetsManager.UPDATE_PROGRESSION:
        var n = {
          downloadedFiles: e.getDownloadedFiles(),
          totalFiles: e.getTotalFiles(),
          downloadedBytes: e.getDownloadedFiles(),
          totalBytes: e.getTotalFiles()
        };
        n.downloadedFiles / n.totalFiles && this.cb(i.UPDATE_PROGRESSION, n);
        break;
      case jsb.EventAssetsManager.ALREADY_UP_TO_DATE:
        this.cb(i.ALREADY_UP_TO_DATE);
        break;
      case jsb.EventAssetsManager.UPDATE_FINISHED:
        this.cb(i.UPDATE_FINISHED);
        t = true;
        break;
      case jsb.EventAssetsManager.UPDATE_FAILED:
        this.cb(i.UPDATE_FAILED);
        break;
      case jsb.EventAssetsManager.ERROR_UPDATING:
        break;
      case jsb.EventAssetsManager.ERROR_DECOMPRESS:
      case jsb.EventAssetsManager.ERROR_DOWNLOAD_MANIFEST:
      case jsb.EventAssetsManager.ERROR_PARSE_MANIFEST:
        this.cb(i.ERROR_PARSE_MANIFEST);
    }
    if (t && (this._am.setEventCallback(null), this._upState = false, "Main" == this._modularName)) {
      var o = jsb.fileUtils.getWritablePath() + this._modularName;
      jsb.fileUtils.addSearchPath(o, true);
      localStorage.setItem("HotUpdateSearchPaths", JSON.stringify([o]));
      cc.sys.localStorage.setItem("MainHotUpdate", 1);
      setTimeout(function () {
        cc.audioEngine.stopAll();
        cc.game.restart();
      }, .1);
    }
  };
  Object.defineProperty(e.prototype, "storagePath", {
    get: function () {
      return this._storagePath;
    },
    set: function (e) {
      this._modularName = e;
      this._storagePath = jsb.fileUtils.getWritablePath() + e;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e.prototype, "manifest", {
    get: function () {
      return this._manifest;
    },
    set: function (e) {
      if (e) {
        this._manifest = e.nativeUrl;
      } else {
        var t = jsb.fileUtils.getWritablePath() + this._modularName;
        var n = t + "/project.manifest";
        if (!jsb.fileUtils.isFileExist(n)) {
          jsb.fileUtils.isDirectoryExist(t) || jsb.fileUtils.createDirectory(t);
          jsb.fileUtils.writeStringToFile((i = this._modularName, JSON.stringify({
            packageUrl: gConfig.server.hotUpd,
            remoteManifestUrl: gConfig.server.hotUpd + i + "/project.manifest",
            remoteVersionUrl: gConfig.server.hotUpd + i + "/version.manifest",
            version: "0.0.0",
            assets: {},
            searchPaths: []
          })), n);
        }
        this._manifest = n;
      }
      var i;
    },
    enumerable: false,
    configurable: true
  });
  return e;
}();
var exp_HotUpdate = function () {
  function _ctor() {
    this.remoteVersion = {};
  }
  _ctor.prototype.getAssetsManager = function (e, t) {
    undefined === t && (t = "Main");
    var n = new a();
    n.init(t, e, null);
    return n;
  };
  _ctor.prototype.upDateGame = function (e, t) {
    undefined === t && (t = "Main");
    this.getAssetsManager(function (t, n) {
      e && e(t, n);
    }, t)._hotUpdate();
  };
  _ctor.prototype.checkUpdate = function (e, t) {
    undefined === t && (t = "Main");
    this.getAssetsManager(e, t)._checkUpdate();
  };
  _ctor.prototype.getVersion = function (e) {
    return cc.sys.localStorage.getItem(e + "Version");
  };
  _ctor.prototype.saveVersion = function (e, t) {
    cc.sys.localStorage.setItem(e + "Version", t);
  };
  return _ctor;
}();
exports.HotUpdate = exp_HotUpdate;