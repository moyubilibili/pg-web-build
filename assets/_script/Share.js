var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
var $LayerBase = require("LayerBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var def_Share = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.ScreenshotNode = null;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.init = function () {
    var e = gConfig.server.shareUrl + "/register/register?uid=" + gPlayer.getInfo("uid");
    this.node.getChildByName("main").getChildByName("img").children[0].getComponent("CQRCode").string = e;
    this.node.children[1].children[0].getComponent("CQRCode").string = e;
  };
  _ctor.prototype.captureScreen = function () {
    var e = cc.view.getVisibleSize();
    var t = new cc.Node();
    t.parent = cc.director.getScene();
    t.x = e.width + e.width / 2;
    t.y = e.height / 2;
    var n = t.getComponent(cc.Camera);
    n || (n = t.addComponent(cc.Camera));
    n.cullingMask = 4294967295;
    n.alignWithScreen = false;
    n.orthoSize = Math.floor(700);
    var i = new cc.RenderTexture();
    i.initWithSize(756, 1400, 36168);
    n.targetTexture = i;
    n.render();
    var o = i.readPixels();
    var r = new Uint8Array(4233600);
    for (var a = 0; a < 1400; a++) {
      var s = 3024 * (1399 - a);
      var c = 3024 * a;
      for (var l = 0; l < 3024; l++) {
        r[c + l] = o[s + l];
      }
    }
    t.destroy();
    var h = jsb;
    var u = jsb.fileUtils.getWritablePath() + "render_to_sprite_image.png";
    if (h.saveImageData(r, 756, 1400, u)) {
      cc.log("save image data success, file: " + u);
      return {
        filePath: u
      };
    } else {
      cc.error("save image data failed!");
      return "";
    }
  };
  _ctor.prototype.onClick = function (e, t) {
    switch (t) {
      case "fx":
        var n = this.captureScreen();
        n && gNative.saveFileToPhoto(n.filePath);
        gUI.showTip(n ? "已保存到相册" : "保存失败");
        gAudio.playSound("sound/btn_click");
    }
  };
  _ctor.prototype.back = function () {
    this.close();
  };
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "ScreenshotNode", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.default = def_Share;