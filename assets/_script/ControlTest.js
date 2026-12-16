var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ControlTest = undefined;
var $Events = require("Events");
var $PlayerInfoMgr = require("PlayerInfoMgr");
var $LayerBase = require("LayerBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_ControlTest = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.timeEdit = null;
    t.RTP = null;
    t.totalWin = null;
    t.maxWin = null;
    t.totalBet = null;
    t.dairuGold = null;
    t.finalGold = null;
    t.viewScroll = null;
    t.suofang = null;
    t.drawNode = null;
    t.shenyu = null;
    t.freeTime = null;
    t.cahzhi = null;
    t.freeWinGold = null;
    t.reqTimeMax = 2e4;
    t.reqTime = 0;
    t.isBegin = false;
    t.onReq = false;
    t.curScore = 0;
    t.baseScore = 0;
    t.maxGold = 0;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.init = function () {
    this.timeEdit.string = this.reqTimeMax.toString();
    gEvent.clearByPos($PlayerInfoMgr.PlayerPos.loading);
    gEvent.clearByPos($PlayerInfoMgr.PlayerPos.game);
    gEvent.on($Events.GameEvent.CONTROL_TEST, this.onData, this);
    this.baseScore = gPlayer.getInfo("gold");
    this.curScore = gPlayer.getInfo("gold");
    this.dairuGold.string = this.baseScore.toString();
    this.viewScroll.node.scale = 1;
    this.suofang.string = "1";
  };
  _ctor.prototype.begin = function () {
    var e = Number(this.timeEdit.string);
    if (!gPlayer.finalSend) {
      return gUI.showTip("先请求一次");
    }
    this.isBegin = true;
    this.onReq = false;
    this.reqTimeMax = e;
    this.totalBet.string = "0";
    this.totalWin.string = "0";
    this.maxWin.string = "0";
    this.freeTime.string = "0";
    this.cahzhi.string = "0";
    this.freeWinGold.string = "0";
    this.drawNode.getComponent(cc.Graphics).moveTo(0, 0);
  };
  _ctor.prototype.closeClick = function () {
    this.close();
  };
  _ctor.prototype.stopClick = function () {
    this.isBegin = false;
  };
  _ctor.prototype.onData = function (e) {
    if (e.event == gPlayer.finalSend.type) {
      var t = e.data;
      this.totalBet.string = Number(this.totalBet.string) + t.conscore;
      var n = 0;
      for (var i = 0; i < t.score.length; ++i) {
        n += t.score[i];
      }
      this.totalWin.string = "" + (Number(this.totalWin.string) + n);
      this.freeTime.string = Number(this.freeTime.string) + t.getfree;
      this.cahzhi.string = "" + (Number(this.totalWin.string) - Number(this.totalBet.string));
      n > this.maxGold && (this.maxGold = n);
      this.maxWin.string = this.maxGold.toString();
      0 == t.conscore && (this.freeWinGold.string = "" + (Number(this.freeWinGold.string) + n));
      this.curScore = t.user_gold;
      var o = (this.curScore - this.baseScore) / 2e4;
      var r = this.drawNode.getComponent(cc.Graphics);
      r.lineTo(2 * this.reqTime, o);
      r.stroke();
      this.onReq = false;
      this.drawNode.width = 2 * this.reqTime + 20;
      this.shenyu.string = "" + (this.reqTimeMax - this.reqTime);
      this.RTP.string = (Number(this.totalWin.string) / Number(this.totalBet.string) * 100).toFixed(2) + "%";
    }
  };
  _ctor.prototype.update = function () {
    if (this.isBegin && !this.onReq) {
      if (this.reqTime > this.reqTimeMax) {
        this.isBegin = false;
      } else {
        this.reqTime++;
        var e = gPlayer.finalSend;
        this.onReq = true;
        gNetWork.send(e.type, e.data);
      }
    }
  };
  _ctor.prototype.fangdaClick = function () {
    this.viewScroll.node.scale += .1;
    this.suofang.string = "" + this.viewScroll.node.scale;
  };
  _ctor.prototype.suoxiaoClick = function () {
    this.viewScroll.node.scale -= .1;
    this.suofang.string = "" + this.viewScroll.node.scale;
  };
  cc__decorate([ccp_property(cc.EditBox)], _ctor.prototype, "timeEdit", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "RTP", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "totalWin", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "maxWin", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "totalBet", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "dairuGold", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "finalGold", undefined);
  cc__decorate([ccp_property(cc.ScrollView)], _ctor.prototype, "viewScroll", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "suofang", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "drawNode", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "shenyu", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "freeTime", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "cahzhi", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "freeWinGold", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.ControlTest = exp_ControlTest;