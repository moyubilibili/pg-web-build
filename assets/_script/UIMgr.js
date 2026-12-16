var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.UIMgr = undefined;
var $GameWeb = require("GameWeb");
var $Config = require("Config");
var $Events = require("Events");
var $ConfirmBox = require("ConfirmBox");
var $GameBase = require("GameBase");
var $LayerBase = require("LayerBase");
var $LoadingBase = require("LoadingBase");
var $PlayerInfoMgr = require("PlayerInfoMgr");
var exp_UIMgr = function () {
  function _ctor() {
    this.tipPool = [];
    this.onCreateLayer = {};
    this.maskMap = {};
    this.scene = null;
    this.onLoadGame = false;
    this.scene = cc.Canvas.instance.node;
    this.maskNode = this.scene.getChildByName("Mask");
    this.lock = this.scene.getChildByName("lock");
    this.lock.active = false;
    this.maskNode.active = false;
  }
  _ctor.prototype.showLayer = function (e, t, n) {
    return cc__awaiter(this, undefined, undefined, function () {
      var i;
      var r;
      var a;
      var s;
      return cc__generator(this, function (o) {
        switch (o.label) {
          case 0:
            if (this.onCreateLayer[e]) {
              console.error("正在创建:", e);
              return [2];
            } else {
              this.onCreateLayer[e] = true;
              i = this.scene.getChildByName("layer");
              r = e.replace(/\//g, "-");
              if (a = i.getChildByName(r)) {
                return [3, 2];
              } else {
                return console.log("创建:", e), [4, this.laodPrefab(e, null, n)];
              }
            }
          case 1:
            (a = o.sent()).parent = i;
            a.name = r;
            o.label = 2;
          case 2:
            a.active = true;
            delete this.onCreateLayer[e];
            (s = a.getComponent($LayerBase.LayerBase)).init(t);
            s.show();
            return [2];
        }
      });
    });
  };
  _ctor.prototype.showHallLayer = function (e, t, n, r) {
    return cc__awaiter(this, undefined, undefined, function () {
      var i;
      var a;
      var s;
      var c;
      return cc__generator(this, function (o) {
        switch (o.label) {
          case 0:
            if (this.onCreateLayer[t]) {
              console.error("正在创建:", t);
              return [2];
            } else {
              this.onCreateLayer[t] = true;
              i = e;
              a = t.replace(/\//g, "-");
              if (s = i.getChildByName(a)) {
                return [3, 2];
              } else {
                return console.log("创建:", t), [4, this.laodPrefab(t, null, r)];
              }
            }
          case 1:
            (s = o.sent()).parent = i;
            s.name = a;
            o.label = 2;
          case 2:
            s.active = true;
            delete this.onCreateLayer[t];
            (c = s.getComponent($LayerBase.LayerBase)).init(n);
            c.show();
            return [2];
        }
      });
    });
  };
  _ctor.prototype.closeLayer = function (e, t) {
    var n = this.scene.getChildByName("layer");
    var i = e.replace(/\//g, "-");
    var o = n.getChildByName(i);
    o && o.getComponent($LayerBase.LayerBase).close(t);
  };
  _ctor.prototype.closeHallLayer = function (e, t, n) {
    var i = e;
    var o = t.replace(/\//g, "-");
    var r = i.getChildByName(o);
    r && r.getComponent($LayerBase.LayerBase).hallClose(n);
  };
  _ctor.prototype.clearLayer = function () {
    var e = this.scene.getChildByName("layer");
    for (var t = 0; t < e.childrenCount; ++t) {
      var n = e.children[t];
      cc.isValid(n) && n.destroy();
    }
  };
  _ctor.prototype.loadGame = function (e, t) {
    var n = this;
    if (this.onLoadGame) {
      return console.error("正在加载bundle:", e);
    }
    this.lock.active = true;
    var i = gConfig.getGameConfigByName(e);
    this.onLoadGame = true;
    i.dir != $Config.GameDirection.v && gNative.setOrientation("H");
    gRes.loadRes(i.main, function (o, r) {
      gPlayer.setPos($PlayerInfoMgr.PlayerPos.loading);
      gPlayer.setGame(e);
      var a = cc.instantiate(r);
      a.parent = n.scene.getChildByName("layer");
      a.name = e;
      var s = a.getComponent($LoadingBase.LoadingBase);
      s && s.init(e);
      console.log(e, i.main, "load complete");
      t && t();
      n.onLoadGame = false;
      n.lock.active = false;
    }, e);
  };
  _ctor.prototype.loadGame_web = function (e, t, n) {
    var i = this;
    if (this.onLoadGame) {
      return console.error("正在进入三方游戏:", e);
    }
    this.lock.active = true;
    var o = gConfig.getGameConfigByName(e);
    this.onLoadGame = true;
    o.dir != $Config.GameDirection.v && gNative.setOrientation("H");
    gRes.loadRes(gConfig.layer.game_web, function (a, s) {
      gPlayer.setPos($PlayerInfoMgr.PlayerPos.game);
      gPlayer.setGame(e);
      var c = cc.instantiate(s);
      c.parent = i.scene.getChildByName("layer");
      c.name = e;
      var l = cc.winSize;
      c.height = l.height;
      c.width = l.width;
      c.x = 0;
      c.y = 0;
      c.getComponent($GameWeb.GameWeb).open(t);
      console.log(e, o.main, "game web complete");
      n && n();
      i.onLoadGame = false;
      i.lock.active = false;
    });
  };
  _ctor.prototype.enterGame = function (e, t) {
    var n = this;
    var i = gPlayer.getGame();
    gRes.loadRes(e, function (e, o) {
      if (e) {
        return console.error("进入游戏失败:", i, e);
      }
      var r = cc.instantiate(o);
      r.name = i;
      r.getComponent($GameBase.GameBase).startListener();
      r.parent = n.scene.getChildByName("layer");
      gPlayer.setPos($PlayerInfoMgr.PlayerPos.game);
      t && t();
    }, i);
  };
  _ctor.prototype.quitGame = function () {
    var e = gPlayer.getGame();
    if (!e) {
      return console.error("玩家不在游戏中", e);
    }
    var t = this.scene.getChildByName("layer").getChildByName(e);
    if (cc.isValid(t)) {
      gPlayer.setGame("");
      gPlayer.setInfo("rid", 0);
      gPlayer.setPos($PlayerInfoMgr.PlayerPos.hall);
      gRes.releaseBundle(e);
      t.destroy();
      gAudio.stopMusic();
      gAudio.playMusic("sound/hall_bgm");
      gEvent.clearByPos($PlayerInfoMgr.PlayerPos.game);
      gEvent.clearByPos($PlayerInfoMgr.PlayerPos.loading);
      gNative.setOrientation("V");
    } else {
      console.error("未找到游戏节点:", e);
    }
  };
  _ctor.prototype.closeWeb = function () {
    console.log("关闭三方网页");
    this.quitGame();
    setTimeout(function () {
      gNetWork.send($Events.GameEvent.OTHER_GAME_QUIT, {}, true);
    }, 10);
  };
  _ctor.prototype.enableMask = function (e, t, n) {
    undefined === n && (n = "");
    return cc__awaiter(this, undefined, undefined, function () {
      var i;
      var r;
      return cc__generator(this, function () {
        i = this.maskNode;
        i.getChildByName("show").getChildByName("des").getComponent(cc.Label).string = n;
        if (t) {
          this.maskMap[e] = true;
        } else {
          delete this.maskMap[e];
        }
        r = Object.keys(this.maskMap);
        i.active = r.length > 0;
        return [2];
      });
    });
  };
  _ctor.prototype.showMask = function (e) {
    undefined === e && (e = "");
    return cc__awaiter(this, undefined, undefined, function () {
      var t;
      return cc__generator(this, function () {
        t = this.maskNode;
        t.getChildByName("show").getChildByName("des").getComponent(cc.Label).string = e;
        t.active = true;
        return [2];
      });
    });
  };
  _ctor.prototype.hideMask = function () {
    this.maskMap = {};
    var e = this.maskNode;
    e && (e.active = false);
  };
  _ctor.prototype.showTip = function (e, t) {
    return cc__awaiter(this, undefined, undefined, function () {
      var n;
      var i;
      var r;
      var a;
      var s;
      var c;
      var l;
      var h;
      var u;
      var f;
      var p;
      var d;
      var g;
      var y;
      var v;
      var m = this;
      return cc__generator(this, function (o) {
        switch (o.label) {
          case 0:
            n = this.tipPool.shift();
            i = this.scene.getChildByName("tip");
            if (n) {
              return [3, 2];
            } else {
              return [4, this.laodPrefab("prefab/Tip")];
            }
          case 1:
            (n = o.sent()).parent = i;
            o.label = 2;
          case 2:
            r = n.height;
            for (a = 0; a < i.childrenCount; ++a) {
              if ((s = i.children[a]).active) {
                c = cc.moveBy(.2, cc.v2(0, r + 2));
                s.runAction(c);
              }
            }
            n.active = true;
            l = n.getChildByName("bg");
            (h = l.children[0].getComponent(cc.Label)).string = e;
            t && (h.node.color = t);
            n.x = 0;
            n.y = -r / 2 - 2;
            n.opacity = 0;
            n.zIndex = 1;
            h._forceUpdateRenderData(true);
            l.getComponent(cc.Layout).updateLayout();
            u = cc.moveTo(.2, cc.v2(0, 0)).easing(cc.easeOut(2));
            f = cc.fadeTo(.2, 255);
            p = cc.spawn(u, f);
            d = cc.delayTime(1.2);
            g = cc.fadeTo(.4, 0);
            y = cc.callFunc(function () {
              n.zIndex = -1;
              n.active = false;
              m.tipPool.push(n);
            });
            v = cc.sequence(p, d, g, y);
            n.stopAllActions();
            n.runAction(v);
            return [2];
        }
      });
    });
  };
  _ctor.prototype.showConfrim = function (e) {
    return cc__awaiter(this, undefined, undefined, function () {
      var t;
      var n;
      var i;
      return cc__generator(this, function (o) {
        switch (o.label) {
          case 0:
            t = this.scene.getChildByName("pop");
            return [4, this.laodPrefab("prefab/ConfirmBox")];
          case 1:
            (n = o.sent()).parent = t;
            n.active = true;
            (i = n.getComponent($ConfirmBox.ConfirmBox)).init(e);
            i.show();
            return [2];
        }
      });
    });
  };
  _ctor.prototype.showSysNotice = function (e) {
    return cc__awaiter(this, undefined, undefined, function () {
      var t;
      var n;
      var i;
      return cc__generator(this, function (o) {
        switch (o.label) {
          case 0:
            t = "sys_notice";
            if (n = this.scene.getChildByName(t)) {
              return [3, 2];
            } else {
              return [4, this.laodPrefab(gConfig.layer.sys_notice)];
            }
          case 1:
            (n = o.sent()).parent = this.scene;
            n.name = t;
            o.label = 2;
          case 2:
            n.active = true;
            (i = n.getComponent($LayerBase.LayerBase)).init(e);
            i.show();
            return [2];
        }
      });
    });
  };
  _ctor.prototype.laodPrefab = function (e, t, n) {
    return new Promise(function (i, o) {
      gRes.loadRes(e, cc.Prefab, function (e, n) {
        if (e) {
          o(e);
        } else {
          var r = cc.instantiate(n);
          i(r);
          t && t(r);
        }
      }, n);
    });
  };
  return _ctor;
}();
exports.UIMgr = exp_UIMgr;