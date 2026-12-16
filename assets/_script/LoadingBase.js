var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.LoadingBase = undefined;
var $Events = require("Events");
var $LayerBase = require("LayerBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var exp_LoadingBase = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.beginBtn = null;
    t.progress = null;
    t.mainPrefab = "";
    t.bundleName = "";
    t.onPreload = false;
    t.onEneter = false;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.init = function () {
    var e = this;
    this.bundleName = gPlayer.getGame();
    this.beginBtn = this.node.getChildByName("start");
    this.beginBtn.active = false;
    this.beginBtn.off("click");
    this.beginBtn.on("click", this.startClick.bind(this));
    this.progress = this.node.getChildByName("prog").getComponent(cc.ProgressBar);
    this.progress.node.active = true;
    this.progress.node.children[2].getComponent(cc.Label).string = "亲，请稍安勿躁，正在玩命加载中！";
    this.onPreload = false;
    this.onEneter = false;
    gEvent.on($Events.GameEvent.ROOM_INFO, function (t) {
      e.enterCall(t.data);
      gUI.enterGame(e.mainPrefab, function () {
        e.close();
      });
    }, this);
  };
  _ctor.prototype.enterCall = function () {};
  _ctor.prototype.preload = function (e) {
    if (this.onPreload) {
      return console.error("正在预加载游戏:", e);
    }
    this.onPreload = true;
    this.mainPrefab = e;
    gRes.preloadBundle(e, this.onProgress.bind(this), this.onComplete.bind(this), gPlayer.getGame());
  };
  _ctor.prototype.enter = function () {
    if (this.mainPrefab) {
      if (this.onEneter) {
        return console.error("正在进入游戏", this.bundleName);
      } else {
        this.onEneter = true;
        return void gNetWork.send($Events.GameEvent.ENTER_ROOM, {
          gtype: gConfig.getGameIdByName(this.bundleName),
          level: 1
        });
      }
    } else {
      return console.error("未找到要进入游戏prefab:", this.mainPrefab);
    }
  };
  _ctor.prototype.onProgress = function (e, t) {
    var n = e / t;
    var i = this.progress.progress;
    i > n && (n = i);
    this.progress.progress = n;
    var o = this.progress.node.getChildByName("bar");
    o.getChildByName("head").x = o.width;
    this.progress.node.getChildByName("des").getComponent(cc.Label).string = "正在加载资源[" + Math.floor(100 * n) + "]%";
  };
  _ctor.prototype.onComplete = function (e) {
    if (e) {
      return console.error("load err:", this.bundleName, e);
    }
    console.log("load complete:", this.bundleName);
    this.onPreload = false;
    this.progress.node.active = false;
    this.beginBtn.active = true;
  };
  _ctor.prototype.startClick = function () {
    this.enter();
  };
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.LoadingBase = exp_LoadingBase;