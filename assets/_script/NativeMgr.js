var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.NativeMgr = undefined;
var exp_NativeMgr = function () {
  function _ctor() {
    this.className = "GameInterface";
    this.androidPath = "org/cocos2dx/javascript/" + this.className;
  }
  _ctor.prototype.copy = function (e) {
    e = "" + e;
    if (cc.sys.os == cc.sys.OS_ANDROID) {
      return jsb.reflection.callStaticMethod(this.androidPath, "copy", "(Ljava/lang/String;)V", e);
    }
    if (cc.sys.os === cc.sys.OS_IOS) {
      return jsb.reflection.callStaticMethod(this.className, "copy:", e);
    }
    var t = document.createElement("textarea");
    t.value = e;
    document.body.appendChild(t);
    t.select();
    try {
      document.execCommand("copy");
    } catch (n) {
      console.error("copyTextToClipboard " + n);
      alert("Oops, unable to copy");
    }
    document.body.removeChild(t);
    gUI.showTip("复制成功");
  };
  _ctor.prototype.deviceCode = function () {
    var e = "";
    if (cc.sys.isNative && cc.sys.os === cc.sys.OS_ANDROID) {
      e = jsb.reflection.callStaticMethod(this.androidPath, "deviceCode", "()Ljava/lang/String;");
    } else {
      cc.sys.isNative && cc.sys.os === cc.sys.OS_IOS && (e = jsb.reflection.callStaticMethod(this.className, "deviceCode"));
    }
    e && "null" != e && "undefined" != e || (e = gHelper.createUUID());
    return e;
  };
  _ctor.prototype.openYXD = function (e) {
    if (cc.sys.os === cc.sys.OS_ANDROID && cc.sys.isNative) {
      return jsb.reflection.callStaticMethod(this.androidPath, "openYXD", "(Ljava/lang/String;)Ljava/lang/String;", e);
    } else if (cc.sys.os === cc.sys.OS_IOS && cc.sys.isNative) {
      return jsb.reflection.callStaticMethod(this.className, "openYXD:", e);
    } else {
      return undefined;
    }
  };
  _ctor.prototype.stopYXD = function () {
    if (cc.sys.os === cc.sys.OS_ANDROID && cc.sys.isNative) {
      return jsb.reflection.callStaticMethod(this.androidPath, "stopYXD", "()V");
    } else if (cc.sys.os === cc.sys.OS_IOS && cc.sys.isNative) {
      return jsb.reflection.callStaticMethod(this.className, "stopYXD");
    } else {
      return undefined;
    }
  };
  _ctor.prototype.setOrientation = function (e) {
    if (cc.sys.os == cc.sys.OS_ANDROID && cc.sys.isNative) {
      jsb.reflection.callStaticMethod("org/cocos2dx/javascript/AppActivity", "setOrientation", "(Ljava/lang/String;)V", e);
    } else {
      cc.sys.os == cc.sys.OS_IOS && cc.sys.isNative && jsb.reflection.callStaticMethod("AppController", "setOrientation:", e);
    }
    var t = cc.view.getFrameSize();
    if ("V" == e) {
      cc.view.setOrientation(cc.macro.ORIENTATION_PORTRAIT);
      t.width > t.height && cc.view.setFrameSize(t.height, t.width);
      cc.Canvas.instance.designResolution = cc.size(756, 1346);
    } else {
      cc.view.setOrientation(cc.macro.ORIENTATION_LANDSCAPE);
      if (t.height > t.width) {
        cc.view.setFrameSize(t.height, t.width);
        cc.Canvas.instance.designResolution = cc.size(1346, 756);
      }
    }
  };
  _ctor.prototype.getAgentUid = function () {
    var e = this;
    return new Promise(function (t) {
      window.getAgentUid = function (n) {
        return cc__awaiter(e, undefined, undefined, function () {
          return cc__generator(this, function () {
            n && "object" != typeof n && (n = JSON.parse(n));
            if (n && Object.prototype.hasOwnProperty.call(n, "uid")) {
              t(n.uid);
              return [2];
            } else {
              t("");
              return [2];
            }
          });
        });
      };
      if (cc.sys.os === cc.sys.OS_ANDROID && cc.sys.isNative) {
        return jsb.reflection.callStaticMethod(e.androidPath, "getAgentUid", "()V");
      } else if (cc.sys.os === cc.sys.OS_IOS && cc.sys.isNative) {
        return jsb.reflection.callStaticMethod(e.className, "getAgentUid");
      } else {
        return undefined;
      }
    });
  };
  _ctor.prototype.saveFileToPhoto = function (e) {
    if (cc.sys.os === cc.sys.OS_ANDROID) {
      jsb.reflection.callStaticMethod(this.androidPath, "saveFileToPhoto", "(Ljava/lang/String;)V", e);
    } else {
      cc.sys.os === cc.sys.OS_IOS && jsb.reflection.callStaticMethod(this.className, "saveFileToPhoto:", e);
    }
  };
  return _ctor;
}();
exports.NativeMgr = exp_NativeMgr;