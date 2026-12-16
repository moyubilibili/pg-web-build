var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Login = undefined;
var $Events = require("Events");
var $HotUpdate = require("HotUpdate");
var $PlayerInfoMgr = require("PlayerInfoMgr");
var $LayerBase = require("LayerBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_Login = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.loginTypeNode = null;
    t.phone = null;
    t.password = null;
    t.code = null;
    t.getCode = null;
    t.loading = null;
    t.loadingTip = null;
    t.allEdit = null;
    t.version = null;
    t.loginBtn = null;
    t.guestLoginBtn = null;
    t.loadingAni = null;
    t.pics = null;
    t.ip = "";
    t.loginType = "";
    t.preLoginData = null;
    t.curLoadCount = 0;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    return cc__awaiter(this, undefined, undefined, function () {
      var e;
      var t;
      return cc__generator(this, function () {
        this.enableAllOpts(false);
        gConfig.use_dun && (this.ip = gNative.openYXD(gConfig.server.D_KEY));
        if (gConfig.isHotupdate) {
          this.checkUpdate();
        } else {
          this.enableAllOpts(true);
          this.loadingTip.node.active = false;
          this.loading.node.active = false;
        }
        gEvent.clearByPos($PlayerInfoMgr.PlayerPos.game);
        gEvent.clearByPos($PlayerInfoMgr.PlayerPos.hall);
        gEvent.clearByPos($PlayerInfoMgr.PlayerPos.loading);
        for (e = 0; e < this.pics.childrenCount; ++e) {
          (t = this.pics.children[e]).pre_x = t.x;
          t.pre_y = t.y;
        }
        return [2];
      });
    });
  };
  _ctor.prototype.init = function (e) {
    undefined === e && (e = false);
    gAudio.playMusic("sound/login_bgm");
    this.node.opacity = e ? 0 : 255;
    this.setLoginType("pass");
    this.phone.string = "";
    this.password.string = "";
    this.code.string = "";
    gUI.hideMask();
    var t = cc.sys.localStorage.getItem("LoginData");
    this.preLoginData = {};
    if (t) {
      if ((t = JSON.parse(t)).telephone) {
        this.phone.string = t.telephone;
        t.password && (this.password.string = t.password);
      }
      this.preLoginData = t;
    }
    gPlayer.setPos($PlayerInfoMgr.PlayerPos.login);
    var n = [this.phone, this.password, this.code];
    for (var i = 0; i < n.length; ++i) {
      ;
    }
    this.password.inputFlag = cc.EditBox.InputFlag.DEFAULT;
    this.passEyeTouch();
  };
  _ctor.prototype.editBegan = function (e) {
    e.node.parent.children[1].active = true;
  };
  _ctor.prototype.editEnd = function (e) {
    e.node.parent.children[1].active = false;
  };
  _ctor.prototype.show = function () {
    gHelper.fadeTo(.4, 255, this.node);
  };
  _ctor.prototype.setLoginType = function (e) {
    this.loginType = e;
    for (var t = 0; t < this.loginTypeNode.childrenCount; ++t) {
      this.loginTypeNode.children[t].getChildByName("sel").active = false;
    }
    this.loginTypeNode.getChildByName(e).getChildByName("sel").active = true;
    this.code.node.parent.active = "code" == e;
    this.password.node.parent.active = "pass" == e;
  };
  _ctor.prototype.update = function () {
    var e = gPlayer.codeTime();
    var t = e.toString();
    e <= 0 && (t = "验证码");
    this.getCode.node.children[0].getComponent(cc.Label).string = t;
  };
  _ctor.prototype.btnClick = function (e, t) {
    var n = this;
    if ("login" == t) {
      var i = function (e) {
        n.accountLogin(e);
      };
      if (gConfig.isHotupdate) {
        gNative.getAgentUid().then(function (e) {
          i(e);
        });
      } else {
        i("");
      }
    } else if ("get_code" == t) {
      if (!gPlayer.canGetCode()) {
        return;
      }
      var o = this.phone.string;
      if (!gHelper.checkMobile(o)) {
        return void gUI.showTip("请输入正确的手机号码");
      }
      gNetWork.request("login/login/get_code", {
        telephone: o
      }, {
        mask: true,
        success: function () {
          gUI.showTip("验证码成功发送至手机");
          gEvent.emit($Events.GameEvent.PHONE_CODE);
        }
      });
    } else if ("login_pass" == t) {
      this.setLoginType("pass");
    } else if ("login_code" == t) {
      this.setLoginType("code");
    } else if ("guest" == t) {
      var r = function (e) {
        n.guestLogin(e);
      };
      if (gConfig.isHotupdate) {
        gNative.getAgentUid().then(function (e) {
          r(e);
        });
      } else {
        r("");
      }
    } else if ("reset_pass" == t) {
      gUI.showLayer(gConfig.layer.resetPwd);
    } else {
      "pass_eye" == t && this.passEyeTouch();
    }
    gAudio.playSound("sound/btn_click");
  };
  _ctor.prototype.passEyeTouch = function () {
    var e = cc.EditBox.InputFlag;
    var t = this.password.inputFlag == e.PASSWORD ? e.DEFAULT : e.PASSWORD;
    this.password.inputFlag = t;
    var n = this.password.node.parent.getChildByName("eye");
    n.children[0].active = t == e.DEFAULT;
    n.children[1].active = t == e.PASSWORD;
  };
  _ctor.prototype.accountLogin = function (e) {
    var t = this;
    var n = this.phone.string;
    if (gHelper.checkMobile(n)) {
      var i = "pass" == this.loginType ? this.password.string : this.code.string;
      var o = "pass" == this.loginType ? "请输入正确的密码" : "请输入验证码";
      if (!i) {
        return gUI.showTip(o);
      }
      var r = {
        telephone: n,
        code: "pass" == this.loginType ? "" : i,
        password: "pass" == this.loginType ? i : "",
        equipmentcard: this.preLoginData.equipmentcard || gNative.deviceCode(),
        type: "pass" == this.loginType ? 2 : 1,
        tel_type: cc.sys.os === cc.sys.OS_IOS ? 1 : 2,
        agent_id: e,
        ip: this.ip
      };
      gNetWork.request("login/login/user_login", r, {
        mask: true,
        success: function (e) {
          gPlayer.updateAllInfo(e);
          gPlayer.setInfo("LoginData", r);
          cc.sys.localStorage.setItem("LoginData", JSON.stringify(r));
          t.connect2Hall();
        }
      });
    } else {
      gUI.showTip("请输入正确的手机号码");
    }
  };
  _ctor.prototype.guestLogin = function (e) {
    var t = this;
    var n = {
      equipmentcard: this.preLoginData.equipmentcard || gNative.deviceCode(),
      tel_type: cc.sys.os === cc.sys.OS_IOS ? 1 : 2,
      agent_id: e,
      ip: this.ip
    };
    gNetWork.request("login/login/tourist_login", n, {
      mask: true,
      success: function (e) {
        gPlayer.updateAllInfo(e);
        gPlayer.setInfo("LoginData", e);
        cc.sys.localStorage.setItem("LoginData", JSON.stringify(n));
        t.connect2Hall();
      }
    });
  };
  _ctor.prototype.connect2Hall = function () {
    var e = this;
    gEvent.on($Events.GameEvent.CONNECT, function () {
      console.log("【登录成功】");
      e.preLoad(function () {
        gUI.showLayer(gConfig.layer.hall, function () {
          e.close();
          gEvent.clearByPos($PlayerInfoMgr.PlayerPos.login);
        });
      });
    }, this);
    gNetWork.connect(gConfig.server.socket);
  };
  _ctor.prototype.preLoad = function (e) {
    var t = this;
    console.log("开始预加载");
    var n = cc.assetManager.resources.getDirWithPath("./");
    var i = n.length;
    console.log("resourcePaths", n, i);
    this.enableAllOpts(false);
    this.loadingTip.node.active = true;
    this.loading.node.active = true;
    this.loadingAni.node.active = true;
    this.loadingAni.setAnimation(0, "bg-glow", true);
    for (var o = 0; o < i; ++o) {
      var r = n[o].path;
      cc.resources.preload(r, function () {}, function (n) {
        if (n) {
          return console.error("preload failed: " + n.message);
        }
        t.curLoadCount++;
        var o = t.curLoadCount / i;
        t.loadingTip.string = "资源加载中...(" + Math.floor(100 * o) + "/100%)";
        t.loading.progress = o;
        if (t.curLoadCount >= i) {
          t.loadingTip.string = "加载完成";
          setTimeout(function () {
            e();
          }, 100);
        }
      });
    }
  };
  _ctor.prototype.enableAllOpts = function (e) {
    this.loginTypeNode.active = e;
    this.loading.node.active = e;
    this.allEdit.active = e;
    this.loginBtn.active = e;
    this.guestLoginBtn.active = e;
    this.loadingTip.node.active = e;
    this.pics.active = !e;
    this.pics.active && this.picsAnim();
  };
  _ctor.prototype.picsAnim = function () {
    var e = this;
    var t = [];
    this.pics.stopAllActions();
    for (var n = 0; n < this.pics.childrenCount; ++n) {
      t.push(n);
      var i = this.pics.children[n];
      i.stopAllActions();
      i.active = false;
    }
    t = t.sort(function () {
      return Math.random() - .5;
    });
    var o = 0;
    var r = [[10, 0], [-10, 0], [0, 10], [0, -10]];
    var a = cc.callFunc(function () {
      var n = e.pics.children[t[o]];
      n.active = true;
      n.opacity = 0;
      var i = r[o][0];
      var a = r[o][1];
      n.x += i;
      n.y += a;
      var s = cc.moveBy(.5, -i, -a);
      var c = cc.fadeTo(.5, 255);
      n.runAction(cc.spawn(s, c));
      var l = o - 1;
      l < 0 && (l = t.length - 1);
      var h = e.pics.children[t[l]];
      if (h.active) {
        h.stopAllActions();
        var u = cc.moveBy(.5, -i, -a);
        var f = cc.fadeTo(.5, 0);
        var p = cc.callFunc(function () {
          h.x = h.pre_x;
          h.y = h.pre_y;
        });
        h.runAction(cc.sequence(cc.spawn(u, f), p));
      }
      ++o >= t.length && (o = 0);
    });
    var s = cc.delayTime(3);
    var c = cc.sequence(a, s);
    this.pics.runAction(cc.repeatForever(c));
  };
  _ctor.prototype.checkUpdate = function () {
    var e = this;
    var t = gConfig.server.hotUpd + "allEdition.json";
    cc.assetManager.loadRemote(t, {
      reload: true,
      cacheAsset: false,
      cacheEnabled: false
    }, function (t, n) {
      return cc__awaiter(e, undefined, undefined, function () {
        var e = this;
        return cc__generator(this, function () {
          if (t) {
            gUI.showConfrim({
              content: "版本信息请求失败，\n是否重试?",
              sure: function () {
                e.checkUpdate();
              },
              cancel: function () {
                cc.game.end();
              }
            });
            return [2];
          } else {
            gHotupd.remoteVersion = n.json;
            cc.assetManager.releaseAsset(n);
            gHotupd.checkUpdate(this.checkUpd.bind(this));
            return [2];
          }
        });
      });
    });
  };
  _ctor.prototype.checkUpd = function (e) {
    var t = this;
    if (e == $HotUpdate.HotUpDateState.ALREADY_UP_TO_DATE) {
      this.enableAllOpts(true);
      this.loadingTip.node.active = false;
      return void (this.loading.node.active = false);
    }
    if (e != $HotUpdate.HotUpDateState.NEW_VERSION_FOUND) {
      gUI.showConfrim({
        content: "热更新检测失败,是否重试?",
        sure: function () {
          gHotupd.checkUpdate(t.checkUpd.bind(t));
        },
        cancel: function () {
          cc.game.end();
        }
      });
    } else {
      gHotupd.upDateGame(this.updateCall.bind(this));
    }
  };
  _ctor.prototype.updateCall = function (e, t) {
    var n = this;
    if (e == $HotUpdate.HotUpDateState.UPDATE_PROGRESSION) {
      var i = t.downloadedBytes / t.totalBytes || 0;
      var o = "正在更新游戏：" + Math.ceil(100 * i) + "% / 100%";
      this.loadingTip.node.active = true;
      this.loading.node.active = true;
      this.loadingTip.string = o;
      this.loading.progress = i;
    } else if (e == $HotUpdate.HotUpDateState.UPDATE_FAILED || $HotUpdate.HotUpDateState.ERROR_PARSE_MANIFEST) {
      this.unscheduleAllCallbacks();
      this.scheduleOnce(function () {
        gUI.showConfrim({
          content: "热更新失败,是否重试?",
          sure: function () {
            gHotupd.checkUpdate(n.checkUpd.bind(n));
          },
          cancel: function () {
            cc.game.end();
          }
        });
      }, .5);
    } else if (e == $HotUpdate.HotUpDateState.UPDATE_FINISHED) {
      console.error("更新完成");
      this.loadingTip.string = "正在更新游戏：100% / 100%";
      this.loading.progress = 1;
      gHotupd.saveVersion("Main", gHotupd.remoteVersion.Main);
      this.enableAllOpts(true);
      this.loadingTip.node.active = false;
      this.loading.node.active = false;
    }
  };
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "loginTypeNode", undefined);
  cc__decorate([ccp_property(cc.EditBox)], _ctor.prototype, "phone", undefined);
  cc__decorate([ccp_property(cc.EditBox)], _ctor.prototype, "password", undefined);
  cc__decorate([ccp_property(cc.EditBox)], _ctor.prototype, "code", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "getCode", undefined);
  cc__decorate([ccp_property(cc.ProgressBar)], _ctor.prototype, "loading", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "loadingTip", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "allEdit", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "version", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "loginBtn", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "guestLoginBtn", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "loadingAni", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "pics", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.Login = exp_Login;