function n(e) {
  this.mode = o.MODE_8BIT_BYTE;
  this.data = e;
}
n.prototype = {
  getLength: function () {
    return this.data.length;
  },
  write: function (e) {
    for (var t = 0; t < this.data.length; t++) {
      e.put(this.data.charCodeAt(t), 8);
    }
  }
};
var i = function (e, t) {
  this.typeNumber = e;
  this.errorCorrectLevel = t;
  this.modules = null;
  this.moduleCount = 0;
  this.dataCache = null;
  this.dataList = new Array();
};
i.prototype = {
  addData: function (e) {
    var t = new n(e);
    this.dataList.push(t);
    this.dataCache = null;
  },
  isDark: function (e, t) {
    if (e < 0 || this.moduleCount <= e || t < 0 || this.moduleCount <= t) {
      throw new Error(e + "," + t);
    }
    return this.modules[e][t];
  },
  getModuleCount: function () {
    return this.moduleCount;
  },
  make: function () {
    if (this.typeNumber < 1) {
      var e = 1;
      for (e = 1; e < 40; e++) {
        var t = u.getRSBlocks(e, this.errorCorrectLevel);
        var n = new f();
        var i = 0;
        for (var o = 0; o < t.length; o++) {
          i += t[o].dataCount;
        }
        for (var a = 0; a < this.dataList.length; a++) {
          var s = this.dataList[a];
          n.put(s.mode, 4);
          n.put(s.getLength(), r.getLengthInBits(s.mode, e));
          s.write(n);
        }
        if (n.getLengthInBits() <= 8 * i) {
          break;
        }
      }
      this.typeNumber = e;
    }
    this.makeImpl(false, this.getBestMaskPattern());
  },
  makeImpl: function (e, t) {
    this.moduleCount = 4 * this.typeNumber + 17;
    this.modules = new Array(this.moduleCount);
    for (var n = 0; n < this.moduleCount; n++) {
      this.modules[n] = new Array(this.moduleCount);
      for (var o = 0; o < this.moduleCount; o++) {
        this.modules[n][o] = null;
      }
    }
    this.setupPositionProbePattern(0, 0);
    this.setupPositionProbePattern(this.moduleCount - 7, 0);
    this.setupPositionProbePattern(0, this.moduleCount - 7);
    this.setupPositionAdjustPattern();
    this.setupTimingPattern();
    this.setupTypeInfo(e, t);
    this.typeNumber >= 7 && this.setupTypeNumber(e);
    null == this.dataCache && (this.dataCache = i.createData(this.typeNumber, this.errorCorrectLevel, this.dataList));
    this.mapData(this.dataCache, t);
  },
  setupPositionProbePattern: function (e, t) {
    for (var n = -1; n <= 7; n++) {
      if (!(e + n <= -1 || this.moduleCount <= e + n)) {
        for (var i = -1; i <= 7; i++) {
          t + i <= -1 || this.moduleCount <= t + i || (this.modules[e + n][t + i] = 0 <= n && n <= 6 && (0 == i || 6 == i) || 0 <= i && i <= 6 && (0 == n || 6 == n) || 2 <= n && n <= 4 && 2 <= i && i <= 4);
        }
      }
    }
  },
  getBestMaskPattern: function () {
    var e = 0;
    var t = 0;
    for (var n = 0; n < 8; n++) {
      this.makeImpl(true, n);
      var i = r.getLostPoint(this);
      if (0 == n || e > i) {
        e = i;
        t = n;
      }
    }
    return t;
  },
  createMovieClip: function (e, t, n) {
    var i = e.createEmptyMovieClip(t, n);
    this.make();
    for (var o = 0; o < this.modules.length; o++) {
      var r = 1 * o;
      for (var a = 0; a < this.modules[o].length; a++) {
        var s = 1 * a;
        if (this.modules[o][a]) {
          i.beginFill(0, 100);
          i.moveTo(s, r);
          i.lineTo(s + 1, r);
          i.lineTo(s + 1, r + 1);
          i.lineTo(s, r + 1);
          i.endFill();
        }
      }
    }
    return i;
  },
  setupTimingPattern: function () {
    for (var e = 8; e < this.moduleCount - 8; e++) {
      null == this.modules[e][6] && (this.modules[e][6] = e % 2 == 0);
    }
    for (var t = 8; t < this.moduleCount - 8; t++) {
      null == this.modules[6][t] && (this.modules[6][t] = t % 2 == 0);
    }
  },
  setupPositionAdjustPattern: function () {
    var e = r.getPatternPosition(this.typeNumber);
    for (var t = 0; t < e.length; t++) {
      for (var n = 0; n < e.length; n++) {
        var i = e[t];
        var o = e[n];
        if (null == this.modules[i][o]) {
          for (var a = -2; a <= 2; a++) {
            for (var s = -2; s <= 2; s++) {
              this.modules[i + a][o + s] = -2 == a || 2 == a || -2 == s || 2 == s || 0 == a && 0 == s;
            }
          }
        }
      }
    }
  },
  setupTypeNumber: function (e) {
    var t = r.getBCHTypeNumber(this.typeNumber);
    for (var n = 0; n < 18; n++) {
      var i = !e && 1 == (t >> n & 1);
      this.modules[Math.floor(n / 3)][n % 3 + this.moduleCount - 8 - 3] = i;
    }
    for (var o = 0; o < 18; o++) {
      var a = !e && 1 == (t >> o & 1);
      this.modules[o % 3 + this.moduleCount - 8 - 3][Math.floor(o / 3)] = a;
    }
  },
  setupTypeInfo: function (e, t) {
    var n = this.errorCorrectLevel << 3 | t;
    var i = r.getBCHTypeInfo(n);
    for (var o = 0; o < 15; o++) {
      var a = !e && 1 == (i >> o & 1);
      if (o < 6) {
        this.modules[o][8] = a;
      } else if (o < 8) {
        this.modules[o + 1][8] = a;
      } else {
        this.modules[this.moduleCount - 15 + o][8] = a;
      }
    }
    for (var s = 0; s < 15; s++) {
      var c = !e && 1 == (i >> s & 1);
      if (s < 8) {
        this.modules[8][this.moduleCount - s - 1] = c;
      } else if (s < 9) {
        this.modules[8][15 - s - 1 + 1] = c;
      } else {
        this.modules[8][15 - s - 1] = c;
      }
    }
    this.modules[this.moduleCount - 8][8] = !e;
  },
  mapData: function (e, t) {
    var n = -1;
    var i = this.moduleCount - 1;
    var o = 7;
    var a = 0;
    for (var s = this.moduleCount - 1; s > 0; s -= 2) {
      for (6 == s && s--;;) {
        for (var c = 0; c < 2; c++) {
          if (null == this.modules[i][s - c]) {
            var l = false;
            a < e.length && (l = 1 == (e[a] >>> o & 1));
            r.getMask(t, i, s - c) && (l = !l);
            this.modules[i][s - c] = l;
            if (-1 == --o) {
              a++;
              o = 7;
            }
          }
        }
        if ((i += n) < 0 || this.moduleCount <= i) {
          i -= n;
          n = -n;
          break;
        }
      }
    }
  }
};
i.PAD0 = 236;
i.PAD1 = 17;
i.createData = function (e, t, n) {
  var o = u.getRSBlocks(e, t);
  var a = new f();
  for (var s = 0; s < n.length; s++) {
    var c = n[s];
    a.put(c.mode, 4);
    a.put(c.getLength(), r.getLengthInBits(c.mode, e));
    c.write(a);
  }
  var l = 0;
  for (var h = 0; h < o.length; h++) {
    l += o[h].dataCount;
  }
  if (a.getLengthInBits() > 8 * l) {
    throw new Error("code length overflow. (" + a.getLengthInBits() + ">" + 8 * l + ")");
  }
  for (a.getLengthInBits() + 4 <= 8 * l && a.put(0, 4); a.getLengthInBits() % 8 != 0;) {
    a.putBit(false);
  }
  for (; !(a.getLengthInBits() >= 8 * l || (a.put(i.PAD0, 8), a.getLengthInBits() >= 8 * l));) {
    a.put(i.PAD1, 8);
  }
  return i.createBytes(a, o);
};
i.createBytes = function (e, t) {
  var n = 0;
  var i = 0;
  var o = 0;
  var a = new Array(t.length);
  var s = new Array(t.length);
  for (var c = 0; c < t.length; c++) {
    var l = t[c].dataCount;
    var u = t[c].totalCount - l;
    i = Math.max(i, l);
    o = Math.max(o, u);
    a[c] = new Array(l);
    for (var f = 0; f < a[c].length; f++) {
      a[c][f] = 255 & e.buffer[f + n];
    }
    n += l;
    var p = r.getErrorCorrectPolynomial(u);
    var d = new h(a[c], p.getLength() - 1).mod(p);
    s[c] = new Array(p.getLength() - 1);
    for (var g = 0; g < s[c].length; g++) {
      var y = g + d.getLength() - s[c].length;
      s[c][g] = y >= 0 ? d.get(y) : 0;
    }
  }
  var v = 0;
  for (var m = 0; m < t.length; m++) {
    v += t[m].totalCount;
  }
  var b = new Array(v);
  var _ = 0;
  for (var C = 0; C < i; C++) {
    for (var w = 0; w < t.length; w++) {
      C < a[w].length && (b[_++] = a[w][C]);
    }
  }
  for (var E = 0; E < o; E++) {
    for (var T = 0; T < t.length; T++) {
      E < s[T].length && (b[_++] = s[T][E]);
    }
  }
  return b;
};
var o = {
  MODE_NUMBER: 1,
  MODE_ALPHA_NUM: 2,
  MODE_8BIT_BYTE: 4,
  MODE_KANJI: 8
};
var r = {
  PATTERN_POSITION_TABLE: [[], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50], [6, 30, 54], [6, 32, 58], [6, 34, 62], [6, 26, 46, 66], [6, 26, 48, 70], [6, 26, 50, 74], [6, 30, 54, 78], [6, 30, 56, 82], [6, 30, 58, 86], [6, 34, 62, 90], [6, 28, 50, 72, 94], [6, 26, 50, 74, 98], [6, 30, 54, 78, 102], [6, 28, 54, 80, 106], [6, 32, 58, 84, 110], [6, 30, 58, 86, 114], [6, 34, 62, 90, 118], [6, 26, 50, 74, 98, 122], [6, 30, 54, 78, 102, 126], [6, 26, 52, 78, 104, 130], [6, 30, 56, 82, 108, 134], [6, 34, 60, 86, 112, 138], [6, 30, 58, 86, 114, 142], [6, 34, 62, 90, 118, 146], [6, 30, 54, 78, 102, 126, 150], [6, 24, 50, 76, 102, 128, 154], [6, 28, 54, 80, 106, 132, 158], [6, 32, 58, 84, 110, 136, 162], [6, 26, 54, 82, 110, 138, 166], [6, 30, 58, 86, 114, 142, 170]],
  G15: 1335,
  G18: 7973,
  G15_MASK: 21522,
  getBCHTypeInfo: function (e) {
    for (var t = e << 10; r.getBCHDigit(t) - r.getBCHDigit(r.G15) >= 0;) {
      t ^= r.G15 << r.getBCHDigit(t) - r.getBCHDigit(r.G15);
    }
    return (e << 10 | t) ^ r.G15_MASK;
  },
  getBCHTypeNumber: function (e) {
    for (var t = e << 12; r.getBCHDigit(t) - r.getBCHDigit(r.G18) >= 0;) {
      t ^= r.G18 << r.getBCHDigit(t) - r.getBCHDigit(r.G18);
    }
    return e << 12 | t;
  },
  getBCHDigit: function (e) {
    for (var t = 0; 0 != e;) {
      t++;
      e >>>= 1;
    }
    return t;
  },
  getPatternPosition: function (e) {
    return r.PATTERN_POSITION_TABLE[e - 1];
  },
  getMask: function (e, t, n) {
    switch (e) {
      case 0:
        return (t + n) % 2 == 0;
      case 1:
        return t % 2 == 0;
      case 2:
        return n % 3 == 0;
      case 3:
        return (t + n) % 3 == 0;
      case 4:
        return (Math.floor(t / 2) + Math.floor(n / 3)) % 2 == 0;
      case 5:
        return t * n % 2 + t * n % 3 == 0;
      case 6:
        return (t * n % 2 + t * n % 3) % 2 == 0;
      case 7:
        return (t * n % 3 + (t + n) % 2) % 2 == 0;
      default:
        throw new Error("bad maskPattern:" + e);
    }
  },
  getErrorCorrectPolynomial: function (e) {
    var t = new h([1], 0);
    for (var n = 0; n < e; n++) {
      t = t.multiply(new h([1, a.gexp(n)], 0));
    }
    return t;
  },
  getLengthInBits: function (e, t) {
    if (1 <= t && t < 10) {
      switch (e) {
        case o.MODE_NUMBER:
          return 10;
        case o.MODE_ALPHA_NUM:
          return 9;
        case o.MODE_8BIT_BYTE:
        case o.MODE_KANJI:
          return 8;
        default:
          throw new Error("mode:" + e);
      }
    } else if (t < 27) {
      switch (e) {
        case o.MODE_NUMBER:
          return 12;
        case o.MODE_ALPHA_NUM:
          return 11;
        case o.MODE_8BIT_BYTE:
          return 16;
        case o.MODE_KANJI:
          return 10;
        default:
          throw new Error("mode:" + e);
      }
    } else {
      if (!(t < 41)) {
        throw new Error("type:" + t);
      }
      switch (e) {
        case o.MODE_NUMBER:
          return 14;
        case o.MODE_ALPHA_NUM:
          return 13;
        case o.MODE_8BIT_BYTE:
          return 16;
        case o.MODE_KANJI:
          return 12;
        default:
          throw new Error("mode:" + e);
      }
    }
  },
  getLostPoint: function (e) {
    var t = e.getModuleCount();
    var n = 0;
    for (var i = 0; i < t; i++) {
      for (var o = 0; o < t; o++) {
        var r = 0;
        var a = e.isDark(i, o);
        for (var s = -1; s <= 1; s++) {
          if (!(i + s < 0 || t <= i + s)) {
            for (var c = -1; c <= 1; c++) {
              o + c < 0 || t <= o + c || 0 == s && 0 == c || a == e.isDark(i + s, o + c) && r++;
            }
          }
        }
        r > 5 && (n += 3 + r - 5);
      }
    }
    for (var l = 0; l < t - 1; l++) {
      for (var h = 0; h < t - 1; h++) {
        var u = 0;
        e.isDark(l, h) && u++;
        e.isDark(l + 1, h) && u++;
        e.isDark(l, h + 1) && u++;
        e.isDark(l + 1, h + 1) && u++;
        0 != u && 4 != u || (n += 3);
      }
    }
    for (var f = 0; f < t; f++) {
      for (var p = 0; p < t - 6; p++) {
        e.isDark(f, p) && !e.isDark(f, p + 1) && e.isDark(f, p + 2) && e.isDark(f, p + 3) && e.isDark(f, p + 4) && !e.isDark(f, p + 5) && e.isDark(f, p + 6) && (n += 40);
      }
    }
    for (var d = 0; d < t; d++) {
      for (var g = 0; g < t - 6; g++) {
        e.isDark(g, d) && !e.isDark(g + 1, d) && e.isDark(g + 2, d) && e.isDark(g + 3, d) && e.isDark(g + 4, d) && !e.isDark(g + 5, d) && e.isDark(g + 6, d) && (n += 40);
      }
    }
    var y = 0;
    for (var v = 0; v < t; v++) {
      for (var m = 0; m < t; m++) {
        e.isDark(m, v) && y++;
      }
    }
    return n + Math.abs(100 * y / t / t - 50) / 5 * 10;
  }
};
var a = {
  glog: function (e) {
    if (e < 1) {
      throw new Error("glog(" + e + ")");
    }
    return a.LOG_TABLE[e];
  },
  gexp: function (e) {
    for (; e < 0;) {
      e += 255;
    }
    for (; e >= 256;) {
      e -= 255;
    }
    return a.EXP_TABLE[e];
  },
  EXP_TABLE: new Array(256),
  LOG_TABLE: new Array(256)
};
for (var s = 0; s < 8; s++) {
  a.EXP_TABLE[s] = 1 << s;
}
for (var c = 8; c < 256; c++) {
  a.EXP_TABLE[c] = a.EXP_TABLE[c - 4] ^ a.EXP_TABLE[c - 5] ^ a.EXP_TABLE[c - 6] ^ a.EXP_TABLE[c - 8];
}
for (var l = 0; l < 255; l++) {
  a.LOG_TABLE[a.EXP_TABLE[l]] = l;
}
function h(e, t) {
  if (null == e.length) {
    throw new Error(e.length + "/" + t);
  }
  for (var n = 0; n < e.length && 0 == e[n];) {
    n++;
  }
  this.num = new Array(e.length - n + t);
  for (var i = 0; i < e.length - n; i++) {
    this.num[i] = e[i + n];
  }
}
function u(e, t) {
  this.totalCount = e;
  this.dataCount = t;
}
function f() {
  this.buffer = new Array();
  this.length = 0;
}
h.prototype = {
  get: function (e) {
    return this.num[e];
  },
  getLength: function () {
    return this.num.length;
  },
  multiply: function (e) {
    var t = new Array(this.getLength() + e.getLength() - 1);
    for (var n = 0; n < this.getLength(); n++) {
      for (var i = 0; i < e.getLength(); i++) {
        t[n + i] ^= a.gexp(a.glog(this.get(n)) + a.glog(e.get(i)));
      }
    }
    return new h(t, 0);
  },
  mod: function (e) {
    if (this.getLength() - e.getLength() < 0) {
      return this;
    }
    var t = a.glog(this.get(0)) - a.glog(e.get(0));
    var n = new Array(this.getLength());
    for (var i = 0; i < this.getLength(); i++) {
      n[i] = this.get(i);
    }
    for (var o = 0; o < e.getLength(); o++) {
      n[o] ^= a.gexp(a.glog(e.get(o)) + t);
    }
    return new h(n, 0).mod(e);
  }
};
u.RS_BLOCK_TABLE = [[1, 26, 19], [1, 26, 16], [1, 26, 13], [1, 26, 9], [1, 44, 34], [1, 44, 28], [1, 44, 22], [1, 44, 16], [1, 70, 55], [1, 70, 44], [2, 35, 17], [2, 35, 13], [1, 100, 80], [2, 50, 32], [2, 50, 24], [4, 25, 9], [1, 134, 108], [2, 67, 43], [2, 33, 15, 2, 34, 16], [2, 33, 11, 2, 34, 12], [2, 86, 68], [4, 43, 27], [4, 43, 19], [4, 43, 15], [2, 98, 78], [4, 49, 31], [2, 32, 14, 4, 33, 15], [4, 39, 13, 1, 40, 14], [2, 121, 97], [2, 60, 38, 2, 61, 39], [4, 40, 18, 2, 41, 19], [4, 40, 14, 2, 41, 15], [2, 146, 116], [3, 58, 36, 2, 59, 37], [4, 36, 16, 4, 37, 17], [4, 36, 12, 4, 37, 13], [2, 86, 68, 2, 87, 69], [4, 69, 43, 1, 70, 44], [6, 43, 19, 2, 44, 20], [6, 43, 15, 2, 44, 16], [4, 101, 81], [1, 80, 50, 4, 81, 51], [4, 50, 22, 4, 51, 23], [3, 36, 12, 8, 37, 13], [2, 116, 92, 2, 117, 93], [6, 58, 36, 2, 59, 37], [4, 46, 20, 6, 47, 21], [7, 42, 14, 4, 43, 15], [4, 133, 107], [8, 59, 37, 1, 60, 38], [8, 44, 20, 4, 45, 21], [12, 33, 11, 4, 34, 12], [3, 145, 115, 1, 146, 116], [4, 64, 40, 5, 65, 41], [11, 36, 16, 5, 37, 17], [11, 36, 12, 5, 37, 13], [5, 109, 87, 1, 110, 88], [5, 65, 41, 5, 66, 42], [5, 54, 24, 7, 55, 25], [11, 36, 12], [5, 122, 98, 1, 123, 99], [7, 73, 45, 3, 74, 46], [15, 43, 19, 2, 44, 20], [3, 45, 15, 13, 46, 16], [1, 135, 107, 5, 136, 108], [10, 74, 46, 1, 75, 47], [1, 50, 22, 15, 51, 23], [2, 42, 14, 17, 43, 15], [5, 150, 120, 1, 151, 121], [9, 69, 43, 4, 70, 44], [17, 50, 22, 1, 51, 23], [2, 42, 14, 19, 43, 15], [3, 141, 113, 4, 142, 114], [3, 70, 44, 11, 71, 45], [17, 47, 21, 4, 48, 22], [9, 39, 13, 16, 40, 14], [3, 135, 107, 5, 136, 108], [3, 67, 41, 13, 68, 42], [15, 54, 24, 5, 55, 25], [15, 43, 15, 10, 44, 16], [4, 144, 116, 4, 145, 117], [17, 68, 42], [17, 50, 22, 6, 51, 23], [19, 46, 16, 6, 47, 17], [2, 139, 111, 7, 140, 112], [17, 74, 46], [7, 54, 24, 16, 55, 25], [34, 37, 13], [4, 151, 121, 5, 152, 122], [4, 75, 47, 14, 76, 48], [11, 54, 24, 14, 55, 25], [16, 45, 15, 14, 46, 16], [6, 147, 117, 4, 148, 118], [6, 73, 45, 14, 74, 46], [11, 54, 24, 16, 55, 25], [30, 46, 16, 2, 47, 17], [8, 132, 106, 4, 133, 107], [8, 75, 47, 13, 76, 48], [7, 54, 24, 22, 55, 25], [22, 45, 15, 13, 46, 16], [10, 142, 114, 2, 143, 115], [19, 74, 46, 4, 75, 47], [28, 50, 22, 6, 51, 23], [33, 46, 16, 4, 47, 17], [8, 152, 122, 4, 153, 123], [22, 73, 45, 3, 74, 46], [8, 53, 23, 26, 54, 24], [12, 45, 15, 28, 46, 16], [3, 147, 117, 10, 148, 118], [3, 73, 45, 23, 74, 46], [4, 54, 24, 31, 55, 25], [11, 45, 15, 31, 46, 16], [7, 146, 116, 7, 147, 117], [21, 73, 45, 7, 74, 46], [1, 53, 23, 37, 54, 24], [19, 45, 15, 26, 46, 16], [5, 145, 115, 10, 146, 116], [19, 75, 47, 10, 76, 48], [15, 54, 24, 25, 55, 25], [23, 45, 15, 25, 46, 16], [13, 145, 115, 3, 146, 116], [2, 74, 46, 29, 75, 47], [42, 54, 24, 1, 55, 25], [23, 45, 15, 28, 46, 16], [17, 145, 115], [10, 74, 46, 23, 75, 47], [10, 54, 24, 35, 55, 25], [19, 45, 15, 35, 46, 16], [17, 145, 115, 1, 146, 116], [14, 74, 46, 21, 75, 47], [29, 54, 24, 19, 55, 25], [11, 45, 15, 46, 46, 16], [13, 145, 115, 6, 146, 116], [14, 74, 46, 23, 75, 47], [44, 54, 24, 7, 55, 25], [59, 46, 16, 1, 47, 17], [12, 151, 121, 7, 152, 122], [12, 75, 47, 26, 76, 48], [39, 54, 24, 14, 55, 25], [22, 45, 15, 41, 46, 16], [6, 151, 121, 14, 152, 122], [6, 75, 47, 34, 76, 48], [46, 54, 24, 10, 55, 25], [2, 45, 15, 64, 46, 16], [17, 152, 122, 4, 153, 123], [29, 74, 46, 14, 75, 47], [49, 54, 24, 10, 55, 25], [24, 45, 15, 46, 46, 16], [4, 152, 122, 18, 153, 123], [13, 74, 46, 32, 75, 47], [48, 54, 24, 14, 55, 25], [42, 45, 15, 32, 46, 16], [20, 147, 117, 4, 148, 118], [40, 75, 47, 7, 76, 48], [43, 54, 24, 22, 55, 25], [10, 45, 15, 67, 46, 16], [19, 148, 118, 6, 149, 119], [18, 75, 47, 31, 76, 48], [34, 54, 24, 34, 55, 25], [20, 45, 15, 61, 46, 16]];
u.getRSBlocks = function (e, t) {
  var n = u.getRsBlockTable(e, t);
  if (null == n) {
    throw new Error("bad rs block @ typeNumber:" + e + "/errorCorrectLevel:" + t);
  }
  var i = n.length / 3;
  var o = new Array();
  for (var r = 0; r < i; r++) {
    var a = n[3 * r + 0];
    var s = n[3 * r + 1];
    var c = n[3 * r + 2];
    for (var l = 0; l < a; l++) {
      o.push(new u(s, c));
    }
  }
  return o;
};
u.getRsBlockTable = function (e, t) {
  switch (t) {
    case 1:
      return u.RS_BLOCK_TABLE[4 * (e - 1) + 0];
    case 0:
      return u.RS_BLOCK_TABLE[4 * (e - 1) + 1];
    case 3:
      return u.RS_BLOCK_TABLE[4 * (e - 1) + 2];
    case 2:
      return u.RS_BLOCK_TABLE[4 * (e - 1) + 3];
    default:
      return;
  }
};
f.prototype = {
  get: function (e) {
    var t = Math.floor(e / 8);
    return 1 == (this.buffer[t] >>> 7 - e % 8 & 1);
  },
  put: function (e, t) {
    for (var n = 0; n < t; n++) {
      this.putBit(1 == (e >>> t - n - 1 & 1));
    }
  },
  getLengthInBits: function () {
    return this.length;
  },
  putBit: function (e) {
    var t = Math.floor(this.length / 8);
    this.buffer.length <= t && this.buffer.push(0);
    e && (this.buffer[t] |= 128 >>> this.length % 8);
    this.length++;
  }
};
var p = cc.Class({
  extends: cc.Graphics,
  properties: {
    string: {
      default: "Hello World!",
      notify: function (e) {
        this.string !== e && this.setContent();
      }
    },
    backColor: {
      type: cc.Color,
      default: cc.Color.WHITE,
      notify: function () {
        this.setContent();
      }
    },
    foreColor: {
      type: cc.Color,
      default: cc.Color.BLACK,
      notify: function () {
        this.node.color = this.foreColor;
        this.setContent();
      }
    },
    margin: {
      type: cc.Float,
      default: 10,
      notify: function (e) {
        e !== this.margin && this.setContent();
      }
    },
    _size: 200,
    size: {
      type: cc.Float,
      get: function () {
        return this._size;
      },
      set: function (e) {
        if (this._size !== e) {
          this.node.setContentSize(e, e);
          this.setContent();
          this._size = e;
        }
      }
    }
  },
  onLoad: function () {
    this.node.setContentSize(this._size, this._size);
    this.setContent();
  },
  setContent: function () {
    this.clear();
    this.fillColor = this.backColor;
    var e = this.node.width;
    var t = -e * this.node.anchorX;
    var n = -e * this.node.anchorY;
    this.rect(t, n, e, e);
    this.fill();
    this.close();
    var o = new i(-1, 2);
    o.addData(this.string);
    o.make();
    this.fillColor = this.foreColor;
    var r = e - 2 * this.margin;
    var a = o.getModuleCount();
    var s = r / a;
    var c = r / a;
    var l = Math.ceil(s);
    var h = Math.ceil(c);
    for (var u = 0; u < a; u++) {
      for (var f = 0; f < a; f++) {
        if (o.isDark(u, f)) {
          this.rect(t + this.margin + f * s, t + r - c - Math.round(u * c) + this.margin, l, h);
          this.fill();
        }
      }
    }
  }
});
cc.Class.Attr.setClassAttr(p, "lineWidth", "visible", false);
cc.Class.Attr.setClassAttr(p, "lineJoin", "visible", false);
cc.Class.Attr.setClassAttr(p, "lineCap", "visible", false);
cc.Class.Attr.setClassAttr(p, "strokeColor", "visible", false);
cc.Class.Attr.setClassAttr(p, "miterLimit", "visible", false);
cc.Class.Attr.setClassAttr(p, "fillColor", "visible", false);
module.exports = p;