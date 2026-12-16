var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Main = undefined;
var $Config = require("Config");
var $AudioMgr = require("AudioMgr");
var $EventDispatcher = require("EventDispatcher");
var $Helper = require("Helper");
var $Network = require("Network");
var $ResLoader = require("ResLoader");
var $UIMgr = require("UIMgr");
var $PlayerInfoMgr = require("PlayerInfoMgr");
var $NativeMgr = require("NativeMgr");
var $NoticeMgr = require("NoticeMgr");
var $HotUpdate = require("HotUpdate");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var exp_Main = function (e) {
  function _ctor() {
    return null !== e && e.apply(this, arguments) || this;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    cc.game.setFrameRate(59);
    var 全局变量_e = window;
    全局变量_e.gConfig = new $Config.Config();
    全局变量_e.gPlayer = new $PlayerInfoMgr.PlayerInfoMgr();
    全局变量_e.gEvent = new $EventDispatcher.EventDispatcher();
    全局变量_e.gUI = new $UIMgr.UIMgr();
    全局变量_e.gAudio = new $AudioMgr.AudioMgr();
    全局变量_e.gHelper = new $Helper.Helper();
    全局变量_e.gNetWork = new $Network.NetWork();
    全局变量_e.gRes = new $ResLoader.ResLoader();
    全局变量_e.gNative = new $NativeMgr.NativeMgr();
    全局变量_e.gNotice = new $NoticeMgr.NoticeMgr();
    全局变量_e.gHotupd = new $HotUpdate.HotUpdate();
    gPlayer.init();
    cc.error = function () {};
    cc.log = function () {};
    console.log = function () {};
    console.error = function () {};
    cc.sys.isBrowser && window.addEventListener("message", function () {
      gUI.closeWeb();
    });
    cc.sys.isNative && jsb.Device.setKeepScreenOn(true);
    var t = function () {
      gUI.showLayer(gConfig.layer.login, true);
    };
    if (gConfig.show_logo) {
      gUI.showLayer(gConfig.layer.logo, t);
    } else {
      t();
    }
  };
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.Main = exp_Main;