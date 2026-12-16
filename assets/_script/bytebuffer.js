var n;
n = function (e) {
  var t = function e(t, n, o) {
    undefined === t && (t = e.DEFAULT_CAPACITY);
    undefined === n && (n = e.DEFAULT_ENDIAN);
    undefined === o && (o = e.DEFAULT_NOASSERT);
    if (!o) {
      if ((t |= 0) < 0) {
        throw RangeError("Illegal capacity");
      }
      n = !!n;
      o = !!o;
    }
    this.buffer = 0 === t ? i : new ArrayBuffer(t);
    this.view = 0 === t ? null : new Uint8Array(this.buffer);
    this.offset = 0;
    this.markedOffset = -1;
    this.limit = t;
    this.littleEndian = n;
    this.noAssert = o;
  };
  t.VERSION = "5.0.1";
  t.LITTLE_ENDIAN = true;
  t.BIG_ENDIAN = false;
  t.DEFAULT_CAPACITY = 16;
  t.DEFAULT_ENDIAN = t.BIG_ENDIAN;
  t.DEFAULT_NOASSERT = false;
  t.Long = e || null;
  var n = t.prototype;
  n.__isByteBuffer__;
  Object.defineProperty(n, "__isByteBuffer__", {
    value: true,
    enumerable: false,
    configurable: false
  });
  var i = new ArrayBuffer(0);
  var o = String.fromCharCode;
  function r(e) {
    var t = 0;
    return function () {
      if (t < e.length) {
        return e.charCodeAt(t++);
      } else {
        return null;
      }
    };
  }
  function a() {
    var e = [];
    var t = [];
    return function () {
      if (0 === arguments.length) {
        return t.join("") + o.apply(String, e);
      }
      if (e.length + arguments.length > 1024) {
        t.push(o.apply(String, e));
        e.length = 0;
      }
      Array.prototype.push.apply(e, arguments);
    };
  }
  function s(e, t, n, i, o) {
    var r;
    var a;
    var s = 8 * o - i - 1;
    var c = (1 << s) - 1;
    var l = c >> 1;
    var h = -7;
    var u = n ? o - 1 : 0;
    var f = n ? -1 : 1;
    var p = e[t + u];
    u += f;
    r = p & (1 << -h) - 1;
    p >>= -h;
    for (h += s; h > 0; r = 256 * r + e[t + u], u += f, h -= 8) {
      ;
    }
    a = r & (1 << -h) - 1;
    r >>= -h;
    for (h += i; h > 0; a = 256 * a + e[t + u], u += f, h -= 8) {
      ;
    }
    if (0 === r) {
      r = 1 - l;
    } else {
      if (r === c) {
        if (a) {
          return NaN;
        } else {
          return Infinity * (p ? -1 : 1);
        }
      }
      a += Math.pow(2, i);
      r -= l;
    }
    return (p ? -1 : 1) * a * Math.pow(2, r - i);
  }
  function c(e, t, n, i, o, r) {
    var a;
    var s;
    var c;
    var l = 8 * r - o - 1;
    var h = (1 << l) - 1;
    var u = h >> 1;
    var f = 23 === o ? Math.pow(2, -24) - Math.pow(2, -77) : 0;
    var p = i ? 0 : r - 1;
    var d = i ? 1 : -1;
    var g = t < 0 || 0 === t && 1 / t < 0 ? 1 : 0;
    t = Math.abs(t);
    for (isNaN(t) || t === Infinity ? (s = isNaN(t) ? 1 : 0, a = h) : (a = Math.floor(Math.log(t) / Math.LN2), t * (c = Math.pow(2, -a)) < 1 && (a--, c *= 2), (t += a + u >= 1 ? f / c : f * Math.pow(2, 1 - u)) * c >= 2 && (a++, c /= 2), a + u >= h ? (s = 0, a = h) : a + u >= 1 ? (s = (t * c - 1) * Math.pow(2, o), a += u) : (s = t * Math.pow(2, u - 1) * Math.pow(2, o), a = 0)); o >= 8; e[n + p] = 255 & s, p += d, s /= 256, o -= 8) {
      ;
    }
    a = a << o | s;
    for (l += o; l > 0; e[n + p] = 255 & a, p += d, a /= 256, l -= 8) {
      ;
    }
    e[n + p - d] |= 128 * g;
  }
  t.accessor = function () {
    return Uint8Array;
  };
  t.allocate = function (e, n, i) {
    return new t(e, n, i);
  };
  t.concat = function (e, n, i, o) {
    if (!("boolean" != typeof n && "string" == typeof n)) {
      o = i;
      i = n;
      n = undefined;
    }
    var r;
    var a = 0;
    var s = 0;
    for (var c = e.length; s < c; ++s) {
      t.isByteBuffer(e[s]) || (e[s] = t.wrap(e[s], n));
      (r = e[s].limit - e[s].offset) > 0 && (a += r);
    }
    if (0 === a) {
      return new t(0, i, o);
    }
    var l;
    var h = new t(a, i, o);
    for (s = 0; s < c;) {
      if (!((r = (l = e[s++]).limit - l.offset) <= 0)) {
        h.view.set(l.view.subarray(l.offset, l.limit), h.offset);
        h.offset += r;
      }
    }
    h.limit = h.offset;
    h.offset = 0;
    return h;
  };
  t.isByteBuffer = function (e) {
    return true === (e && e.__isByteBuffer__);
  };
  t.type = function () {
    return ArrayBuffer;
  };
  t.wrap = function (e, i, o, r) {
    if ("string" != typeof i) {
      r = o;
      o = i;
      i = undefined;
    }
    if ("string" == typeof e) {
      undefined === i && (i = "utf8");
      switch (i) {
        case "base64":
          return t.fromBase64(e, o);
        case "hex":
          return t.fromHex(e, o);
        case "binary":
          return t.fromBinary(e, o);
        case "utf8":
          return t.fromUTF8(e, o);
        case "debug":
          return t.fromDebug(e, o);
        default:
          throw Error("Unsupported encoding: " + i);
      }
    }
    if (null === e || "object" != typeof e) {
      throw TypeError("Illegal buffer");
    }
    var a;
    if (t.isByteBuffer(e)) {
      (a = n.clone.call(e)).markedOffset = -1;
      return a;
    }
    if (e instanceof Uint8Array) {
      a = new t(0, o, r);
      if (e.length > 0) {
        a.buffer = e.buffer;
        a.offset = e.byteOffset;
        a.limit = e.byteOffset + e.byteLength;
        a.view = new Uint8Array(e.buffer);
      }
    } else if (e instanceof ArrayBuffer) {
      a = new t(0, o, r);
      if (e.byteLength > 0) {
        a.buffer = e;
        a.offset = 0;
        a.limit = e.byteLength;
        a.view = e.byteLength > 0 ? new Uint8Array(e) : null;
      }
    } else {
      if ("[object Array]" !== Object.prototype.toString.call(e)) {
        throw TypeError("Illegal buffer");
      }
      (a = new t(e.length, o, r)).limit = e.length;
      for (var s = 0; s < e.length; ++s) {
        a.view[s] = e[s];
      }
    }
    return a;
  };
  n.writeBitSet = function (e, t) {
    var n = undefined === t;
    n && (t = this.offset);
    if (!this.noAssert) {
      if (!(e instanceof Array)) {
        throw TypeError("Illegal BitSet: Not an array");
      }
      if ("number" != typeof t || t % 1 != 0) {
        throw TypeError("Illegal offset: " + t + " (not an integer)");
      }
      if ((t >>>= 0) < 0 || t + 0 > this.buffer.byteLength) {
        throw RangeError("Illegal offset: 0 <= " + t + " (+0) <= " + this.buffer.byteLength);
      }
    }
    var i;
    var o = t;
    var r = e.length;
    var a = r >> 3;
    var s = 0;
    for (t += this.writeVarint32(r, t); a--;) {
      i = 1 & !!e[s++] | (1 & !!e[s++]) << 1 | (1 & !!e[s++]) << 2 | (1 & !!e[s++]) << 3 | (1 & !!e[s++]) << 4 | (1 & !!e[s++]) << 5 | (1 & !!e[s++]) << 6 | (1 & !!e[s++]) << 7;
      this.writeByte(i, t++);
    }
    if (s < r) {
      var c = 0;
      for (i = 0; s < r;) {
        i |= (1 & !!e[s++]) << c++;
      }
      this.writeByte(i, t++);
    }
    if (n) {
      this.offset = t;
      return this;
    } else {
      return t - o;
    }
  };
  n.readBitSet = function (e) {
    var t = undefined === e;
    t && (e = this.offset);
    var n;
    var i = this.readVarint32(e);
    var o = i.value;
    var r = o >> 3;
    var a = 0;
    var s = [];
    for (e += i.length; r--;) {
      n = this.readByte(e++);
      s[a++] = !!(1 & n);
      s[a++] = !!(2 & n);
      s[a++] = !!(4 & n);
      s[a++] = !!(8 & n);
      s[a++] = !!(16 & n);
      s[a++] = !!(32 & n);
      s[a++] = !!(64 & n);
      s[a++] = !!(128 & n);
    }
    if (a < o) {
      var c = 0;
      for (n = this.readByte(e++); a < o;) {
        s[a++] = !!(n >> c++ & 1);
      }
    }
    t && (this.offset = e);
    return s;
  };
  n.readBytes = function (e, t) {
    var n = undefined === t;
    n && (t = this.offset);
    if (!this.noAssert) {
      if ("number" != typeof t || t % 1 != 0) {
        throw TypeError("Illegal offset: " + t + " (not an integer)");
      }
      if ((t >>>= 0) < 0 || t + e > this.buffer.byteLength) {
        throw RangeError("Illegal offset: 0 <= " + t + " (+" + e + ") <= " + this.buffer.byteLength);
      }
    }
    var i = this.slice(t, t + e);
    n && (this.offset += e);
    return i;
  };
  n.writeBytes = n.append;
  n.writeInt8 = function (e, t) {
    var n = undefined === t;
    n && (t = this.offset);
    if (!this.noAssert) {
      if ("number" != typeof e || e % 1 != 0) {
        throw TypeError("Illegal value: " + e + " (not an integer)");
      }
      e |= 0;
      if ("number" != typeof t || t % 1 != 0) {
        throw TypeError("Illegal offset: " + t + " (not an integer)");
      }
      if ((t >>>= 0) < 0 || t + 0 > this.buffer.byteLength) {
        throw RangeError("Illegal offset: 0 <= " + t + " (+0) <= " + this.buffer.byteLength);
      }
    }
    t += 1;
    var i = this.buffer.byteLength;
    t > i && this.resize((i *= 2) > t ? i : t);
    t -= 1;
    this.view[t] = e;
    n && (this.offset += 1);
    return this;
  };
  n.writeByte = n.writeInt8;
  n.readInt8 = function (e) {
    var t = undefined === e;
    t && (e = this.offset);
    if (!this.noAssert) {
      if ("number" != typeof e || e % 1 != 0) {
        throw TypeError("Illegal offset: " + e + " (not an integer)");
      }
      if ((e >>>= 0) < 0 || e + 1 > this.buffer.byteLength) {
        throw RangeError("Illegal offset: 0 <= " + e + " (+1) <= " + this.buffer.byteLength);
      }
    }
    var n = this.view[e];
    128 == (128 & n) && (n = -(255 - n + 1));
    t && (this.offset += 1);
    return n;
  };
  n.readByte = n.readInt8;
  n.writeUint8 = function (e, t) {
    var n = undefined === t;
    n && (t = this.offset);
    if (!this.noAssert) {
      if ("number" != typeof e || e % 1 != 0) {
        throw TypeError("Illegal value: " + e + " (not an integer)");
      }
      e >>>= 0;
      if ("number" != typeof t || t % 1 != 0) {
        throw TypeError("Illegal offset: " + t + " (not an integer)");
      }
      if ((t >>>= 0) < 0 || t + 0 > this.buffer.byteLength) {
        throw RangeError("Illegal offset: 0 <= " + t + " (+0) <= " + this.buffer.byteLength);
      }
    }
    t += 1;
    var i = this.buffer.byteLength;
    t > i && this.resize((i *= 2) > t ? i : t);
    t -= 1;
    this.view[t] = e;
    n && (this.offset += 1);
    return this;
  };
  n.writeUInt8 = n.writeUint8;
  n.readUint8 = function (e) {
    var t = undefined === e;
    t && (e = this.offset);
    if (!this.noAssert) {
      if ("number" != typeof e || e % 1 != 0) {
        throw TypeError("Illegal offset: " + e + " (not an integer)");
      }
      if ((e >>>= 0) < 0 || e + 1 > this.buffer.byteLength) {
        throw RangeError("Illegal offset: 0 <= " + e + " (+1) <= " + this.buffer.byteLength);
      }
    }
    var n = this.view[e];
    t && (this.offset += 1);
    return n;
  };
  n.readUInt8 = n.readUint8;
  n.writeInt16 = function (e, t) {
    var n = undefined === t;
    n && (t = this.offset);
    if (!this.noAssert) {
      if ("number" != typeof e || e % 1 != 0) {
        throw TypeError("Illegal value: " + e + " (not an integer)");
      }
      e |= 0;
      if ("number" != typeof t || t % 1 != 0) {
        throw TypeError("Illegal offset: " + t + " (not an integer)");
      }
      if ((t >>>= 0) < 0 || t + 0 > this.buffer.byteLength) {
        throw RangeError("Illegal offset: 0 <= " + t + " (+0) <= " + this.buffer.byteLength);
      }
    }
    t += 2;
    var i = this.buffer.byteLength;
    t > i && this.resize((i *= 2) > t ? i : t);
    t -= 2;
    if (this.littleEndian) {
      this.view[t + 1] = (65280 & e) >>> 8;
      this.view[t] = 255 & e;
    } else {
      this.view[t] = (65280 & e) >>> 8;
      this.view[t + 1] = 255 & e;
    }
    n && (this.offset += 2);
    return this;
  };
  n.writeShort = n.writeInt16;
  n.readInt16 = function (e) {
    var t = undefined === e;
    t && (e = this.offset);
    if (!this.noAssert) {
      if ("number" != typeof e || e % 1 != 0) {
        throw TypeError("Illegal offset: " + e + " (not an integer)");
      }
      if ((e >>>= 0) < 0 || e + 2 > this.buffer.byteLength) {
        throw RangeError("Illegal offset: 0 <= " + e + " (+2) <= " + this.buffer.byteLength);
      }
    }
    var n = 0;
    if (this.littleEndian) {
      n = this.view[e];
      n |= this.view[e + 1] << 8;
    } else {
      n = this.view[e] << 8;
      n |= this.view[e + 1];
    }
    32768 == (32768 & n) && (n = -(65535 - n + 1));
    t && (this.offset += 2);
    return n;
  };
  n.readShort = n.readInt16;
  n.writeUint16 = function (e, t) {
    var n = undefined === t;
    n && (t = this.offset);
    if (!this.noAssert) {
      if ("number" != typeof e || e % 1 != 0) {
        throw TypeError("Illegal value: " + e + " (not an integer)");
      }
      e >>>= 0;
      if ("number" != typeof t || t % 1 != 0) {
        throw TypeError("Illegal offset: " + t + " (not an integer)");
      }
      if ((t >>>= 0) < 0 || t + 0 > this.buffer.byteLength) {
        throw RangeError("Illegal offset: 0 <= " + t + " (+0) <= " + this.buffer.byteLength);
      }
    }
    t += 2;
    var i = this.buffer.byteLength;
    t > i && this.resize((i *= 2) > t ? i : t);
    t -= 2;
    if (this.littleEndian) {
      this.view[t + 1] = (65280 & e) >>> 8;
      this.view[t] = 255 & e;
    } else {
      this.view[t] = (65280 & e) >>> 8;
      this.view[t + 1] = 255 & e;
    }
    n && (this.offset += 2);
    return this;
  };
  n.writeUInt16 = n.writeUint16;
  n.readUint16 = function (e) {
    var t = undefined === e;
    t && (e = this.offset);
    if (!this.noAssert) {
      if ("number" != typeof e || e % 1 != 0) {
        throw TypeError("Illegal offset: " + e + " (not an integer)");
      }
      if ((e >>>= 0) < 0 || e + 2 > this.buffer.byteLength) {
        throw RangeError("Illegal offset: 0 <= " + e + " (+2) <= " + this.buffer.byteLength);
      }
    }
    var n = 0;
    if (this.littleEndian) {
      n = this.view[e];
      n |= this.view[e + 1] << 8;
    } else {
      n = this.view[e] << 8;
      n |= this.view[e + 1];
    }
    t && (this.offset += 2);
    return n;
  };
  n.readUInt16 = n.readUint16;
  n.writeInt32 = function (e, t) {
    var n = undefined === t;
    n && (t = this.offset);
    if (!this.noAssert) {
      if ("number" != typeof e || e % 1 != 0) {
        throw TypeError("Illegal value: " + e + " (not an integer)");
      }
      e |= 0;
      if ("number" != typeof t || t % 1 != 0) {
        throw TypeError("Illegal offset: " + t + " (not an integer)");
      }
      if ((t >>>= 0) < 0 || t + 0 > this.buffer.byteLength) {
        throw RangeError("Illegal offset: 0 <= " + t + " (+0) <= " + this.buffer.byteLength);
      }
    }
    t += 4;
    var i = this.buffer.byteLength;
    t > i && this.resize((i *= 2) > t ? i : t);
    t -= 4;
    if (this.littleEndian) {
      this.view[t + 3] = e >>> 24 & 255;
      this.view[t + 2] = e >>> 16 & 255;
      this.view[t + 1] = e >>> 8 & 255;
      this.view[t] = 255 & e;
    } else {
      this.view[t] = e >>> 24 & 255;
      this.view[t + 1] = e >>> 16 & 255;
      this.view[t + 2] = e >>> 8 & 255;
      this.view[t + 3] = 255 & e;
    }
    n && (this.offset += 4);
    return this;
  };
  n.writeInt = n.writeInt32;
  n.readInt32 = function (e) {
    var t = undefined === e;
    t && (e = this.offset);
    if (!this.noAssert) {
      if ("number" != typeof e || e % 1 != 0) {
        throw TypeError("Illegal offset: " + e + " (not an integer)");
      }
      if ((e >>>= 0) < 0 || e + 4 > this.buffer.byteLength) {
        throw RangeError("Illegal offset: 0 <= " + e + " (+4) <= " + this.buffer.byteLength);
      }
    }
    var n = 0;
    if (this.littleEndian) {
      n = this.view[e + 2] << 16;
      n |= this.view[e + 1] << 8;
      n |= this.view[e];
      n += this.view[e + 3] << 24 >>> 0;
    } else {
      n = this.view[e + 1] << 16;
      n |= this.view[e + 2] << 8;
      n |= this.view[e + 3];
      n += this.view[e] << 24 >>> 0;
    }
    n |= 0;
    t && (this.offset += 4);
    return n;
  };
  n.readInt = n.readInt32;
  n.writeUint32 = function (e, t) {
    var n = undefined === t;
    n && (t = this.offset);
    if (!this.noAssert) {
      if ("number" != typeof e || e % 1 != 0) {
        throw TypeError("Illegal value: " + e + " (not an integer)");
      }
      e >>>= 0;
      if ("number" != typeof t || t % 1 != 0) {
        throw TypeError("Illegal offset: " + t + " (not an integer)");
      }
      if ((t >>>= 0) < 0 || t + 0 > this.buffer.byteLength) {
        throw RangeError("Illegal offset: 0 <= " + t + " (+0) <= " + this.buffer.byteLength);
      }
    }
    t += 4;
    var i = this.buffer.byteLength;
    t > i && this.resize((i *= 2) > t ? i : t);
    t -= 4;
    if (this.littleEndian) {
      this.view[t + 3] = e >>> 24 & 255;
      this.view[t + 2] = e >>> 16 & 255;
      this.view[t + 1] = e >>> 8 & 255;
      this.view[t] = 255 & e;
    } else {
      this.view[t] = e >>> 24 & 255;
      this.view[t + 1] = e >>> 16 & 255;
      this.view[t + 2] = e >>> 8 & 255;
      this.view[t + 3] = 255 & e;
    }
    n && (this.offset += 4);
    return this;
  };
  n.writeUInt32 = n.writeUint32;
  n.readUint32 = function (e) {
    var t = undefined === e;
    t && (e = this.offset);
    if (!this.noAssert) {
      if ("number" != typeof e || e % 1 != 0) {
        throw TypeError("Illegal offset: " + e + " (not an integer)");
      }
      if ((e >>>= 0) < 0 || e + 4 > this.buffer.byteLength) {
        throw RangeError("Illegal offset: 0 <= " + e + " (+4) <= " + this.buffer.byteLength);
      }
    }
    var n = 0;
    if (this.littleEndian) {
      n = this.view[e + 2] << 16;
      n |= this.view[e + 1] << 8;
      n |= this.view[e];
      n += this.view[e + 3] << 24 >>> 0;
    } else {
      n = this.view[e + 1] << 16;
      n |= this.view[e + 2] << 8;
      n |= this.view[e + 3];
      n += this.view[e] << 24 >>> 0;
    }
    t && (this.offset += 4);
    return n;
  };
  n.readUInt32 = n.readUint32;
  if (e) {
    n.writeInt64 = function (t, n) {
      var i = undefined === n;
      i && (n = this.offset);
      if (!this.noAssert) {
        if ("number" == typeof t) {
          t = e.fromNumber(t);
        } else if ("string" == typeof t) {
          t = e.fromString(t);
        } else if (!(t && t instanceof e)) {
          throw TypeError("Illegal value: " + t + " (not an integer or Long)");
        }
        if ("number" != typeof n || n % 1 != 0) {
          throw TypeError("Illegal offset: " + n + " (not an integer)");
        }
        if ((n >>>= 0) < 0 || n + 0 > this.buffer.byteLength) {
          throw RangeError("Illegal offset: 0 <= " + n + " (+0) <= " + this.buffer.byteLength);
        }
      }
      if ("number" == typeof t) {
        t = e.fromNumber(t);
      } else {
        "string" == typeof t && (t = e.fromString(t));
      }
      n += 8;
      var o = this.buffer.byteLength;
      n > o && this.resize((o *= 2) > n ? o : n);
      n -= 8;
      var r = t.low;
      var a = t.high;
      if (this.littleEndian) {
        this.view[n + 3] = r >>> 24 & 255;
        this.view[n + 2] = r >>> 16 & 255;
        this.view[n + 1] = r >>> 8 & 255;
        this.view[n] = 255 & r;
        n += 4;
        this.view[n + 3] = a >>> 24 & 255;
        this.view[n + 2] = a >>> 16 & 255;
        this.view[n + 1] = a >>> 8 & 255;
        this.view[n] = 255 & a;
      } else {
        this.view[n] = a >>> 24 & 255;
        this.view[n + 1] = a >>> 16 & 255;
        this.view[n + 2] = a >>> 8 & 255;
        this.view[n + 3] = 255 & a;
        n += 4;
        this.view[n] = r >>> 24 & 255;
        this.view[n + 1] = r >>> 16 & 255;
        this.view[n + 2] = r >>> 8 & 255;
        this.view[n + 3] = 255 & r;
      }
      i && (this.offset += 8);
      return this;
    };
    n.writeLong = n.writeInt64;
    n.readInt64 = function (t) {
      var n = undefined === t;
      n && (t = this.offset);
      if (!this.noAssert) {
        if ("number" != typeof t || t % 1 != 0) {
          throw TypeError("Illegal offset: " + t + " (not an integer)");
        }
        if ((t >>>= 0) < 0 || t + 8 > this.buffer.byteLength) {
          throw RangeError("Illegal offset: 0 <= " + t + " (+8) <= " + this.buffer.byteLength);
        }
      }
      var i = 0;
      var o = 0;
      if (this.littleEndian) {
        i = this.view[t + 2] << 16;
        i |= this.view[t + 1] << 8;
        i |= this.view[t];
        i += this.view[t + 3] << 24 >>> 0;
        t += 4;
        o = this.view[t + 2] << 16;
        o |= this.view[t + 1] << 8;
        o |= this.view[t];
        o += this.view[t + 3] << 24 >>> 0;
      } else {
        o = this.view[t + 1] << 16;
        o |= this.view[t + 2] << 8;
        o |= this.view[t + 3];
        o += this.view[t] << 24 >>> 0;
        t += 4;
        i = this.view[t + 1] << 16;
        i |= this.view[t + 2] << 8;
        i |= this.view[t + 3];
        i += this.view[t] << 24 >>> 0;
      }
      var r = new e(i, o, false);
      n && (this.offset += 8);
      return r;
    };
    n.readLong = n.readInt64;
    n.writeUint64 = function (t, n) {
      var i = undefined === n;
      i && (n = this.offset);
      if (!this.noAssert) {
        if ("number" == typeof t) {
          t = e.fromNumber(t);
        } else if ("string" == typeof t) {
          t = e.fromString(t);
        } else if (!(t && t instanceof e)) {
          throw TypeError("Illegal value: " + t + " (not an integer or Long)");
        }
        if ("number" != typeof n || n % 1 != 0) {
          throw TypeError("Illegal offset: " + n + " (not an integer)");
        }
        if ((n >>>= 0) < 0 || n + 0 > this.buffer.byteLength) {
          throw RangeError("Illegal offset: 0 <= " + n + " (+0) <= " + this.buffer.byteLength);
        }
      }
      if ("number" == typeof t) {
        t = e.fromNumber(t);
      } else {
        "string" == typeof t && (t = e.fromString(t));
      }
      n += 8;
      var o = this.buffer.byteLength;
      n > o && this.resize((o *= 2) > n ? o : n);
      n -= 8;
      var r = t.low;
      var a = t.high;
      if (this.littleEndian) {
        this.view[n + 3] = r >>> 24 & 255;
        this.view[n + 2] = r >>> 16 & 255;
        this.view[n + 1] = r >>> 8 & 255;
        this.view[n] = 255 & r;
        n += 4;
        this.view[n + 3] = a >>> 24 & 255;
        this.view[n + 2] = a >>> 16 & 255;
        this.view[n + 1] = a >>> 8 & 255;
        this.view[n] = 255 & a;
      } else {
        this.view[n] = a >>> 24 & 255;
        this.view[n + 1] = a >>> 16 & 255;
        this.view[n + 2] = a >>> 8 & 255;
        this.view[n + 3] = 255 & a;
        n += 4;
        this.view[n] = r >>> 24 & 255;
        this.view[n + 1] = r >>> 16 & 255;
        this.view[n + 2] = r >>> 8 & 255;
        this.view[n + 3] = 255 & r;
      }
      i && (this.offset += 8);
      return this;
    };
    n.writeUInt64 = n.writeUint64;
    n.readUint64 = function (t) {
      var n = undefined === t;
      n && (t = this.offset);
      if (!this.noAssert) {
        if ("number" != typeof t || t % 1 != 0) {
          throw TypeError("Illegal offset: " + t + " (not an integer)");
        }
        if ((t >>>= 0) < 0 || t + 8 > this.buffer.byteLength) {
          throw RangeError("Illegal offset: 0 <= " + t + " (+8) <= " + this.buffer.byteLength);
        }
      }
      var i = 0;
      var o = 0;
      if (this.littleEndian) {
        i = this.view[t + 2] << 16;
        i |= this.view[t + 1] << 8;
        i |= this.view[t];
        i += this.view[t + 3] << 24 >>> 0;
        t += 4;
        o = this.view[t + 2] << 16;
        o |= this.view[t + 1] << 8;
        o |= this.view[t];
        o += this.view[t + 3] << 24 >>> 0;
      } else {
        o = this.view[t + 1] << 16;
        o |= this.view[t + 2] << 8;
        o |= this.view[t + 3];
        o += this.view[t] << 24 >>> 0;
        t += 4;
        i = this.view[t + 1] << 16;
        i |= this.view[t + 2] << 8;
        i |= this.view[t + 3];
        i += this.view[t] << 24 >>> 0;
      }
      var r = new e(i, o, true);
      n && (this.offset += 8);
      return r;
    };
    n.readUInt64 = n.readUint64;
  }
  n.writeFloat32 = function (e, t) {
    var n = undefined === t;
    n && (t = this.offset);
    if (!this.noAssert) {
      if ("number" != typeof e) {
        throw TypeError("Illegal value: " + e + " (not a number)");
      }
      if ("number" != typeof t || t % 1 != 0) {
        throw TypeError("Illegal offset: " + t + " (not an integer)");
      }
      if ((t >>>= 0) < 0 || t + 0 > this.buffer.byteLength) {
        throw RangeError("Illegal offset: 0 <= " + t + " (+0) <= " + this.buffer.byteLength);
      }
    }
    t += 4;
    var i = this.buffer.byteLength;
    t > i && this.resize((i *= 2) > t ? i : t);
    t -= 4;
    c(this.view, e, t, this.littleEndian, 23, 4);
    n && (this.offset += 4);
    return this;
  };
  n.writeFloat = n.writeFloat32;
  n.readFloat32 = function (e) {
    var t = undefined === e;
    t && (e = this.offset);
    if (!this.noAssert) {
      if ("number" != typeof e || e % 1 != 0) {
        throw TypeError("Illegal offset: " + e + " (not an integer)");
      }
      if ((e >>>= 0) < 0 || e + 4 > this.buffer.byteLength) {
        throw RangeError("Illegal offset: 0 <= " + e + " (+4) <= " + this.buffer.byteLength);
      }
    }
    var n = s(this.view, e, this.littleEndian, 23, 4);
    t && (this.offset += 4);
    return n;
  };
  n.readFloat = n.readFloat32;
  n.writeFloat64 = function (e, t) {
    var n = undefined === t;
    n && (t = this.offset);
    if (!this.noAssert) {
      if ("number" != typeof e) {
        throw TypeError("Illegal value: " + e + " (not a number)");
      }
      if ("number" != typeof t || t % 1 != 0) {
        throw TypeError("Illegal offset: " + t + " (not an integer)");
      }
      if ((t >>>= 0) < 0 || t + 0 > this.buffer.byteLength) {
        throw RangeError("Illegal offset: 0 <= " + t + " (+0) <= " + this.buffer.byteLength);
      }
    }
    t += 8;
    var i = this.buffer.byteLength;
    t > i && this.resize((i *= 2) > t ? i : t);
    t -= 8;
    c(this.view, e, t, this.littleEndian, 52, 8);
    n && (this.offset += 8);
    return this;
  };
  n.writeDouble = n.writeFloat64;
  n.readFloat64 = function (e) {
    var t = undefined === e;
    t && (e = this.offset);
    if (!this.noAssert) {
      if ("number" != typeof e || e % 1 != 0) {
        throw TypeError("Illegal offset: " + e + " (not an integer)");
      }
      if ((e >>>= 0) < 0 || e + 8 > this.buffer.byteLength) {
        throw RangeError("Illegal offset: 0 <= " + e + " (+8) <= " + this.buffer.byteLength);
      }
    }
    var n = s(this.view, e, this.littleEndian, 52, 8);
    t && (this.offset += 8);
    return n;
  };
  n.readDouble = n.readFloat64;
  t.MAX_VARINT32_BYTES = 5;
  t.calculateVarint32 = function (e) {
    if ((e >>>= 0) < 128) {
      return 1;
    } else if (e < 16384) {
      return 2;
    } else if (e < 2097152) {
      return 3;
    } else if (e < 268435456) {
      return 4;
    } else {
      return 5;
    }
  };
  t.zigZagEncode32 = function (e) {
    return ((e |= 0) << 1 ^ e >> 31) >>> 0;
  };
  t.zigZagDecode32 = function (e) {
    return e >>> 1 ^ -(1 & e) | 0;
  };
  n.writeVarint32 = function (e, n) {
    var i = undefined === n;
    i && (n = this.offset);
    if (!this.noAssert) {
      if ("number" != typeof e || e % 1 != 0) {
        throw TypeError("Illegal value: " + e + " (not an integer)");
      }
      e |= 0;
      if ("number" != typeof n || n % 1 != 0) {
        throw TypeError("Illegal offset: " + n + " (not an integer)");
      }
      if ((n >>>= 0) < 0 || n + 0 > this.buffer.byteLength) {
        throw RangeError("Illegal offset: 0 <= " + n + " (+0) <= " + this.buffer.byteLength);
      }
    }
    var o;
    var r = t.calculateVarint32(e);
    n += r;
    var a = this.buffer.byteLength;
    n > a && this.resize((a *= 2) > n ? a : n);
    n -= r;
    for (e >>>= 0; e >= 128;) {
      o = 127 & e | 128;
      this.view[n++] = o;
      e >>>= 7;
    }
    this.view[n++] = e;
    if (i) {
      this.offset = n;
      return this;
    } else {
      return r;
    }
  };
  n.writeVarint32ZigZag = function (e, n) {
    return this.writeVarint32(t.zigZagEncode32(e), n);
  };
  n.readVarint32 = function (e) {
    var t = undefined === e;
    t && (e = this.offset);
    if (!this.noAssert) {
      if ("number" != typeof e || e % 1 != 0) {
        throw TypeError("Illegal offset: " + e + " (not an integer)");
      }
      if ((e >>>= 0) < 0 || e + 1 > this.buffer.byteLength) {
        throw RangeError("Illegal offset: 0 <= " + e + " (+1) <= " + this.buffer.byteLength);
      }
    }
    var n;
    var i = 0;
    var o = 0;
    do {
      if (!this.noAssert && e > this.limit) {
        var r = Error("Truncated");
        throw r.truncated = true, r;
      }
      n = this.view[e++];
      i < 5 && (o |= (127 & n) << 7 * i);
      ++i;
    } while (0 != (128 & n));
    o |= 0;
    if (t) {
      this.offset = e;
      return o;
    } else {
      return {
        value: o,
        length: i
      };
    }
  };
  n.readVarint32ZigZag = function (e) {
    var n = this.readVarint32(e);
    if ("object" == typeof n) {
      n.value = t.zigZagDecode32(n.value);
    } else {
      n = t.zigZagDecode32(n);
    }
    return n;
  };
  if (e) {
    t.MAX_VARINT64_BYTES = 10;
    t.calculateVarint64 = function (t) {
      if ("number" == typeof t) {
        t = e.fromNumber(t);
      } else {
        "string" == typeof t && (t = e.fromString(t));
      }
      var n = t.toInt() >>> 0;
      var i = t.shiftRightUnsigned(28).toInt() >>> 0;
      var o = t.shiftRightUnsigned(56).toInt() >>> 0;
      if (0 == o) {
        if (0 == i) {
          if (n < 16384) {
            if (n < 128) {
              return 1;
            } else {
              return 2;
            }
          } else if (n < 2097152) {
            return 3;
          } else {
            return 4;
          }
        } else if (i < 16384) {
          if (i < 128) {
            return 5;
          } else {
            return 6;
          }
        } else if (i < 2097152) {
          return 7;
        } else {
          return 8;
        }
      } else if (o < 128) {
        return 9;
      } else {
        return 10;
      }
    };
    t.zigZagEncode64 = function (t) {
      if ("number" == typeof t) {
        t = e.fromNumber(t, false);
      } else if ("string" == typeof t) {
        t = e.fromString(t, false);
      } else {
        false !== t.unsigned && (t = t.toSigned());
      }
      return t.shiftLeft(1).xor(t.shiftRight(63)).toUnsigned();
    };
    t.zigZagDecode64 = function (t) {
      if ("number" == typeof t) {
        t = e.fromNumber(t, false);
      } else if ("string" == typeof t) {
        t = e.fromString(t, false);
      } else {
        false !== t.unsigned && (t = t.toSigned());
      }
      return t.shiftRightUnsigned(1).xor(t.and(e.ONE).toSigned().negate()).toSigned();
    };
    n.writeVarint64 = function (n, i) {
      var o = undefined === i;
      o && (i = this.offset);
      if (!this.noAssert) {
        if ("number" == typeof n) {
          n = e.fromNumber(n);
        } else if ("string" == typeof n) {
          n = e.fromString(n);
        } else if (!(n && n instanceof e)) {
          throw TypeError("Illegal value: " + n + " (not an integer or Long)");
        }
        if ("number" != typeof i || i % 1 != 0) {
          throw TypeError("Illegal offset: " + i + " (not an integer)");
        }
        if ((i >>>= 0) < 0 || i + 0 > this.buffer.byteLength) {
          throw RangeError("Illegal offset: 0 <= " + i + " (+0) <= " + this.buffer.byteLength);
        }
      }
      if ("number" == typeof n) {
        n = e.fromNumber(n, false);
      } else if ("string" == typeof n) {
        n = e.fromString(n, false);
      } else {
        false !== n.unsigned && (n = n.toSigned());
      }
      var r = t.calculateVarint64(n);
      var a = n.toInt() >>> 0;
      var s = n.shiftRightUnsigned(28).toInt() >>> 0;
      var c = n.shiftRightUnsigned(56).toInt() >>> 0;
      i += r;
      var l = this.buffer.byteLength;
      i > l && this.resize((l *= 2) > i ? l : i);
      i -= r;
      switch (r) {
        case 10:
          this.view[i + 9] = c >>> 7 & 1;
        case 9:
          this.view[i + 8] = 9 !== r ? 128 | c : 127 & c;
        case 8:
          this.view[i + 7] = 8 !== r ? s >>> 21 | 128 : s >>> 21 & 127;
        case 7:
          this.view[i + 6] = 7 !== r ? s >>> 14 | 128 : s >>> 14 & 127;
        case 6:
          this.view[i + 5] = 6 !== r ? s >>> 7 | 128 : s >>> 7 & 127;
        case 5:
          this.view[i + 4] = 5 !== r ? 128 | s : 127 & s;
        case 4:
          this.view[i + 3] = 4 !== r ? a >>> 21 | 128 : a >>> 21 & 127;
        case 3:
          this.view[i + 2] = 3 !== r ? a >>> 14 | 128 : a >>> 14 & 127;
        case 2:
          this.view[i + 1] = 2 !== r ? a >>> 7 | 128 : a >>> 7 & 127;
        case 1:
          this.view[i] = 1 !== r ? 128 | a : 127 & a;
      }
      if (o) {
        this.offset += r;
        return this;
      } else {
        return r;
      }
    };
    n.writeVarint64ZigZag = function (e, n) {
      return this.writeVarint64(t.zigZagEncode64(e), n);
    };
    n.readVarint64 = function (t) {
      var n = undefined === t;
      n && (t = this.offset);
      if (!this.noAssert) {
        if ("number" != typeof t || t % 1 != 0) {
          throw TypeError("Illegal offset: " + t + " (not an integer)");
        }
        if ((t >>>= 0) < 0 || t + 1 > this.buffer.byteLength) {
          throw RangeError("Illegal offset: 0 <= " + t + " (+1) <= " + this.buffer.byteLength);
        }
      }
      var i = t;
      var o = 0;
      var r = 0;
      var a = 0;
      var s = 0;
      o = 127 & (s = this.view[t++]);
      if (128 & s && (o |= (127 & (s = this.view[t++])) << 7, (128 & s || this.noAssert && undefined === s) && (o |= (127 & (s = this.view[t++])) << 14, (128 & s || this.noAssert && undefined === s) && (o |= (127 & (s = this.view[t++])) << 21, (128 & s || this.noAssert && undefined === s) && (r = 127 & (s = this.view[t++]), (128 & s || this.noAssert && undefined === s) && (r |= (127 & (s = this.view[t++])) << 7, (128 & s || this.noAssert && undefined === s) && (r |= (127 & (s = this.view[t++])) << 14, (128 & s || this.noAssert && undefined === s) && (r |= (127 & (s = this.view[t++])) << 21, (128 & s || this.noAssert && undefined === s) && (a = 127 & (s = this.view[t++]), (128 & s || this.noAssert && undefined === s) && (a |= (127 & (s = this.view[t++])) << 7, 128 & s || this.noAssert && undefined === s)))))))))) {
        throw Error("Buffer overrun");
      }
      var c = e.fromBits(o | r << 28, r >>> 4 | a << 24, false);
      if (n) {
        this.offset = t;
        return c;
      } else {
        return {
          value: c,
          length: t - i
        };
      }
    };
    n.readVarint64ZigZag = function (n) {
      var i = this.readVarint64(n);
      if (i && i.value instanceof e) {
        i.value = t.zigZagDecode64(i.value);
      } else {
        i = t.zigZagDecode64(i);
      }
      return i;
    };
  }
  n.writeCString = function (e, t) {
    var n = undefined === t;
    n && (t = this.offset);
    var i;
    var o = e.length;
    if (!this.noAssert) {
      if ("string" != typeof e) {
        throw TypeError("Illegal str: Not a string");
      }
      for (i = 0; i < o; ++i) {
        if (0 === e.charCodeAt(i)) {
          throw RangeError("Illegal str: Contains NULL-characters");
        }
      }
      if ("number" != typeof t || t % 1 != 0) {
        throw TypeError("Illegal offset: " + t + " (not an integer)");
      }
      if ((t >>>= 0) < 0 || t + 0 > this.buffer.byteLength) {
        throw RangeError("Illegal offset: 0 <= " + t + " (+0) <= " + this.buffer.byteLength);
      }
    }
    o = h.calculateUTF16asUTF8(r(e))[1];
    t += o + 1;
    var a = this.buffer.byteLength;
    t > a && this.resize((a *= 2) > t ? a : t);
    t -= o + 1;
    h.encodeUTF16toUTF8(r(e), function (e) {
      this.view[t++] = e;
    }.bind(this));
    this.view[t++] = 0;
    if (n) {
      this.offset = t;
      return this;
    } else {
      return o;
    }
  };
  n.readCString = function (e) {
    var t = undefined === e;
    t && (e = this.offset);
    if (!this.noAssert) {
      if ("number" != typeof e || e % 1 != 0) {
        throw TypeError("Illegal offset: " + e + " (not an integer)");
      }
      if ((e >>>= 0) < 0 || e + 1 > this.buffer.byteLength) {
        throw RangeError("Illegal offset: 0 <= " + e + " (+1) <= " + this.buffer.byteLength);
      }
    }
    var n;
    var i = e;
    var o = -1;
    h.decodeUTF8toUTF16(function () {
      if (0 === o) {
        return null;
      }
      if (e >= this.limit) {
        throw RangeError("Illegal range: Truncated data, " + e + " < " + this.limit);
      }
      if (0 === (o = this.view[e++])) {
        return null;
      } else {
        return o;
      }
    }.bind(this), n = a(), true);
    if (t) {
      this.offset = e;
      return n();
    } else {
      return {
        string: n(),
        length: e - i
      };
    }
  };
  n.writeIString = function (e, t) {
    var n = undefined === t;
    n && (t = this.offset);
    if (!this.noAssert) {
      if ("string" != typeof e) {
        throw TypeError("Illegal str: Not a string");
      }
      if ("number" != typeof t || t % 1 != 0) {
        throw TypeError("Illegal offset: " + t + " (not an integer)");
      }
      if ((t >>>= 0) < 0 || t + 0 > this.buffer.byteLength) {
        throw RangeError("Illegal offset: 0 <= " + t + " (+0) <= " + this.buffer.byteLength);
      }
    }
    var i;
    var o = t;
    i = h.calculateUTF16asUTF8(r(e), this.noAssert)[1];
    t += 4 + i;
    var a = this.buffer.byteLength;
    t > a && this.resize((a *= 2) > t ? a : t);
    t -= 4 + i;
    if (this.littleEndian) {
      this.view[t + 3] = i >>> 24 & 255;
      this.view[t + 2] = i >>> 16 & 255;
      this.view[t + 1] = i >>> 8 & 255;
      this.view[t] = 255 & i;
    } else {
      this.view[t] = i >>> 24 & 255;
      this.view[t + 1] = i >>> 16 & 255;
      this.view[t + 2] = i >>> 8 & 255;
      this.view[t + 3] = 255 & i;
    }
    t += 4;
    h.encodeUTF16toUTF8(r(e), function (e) {
      this.view[t++] = e;
    }.bind(this));
    if (t !== o + 4 + i) {
      throw RangeError("Illegal range: Truncated data, " + t + " == " + (t + 4 + i));
    }
    if (n) {
      this.offset = t;
      return this;
    } else {
      return t - o;
    }
  };
  n.readIString = function (e) {
    var n = undefined === e;
    n && (e = this.offset);
    if (!this.noAssert) {
      if ("number" != typeof e || e % 1 != 0) {
        throw TypeError("Illegal offset: " + e + " (not an integer)");
      }
      if ((e >>>= 0) < 0 || e + 4 > this.buffer.byteLength) {
        throw RangeError("Illegal offset: 0 <= " + e + " (+4) <= " + this.buffer.byteLength);
      }
    }
    var i = e;
    var o = this.readUint32(e);
    var r = this.readUTF8String(o, t.METRICS_BYTES, e += 4);
    e += r.length;
    if (n) {
      this.offset = e;
      return r.string;
    } else {
      return {
        string: r.string,
        length: e - i
      };
    }
  };
  t.METRICS_CHARS = "c";
  t.METRICS_BYTES = "b";
  n.writeUTF8String = function (e, t) {
    var n;
    var i = undefined === t;
    i && (t = this.offset);
    if (!this.noAssert) {
      if ("number" != typeof t || t % 1 != 0) {
        throw TypeError("Illegal offset: " + t + " (not an integer)");
      }
      if ((t >>>= 0) < 0 || t + 0 > this.buffer.byteLength) {
        throw RangeError("Illegal offset: 0 <= " + t + " (+0) <= " + this.buffer.byteLength);
      }
    }
    var o = t;
    n = h.calculateUTF16asUTF8(r(e))[1];
    t += n;
    var a = this.buffer.byteLength;
    t > a && this.resize((a *= 2) > t ? a : t);
    t -= n;
    h.encodeUTF16toUTF8(r(e), function (e) {
      this.view[t++] = e;
    }.bind(this));
    if (i) {
      this.offset = t;
      return this;
    } else {
      return t - o;
    }
  };
  n.writeString = n.writeUTF8String;
  t.calculateUTF8Chars = function (e) {
    return h.calculateUTF16asUTF8(r(e))[0];
  };
  t.calculateString = t.calculateUTF8Bytes = function (e) {
    return h.calculateUTF16asUTF8(r(e))[1];
  };
  n.readUTF8String = function (e, n, i) {
    if ("number" == typeof n) {
      i = n;
      n = undefined;
    }
    var o = undefined === i;
    o && (i = this.offset);
    undefined === n && (n = t.METRICS_CHARS);
    if (!this.noAssert) {
      if ("number" != typeof e || e % 1 != 0) {
        throw TypeError("Illegal length: " + e + " (not an integer)");
      }
      e |= 0;
      if ("number" != typeof i || i % 1 != 0) {
        throw TypeError("Illegal offset: " + i + " (not an integer)");
      }
      if ((i >>>= 0) < 0 || i + 0 > this.buffer.byteLength) {
        throw RangeError("Illegal offset: 0 <= " + i + " (+0) <= " + this.buffer.byteLength);
      }
    }
    var r;
    var s = 0;
    var c = i;
    if (n === t.METRICS_CHARS) {
      r = a();
      h.decodeUTF8(function () {
        if (s < e && i < this.limit) {
          return this.view[i++];
        } else {
          return null;
        }
      }.bind(this), function (e) {
        ++s;
        h.UTF8toUTF16(e, r);
      });
      if (s !== e) {
        throw RangeError("Illegal range: Truncated data, " + s + " == " + e);
      }
      if (o) {
        this.offset = i;
        return r();
      } else {
        return {
          string: r(),
          length: i - c
        };
      }
    }
    if (n === t.METRICS_BYTES) {
      if (!this.noAssert) {
        if ("number" != typeof i || i % 1 != 0) {
          throw TypeError("Illegal offset: " + i + " (not an integer)");
        }
        if ((i >>>= 0) < 0 || i + e > this.buffer.byteLength) {
          throw RangeError("Illegal offset: 0 <= " + i + " (+" + e + ") <= " + this.buffer.byteLength);
        }
      }
      var l = i + e;
      h.decodeUTF8toUTF16(function () {
        if (i < l) {
          return this.view[i++];
        } else {
          return null;
        }
      }.bind(this), r = a(), this.noAssert);
      if (i !== l) {
        throw RangeError("Illegal range: Truncated data, " + i + " == " + l);
      }
      if (o) {
        this.offset = i;
        return r();
      } else {
        return {
          string: r(),
          length: i - c
        };
      }
    }
    throw TypeError("Unsupported metrics: " + n);
  };
  n.readString = n.readUTF8String;
  n.writeVString = function (e, n) {
    var i = undefined === n;
    i && (n = this.offset);
    if (!this.noAssert) {
      if ("string" != typeof e) {
        throw TypeError("Illegal str: Not a string");
      }
      if ("number" != typeof n || n % 1 != 0) {
        throw TypeError("Illegal offset: " + n + " (not an integer)");
      }
      if ((n >>>= 0) < 0 || n + 0 > this.buffer.byteLength) {
        throw RangeError("Illegal offset: 0 <= " + n + " (+0) <= " + this.buffer.byteLength);
      }
    }
    var o;
    var a;
    var s = n;
    o = h.calculateUTF16asUTF8(r(e), this.noAssert)[1];
    a = t.calculateVarint32(o);
    n += a + o;
    var c = this.buffer.byteLength;
    n > c && this.resize((c *= 2) > n ? c : n);
    n -= a + o;
    n += this.writeVarint32(o, n);
    h.encodeUTF16toUTF8(r(e), function (e) {
      this.view[n++] = e;
    }.bind(this));
    if (n !== s + o + a) {
      throw RangeError("Illegal range: Truncated data, " + n + " == " + (n + o + a));
    }
    if (i) {
      this.offset = n;
      return this;
    } else {
      return n - s;
    }
  };
  n.readVString = function (e) {
    var n = undefined === e;
    n && (e = this.offset);
    if (!this.noAssert) {
      if ("number" != typeof e || e % 1 != 0) {
        throw TypeError("Illegal offset: " + e + " (not an integer)");
      }
      if ((e >>>= 0) < 0 || e + 1 > this.buffer.byteLength) {
        throw RangeError("Illegal offset: 0 <= " + e + " (+1) <= " + this.buffer.byteLength);
      }
    }
    var i = e;
    var o = this.readVarint32(e);
    var r = this.readUTF8String(o.value, t.METRICS_BYTES, e += o.length);
    e += r.length;
    if (n) {
      this.offset = e;
      return r.string;
    } else {
      return {
        string: r.string,
        length: e - i
      };
    }
  };
  n.append = function (e, n, i) {
    if (!("number" != typeof n && "string" == typeof n)) {
      i = n;
      n = undefined;
    }
    var o = undefined === i;
    o && (i = this.offset);
    if (!this.noAssert) {
      if ("number" != typeof i || i % 1 != 0) {
        throw TypeError("Illegal offset: " + i + " (not an integer)");
      }
      if ((i >>>= 0) < 0 || i + 0 > this.buffer.byteLength) {
        throw RangeError("Illegal offset: 0 <= " + i + " (+0) <= " + this.buffer.byteLength);
      }
    }
    e instanceof t || (e = t.wrap(e, n));
    var r = e.limit - e.offset;
    if (r <= 0) {
      return this;
    }
    i += r;
    var a = this.buffer.byteLength;
    i > a && this.resize((a *= 2) > i ? a : i);
    i -= r;
    this.view.set(e.view.subarray(e.offset, e.limit), i);
    e.offset += r;
    o && (this.offset += r);
    return this;
  };
  n.appendTo = function (e, t) {
    e.append(this, t);
    return this;
  };
  n.assert = function (e) {
    this.noAssert = !e;
    return this;
  };
  n.capacity = function () {
    return this.buffer.byteLength;
  };
  n.clear = function () {
    this.offset = 0;
    this.limit = this.buffer.byteLength;
    this.markedOffset = -1;
    return this;
  };
  n.clone = function (e) {
    var n = new t(0, this.littleEndian, this.noAssert);
    if (e) {
      n.buffer = new ArrayBuffer(this.buffer.byteLength);
      n.view = new Uint8Array(n.buffer);
    } else {
      n.buffer = this.buffer;
      n.view = this.view;
    }
    n.offset = this.offset;
    n.markedOffset = this.markedOffset;
    n.limit = this.limit;
    return n;
  };
  n.compact = function (e, t) {
    undefined === e && (e = this.offset);
    undefined === t && (t = this.limit);
    if (!this.noAssert) {
      if ("number" != typeof e || e % 1 != 0) {
        throw TypeError("Illegal begin: Not an integer");
      }
      e >>>= 0;
      if ("number" != typeof t || t % 1 != 0) {
        throw TypeError("Illegal end: Not an integer");
      }
      t >>>= 0;
      if (e < 0 || e > t || t > this.buffer.byteLength) {
        throw RangeError("Illegal range: 0 <= " + e + " <= " + t + " <= " + this.buffer.byteLength);
      }
    }
    if (0 === e && t === this.buffer.byteLength) {
      return this;
    }
    var n = t - e;
    if (0 === n) {
      this.buffer = i;
      this.view = null;
      this.markedOffset >= 0 && (this.markedOffset -= e);
      this.offset = 0;
      this.limit = 0;
      return this;
    }
    var o = new ArrayBuffer(n);
    var r = new Uint8Array(o);
    r.set(this.view.subarray(e, t));
    this.buffer = o;
    this.view = r;
    this.markedOffset >= 0 && (this.markedOffset -= e);
    this.offset = 0;
    this.limit = n;
    return this;
  };
  n.copy = function (e, n) {
    undefined === e && (e = this.offset);
    undefined === n && (n = this.limit);
    if (!this.noAssert) {
      if ("number" != typeof e || e % 1 != 0) {
        throw TypeError("Illegal begin: Not an integer");
      }
      e >>>= 0;
      if ("number" != typeof n || n % 1 != 0) {
        throw TypeError("Illegal end: Not an integer");
      }
      n >>>= 0;
      if (e < 0 || e > n || n > this.buffer.byteLength) {
        throw RangeError("Illegal range: 0 <= " + e + " <= " + n + " <= " + this.buffer.byteLength);
      }
    }
    if (e === n) {
      return new t(0, this.littleEndian, this.noAssert);
    }
    var i = n - e;
    var o = new t(i, this.littleEndian, this.noAssert);
    o.offset = 0;
    o.limit = i;
    o.markedOffset >= 0 && (o.markedOffset -= e);
    this.copyTo(o, 0, e, n);
    return o;
  };
  n.copyTo = function (e, n, i, o) {
    var r;
    var a;
    if (!this.noAssert && !t.isByteBuffer(e)) {
      throw TypeError("Illegal target: Not a ByteBuffer");
    }
    n = (a = undefined === n) ? e.offset : 0 | n;
    i = (r = undefined === i) ? this.offset : 0 | i;
    o = undefined === o ? this.limit : 0 | o;
    if (n < 0 || n > e.buffer.byteLength) {
      throw RangeError("Illegal target range: 0 <= " + n + " <= " + e.buffer.byteLength);
    }
    if (i < 0 || o > this.buffer.byteLength) {
      throw RangeError("Illegal source range: 0 <= " + i + " <= " + this.buffer.byteLength);
    }
    var s = o - i;
    if (0 === s) {
      return e;
    } else {
      e.ensureCapacity(n + s);
      e.view.set(this.view.subarray(i, o), n);
      r && (this.offset += s);
      a && (e.offset += s);
      return this;
    }
  };
  n.ensureCapacity = function (e) {
    var t = this.buffer.byteLength;
    if (t < e) {
      return this.resize((t *= 2) > e ? t : e);
    } else {
      return this;
    }
  };
  n.fill = function (e, t, n) {
    var i = undefined === t;
    i && (t = this.offset);
    "string" == typeof e && e.length > 0 && (e = e.charCodeAt(0));
    undefined === t && (t = this.offset);
    undefined === n && (n = this.limit);
    if (!this.noAssert) {
      if ("number" != typeof e || e % 1 != 0) {
        throw TypeError("Illegal value: " + e + " (not an integer)");
      }
      e |= 0;
      if ("number" != typeof t || t % 1 != 0) {
        throw TypeError("Illegal begin: Not an integer");
      }
      t >>>= 0;
      if ("number" != typeof n || n % 1 != 0) {
        throw TypeError("Illegal end: Not an integer");
      }
      n >>>= 0;
      if (t < 0 || t > n || n > this.buffer.byteLength) {
        throw RangeError("Illegal range: 0 <= " + t + " <= " + n + " <= " + this.buffer.byteLength);
      }
    }
    if (t >= n) {
      return this;
    }
    for (; t < n;) {
      this.view[t++] = e;
    }
    i && (this.offset = t);
    return this;
  };
  n.flip = function () {
    this.limit = this.offset;
    this.offset = 0;
    return this;
  };
  n.mark = function (e) {
    e = undefined === e ? this.offset : e;
    if (!this.noAssert) {
      if ("number" != typeof e || e % 1 != 0) {
        throw TypeError("Illegal offset: " + e + " (not an integer)");
      }
      if ((e >>>= 0) < 0 || e + 0 > this.buffer.byteLength) {
        throw RangeError("Illegal offset: 0 <= " + e + " (+0) <= " + this.buffer.byteLength);
      }
    }
    this.markedOffset = e;
    return this;
  };
  n.order = function (e) {
    if (!this.noAssert && "boolean" != typeof e) {
      throw TypeError("Illegal littleEndian: Not a boolean");
    }
    this.littleEndian = !!e;
    return this;
  };
  n.LE = function (e) {
    this.littleEndian = undefined === e || !!e;
    return this;
  };
  n.BE = function (e) {
    this.littleEndian = undefined !== e && !e;
    return this;
  };
  n.prepend = function (e, n, i) {
    if (!("number" != typeof n && "string" == typeof n)) {
      i = n;
      n = undefined;
    }
    var o = undefined === i;
    o && (i = this.offset);
    if (!this.noAssert) {
      if ("number" != typeof i || i % 1 != 0) {
        throw TypeError("Illegal offset: " + i + " (not an integer)");
      }
      if ((i >>>= 0) < 0 || i + 0 > this.buffer.byteLength) {
        throw RangeError("Illegal offset: 0 <= " + i + " (+0) <= " + this.buffer.byteLength);
      }
    }
    e instanceof t || (e = t.wrap(e, n));
    var r = e.limit - e.offset;
    if (r <= 0) {
      return this;
    }
    var a = r - i;
    if (a > 0) {
      var s = new ArrayBuffer(this.buffer.byteLength + a);
      var c = new Uint8Array(s);
      c.set(this.view.subarray(i, this.buffer.byteLength), r);
      this.buffer = s;
      this.view = c;
      this.offset += a;
      this.markedOffset >= 0 && (this.markedOffset += a);
      this.limit += a;
      i += a;
    } else {
      new Uint8Array(this.buffer);
    }
    this.view.set(e.view.subarray(e.offset, e.limit), i - r);
    e.offset = e.limit;
    o && (this.offset -= r);
    return this;
  };
  n.prependTo = function (e, t) {
    e.prepend(this, t);
    return this;
  };
  n.printDebug = function (e) {
    "function" != typeof e && (e = console.log.bind(console));
    e(this.toString() + "\n-------------------------------------------------------------------\n" + this.toDebug(true));
  };
  n.remaining = function () {
    return this.limit - this.offset;
  };
  n.reset = function () {
    if (this.markedOffset >= 0) {
      this.offset = this.markedOffset;
      this.markedOffset = -1;
    } else {
      this.offset = 0;
    }
    return this;
  };
  n.resize = function (e) {
    if (!this.noAssert) {
      if ("number" != typeof e || e % 1 != 0) {
        throw TypeError("Illegal capacity: " + e + " (not an integer)");
      }
      if ((e |= 0) < 0) {
        throw RangeError("Illegal capacity: 0 <= " + e);
      }
    }
    if (this.buffer.byteLength < e) {
      var t = new ArrayBuffer(e);
      var n = new Uint8Array(t);
      n.set(this.view);
      this.buffer = t;
      this.view = n;
    }
    return this;
  };
  n.reverse = function (e, t) {
    undefined === e && (e = this.offset);
    undefined === t && (t = this.limit);
    if (!this.noAssert) {
      if ("number" != typeof e || e % 1 != 0) {
        throw TypeError("Illegal begin: Not an integer");
      }
      e >>>= 0;
      if ("number" != typeof t || t % 1 != 0) {
        throw TypeError("Illegal end: Not an integer");
      }
      t >>>= 0;
      if (e < 0 || e > t || t > this.buffer.byteLength) {
        throw RangeError("Illegal range: 0 <= " + e + " <= " + t + " <= " + this.buffer.byteLength);
      }
    }
    if (e === t) {
      return this;
    } else {
      Array.prototype.reverse.call(this.view.subarray(e, t));
      return this;
    }
  };
  n.skip = function (e) {
    if (!this.noAssert) {
      if ("number" != typeof e || e % 1 != 0) {
        throw TypeError("Illegal length: " + e + " (not an integer)");
      }
      e |= 0;
    }
    var t = this.offset + e;
    if (!this.noAssert && (t < 0 || t > this.buffer.byteLength)) {
      throw RangeError("Illegal length: 0 <= " + this.offset + " + " + e + " <= " + this.buffer.byteLength);
    }
    this.offset = t;
    return this;
  };
  n.slice = function (e, t) {
    undefined === e && (e = this.offset);
    undefined === t && (t = this.limit);
    if (!this.noAssert) {
      if ("number" != typeof e || e % 1 != 0) {
        throw TypeError("Illegal begin: Not an integer");
      }
      e >>>= 0;
      if ("number" != typeof t || t % 1 != 0) {
        throw TypeError("Illegal end: Not an integer");
      }
      t >>>= 0;
      if (e < 0 || e > t || t > this.buffer.byteLength) {
        throw RangeError("Illegal range: 0 <= " + e + " <= " + t + " <= " + this.buffer.byteLength);
      }
    }
    var n = this.clone();
    n.offset = e;
    n.limit = t;
    return n;
  };
  n.toBuffer = function (e) {
    var t = this.offset;
    var n = this.limit;
    if (!this.noAssert) {
      if ("number" != typeof t || t % 1 != 0) {
        throw TypeError("Illegal offset: Not an integer");
      }
      t >>>= 0;
      if ("number" != typeof n || n % 1 != 0) {
        throw TypeError("Illegal limit: Not an integer");
      }
      n >>>= 0;
      if (t < 0 || t > n || n > this.buffer.byteLength) {
        throw RangeError("Illegal range: 0 <= " + t + " <= " + n + " <= " + this.buffer.byteLength);
      }
    }
    if (!e && 0 === t && n === this.buffer.byteLength) {
      return this.buffer;
    }
    if (t === n) {
      return i;
    }
    var o = new ArrayBuffer(n - t);
    new Uint8Array(o).set(new Uint8Array(this.buffer).subarray(t, n), 0);
    return o;
  };
  n.toArrayBuffer = n.toBuffer;
  n.toString = function (e, t, n) {
    if (undefined === e) {
      return "ByteBufferAB(offset=" + this.offset + ",markedOffset=" + this.markedOffset + ",limit=" + this.limit + ",capacity=" + this.capacity() + ")";
    }
    "number" == typeof e && (n = t = e = "utf8");
    switch (e) {
      case "utf8":
        return this.toUTF8(t, n);
      case "base64":
        return this.toBase64(t, n);
      case "hex":
        return this.toHex(t, n);
      case "binary":
        return this.toBinary(t, n);
      case "debug":
        return this.toDebug();
      case "columns":
        return this.toColumns();
      default:
        throw Error("Unsupported encoding: " + e);
    }
  };
  var l = function () {
    var e = {};
    var t = [65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 43, 47];
    var n = [];
    var i = 0;
    for (var o = t.length; i < o; ++i) {
      n[t[i]] = i;
    }
    e.encode = function (e, n) {
      var i;
      for (var o; null !== (i = e());) {
        n(t[i >> 2 & 63]);
        o = (3 & i) << 4;
        if (null !== (i = e())) {
          n(t[63 & ((o |= i >> 4 & 15) | i >> 4 & 15)]);
          o = (15 & i) << 2;
          if (null !== (i = e())) {
            n(t[63 & (o | i >> 6 & 3)]);
            n(t[63 & i]);
          } else {
            n(t[63 & o]);
            n(61);
          }
        } else {
          n(t[63 & o]);
          n(61);
          n(61);
        }
      }
    };
    e.decode = function (e, t) {
      var i;
      var o;
      var r;
      function a(e) {
        throw Error("Illegal character code: " + e);
      }
      for (; null !== (i = e());) {
        undefined === (o = n[i]) && a(i);
        if (null !== (i = e()) && (undefined === (r = n[i]) && a(i), t(o << 2 >>> 0 | (48 & r) >> 4), null !== (i = e()))) {
          if (undefined === (o = n[i])) {
            if (61 === i) {
              break;
            }
            a(i);
          }
          t((15 & r) << 4 >>> 0 | (60 & o) >> 2);
          if (null !== (i = e())) {
            if (undefined === (r = n[i])) {
              if (61 === i) {
                break;
              }
              a(i);
            }
            t((3 & o) << 6 >>> 0 | r);
          }
        }
      }
    };
    e.test = function (e) {
      return /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(e);
    };
    return e;
  }();
  n.toBase64 = function (e, t) {
    undefined === e && (e = this.offset);
    undefined === t && (t = this.limit);
    t |= 0;
    if ((e |= 0) < 0 || t > this.capacity || e > t) {
      throw RangeError("begin, end");
    }
    var n;
    l.encode(function () {
      if (e < t) {
        return this.view[e++];
      } else {
        return null;
      }
    }.bind(this), n = a());
    return n();
  };
  t.fromBase64 = function (e, n) {
    if ("string" != typeof e) {
      throw TypeError("str");
    }
    var i = new t(e.length / 4 * 3, n);
    var o = 0;
    l.decode(r(e), function (e) {
      i.view[o++] = e;
    });
    i.limit = o;
    return i;
  };
  t.btoa = function (e) {
    return t.fromBinary(e).toBase64();
  };
  t.atob = function (e) {
    return t.fromBase64(e).toBinary();
  };
  n.toBinary = function (e, t) {
    undefined === e && (e = this.offset);
    undefined === t && (t = this.limit);
    t |= 0;
    if ((e |= 0) < 0 || t > this.capacity() || e > t) {
      throw RangeError("begin, end");
    }
    if (e === t) {
      return "";
    }
    var n = [];
    for (var i = []; e < t;) {
      n.push(this.view[e++]);
      if (n.length >= 1024) {
        i.push(String.fromCharCode.apply(String, n));
        n = [];
      }
    }
    return i.join("") + String.fromCharCode.apply(String, n);
  };
  t.fromBinary = function (e, n) {
    if ("string" != typeof e) {
      throw TypeError("str");
    }
    var i;
    var o = 0;
    var r = e.length;
    for (var a = new t(r, n); o < r;) {
      if ((i = e.charCodeAt(o)) > 255) {
        throw RangeError("illegal char code: " + i);
      }
      a.view[o++] = i;
    }
    a.limit = r;
    return a;
  };
  n.toDebug = function (e) {
    var t;
    var n = -1;
    var i = this.buffer.byteLength;
    var o = "";
    var r = "";
    for (var a = ""; n < i;) {
      if (-1 !== n) {
        o += (t = this.view[n]) < 16 ? "0" + t.toString(16).toUpperCase() : t.toString(16).toUpperCase();
        e && (r += t > 32 && t < 127 ? String.fromCharCode(t) : ".");
      }
      ++n;
      if (e && n > 0 && n % 16 == 0 && n !== i) {
        for (; o.length < 51;) {
          o += " ";
        }
        a += o + r + "\n";
        o = r = "";
      }
      if (n === this.offset && n === this.limit) {
        o += n === this.markedOffset ? "!" : "|";
      } else if (n === this.offset) {
        o += n === this.markedOffset ? "[" : "<";
      } else if (n === this.limit) {
        o += n === this.markedOffset ? "]" : ">";
      } else {
        o += n === this.markedOffset ? "'" : e || 0 !== n && n !== i ? " " : "";
      }
    }
    if (e && " " !== o) {
      for (; o.length < 51;) {
        o += " ";
      }
      a += o + r + "\n";
    }
    if (e) {
      return a;
    } else {
      return o;
    }
  };
  t.fromDebug = function (e, n, i) {
    var o;
    var r;
    var a = e.length;
    var s = new t((a + 1) / 3 | 0, n, i);
    var c = 0;
    var l = 0;
    var h = false;
    var u = false;
    var f = false;
    var p = false;
    for (var d = false; c < a;) {
      switch (o = e.charAt(c++)) {
        case "!":
          if (!i) {
            if (u || f || p) {
              d = true;
              break;
            }
            u = f = p = true;
          }
          s.offset = s.markedOffset = s.limit = l;
          h = false;
          break;
        case "|":
          if (!i) {
            if (u || p) {
              d = true;
              break;
            }
            u = p = true;
          }
          s.offset = s.limit = l;
          h = false;
          break;
        case "[":
          if (!i) {
            if (u || f) {
              d = true;
              break;
            }
            u = f = true;
          }
          s.offset = s.markedOffset = l;
          h = false;
          break;
        case "<":
          if (!i) {
            if (u) {
              d = true;
              break;
            }
            u = true;
          }
          s.offset = l;
          h = false;
          break;
        case "]":
          if (!i) {
            if (p || f) {
              d = true;
              break;
            }
            p = f = true;
          }
          s.limit = s.markedOffset = l;
          h = false;
          break;
        case ">":
          if (!i) {
            if (p) {
              d = true;
              break;
            }
            p = true;
          }
          s.limit = l;
          h = false;
          break;
        case "'":
          if (!i) {
            if (f) {
              d = true;
              break;
            }
            f = true;
          }
          s.markedOffset = l;
          h = false;
          break;
        case " ":
          h = false;
          break;
        default:
          if (!i && h) {
            d = true;
            break;
          }
          r = parseInt(o + e.charAt(c++), 16);
          if (!i && (isNaN(r) || r < 0 || r > 255)) {
            throw TypeError("Illegal str: Not a debug encoded string");
          }
          s.view[l++] = r;
          h = true;
      }
      if (d) {
        throw TypeError("Illegal str: Invalid symbol at " + c);
      }
    }
    if (!i) {
      if (!u || !p) {
        throw TypeError("Illegal str: Missing offset or limit");
      }
      if (l < s.buffer.byteLength) {
        throw TypeError("Illegal str: Not a debug encoded string (is it hex?) " + l + " < " + a);
      }
    }
    return s;
  };
  n.toHex = function (e, t) {
    e = undefined === e ? this.offset : e;
    t = undefined === t ? this.limit : t;
    if (!this.noAssert) {
      if ("number" != typeof e || e % 1 != 0) {
        throw TypeError("Illegal begin: Not an integer");
      }
      e >>>= 0;
      if ("number" != typeof t || t % 1 != 0) {
        throw TypeError("Illegal end: Not an integer");
      }
      t >>>= 0;
      if (e < 0 || e > t || t > this.buffer.byteLength) {
        throw RangeError("Illegal range: 0 <= " + e + " <= " + t + " <= " + this.buffer.byteLength);
      }
    }
    var n;
    for (var i = new Array(t - e); e < t;) {
      if ((n = this.view[e++]) < 16) {
        i.push("0", n.toString(16));
      } else {
        i.push(n.toString(16));
      }
    }
    return i.join("");
  };
  t.fromHex = function (e, n, i) {
    if (!i) {
      if ("string" != typeof e) {
        throw TypeError("Illegal str: Not a string");
      }
      if (e.length % 2 != 0) {
        throw TypeError("Illegal str: Length not a multiple of 2");
      }
    }
    var o;
    var r = e.length;
    var a = new t(r / 2 | 0, n);
    var s = 0;
    for (var c = 0; s < r; s += 2) {
      o = parseInt(e.substring(s, s + 2), 16);
      if (!i && (!isFinite(o) || o < 0 || o > 255)) {
        throw TypeError("Illegal str: Contains non-hex characters");
      }
      a.view[c++] = o;
    }
    a.limit = c;
    return a;
  };
  var h = function () {
    var e = {
      MAX_CODEPOINT: 1114111,
      encodeUTF8: function (e, t) {
        var n = null;
        for ("number" == typeof e && (n = e, e = function () {
          return null;
        }); null !== n || null !== (n = e());) {
          if (n < 128) {
            t(127 & n);
          } else if (n < 2048) {
            t(n >> 6 & 31 | 192);
            t(63 & n | 128);
          } else if (n < 65536) {
            t(n >> 12 & 15 | 224);
            t(n >> 6 & 63 | 128);
            t(63 & n | 128);
          } else {
            t(n >> 18 & 7 | 240);
            t(n >> 12 & 63 | 128);
            t(n >> 6 & 63 | 128);
            t(63 & n | 128);
          }
          n = null;
        }
      },
      decodeUTF8: function (e, t) {
        var n;
        var i;
        var o;
        var r;
        for (var a = function (e) {
          e = e.slice(0, e.indexOf(null));
          var t = Error(e.toString());
          throw t.name = "TruncatedError", t.bytes = e, t;
        }; null !== (n = e());) {
          if (0 == (128 & n)) {
            t(n);
          } else if (192 == (224 & n)) {
            null === (i = e()) && a([n, i]);
            t((31 & n) << 6 | 63 & i);
          } else if (224 == (240 & n)) {
            (null === (i = e()) || null === (o = e())) && a([n, i, o]);
            t((15 & n) << 12 | (63 & i) << 6 | 63 & o);
          } else {
            if (240 != (248 & n)) {
              throw RangeError("Illegal starting byte: " + n);
            }
            (null === (i = e()) || null === (o = e()) || null === (r = e())) && a([n, i, o, r]);
            t((7 & n) << 18 | (63 & i) << 12 | (63 & o) << 6 | 63 & r);
          }
        }
      },
      UTF16toUTF8: function (e, t) {
        var n;
        for (var i = null; null !== (n = null !== i ? i : e());) {
          if (n >= 55296 && n <= 57343 && null !== (i = e()) && i >= 56320 && i <= 57343) {
            t(1024 * (n - 55296) + i - 56320 + 65536);
            i = null;
          } else {
            t(n);
          }
        }
        null !== i && t(i);
      },
      UTF8toUTF16: function (e, t) {
        var n = null;
        for ("number" == typeof e && (n = e, e = function () {
          return null;
        }); null !== n || null !== (n = e());) {
          if (n <= 65535) {
            t(n);
          } else {
            t(55296 + ((n -= 65536) >> 10));
            t(n % 1024 + 56320);
          }
          n = null;
        }
      },
      encodeUTF16toUTF8: function (t, n) {
        e.UTF16toUTF8(t, function (t) {
          e.encodeUTF8(t, n);
        });
      },
      decodeUTF8toUTF16: function (t, n) {
        e.decodeUTF8(t, function (t) {
          e.UTF8toUTF16(t, n);
        });
      },
      calculateCodePoint: function (e) {
        if (e < 128) {
          return 1;
        } else if (e < 2048) {
          return 2;
        } else if (e < 65536) {
          return 3;
        } else {
          return 4;
        }
      },
      calculateUTF8: function (e) {
        var t;
        for (var n = 0; null !== (t = e());) {
          n += t < 128 ? 1 : t < 2048 ? 2 : t < 65536 ? 3 : 4;
        }
        return n;
      },
      calculateUTF16asUTF8: function (t) {
        var n = 0;
        var i = 0;
        e.UTF16toUTF8(t, function (e) {
          ++n;
          i += e < 128 ? 1 : e < 2048 ? 2 : e < 65536 ? 3 : 4;
        });
        return [n, i];
      }
    };
    return e;
  }();
  n.toUTF8 = function (e, t) {
    undefined === e && (e = this.offset);
    undefined === t && (t = this.limit);
    if (!this.noAssert) {
      if ("number" != typeof e || e % 1 != 0) {
        throw TypeError("Illegal begin: Not an integer");
      }
      e >>>= 0;
      if ("number" != typeof t || t % 1 != 0) {
        throw TypeError("Illegal end: Not an integer");
      }
      t >>>= 0;
      if (e < 0 || e > t || t > this.buffer.byteLength) {
        throw RangeError("Illegal range: 0 <= " + e + " <= " + t + " <= " + this.buffer.byteLength);
      }
    }
    var n;
    try {
      h.decodeUTF8toUTF16(function () {
        if (e < t) {
          return this.view[e++];
        } else {
          return null;
        }
      }.bind(this), n = a());
    } catch (i) {
      if (e !== t) {
        throw RangeError("Illegal range: Truncated data, " + e + " != " + t);
      }
    }
    return n();
  };
  t.fromUTF8 = function (e, n, i) {
    if (!i && "string" != typeof e) {
      throw TypeError("Illegal str: Not a string");
    }
    var o = new t(h.calculateUTF16asUTF8(r(e), true)[1], n, i);
    var a = 0;
    h.encodeUTF16toUTF8(r(e), function (e) {
      o.view[a++] = e;
    });
    o.limit = a;
    return o;
  };
  return t;
};
if ("function" == typeof define && define.amd) {
  define(["long"], n);
} else if ("function" == typeof require && "object" == typeof module && module && module.exports) {
  module.exports = function () {
    var t;
    try {
      t = require("long");
    } catch (i) {}
    return n(t);
  }();
} else {
  (undefined.dcodeIO = undefined.dcodeIO || {}).ByteBuffer = n(undefined.dcodeIO.Long);
}