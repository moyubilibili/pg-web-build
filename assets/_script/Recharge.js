var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Recharge = undefined;
var $Events = require("Events");
var $LayerBase = require("LayerBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_Recharge = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.goldCount = null;
    t.bankCount = null;
    t.typeList = null;
    t.infoView = null;
    t.showType = -1;
    t.showCB = null;
    t.code = "";
    t.money = "0";
    t.limitMin = "0";
    t.limitMax = "0";
    t.fw = 1;
    t.codeNormal = [];
    t.limitMinNormal = [];
    t.limitMaxNormal = [];
    t.fwType = [];
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    var e = this;
    gEvent.on($Events.GameEvent.UPD_USER, function (t) {
      e.goldCount.string = t.gold;
      e.bankCount.string = t.bank || 0;
    }, this);
    gEvent.on($Events.GameEvent.CHANNEL_LIST, function (t) {
      if (1 == t.status) {
        e.initChannelList(t.data);
      } else {
        gUI.showTip("获取失败，请重新加载");
        e.close();
      }
    }, this);
    gEvent.on($Events.GameEvent.CHANNEL_DATA, function (e) {
      if (1 == e.status) {
        var t = e.data.url;
        cc.sys.openURL(t);
      } else {
        gUI.showTip(e.msg);
      }
    }, this);
  };
  _ctor.prototype.init = function (e) {
    this.showCB = e;
    this.goldCount.string = gPlayer.getInfo("gold");
    this.bankCount.string = gPlayer.getInfo("bank") || 0;
    gNetWork.send($Events.GameEvent.CHANNEL_LIST, {}, true);
  };
  _ctor.prototype.show = function (e) {
    this.showCB && this.showCB();
    e && e();
  };
  _ctor.prototype.initTypeList = function () {
    var e = this;
    var t = function (t) {
      var i = n.typeList.children[t];
      i.stopAllActions();
      var o = i.getChildByName("sel");
      o.active = false;
      o.scaleX = 0;
      o.opacity = 0;
      i.off("click");
      i.on("click", function () {
        e.setTypeSelect(t);
      });
    };
    var n = this;
    for (var i = 0; i < this.typeList.childrenCount; ++i) {
      t(i);
    }
  };
  _ctor.prototype.setTypeSelect = function (e, t) {
    undefined === t && (t = true);
    if (e != this.showType) {
      t && gAudio.playSound("sound/btn_click");
      if (this.infoView.children[e]) {
        var n = this.typeList.children[this.showType];
        if (n) {
          var i = n.getChildByName("sel");
          i.stopAllActions();
          var o = cc.scaleTo(.2, 0, 1);
          var r = cc.fadeTo(.2, 0);
          i.active = true;
          i.runAction(cc.spawn(o, r));
        }
        this.showType = e;
        var a = this.typeList.children[e].getChildByName("sel");
        a.stopAllActions();
        var s = cc.scaleTo(.2, 1, 1);
        var c = cc.fadeTo(.2, 255);
        a.active = true;
        a.runAction(cc.spawn(s, c));
        for (var l = 0; l < this.infoView.childrenCount; ++l) {
          this.infoView.children[l].active = false;
        }
        this.infoView.children[e].active = true;
        this.code = this.codeNormal[e];
        this.limitMin = this.limitMinNormal[e];
        this.limitMax = this.limitMaxNormal[e];
        this.fw = this.fwType[e];
        var h = this.infoView.children[e].getComponent(cc.ScrollView).content;
        var u = h.getChildByName("channel");
        for (l = 0; l < u.childrenCount; l++) {
          var f = u.children[l];
          f.getChildByName("sel").active = false;
          0 == l && (f.getChildByName("sel").active = true);
        }
        this.initFastBtn(h);
      } else {
        gUI.showTip("暂时未开通");
      }
    }
  };
  _ctor.prototype.initChannelList = function (e) {
    var t = this;
    var n = 0;
    var i = this.typeList;
    var o = this.infoView;
    var r = function (r) {
      var s = e[r];
      var c = i.children[n];
      c || ((c = cc.instantiate(i.children[0])).parent = i);
      c.active = true;
      var l = c.getChildByName("bg");
      var h = c.getChildByName("sel");
      gHelper.loadPic("texture/home/recharge/pay" + r + "_blur", l);
      gHelper.loadPic("texture/home/recharge/pay" + r, h);
      if (!s.code_arr) {
        return "continue";
      }
      var u = o.children[n];
      u || ((u = cc.instantiate(o.children[0])).parent = o);
      var f = u.getComponent(cc.ScrollView).content;
      var p = f.getChildByName("gold").getChildByName("edit").getComponent(cc.EditBox);
      p.node.off("editing-did-ended");
      p.node.on("editing-did-ended", function () {
        t.money = Number(p.string).toFixed(2);
      }, a);
      var d = f.getChildByName("channel");
      for (var g = 0; g < d.childrenCount; g++) {
        d.children[g].active = false;
      }
      var y = 0;
      var v = function (e) {
        var n = d.children[y];
        n || ((n = cc.instantiate(d.children[0])).parent = d);
        n.active = true;
        var i = s.code_arr[e];
        var o = n.getChildByName("btn");
        o.off("click");
        o.on("click", function () {
          for (var n = 0; n < d.childrenCount; n++) {
            d.children[n].getChildByName("sel").active = false;
          }
          r.active = true;
          p.placeholder = i.value[0] + "-" + i.value[1];
          t.code = e;
          t.limitMin = i.value[0];
          t.limitMax = i.value[1];
          t.fw = i.fw;
          p.string = "";
          t.initFastBtn(f);
          gAudio.playSound("sound/btn_click");
        });
        var r = n.getChildByName("sel");
        r.active = false;
        var c = n.getChildByName("name").getComponent(cc.Label);
        var l = n.getChildByName("num").getComponent(cc.Label);
        if ("" != i.name) {
          c.string = i.name;
        } else {
          c.string = "通道" + e;
        }
        l.string = i.value[0] + "-" + i.value[1];
        if (0 == y) {
          a.limitMinNormal.push(i.value[0]);
          a.limitMaxNormal.push(i.value[1]);
          a.codeNormal.push(e);
          a.fwType.push(i.fw);
          r.active = true;
          p.placeholder = i.value[0] + "-" + i.value[1];
        }
        y++;
      };
      for (var m in s.code_arr) {
        v(m);
      }
      f.getChildByName("tips").getChildByName("label").getComponent(cc.Label).string = s.notice;
      n++;
    };
    var a = this;
    for (var s in e) {
      r(s);
    }
    this.initTypeList();
    this.setTypeSelect(0, false);
  };
  _ctor.prototype.initFastBtn = function (e) {
    var t = this;
    var n = e.getChildByName("gold").getChildByName("edit").getComponent(cc.EditBox);
    n.string = "";
    n.enabled = 1 == this.fw;
    var i = e.getChildByName("per");
    var o = function (e) {
      var o = i.children[e];
      var a = Number(o.getChildByName("bg").getChildByName("des").getComponent(cc.Label).string);
      if (a < Number(r.limitMin) || a > Number(r.limitMax)) {
        o.active = false;
      } else {
        o.active = true;
        o.off("click");
        o.on("click", function () {
          n.string = a.toString();
          t.money = Number(n.string).toFixed(2);
          for (var e = 0; e < i.childrenCount; e++) {
            i.children[e].getChildByName("sel").active = false;
          }
          s.active = true;
          gAudio.playSound("sound/btn_click");
        });
        var s = o.getChildByName("sel");
        s.active = false;
      }
    };
    var r = this;
    for (var a = 0; a < i.childrenCount; a++) {
      o(a);
    }
  };
  _ctor.prototype.openKefu = function () {
    gUI.showLayer(gConfig.layer.service);
  };
  _ctor.prototype.back = function () {
    this.close();
  };
  _ctor.prototype.confirm = function () {
    if (Number(this.money) < Number(this.limitMin)) {
      gUI.showTip("小于最低充值金额，请重新输入");
    } else if (Number(this.money) > Number(this.limitMax)) {
      gUI.showTip("大于最高充值金额，请重新输入");
    } else {
      var e = {
        money: this.money,
        type: this.showType + 1,
        code: this.code
      };
      gNetWork.send($Events.GameEvent.CHANNEL_DATA, e, true);
      gAudio.playSound("sound/btn_click");
    }
  };
  _ctor.prototype.showRecord = function () {
    gUI.showLayer(gConfig.layer.record);
    gAudio.playSound("sound/btn_click");
  };
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "goldCount", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "bankCount", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "typeList", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "infoView", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.Recharge = exp_Recharge;