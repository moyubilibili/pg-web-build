var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.My = undefined;
var a;
var $Events = require("Events");
var $PlayerInfoMgr = require("PlayerInfoMgr");
var $LayerBase = require("LayerBase");
(function (e) {
  e[e.bind = 0] = "bind";
  e[e.unbind = 1] = "unbind";
})(a || (a = {}));
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_My = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.list = null;
    t.id = null;
    t.nickname = null;
    t.head = null;
    t.bank = null;
    t.version = null;
    t.gold = null;
    t.muisc = null;
    t.phone = null;
    t.password = null;
    t.onlineReward = null;
    t.popTip = null;
    t.showCB = null;
    t.bindState = a.bind;
    t.timer = null;
    t.checkInterval = 1;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    var e = this;
    gEvent.on($Events.GameEvent.UPD_USER, function (t) {
      e.gold.string = t.gold;
      e.bank.string = t.bank || 0;
      e.nickname.string = t.nickname;
      var n = Boolean(t.isbind);
      e.bindState = n ? a.bind : a.unbind;
      e.updateBindBtn();
      e.updatePwdBtn();
    }, this);
    gEvent.on($Events.GameEvent.CHANGE_HEAD, function (t) {
      gHelper.loadPic("texture/head/" + t.data.head, e.head);
      gPlayer.setInfo("headimgurl", t.data.head);
      gUI.showTip("头像修改成功");
    }, this);
  };
  _ctor.prototype.init = function (e) {
    this.showCB = e;
    this.id.string = "ID: " + gPlayer.getInfo("uid");
    this.nickname.string = gPlayer.getInfo("nickname");
    this.gold.string = gPlayer.getInfo("gold");
    this.bank.string = gPlayer.getInfo("bank") || 0;
    var t = Boolean(gAudio.getSoundVolume());
    this.setMusiceState(t);
    var n = Boolean(gPlayer.getInfo("isbind"));
    this.bindState = n ? a.bind : a.unbind;
    this.updateBindBtn();
    this.updatePwdBtn();
    gNetWork.send($Events.GameEvent.ONLINE_TASK, {});
    this.startMonitoring();
    var i = Number(gPlayer.getInfo("headimgurl"));
    i || (i = 0);
    gHelper.loadPic("texture/head/" + i, this.head);
  };
  _ctor.prototype.show = function (e) {
    var t = this;
    var n = function (n) {
      var o = i.list.children[n];
      o.opacity = 0;
      o.x -= 20;
      var r = cc.delayTime(.05 * n);
      var a = cc.fadeTo(.1, 255);
      var s = cc.moveBy(.1, 20, 0);
      var c = cc.callFunc(function () {
        if (n == t.list.childrenCount - 1) {
          t.showCB && t.showCB();
          e && e();
        }
      });
      o.runAction(cc.sequence(r, cc.spawn(s, a), c));
    };
    var i = this;
    for (var o = 0; o < this.list.childrenCount; ++o) {
      n(o);
    }
    var r = this.node.getChildByName("topinfo");
    r.opacity = 0;
    r.x -= 50;
    var a = cc.fadeTo(.2, 255);
    var s = cc.moveBy(.2, 50, 0);
    r.runAction(cc.spawn(s, a));
    var c = this.node.getChildByName("mid");
    c.opacity = 0;
    c.x -= 50;
    var l = cc.fadeTo(.2, 255);
    var h = cc.moveBy(.2, 50, 0);
    c.runAction(cc.spawn(h, l));
  };
  _ctor.prototype.btnClick = function (e, t) {
    if ("id_copy" == t) {
      gNative.copy(gPlayer.getInfo("uid"));
    } else if ("name_edit" == t) {
      gUI.showLayer(gConfig.layer.nickname);
    } else if ("quit" == t) {
      gUI.showConfrim({
        content: "确认退出游戏?",
        sure: function () {
          if (gPlayer.getPos() != $PlayerInfoMgr.PlayerPos.login) {
            gNetWork.rejectReconnect();
            gNetWork.close();
            gUI.clearLayer();
            gUI.showLayer(gConfig.layer.login, false);
          }
        },
        cancel: function () {}
      });
    } else if ("music" == t) {
      var n = gAudio.getMusicVolume();
      var i = !Boolean(n);
      this.setMusiceState(i);
    } else if ("bind" == t) {
      if (this.bindState == a.unbind) {
        gUI.showLayer(gConfig.layer.bind_phone);
      } else {
        this.bindState == a.bind && gUI.showLayer(gConfig.layer.change_phone);
      }
    } else if ("change_pass" == t) {
      gUI.showLayer(gConfig.layer.resetPwd, gPlayer.getInfo("isbind"));
    } else if ("head_click" == t) {
      gUI.showLayer(gConfig.layer.head_sel, function () {});
    } else if ("setting" == t) {
      gUI.showLayer(gConfig.layer.setting);
    } else if ("record" == t) {
      gUI.showLayer(gConfig.layer.record);
    } else {
      "dama" == t && gUI.showLayer(gConfig.layer.dama);
    }
    gAudio.playSound("sound/btn_click");
  };
  _ctor.prototype.setMusiceState = function (e) {
    gAudio.setMusicVolume(e ? 1 : 0);
    gAudio.setSoundVolume(e ? 1 : 0);
    var t = this.muisc.getChildByName("switch").getChildByName("on");
    var n = this.muisc.getChildByName("switch").getChildByName("off");
    t.active = e;
    n.active = !e;
  };
  _ctor.prototype.closeClick = function () {
    this.stopMonitoring();
    this.close();
  };
  _ctor.prototype.updatePwdBtn = function () {
    if (this.bindState != a.unbind) {
      var e = Boolean(gPlayer.getInfo("ispass"));
      this.password.opacity = 255;
      this.password.stopAllActions();
      this.password.active = true;
      this.password.x = 0;
      this.password.getChildByName("des").getComponent(cc.Label).string = e ? "修改密码" : "设置密码";
    } else {
      this.password.active = false;
    }
  };
  _ctor.prototype.updateBindBtn = function () {
    var e = this.phone.getChildByName("des");
    if (this.bindState == a.bind) {
      e.getComponent(cc.Label).string = "修改绑定手机 (" + gHelper.maskPhone(gPlayer.getInfo("isbind")) + ")";
      e.color = cc.color(98, 96, 96);
    } else if (this.bindState == a.unbind) {
      e.getComponent(cc.Label).string = "未绑定手机";
      e.color = cc.color(255, 0, 0);
    }
  };
  _ctor.prototype.updateOnline = function () {
    if (1 != gPlayer.getInfo("agent")) {
      var e = this.onlineReward.getChildByName("jiantou");
      var t = this.onlineReward.getChildByName("time");
      var n = gPlayer.getInfo("task_time");
      var i = gPlayer.getInfo("online_time");
      var o = gPlayer.getInfo("task");
      var r = gPlayer.getInfo("cur_level");
      var a = gPlayer.getInfo("cur_reward");
      var c = Object.keys(a);
      var l = "";
      if (4 == r) {
        l = "已完成";
        e.color = cc.color(98, 96, 96);
        t.active = false;
      } else {
        l = "(可领取" + r + "/" + c.length + ")";
        e.color = 1 == o ? cc.color(0, 255, 0) : cc.color(98, 96, 96);
        t.active = 0 == o;
        if (!o) {
          var h = n[r] - i;
          this.minuteCountDown(t, h, function () {
            t.active = false;
          });
        }
      }
      e.getComponent(cc.Label).string = l;
      var u = this.onlineReward.getChildByName("btn");
      u.getComponent(cc.Button).interactable = 1 == o;
      u.off("click");
      u.on("click", function () {
        gNetWork.send($Events.GameEvent.ONLINE_REWARD, {});
      });
    } else {
      this.onlineReward.active = false;
    }
  };
  _ctor.prototype.minuteCountDown = function (e, t, n) {
    var i = this;
    e instanceof cc.Node && (e = e.getComponent(cc.Label));
    cc.Tween.stopAllByTarget(e);
    e.string = "" + this.getTime(t);
    cc.tween(e).repeat(t, cc.tween().delay(1).call(function () {
      e.string = "" + i.getTime(--t);
    })).call(function () {
      cc.Tween.stopAllByTarget(e);
      n && n();
    }).start();
  };
  _ctor.prototype.getTime = function (e) {
    var t = Math.floor(e / 60);
    t < 10 && (t = "0" + t);
    var n = Math.floor(e % 60);
    return t + ":" + (n < 10 ? "0" + n : n);
  };
  _ctor.prototype.showPoptip = function (e) {
    var t = this;
    cc.find("New Node/des2", this.popTip).getComponent(cc.Label).string = e;
    this.popTip.active = true;
    this.popTip.scale = 1.1;
    this.popTip.opacity = 255;
    var n = cc.scaleTo(.1, 1.25);
    var i = cc.scaleTo(.1, 1);
    var o = cc.delayTime(2);
    var r = cc.fadeTo(1, 0);
    var a = cc.callFunc(function () {
      t.popTip.active = false;
    });
    this.popTip.stopAllActions();
    this.popTip.runAction(cc.sequence(n, i, o, r, a));
  };
  _ctor.prototype.startMonitoring = function () {
    var e = this;
    this.timer = cc.director.getScheduler().schedule(function () {
      e.checkMidnight();
    }, this, this.checkInterval, cc.macro.REPEAT_FOREVER, 0, false);
  };
  _ctor.prototype.stopMonitoring = function () {
    cc.director.getScheduler().unschedule(this.timer, this);
  };
  _ctor.prototype.checkMidnight = function () {
    var e = new Date();
    if (0 === e.getHours() && 0 === e.getMinutes() && 0 === e.getSeconds()) {
      console.log("已到达0点");
      gNetWork.send($Events.GameEvent.ONLINE_TASK, {});
      this.stopMonitoring();
    }
  };
  _ctor.prototype.openKefu = function () {
    gUI.showLayer(gConfig.layer.service);
  };
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "list", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "id", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "nickname", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "head", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "bank", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "version", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "gold", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "muisc", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "phone", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "password", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "onlineReward", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "popTip", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.My = exp_My;