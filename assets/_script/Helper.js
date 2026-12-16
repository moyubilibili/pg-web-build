Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Helper = undefined;
var exp_Helper = function () {
  function _ctor() {}
  _ctor.prototype.random = function (e, t) {
    e = Math.floor(e);
    t = Math.floor(t);
    return Math.floor(Math.random() * (t - e + 1) + e);
  };
  _ctor.prototype.randomFloat = function (e, t) {
    return Math.random() * (t - e) + e;
  };
  _ctor.prototype.loadPic = function (e, t, n) {
    gRes.loadRes(e, cc.SpriteFrame, function (n, i) {
      if (n) {
        console.error(e, "load err");
      } else {
        t.getComponent(cc.Sprite).spriteFrame = i;
      }
    }, n);
  };
  _ctor.prototype.decrypt = function () {};
  _ctor.prototype.strlen = function (e) {
    var t = 0;
    for (var n = 0; n < e.length; n++) {
      var i = e.charCodeAt(n);
      if (i >= 1 && i <= 126 || 65376 <= i && i <= 65439) {
        t++;
      } else {
        t += 2;
      }
    }
    return t;
  };
  _ctor.prototype.checkMobile = function (e) {
    return !!/^1\d{10}$/.test(e);
  };
  _ctor.prototype.randomString = function (e) {
    undefined === e && (e = 16);
    var t = "ABCDEFGHJKMNPQRSTWXYZabcdefhijkmnprstwxyz2345678";
    var n = t.length;
    var i = "";
    for (var o = 0; o < e; o++) {
      i += t.charAt(Math.floor(Math.random() * n));
    }
    return i;
  };
  _ctor.prototype.checkSpecialChar = function (e) {
    return !!new RegExp("[`~!@#$^&*()=|{}':;',\\[\\].<>\u300a\u300b/?~\uff01@#\uffe5\u2026\u2026&*\uff08\uff09\u2014\u2014|{}\u3010\u3011\u2018\uff1b\uff1a\u201d\u201c'\u3002\uff0c\u3001\uff1f ]").test(e);
  };
  _ctor.prototype.fadeTo = function (e, t, n, i) {
    var o = cc.fadeTo(e, t);
    var r = cc.callFunc(function () {
      i && i();
    });
    n.runAction(cc.sequence(o, r));
  };
  _ctor.prototype.scaleTo = function (e, t, n, i) {
    var o = cc.scaleTo(e, t);
    var r = cc.callFunc(function () {
      i && i();
    });
    n.runAction(cc.sequence(o, r));
  };
  _ctor.prototype.createUUID = function () {
    var e = new Date().getTime();
    "undefined" != typeof performance && "function" == typeof performance.now && (e += performance.now());
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (t) {
      var n = (e + 16 * Math.random()) % 16 | 0;
      e = Math.floor(e / 16);
      return ("x" === t ? n : 3 & n | 8).toString(16);
    });
  };
  _ctor.prototype.maskPhone = function (e) {
    if (this.checkMobile(e)) {
      return (e = "" + e).replace(/(\d{3})\d{4}(\d{4})/, "$1****$2");
    }
    console.error("不是正确的手机号:", e);
  };
  _ctor.prototype.smalltoBIG = function (e) {
    var t = ["角", "分"];
    var n = ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九"];
    var i = [["", "万", "亿"], ["", "十", "百", "千"]];
    e = Math.abs(e);
    var o = "";
    for (var r = 0; r < t.length; r++) {
      o += (n[Math.floor(10 * e * Math.pow(10, r)) % 10] + t[r]).replace(/\u96f6./, "");
    }
    o = o || "";
    e = Math.floor(e);
    for (r = 0; r < i[0].length && e > 0; r++) {
      var a = "";
      for (var s = 0; s < i[1].length && e > 0; s++) {
        a = n[e % 10] + i[1][s] + a;
        e = Math.floor(e / 10);
      }
      o = a.replace(/(\u96f6.)*\u96f6$/, "").replace(/^$/, "零") + i[0][r] + o;
    }
    return "" + o.replace(/(\u96f6.)*\u96f6/, "").replace(/(\u96f6.)+/g, "零").replace(/^$/, "零");
  };
  _ctor.prototype.addThousand = function (e) {
    return e.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1,");
  };
  _ctor.prototype.seconds2HMS = function (e) {
    return [Math.floor(e / 3600), Math.floor(e % 3600 / 60), e % 60];
  };
  _ctor.prototype.goldFormat = function (e, t, n) {
    undefined === t && (t = 1);
    undefined === n && (n = 3);
    if ((e = Math.abs(Number(e))) < 1e4) {
      return this.numConvert(e);
    }
    if (e < 1e8) {
      var i = Math.pow(10, t);
      var o = e / 1e4;
      o = (parseInt(String(o * i)) / i).toFixed(t);
      return (o = this.numConvert(o)) + "万";
    }
    i = Math.pow(10, n);
    o = e / 1e8;
    o = (parseInt(String(o * i)) / i).toFixed(n);
    return (o = this.numConvert(o)) + "亿";
  };
  _ctor.prototype.numConvert = function (e) {
    var t = e.toString();
    var n = t.indexOf(".") > -1 ? /(\d)(?=(\d{3})+\.)/g : /(\d)(?=(?:\d{3})+$)/g;
    return t.replace(n, "$1,");
  };
  return _ctor;
}();
exports.Helper = exp_Helper;