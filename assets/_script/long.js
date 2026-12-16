var n;
n = function () {
  function e(e, t, n) {
    this.low = 0 | e;
    this.high = 0 | t;
    this.unsigned = !!n;
  }
  function t(e) {
    return true === (e && e.__isLong__);
  }
  e.prototype.__isLong__;
  Object.defineProperty(e.prototype, "__isLong__", {
    value: true,
    enumerable: false,
    configurable: false
  });
  e.isLong = t;
  var n = {};
  var i = {};
  function o(e, t) {
    var o;
    var r;
    var s;
    if (t) {
      if ((s = 0 <= (e >>>= 0) && e < 256) && (r = i[e])) {
        return r;
      } else {
        o = a(e, (0 | e) < 0 ? -1 : 0, true);
        s && (i[e] = o);
        return o;
      }
    } else if ((s = -128 <= (e |= 0) && e < 128) && (r = n[e])) {
      return r;
    } else {
      o = a(e, e < 0 ? -1 : 0, false);
      s && (n[e] = o);
      return o;
    }
  }
  function r(e, t) {
    if (isNaN(e) || !isFinite(e)) {
      if (t) {
        return g;
      } else {
        return d;
      }
    }
    if (t) {
      if (e < 0) {
        return g;
      }
      if (e >= u) {
        return _;
      }
    } else {
      if (e <= -f) {
        return C;
      }
      if (e + 1 >= f) {
        return b;
      }
    }
    if (e < 0) {
      return r(-e, t).neg();
    } else {
      return a(e % h | 0, e / h | 0, t);
    }
  }
  function a(t, n, i) {
    return new e(t, n, i);
  }
  e.fromInt = o;
  e.fromNumber = r;
  e.fromBits = a;
  var s = Math.pow;
  function c(e, t, n) {
    if (0 === e.length) {
      throw Error("empty string");
    }
    if ("NaN" === e || "Infinity" === e || "+Infinity" === e || "-Infinity" === e) {
      return d;
    }
    if ("number" == typeof t) {
      n = t;
      t = false;
    } else {
      t = !!t;
    }
    if ((n = n || 10) < 2 || 36 < n) {
      throw RangeError("radix");
    }
    var i;
    if ((i = e.indexOf("-")) > 0) {
      throw Error("interior hyphen");
    }
    if (0 === i) {
      return c(e.substring(1), t, n).neg();
    }
    var o = r(s(n, 8));
    var a = d;
    for (var l = 0; l < e.length; l += 8) {
      var h = Math.min(8, e.length - l);
      var u = parseInt(e.substring(l, l + h), n);
      if (h < 8) {
        var f = r(s(n, h));
        a = a.mul(f).add(r(u));
      } else {
        a = (a = a.mul(o)).add(r(u));
      }
    }
    a.unsigned = t;
    return a;
  }
  function l(t) {
    if (t instanceof e) {
      return t;
    } else if ("number" == typeof t) {
      return r(t);
    } else if ("string" == typeof t) {
      return c(t);
    } else {
      return a(t.low, t.high, t.unsigned);
    }
  }
  e.fromString = c;
  e.fromValue = l;
  var h = 4294967296;
  var u = h * h;
  var f = u / 2;
  var p = o(16777216);
  var d = o(0);
  e.ZERO = d;
  var g = o(0, true);
  e.UZERO = g;
  var y = o(1);
  e.ONE = y;
  var v = o(1, true);
  e.UONE = v;
  var m = o(-1);
  e.NEG_ONE = m;
  var b = a(-1, 2147483647, false);
  e.MAX_VALUE = b;
  var _ = a(-1, -1, true);
  e.MAX_UNSIGNED_VALUE = _;
  var C = a(0, -2147483648, false);
  e.MIN_VALUE = C;
  var w = e.prototype;
  w.toInt = function () {
    if (this.unsigned) {
      return this.low >>> 0;
    } else {
      return this.low;
    }
  };
  w.toNumber = function () {
    if (this.unsigned) {
      return (this.high >>> 0) * h + (this.low >>> 0);
    } else {
      return this.high * h + (this.low >>> 0);
    }
  };
  w.toString = function (e) {
    if ((e = e || 10) < 2 || 36 < e) {
      throw RangeError("radix");
    }
    if (this.isZero()) {
      return "0";
    }
    if (this.isNegative()) {
      if (this.eq(C)) {
        var t = r(e);
        var n = this.div(t);
        var i = n.mul(t).sub(this);
        return n.toString(e) + i.toInt().toString(e);
      }
      return "-" + this.neg().toString(e);
    }
    var o = r(s(e, 6), this.unsigned);
    var a = this;
    for (var c = "";;) {
      var l = a.div(o);
      var h = (a.sub(l.mul(o)).toInt() >>> 0).toString(e);
      if ((a = l).isZero()) {
        return h + c;
      }
      for (; h.length < 6;) {
        h = "0" + h;
      }
      c = "" + h + c;
    }
  };
  w.getHighBits = function () {
    return this.high;
  };
  w.getHighBitsUnsigned = function () {
    return this.high >>> 0;
  };
  w.getLowBits = function () {
    return this.low;
  };
  w.getLowBitsUnsigned = function () {
    return this.low >>> 0;
  };
  w.getNumBitsAbs = function () {
    if (this.isNegative()) {
      if (this.eq(C)) {
        return 64;
      } else {
        return this.neg().getNumBitsAbs();
      }
    }
    var e = 0 != this.high ? this.high : this.low;
    for (var t = 31; t > 0 && 0 == (e & 1 << t); t--) {
      ;
    }
    if (0 != this.high) {
      return t + 33;
    } else {
      return t + 1;
    }
  };
  w.isZero = function () {
    return 0 === this.high && 0 === this.low;
  };
  w.isNegative = function () {
    return !this.unsigned && this.high < 0;
  };
  w.isPositive = function () {
    return this.unsigned || this.high >= 0;
  };
  w.isOdd = function () {
    return 1 == (1 & this.low);
  };
  w.isEven = function () {
    return 0 == (1 & this.low);
  };
  w.equals = function (e) {
    t(e) || (e = l(e));
    return (this.unsigned === e.unsigned || this.high >>> 31 != 1 || e.high >>> 31 != 1) && this.high === e.high && this.low === e.low;
  };
  w.eq = w.equals;
  w.notEquals = function (e) {
    return !this.eq(e);
  };
  w.neq = w.notEquals;
  w.lessThan = function (e) {
    return this.comp(e) < 0;
  };
  w.lt = w.lessThan;
  w.lessThanOrEqual = function (e) {
    return this.comp(e) <= 0;
  };
  w.lte = w.lessThanOrEqual;
  w.greaterThan = function (e) {
    return this.comp(e) > 0;
  };
  w.gt = w.greaterThan;
  w.greaterThanOrEqual = function (e) {
    return this.comp(e) >= 0;
  };
  w.gte = w.greaterThanOrEqual;
  w.compare = function (e) {
    t(e) || (e = l(e));
    if (this.eq(e)) {
      return 0;
    }
    var n = this.isNegative();
    var i = e.isNegative();
    if (n && !i) {
      return -1;
    } else if (!n && i) {
      return 1;
    } else if (this.unsigned) {
      if (e.high >>> 0 > this.high >>> 0 || e.high === this.high && e.low >>> 0 > this.low >>> 0) {
        return -1;
      } else {
        return 1;
      }
    } else if (this.sub(e).isNegative()) {
      return -1;
    } else {
      return 1;
    }
  };
  w.comp = w.compare;
  w.negate = function () {
    if (!this.unsigned && this.eq(C)) {
      return C;
    } else {
      return this.not().add(y);
    }
  };
  w.neg = w.negate;
  w.add = function (e) {
    t(e) || (e = l(e));
    var n = this.high >>> 16;
    var i = 65535 & this.high;
    var o = this.low >>> 16;
    var r = 65535 & this.low;
    var s = e.high >>> 16;
    var c = 65535 & e.high;
    var h = e.low >>> 16;
    var u = 0;
    var f = 0;
    var p = 0;
    var d = 0;
    p += (d += r + (65535 & e.low)) >>> 16;
    f += (p += o + h) >>> 16;
    u += (f += i + c) >>> 16;
    u += n + s;
    return a((p &= 65535) << 16 | (d &= 65535), (u &= 65535) << 16 | (f &= 65535), this.unsigned);
  };
  w.subtract = function (e) {
    t(e) || (e = l(e));
    return this.add(e.neg());
  };
  w.sub = w.subtract;
  w.multiply = function (e) {
    if (this.isZero()) {
      return d;
    }
    t(e) || (e = l(e));
    if (e.isZero()) {
      return d;
    }
    if (this.eq(C)) {
      if (e.isOdd()) {
        return C;
      } else {
        return d;
      }
    }
    if (e.eq(C)) {
      if (this.isOdd()) {
        return C;
      } else {
        return d;
      }
    }
    if (this.isNegative()) {
      if (e.isNegative()) {
        return this.neg().mul(e.neg());
      } else {
        return this.neg().mul(e).neg();
      }
    }
    if (e.isNegative()) {
      return this.mul(e.neg()).neg();
    }
    if (this.lt(p) && e.lt(p)) {
      return r(this.toNumber() * e.toNumber(), this.unsigned);
    }
    var n = this.high >>> 16;
    var i = 65535 & this.high;
    var o = this.low >>> 16;
    var s = 65535 & this.low;
    var c = e.high >>> 16;
    var h = 65535 & e.high;
    var u = e.low >>> 16;
    var f = 65535 & e.low;
    var g = 0;
    var y = 0;
    var v = 0;
    var m = 0;
    v += (m += s * f) >>> 16;
    y += (v += o * f) >>> 16;
    v &= 65535;
    y += (v += s * u) >>> 16;
    g += (y += i * f) >>> 16;
    y &= 65535;
    g += (y += o * u) >>> 16;
    y &= 65535;
    g += (y += s * h) >>> 16;
    g += n * f + i * u + o * h + s * c;
    return a((v &= 65535) << 16 | (m &= 65535), (g &= 65535) << 16 | (y &= 65535), this.unsigned);
  };
  w.mul = w.multiply;
  w.divide = function (e) {
    t(e) || (e = l(e));
    if (e.isZero()) {
      throw Error("division by zero");
    }
    if (this.isZero()) {
      if (this.unsigned) {
        return g;
      } else {
        return d;
      }
    }
    var n;
    var i;
    var o;
    if (this.unsigned) {
      e.unsigned || (e = e.toUnsigned());
      if (e.gt(this)) {
        return g;
      }
      if (e.gt(this.shru(1))) {
        return v;
      }
      o = g;
    } else {
      if (this.eq(C)) {
        if (e.eq(y) || e.eq(m)) {
          return C;
        } else if (e.eq(C)) {
          return y;
        } else if ((n = this.shr(1).div(e).shl(1)).eq(d)) {
          if (e.isNegative()) {
            return y;
          } else {
            return m;
          }
        } else {
          i = this.sub(e.mul(n));
          return o = n.add(i.div(e));
        }
      }
      if (e.eq(C)) {
        if (this.unsigned) {
          return g;
        } else {
          return d;
        }
      }
      if (this.isNegative()) {
        if (e.isNegative()) {
          return this.neg().div(e.neg());
        } else {
          return this.neg().div(e).neg();
        }
      }
      if (e.isNegative()) {
        return this.div(e.neg()).neg();
      }
      o = d;
    }
    for (i = this; i.gte(e);) {
      n = Math.max(1, Math.floor(i.toNumber() / e.toNumber()));
      var a = Math.ceil(Math.log(n) / Math.LN2);
      var c = a <= 48 ? 1 : s(2, a - 48);
      var h = r(n);
      for (var u = h.mul(e); u.isNegative() || u.gt(i);) {
        u = (h = r(n -= c, this.unsigned)).mul(e);
      }
      h.isZero() && (h = y);
      o = o.add(h);
      i = i.sub(u);
    }
    return o;
  };
  w.div = w.divide;
  w.modulo = function (e) {
    t(e) || (e = l(e));
    return this.sub(this.div(e).mul(e));
  };
  w.mod = w.modulo;
  w.not = function () {
    return a(~this.low, ~this.high, this.unsigned);
  };
  w.and = function (e) {
    t(e) || (e = l(e));
    return a(this.low & e.low, this.high & e.high, this.unsigned);
  };
  w.or = function (e) {
    t(e) || (e = l(e));
    return a(this.low | e.low, this.high | e.high, this.unsigned);
  };
  w.xor = function (e) {
    t(e) || (e = l(e));
    return a(this.low ^ e.low, this.high ^ e.high, this.unsigned);
  };
  w.shiftLeft = function (e) {
    t(e) && (e = e.toInt());
    if (0 == (e &= 63)) {
      return this;
    } else if (e < 32) {
      return a(this.low << e, this.high << e | this.low >>> 32 - e, this.unsigned);
    } else {
      return a(0, this.low << e - 32, this.unsigned);
    }
  };
  w.shl = w.shiftLeft;
  w.shiftRight = function (e) {
    t(e) && (e = e.toInt());
    if (0 == (e &= 63)) {
      return this;
    } else if (e < 32) {
      return a(this.low >>> e | this.high << 32 - e, this.high >> e, this.unsigned);
    } else {
      return a(this.high >> e - 32, this.high >= 0 ? 0 : -1, this.unsigned);
    }
  };
  w.shr = w.shiftRight;
  w.shiftRightUnsigned = function (e) {
    t(e) && (e = e.toInt());
    if (0 == (e &= 63)) {
      return this;
    }
    var n = this.high;
    if (e < 32) {
      return a(this.low >>> e | n << 32 - e, n >>> e, this.unsigned);
    } else {
      return a(32 === e ? n : n >>> e - 32, 0, this.unsigned);
    }
  };
  w.shru = w.shiftRightUnsigned;
  w.toSigned = function () {
    if (this.unsigned) {
      return a(this.low, this.high, false);
    } else {
      return this;
    }
  };
  w.toUnsigned = function () {
    if (this.unsigned) {
      return this;
    } else {
      return a(this.low, this.high, true);
    }
  };
  w.toBytes = function (e) {
    if (e) {
      return this.toBytesLE();
    } else {
      return this.toBytesBE();
    }
  };
  w.toBytesLE = function () {
    var e = this.high;
    var t = this.low;
    return [255 & t, t >>> 8 & 255, t >>> 16 & 255, t >>> 24 & 255, 255 & e, e >>> 8 & 255, e >>> 16 & 255, e >>> 24 & 255];
  };
  w.toBytesBE = function () {
    var e = this.high;
    var t = this.low;
    return [e >>> 24 & 255, e >>> 16 & 255, e >>> 8 & 255, 255 & e, t >>> 24 & 255, t >>> 16 & 255, t >>> 8 & 255, 255 & t];
  };
  return e;
};
if ("function" == typeof define && define.amd) {
  define([], n);
} else if ("function" == typeof require && "object" == typeof module && module && module.exports) {
  module.exports = n();
} else {
  (undefined.dcodeIO = undefined.dcodeIO || {}).Long = n();
}