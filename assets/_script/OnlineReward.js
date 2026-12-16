var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.OnlineReward = undefined;
var $Events = require("Events");
var $LayerBase = require("LayerBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_OnlineReward = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.money = null;
    t.time = null;
    t.des = null;
    t.btn = null;
    t.tip = null;
    t.checkInterval = 1;
    t.timer = null;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    var e = this;
    gEvent.on($Events.GameEvent.ONLINE_TASK, function (t) {
      gPlayer.setInfo("online_time", t.data.online_time);
      gPlayer.setInfo("cur_reward", t.data.cur_reward);
      gPlayer.setInfo("cur_level", t.data.cur_level);
      gPlayer.setInfo("task_time", t.data.task_time);
      e.updateOnline();
    }, this);
    gEvent.on($Events.GameEvent.ONLINE_NOTICE, function (t) {
      gPlayer.setInfo("cur_level", t.data.level);
      gPlayer.setInfo("cur_reward", t.data.cur_reward);
      gPlayer.setInfo("task", 1);
      e.updateOnline();
    }, this);
  };
  _ctor.prototype.init = function () {
    gNetWork.send($Events.GameEvent.ONLINE_TASK, {});
    this.startMonitoring();
  };
  _ctor.prototype.show = function () {
    var e = this.node.getChildByName("mask");
    var t = this.node.getChildByName("box");
    t.active = true;
    e.opacity = 0;
    e.active = true;
    t.scale = .4;
    t.runAction(cc.scaleTo(.3, 1).easing(cc.easeBackOut()));
    gHelper.fadeTo(.2, 150, e);
  };
  _ctor.prototype.closeClick = function () {
    this.close();
  };
  _ctor.prototype.sureClick = function () {
    gNetWork.send($Events.GameEvent.ONLINE_REWARD, {});
    this.close();
  };
  _ctor.prototype.updateOnline = function () {
    var e = this;
    var t = gPlayer.getInfo("task_time");
    var n = gPlayer.getInfo("online_time");
    var i = gPlayer.getInfo("task");
    var o = gPlayer.getInfo("cur_level");
    var r = gPlayer.getInfo("cur_reward");
    var a = Object.keys(r);
    if (4 == o) {
      this.time.string = "已完成";
      this.des.string = "今日已领取 " + a.length + "/" + a.length + "次";
      this.btn.interactable = false;
      this.money.string = "0";
    } else {
      this.btn.interactable = i;
      this.money.string = r[o];
      this.des.string = "今日已领取" + (o - 1) + "/" + a.length;
      if (i) {
        this.time.string = "当前可领取";
        this.time.node.color = cc.color(0, 225, 0);
        this.tip.active = false;
      } else {
        this.tip.active = true;
        this.time.node.color = cc.color(255, 221, 67);
        var s = t[o] - n;
        this.minuteCountDown(this.time, s, function () {
          e.time.string = "当前可领取";
          e.time.node.color = cc.color(0, 225, 0);
          e.tip.active = false;
        });
      }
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
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "money", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "time", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "des", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "btn", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "tip", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.OnlineReward = exp_OnlineReward;