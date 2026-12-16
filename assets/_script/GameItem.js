var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.GameItem = undefined;
var $HotUpdate = require("HotUpdate");
var $Config = require("Config");
var $Events = require("Events");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_GameItem = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.mask = null;
    t.newAni = null;
    t.hotAni = null;
    t.itemName = "";
    t.onCheckUpd = false;
    t.onEnterGame = false;
    t.downFailCount = 0;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.init = function (e) {
    return cc__awaiter(this, undefined, undefined, function () {
      var t;
      var n;
      return cc__generator(this, function () {
        this.itemName = e;
        t = gConfig.getGameConfigByName(e);
        this.setName(t.zh_name);
        this.setBrand(t.brand);
        this.setPic(e);
        this.checkDown();
        this.newAni.active = false;
        this.hotAni.active = false;
        if (0 == (n = gHelper.random(0, 2))) {
          this.newAni.active = true;
          this.newAni.getComponent(sp.Skeleton).setAnimation(0, "animation", true);
        } else if (1 == n) {
          this.hotAni.active = true;
          this.hotAni.getComponent(sp.Skeleton).setAnimation(0, "animation", true);
        }
        return [2];
      });
    });
  };
  _ctor.prototype.setName = function (e) {
    this.node.getChildByName("name").getComponent(cc.Label).string = e;
  };
  _ctor.prototype.setBrand = function (e) {
    this.node.getChildByName("brand").getComponent(cc.Label).string = e;
  };
  _ctor.prototype.setPic = function (e) {
    var t = this.mask.getChildByName("game");
    var n = gConfig.getGameConfigByName(e);
    gHelper.loadPic("texture/game/" + gConfig.game_type_name[n.type] + "/" + n.id, t);
  };
  _ctor.prototype.gameClick = function () {
    var e = this;
    console.log("进入游戏:", this.itemName);
    if (!this.onCheckUpd && !this.onEnterGame) {
      gAudio.playSound("sound/btn_click");
      var t = gConfig.getGameConfigByName(this.itemName);
      if (!t.main || t.dev) {
        return gUI.showConfrim({
          content: "游戏暂未开放",
          sure: function () {}
        });
      }
      if (t.inType == $Config.GameInType.web) {
        this.enterGameWeb(t);
      } else if (gConfig.isHotupdate) {
        this.onCheckUpd = true;
        var n = gConfig.server.hotUpd + "allEdition.json";
        cc.assetManager.loadRemote(n, {
          reload: true,
          cacheAsset: false,
          cacheEnabled: false
        }, function (t, n) {
          e.onCheckUpd = false;
          if (t) {
            gUI.showConfrim({
              content: "进入游戏失败,\n请稍后重试",
              sure: function () {}
            });
          } else {
            gHotupd.remoteVersion = n.json;
            cc.assetManager.releaseAsset(n);
            if (e.checkDown()) {
              var i = gConfig.getGameConfigByName(e.itemName).zh_name;
              gUI.showConfrim({
                content: i + "有更新,\n是否立即更新",
                sure: function () {
                  e.downClick();
                },
                cancel: function () {}
              });
            } else {
              e.enterGame();
            }
          }
        });
      } else {
        this.enterGame();
      }
    }
  };
  _ctor.prototype.enterGame = function () {
    var e = this;
    this.onEnterGame = true;
    gUI.loadGame(this.itemName, function () {
      e.onEnterGame = false;
    });
  };
  _ctor.prototype.enterGameWeb = function (e) {
    gNetWork.send($Events.GameEvent.OTHER_GAME, {
      gtype: e.id,
      browser: gConfig.getPlatform()
    }, true);
  };
  _ctor.prototype.checkDown = function () {
    var e = this.mask.getChildByName("down").getComponent(cc.ProgressBar);
    e.node.active = false;
    if (gConfig.getGameConfigByName(this.itemName).inType == gConfig.game_in_type.web) {
      return false;
    }
    if (!gConfig.isHotupdate) {
      return false;
    }
    var t = gHotupd.getVersion(this.itemName) || "0.0.0";
    var n = gHotupd.remoteVersion[this.itemName] || "0.0.1";
    t = Number(t.split(".")[2]);
    return (n = Number(n.split(".")[2])) > t && (e.node.active = true, e.progress = 0, e.node.children[0].active = false, e.node.children[1].active = false, e.node.children[2].active = true, e.node.children[3].active = false, true);
  };
  _ctor.prototype.downClick = function () {
    var e = this;
    if (gPlayer.onUpdateGame) {
      if (this.itemName != gPlayer.onUpdateGame) {
        var t = gConfig.getGameConfigByName(gPlayer.onUpdateGame).zh_name;
        gUI.showTip("【" + t + "】正在下载中...");
      }
    } else {
      gPlayer.onUpdateGame = this.itemName;
      var n = this.mask.getChildByName("down").getComponent(cc.ProgressBar);
      var i = gConfig.getGameConfigByName(this.itemName).zh_name;
      var o = function (t, r) {
        if (t == $HotUpdate.HotUpDateState.UPDATE_PROGRESSION) {
          var a = r.downloadedBytes / r.totalBytes || 0;
          n.progress = a;
          n.node.children[0].active = true;
          n.node.children[1].active = true;
          n.node.children[2].active = false;
          n.node.children[3].active = true;
          n.node.children[3].getComponent(cc.Label).string = Math.floor(100 * a) + "%";
        } else if (t == $HotUpdate.HotUpDateState.UPDATE_FAILED) {
          e.downFailCount++;
          if (e.downFailCount > 5) {
            gHotupd.saveVersion(e.itemName, "0.0.0");
            var s = jsb.fileUtils.getWritablePath() + "/" + e.itemName;
            jsb.fileUtils.removeDirectory(s);
            e.downFailCount = 0;
            n.progress = 0;
            n.node.children[0].active = false;
            n.node.children[1].active = false;
            n.node.children[2].active = true;
            n.node.children[3].active = false;
            gPlayer.onUpdateGame = "";
            gUI.showConfrim({
              content: i + "下载失败,\n请检查网络链接是否正常",
              sure: function () {}
            });
          } else {
            console.log("重新下载游戏");
            gHotupd.upDateGame(o, e.itemName);
          }
        } else if (t == $HotUpdate.HotUpDateState.ERROR_PARSE_MANIFEST) {
          gUI.showTip("【" + i + "】  下载失败");
          e.downFailCount = 0;
          n.progress = 0;
          n.node.children[0].active = false;
          n.node.children[1].active = false;
          n.node.children[2].active = true;
          n.node.children[3].active = false;
          gPlayer.onUpdateGame = "";
        } else if (t == $HotUpdate.HotUpDateState.UPDATE_FINISHED || t == $HotUpdate.HotUpDateState.ALREADY_UP_TO_DATE) {
          gUI.showTip("【" + i + "】  安装完成");
          e.downFailCount = 0;
          n.node.active = false;
          gPlayer.onUpdateGame = "";
          gHotupd.saveVersion(e.itemName, gHotupd.remoteVersion[e.itemName]);
        } else {
          e.downFailCount = 0;
          gPlayer.onUpdateGame = "";
          gUI.showConfrim({
            title: "未知错误",
            content: t
          });
        }
      };
      gHotupd.upDateGame(o, this.itemName);
    }
  };
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "mask", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "newAni", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "hotAni", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.GameItem = exp_GameItem;