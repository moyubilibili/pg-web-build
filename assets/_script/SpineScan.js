var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SpinScan = undefined;
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var exp_SpinScan = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.alreadyCopy = false;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {};
  _ctor.prototype.setScan = function (e, t, n) {
    undefined === n && (n = false);
    if (!this.alreadyCopy) {
      this.alreadyCopy = true;
      this.copyData();
    }
    var i = this.node.getComponent(sp.Skeleton);
    var o = i.findSlot(e);
    if (!o) {
      return console.error("not found att");
    }
    if (!cc.sys.isNative) {
      var r = o.getAttachment();
      var a = this.newRegion(t, n);
      r.region = a;
      r.setRegion(a);
      r.updateOffset();
      i.invalidAnimationCache();
    }
  };
  _ctor.prototype.newRegion = function (e, t) {
    var n = e.getTexture();
    var i = new sp.SkeletonTexture();
    i.setRealTexture(n);
    var o = new sp.spine.TextureAtlasPage();
    o.name = n.name;
    o.uWrap = sp.spine.TextureWrap.ClampToEdge;
    o.vWrap = sp.spine.TextureWrap.ClampToEdge;
    o.texture = i;
    o.texture.setWraps(o.uWrap, o.vWrap);
    o.width = n.width;
    o.height = n.height;
    var r = new sp.spine.TextureAtlasRegion();
    r.page = o;
    r.width = n.width;
    r.height = n.height;
    r.originalWidth = n.width;
    r.originalHeight = n.height;
    r.rotate = false;
    if (t) {
      r.u = e.uv[0];
      r.v = e.uv[7];
      r.u2 = e.uv[6];
      r.v2 = e.uv[1];
    } else {
      r.u = 0;
      r.v = 0;
      r.u2 = 1;
      r.v2 = 1;
    }
    r.texture = i;
    return r;
  };
  _ctor.prototype.copyData = function () {
    var e = this.node.getComponent(sp.Skeleton);
    var t = new Date();
    var n = e.animation;
    var i = e.skeletonData;
    var o = new sp.SkeletonData();
    cc.js.mixin(o, i);
    o._uuid = i._uuid + "_" + t.getTime() + "_copy";
    var r = o.name;
    var a = o.name + "_copy";
    o.name = a;
    o.atlasText = o.atlasText.replace(r, a);
    o.textureNames[0] = a + ".png";
    o.init && o.init();
    e.skeletonData = o;
    e.setAnimation(0, n, false);
  };
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.SpinScan = exp_SpinScan;