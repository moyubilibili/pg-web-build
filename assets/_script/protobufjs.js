(function (n) {
  "use strict";

  var i;
  i = function (t) {
    var i;
    var o = {};
    o.ByteBuffer = t;
    o.Long = t.Long || null;
    o.VERSION = "5.0.2";
    o.WIRE_TYPES = {};
    o.WIRE_TYPES.VARINT = 0;
    o.WIRE_TYPES.BITS64 = 1;
    o.WIRE_TYPES.LDELIM = 2;
    o.WIRE_TYPES.STARTGROUP = 3;
    o.WIRE_TYPES.ENDGROUP = 4;
    o.WIRE_TYPES.BITS32 = 5;
    o.PACKABLE_WIRE_TYPES = [o.WIRE_TYPES.VARINT, o.WIRE_TYPES.BITS64, o.WIRE_TYPES.BITS32];
    o.TYPES = {
      int32: {
        name: "int32",
        wireType: o.WIRE_TYPES.VARINT,
        defaultValue: 0
      },
      uint32: {
        name: "uint32",
        wireType: o.WIRE_TYPES.VARINT,
        defaultValue: 0
      },
      sint32: {
        name: "sint32",
        wireType: o.WIRE_TYPES.VARINT,
        defaultValue: 0
      },
      int64: {
        name: "int64",
        wireType: o.WIRE_TYPES.VARINT,
        defaultValue: o.Long ? o.Long.ZERO : undefined
      },
      uint64: {
        name: "uint64",
        wireType: o.WIRE_TYPES.VARINT,
        defaultValue: o.Long ? o.Long.UZERO : undefined
      },
      sint64: {
        name: "sint64",
        wireType: o.WIRE_TYPES.VARINT,
        defaultValue: o.Long ? o.Long.ZERO : undefined
      },
      bool: {
        name: "bool",
        wireType: o.WIRE_TYPES.VARINT,
        defaultValue: false
      },
      double: {
        name: "double",
        wireType: o.WIRE_TYPES.BITS64,
        defaultValue: 0
      },
      string: {
        name: "string",
        wireType: o.WIRE_TYPES.LDELIM,
        defaultValue: ""
      },
      bytes: {
        name: "bytes",
        wireType: o.WIRE_TYPES.LDELIM,
        defaultValue: null
      },
      fixed32: {
        name: "fixed32",
        wireType: o.WIRE_TYPES.BITS32,
        defaultValue: 0
      },
      sfixed32: {
        name: "sfixed32",
        wireType: o.WIRE_TYPES.BITS32,
        defaultValue: 0
      },
      fixed64: {
        name: "fixed64",
        wireType: o.WIRE_TYPES.BITS64,
        defaultValue: o.Long ? o.Long.UZERO : undefined
      },
      sfixed64: {
        name: "sfixed64",
        wireType: o.WIRE_TYPES.BITS64,
        defaultValue: o.Long ? o.Long.ZERO : undefined
      },
      float: {
        name: "float",
        wireType: o.WIRE_TYPES.BITS32,
        defaultValue: 0
      },
      enum: {
        name: "enum",
        wireType: o.WIRE_TYPES.VARINT,
        defaultValue: 0
      },
      message: {
        name: "message",
        wireType: o.WIRE_TYPES.LDELIM,
        defaultValue: null
      },
      group: {
        name: "group",
        wireType: o.WIRE_TYPES.STARTGROUP,
        defaultValue: null
      }
    };
    o.MAP_KEY_TYPES = [o.TYPES.int32, o.TYPES.sint32, o.TYPES.sfixed32, o.TYPES.uint32, o.TYPES.fixed32, o.TYPES.int64, o.TYPES.sint64, o.TYPES.sfixed64, o.TYPES.uint64, o.TYPES.fixed64, o.TYPES.bool, o.TYPES.string, o.TYPES.bytes];
    o.ID_MIN = 1;
    o.ID_MAX = 536870911;
    o.convertFieldsToCamelCase = false;
    o.populateAccessors = true;
    o.populateDefaults = true;
    o.Util = ((i = {}).IS_NODE = !("object" != typeof n || n + "" != "[object process]" || n.browser), i.XHR = function () {
      var e = [function () {
        return new XMLHttpRequest();
      }, function () {
        return new ActiveXObject("Msxml2.XMLHTTP");
      }, function () {
        return new ActiveXObject("Msxml3.XMLHTTP");
      }, function () {
        return new ActiveXObject("Microsoft.XMLHTTP");
      }];
      var t = null;
      for (var n = 0; n < e.length; n++) {
        try {
          t = e[n]();
        } catch (i) {
          continue;
        }
        break;
      }
      if (!t) {
        throw Error("XMLHttpRequest is not supported");
      }
      return t;
    }, i.fetch = function (t, n) {
      n && "function" != typeof n && (n = null);
      if (i.IS_NODE) {
        var o = require("fs");
        if (n) {
          o.readFile(t, function (e, t) {
            n(e ? null : "" + t);
          });
        } else {
          try {
            return o.readFileSync(t);
          } catch (a) {
            return null;
          }
        }
      } else {
        var r = i.XHR();
        r.open("GET", t, !!n);
        r.setRequestHeader("Accept", "text/plain");
        "function" == typeof r.overrideMimeType && r.overrideMimeType("text/plain");
        if (!n) {
          r.send(null);
          if (200 == r.status || 0 == r.status && "string" == typeof r.responseText) {
            return r.responseText;
          } else {
            return null;
          }
        }
        r.onreadystatechange = function () {
          if (4 == r.readyState) {
            if (200 == r.status || 0 == r.status && "string" == typeof r.responseText) {
              n(r.responseText);
            } else {
              n(null);
            }
          }
        };
        if (4 == r.readyState) {
          return;
        }
        r.send(null);
      }
    }, i.toCamelCase = function (e) {
      return e.replace(/_([a-zA-Z])/g, function (e, t) {
        return t.toUpperCase();
      });
    }, i);
    o.Lang = {
      DELIM: /[\s\{\}=;:\[\],'"\(\)<>]/g,
      RULE: /^(?:required|optional|repeated|map)$/,
      TYPE: /^(?:double|float|int32|uint32|sint32|int64|uint64|sint64|fixed32|sfixed32|fixed64|sfixed64|bool|string|bytes)$/,
      NAME: /^[a-zA-Z_][a-zA-Z_0-9]*$/,
      TYPEDEF: /^[a-zA-Z][a-zA-Z_0-9]*$/,
      TYPEREF: /^(?:\.?[a-zA-Z_][a-zA-Z_0-9]*)+$/,
      FQTYPEREF: /^(?:\.[a-zA-Z][a-zA-Z_0-9]*)+$/,
      NUMBER: /^-?(?:[1-9][0-9]*|0|0[xX][0-9a-fA-F]+|0[0-7]+|([0-9]*(\.[0-9]*)?([Ee][+-]?[0-9]+)?)|inf|nan)$/,
      NUMBER_DEC: /^(?:[1-9][0-9]*|0)$/,
      NUMBER_HEX: /^0[xX][0-9a-fA-F]+$/,
      NUMBER_OCT: /^0[0-7]+$/,
      NUMBER_FLT: /^([0-9]*(\.[0-9]*)?([Ee][+-]?[0-9]+)?|inf|nan)$/,
      BOOL: /^(?:true|false)$/i,
      ID: /^(?:[1-9][0-9]*|0|0[xX][0-9a-fA-F]+|0[0-7]+)$/,
      NEGID: /^\-?(?:[1-9][0-9]*|0|0[xX][0-9a-fA-F]+|0[0-7]+)$/,
      WHITESPACE: /\s/,
      STRING: /(?:"([^"\\]*(?:\\.[^"\\]*)*)")|(?:'([^'\\]*(?:\\.[^'\\]*)*)')/g,
      STRING_DQ: /(?:"([^"\\]*(?:\\.[^"\\]*)*)")/g,
      STRING_SQ: /(?:'([^'\\]*(?:\\.[^'\\]*)*)')/g
    };
    o.DotProto = function (e, t) {
      var n = {};
      var i = function (e) {
        this.source = e + "";
        this.index = 0;
        this.line = 1;
        this.stack = [];
        this._stringOpen = null;
      };
      var o = i.prototype;
      o._readString = function () {
        var e = '"' === this._stringOpen ? t.STRING_DQ : t.STRING_SQ;
        e.lastIndex = this.index - 1;
        var n = e.exec(this.source);
        if (!n) {
          throw Error("unterminated string");
        }
        this.index = e.lastIndex;
        this.stack.push(this._stringOpen);
        this._stringOpen = null;
        return n[1];
      };
      o.next = function () {
        if (this.stack.length > 0) {
          return this.stack.shift();
        }
        if (this.index >= this.source.length) {
          return null;
        }
        if (null !== this._stringOpen) {
          return this._readString();
        }
        var e;
        var n;
        var i;
        do {
          for (e = false; t.WHITESPACE.test(i = this.source.charAt(this.index));) {
            "\n" === i && ++this.line;
            if (++this.index === this.source.length) {
              return null;
            }
          }
          if ("/" === this.source.charAt(this.index)) {
            ++this.index;
            if ("/" === this.source.charAt(this.index)) {
              for (; "\n" !== this.source.charAt(++this.index);) {
                if (this.index == this.source.length) {
                  return null;
                }
              }
              ++this.index;
              ++this.line;
              e = true;
            } else {
              if ("*" !== (i = this.source.charAt(this.index))) {
                return "/";
              }
              do {
                "\n" === i && ++this.line;
                if (++this.index === this.source.length) {
                  return null;
                }
                n = i;
                i = this.source.charAt(this.index);
              } while ("*" !== n || "/" !== i);
              ++this.index;
              e = true;
            }
          }
        } while (e);
        if (this.index === this.source.length) {
          return null;
        }
        var o = this.index;
        t.DELIM.lastIndex = 0;
        if (!t.DELIM.test(this.source.charAt(o++))) {
          for (; o < this.source.length && !t.DELIM.test(this.source.charAt(o));) {
            ++o;
          }
        }
        var r = this.source.substring(this.index, this.index = o);
        '"' !== r && "'" !== r || (this._stringOpen = r);
        return r;
      };
      o.peek = function () {
        if (0 === this.stack.length) {
          var e = this.next();
          if (null === e) {
            return null;
          }
          this.stack.push(e);
        }
        return this.stack[0];
      };
      o.skip = function (e) {
        var t = this.next();
        if (t !== e) {
          throw Error("illegal '" + t + "', '" + e + "' expected");
        }
      };
      o.omit = function (e) {
        return this.peek() === e && (this.next(), true);
      };
      o.toString = function () {
        return "Tokenizer (" + this.index + "/" + this.source.length + " at line " + this.line + ")";
      };
      n.Tokenizer = i;
      var r = function (e) {
        this.tn = new i(e);
        this.proto3 = false;
      };
      var a = r.prototype;
      function s(e, n) {
        var i = -1;
        var o = 1;
        if ("-" == e.charAt(0)) {
          o = -1;
          e = e.substring(1);
        }
        if (t.NUMBER_DEC.test(e)) {
          i = parseInt(e);
        } else if (t.NUMBER_HEX.test(e)) {
          i = parseInt(e.substring(2), 16);
        } else {
          if (!t.NUMBER_OCT.test(e)) {
            throw Error("illegal id value: " + (o < 0 ? "-" : "") + e);
          }
          i = parseInt(e.substring(1), 8);
        }
        i = o * i | 0;
        if (!n && i < 0) {
          throw Error("illegal id value: " + (o < 0 ? "-" : "") + e);
        }
        return i;
      }
      function c(e) {
        var n = 1;
        if ("-" == e.charAt(0)) {
          n = -1;
          e = e.substring(1);
        }
        if (t.NUMBER_DEC.test(e)) {
          return n * parseInt(e, 10);
        }
        if (t.NUMBER_HEX.test(e)) {
          return n * parseInt(e.substring(2), 16);
        }
        if (t.NUMBER_OCT.test(e)) {
          return n * parseInt(e.substring(1), 8);
        }
        if ("inf" === e) {
          return n * Infinity;
        }
        if ("nan" === e) {
          return NaN;
        }
        if (t.NUMBER_FLT.test(e)) {
          return n * parseFloat(e);
        }
        throw Error("illegal number value: " + (n < 0 ? "-" : "") + e);
      }
      function l(e, t, n) {
        if (undefined === e[t]) {
          e[t] = n;
        } else {
          Array.isArray(e[t]) || (e[t] = [e[t]]);
          e[t].push(n);
        }
      }
      a.parse = function () {
        var e;
        var n;
        var i = {
          name: "[ROOT]",
          package: null,
          messages: [],
          enums: [],
          imports: [],
          options: {},
          services: []
        };
        var o = true;
        try {
          for (; e = this.tn.next();) {
            switch (e) {
              case "package":
                if (!o || null !== i.package) {
                  throw Error("unexpected 'package'");
                }
                e = this.tn.next();
                if (!t.TYPEREF.test(e)) {
                  throw Error("illegal package name: " + e);
                }
                this.tn.skip(";");
                i.package = e;
                break;
              case "import":
                if (!o) {
                  throw Error("unexpected 'import'");
                }
                ("public" === (e = this.tn.peek()) || (n = "weak" === e)) && this.tn.next();
                e = this._readString();
                this.tn.skip(";");
                n || i.imports.push(e);
                break;
              case "syntax":
                if (!o) {
                  throw Error("unexpected 'syntax'");
                }
                this.tn.skip("=");
                "proto3" === (i.syntax = this._readString()) && (this.proto3 = true);
                this.tn.skip(";");
                break;
              case "message":
                this._parseMessage(i, null);
                o = false;
                break;
              case "enum":
                this._parseEnum(i);
                o = false;
                break;
              case "option":
                this._parseOption(i);
                break;
              case "service":
                this._parseService(i);
                break;
              case "extend":
                this._parseExtend(i);
                break;
              default:
                throw Error("unexpected '" + e + "'");
            }
          }
        } catch (r) {
          throw r.message = "Parse error at line " + this.tn.line + ": " + r.message, r;
        }
        delete i.name;
        return i;
      };
      r.parse = function (e) {
        return new r(e).parse();
      };
      a._readString = function () {
        var e;
        var t;
        var n = "";
        do {
          if ("'" !== (t = this.tn.next()) && '"' !== t) {
            throw Error("illegal string delimiter: " + t);
          }
          n += this.tn.next();
          this.tn.skip(t);
          e = this.tn.peek();
        } while ('"' === e || '"' === e);
        return n;
      };
      a._readValue = function (e) {
        var n = this.tn.peek();
        if ('"' === n || "'" === n) {
          return this._readString();
        }
        this.tn.next();
        if (t.NUMBER.test(n)) {
          return c(n);
        }
        if (t.BOOL.test(n)) {
          return "true" === n.toLowerCase();
        }
        if (e && t.TYPEREF.test(n)) {
          return n;
        }
        throw Error("illegal value: " + n);
      };
      a._parseOption = function (e, n) {
        var i = this.tn.next();
        var o = false;
        if ("(" === i) {
          o = true;
          i = this.tn.next();
        }
        if (!t.TYPEREF.test(i)) {
          throw Error("illegal option name: " + i);
        }
        var r = i;
        if (o) {
          this.tn.skip(")");
          r = "(" + r + ")";
          i = this.tn.peek();
          if (t.FQTYPEREF.test(i)) {
            r += i;
            this.tn.next();
          }
        }
        this.tn.skip("=");
        this._parseOptionValue(e, r);
        n || this.tn.skip(";");
      };
      a._parseOptionValue = function (e, n) {
        var i = this.tn.peek();
        if ("{" !== i) {
          l(e.options, n, this._readValue(true));
        } else {
          for (this.tn.skip("{"); "}" !== (i = this.tn.next());) {
            if (!t.NAME.test(i)) {
              throw Error("illegal option name: " + n + "." + i);
            }
            if (this.tn.omit(":")) {
              l(e.options, n + "." + i, this._readValue(true));
            } else {
              this._parseOptionValue(e, n + "." + i);
            }
          }
        }
      };
      a._parseService = function (e) {
        var n = this.tn.next();
        if (!t.NAME.test(n)) {
          throw Error("illegal service name at line " + this.tn.line + ": " + n);
        }
        var i = {
          name: n,
          rpc: {},
          options: {}
        };
        for (this.tn.skip("{"); "}" !== (n = this.tn.next());) {
          if ("option" === n) {
            this._parseOption(i);
          } else {
            if ("rpc" !== n) {
              throw Error("illegal service token: " + n);
            }
            this._parseServiceRPC(i);
          }
        }
        this.tn.omit(";");
        e.services.push(i);
      };
      a._parseServiceRPC = function (e) {
        var n = this.tn.next();
        if (!t.NAME.test(n)) {
          throw Error("illegal rpc service method name: " + n);
        }
        var i = n;
        var o = {
          request: null,
          response: null,
          request_stream: false,
          response_stream: false,
          options: {}
        };
        this.tn.skip("(");
        if ("stream" === (n = this.tn.next()).toLowerCase()) {
          o.request_stream = true;
          n = this.tn.next();
        }
        if (!t.TYPEREF.test(n)) {
          throw Error("illegal rpc service request type: " + n);
        }
        o.request = n;
        this.tn.skip(")");
        if ("returns" !== (n = this.tn.next()).toLowerCase()) {
          throw Error("illegal rpc service request type delimiter: " + n);
        }
        this.tn.skip("(");
        if ("stream" === (n = this.tn.next()).toLowerCase()) {
          o.response_stream = true;
          n = this.tn.next();
        }
        o.response = n;
        this.tn.skip(")");
        if ("{" === (n = this.tn.peek())) {
          for (this.tn.next(); "}" !== (n = this.tn.next());) {
            if ("option" !== n) {
              throw Error("illegal rpc service token: " + n);
            }
            this._parseOption(o);
          }
          this.tn.omit(";");
        } else {
          this.tn.skip(";");
        }
        undefined === e.rpc && (e.rpc = {});
        e.rpc[i] = o;
      };
      a._parseMessage = function (e, n) {
        var i = !!n;
        var o = this.tn.next();
        var r = {
          name: "",
          fields: [],
          enums: [],
          messages: [],
          options: {},
          services: [],
          oneofs: {}
        };
        if (!t.NAME.test(o)) {
          throw Error("illegal " + (i ? "group" : "message") + " name: " + o);
        }
        r.name = o;
        if (i) {
          this.tn.skip("=");
          n.id = s(this.tn.next());
          r.isGroup = true;
        }
        "[" === (o = this.tn.peek()) && n && this._parseFieldOptions(n);
        for (this.tn.skip("{"); "}" !== (o = this.tn.next());) {
          if (t.RULE.test(o)) {
            this._parseMessageField(r, o);
          } else if ("oneof" === o) {
            this._parseMessageOneOf(r);
          } else if ("enum" === o) {
            this._parseEnum(r);
          } else if ("message" === o) {
            this._parseMessage(r);
          } else if ("option" === o) {
            this._parseOption(r);
          } else if ("service" === o) {
            this._parseService(r);
          } else if ("extensions" === o) {
            if (r.hasOwnProperty("extensions")) {
              r.extensions = r.extensions.concat(this._parseExtensionRanges());
            } else {
              r.extensions = this._parseExtensionRanges();
            }
          } else if ("reserved" === o) {
            this._parseIgnored();
          } else if ("extend" === o) {
            this._parseExtend(r);
          } else {
            if (!t.TYPEREF.test(o)) {
              throw Error("illegal message token: " + o);
            }
            if (!this.proto3) {
              throw Error("illegal field rule: " + o);
            }
            this._parseMessageField(r, "optional", o);
          }
        }
        this.tn.omit(";");
        e.messages.push(r);
        return r;
      };
      a._parseIgnored = function () {
        for (; ";" !== this.tn.peek();) {
          this.tn.next();
        }
        this.tn.skip(";");
      };
      a._parseMessageField = function (e, n, i) {
        if (!t.RULE.test(n)) {
          throw Error("illegal message field rule: " + n);
        }
        var o;
        var r = {
          rule: n,
          type: "",
          name: "",
          options: {},
          id: 0
        };
        if ("map" === n) {
          if (i) {
            throw Error("illegal type: " + i);
          }
          this.tn.skip("<");
          o = this.tn.next();
          if (!t.TYPE.test(o) && !t.TYPEREF.test(o)) {
            throw Error("illegal message field type: " + o);
          }
          r.keytype = o;
          this.tn.skip(",");
          o = this.tn.next();
          if (!t.TYPE.test(o) && !t.TYPEREF.test(o)) {
            throw Error("illegal message field: " + o);
          }
          r.type = o;
          this.tn.skip(">");
          o = this.tn.next();
          if (!t.NAME.test(o)) {
            throw Error("illegal message field name: " + o);
          }
          r.name = o;
          this.tn.skip("=");
          r.id = s(this.tn.next());
          "[" === (o = this.tn.peek()) && this._parseFieldOptions(r);
          this.tn.skip(";");
        } else if ("group" === (i = undefined !== i ? i : this.tn.next())) {
          var a = this._parseMessage(e, r);
          if (!/^[A-Z]/.test(a.name)) {
            throw Error("illegal group name: " + a.name);
          }
          r.type = a.name;
          r.name = a.name.toLowerCase();
          this.tn.omit(";");
        } else {
          if (!t.TYPE.test(i) && !t.TYPEREF.test(i)) {
            throw Error("illegal message field type: " + i);
          }
          r.type = i;
          o = this.tn.next();
          if (!t.NAME.test(o)) {
            throw Error("illegal message field name: " + o);
          }
          r.name = o;
          this.tn.skip("=");
          r.id = s(this.tn.next());
          "[" === (o = this.tn.peek()) && this._parseFieldOptions(r);
          this.tn.skip(";");
        }
        e.fields.push(r);
        return r;
      };
      a._parseMessageOneOf = function (e) {
        var n = this.tn.next();
        if (!t.NAME.test(n)) {
          throw Error("illegal oneof name: " + n);
        }
        var i;
        var o = n;
        var r = [];
        for (this.tn.skip("{"); "}" !== (n = this.tn.next());) {
          (i = this._parseMessageField(e, "optional", n)).oneof = o;
          r.push(i.id);
        }
        this.tn.omit(";");
        e.oneofs[o] = r;
      };
      a._parseFieldOptions = function (e) {
        this.tn.skip("[");
        for (var t = true; "]" !== this.tn.peek();) {
          t || this.tn.skip(",");
          this._parseOption(e, true);
          t = false;
        }
        this.tn.next();
      };
      a._parseEnum = function (e) {
        var n = {
          name: "",
          values: [],
          options: {}
        };
        var i = this.tn.next();
        if (!t.NAME.test(i)) {
          throw Error("illegal name: " + i);
        }
        n.name = i;
        for (this.tn.skip("{"); "}" !== (i = this.tn.next());) {
          if ("option" === i) {
            this._parseOption(n);
          } else {
            if (!t.NAME.test(i)) {
              throw Error("illegal name: " + i);
            }
            this.tn.skip("=");
            var o = {
              name: i,
              id: s(this.tn.next(), true)
            };
            "[" === (i = this.tn.peek()) && this._parseFieldOptions({
              options: {}
            });
            this.tn.skip(";");
            n.values.push(o);
          }
        }
        this.tn.omit(";");
        e.enums.push(n);
      };
      a._parseExtensionRanges = function () {
        var t;
        var n;
        var i;
        var o = [];
        do {
          for (n = [];;) {
            switch (t = this.tn.next()) {
              case "min":
                i = e.ID_MIN;
                break;
              case "max":
                i = e.ID_MAX;
                break;
              default:
                i = c(t);
            }
            n.push(i);
            if (2 === n.length) {
              break;
            }
            if ("to" !== this.tn.peek()) {
              n.push(i);
              break;
            }
            this.tn.next();
          }
          o.push(n);
        } while (this.tn.omit(","));
        this.tn.skip(";");
        return o;
      };
      a._parseExtend = function (e) {
        var n = this.tn.next();
        if (!t.TYPEREF.test(n)) {
          throw Error("illegal extend reference: " + n);
        }
        var i = {
          ref: n,
          fields: []
        };
        for (this.tn.skip("{"); "}" !== (n = this.tn.next());) {
          if (t.RULE.test(n)) {
            this._parseMessageField(i, n);
          } else {
            if (!t.TYPEREF.test(n)) {
              throw Error("illegal extend token: " + n);
            }
            if (!this.proto3) {
              throw Error("illegal field rule: " + n);
            }
            this._parseMessageField(i, "optional", n);
          }
        }
        this.tn.omit(";");
        e.messages.push(i);
        return i;
      };
      a.toString = function () {
        return "Parser at line " + this.tn.line;
      };
      n.Parser = r;
      return n;
    }(o, o.Lang);
    o.Reflect = function (e) {
      var n = {};
      var i = function (e, t, n) {
        this.builder = e;
        this.parent = t;
        this.name = n;
        this.className;
      };
      var o = i.prototype;
      o.fqn = function () {
        var e = this.name;
        for (var t = this; null != (t = t.parent);) {
          e = t.name + "." + e;
        }
        return e;
      };
      o.toString = function (e) {
        return (e ? this.className + " " : "") + this.fqn();
      };
      o.build = function () {
        throw Error(this.toString(true) + " cannot be built directly");
      };
      n.T = i;
      var r = function (e, t, n, o, r) {
        i.call(this, e, t, n);
        this.className = "Namespace";
        this.children = [];
        this.options = o || {};
        this.syntax = r || "proto2";
      };
      var a = r.prototype = Object.create(i.prototype);
      a.getChildren = function (e) {
        if (null == (e = e || null)) {
          return this.children.slice();
        }
        var t = [];
        var n = 0;
        for (var i = this.children.length; n < i; ++n) {
          this.children[n] instanceof e && t.push(this.children[n]);
        }
        return t;
      };
      a.addChild = function (e) {
        var t;
        if (t = this.getChild(e.name)) {
          if (t instanceof h.Field && t.name !== t.originalName && null === this.getChild(t.originalName)) {
            t.name = t.originalName;
          } else {
            if (!(e instanceof h.Field && e.name !== e.originalName && null === this.getChild(e.originalName))) {
              throw Error("Duplicate name in namespace " + this.toString(true) + ": " + e.name);
            }
            e.name = e.originalName;
          }
        }
        this.children.push(e);
      };
      a.getChild = function (e) {
        var t = "number" == typeof e ? "id" : "name";
        var n = 0;
        for (var i = this.children.length; n < i; ++n) {
          if (this.children[n][t] === e) {
            return this.children[n];
          }
        }
        return null;
      };
      a.resolve = function (e, t) {
        var i;
        var o = "string" == typeof e ? e.split(".") : e;
        var r = this;
        var a = 0;
        if ("" === o[a]) {
          for (; null !== r.parent;) {
            r = r.parent;
          }
          a++;
        }
        do {
          do {
            if (!(r instanceof n.Namespace)) {
              r = null;
              break;
            }
            if (!(i = r.getChild(o[a])) || !(i instanceof n.T) || t && !(i instanceof n.Namespace)) {
              r = null;
              break;
            }
            r = i;
            a++;
          } while (a < o.length);
          if (null != r) {
            break;
          }
          if (null !== this.parent) {
            return this.parent.resolve(e, t);
          }
        } while (null != r);
        return r;
      };
      a.qn = function (e) {
        var t = [];
        var i = e;
        do {
          t.unshift(i.name);
          i = i.parent;
        } while (null !== i);
        for (var o = 1; o <= t.length; o++) {
          var r = t.slice(t.length - o);
          if (e === this.resolve(r, e instanceof n.Namespace)) {
            return r.join(".");
          }
        }
        return e.fqn();
      };
      a.build = function () {
        var e;
        var t = {};
        var n = this.children;
        var i = 0;
        for (var o = n.length; i < o; ++i) {
          (e = n[i]) instanceof r && (t[e.name] = e.build());
        }
        Object.defineProperty && Object.defineProperty(t, "$options", {
          value: this.buildOpt()
        });
        return t;
      };
      a.buildOpt = function () {
        var e = {};
        var t = Object.keys(this.options);
        var n = 0;
        for (var i = t.length; n < i; ++n) {
          var o = t[n];
          var r = this.options[t[n]];
          e[o] = r;
        }
        return e;
      };
      a.getOption = function (e) {
        if (undefined === e) {
          return this.options;
        } else if (undefined !== this.options[e]) {
          return this.options[e];
        } else {
          return null;
        }
      };
      n.Namespace = r;
      var s = function (t, n, i, o, r) {
        this.type = t;
        this.resolvedType = n;
        this.isMapKey = i;
        this.syntax = o;
        this.name = r;
        if (i && e.MAP_KEY_TYPES.indexOf(t) < 0) {
          throw Error("Invalid map key type: " + t.name);
        }
      };
      var c = s.prototype;
      function l(t, n) {
        if (t && "number" == typeof t.low && "number" == typeof t.high && "boolean" == typeof t.unsigned && t.low == t.low && t.high == t.high) {
          return new e.Long(t.low, t.high, undefined === n ? t.unsigned : n);
        }
        if ("string" == typeof t) {
          return e.Long.fromString(t, n || false, 10);
        }
        if ("number" == typeof t) {
          return e.Long.fromNumber(t, n || false);
        }
        throw Error("not convertible to Long");
      }
      s.defaultFieldValue = function (n) {
        "string" == typeof n && (n = e.TYPES[n]);
        if (undefined === n.defaultValue) {
          throw Error("default value for type " + n.name + " is not supported");
        }
        if (n == e.TYPES.bytes) {
          return new t(0);
        } else {
          return n.defaultValue;
        }
      };
      c.toString = function () {
        return (this.name || "") + (this.isMapKey ? "map" : "value") + " element";
      };
      c.verifyValue = function (n) {
        var i = this;
        function o(e, t) {
          throw Error("Illegal value for " + i.toString(true) + " of type " + i.type.name + ": " + e + " (" + t + ")");
        }
        switch (this.type) {
          case e.TYPES.int32:
          case e.TYPES.sint32:
          case e.TYPES.sfixed32:
            ("number" != typeof n || n == n && n % 1 != 0) && o(typeof n, "not an integer");
            if (n > 4294967295) {
              return 0 | n;
            } else {
              return n;
            }
          case e.TYPES.uint32:
          case e.TYPES.fixed32:
            ("number" != typeof n || n == n && n % 1 != 0) && o(typeof n, "not an integer");
            if (n < 0) {
              return n >>> 0;
            } else {
              return n;
            }
          case e.TYPES.int64:
          case e.TYPES.sint64:
          case e.TYPES.sfixed64:
            if (e.Long) {
              try {
                return l(n, false);
              } catch (c) {
                o(typeof n, c.message);
              }
            } else {
              o(typeof n, "requires Long.js");
            }
          case e.TYPES.uint64:
          case e.TYPES.fixed64:
            if (e.Long) {
              try {
                return l(n, true);
              } catch (c) {
                o(typeof n, c.message);
              }
            } else {
              o(typeof n, "requires Long.js");
            }
          case e.TYPES.bool:
            "boolean" != typeof n && o(typeof n, "not a boolean");
            return n;
          case e.TYPES.float:
          case e.TYPES.double:
            "number" != typeof n && o(typeof n, "not a number");
            return n;
          case e.TYPES.string:
            "string" == typeof n || n && n instanceof String || o(typeof n, "not a string");
            return "" + n;
          case e.TYPES.bytes:
            if (t.isByteBuffer(n)) {
              return n;
            } else {
              return t.wrap(n, "base64");
            }
          case e.TYPES.enum:
            var r = this.resolvedType.getChildren(e.Reflect.Enum.Value);
            for (s = 0; s < r.length; s++) {
              if (r[s].name == n) {
                return r[s].id;
              }
              if (r[s].id == n) {
                return r[s].id;
              }
            }
            if ("proto3" === this.syntax) {
              ("number" != typeof n || n == n && n % 1 != 0) && o(typeof n, "not an integer");
              (n > 4294967295 || n < 0) && o(typeof n, "not in range for uint32");
              return n;
            }
            o(n, "not a valid enum value");
          case e.TYPES.group:
          case e.TYPES.message:
            n && "object" == typeof n || o(typeof n, "object expected");
            if (n instanceof this.resolvedType.clazz) {
              return n;
            }
            if (n instanceof e.Builder.Message) {
              var a = {};
              for (var s in n) {
                n.hasOwnProperty(s) && (a[s] = n[s]);
              }
              n = a;
            }
            return new this.resolvedType.clazz(n);
        }
        throw Error("[INTERNAL] Illegal value for " + this.toString(true) + ": " + n + " (undefined type " + this.type + ")");
      };
      c.calculateLength = function (n, i) {
        if (null === i) {
          return 0;
        }
        var o;
        switch (this.type) {
          case e.TYPES.int32:
            if (i < 0) {
              return t.calculateVarint64(i);
            } else {
              return t.calculateVarint32(i);
            }
          case e.TYPES.uint32:
            return t.calculateVarint32(i);
          case e.TYPES.sint32:
            return t.calculateVarint32(t.zigZagEncode32(i));
          case e.TYPES.fixed32:
          case e.TYPES.sfixed32:
          case e.TYPES.float:
            return 4;
          case e.TYPES.int64:
          case e.TYPES.uint64:
            return t.calculateVarint64(i);
          case e.TYPES.sint64:
            return t.calculateVarint64(t.zigZagEncode64(i));
          case e.TYPES.fixed64:
          case e.TYPES.sfixed64:
            return 8;
          case e.TYPES.bool:
            return 1;
          case e.TYPES.enum:
            return t.calculateVarint32(i);
          case e.TYPES.double:
            return 8;
          case e.TYPES.string:
            o = t.calculateUTF8Bytes(i);
            return t.calculateVarint32(o) + o;
          case e.TYPES.bytes:
            if (i.remaining() < 0) {
              throw Error("Illegal value for " + this.toString(true) + ": " + i.remaining() + " bytes remaining");
            }
            return t.calculateVarint32(i.remaining()) + i.remaining();
          case e.TYPES.message:
            o = this.resolvedType.calculate(i);
            return t.calculateVarint32(o) + o;
          case e.TYPES.group:
            return (o = this.resolvedType.calculate(i)) + t.calculateVarint32(n << 3 | e.WIRE_TYPES.ENDGROUP);
        }
        throw Error("[INTERNAL] Illegal value to encode in " + this.toString(true) + ": " + i + " (unknown type)");
      };
      c.encodeValue = function (n, i, o) {
        if (null === i) {
          return o;
        }
        switch (this.type) {
          case e.TYPES.int32:
            if (i < 0) {
              o.writeVarint64(i);
            } else {
              o.writeVarint32(i);
            }
            break;
          case e.TYPES.uint32:
            o.writeVarint32(i);
            break;
          case e.TYPES.sint32:
            o.writeVarint32ZigZag(i);
            break;
          case e.TYPES.fixed32:
            o.writeUint32(i);
            break;
          case e.TYPES.sfixed32:
            o.writeInt32(i);
            break;
          case e.TYPES.int64:
          case e.TYPES.uint64:
            o.writeVarint64(i);
            break;
          case e.TYPES.sint64:
            o.writeVarint64ZigZag(i);
            break;
          case e.TYPES.fixed64:
            o.writeUint64(i);
            break;
          case e.TYPES.sfixed64:
            o.writeInt64(i);
            break;
          case e.TYPES.bool:
            if ("string" == typeof i) {
              o.writeVarint32("false" === i.toLowerCase() ? 0 : !!i);
            } else {
              o.writeVarint32(i ? 1 : 0);
            }
            break;
          case e.TYPES.enum:
            o.writeVarint32(i);
            break;
          case e.TYPES.float:
            o.writeFloat32(i);
            break;
          case e.TYPES.double:
            o.writeFloat64(i);
            break;
          case e.TYPES.string:
            o.writeVString(i);
            break;
          case e.TYPES.bytes:
            if (i.remaining() < 0) {
              throw Error("Illegal value for " + this.toString(true) + ": " + i.remaining() + " bytes remaining");
            }
            var r = i.offset;
            o.writeVarint32(i.remaining());
            o.append(i);
            i.offset = r;
            break;
          case e.TYPES.message:
            var a = new t().LE();
            this.resolvedType.encode(i, a);
            o.writeVarint32(a.offset);
            o.append(a.flip());
            break;
          case e.TYPES.group:
            this.resolvedType.encode(i, o);
            o.writeVarint32(n << 3 | e.WIRE_TYPES.ENDGROUP);
            break;
          default:
            throw Error("[INTERNAL] Illegal value to encode in " + this.toString(true) + ": " + i + " (unknown type)");
        }
        return o;
      };
      c.decode = function (t, n, i) {
        if (n != this.type.wireType) {
          throw Error("Unexpected wire type for element");
        }
        var o;
        var r;
        switch (this.type) {
          case e.TYPES.int32:
            return 0 | t.readVarint32();
          case e.TYPES.uint32:
            return t.readVarint32() >>> 0;
          case e.TYPES.sint32:
            return 0 | t.readVarint32ZigZag();
          case e.TYPES.fixed32:
            return t.readUint32() >>> 0;
          case e.TYPES.sfixed32:
            return 0 | t.readInt32();
          case e.TYPES.int64:
            return t.readVarint64();
          case e.TYPES.uint64:
            return t.readVarint64().toUnsigned();
          case e.TYPES.sint64:
            return t.readVarint64ZigZag();
          case e.TYPES.fixed64:
            return t.readUint64();
          case e.TYPES.sfixed64:
            return t.readInt64();
          case e.TYPES.bool:
            return !!t.readVarint32();
          case e.TYPES.enum:
            return t.readVarint32();
          case e.TYPES.float:
            return t.readFloat();
          case e.TYPES.double:
            return t.readDouble();
          case e.TYPES.string:
            return t.readVString();
          case e.TYPES.bytes:
            r = t.readVarint32();
            if (t.remaining() < r) {
              throw Error("Illegal number of bytes for " + this.toString(true) + ": " + r + " required but got only " + t.remaining());
            }
            (o = t.clone()).limit = o.offset + r;
            t.offset += r;
            return o;
          case e.TYPES.message:
            r = t.readVarint32();
            return this.resolvedType.decode(t, r);
          case e.TYPES.group:
            return this.resolvedType.decode(t, -1, i);
        }
        throw Error("[INTERNAL] Illegal decode type");
      };
      c.valueFromString = function (n) {
        if (!this.isMapKey) {
          throw Error("valueFromString() called on non-map-key element");
        }
        switch (this.type) {
          case e.TYPES.int32:
          case e.TYPES.sint32:
          case e.TYPES.sfixed32:
          case e.TYPES.uint32:
          case e.TYPES.fixed32:
            return this.verifyValue(parseInt(n));
          case e.TYPES.int64:
          case e.TYPES.sint64:
          case e.TYPES.sfixed64:
          case e.TYPES.uint64:
          case e.TYPES.fixed64:
            return this.verifyValue(n);
          case e.TYPES.bool:
            return "true" === n;
          case e.TYPES.string:
            return this.verifyValue(n);
          case e.TYPES.bytes:
            return t.fromBinary(n);
        }
      };
      c.valueToString = function (t) {
        if (!this.isMapKey) {
          throw Error("valueToString() called on non-map-key element");
        }
        if (this.type === e.TYPES.bytes) {
          return t.toString("binary");
        } else {
          return t.toString();
        }
      };
      n.Element = s;
      var h = function (e, t, n, i, o, a) {
        r.call(this, e, t, n, i, a);
        this.className = "Message";
        this.extensions = undefined;
        this.clazz = null;
        this.isGroup = !!o;
        this._fields = null;
        this._fieldsById = null;
        this._fieldsByName = null;
      };
      var u = h.prototype = Object.create(r.prototype);
      function f(t, n) {
        var i = n.readVarint32();
        var o = 7 & i;
        var r = i >>> 3;
        switch (o) {
          case e.WIRE_TYPES.VARINT:
            do {
              i = n.readUint8();
            } while (128 == (128 & i));
            break;
          case e.WIRE_TYPES.BITS64:
            n.offset += 8;
            break;
          case e.WIRE_TYPES.LDELIM:
            i = n.readVarint32();
            n.offset += i;
            break;
          case e.WIRE_TYPES.STARTGROUP:
            f(r, n);
            break;
          case e.WIRE_TYPES.ENDGROUP:
            if (r === t) {
              return false;
            }
            throw Error("Illegal GROUPEND after unknown group: " + r + " (" + t + " expected)");
          case e.WIRE_TYPES.BITS32:
            n.offset += 4;
            break;
          default:
            throw Error("Illegal wire type in unknown group " + t + ": " + o);
        }
        return true;
      }
      u.build = function (n) {
        if (this.clazz && !n) {
          return this.clazz;
        }
        var i = function (e, n) {
          var i = n.getChildren(e.Reflect.Message.Field);
          var o = n.getChildren(e.Reflect.Message.OneOf);
          var r = function r(a) {
            e.Builder.Message.call(this);
            var s = 0;
            for (var c = o.length; s < c; ++s) {
              this[o[s].name] = null;
            }
            s = 0;
            for (c = i.length; s < c; ++s) {
              var l = i[s];
              this[l.name] = l.repeated ? [] : l.map ? new e.Map(l) : null;
              !l.required && "proto3" !== n.syntax || null === l.defaultValue || (this[l.name] = l.defaultValue);
            }
            var h;
            if (arguments.length > 0) {
              if (1 !== arguments.length || null === a || "object" != typeof a || !("function" != typeof a.encode || a instanceof r) || Array.isArray(a) || a instanceof e.Map || t.isByteBuffer(a) || a instanceof ArrayBuffer || e.Long && a instanceof e.Long) {
                s = 0;
                for (c = arguments.length; s < c; ++s) {
                  undefined !== (h = arguments[s]) && this.$set(i[s].name, h);
                }
              } else {
                this.$set(a);
              }
            }
          };
          var a = r.prototype = Object.create(e.Builder.Message.prototype);
          a.add = function (t, i, o) {
            var r = n._fieldsByName[t];
            if (!o) {
              if (!r) {
                throw Error(this + "#" + t + " is undefined");
              }
              if (!(r instanceof e.Reflect.Message.Field)) {
                throw Error(this + "#" + t + " is not a field: " + r.toString(true));
              }
              if (!r.repeated) {
                throw Error(this + "#" + t + " is not a repeated field");
              }
              i = r.verifyValue(i, true);
            }
            null === this[t] && (this[t] = []);
            this[t].push(i);
            return this;
          };
          a.$add = a.add;
          a.set = function (t, i, o) {
            if (t && "object" == typeof t) {
              o = i;
              for (var r in t) {
                t.hasOwnProperty(r) && undefined !== (i = t[r]) && undefined === n._oneofsByName[r] && this.$set(r, i, o);
              }
              return this;
            }
            var a = n._fieldsByName[t];
            if (o) {
              this[t] = i;
            } else {
              if (!a) {
                throw Error(this + "#" + t + " is not a field: undefined");
              }
              if (!(a instanceof e.Reflect.Message.Field)) {
                throw Error(this + "#" + t + " is not a field: " + a.toString(true));
              }
              this[a.name] = i = a.verifyValue(i);
            }
            if (a && a.oneof) {
              var s = this[a.oneof.name];
              if (null !== i) {
                null !== s && s !== a.name && (this[s] = null);
                this[a.oneof.name] = a.name;
              } else {
                s === t && (this[a.oneof.name] = null);
              }
            }
            return this;
          };
          a.$set = a.set;
          a.get = function (t, i) {
            if (i) {
              return this[t];
            }
            var o = n._fieldsByName[t];
            if (!(o && o instanceof e.Reflect.Message.Field)) {
              throw Error(this + "#" + t + " is not a field: undefined");
            }
            if (!(o instanceof e.Reflect.Message.Field)) {
              throw Error(this + "#" + t + " is not a field: " + o.toString(true));
            }
            return this[o.name];
          };
          a.$get = a.get;
          for (var s = 0; s < i.length; s++) {
            var c = i[s];
            c instanceof e.Reflect.Message.ExtensionField || n.builder.options.populateAccessors && function (e) {
              var t = e.originalName.replace(/(_[a-zA-Z])/g, function (e) {
                return e.toUpperCase().replace("_", "");
              });
              t = t.substring(0, 1).toUpperCase() + t.substring(1);
              var i = e.originalName.replace(/([A-Z])/g, function (e) {
                return "_" + e;
              });
              var o = function (t, n) {
                this[e.name] = n ? t : e.verifyValue(t);
                return this;
              };
              var r = function () {
                return this[e.name];
              };
              null === n.getChild("set" + t) && (a["set" + t] = o);
              null === n.getChild("set_" + i) && (a["set_" + i] = o);
              null === n.getChild("get" + t) && (a["get" + t] = r);
              null === n.getChild("get_" + i) && (a["get_" + i] = r);
            }(c);
          }
          function l(n, i, o, r) {
            if (null === n || "object" != typeof n) {
              if (r && r instanceof e.Reflect.Enum) {
                var a = e.Reflect.Enum.getName(r.object, n);
                if (null !== a) {
                  return a;
                }
              }
              return n;
            }
            if (t.isByteBuffer(n)) {
              if (i) {
                return n.toBase64();
              } else {
                return n.toBuffer();
              }
            }
            if (e.Long.isLong(n)) {
              if (o) {
                return n.toString();
              } else {
                return e.Long.fromValue(n);
              }
            }
            var s;
            if (Array.isArray(n)) {
              s = [];
              n.forEach(function (e, t) {
                s[t] = l(e, i, o, r);
              });
              return s;
            }
            s = {};
            if (n instanceof e.Map) {
              var c = n.entries();
              for (var h = c.next(); !h.done; h = c.next()) {
                s[n.keyElem.valueToString(h.value[0])] = l(h.value[1], i, o, n.valueElem.resolvedType);
              }
              return s;
            }
            var u = n.$type;
            var f = undefined;
            for (var p in n) {
              if (n.hasOwnProperty(p)) {
                if (u && (f = u.getChild(p))) {
                  s[p] = l(n[p], i, o, f.resolvedType);
                } else {
                  s[p] = l(n[p], i, o);
                }
              }
            }
            return s;
          }
          a.encode = function (e, i) {
            if ("boolean" == typeof e) {
              i = e;
              e = undefined;
            }
            var o = false;
            if (!e) {
              e = new t();
              o = true;
            }
            var r = e.littleEndian;
            try {
              n.encode(this, e.LE(), i);
              return (o ? e.flip() : e).LE(r);
            } catch (a) {
              throw e.LE(r), a;
            }
          };
          r.encode = function (e, t, n) {
            return new r(e).encode(t, n);
          };
          a.calculate = function () {
            return n.calculate(this);
          };
          a.encodeDelimited = function (e, i) {
            var o = false;
            if (!e) {
              e = new t();
              o = true;
            }
            var r = new t().LE();
            n.encode(this, r, i).flip();
            e.writeVarint32(r.remaining());
            e.append(r);
            if (o) {
              return e.flip();
            } else {
              return e;
            }
          };
          a.encodeAB = function () {
            try {
              return this.encode().toArrayBuffer();
            } catch (e) {
              throw e.encoded && (e.encoded = e.encoded.toArrayBuffer()), e;
            }
          };
          a.toArrayBuffer = a.encodeAB;
          a.encodeNB = function () {
            try {
              return this.encode().toBuffer();
            } catch (e) {
              throw e.encoded && (e.encoded = e.encoded.toBuffer()), e;
            }
          };
          a.toBuffer = a.encodeNB;
          a.encode64 = function () {
            try {
              return this.encode().toBase64();
            } catch (e) {
              throw e.encoded && (e.encoded = e.encoded.toBase64()), e;
            }
          };
          a.toBase64 = a.encode64;
          a.encodeHex = function () {
            try {
              return this.encode().toHex();
            } catch (e) {
              throw e.encoded && (e.encoded = e.encoded.toHex()), e;
            }
          };
          a.toHex = a.encodeHex;
          a.toRaw = function (e, t) {
            return l(this, !!e, !!t, this.$type);
          };
          a.encodeJSON = function () {
            return JSON.stringify(l(this, true, true, this.$type));
          };
          r.decode = function (e, i, o) {
            if ("string" == typeof i) {
              o = i;
              i = -1;
            }
            if ("string" == typeof e) {
              e = t.wrap(e, o || "base64");
            } else {
              t.isByteBuffer(e) || (e = t.wrap(e));
            }
            var r = e.littleEndian;
            try {
              var a = n.decode(e.LE(), i);
              e.LE(r);
              return a;
            } catch (s) {
              throw e.LE(r), s;
            }
          };
          r.decodeDelimited = function (e, i) {
            if ("string" == typeof e) {
              e = t.wrap(e, i || "base64");
            } else {
              t.isByteBuffer(e) || (e = t.wrap(e));
            }
            if (e.remaining() < 1) {
              return null;
            }
            var o = e.offset;
            var r = e.readVarint32();
            if (e.remaining() < r) {
              e.offset = o;
              return null;
            }
            try {
              var a = n.decode(e.slice(e.offset, e.offset + r).LE());
              e.offset += r;
              return a;
            } catch (s) {
              throw e.offset += r, s;
            }
          };
          r.decode64 = function (e) {
            return r.decode(e, "base64");
          };
          r.decodeHex = function (e) {
            return r.decode(e, "hex");
          };
          r.decodeJSON = function (e) {
            return new r(JSON.parse(e));
          };
          a.toString = function () {
            return n.toString();
          };
          if (Object.defineProperty) {
            Object.defineProperty(r, "$options", {
              value: n.buildOpt()
            });
            Object.defineProperty(a, "$options", {
              value: r.$options
            });
            Object.defineProperty(r, "$type", {
              value: n
            });
            Object.defineProperty(a, "$type", {
              value: n
            });
          }
          return r;
        }(e, this);
        this._fields = [];
        this._fieldsById = {};
        this._fieldsByName = {};
        this._oneofsByName = {};
        var o;
        var r = 0;
        for (var a = this.children.length; r < a; r++) {
          if ((o = this.children[r]) instanceof y || o instanceof h || o instanceof b) {
            if (i.hasOwnProperty(o.name)) {
              throw Error("Illegal reflect child of " + this.toString(true) + ": " + o.toString(true) + " cannot override static property '" + o.name + "'");
            }
            i[o.name] = o.build();
          } else if (o instanceof h.Field) {
            o.build();
            this._fields.push(o);
            this._fieldsById[o.id] = o;
            this._fieldsByName[o.name] = o;
          } else if (o instanceof h.OneOf) {
            this._oneofsByName[o.name] = o;
          } else if (!(o instanceof h.OneOf || o instanceof m)) {
            throw Error("Illegal reflect child of " + this.toString(true) + ": " + this.children[r].toString(true));
          }
        }
        return this.clazz = i;
      };
      u.encode = function (e, t, n) {
        var i;
        var o;
        var r = null;
        var a = 0;
        for (var s = this._fields.length; a < s; ++a) {
          o = e[(i = this._fields[a]).name];
          if (i.required && null === o) {
            null === r && (r = i);
          } else {
            i.encode(n ? o : i.verifyValue(o), t, e);
          }
        }
        if (null !== r) {
          var c = Error("Missing at least one required field for " + this.toString(true) + ": " + r);
          throw c.encoded = t, c;
        }
        return t;
      };
      u.calculate = function (e) {
        var t;
        var n;
        var i = 0;
        var o = 0;
        for (var r = this._fields.length; o < r; ++o) {
          n = e[(t = this._fields[o]).name];
          if (t.required && null === n) {
            throw Error("Missing at least one required field for " + this.toString(true) + ": " + t);
          }
          i += t.calculate(n, e);
        }
        return i;
      };
      u.decode = function (t, n, i) {
        "number" != typeof n && (n = -1);
        var o;
        var r;
        var a;
        var s;
        var c = t.offset;
        for (var l = new this.clazz(); t.offset < c + n || -1 === n && t.remaining() > 0;) {
          a = (o = t.readVarint32()) >>> 3;
          if ((r = 7 & o) === e.WIRE_TYPES.ENDGROUP) {
            if (a !== i) {
              throw Error("Illegal group end indicator for " + this.toString(true) + ": " + a + " (" + (i ? i + " expected" : "not a group") + ")");
            }
            break;
          }
          if (s = this._fieldsById[a]) {
            if (s.repeated && !s.options.packed) {
              l[s.name].push(s.decode(r, t));
            } else if (s.map) {
              var h = s.decode(r, t);
              l[s.name].set(h[0], h[1]);
            } else {
              l[s.name] = s.decode(r, t);
              if (s.oneof) {
                var u = l[s.oneof.name];
                null !== u && u !== s.name && (l[u] = null);
                l[s.oneof.name] = s.name;
              }
            }
          } else {
            switch (r) {
              case e.WIRE_TYPES.VARINT:
                t.readVarint32();
                break;
              case e.WIRE_TYPES.BITS32:
                t.offset += 4;
                break;
              case e.WIRE_TYPES.BITS64:
                t.offset += 8;
                break;
              case e.WIRE_TYPES.LDELIM:
                var p = t.readVarint32();
                t.offset += p;
                break;
              case e.WIRE_TYPES.STARTGROUP:
                for (; f(a, t);) {
                  ;
                }
                break;
              default:
                throw Error("Illegal wire type for unknown field " + a + " in " + this.toString(true) + "#decode: " + r);
            }
          }
        }
        var d = 0;
        for (var g = this._fields.length; d < g; ++d) {
          if (null === l[(s = this._fields[d]).name]) {
            if ("proto3" === this.syntax) {
              l[s.name] = s.defaultValue;
            } else {
              if (s.required) {
                var y = Error("Missing at least one required field for " + this.toString(true) + ": " + s.name);
                throw y.decoded = l, y;
              }
              e.populateDefaults && null !== s.defaultValue && (l[s.name] = s.defaultValue);
            }
          }
        }
        return l;
      };
      n.Message = h;
      var p = function (t, n, o, r, a, s, c, l, u, f) {
        i.call(this, t, n, s);
        this.className = "Message.Field";
        this.required = "required" === o;
        this.repeated = "repeated" === o;
        this.map = "map" === o;
        this.keyType = r || null;
        this.type = a;
        this.resolvedType = null;
        this.id = c;
        this.options = l || {};
        this.defaultValue = null;
        this.oneof = u || null;
        this.syntax = f || "proto2";
        this.originalName = this.name;
        this.element = null;
        this.keyElement = null;
        !this.builder.options.convertFieldsToCamelCase || this instanceof h.ExtensionField || (this.name = e.Util.toCamelCase(this.name));
      };
      var d = p.prototype = Object.create(i.prototype);
      d.build = function () {
        this.element = new s(this.type, this.resolvedType, false, this.syntax, this.name);
        this.map && (this.keyElement = new s(this.keyType, undefined, true, this.syntax, this.name));
        if ("proto3" !== this.syntax || this.repeated || this.map) {
          undefined !== this.options.default && (this.defaultValue = this.verifyValue(this.options.default));
        } else {
          this.defaultValue = s.defaultFieldValue(this.type);
        }
      };
      d.verifyValue = function (t, n) {
        n = n || false;
        var i;
        var o = this;
        function r(e, t) {
          throw Error("Illegal value for " + o.toString(true) + " of type " + o.type.name + ": " + e + " (" + t + ")");
        }
        if (null === t) {
          this.required && r(typeof t, "required");
          "proto3" === this.syntax && this.type !== e.TYPES.message && r(typeof t, "proto3 field without field presence cannot be null");
          return null;
        }
        if (this.repeated && !n) {
          Array.isArray(t) || (t = [t]);
          var a = [];
          for (i = 0; i < t.length; i++) {
            a.push(this.element.verifyValue(t[i]));
          }
          return a;
        }
        if (this.map && !n) {
          if (t instanceof e.Map) {
            return t;
          } else {
            t instanceof Object || r(typeof t, "expected ProtoBuf.Map or raw object for map field");
            return new e.Map(this, t);
          }
        } else {
          !this.repeated && Array.isArray(t) && r(typeof t, "no array expected");
          return this.element.verifyValue(t);
        }
      };
      d.hasWirePresence = function (t, n) {
        if ("proto3" !== this.syntax) {
          return null !== t;
        }
        if (this.oneof && n[this.oneof.name] === this.name) {
          return true;
        }
        switch (this.type) {
          case e.TYPES.int32:
          case e.TYPES.sint32:
          case e.TYPES.sfixed32:
          case e.TYPES.uint32:
          case e.TYPES.fixed32:
            return 0 !== t;
          case e.TYPES.int64:
          case e.TYPES.sint64:
          case e.TYPES.sfixed64:
          case e.TYPES.uint64:
          case e.TYPES.fixed64:
            return 0 !== t.low || 0 !== t.high;
          case e.TYPES.bool:
            return t;
          case e.TYPES.float:
          case e.TYPES.double:
            return 0 !== t;
          case e.TYPES.string:
            return t.length > 0;
          case e.TYPES.bytes:
            return t.remaining() > 0;
          case e.TYPES.enum:
            return 0 !== t;
          case e.TYPES.message:
            return null !== t;
          default:
            return true;
        }
      };
      d.encode = function (n, i, o) {
        if (null === this.type || "object" != typeof this.type) {
          throw Error("[INTERNAL] Unresolved type in " + this.toString(true) + ": " + this.type);
        }
        if (null === n || this.repeated && 0 == n.length) {
          return i;
        }
        try {
          var r;
          if (this.repeated) {
            if (this.options.packed && e.PACKABLE_WIRE_TYPES.indexOf(this.type.wireType) >= 0) {
              i.writeVarint32(this.id << 3 | e.WIRE_TYPES.LDELIM);
              i.ensureCapacity(i.offset += 1);
              var a = i.offset;
              for (r = 0; r < n.length; r++) {
                this.element.encodeValue(this.id, n[r], i);
              }
              var s = i.offset - a;
              var c = t.calculateVarint32(s);
              if (c > 1) {
                var l = i.slice(a, i.offset);
                a += c - 1;
                i.offset = a;
                i.append(l);
              }
              i.writeVarint32(s, a - c);
            } else {
              for (r = 0; r < n.length; r++) {
                i.writeVarint32(this.id << 3 | this.type.wireType);
                this.element.encodeValue(this.id, n[r], i);
              }
            }
          } else if (this.map) {
            n.forEach(function (n, o) {
              var r = t.calculateVarint32(8 | this.keyType.wireType) + this.keyElement.calculateLength(1, o) + t.calculateVarint32(16 | this.type.wireType) + this.element.calculateLength(2, n);
              i.writeVarint32(this.id << 3 | e.WIRE_TYPES.LDELIM);
              i.writeVarint32(r);
              i.writeVarint32(8 | this.keyType.wireType);
              this.keyElement.encodeValue(1, o, i);
              i.writeVarint32(16 | this.type.wireType);
              this.element.encodeValue(2, n, i);
            }, this);
          } else if (this.hasWirePresence(n, o)) {
            i.writeVarint32(this.id << 3 | this.type.wireType);
            this.element.encodeValue(this.id, n, i);
          }
        } catch (h) {
          throw Error("Illegal value for " + this.toString(true) + ": " + n + " (" + h + ")");
        }
        return i;
      };
      d.calculate = function (n, i) {
        n = this.verifyValue(n);
        if (null === this.type || "object" != typeof this.type) {
          throw Error("[INTERNAL] Unresolved type in " + this.toString(true) + ": " + this.type);
        }
        if (null === n || this.repeated && 0 == n.length) {
          return 0;
        }
        var o = 0;
        try {
          var r;
          var a;
          if (this.repeated) {
            if (this.options.packed && e.PACKABLE_WIRE_TYPES.indexOf(this.type.wireType) >= 0) {
              o += t.calculateVarint32(this.id << 3 | e.WIRE_TYPES.LDELIM);
              a = 0;
              for (r = 0; r < n.length; r++) {
                a += this.element.calculateLength(this.id, n[r]);
              }
              o += t.calculateVarint32(a);
              o += a;
            } else {
              for (r = 0; r < n.length; r++) {
                o += t.calculateVarint32(this.id << 3 | this.type.wireType);
                o += this.element.calculateLength(this.id, n[r]);
              }
            }
          } else if (this.map) {
            n.forEach(function (n, i) {
              var r = t.calculateVarint32(8 | this.keyType.wireType) + this.keyElement.calculateLength(1, i) + t.calculateVarint32(16 | this.type.wireType) + this.element.calculateLength(2, n);
              o += t.calculateVarint32(this.id << 3 | e.WIRE_TYPES.LDELIM);
              o += t.calculateVarint32(r);
              o += r;
            }, this);
          } else if (this.hasWirePresence(n, i)) {
            o += t.calculateVarint32(this.id << 3 | this.type.wireType);
            o += this.element.calculateLength(this.id, n);
          }
        } catch (s) {
          throw Error("Illegal value for " + this.toString(true) + ": " + n + " (" + s + ")");
        }
        return o;
      };
      d.decode = function (t, n, i) {
        var o;
        var r;
        if (!(!this.map && t == this.type.wireType || !i && this.repeated && this.options.packed && t == e.WIRE_TYPES.LDELIM || this.map && t == e.WIRE_TYPES.LDELIM)) {
          throw Error("Illegal wire type for field " + this.toString(true) + ": " + t + " (" + this.type.wireType + " expected)");
        }
        if (t == e.WIRE_TYPES.LDELIM && this.repeated && this.options.packed && e.PACKABLE_WIRE_TYPES.indexOf(this.type.wireType) >= 0 && !i) {
          r = n.readVarint32();
          r = n.offset + r;
          for (var a = []; n.offset < r;) {
            a.push(this.decode(this.type.wireType, n, true));
          }
          return a;
        }
        if (this.map) {
          var c = s.defaultFieldValue(this.keyType);
          o = s.defaultFieldValue(this.type);
          r = n.readVarint32();
          if (n.remaining() < r) {
            throw Error("Illegal number of bytes for " + this.toString(true) + ": " + r + " required but got only " + n.remaining());
          }
          var l = n.clone();
          l.limit = l.offset + r;
          for (n.offset += r; l.remaining() > 0;) {
            var h = l.readVarint32();
            t = 7 & h;
            var u = h >>> 3;
            if (1 === u) {
              c = this.keyElement.decode(l, t, u);
            } else {
              if (2 !== u) {
                throw Error("Unexpected tag in map field key/value submessage");
              }
              o = this.element.decode(l, t, u);
            }
          }
          return [c, o];
        }
        return this.element.decode(n, t, this.id);
      };
      n.Message.Field = p;
      var g = function (e, t, n, i, o, r, a) {
        p.call(this, e, t, n, null, i, o, r, a);
        this.extension;
      };
      g.prototype = Object.create(p.prototype);
      n.Message.ExtensionField = g;
      n.Message.OneOf = function (e, t, n) {
        i.call(this, e, t, n);
        this.fields = [];
      };
      var y = function (e, t, n, i, o) {
        r.call(this, e, t, n, i, o);
        this.className = "Enum";
        this.object = null;
      };
      y.getName = function (e, t) {
        var n;
        var i = Object.keys(e);
        for (var o = 0; o < i.length; ++o) {
          if (e[n = i[o]] === t) {
            return n;
          }
        }
        return null;
      };
      (y.prototype = Object.create(r.prototype)).build = function (t) {
        if (this.object && !t) {
          return this.object;
        }
        var n = new e.Builder.Enum();
        var i = this.getChildren(y.Value);
        var o = 0;
        for (var r = i.length; o < r; ++o) {
          n[i[o].name] = i[o].id;
        }
        Object.defineProperty && Object.defineProperty(n, "$options", {
          value: this.buildOpt(),
          enumerable: false
        });
        return this.object = n;
      };
      n.Enum = y;
      var v = function (e, t, n, o) {
        i.call(this, e, t, n);
        this.className = "Enum.Value";
        this.id = o;
      };
      v.prototype = Object.create(i.prototype);
      n.Enum.Value = v;
      var m = function (e, t, n, o) {
        i.call(this, e, t, n);
        this.field = o;
      };
      m.prototype = Object.create(i.prototype);
      n.Extension = m;
      var b = function (e, t, n, i) {
        r.call(this, e, t, n, i);
        this.className = "Service";
        this.clazz = null;
      };
      (b.prototype = Object.create(r.prototype)).build = function (n) {
        if (this.clazz && !n) {
          return this.clazz;
        } else {
          return this.clazz = function (e, n) {
            var i = function (t) {
              e.Builder.Service.call(this);
              this.rpcImpl = t || function (e, t, n) {
                setTimeout(n.bind(this, Error("Not implemented, see: https://github.com/dcodeIO/ProtoBuf.js/wiki/Services")), 0);
              };
            };
            var o = i.prototype = Object.create(e.Builder.Service.prototype);
            var r = n.getChildren(e.Reflect.Service.RPCMethod);
            for (var a = 0; a < r.length; a++) {
              (function (e) {
                o[e.name] = function (i, o) {
                  try {
                    try {
                      i = e.resolvedRequestType.clazz.decode(t.wrap(i));
                    } catch (r) {
                      if (!(r instanceof TypeError)) {
                        throw r;
                      }
                    }
                    if (null === i || "object" != typeof i) {
                      throw Error("Illegal arguments");
                    }
                    i instanceof e.resolvedRequestType.clazz || (i = new e.resolvedRequestType.clazz(i));
                    this.rpcImpl(e.fqn(), i, function (t, i) {
                      if (t) {
                        o(t);
                      } else {
                        null === i && (i = "");
                        try {
                          i = e.resolvedResponseType.clazz.decode(i);
                        } catch (r) {}
                        if (i && i instanceof e.resolvedResponseType.clazz) {
                          o(null, i);
                        } else {
                          o(Error("Illegal response type received in service method " + n.name + "#" + e.name));
                        }
                      }
                    });
                  } catch (r) {
                    setTimeout(o.bind(this, r), 0);
                  }
                };
                i[e.name] = function (t, n, o) {
                  new i(t)[e.name](n, o);
                };
                if (Object.defineProperty) {
                  Object.defineProperty(i[e.name], "$options", {
                    value: e.buildOpt()
                  });
                  Object.defineProperty(o[e.name], "$options", {
                    value: i[e.name].$options
                  });
                }
              })(r[a]);
            }
            if (Object.defineProperty) {
              Object.defineProperty(i, "$options", {
                value: n.buildOpt()
              });
              Object.defineProperty(o, "$options", {
                value: i.$options
              });
              Object.defineProperty(i, "$type", {
                value: n
              });
              Object.defineProperty(o, "$type", {
                value: n
              });
            }
            return i;
          }(e, this);
        }
      };
      n.Service = b;
      var _ = function (e, t, n, o) {
        i.call(this, e, t, n);
        this.className = "Service.Method";
        this.options = o || {};
      };
      (_.prototype = Object.create(i.prototype)).buildOpt = a.buildOpt;
      n.Service.Method = _;
      var C = function (e, t, n, i, o, r, a, s) {
        _.call(this, e, t, n, s);
        this.className = "Service.RPCMethod";
        this.requestName = i;
        this.responseName = o;
        this.requestStream = r;
        this.responseStream = a;
        this.resolvedRequestType = null;
        this.resolvedResponseType = null;
      };
      C.prototype = Object.create(_.prototype);
      n.Service.RPCMethod = C;
      return n;
    }(o);
    o.Builder = function (t, n, i) {
      var o = function (e) {
        this.ns = new i.Namespace(this, null, "");
        this.ptr = this.ns;
        this.resolved = false;
        this.result = null;
        this.files = {};
        this.importRoot = null;
        this.options = e || {};
      };
      var r = o.prototype;
      function a(e) {
        e.messages && e.messages.forEach(function (t) {
          t.syntax = e.syntax;
          a(t);
        });
        e.enums && e.enums.forEach(function (t) {
          t.syntax = e.syntax;
        });
      }
      o.isMessage = function (e) {
        return "string" == typeof e.name && undefined === e.values && undefined === e.rpc;
      };
      o.isMessageField = function (e) {
        return "string" == typeof e.rule && "string" == typeof e.name && "string" == typeof e.type && undefined !== e.id;
      };
      o.isEnum = function (e) {
        return "string" == typeof e.name && !(undefined === e.values || !Array.isArray(e.values) || 0 === e.values.length);
      };
      o.isService = function (e) {
        return !("string" != typeof e.name || "object" != typeof e.rpc || !e.rpc);
      };
      o.isExtend = function (e) {
        return "string" == typeof e.ref;
      };
      r.reset = function () {
        this.ptr = this.ns;
        return this;
      };
      r.define = function (e) {
        if ("string" != typeof e || !n.TYPEREF.test(e)) {
          throw Error("illegal namespace: " + e);
        }
        e.split(".").forEach(function (e) {
          var t = this.ptr.getChild(e);
          null === t && this.ptr.addChild(t = new i.Namespace(this, this.ptr, e));
          this.ptr = t;
        }, this);
        return this;
      };
      r.create = function (e) {
        if (!e) {
          return this;
        }
        if (Array.isArray(e)) {
          if (0 === e.length) {
            return this;
          }
          e = e.slice();
        } else {
          e = [e];
        }
        for (var n = [e]; n.length > 0;) {
          e = n.pop();
          if (!Array.isArray(e)) {
            throw Error("not a valid namespace: " + JSON.stringify(e));
          }
          for (; e.length > 0;) {
            var r = e.shift();
            if (o.isMessage(r)) {
              var a = new i.Message(this, this.ptr, r.name, r.options, r.isGroup, r.syntax);
              var s = {};
              r.oneofs && Object.keys(r.oneofs).forEach(function (e) {
                a.addChild(s[e] = new i.Message.OneOf(this, a, e));
              }, this);
              r.fields && r.fields.forEach(function (e) {
                if (null !== a.getChild(0 | e.id)) {
                  throw Error("duplicate or invalid field id in " + a.name + ": " + e.id);
                }
                if (e.options && "object" != typeof e.options) {
                  throw Error("illegal field options in " + a.name + "#" + e.name);
                }
                var t = null;
                if ("string" == typeof e.oneof && !(t = s[e.oneof])) {
                  throw Error("illegal oneof in " + a.name + "#" + e.name + ": " + e.oneof);
                }
                e = new i.Message.Field(this, a, e.rule, e.keytype, e.type, e.name, e.id, e.options, t, r.syntax);
                t && t.fields.push(e);
                a.addChild(e);
              }, this);
              var c = [];
              r.enums && r.enums.forEach(function (e) {
                c.push(e);
              });
              r.messages && r.messages.forEach(function (e) {
                c.push(e);
              });
              r.services && r.services.forEach(function (e) {
                c.push(e);
              });
              if (r.extensions) {
                if ("number" == typeof r.extensions[0]) {
                  a.extensions = [r.extensions];
                } else {
                  a.extensions = r.extensions;
                }
              }
              this.ptr.addChild(a);
              if (c.length > 0) {
                n.push(e);
                e = c;
                c = null;
                this.ptr = a;
                a = null;
                continue;
              }
              c = null;
            } else if (o.isEnum(r)) {
              a = new i.Enum(this, this.ptr, r.name, r.options, r.syntax);
              r.values.forEach(function (e) {
                a.addChild(new i.Enum.Value(this, a, e.name, e.id));
              }, this);
              this.ptr.addChild(a);
            } else if (o.isService(r)) {
              a = new i.Service(this, this.ptr, r.name, r.options);
              Object.keys(r.rpc).forEach(function (e) {
                var t = r.rpc[e];
                a.addChild(new i.Service.RPCMethod(this, a, e, t.request, t.response, !!t.request_stream, !!t.response_stream, t.options));
              }, this);
              this.ptr.addChild(a);
            } else {
              if (!o.isExtend(r)) {
                throw Error("not a valid definition: " + JSON.stringify(r));
              }
              if (a = this.ptr.resolve(r.ref, true)) {
                r.fields.forEach(function (e) {
                  if (null !== a.getChild(0 | e.id)) {
                    throw Error("duplicate extended field id in " + a.name + ": " + e.id);
                  }
                  if (a.extensions) {
                    var n = false;
                    a.extensions.forEach(function (t) {
                      e.id >= t[0] && e.id <= t[1] && (n = true);
                    });
                    if (!n) {
                      throw Error("illegal extended field id in " + a.name + ": " + e.id + " (not within valid ranges)");
                    }
                  }
                  var o = e.name;
                  this.options.convertFieldsToCamelCase && (o = t.Util.toCamelCase(o));
                  var r = new i.Message.ExtensionField(this, a, e.rule, e.type, this.ptr.fqn() + "." + o, e.id, e.options);
                  var s = new i.Extension(this, this.ptr, e.name, r);
                  r.extension = s;
                  this.ptr.addChild(s);
                  a.addChild(r);
                }, this);
              } else if (!/\.?google\.protobuf\./.test(r.ref)) {
                throw Error("extended message " + r.ref + " is not defined");
              }
            }
            r = null;
            a = null;
          }
          e = null;
          this.ptr = this.ptr.parent;
        }
        this.resolved = false;
        this.result = null;
        return this;
      };
      r.import = function (n, i) {
        var o = "/";
        if ("string" == typeof i) {
          t.Util.IS_NODE && (i = require("1").resolve(i));
          if (true === this.files[i]) {
            return this.reset();
          }
          this.files[i] = true;
        } else if ("object" == typeof i) {
          var r;
          var s = i.root;
          t.Util.IS_NODE && (s = require("1").resolve(s));
          (s.indexOf("\\") >= 0 || i.file.indexOf("\\") >= 0) && (o = "\\");
          r = t.Util.IS_NODE ? require("1").join(s, i.file) : s + o + i.file;
          if (true === this.files[r]) {
            return this.reset();
          }
          this.files[r] = true;
        }
        if (n.imports && n.imports.length > 0) {
          var c;
          var l = false;
          if ("object" == typeof i) {
            this.importRoot = i.root;
            l = true;
            c = this.importRoot;
            i = i.file;
            (c.indexOf("\\") >= 0 || i.indexOf("\\") >= 0) && (o = "\\");
          } else if ("string" == typeof i) {
            if (this.importRoot) {
              c = this.importRoot;
            } else if (i.indexOf("/") >= 0) {
              "" === (c = i.replace(/\/[^\/]*$/, "")) && (c = "/");
            } else if (i.indexOf("\\") >= 0) {
              c = i.replace(/\\[^\\]*$/, "");
              o = "\\";
            } else {
              c = ".";
            }
          } else {
            c = null;
          }
          for (var h = 0; h < n.imports.length; h++) {
            if ("string" == typeof n.imports[h]) {
              if (!c) {
                throw Error("cannot determine import root");
              }
              var u = n.imports[h];
              if ("google/protobuf/descriptor.proto" === u) {
                continue;
              }
              u = t.Util.IS_NODE ? require("1").join(c, u) : t.Util.cccVer >= 2.4 ? c + o + cc.path.mainFileName(u) : c + o + u;
              if (true === this.files[u]) {
                continue;
              }
              /\.proto$/i.test(u) && !t.DotProto && (u = u.replace(/\.proto$/, ".json"));
              var f = t.Util.fetch(u);
              if (null === f) {
                throw Error("failed to import '" + u + "' in '" + i + "': file not found");
              }
              if (/\.json$/i.test(u)) {
                this.import(JSON.parse(f + ""), u);
              } else {
                this.import(t.DotProto.Parser.parse(f), u);
              }
            } else if (i) {
              if (/\.(\w+)$/.test(i)) {
                this.import(n.imports[h], i.replace(/^(.+)\.(\w+)$/, function (e, t, n) {
                  return t + "_import" + h + "." + n;
                }));
              } else {
                this.import(n.imports[h], i + "_import" + h);
              }
            } else {
              this.import(n.imports[h]);
            }
          }
          l && (this.importRoot = null);
        }
        n.package && this.define(n.package);
        n.syntax && a(n);
        var p = this.ptr;
        n.options && Object.keys(n.options).forEach(function (e) {
          p.options[e] = n.options[e];
        });
        if (n.messages) {
          this.create(n.messages);
          this.ptr = p;
        }
        if (n.enums) {
          this.create(n.enums);
          this.ptr = p;
        }
        if (n.services) {
          this.create(n.services);
          this.ptr = p;
        }
        n.extends && this.create(n.extends);
        return this.reset();
      };
      r.resolveAll = function () {
        var e;
        if (null == this.ptr || "object" == typeof this.ptr.type) {
          return this;
        }
        if (this.ptr instanceof i.Namespace) {
          this.ptr.children.forEach(function (e) {
            this.ptr = e;
            this.resolveAll();
          }, this);
        } else if (this.ptr instanceof i.Message.Field) {
          if (n.TYPE.test(this.ptr.type)) {
            this.ptr.type = t.TYPES[this.ptr.type];
          } else {
            if (!n.TYPEREF.test(this.ptr.type)) {
              throw Error("illegal type reference in " + this.ptr.toString(true) + ": " + this.ptr.type);
            }
            if (!(e = (this.ptr instanceof i.Message.ExtensionField ? this.ptr.extension.parent : this.ptr.parent).resolve(this.ptr.type, true))) {
              throw Error("unresolvable type reference in " + this.ptr.toString(true) + ": " + this.ptr.type);
            }
            this.ptr.resolvedType = e;
            if (e instanceof i.Enum) {
              this.ptr.type = t.TYPES.enum;
              if ("proto3" === this.ptr.syntax && "proto3" !== e.syntax) {
                throw Error("proto3 message cannot reference proto2 enum");
              }
            } else {
              if (!(e instanceof i.Message)) {
                throw Error("illegal type reference in " + this.ptr.toString(true) + ": " + this.ptr.type);
              }
              this.ptr.type = e.isGroup ? t.TYPES.group : t.TYPES.message;
            }
          }
          if (this.ptr.map) {
            if (!n.TYPE.test(this.ptr.keyType)) {
              throw Error("illegal key type for map field in " + this.ptr.toString(true) + ": " + this.ptr.keyType);
            }
            this.ptr.keyType = t.TYPES[this.ptr.keyType];
          }
          "proto3" === this.ptr.syntax && this.ptr.repeated && undefined === this.ptr.options.packed && -1 !== t.PACKABLE_WIRE_TYPES.indexOf(this.ptr.type.wireType) && (this.ptr.options.packed = true);
        } else if (this.ptr instanceof t.Reflect.Service.Method) {
          if (!(this.ptr instanceof t.Reflect.Service.RPCMethod)) {
            throw Error("illegal service type in " + this.ptr.toString(true));
          }
          if (!((e = this.ptr.parent.resolve(this.ptr.requestName, true)) && e instanceof t.Reflect.Message)) {
            throw Error("Illegal type reference in " + this.ptr.toString(true) + ": " + this.ptr.requestName);
          }
          this.ptr.resolvedRequestType = e;
          if (!((e = this.ptr.parent.resolve(this.ptr.responseName, true)) && e instanceof t.Reflect.Message)) {
            throw Error("Illegal type reference in " + this.ptr.toString(true) + ": " + this.ptr.responseName);
          }
          this.ptr.resolvedResponseType = e;
        } else if (!(this.ptr instanceof t.Reflect.Message.OneOf || this.ptr instanceof t.Reflect.Extension || this.ptr instanceof t.Reflect.Enum.Value)) {
          throw Error("illegal object in namespace: " + typeof this.ptr + ": " + this.ptr);
        }
        return this.reset();
      };
      r.build = function (e) {
        this.reset();
        if (!this.resolved) {
          this.resolveAll();
          this.resolved = true;
          this.result = null;
        }
        null === this.result && (this.result = this.ns.build());
        if (!e) {
          return this.result;
        }
        var t = "string" == typeof e ? e.split(".") : e;
        var n = this.result;
        for (var i = 0; i < t.length; i++) {
          if (!n[t[i]]) {
            n = null;
            break;
          }
          n = n[t[i]];
        }
        return n;
      };
      r.lookup = function (e, t) {
        if (e) {
          return this.ns.resolve(e, t);
        } else {
          return this.ns;
        }
      };
      r.toString = function () {
        return "Builder";
      };
      o.Message = function () {};
      o.Enum = function () {};
      o.Service = function () {};
      return o;
    }(o, o.Lang, o.Reflect);
    o.Map = function (e, t) {
      var n = function (e, n) {
        if (!e.map) {
          throw Error("field is not a map");
        }
        this.field = e;
        this.keyElem = new t.Element(e.keyType, null, true, e.syntax);
        this.valueElem = new t.Element(e.type, e.resolvedType, false, e.syntax);
        this.map = {};
        Object.defineProperty(this, "size", {
          get: function () {
            return Object.keys(this.map).length;
          }
        });
        if (n) {
          var i = Object.keys(n);
          for (var o = 0; o < i.length; o++) {
            var r = this.keyElem.valueFromString(i[o]);
            var a = this.valueElem.verifyValue(n[i[o]]);
            this.map[this.keyElem.valueToString(r)] = {
              key: r,
              value: a
            };
          }
        }
      };
      var i = n.prototype;
      function o(e) {
        var t = 0;
        return {
          next: function () {
            if (t < e.length) {
              return {
                done: false,
                value: e[t++]
              };
            } else {
              return {
                done: true
              };
            }
          }
        };
      }
      i.clear = function () {
        this.map = {};
      };
      i.delete = function (e) {
        var t = this.keyElem.valueToString(this.keyElem.verifyValue(e));
        var n = (t in this.map);
        delete this.map[t];
        return n;
      };
      i.entries = function () {
        var e;
        var t = [];
        var n = Object.keys(this.map);
        for (var i = 0; i < n.length; i++) {
          t.push([(e = this.map[n[i]]).key, e.value]);
        }
        return o(t);
      };
      i.keys = function () {
        var e = [];
        var t = Object.keys(this.map);
        for (var n = 0; n < t.length; n++) {
          e.push(this.map[t[n]].key);
        }
        return o(e);
      };
      i.values = function () {
        var e = [];
        var t = Object.keys(this.map);
        for (var n = 0; n < t.length; n++) {
          e.push(this.map[t[n]].value);
        }
        return o(e);
      };
      i.forEach = function (e, t) {
        var n;
        var i = Object.keys(this.map);
        for (var o = 0; o < i.length; o++) {
          e.call(t, (n = this.map[i[o]]).value, n.key, this);
        }
      };
      i.set = function (e, t) {
        var n = this.keyElem.verifyValue(e);
        var i = this.valueElem.verifyValue(t);
        this.map[this.keyElem.valueToString(n)] = {
          key: n,
          value: i
        };
        return this;
      };
      i.get = function (e) {
        var t = this.keyElem.valueToString(this.keyElem.verifyValue(e));
        if (t in this.map) {
          return this.map[t].value;
        }
      };
      i.has = function (e) {
        return this.keyElem.valueToString(this.keyElem.verifyValue(e)) in this.map;
      };
      return n;
    }(0, o.Reflect);
    o.loadProto = function (e, t, n) {
      if ("string" == typeof t || t && "string" == typeof t.file && "string" == typeof t.root) {
        n = t;
        t = undefined;
      }
      return o.loadJson(o.DotProto.Parser.parse(e), t, n);
    };
    o.protoFromString = o.loadProto;
    o.loadProtoFile = function (e, t, n) {
      if (t && "object" == typeof t) {
        n = t;
        t = null;
      } else {
        t && "function" == typeof t || (t = null);
      }
      if (t) {
        return o.Util.fetch("string" == typeof e ? e : e.root + "/" + e.file, function (i) {
          if (null !== i) {
            try {
              t(null, o.loadProto(i, n, e));
            } catch (r) {
              t(r);
            }
          } else {
            t(Error("Failed to fetch file"));
          }
        });
      }
      var i = o.Util.fetch("object" == typeof e ? e.root + "/" + e.file : e);
      if (null === i) {
        return null;
      } else {
        return o.loadProto(i, n, e);
      }
    };
    o.protoFromFile = o.loadProtoFile;
    o.newBuilder = function (e) {
      undefined === (e = e || {}).convertFieldsToCamelCase && (e.convertFieldsToCamelCase = o.convertFieldsToCamelCase);
      undefined === e.populateAccessors && (e.populateAccessors = o.populateAccessors);
      return new o.Builder(e);
    };
    o.loadJson = function (e, t, n) {
      if ("string" == typeof t || t && "string" == typeof t.file && "string" == typeof t.root) {
        n = t;
        t = null;
      }
      t && "object" == typeof t || (t = o.newBuilder());
      "string" == typeof e && (e = JSON.parse(e));
      t.import(e, n);
      t.resolveAll();
      return t;
    };
    o.loadJsonFile = function (e, t, n) {
      if (t && "object" == typeof t) {
        n = t;
        t = null;
      } else {
        t && "function" == typeof t || (t = null);
      }
      if (t) {
        return o.Util.fetch("string" == typeof e ? e : e.root + "/" + e.file, function (i) {
          if (null !== i) {
            try {
              t(null, o.loadJson(JSON.parse(i), n, e));
            } catch (r) {
              t(r);
            }
          } else {
            t(Error("Failed to fetch file"));
          }
        });
      }
      var i = o.Util.fetch("object" == typeof e ? e.root + "/" + e.file : e);
      if (null === i) {
        return null;
      } else {
        return o.loadJson(JSON.parse(i), n, e);
      }
    };
    return o;
  };
  if ("function" == typeof define && define.amd) {
    define(["bytebuffer"], i);
  } else if ("function" == typeof require && "object" == typeof module && module && module.exports) {
    module.exports = i(require("bytebuffer"));
  } else {
    (undefined.dcodeIO = undefined.dcodeIO || {}).ProtoBuf = i(undefined.dcodeIO.ByteBuffer);
  }
}).call(this, require("2"));