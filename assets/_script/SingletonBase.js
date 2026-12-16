Object.defineProperty(exports, "__esModule", {
  value: true
});
var def_SingletonBase = function () {
  function _ctor() {}
  _ctor.getInstance = function () {
    var e = this;
    e.instance || (e.instance = new this());
    return e.instance;
  };
  return _ctor;
}();
exports.default = def_SingletonBase;