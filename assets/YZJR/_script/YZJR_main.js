var o;
var cc__extends = __extends;
var cc__decorate = __decorate;
var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.YZJR_main = undefined;
var s;
var l;
var u;
var $Events = require("Events");
var $GoldRoll = require("GoldRoll");
var $GameBase = require("GameBase");
var $YZJR_BigWin = require("YZJR_BigWin");
var $YZJR_config = require("YZJR_config");
var $YZJR_item = require("YZJR_item");
var $YZJR_TestServer = require("YZJR_TestServer");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
(function (e) {
  e[e.bag = 1] = "bag";
  e[e.bet = 2] = "bet";
  e[e.get = 3] = "get";
})(s || (s = {}));
(function (e) {
  e[e.ready = 1] = "ready";
  e[e.roll = 2] = "roll";
  e[e.remove = 3] = "remove";
  e[e.result = 4] = "result";
  e[e.wait = 5] = "wait";
})(l || (l = {}));
(function (e) {
  e[e.idle = 1] = "idle";
  e[e.roll = 2] = "roll";
  e[e.gray = 3] = "gray";
})(u || (u = {}));
var b = $YZJR_config.YZJR_config.bundleName;
var exp_YZJR_main = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.rollNode = null;
    t.resultNode = null;
    t.goldInfo = null;
    t.goldInfo2 = null;
    t.menuBtns = null;
    t.optBtns = null;
    t.speedMask = null;
    t.rollItem = null;
    t.rollBtn = null;
    t.rewardMask = null;
    t.freeagainMask = null;
    t.speedAnim = null;
    t.freeView = null;
    t.freeResult = null;
    t.nMulView = null;
    t.winGoldAnim = null;
    t.freeBottomCount = null;
    t.midTips = null;
    t.winCount = null;
    t.autoBtn = null;
    t.betSelectPrefab = null;
    t.soundSmallTip = null;
    t.popTip = null;
    t.screenBtn = null;
    t.bigWinPrefab = null;
    t.itemInfoView = null;
    t.freeAgain = null;
    t.ways = null;
    t.freeTipNode = null;
    t.getFreeNode = null;
    t.freeAgainCount = null;
    t.freebgani = null;
    t.normalbgani = null;
    t.duobaoani = null;
    t.pointAni = null;
    t.betDetail = null;
    t.mulInfoBg = [];
    t.jiubei = [];
    t.freeItems = [];
    t.testServer = new $YZJR_TestServer.YZJR_TestServer();
    t.curGameState = l.ready;
    t.rollIndex = 0;
    t.onBtnAction = false;
    t.resultStep = 0;
    t.rollTopIndex = [];
    t.rollStopIndex = [];
    t.rollCircle = [];
    t.rollOnStop = [];
    t.rollOnSpeed = [];
    t.rollMoveSpeed = [];
    t.rollTotalCircle = [];
    t.rollSpeedIndex = [];
    t.checkFree = false;
    t.checkFree2 = false;
    t.lineCount = 0;
    t.btnState = u.idle;
    t.nMulIndex = 0;
    t.onFreeFade = false;
    t.onResultFade = false;
    t.onFreeResult = false;
    t.freeCount = 0;
    t.freeTotalCount = 0;
    t.firstFree = false;
    t.isFree = false;
    t.freeTotalGet = 0;
    t.midTipShowIndex = 0;
    t.tipShowIndexArr = [];
    t.curBet = 0;
    t.curLevel = 1;
    t.autoCount = 0;
    t.isAutoRoll = false;
    t.isAutoFade = false;
    t.tempMuls = [];
    t.myGold = 0;
    t.tempLu = 1;
    t.offSpeed = .46;
    t.isSpeed = false;
    t.preSpeed = false;
    t.needQuickStop = false;
    t.allOnRoll = false;
    t.bigWinView = null;
    t.continousClick = false;
    t.BigPrize = true;
    t.isSpeedBegin = false;
    t.betCountScale = {};
    t.mulTag = [false, false, false, false];
    t.mulPos = [-180, -60, 60, 180, 350];
    t.isFreeSound = false;
    t.lastLu = 0;
    t.preData = null;
    t.roomInfo = null;
    t.mulaniname = ["jiubei_yan_e", "jiubei_yan_d", "jiubei_yan_c", "jiubei_yan_b", "jiubei_yan_a"];
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    this.roomInfo = gPlayer.getInfo("roomInfo");
    this.setThemeColor($YZJR_config.YZJR_config.theme_color);
  };
  _ctor.prototype.init = function () {
    var e = this.testServer;
    this.testServer.initEvent();
    var t = e.first_map;
    this.lineCount = $YZJR_config.YZJR_config.h + e.showOther;
    this.createRollView(this.rollNode, t);
    this.createRollView(this.resultNode, t);
    this.setThemeColor($YZJR_config.YZJR_config.theme_color);
    this.setGoldColor("roll_stop");
    this.showBtns("opt", false);
    this.setGoldNum(s.get, 0);
    this.goldInfo2.active = false;
    this.pointAni.active = false;
    this.rollNode.active = true;
    this.rollBtn.node.active = true;
    this.onBtnAction = false;
    this.freeagainMask.active = false;
    this.rewardMask.active = false;
    this.speedMask.active = true;
    this.resultNode.active = true;
    this.freeView.active = false;
    this.checkFree = false;
    this.checkFree2 = false;
    this.enableResultNode(false);
    this.nMulView.active = true;
    this.freeResult.active = false;
    this.duobaoani.active = false;
    this.normalbgani.active = true;
    this.freebgani.active = false;
    this.freeTipNode.active = false;
    this.getFreeNode.active = false;
    this.midTips.active = true;
    this.winCount.active = false;
    this.autoBtn.node.active = false;
    this.popTip.active = false;
    this.freeAgain.active = false;
    this.randomTipShowIndex();
    this.playMidTips();
    this.bigWinView = cc.instantiate(this.bigWinPrefab);
    this.bigWinView.parent = this.node;
    this.bigWinView.active = false;
    var i = gAudio.getMusicVolume() > 0;
    this.soundSmallTip.active = !i;
    var o = i ? "sound" : "ic_soundoff";
    gHelper.loadPic("texture/common/icons/" + o, this.menuBtns.getChildByName("sound").getChildByName("btn"));
    this.initItemInfoView();
    this.rollBtn.node.on(cc.Node.EventType.MOUSE_ENTER, this.mouseOnRoll, this);
    this.rollBtn.node.on(cc.Node.EventType.MOUSE_LEAVE, this.mouseLeaveRoll, this);
    this.autoBtn.node.on(cc.Node.EventType.MOUSE_ENTER, this.mouseOnAuto, this);
    this.autoBtn.node.on(cc.Node.EventType.MOUSE_LEAVE, this.mouseLeaveAuto, this);
    this.winGoldAnim.getChildByName("bg").getComponent(sp.Skeleton).setAnimation(0, "v1-idle", true);
  };
  _ctor.prototype.start = function () {
    gEvent.on($Events.GameEvent.UPD_USER, this.updateUserInfo, this);
    this.preData = gPlayer.getInfo("roomInfo");
    if (this.preData && this.preData.free) {
      gAudio.playMusic("sound/bgm_fs", b);
    } else {
      gAudio.playMusic("sound/bgm_mg", b);
    }
    if (this.preData && this.preData.map && this.preData.map.length > 0) {
      this.testServer.initFirstMap(this.preData.map[this.preData.map.length - 1]);
    } else {
      this.testServer.initFirstMap(this.testServer.no_map);
    }
    this.init();
    this.goldInfo2.zIndex = 99;
    if (this.preData && this.preData.free) {
      this.isFree = true;
      this.freeCount = this.preData.free;
      this.freeTotalCount = this.preData.all_free;
      this.freeBottomCount.active = true;
      this.freeBottomCount.getChildByName("count").getComponent(cc.Label).string = this.preData.free.toString();
      this.freeBottomCount.getChildByName("count").active = true;
      this.freeBottomCount.getChildByName("remaining_fs").active = true;
      this.freeBottomCount.getChildByName("last_fs").active = false;
      this.rollBtn.node.active = false;
      this.autoBtn.node.active = false;
      this.optBtns.active = false;
      this.goldInfo.active = false;
      this.goldInfo2.active = true;
      this.setFreeTime(this.freeCount);
      this.midTips.active = false;
      this.freeTipNode.active = true;
      for (var e = 0; e < this.freeItems.length; e++) {
        this.freeItems[e].active = true;
      }
      this.nMulView.y = -44;
      cc.find("mask/mask", this.node).active = false;
      this.normalbgani.active = false;
      this.freebgani.active = true;
      this.freebgani.getComponent(sp.Skeleton).setAnimation(0, "animation", true);
      this.tempMuls = this.preData.double_map;
      for (e = 4; e < 100; e++) {
        this.tempMuls[e] = this.tempMuls[e - 1] + 2;
      }
      for (e = 0; e < 5; e++) {
        (n = this.nMulView.getChildByName(e.toString())).active = true;
        n.x = this.mulPos[e];
        n.y = e > 3 ? -114 : -131;
        (a = n.getChildByName("bg")).active = true;
        var t = this.tempMuls[e];
        a.getComponent(cc.Sprite).spriteFrame = t > 2 ? this.jiubei[1] : this.jiubei[0];
        (r = n.getChildByName("ani").getComponent(sp.Skeleton)).node.y = 0;
        r.node.x = 0;
        var i = n.getChildByName("mul");
        var o = n.getChildByName("mul2");
        i.active = true;
        o.active = false;
        i.getComponent(cc.Label).string = "x" + t;
        o.getComponent(cc.Label).string = "x" + t;
      }
      4 != this.tempMuls[4] && (this.nMulIndex = 1);
      this.lastLu = this.testServer.totalLu[this.resultStep];
      this.tempLu = this.testServer.totalLu[this.resultStep];
      this.ways.string = "" + this.tempLu;
      this.ways.node.getChildByName("label").active = false;
    } else {
      this.lastLu = this.testServer.totalLu[this.resultStep];
      this.tempLu = this.testServer.totalLu[this.resultStep];
      this.ways.string = "" + this.tempLu;
      this.ways.node.getChildByName("label").active = false;
      this.tempMuls = [];
      for (e = 0; e < $YZJR_config.YZJR_config.freeMuls.length; e++) {
        this.tempMuls.push($YZJR_config.YZJR_config.freeMuls[e]);
      }
      for (e = 0; e < 5; e++) {
        var n;
        var a;
        var r;
        (n = this.nMulView.getChildByName(e.toString())).active = true;
        n.x = this.mulPos[e];
        n.y = e > 3 ? -114 : -131;
        (a = n.getChildByName("bg")).active = true;
        t = this.tempMuls[e];
        a.getComponent(cc.Sprite).spriteFrame = t > 2 ? this.jiubei[1] : this.jiubei[0];
        (r = n.getChildByName("ani").getComponent(sp.Skeleton)).node.y = 0;
        r.node.x = 0;
        i = n.getChildByName("mul");
        o = n.getChildByName("mul2");
        i.active = true;
        o.active = false;
        i.getComponent(cc.Label).string = "x" + t;
        o.getComponent(cc.Label).string = "x" + t;
      }
      for (e = 0; e < this.freeItems.length; e++) {
        this.freeItems[e].active = false;
      }
      this.nMulView.y = 0;
      cc.find("mask/mask", this.node).active = true;
      this.normalbgani.active = true;
      this.normalbgani.getComponent(sp.Skeleton).setAnimation(0, "guang", true);
    }
    this.initBetPanel();
  };
  _ctor.prototype.updateUserInfo = function (e) {
    console.log("更新玩家信息", e);
    this.myGold = e.gold;
    this.setGoldNum(s.bag, this.myGold);
  };
  _ctor.prototype.initBetPanel = function () {
    var e = this;
    this.curGameState = l.wait;
    this.testServer.betPanel(function (t) {
      console.log("房间信息:", t);
      e.curGameState = l.ready;
      e.curBet = e.roomInfo.curdouble * e.roomInfo.curgrade * e.roomInfo.base_arr[0];
      e.setGoldNum(s.bet, e.curBet);
      e.myGold = e.roomInfo.gold;
      e.setGoldNum(s.bag, e.myGold);
      if (e.isFree) {
        e.freeTotalGet = e.roomInfo.all_score;
        e.setGoldNum(s.get, e.roomInfo.all_score);
        setTimeout(function () {
          e.freeCount--;
          e.setFreeTime(e.freeCount);
          e.rollBegin();
        }, 1e3);
      } else {
        e.setGoldNum(s.get, 0);
      }
    });
  };
  _ctor.prototype.createRollView = function (e, t) {
    var i = $YZJR_config.YZJR_config;
    var o = -Math.floor(i.w / 2) * i.gw;
    var n = i.w % 2 == 0 ? i.gw / 2 : 0;
    for (var a = 0; a < i.w; ++a) {
      this.rollTopIndex[a] = this.lineCount - 1;
      this.rollStopIndex[a] = false;
      this.rollCircle[a] = 0;
      this.rollOnStop[a] = false;
      this.rollSpeedIndex[a] = false;
      this.rollOnSpeed[a] = false;
      this.rollMoveSpeed[a] = 57;
      this.rollTotalCircle[a] = 4;
      var r = new cc.Node(a.toString());
      r.parent = e;
      r.y = 0;
      r.x = o + a * i.gw + n;
      r.zIndex = i.w - a;
      var c = this.speedMask.children[a];
      c || ((c = cc.instantiate(this.speedMask.children[0])).parent = this.speedMask);
      c.active = false;
      c.x = r.x;
      c.width = $YZJR_config.YZJR_config.gw;
      var s = (cc.winSize.width - $YZJR_config.YZJR_config.gw * $YZJR_config.YZJR_config.w) / 2;
      if (s > 0 && (0 == a || a == $YZJR_config.YZJR_config.w - 1)) {
        c.width = $YZJR_config.YZJR_config.gw + s;
        c.x -= 0 == a ? s / 2 : -s / 2;
      }
      var l = this.speedAnim.children[a];
      l || ((l = cc.instantiate(this.speedAnim.children[0])).parent = this.speedAnim);
      l.x = r.x - 65;
      l.active = false;
      for (var u = 0; u < this.lineCount; ++u) {
        var d = cc.instantiate(this.rollItem);
        d.parent = r;
        d.x = 0;
        d.y = u * i.gh - i.gh / 2;
        d.zIndex = this.lineCount - u - 1;
        d.name = "" + u;
        var h = d.getComponent($YZJR_item.YZJR_item);
        if (u < t[a].length) {
          h.setType(t[a][u]);
        } else {
          h.randomType();
        }
        if (u > 0 && u < this.lineCount && h.cardType == $YZJR_config.YZJR_config.item_type.free) {
          d.zIndex = 99 - u;
          h.playFreeAni(5);
        }
        if (u > 0 && u < this.lineCount && h.cardType == $YZJR_config.YZJR_config.item_type.baida) {
          d.zIndex = 50 - u;
          h.playWildAni(3);
          r.zIndex = i.w;
        }
        u > 0 && u < this.lineCount && h.cardType == $YZJR_config.YZJR_config.item_type.J6 && (d.zIndex = 40 - u);
      }
    }
  };
  _ctor.prototype.initItemInfoView = function () {
    for (var e = 0; e < this.itemInfoView.childrenCount; ++e) {
      var t = this.itemInfoView.children[e];
      t.active = false;
      t.opacity = 0;
      if (e > 0) {
        var i = cc.instantiate(this.rollItem);
        i.name = "card";
        i.parent = t;
      }
    }
  };
  _ctor.prototype.mouseOnRoll = function () {
    var e = this.rollBtn.node.getChildByName("mouse_on");
    var t = this.btnState == u.idle;
    e.active = t;
    if (t) {
      var i = e.getComponent(sp.Skeleton);
      var o = cc.callFunc(function () {
        i.setAnimation(0, "touzhu_idle", false);
      });
      var n = cc.delayTime(2);
      e.runAction(cc.repeatForever(cc.sequence(o, n)));
    }
  };
  _ctor.prototype.mouseLeaveRoll = function () {
    var e = this.rollBtn.node.getChildByName("mouse_on");
    e.active = false;
    e.stopAllActions();
  };
  _ctor.prototype.mouseOnAuto = function () {
    var e = this.autoBtn.node.getChildByName("mouse_on");
    var t = this.autoCount > 0;
    e.active = t;
    if (t) {
      var i = e.getComponent(sp.Skeleton);
      var o = cc.callFunc(function () {
        i.setAnimation(0, "zidong_idle", false);
      });
      var n = cc.delayTime(2);
      e.runAction(cc.repeatForever(cc.sequence(o, n)));
    }
  };
  _ctor.prototype.mouseLeaveAuto = function () {
    var e = this.autoBtn.node.getChildByName("mouse_on");
    e.active = false;
    e.stopAllActions();
  };
  _ctor.prototype.dealSpeedRollIndex = function () {
    if (!this.isSpeed || this.isFree) {
      var e = this.testServer.resultMap[this.resultStep];
      this.checkFree = false;
      var t = 0;
      var i = e.length;
      for (r = 0; r < e.length; ++r) {
        var o = e[r];
        var n = false;
        for (var a = 0; a < o.length - 1; ++a) {
          if (o[a] % 100 == $YZJR_config.YZJR_config.item_type.free && ++t >= 3) {
            i = r + 1;
            n = true;
            break;
          }
        }
        if (n) {
          break;
        }
      }
      for (r = 0; r < e.length; ++r) {
        n = r >= i;
        this.rollSpeedIndex[r] = n;
        n && (this.checkFree = true);
      }
    } else {
      for (var r = 0; r < $YZJR_config.YZJR_config.w; ++r) {
        this.rollSpeedIndex[r] = false;
      }
      this.checkFree = false;
    }
  };
  _ctor.prototype.rollBegin = function () {
    return cc__awaiter(this, undefined, undefined, function () {
      var e;
      var t;
      var i;
      var o;
      var n;
      var a = this;
      return cc__generator(this, function (r) {
        switch (r.label) {
          case 0:
            if ((e = this.curGameState) == l.roll) {
              this.needQuickStop = true;
              return [2];
            } else if (e != l.ready) {
              return [2];
            } else {
              this.curGameState = l.wait;
              this.BigPrize = false;
              t = this.testServer;
              i = this.goldInfo.getChildByName("bet").getChildByName("num").getComponent(cc.Label).string;
              this.curBet = Number(i) * t.goldRate;
              console.log("请求转动:::", this.myGold, typeof this.myGold, this.curBet, typeof this.curBet);
              if (Number(this.myGold) < Number(this.curBet) && !this.isFree) {
                return this.showTips("钱包余额不足", "bag"), this.curGameState = l.ready, this.btnState = u.idle, this.rollBtn.interactable = true, this.autoCount > 0 && this.autoStopClick(), [2];
              } else {
                return this.pointAni.active = false, this.isFreeSound = false, this.isFree || (this.nMulIndex = 0, this.resetMul()), this.winGoldAnim.getChildByName("bg").getComponent(sp.Skeleton).setAnimation(0, "v1-idle", true), o = function () {
                  a.curGameState = l.roll;
                  if (!a.isFree) {
                    a.myGold -= a.curBet;
                    a.setGoldNum(s.bag, a.myGold);
                  }
                  var e = a.isSpeed && !a.isFree ? 0 : .15;
                  for (var t = 0; t < $YZJR_config.YZJR_config.w; ++t) {
                    a.rollTopIndex[t] = a.lineCount - 1;
                    a.rollStopIndex[t] = false;
                    a.rollCircle[t] = a.isSpeed && !a.isFree ? a.rollTotalCircle[t] - 2 : 0;
                    a.rollOnStop[t] = false;
                    a.rollSpeedIndex[t] = false;
                    a.rollOnSpeed[t] = false;
                    a.rollMoveSpeed[t] = a.isSpeed && !a.isFree ? 90 : 57;
                    var i = a.rollNode.getChildByName(t.toString());
                    var o = t * e;
                    var n = function (e) {
                      var t = i.getChildByName(e.toString());
                      var n = cc.delayTime(o);
                      var a = cc.moveBy(.12, cc.v2(0, 40)).easing(cc.easeOut(1));
                      var r = cc.callFunc(function () {
                        t.getComponent($YZJR_item.YZJR_item).setBlur(true);
                        t.stopAllActions();
                      });
                      var c = cc.sequence(n, a, r);
                      t.stopAllActions();
                      t.runAction(c);
                    };
                    for (var r = 0; r < i.childrenCount; ++r) {
                      n(r);
                    }
                    var c = o + .12;
                    var d = cc.delayTime(c);
                    var h = cc.callFunc(function () {
                      a.rollIndex++;
                      a.rollIndex == $YZJR_config.YZJR_config.w && (a.allOnRoll = true);
                    });
                    i.stopAllActions();
                    i.runAction(cc.sequence(d, h));
                  }
                  a.tempLu = 1;
                  a.ways.string = "";
                  a.ways.node.getChildByName("label").active = true;
                  a.rollNode.active = true;
                  a.rollIndex = 0;
                  a.resultStep = 0;
                  a.enableResultNode(false);
                  a.dealSpeedRollIndex();
                  a.btnState = u.roll;
                  a.isAutoRoll || a.playBtnStartAnim();
                  if (!a.midTips.active) {
                    a.winCount.active = false;
                    if (a.isFree) {
                      a.freeTipNode.active = true;
                    } else {
                      a.midTips.active = true;
                      a.randomTipShowIndex();
                      a.playMidTips();
                    }
                  }
                  a.isFree || a.setGoldNum(s.get, 0);
                  a.itemInfoView.getChildByName("bg").active && a.screenMulFade();
                  a.continousClick = false;
                  a.preSpeed = a.isSpeed && !a.isFree;
                }, n = function () {
                  a.curGameState = l.ready;
                }, [4, t.newResult(this.curBet, o, n)];
              }
            }
          case 1:
            if (!r.sent()) {
              if (this.isFree) {
                setTimeout(function () {
                  a.setFreeTime(a.freeCount);
                  a.rollBegin();
                }, 1e3);
              } else {
                this.curGameState = l.ready;
                this.btnState = u.idle;
                this.rollBtn.node.active = true;
                this.rollBtn.interactable = true;
                this.autoStopClick();
              }
            }
            return [2];
        }
      });
    });
  };
  _ctor.prototype.resetRoll = function () {
    for (var e = 0; e < $YZJR_config.YZJR_config.w; ++e) {
      var t = this.rollNode.getChildByName(e.toString());
      for (var i = 0; i < this.lineCount; ++i) {
        var o = t.getChildByName(i.toString());
        o.y = i * $YZJR_config.YZJR_config.gh - $YZJR_config.YZJR_config.gh / 2;
        o.zIndex = this.lineCount - i - 1;
        o.stopAllActions();
        o.getComponent($YZJR_item.YZJR_item).setBlur(false);
      }
    }
  };
  _ctor.prototype.quickStop = function () {
    if (!(this.isSpeed && !this.isFree)) {
      this.tempLu = this.testServer.curResult.headBonusLine;
      this.ways.string = "" + this.tempLu;
      this.ways.node.getChildByName("label").active = false;
      gAudio.playSound("sound/spinStopQuick", b);
      this.resetRoll();
      this.setResult();
      this.rollEnd();
    }
  };
  _ctor.prototype.updateBtnState = function () {
    var e = u;
    var t = this.rollBtn.node.getChildByName("arrow");
    var i = this.rollBtn.node.getChildByName("arrow_gray");
    var o = this.rollBtn.node.getChildByName("arrow_blur");
    var n = this.rollBtn.node.getChildByName("arrow_blur_gray");
    t.active = i.active = o.active = n.active = false;
    var a = 0;
    if (this.btnState == e.idle) {
      a = 1.5;
      t.active = true;
      this.setOptBtnEnable(true);
      this.setGoldColor("roll_stop");
    } else if (this.btnState == e.roll) {
      a = 18;
      o.active = true;
      if (this.continousClick) {
        o.active = false;
        n.active = true;
      }
      this.setOptBtnEnable(false);
      this.setGoldColor("roll_begin");
    } else if (this.btnState == e.gray) {
      i.active = true;
      this.rollBtn.interactable = false;
      this.setOptBtnEnable(false);
      this.setGoldColor("roll_begin");
    }
    this.screenBtn.node.active = this.btnState == e.roll;
    t.angle -= a;
    i.angle -= a;
    o.angle -= a;
    n.angle -= a;
  };
  _ctor.prototype.playBtnStartAnim = function () {
    var e = this.rollBtn.node.getChildByName("start_anim");
    e.active = true;
    var t = e.getComponent(sp.Skeleton);
    t.setAnimation(0, "touzhu_dianji", false);
    t.setCompleteListener(function () {
      t.setCompleteListener(null);
      e.active = false;
    });
    this.mouseLeaveRoll();
  };
  _ctor.prototype.itemStopAction = function (e) {
    var t = this;
    if (!this.rollOnStop[e]) {
      var i = this.rollSpeedIndex[e];
      var o = this.rollNode.getChildByName(e.toString());
      var n = 5;
      for (var a = 0; a < o.childrenCount; a++) {
        (u = o.getChildByName(a.toString()).getComponent($YZJR_item.YZJR_item).index) > 1 && (n = n - u + 1);
      }
      if (e == $YZJR_config.YZJR_config.w - 1) {
        if (this.testServer.curResult.headBonusLine) {
          this.lastLu = this.testServer.curResult.headBonusLine;
          this.tempLu = this.testServer.curResult.headBonusLine;
        } else {
          this.tempLu = this.lastLu;
        }
      } else {
        this.tempLu *= n;
      }
      this.ways.string = "" + this.tempLu;
      this.ways.node.getChildByName("label").active = false;
      this.rollOnStop[e] = true;
      if (this.preSpeed) {
        e == $YZJR_config.YZJR_config.w - 1 && gAudio.playSound("sound/spinStopQuick", b);
      } else if (i) {
        if (e < $YZJR_config.YZJR_config.w - 1) {
          gAudio.playSound("sound/spinStop", b);
        } else {
          gAudio.playSound("sound/fastspinEnd", b);
        }
      } else {
        gAudio.playSound("sound/spinStop", b);
      }
      var r = false;
      if (e < $YZJR_config.YZJR_config.w - 1) {
        var c = e + 1;
        this.rollSpeedIndex[c] && (r = true);
      }
      if (r) {
        gAudio.playSound("sound/fastspinStart", b);
        c = e + 1;
        this.enableSpeedAnim(c, true);
        this.rollOnSpeed[c] = true;
        this.rollStopIndex[c] = false;
        this.rollCircle[c] -= 5;
        var s = this.rollTopIndex[c];
        this.offSpeed = .36;
        this.rollMoveSpeed[c] = 57 - s * ($YZJR_config.YZJR_config.gh / 57) * this.offSpeed;
        var l = this.rollNode.getChildByName(e.toString());
        for (var u = 0; u < l.childrenCount; ++u) {
          l.getChildByName(u.toString()).getComponent($YZJR_item.YZJR_item).setBlur(false);
        }
      }
      var d = i ? .2 : .1;
      var h = this.rollNode.getChildByName(e.toString());
      var p = function (o) {
        var n = h.getChildByName(o.toString());
        n.zIndex = m.lineCount - o - 1;
        var a = n.getComponent($YZJR_item.YZJR_item);
        var c = o * $YZJR_config.YZJR_config.gh - $YZJR_config.YZJR_config.gh / 2;
        i || (n.y = c);
        var s = function () {
          var c = e == $YZJR_config.YZJR_config.w - 1;
          n.getComponent($YZJR_item.YZJR_item).setBlur(false);
          if (a.cardType == $YZJR_config.YZJR_config.item_type.free) {
            if (o > 0 && o < t.lineCount) {
              if (t.isSpeed) {
                if (!t.isFreeSound) {
                  t.isFreeSound = true;
                  gAudio.playSound("sound/symScatter", b);
                }
              } else {
                gAudio.playSound("sound/symScatter", b);
              }
              if (t.checkFree) {
                if (!c) {
                  n.active = false;
                  var s = t.resultNode.getChildByName(e.toString()).getChildByName(o.toString());
                  s.active = true;
                  (l = s.getComponent($YZJR_item.YZJR_item)).setType(a.cardType);
                  l.playFreeAni(1);
                  n.zIndex = 99 - o;
                }
              } else {
                (l = n.getComponent($YZJR_item.YZJR_item)).playFreeAni(4);
                n.zIndex = 99 - o;
              }
            }
          } else if (a.cardType == $YZJR_config.YZJR_config.item_type.baida) {
            var l;
            if (o > 0 && o < t.lineCount) {
              gAudio.playSound("sound/symWildSpawn", b);
              (l = n.getComponent($YZJR_item.YZJR_item)).playWildAni(2);
              n.zIndex = 50 - o;
              h.zIndex = $YZJR_config.YZJR_config.w;
            }
          } else {
            a.cardType == $YZJR_config.YZJR_config.item_type.J6 && (n.zIndex = 40 - o);
          }
          if (o == t.lineCount - 1) {
            if (i) {
              !c && t.enableSpeedMask(e, true);
              t.enableSpeedAnim(e, false);
              t.rollOnSpeed[e] = false;
            } else if (r) {
              for (var u = e; u >= 0; --u) {
                t.enableSpeedMask(u, true);
              }
            }
            if (c) {
              gAudio.stopSound("sound/fastspinStart");
              t.rollEnd();
            }
          }
        };
        if (m.preSpeed) {
          s();
        } else {
          var l = cc.moveTo(.1, cc.v2(n.x, n.y + 20));
          var u = cc.callFunc(function () {
            n.getComponent($YZJR_item.YZJR_item).setBlur(false);
          });
          var p = cc.moveTo(d, cc.v2(n.x, c));
          var v = cc.callFunc(function () {
            s();
          });
          var y = [l, u, p, v];
          i && (y = [p, v]);
          n.runAction(cc.sequence(y));
        }
      };
      var m = this;
      for (a = 0; a < this.lineCount; ++a) {
        p(a);
      }
    }
  };
  _ctor.prototype.enableSpeedAnim = function (e, t) {
    var i = this.speedAnim.children[e].getComponent(sp.Skeleton);
    i.node.active = true;
    if (t) {
      i.setAnimation(0, "start", false);
      i.setCompleteListener(function () {
        i.setCompleteListener(null);
        i.setAnimation(0, "loop", true);
      });
      this.getFreeNode.active = true;
      this.playAnimClip(this.getFreeNode, true);
      this.isFree && (this.freeTipNode.active = false);
      this.midTips.active = false;
      for (var o = 0; o < $YZJR_config.YZJR_config.w; ++o) {
        if (o == e) {
          this.enableSpeedMask(o, false);
        } else {
          this.enableSpeedMask(o, true);
        }
      }
    } else {
      i.node.active = false;
    }
  };
  _ctor.prototype.getOnSpeedIndex = function () {
    var e = this.rollOnSpeed.length;
    for (var t = 0; t < this.rollOnSpeed.length; ++t) {
      this.rollOnSpeed[t] && (e = t);
    }
    return e;
  };
  _ctor.prototype.update = function (e) {
    if (this.curGameState == l.roll) {
      var t = {};
      var i = this.getOnSpeedIndex();
      for (var o = 0; o < this.rollIndex; ++o) {
        var n = this.rollNode.getChildByName(o.toString());
        var a = this.rollMoveSpeed[o];
        if (!this.rollOnStop[o]) {
          for (var r = 0; r < n.childrenCount; ++r) {
            (s = n.getChildByName(r.toString())).y -= a;
            var c = -$YZJR_config.YZJR_config.gh / 2 - 20;
            if (s.y < c) {
              if (this.rollStopIndex[o] && 0 == r) {
                if (o <= i) {
                  this.itemStopAction(o);
                  break;
                }
                t[o] = s;
              } else {
                t[o] = s;
              }
            }
          }
        }
      }
      for (o = 0; o < this.rollIndex; ++o) {
        if (t[o]) {
          n = this.rollNode.getChildByName(o.toString());
          var s;
          var u = this.rollTopIndex[o];
          var d = n.getChildByName(u.toString());
          (s = t[o]).y = d.y + $YZJR_config.YZJR_config.gh;
          s.zIndex = d.zIndex - 1;
          var h = s.getComponent($YZJR_item.YZJR_item);
          if (++u > n.childrenCount - 1) {
            u = 0;
            if (!this.rollStopIndex[o]) {
              this.rollCircle[o]++;
              this.rollCircle[o] >= this.rollTotalCircle[o] && (this.rollStopIndex[o] = true);
            }
          }
          this.rollTopIndex[o] = u;
          if (this.rollStopIndex[o] && u >= 0 && u < $YZJR_config.YZJR_config.h + this.testServer.showOther) {
            var p = this.testServer.resultMap[this.resultStep][o][u];
            if (o > this.rollIndex - 1) {
              h.randomType();
            } else {
              h.reset();
              h.setType(p);
            }
          } else {
            h.randomType();
          }
        }
      }
      for (o = 0; o < this.rollOnSpeed.length; ++o) {
        if (this.rollOnSpeed[o]) {
          this.rollMoveSpeed[o] -= this.offSpeed;
          this.rollMoveSpeed[o] < 6 && (this.rollMoveSpeed[o] = 6);
        }
      }
    }
    this.updateBtnState();
    this.checkQuickStop();
    this.checkRemoveShake(e);
  };
  _ctor.prototype.checkRemoveShake = function () {};
  _ctor.prototype.itemShake = function (e) {
    for (var t = 0; t < $YZJR_config.YZJR_config.w; ++t) {
      var i = this.rollNode.getChildByName(t.toString());
      var o = this.resultNode.getChildByName(t.toString());
      for (var n = 0; n < this.lineCount; ++n) {
        var a = i.getChildByName(n.toString());
        var r = o.getChildByName(n.toString());
        if (a.active) {
          var c = a.getComponent($YZJR_item.YZJR_item);
          if (e) {
            c.shakeStart();
          } else {
            c.shakeStop();
          }
        }
        if (r.active) {
          c = r.getComponent($YZJR_item.YZJR_item);
          if (e) {
            c.shakeStart();
          } else {
            c.shakeStop();
          }
        }
      }
    }
  };
  _ctor.prototype.checkQuickStop = function () {
    this.needQuickStop && this.allOnRoll && this.curGameState == l.roll && this.quickStop();
  };
  _ctor.prototype.showFreeView = function (e) {
    var t = this;
    gAudio.playMusic("sound/bgm_fs", b);
    this.freeView.active = true;
    this.freeView.opacity = 0;
    var i = cc.fadeTo(.5, 255);
    var o = this.freeView.getChildByName("sure");
    o.active = false;
    var n = this.freeView.getChildByName("btn_anim");
    n.active = false;
    n.scale = .95;
    var a = this.freeView.getChildByName("title");
    a.opacity = 0;
    a.runAction(cc.fadeTo(.3, 255));
    var r = cc.callFunc(function () {
      var i = t.freeView.getChildByName("prog");
      cc.tween(i).delay(gHelper.randomFloat(.2, .4)).call(function () {
        i.getComponent(cc.Label).string = "60";
      }).delay(gHelper.randomFloat(.1, .2)).call(function () {
        i.getComponent(cc.Label).string = "100";
      }).delay(.3).to(.2, {
        opacity: 0
      }).call(function () {
        n.active = true;
        o.active = true;
        n.getComponent(sp.Skeleton).setAnimation(0, "ani-niu-start", false);
      }).start();
      t.freeBottomCount.active = true;
      t.freeBottomCount.getChildByName("count").getComponent(cc.Label).string = e.toString();
      t.freeBottomCount.getChildByName("count").active = true;
      t.freeBottomCount.getChildByName("remaining_fs").active = true;
      t.freeBottomCount.getChildByName("last_fs").active = false;
      t.rollBtn.node.active = false;
      t.autoBtn.node.active = false;
      t.optBtns.active = false;
      t.goldInfo.active = false;
      t.goldInfo2.active = true;
      t.freeTipNode.active = true;
      t.midTips.active = false;
      for (var a = 0; a < t.freeItems.length; a++) {
        t.freeItems[a].active = true;
      }
      t.nMulView.y = -44;
      cc.find("mask/mask", t.node).active = false;
      t.normalbgani.active = false;
      t.freebgani.active = true;
      t.freebgani.getComponent(sp.Skeleton).setAnimation(0, "animation", true);
    });
    var c = cc.delayTime(8);
    var s = cc.callFunc(function () {
      t.freeSureBtnCall();
    });
    var l = cc.sequence(i, r, c, s);
    this.freeView.stopAllActions();
    this.freeView.runAction(l);
    var u = this.freeView.getChildByName("prog");
    u.active = true;
    cc.Tween.stopAllByTarget(u);
    u.getComponent(cc.Label).string = "0";
    u.opacity = 255;
    var d = this.freeView.getChildByName("bg_anim");
    var h = d.getComponent(sp.Skeleton);
    d.active = true;
    h.clearTracks();
    h.setToSetupPose();
    h.setAnimation(0, "bg_start", false);
    h.setCompleteListener(function () {
      h.setCompleteListener(null);
      h.setAnimation(0, "bg_loop", true);
    });
    this.freeView.getChildByName("count").getComponent(cc.Label).string = e.toString();
  };
  _ctor.prototype.setFreeTime = function (e) {
    this.freeBottomCount.getChildByName("count").getComponent(cc.Label).string = e.toString();
    if (e >= 1) {
      this.freeBottomCount.getChildByName("count").active = true;
      this.freeBottomCount.getChildByName("remaining_fs").active = true;
      this.freeBottomCount.getChildByName("last_fs").active = false;
    } else {
      this.freeBottomCount.getChildByName("count").active = false;
      this.freeBottomCount.getChildByName("remaining_fs").active = false;
      this.freeBottomCount.getChildByName("last_fs").active = true;
    }
  };
  _ctor.prototype.freeSureBtnCall = function () {
    var e = this;
    if (!this.onFreeFade) {
      gAudio.playSound("sound/uiStart", b);
      this.onFreeFade = true;
      var t = this.freeView.getChildByName("btn_anim");
      var i = t.getComponent(sp.Skeleton);
      i.setAnimation(0, "ani-niu-die", false);
      i.setCompleteListener(function () {
        var o = cc.scaleTo(.2, 0);
        t.runAction(o);
        e.freeView.getChildByName("bg_anim").active = false;
        e.nMulIndex = 0;
        e.resetMul();
        var n = cc.fadeTo(.2, 0);
        var a = cc.callFunc(function () {
          e.freeView.active = false;
          e.onFreeFade = false;
          e.firstFree = false;
          e.freeCount--;
          e.setFreeTime(e.freeCount);
          e.curGameState = l.ready;
          e.rollBegin();
        });
        e.freeView.stopAllActions();
        e.freeView.runAction(cc.sequence(n, a));
        i.setCompleteListener(null);
      });
    }
  };
  _ctor.prototype.resultSureBtnCall = function (e) {
    var t = this;
    if (!this.onResultFade) {
      this.onResultFade = true;
      var i = this.freeResult.getChildByName("btn_anim");
      var o = this.freeResult.getChildByName("bg_anim");
      gAudio.playSound("sound/uiCollect", b);
      if (e <= 0) {
        i.getComponent(sp.Skeleton).setAnimation(0, "anniu-dianji", false);
        i.active = false;
        o.active = false;
        var n = cc.fadeTo(0, 0);
        var a = cc.callFunc(function () {
          t.freeResult.active = false;
          t.onResultFade = false;
          t.firstFree = false;
          t.isFree = false;
          t.freeCount = 0;
          t.freeTotalCount = 0;
          t.onFreeResult = false;
          t.nMulIndex = 0;
          t.resetMul();
          if (t.autoCount > 0) {
            t.enableAutoBtnAnim(true);
            t.isAutoRoll = true;
            t.autoCount--;
            t.autoBtn.node.getChildByName("count").getComponent(cc.Label).string = t.autoCount.toString();
            t.rollBegin();
          }
        });
        this.freeResult.stopAllActions();
        this.freeResult.runAction(cc.sequence(n, a));
      } else {
        var r = i.getComponent(sp.Skeleton);
        r.setAnimation(0, "anniu-dianji", false);
        r.setCompleteListener(function () {
          var e = cc.scaleTo(.2, 0);
          i.runAction(e);
          var n = cc.fadeTo(.2, 0);
          var a = cc.callFunc(function () {
            o.active = false;
          });
          o.runAction(cc.sequence(n, a));
          var c = cc.fadeTo(.5, 0);
          var s = cc.callFunc(function () {
            t.freeResult.active = false;
            t.onResultFade = false;
            t.firstFree = false;
            t.isFree = false;
            t.freeCount = 0;
            t.freeTotalCount = 0;
            t.onFreeResult = false;
            t.showWinCount("total", t.freeTotalGet, function () {
              if (t.autoCount > 0) {
                t.enableAutoBtnAnim(true);
                t.isAutoRoll = true;
                t.autoCount--;
                t.autoBtn.node.getChildByName("count").getComponent(cc.Label).string = t.autoCount.toString();
                t.rollBegin();
              }
            });
          });
          t.freeResult.stopAllActions();
          t.freeResult.runAction(cc.sequence(c, s));
          r.setCompleteListener(null);
        });
      }
    }
  };
  _ctor.prototype.setResult = function (e) {
    undefined === e && (e = true);
    for (var t = 0; t < $YZJR_config.YZJR_config.w; t++) {
      var i = this.rollNode.getChildByName(t.toString());
      var o = this.resultNode.getChildByName(t.toString());
      for (var n = 1; n < i.childrenCount; n++) {
        (p = i.getChildByName(n.toString()).getComponent($YZJR_item.YZJR_item)).setShowAni(true);
        (y = o.getChildByName(n.toString()).getComponent($YZJR_item.YZJR_item)).setShowAni(true);
      }
    }
    var a = false;
    var r = this.testServer;
    var c = r.resultMap[this.resultStep];
    for (t = 0; t < $YZJR_config.YZJR_config.w; ++t) {
      var s = this.rollNode.getChildByName(t.toString());
      var l = this.resultNode.getChildByName(t.toString());
      s.zIndex = $YZJR_config.YZJR_config.w - t;
      l.zIndex = $YZJR_config.YZJR_config.w - t;
      for (n = 0; n < $YZJR_config.YZJR_config.h + r.showOther; ++n) {
        var u = l.getChildByName(n.toString()).getComponent($YZJR_item.YZJR_item);
        u.setSpineNull();
        var d = s.getChildByName(n.toString());
        d.zIndex = this.lineCount - n - 1;
        var h = c[t][n];
        var p = d.getComponent($YZJR_item.YZJR_item);
        if (h > 1e3 && (h % 100 == $YZJR_config.YZJR_config.item_type.baida || h % 100 == $YZJR_config.YZJR_config.item_type.free)) {
          var m;
          p.setType(h);
          u.setType(h);
          m = Math.floor(h / 1e3);
          for (var v = 1; v < m; v++) {
            var y;
            (y = s.getChildByName((n + v).toString()).getComponent($YZJR_item.YZJR_item)).setType(h % 100);
            y.hideColor();
            var C = l.getChildByName((n + v).toString()).getComponent($YZJR_item.YZJR_item);
            C.setType(h % 100);
            C.hideColor();
            d.zIndex = -1;
          }
          n = n + m - 1;
        } else {
          p.setType(h);
          u.setType(h);
        }
        if (n > 0 && n < $YZJR_config.YZJR_config.h + r.showOther) {
          if (e) {
            p.playWildAni(2);
            p.playFreeAni(4);
            p.cardType == $YZJR_config.YZJR_config.item_type.free && (a = true);
          } else {
            p.playWildAni(3);
            p.playFreeAni(5);
          }
          if (p.cardType == $YZJR_config.YZJR_config.item_type.free) {
            d.zIndex = 99 - n;
          } else if (p.cardType == $YZJR_config.YZJR_config.item_type.baida) {
            d.zIndex = 50 - n;
            s.zIndex = $YZJR_config.YZJR_config.w;
            l.zIndex = $YZJR_config.YZJR_config.w;
          } else {
            p.cardType == $YZJR_config.YZJR_config.item_type.J6 && (d.zIndex = 40 - n);
          }
        }
      }
    }
    a && e && gAudio.playSound("sound/symScatter", b);
  };
  _ctor.prototype.enableResultNode = function (e) {
    var t = $YZJR_config.YZJR_config;
    for (var i = 0; i < $YZJR_config.YZJR_config.w; ++i) {
      var o = this.resultNode.getChildByName(i.toString());
      for (var n = 0; n < this.lineCount; ++n) {
        var a = o.getChildByName(n.toString());
        a.active = e;
        a.getComponent($YZJR_item.YZJR_item).reset();
        a.y = n * t.gh - t.gh / 2;
      }
    }
  };
  _ctor.prototype.enableRollNode = function (e) {
    for (var t = 0; t < $YZJR_config.YZJR_config.w; ++t) {
      var i = this.rollNode.getChildByName(t.toString());
      for (var o = 0; o < this.lineCount; ++o) {
        var n = i.getChildByName(o.toString());
        n.active = e;
        var a = n.getComponent($YZJR_item.YZJR_item);
        if (a.cardType == $YZJR_config.YZJR_config.item_type.free) {
          n.zIndex = 99 - o;
        } else if (a.cardType == $YZJR_config.YZJR_config.item_type.baida) {
          n.zIndex = 50 - o;
        } else if (a.cardType == $YZJR_config.YZJR_config.item_type.J6) {
          n.zIndex = 40 - o;
        } else {
          n.zIndex = this.lineCount - o - 1;
        }
        if (a.cardType > 1e3) {
          var r;
          r = Math.floor(a.cardType / 1e3);
          for (var c = 1; c < r; c++) {
            n.zIndex = -1;
          }
          o = o + r - 1;
        }
      }
    }
  };
  _ctor.prototype.rollEnd = function () {
    var e = this;
    if (this.isFree) {
      this.freeTipNode.active = true;
    } else {
      this.midTips.active = true;
    }
    this.getFreeNode.active = false;
    this.duobaoani.active = false;
    console.log("所有转动完成");
    this.enableResultNode(false);
    this.enableRollNode(true);
    this.enableSpeedMask(-1, false);
    for (var t = 0; t < this.speedAnim.childrenCount; ++t) {
      this.speedAnim.children[t].active = false;
    }
    this.curGameState = l.remove;
    this.allOnRoll = false;
    this.needQuickStop = false;
    this.node.stopAllActions();
    this.btnState = u.gray;
    var i = cc.delayTime(this.testServer.removeMap.length > 0 ? .2 : 0);
    var o = cc.callFunc(function () {
      e.checkRemove(e.resultStep, function () {
        cc.log("所有消除完成！");
        e.showResult();
      });
    });
    this.node.runAction(cc.sequence(i, o));
  };
  _ctor.prototype.showResult = function (e) {
    var t = this;
    undefined === e && (e = false);
    this.curGameState = l.result;
    if (this.getFreeNode.active) {
      if (this.isFree) {
        this.normalbgani.active = false;
        this.freebgani.active = true;
        this.freebgani.getComponent(sp.Skeleton).setAnimation(0, "animation", true);
      } else {
        this.freebgani.active = false;
        this.normalbgani.active = true;
        this.normalbgani.getComponent(sp.Skeleton).setAnimation(0, "guang", true);
      }
      this.getFreeNode.active = false;
    }
    this.duobaoani.active = false;
    var i = function () {
      t.curLevel = 1;
      t.testServer.clear();
      if (t.firstFree) {
        console.log("------：：第一次中免费");
        t.showFirstFreeHuAnim(function () {
          t.freeTotalGet = 0;
          t.setGoldNum(s.get, t.freeTotalGet, false);
          t.showFreeView(t.freeCount);
        });
      } else if (t.isFree) {
        if (t.freeCount > 0) {
          console.log("------：：免费继续");
          t.curGameState = l.ready;
          t.freeCount--;
          t.setFreeTime(t.freeCount);
          t.rollBegin();
        } else {
          console.log("------：：免费结算");
          t.scheduleOnce(function () {
            t.showFreeResult();
          }, .5);
        }
      } else {
        t.curGameState = l.ready;
        if (t.autoCount > 0) {
          console.log("------：：自动");
          t.autoCount--;
          t.autoBtn.node.getChildByName("count").getComponent(cc.Label).string = t.autoCount.toString();
          t.rollBegin();
        } else {
          console.log("------：：等待");
          t.btnState = u.idle;
          t.rollBtn.interactable = true;
          if (t.autoBtn.node.active) {
            t.isAutoRoll = false;
            t.autoStopClick();
          }
        }
      }
    };
    this.myGold = this.testServer.curResult.user_gold;
    this.setGoldNum(s.bag, this.testServer.curResult.user_gold);
    var o = this.testServer.curResult;
    var n = 0;
    if (this.isFree && o.free > this.freeCount) {
      n = o.free - this.freeCount;
      this.freeTotalCount += n;
    }
    if (o.freeNum > 0 && !this.isFree) {
      this.isFree = true;
      this.firstFree || (this.firstFree = true);
      this.freeTotalCount = o.free;
    }
    var a = this.freeCount;
    this.freeCount = o.free;
    console.log("免费信息:", a, n, o.free);
    var r = this.testServer.getTotalWin(this.resultStep);
    if (r > 0) {
      this.playWinAnimPop(r, function () {
        t.BigPrize = Number(r) >= 20 * t.curBet || e;
        t.showWinCount("total", r, function () {
          if (n > 0) {
            t.showFreeAgain(a, n, function () {
              i();
            });
          } else {
            t.scheduleOnce(i, .3);
          }
        });
      }, e);
    } else if (n > 0) {
      this.showFreeAgain(a, n, function () {
        i();
      });
    } else {
      var c = 0;
      this.isSpeed && !this.isFree && (c = .4);
      this.scheduleOnce(i, c);
    }
  };
  _ctor.prototype.showFirstFreeHuAnim = function (e) {
    for (var t = 0; t < $YZJR_config.YZJR_config.w; ++t) {
      var i = this.rollNode.getChildByName(t.toString());
      for (var o = 0; o < this.lineCount; ++o) {
        var n = i.getChildByName(o.toString()).getComponent($YZJR_item.YZJR_item);
        n.cardType == $YZJR_config.YZJR_config.item_type.free && n.playFreeAni(3);
      }
    }
    gAudio.playSound("sound/scatterWinHighlight", b);
    this.scheduleOnce(function () {
      e();
    }, 1.5);
  };
  _ctor.prototype.playWinAnimPop = function (e, t, i) {
    undefined === i && (i = false);
    if (i) {
      t();
    } else {
      this.bigWinView.getComponent($YZJR_BigWin.YZJR_BigWin).endListener = t;
      var o = this.testServer.goldRate;
      this.bigWinView.getComponent($YZJR_BigWin.YZJR_BigWin).play(e / o, this.curBet / o);
    }
  };
  _ctor.prototype.enableSpeedMask = function (e, t) {
    var i = this;
    var o = function (e) {
      var o = i.speedMask.children[e];
      o.stopAllActions();
      if (t) {
        o.active = true;
        o.opacity = 0;
        var n = cc.fadeTo(.25, 160);
        o.runAction(n);
      } else if (o.active) {
        n = cc.fadeTo(.35, 0);
        var a = cc.callFunc(function () {
          o.active = false;
        });
        o.runAction(cc.sequence(n, a));
      }
    };
    if (-1 != e) {
      o(e);
    } else {
      for (var n = 0; n < this.speedMask.childrenCount; ++n) {
        o(n);
      }
    }
  };
  _ctor.prototype.enableRewardMask = function (e) {
    this.rewardMask.stopAllActions();
    this.rewardMask.active = true;
    if (e) {
      this.rewardMask.opacity = 0;
      var t = cc.fadeTo(this.isSpeed && !this.isFree ? .12 : .25, 180);
      this.rewardMask.runAction(t);
    } else {
      this.rewardMask.opacity = 210;
      t = cc.fadeTo(this.isSpeed && !this.isFree ? .12 : .25, 0);
      this.rewardMask.runAction(t);
    }
  };
  _ctor.prototype.setItems = function () {
    for (var e = 0; e < $YZJR_config.YZJR_config.w; e++) {
      var t = this.rollNode.getChildByName(e.toString());
      var i = this.resultNode.getChildByName(e.toString());
      for (var o = 1; o < t.childrenCount; o++) {
        (n = t.getChildByName(o.toString()).getComponent($YZJR_item.YZJR_item)).setShowAni(true);
        (c = i.getChildByName(o.toString()).getComponent($YZJR_item.YZJR_item)).setShowAni(true);
      }
    }
    for (e = 0; e < $YZJR_config.YZJR_config.w; e++) {
      t = this.rollNode.getChildByName(e.toString());
      i = this.resultNode.getChildByName(e.toString());
      for (o = 1; o < t.childrenCount; o++) {
        var n;
        if ((n = t.getChildByName(o.toString()).getComponent($YZJR_item.YZJR_item)).scrType > 1e3) {
          var a;
          a = Math.floor(n.scrType / 1e3);
          for (var r = 1; r < a; r++) {
            var c;
            (c = t.getChildByName((o + r).toString()).getComponent($YZJR_item.YZJR_item)).setShowAni(false);
            c.setGold(n.isGold);
            var s = i.getChildByName((o + r).toString()).getComponent($YZJR_item.YZJR_item);
            s.setShowAni(false);
            s.setGold(n.isGold);
          }
        }
      }
    }
  };
  _ctor.prototype.dealReadyFree = function () {
    var e = this.testServer.resultMap[this.resultStep];
    this.checkFree2 = false;
    var t = 0;
    for (var i = 0; i < e.length; ++i) {
      var o = e[i];
      for (var n = 0; n < o.length; ++n) {
        o[n] % 100 == $YZJR_config.YZJR_config.item_type.free && t++;
      }
    }
    this.checkFree2 = !this.isFree && 3 == t;
  };
  _ctor.prototype.checkRemove = function (e, t) {
    var i = this;
    var o = this.testServer.removeMap[e];
    if (!o) {
      return t();
    }
    this.setItems();
    this.dealReadyFree();
    var n;
    var a;
    var r;
    var c = this.isSpeed && !this.isFree;
    this.enableRewardMask(true);
    var l = [];
    var u = [];
    var d = [];
    var h = [];
    for (var p = 0; p < $YZJR_config.YZJR_config.w; ++p) {
      var m = 0;
      u.push({
        line: p,
        height: 0
      });
      for (var v = 0; v < this.lineCount; ++v) {
        var y = o[p][v];
        if (Boolean(y >= 0)) {
          h.push(y);
          var C = this.rollNode.getChildByName(p.toString()).getChildByName(v.toString());
          var _ = C.getComponent($YZJR_item.YZJR_item);
          var S = this.resultNode.getChildByName(p.toString()).getChildByName(v.toString());
          var B = S.getComponent($YZJR_item.YZJR_item);
          S.y = v * $YZJR_config.YZJR_config.gh - $YZJR_config.YZJR_config.gh / 2;
          C.active = false;
          S.active = true;
          S.zIndex = this.lineCount - v - 1;
          B.setType(_.scrType);
          B.setGold(_.isGold);
          var N = {
            result: B,
            roll: _,
            x: p,
            y: v,
            sort: m,
            gold: _.isGold,
            curSort: v - m
          };
          l.push(N);
          if (!(_.isGold && _.cardType != $YZJR_config.YZJR_config.item_type.baida)) {
            m++;
            v > u[p].height && (u[p].height = v);
          }
        }
      }
      d.push(m);
    }
    h = Array.from(new Set(h));
    u.sort(function (e, t) {
      return t.line - e.line;
    });
    n = function () {
      var e = cc.delayTime(0);
      var t = cc.callFunc(function () {
        gAudio.playSound("sound/symShrink", b);
        var e = .5;
        var t = function (t) {
          var o = l[t].result;
          var n = l[t].roll;
          if (n.isGold && n.cardType != $YZJR_config.YZJR_config.item_type.baida) {
            e = 1;
            if (o.showani) {
              n.node.active = true;
              n.reset();
              h = $YZJR_config.YZJR_config.item_type.baida;
              o.index > 1 && (h = 1e3 * o.index + $YZJR_config.YZJR_config.item_type.baida);
              n.node.parent.zIndex = $YZJR_config.YZJR_config.w + 1;
              o.node.parent.zIndex = $YZJR_config.YZJR_config.w + 1;
              o.playRewardAnim(2, function () {});
              n.changeWildAni(h);
              i.scheduleOnce(function () {
                gAudio.playSound("sound/symWildSpawn", b);
                o.node.active = false;
              }, .4);
            } else {
              n.reset();
              n.hideColor();
              i.scheduleOnce(function () {
                n.node.active = true;
                n.setType($YZJR_config.YZJR_config.item_type.baida);
                n.hideColor();
              }, .5);
              o.node.active = false;
            }
          } else {
            var r = l[t].sort;
            var c = (i.lineCount + r) * $YZJR_config.YZJR_config.gh - $YZJR_config.YZJR_config.gh / 2;
            n.node.y = c;
            n.node.zIndex = -r - 1;
            var s = i.testServer.resultMap[i.resultStep + 1];
            var u = l[t].x;
            var h = s[u][i.lineCount - d[u] + r];
            n.reset();
            h == $YZJR_config.YZJR_config.item_type.free && n.setShowAni(true);
            n.setType(h);
            if (o.showani) {
              o.playRewardAnim(2, function () {
                o.node.active = false;
              });
            } else {
              o.node.active = false;
            }
            n.node.active = true;
          }
          t == l.length - 1 && i.scheduleOnce(function () {
            a();
          }, e);
        };
        for (var o = 0; o < l.length; ++o) {
          t(o);
        }
      });
      i.node.stopAllActions();
      i.node.runAction(cc.sequence(e, t));
    };
    a = function () {
      i.node.stopAllActions();
      r();
    };
    var A = 0;
    r = function () {
      var e = [];
      var n = [];
      var a = 0;
      for (var r = 0; r < $YZJR_config.YZJR_config.w; ++r) {
        var s = [];
        var l = [];
        var d = 0;
        for (var h = 0; h < i.lineCount; ++h) {
          var p = o[r][h];
          var m = Boolean(p >= 0);
          s.push(d);
          if (m) {
            i.rollNode.getChildByName(r.toString()).getChildByName(h.toString()).getComponent($YZJR_item.YZJR_item);
            var v = i.resultNode.getChildByName(r.toString()).getChildByName(h.toString());
            if (!(v.getComponent($YZJR_item.YZJR_item).isGold && v.getComponent($YZJR_item.YZJR_item).cardType != $YZJR_config.YZJR_config.item_type.baida)) {
              l.push({
                x: r,
                y: h
              });
              d++;
            }
          }
        }
        d > a && (a = d);
        e.push(s);
        n.push(d);
        for (var y = 0; y < l.length; ++y) {
          var C = l[y];
          if (i.checkFree2) {
            e[C.x][C.y] = 0;
          } else {
            e[C.x][C.y] = d;
          }
        }
      }
      for (r = 0; r < n.length; r++) {
        n[r] > 0 && A++;
      }
      var _ = 0;
      var S = c ? .03 : .07;
      var B = c ? .07 : .1;
      var N = c ? .07 : .1;
      var w = c ? .07 : .1;
      var T = c ? .07 : .1;
      var J = 0;
      var x = 0;
      var k = function (t) {
        var a = u[t];
        var r = e[a.line];
        var c = i.rollNode.getChildByName(a.line.toString());
        if (n[a.line] > 0) {
          var s = cc.delayTime(_ * S);
          var l = cc.callFunc(function () {
            for (var e = 0; e < r.length; ++e) {
              var t = c.getChildByName(e.toString());
              var n = r[e];
              if (n > 0) {
                x++;
                var s = n * B;
                var l = n * $YZJR_config.YZJR_config.gh;
                var u = [cc.moveBy(s, 0, -l).easing(cc.easeIn(1.2)), cc.moveBy(N, 0, 20), cc.moveBy(w, 0, -20), cc.callFunc(function () {
                  if (++J >= x) {
                    J = 0;
                    if (i.checkFree2) {
                      R();
                    } else {
                      Z();
                    }
                  }
                })];
                var d = o[a.line][e];
                var h = Boolean(d >= 0);
                var p = t.getComponent($YZJR_item.YZJR_item);
                var m = i.resultNode.getChildByName(a.line.toString()).getChildByName(e.toString());
                var v = m.getComponent($YZJR_item.YZJR_item).isGold;
                if (h && !v || m.getComponent($YZJR_item.YZJR_item).cardType == $YZJR_config.YZJR_config.item_type.baida) {
                  var y = cc.delayTime(T);
                  u.unshift(y);
                }
                if ((d || e > $YZJR_config.YZJR_config.h) && p.cardType == $YZJR_config.YZJR_config.item_type.free) {
                  gAudio.playSound("sound/symScatter", b);
                  p.playFreeAni(4);
                  t.zIndex = 99 - e;
                }
                t.runAction(cc.sequence(u));
              }
            }
          });
          var d = cc.sequence(s, l);
          c.runAction(d);
          _++;
        }
      };
      for (r = 0; r < u.length; ++r) {
        k(r);
      }
      var Y = false;
      for (r = 0; r < e.length; r++) {
        var F = e[r];
        for (h = 0; h < F.length; h++) {
          if ((d = F[h]) > 0) {
            Y = true;
            break;
          }
        }
      }
      var Z = function () {
        i.resultStep++;
        i.resetRoll();
        i.setResult(false);
        i.checkRemove(i.resultStep, t);
      };
      i.scheduleOnce(function () {
        if (!Y) {
          if (i.checkFree2) {
            R();
          } else {
            Z();
          }
        }
      }, .2);
    };
    (function (e) {
      var t = .5;
      var o = false;
      var n = function (n) {
        var a = l[n].result;
        var r = l[n].x;
        if (a.cardType == $YZJR_config.YZJR_config.item_type.baida) {
          t = 1;
          o = true;
        }
        var c = cc.delayTime(.05 * r);
        var s = cc.callFunc(function () {
          a.playRewardAnim(1, function () {});
          n == l.length - 1 && i.scheduleOnce(function () {
            i.enableRewardMask(false);
            e && e();
          }, t);
        });
        var u = cc.sequence(c, s);
        a.node.runAction(u);
      };
      for (var a = 0; a < l.length; ++a) {
        n(a);
      }
      var r = 0;
      if (o) {
        var c = [];
        for (a = 0; a < l.length; ++a) {
          l[a].result.cardType == $YZJR_config.YZJR_config.item_type.baida && c.push(l[a].x);
        }
        (c = Array.from(new Set(c))).sort(function (e, t) {
          return e - t;
        });
        for (a = 0; a < c.length; a++) {
          var u = c[a] - 1;
          var d = i.nMulView.getChildByName(u.toString()).getChildByName("mul2").getComponent(cc.Label).string.split("x");
          r += Number(d[1]);
        }
        i.showMulAni(l, function () {
          i.showWinCount("cur", i.testServer.curWin[i.resultStep]);
        });
        i.scheduleOnce(function () {
          i.moveMulAni();
        }, 2);
      }
      var h = i.testServer.curWin[i.resultStep];
      i.myGold += h;
      i.setGoldNum(s.bag, i.myGold, true);
      i.showWinCount("cur", i.testServer.curWin[i.resultStep], null, r);
      if (i.isFree) {
        i.freeTotalGet += i.testServer.curWin[i.resultStep];
        i.setGoldNum(s.get, i.freeTotalGet, true);
      } else {
        i.setGoldNum(s.get, i.testServer.getTotalWin(i.resultStep), true);
      }
    })(n);
    var R = function () {
      i.setResultNode();
      i.checkFree2 = false;
      i.winCount.active = false;
      i.rewardMask.active = true;
      i.rewardMask.opacity = 0;
      var e = cc.fadeTo(.1, 180);
      i.rewardMask.runAction(e);
      i.midTips.active = false;
      i.freebgani.active = false;
      i.normalbgani.active = false;
      i.getFreeNode.active = true;
      i.playAnimClip(i.getFreeNode, true);
      i.duobaoani.active = true;
      i.duobaoani.getComponent(sp.Skeleton).setAnimation(0, "animation", true);
      gAudio.playSound("sound/heartbeatNoise", b);
      var t = [];
      for (var o = 0; o < $YZJR_config.YZJR_config.w; ++o) {
        var n = i.rollNode.getChildByName(o.toString());
        for (var a = 1; a < n.childrenCount; ++a) {
          var r = n.getChildByName(a.toString());
          if (r.getComponent($YZJR_item.YZJR_item).cardType == $YZJR_config.YZJR_config.item_type.free && r.y >= -20 && r.y <= 5 * $YZJR_config.YZJR_config.gh - $YZJR_config.YZJR_config.gh / 2 + 20) {
            var c = {
              roll: r,
              result: i.resultNode.getChildByName(o.toString()).getChildByName(a.toString())
            };
            t.push(c);
          }
        }
      }
      var s = function (e) {
        var i = t[e].roll;
        var o = t[e].result;
        var n = i.getComponent($YZJR_item.YZJR_item);
        var a = o.getComponent($YZJR_item.YZJR_item);
        o.active = true;
        o.x = i.x;
        o.y = i.y;
        a.setType(n.scrType);
        a.playFreeAni(1);
        for (var r = 0; r < 3; r++) {
          var c = cc.delayTime(.6 * r);
          var s = cc.callFunc(function () {
            var e = cc.scaleTo(.15, 1.2);
            var t = cc.scaleTo(.15, 1).easing(cc.easeBackOut());
            o.runAction(cc.sequence(e, t));
            gAudio.playSound("sound/heartbeat", b);
          });
          o.runAction(cc.sequence(c, s));
        }
      };
      for (o = 0; o < t.length; o++) {
        s(o);
      }
      var l = cc.delayTime(3);
      var u = cc.fadeTo(.1, 0);
      var d = cc.callFunc(function () {
        i.enableResultNode(false);
        i.rewardMask.active = false;
        for (var e = 0; e < t.length; e++) {
          var o = t[e].roll;
          o.getComponent($YZJR_item.YZJR_item);
          for (var n = 0; n < A; n++) {
            var a = cc.delayTime(.5 * n);
            var r = cc.scaleTo(.15, 1.2);
            var c = cc.scaleTo(.15, 1).easing(cc.easeBackOut());
            var s = cc.callFunc(function () {
              gAudio.playSound("sound/heartbeatSlowdrop", b);
            });
            o.runAction(cc.sequence(a, r, c, s));
          }
        }
        w();
      });
      i.rewardMask.runAction(cc.sequence(l, u, d));
    };
    var w = function () {
      var e = [];
      var n = [];
      var a = 0;
      for (var r = 0; r < $YZJR_config.YZJR_config.w; ++r) {
        var c = [];
        var s = [];
        var l = 0;
        for (var d = 0; d < i.lineCount; ++d) {
          var h = o[r][d];
          var p = Boolean(h >= 0);
          c.push(0);
          if (p) {
            var m = i.resultNode.getChildByName(r.toString()).getChildByName(d.toString());
            if (!(m.getComponent($YZJR_item.YZJR_item).isGold && m.getComponent($YZJR_item.YZJR_item).cardType != $YZJR_config.YZJR_config.item_type.baida)) {
              s.push({
                x: r,
                y: d
              });
              l++;
            }
          }
        }
        l > a && (a = l);
        e.push(c);
        n.push(l);
        for (var v = 0; v < s.length; ++v) {
          var y = s[v];
          e[y.x][y.y] = l;
        }
      }
      var C = 0;
      u.sort(function (e, t) {
        return e.line - t.line;
      });
      var _ = u.pop();
      u.unshift(_);
      var b = function (t) {
        var a = u[t];
        var r = e[a.line];
        var c = i.rollNode.getChildByName(a.line.toString());
        if (n[a.line] > 0) {
          var s = cc.delayTime(.5 * C);
          var l = cc.callFunc(function () {
            for (var e = 0; e < r.length; ++e) {
              var t = c.getChildByName(e.toString());
              var n = r[e];
              if (n > 0) {
                var s = .05 * n;
                var l = n * $YZJR_config.YZJR_config.gh;
                var u = [cc.moveBy(s, 0, -l).easing(cc.easeIn(1)), cc.moveBy(.05, 0, 20), cc.moveBy(.05, 0, -20), cc.callFunc(function () {})];
                var d = o[a.line][e];
                var h = Boolean(d >= 0);
                var p = i.resultNode.getChildByName(a.line.toString()).getChildByName(e.toString());
                var m = p.getComponent($YZJR_item.YZJR_item).isGold;
                if (h && !m || p.getComponent($YZJR_item.YZJR_item).cardType == $YZJR_config.YZJR_config.item_type.baida) {
                  var v = cc.delayTime(.05);
                  u.unshift(v);
                }
                t.runAction(cc.sequence(u));
              }
            }
          });
          var d = cc.sequence(s, l);
          c.runAction(d);
          C++;
        }
      };
      for (r = 0; r < u.length; ++r) {
        b(r);
      }
      var S = 0.15000000000000002 + .5 * C;
      var B = cc.delayTime(S);
      var N = cc.callFunc(function () {
        i.isFree || (i.midTips.active = true);
        i.resultStep++;
        i.resetRoll();
        i.setResult(false);
        i.checkRemove(i.resultStep, t);
      });
      i.node.stopAllActions();
      i.node.runAction(cc.sequence(B, N));
    };
  };
  _ctor.prototype.showMulAni = function (e, t) {
    var i = this;
    gAudio.playSound("sound/symWildActivate", b);
    var o = [];
    for (var n = 0; n < e.length; ++n) {
      e[n].result.cardType == $YZJR_config.YZJR_config.item_type.baida && o.push({
        x: e[n].x,
        y: e[n].y
      });
    }
    o.sort(function (e, t) {
      return t.x - e.x;
    });
    var a = [];
    o.forEach(function (e) {
      e.x in a && !(e.y < a[e.x].y) || (a[e.x] = e);
    });
    var r = Object.values(a);
    r.sort(function (e, t) {
      return t.x - e.x;
    });
    this.mulTag = [false, false, false, false];
    for (n = 0; n < r.length; n++) {
      var c = r[n].x;
      this.mulTag[c - 1] = true;
      this.tempMuls.splice(c - 1, 1);
    }
    r.sort(function (e, t) {
      return e.x - t.x;
    });
    this.nMulIndex += r.length;
    if (1 == r.length) {
      c = r[0].x - 1;
      var s = this.nMulView.getChildByName(c.toString());
      var l = cc.delayTime(.05 * c);
      var u = cc.callFunc(function () {
        s.getChildByName("bg").active = false;
        var e = s.getChildByName("mul");
        var o = s.getChildByName("mul2");
        e.active = false;
        o.active = true;
        o.x = 0;
        o.y = 20;
        o.opacity = 255;
        o.scale = 1;
        var n = s.getChildByName("ani2").getComponent(sp.Skeleton);
        n.node.active = true;
        var a = s.getChildByName("ani").getComponent(sp.Skeleton);
        a.node.active = true;
        a.node.y = 0;
        a.node.x = 0;
        var c = o.getComponent(cc.Label).string.split("x");
        if (Number(c[1]) > 2) {
          a.setAnimation(0, "jiubei_huang", false);
        } else {
          a.setAnimation(0, "jiubei_lan", false);
        }
        var l = i.mulaniname[r[0].y - 1];
        n.setAnimation(0, l, false);
        n.setCompleteListener(function () {
          n.setCompleteListener(null);
          n.node.active = false;
        });
        if (3 == r[0].y) {
          n.node.y = -20;
        } else {
          n.node.y = 0;
        }
        var u = i.winCount.convertToWorldSpaceAR(cc.v2(0, 0));
        var d = s.convertToNodeSpaceAR(u);
        var h = cc.scaleTo(.2, 1.4);
        var p = cc.moveTo(.2, cc.v2(0, 65));
        var m = cc.delayTime(.5);
        var g = cc.callFunc(function () {
          a.node.y = 65;
          a.setAnimation(0, "tx_beishu", false);
          a.setCompleteListener(function () {
            a.setCompleteListener(null);
            a.node.active = false;
          });
        });
        var f = cc.scaleTo(.1, 2);
        var v = cc.delayTime(.25);
        var y = cc.moveTo(.1, d);
        var C = cc.scaleTo(.15, 3);
        var _ = cc.fadeTo(.15, 0);
        var b = cc.delayTime(.3);
        var S = cc.callFunc(function () {
          t && t();
        });
        o.stopAllActions();
        o.runAction(cc.sequence(cc.spawn(h, p), m, g, f, v, y, cc.spawn(C, _), b, S));
      });
      s.stopAllActions();
      s.runAction(cc.sequence(l, u));
    } else {
      var d = [];
      if (2 == r.length) {
        if (1 == r[0].x && 2 == r[1].x || 2 == r[0].x && 3 == r[1].x || 3 == r[0].x && 4 == r[1].x) {
          d = [54, -65];
        } else if (1 == r[0].x && 3 == r[1].x || 2 == r[0].x && 4 == r[1].x) {
          d = [118, -121];
        } else {
          1 == r[0].x && 4 == r[1].x && (d = [175, -185]);
        }
      } else if (3 == r.length) {
        if (1 == r[0].x && 2 == r[1].x && 3 == r[2].x) {
          d = [118, 0, -121];
        } else if (1 == r[0].x && 2 == r[1].x && 4 == r[2].x) {
          d = [175, 54, -185];
        } else if (1 == r[0].x && 3 == r[1].x && 4 == r[2].x) {
          d = [175, -65, -185];
        } else {
          2 == r[0].x && 3 == r[1].x && 4 == r[2].x && (d = [118, 0, -121]);
        }
      } else {
        4 == r.length && (d = [175, 54, -65, -185]);
      }
      var h = 0;
      for (n = 0; n < r.length; n++) {
        c = r[n].x - 1;
        var p = this.nMulView.getChildByName(c.toString()).getChildByName("mul2").getComponent(cc.Label).string.split("x");
        h += Number(p[1]);
      }
      var m = function (e) {
        var o = r[e].x - 1;
        var n = f.nMulView.getChildByName(o.toString());
        var a = cc.delayTime(.05 * r[e].x);
        var c = cc.callFunc(function () {
          n.getChildByName("bg").active = false;
          var o = n.getChildByName("mul");
          var a = n.getChildByName("mul2");
          o.active = false;
          a.active = true;
          a.x = 0;
          a.y = 20;
          a.opacity = 255;
          a.scale = 1;
          var c = n.getChildByName("ani2").getComponent(sp.Skeleton);
          c.node.active = true;
          var s = n.getChildByName("ani").getComponent(sp.Skeleton);
          s.node.active = true;
          s.node.y = 0;
          s.node.x = 0;
          var l = a.getComponent(cc.Label).string.split("x");
          if (Number(l[1]) > 2) {
            s.setAnimation(0, "jiubei_huang", false);
          } else {
            s.setAnimation(0, "jiubei_lan", false);
          }
          var u = i.mulaniname[r[e].y - 1];
          c.setAnimation(0, u, false);
          c.setCompleteListener(function () {
            c.setCompleteListener(null);
            c.node.active = false;
          });
          if (3 == r[e].y) {
            c.node.y = -20;
          } else {
            c.node.y = 0;
          }
          if (1 == e) {
            var p = i.winCount.convertToWorldSpaceAR(cc.v2(0, 0));
            var m = n.convertToNodeSpaceAR(p);
            var g = cc.scaleTo(.2, 1.4);
            var f = cc.moveTo(.2, cc.v2(0, 65));
            var v = cc.delayTime(.5);
            var y = cc.moveTo(.2, cc.v2(d[e], 65));
            var C = cc.callFunc(function () {
              a.getComponent(cc.Label).string = "x" + h;
              s.node.x = d[e];
              s.node.y = 65;
              s.setAnimation(0, "tx_beishu", false);
              s.setCompleteListener(function () {
                s.setCompleteListener(null);
                s.node.active = false;
              });
            });
            var _ = cc.scaleTo(.1, 2);
            var b = cc.delayTime(.25);
            var S = cc.moveTo(.1, m);
            var B = cc.scaleTo(.15, 3);
            var N = cc.fadeTo(.15, 0);
            var A = cc.delayTime(.3);
            var R = cc.callFunc(function () {
              t && t();
            });
            a.stopAllActions();
            a.runAction(cc.sequence(cc.spawn(g, f), v, y, C, _, b, S, cc.spawn(B, N), A, R));
          } else {
            g = cc.scaleTo(.2, 1.4);
            f = cc.moveTo(.2, cc.v2(0, 65));
            var w = cc.delayTime(.5);
            y = cc.moveTo(.2, cc.v2(d[e], 65));
            var T = cc.callFunc(function () {
              a.active = false;
            });
            a.stopAllActions();
            a.runAction(cc.sequence(cc.spawn(g, f), w, y, T));
          }
        });
        n.stopAllActions();
        n.runAction(cc.sequence(a, c));
      };
      var f = this;
      for (n = 0; n < r.length; n++) {
        m(n);
      }
    }
  };
  _ctor.prototype.getArray = function (e) {
    if (0 == e) {
      return [2, 2, 2, 2, 4];
    }
    if (1 == e) {
      return [2, 2, 2, 4, 6];
    }
    if (2 == e) {
      return [2, 2, 4, 6, 8];
    }
    var t = [];
    for (var i = 0; i < 5; i++) {
      var o = 2 + 2 * i;
      t.push(o);
    }
    e -= 3;
    for (i = 0; i < e; i++) {
      t.shift();
      var n = t[t.length - 1] + 2;
      t.push(n);
    }
    return t;
  };
  _ctor.prototype.moveMulAni = function () {
    var e = this;
    var t = 0;
    for (var i = 0; i < this.mulTag.length; i++) {
      if (this.mulTag[i]) {
        (s = this.nMulView.getChildByName(i.toString())).active = false;
        s.x = 460;
        s.y = -114;
        t++;
      }
    }
    var o = this.tempMuls;
    switch (t) {
      case 4:
        for (i = 0; i < 4; i++) {
          var n = this.nMulView.getChildByName(i.toString());
          n.active = true;
          (O = n.getChildByName("bg")).active = true;
          var a = o[i + 1];
          O.getComponent(cc.Sprite).spriteFrame = a > 2 ? this.jiubei[1] : this.jiubei[0];
          var r = n.getChildByName("mul");
          var c = n.getChildByName("mul2");
          r.active = true;
          c.active = false;
          r.getComponent(cc.Label).string = "x" + a;
          c.getComponent(cc.Label).string = "x" + a;
        }
        var s = this.nMulView.getChildByName("4");
        var l = cc.bezierTo(.3, [cc.v2(295, -40), cc.v2(250, -51), cc.v2(this.mulPos[3], -131)]);
        var u = cc.moveTo(.2, cc.v2(this.mulPos[0], -131));
        s.runAction(cc.sequence(l, u));
        var d = this.nMulView.getChildByName("0");
        var h = cc.delayTime(.3);
        var p = cc.moveTo(.2, cc.v2(this.mulPos[4], -114));
        var m = cc.bezierTo(.3, [cc.v2(295, -40), cc.v2(250, -51), cc.v2(this.mulPos[3], -131)]);
        var g = cc.moveTo(.2, cc.v2(this.mulPos[1], -131));
        d.runAction(cc.sequence(h, p, m, g));
        var f = this.nMulView.getChildByName("1");
        var v = cc.delayTime(.6);
        var y = cc.moveTo(.2, cc.v2(this.mulPos[4], -114));
        var C = cc.bezierTo(.3, [cc.v2(295, -40), cc.v2(250, -51), cc.v2(this.mulPos[3], -131)]);
        var _ = cc.moveTo(.2, cc.v2(this.mulPos[2], -131));
        f.runAction(cc.sequence(v, y, C, _));
        var b = this.nMulView.getChildByName("2");
        var S = cc.delayTime(.9);
        var B = cc.moveTo(.2, cc.v2(this.mulPos[4], -114));
        var N = cc.bezierTo(.3, [cc.v2(295, -40), cc.v2(250, -51), cc.v2(this.mulPos[3], -131)]);
        b.runAction(cc.sequence(S, B, N));
        var A = this.nMulView.getChildByName("3");
        var R = cc.delayTime(1.2);
        var w = cc.moveTo(.2, cc.v2(this.mulPos[4], -114));
        var T = cc.callFunc(function () {
          for (var t = 0; t < 5; t++) {
            var i = e.nMulView.getChildByName(t.toString());
            i.active = true;
            i.x = e.mulPos[t];
            i.y = t > 3 ? -114 : -131;
            var n = i.getChildByName("bg");
            n.active = true;
            var a = o[t];
            n.getComponent(cc.Sprite).spriteFrame = a > 2 ? e.jiubei[1] : e.jiubei[0];
            var r = i.getChildByName("ani").getComponent(sp.Skeleton);
            r.node.y = 0;
            r.node.x = 0;
            var c = i.getChildByName("mul");
            var s = i.getChildByName("mul2");
            c.active = true;
            s.active = false;
            c.getComponent(cc.Label).string = "x" + a;
            s.getComponent(cc.Label).string = "x" + a;
          }
        });
        A.runAction(cc.sequence(R, w, T));
        break;
      case 3:
        var J = 2;
        var x = [];
        var k = [];
        for (i = 0; i < 4; i++) {
          var Y = this.nMulView.getChildByName(i.toString());
          if (Y.active) {
            x.push(Y);
          } else {
            Y.active = true;
            (O = Y.getChildByName("bg")).active = true;
            a = o[J];
            O.getComponent(cc.Sprite).spriteFrame = a > 2 ? this.jiubei[1] : this.jiubei[0];
            r = Y.getChildByName("mul");
            c = Y.getChildByName("mul2");
            r.active = true;
            c.active = false;
            r.getComponent(cc.Label).string = "x" + a;
            c.getComponent(cc.Label).string = "x" + a;
            J++;
            k.push(Y);
          }
        }
        for (i = 0; i < x.length; i++) {
          var F = x[i];
          var Z = cc.moveTo(.2, cc.v2(this.mulPos[i], -131));
          F.runAction(Z);
        }
        s = this.nMulView.getChildByName("4");
        var I = cc.delayTime(.3);
        l = cc.bezierTo(.3, [cc.v2(295, -40), cc.v2(250, -51), cc.v2(this.mulPos[3], -131)]);
        u = cc.moveTo(.2, cc.v2(this.mulPos[1], -131));
        s.runAction(cc.sequence(I, l, u));
        d = k[0];
        h = cc.delayTime(.6);
        p = cc.bezierTo(.3, [cc.v2(295, -40), cc.v2(250, -51), cc.v2(this.mulPos[3], -131)]);
        m = cc.moveTo(.2, cc.v2(this.mulPos[2], -131));
        d.runAction(cc.sequence(h, p, m));
        f = k[1];
        v = cc.delayTime(.9);
        y = cc.bezierTo(.3, [cc.v2(295, -40), cc.v2(250, -51), cc.v2(this.mulPos[3], -131)]);
        _ = cc.moveTo(.2, cc.v2(this.mulPos[3], -131));
        f.runAction(cc.sequence(v, y, _));
        b = k[2];
        R = cc.delayTime(1.2);
        w = cc.moveTo(.2, cc.v2(this.mulPos[4], -114));
        T = cc.callFunc(function () {
          for (var t = 0; t < 5; t++) {
            var i = e.nMulView.getChildByName(t.toString());
            i.active = true;
            i.x = e.mulPos[t];
            i.y = t > 3 ? -114 : -131;
            var n = i.getChildByName("bg");
            n.active = true;
            var a = o[t];
            n.getComponent(cc.Sprite).spriteFrame = a > 2 ? e.jiubei[1] : e.jiubei[0];
            var r = i.getChildByName("ani").getComponent(sp.Skeleton);
            r.node.y = 0;
            r.node.x = 0;
            var c = i.getChildByName("mul");
            var s = i.getChildByName("mul2");
            c.active = true;
            s.active = false;
            c.getComponent(cc.Label).string = "x" + a;
            s.getComponent(cc.Label).string = "x" + a;
          }
        });
        b.runAction(cc.sequence(R, w, T));
        break;
      case 2:
        J = 3;
        x = [];
        k = [];
        for (i = 0; i < 4; i++) {
          var M = this.nMulView.getChildByName(i.toString());
          if (M.active) {
            x.push(M);
          } else {
            M.active = true;
            (O = M.getChildByName("bg")).active = true;
            a = o[J];
            O.getComponent(cc.Sprite).spriteFrame = a > 2 ? this.jiubei[1] : this.jiubei[0];
            r = M.getChildByName("mul");
            c = M.getChildByName("mul2");
            r.active = true;
            c.active = false;
            r.getComponent(cc.Label).string = "x" + a;
            c.getComponent(cc.Label).string = "x" + a;
            J++;
            k.push(M);
          }
        }
        for (i = 0; i < x.length; i++) {
          var L = x[i];
          var P = cc.moveTo(.2, cc.v2(this.mulPos[i], -131));
          L.runAction(P);
        }
        s = this.nMulView.getChildByName("4");
        I = cc.delayTime(.3);
        l = cc.bezierTo(.3, [cc.v2(295, -40), cc.v2(250, -51), cc.v2(this.mulPos[3], -131)]);
        u = cc.moveTo(.2, cc.v2(this.mulPos[2], -131));
        s.runAction(cc.sequence(I, l, u));
        d = k[0];
        h = cc.delayTime(.6);
        p = cc.bezierTo(.3, [cc.v2(295, -40), cc.v2(250, -51), cc.v2(this.mulPos[3], -131)]);
        m = cc.moveTo(.2, cc.v2(this.mulPos[3], -131));
        d.runAction(cc.sequence(h, p, m));
        f = k[1];
        R = cc.delayTime(.9);
        w = cc.moveTo(.2, cc.v2(this.mulPos[4], -114));
        T = cc.callFunc(function () {
          for (var t = 0; t < 5; t++) {
            var i = e.nMulView.getChildByName(t.toString());
            i.active = true;
            i.x = e.mulPos[t];
            i.y = t > 3 ? -114 : -131;
            var n = i.getChildByName("bg");
            n.active = true;
            var a = o[t];
            n.getComponent(cc.Sprite).spriteFrame = a > 2 ? e.jiubei[1] : e.jiubei[0];
            var r = i.getChildByName("ani").getComponent(sp.Skeleton);
            r.node.y = 0;
            r.node.x = 0;
            var c = i.getChildByName("mul");
            var s = i.getChildByName("mul2");
            c.active = true;
            s.active = false;
            c.getComponent(cc.Label).string = "x" + a;
            s.getComponent(cc.Label).string = "x" + a;
          }
        });
        f.runAction(cc.sequence(R, w, T));
        break;
      case 1:
        J = 0;
        for (i = 0; i < 5; i++) {
          var G = this.nMulView.getChildByName(i.toString());
          if (!G.active) {
            var O;
            G.active = true;
            (O = G.getChildByName("bg")).active = true;
            a = o[4];
            O.getComponent(cc.Sprite).spriteFrame = a > 2 ? this.jiubei[1] : this.jiubei[0];
            r = G.getChildByName("mul");
            c = G.getChildByName("mul2");
            r.active = true;
            c.active = false;
            r.getComponent(cc.Label).string = "x" + a;
            c.getComponent(cc.Label).string = "x" + a;
            J = i;
            break;
          }
        }
        for (i = J + 1; i < 4; i++) {
          var j = this.nMulView.getChildByName(i.toString());
          var V = cc.moveTo(.2, cc.v2(this.mulPos[i - 1], -131));
          j.runAction(V);
        }
        s = this.nMulView.getChildByName("4");
        I = cc.delayTime(.3);
        l = cc.bezierTo(.3, [cc.v2(295, -40), cc.v2(250, -51), cc.v2(this.mulPos[3], -131)]);
        u = cc.moveTo(.2, cc.v2(this.mulPos[3], -131));
        s.runAction(cc.sequence(I, l, u));
        d = this.nMulView.getChildByName(J.toString());
        R = cc.delayTime(.6);
        w = cc.moveTo(.2, cc.v2(this.mulPos[4], -114));
        T = cc.callFunc(function () {
          for (var t = 0; t < 5; t++) {
            var i = e.nMulView.getChildByName(t.toString());
            i.active = true;
            i.x = e.mulPos[t];
            i.y = t > 3 ? -114 : -131;
            var n = i.getChildByName("bg");
            n.active = true;
            var a = o[t];
            n.getComponent(cc.Sprite).spriteFrame = a > 2 ? e.jiubei[1] : e.jiubei[0];
            var r = i.getChildByName("ani").getComponent(sp.Skeleton);
            r.node.y = 0;
            r.node.x = 0;
            var c = i.getChildByName("mul");
            var s = i.getChildByName("mul2");
            c.active = true;
            s.active = false;
            c.getComponent(cc.Label).string = "x" + a;
            s.getComponent(cc.Label).string = "x" + a;
          }
        });
        d.runAction(cc.sequence(R, w, T));
    }
  };
  _ctor.prototype.resetMul = function () {
    var e = this;
    this.tempMuls = [];
    for (var t = 0; t < $YZJR_config.YZJR_config.freeMuls.length; t++) {
      this.tempMuls.push($YZJR_config.YZJR_config.freeMuls[t]);
    }
    var i = function (t) {
      var i = o.nMulView.getChildByName(t.toString());
      var n = i.getChildByName("ani").getComponent(sp.Skeleton);
      var a = i.getChildByName("bg");
      var r = i.getChildByName("mul");
      var c = i.getChildByName("mul2");
      var s = r.getComponent(cc.Label).string.split("x");
      if (t < 4 && Number(s[1]) > 2) {
        a.active = false;
        n.node.active = true;
        var l = cc.delayTime(0);
        var u = cc.callFunc(function () {
          r.active = false;
          n.setAnimation(0, "beishu_bianhuan", false);
          n.setCompleteListener(function () {
            n.setCompleteListener(null);
            r.active = true;
            a.active = true;
            n.node.active = false;
            a.getComponent(cc.Sprite).spriteFrame = e.jiubei[0];
          });
        });
        n.node.runAction(cc.sequence(l, u));
      }
      r.getComponent(cc.Label).string = "x" + o.tempMuls[t];
      c.getComponent(cc.Label).string = "x" + o.tempMuls[t];
    };
    var o = this;
    for (t = 0; t < 5; t++) {
      i(t);
    }
    this.nMulIndex = 0;
    this.mulTag = [false, false, false, false];
  };
  _ctor.prototype.setMulNum = function (e) {
    var t = this.getArray(e);
    for (var i = 0; i < 5; i++) {
      var o = this.nMulView.getChildByName(i.toString());
      o.active = true;
      o.x = this.mulPos[i];
      o.y = i > 3 ? -114 : -131;
      var n = o.getChildByName("bg");
      n.active = true;
      var a = t[i];
      n.getComponent(cc.Sprite).spriteFrame = a > 2 ? this.jiubei[1] : this.jiubei[0];
      var r = o.getChildByName("mul");
      var c = o.getChildByName("mul2");
      r.active = true;
      c.active = false;
      r.getComponent(cc.Label).string = "x" + a;
      c.getComponent(cc.Label).string = "x" + a;
    }
  };
  _ctor.prototype.setResultNode = function () {
    var e = this.testServer;
    var t = e.resultMap[this.resultStep];
    for (var i = 0; i < $YZJR_config.YZJR_config.w; ++i) {
      var o = this.resultNode.getChildByName(i.toString());
      for (var n = 0; n < $YZJR_config.YZJR_config.h + e.showOther; ++n) {
        var a = t[i][n];
        var r = o.getChildByName(n.toString());
        var c = r.getComponent($YZJR_item.YZJR_item);
        c.setType(a);
        if (c.cardType == $YZJR_config.YZJR_config.item_type.free) {
          r.zIndex = 99 - n;
        } else if (c.cardType == $YZJR_config.YZJR_config.item_type.baida) {
          r.zIndex = 50 - n;
        } else if (c.cardType == $YZJR_config.YZJR_config.item_type.J6) {
          r.zIndex = 40 - n;
        } else {
          r.zIndex = this.lineCount - n - 1;
        }
        if (a > 1e3) {
          var s;
          s = Math.floor(a / 1e3);
          for (var l = 1; l < s; l++) {
            var u = o.getChildByName((n + l).toString()).getComponent($YZJR_item.YZJR_item);
            c.setType(a);
            u.setGold(c.isGold);
            o.getChildByName((n + l).toString()).zIndex = this.lineCount - n - 1 - l;
          }
          n += s - 1;
        }
      }
    }
  };
  _ctor.prototype.showFreeResult = function () {
    var e = this;
    gAudio.playMusic("sound/bgm_mg", b);
    this.freeResult.active = true;
    this.freeResult.opacity = 0;
    this.goldInfo2.active = false;
    this.freeResult.getChildByName("bg").active = false;
    this.scheduleOnce(function () {
      e.freeResult.getChildByName("bg").active = true;
    }, 1);
    var t = this.freeTotalGet;
    if (t > 0) {
      this.BigPrize = true;
      var i = cc.fadeTo(.3, 255);
      var o = this.freeResult.getChildByName("sure");
      o.active = false;
      var n = this.freeResult.getChildByName("btn_anim");
      n.active = false;
      var a = this.freeResult.getChildByName("count");
      a.active = false;
      this.freeResult.getChildByName("freecount").getComponent(cc.Label).string = this.freeTotalCount.toString();
      var r = cc.callFunc(function () {
        gAudio.playSound("sound/bgm_totalwin_main", b);
        e.freeBottomCount.active = false;
        e.freeBottomCount.getChildByName("count").active = false;
        e.freeBottomCount.getChildByName("remaining_fs").active = false;
        e.freeBottomCount.getChildByName("last_fs").active = false;
        if (e.isAutoRoll) {
          e.autoBtn.node.active = true;
        } else {
          e.rollBtn.node.active = true;
        }
        e.curGameState = l.ready;
        e.rollBtn.interactable = true;
        e.btnState = u.idle;
        e.setOptBtnEnable(true);
        e.optBtns.active = true;
        e.goldInfo.active = true;
        e.freeTipNode.active = false;
        a.active = true;
        a.getComponent(cc.Label).string = "0.00";
        var i = a.getComponent($GoldRoll.GoldRoll);
        i.play(0, t / e.testServer.goldRate, 3);
        i.endCall = function () {
          gAudio.stopSound("sound/bgm_totalwin_main");
          gAudio.playSound("sound/bgm_totalwin_end", b);
          e.onFreeResult = true;
          n.active = true;
          n.scale = 1;
          n.opacity = 255;
          o.active = true;
          var i = n.getComponent(sp.Skeleton);
          i.setAnimation(0, "anniu-start", false);
          i.setCompleteListener(function () {
            i.setCompleteListener(null);
            i.setAnimation(0, "anniu-loop", true);
          });
          var a = cc.delayTime(6);
          var r = cc.callFunc(function () {
            e.resultSureBtnCall(t);
          });
          e.freeResult.runAction(cc.sequence(a, r));
        };
        for (var r = 0; r < e.freeItems.length; r++) {
          e.freeItems[r].active = false;
        }
        e.nMulView.y = 0;
        cc.find("mask/mask", e.node).active = true;
        e.freebgani.active = false;
        e.normalbgani.active = true;
        e.normalbgani.getComponent(sp.Skeleton).setAnimation(0, "guang", true);
      });
      var c = cc.sequence(i, r);
      this.freeResult.stopAllActions();
      this.freeResult.runAction(c);
      var s = this.freeResult.getChildByName("bg_anim1");
      s.active = false;
      this.scheduleOnce(function () {
        s.active = true;
        s.getComponent(sp.Skeleton).setAnimation(0, "bg_jinbi", true);
      }, 1);
      var d = this.freeResult.getChildByName("bg_anim");
      d.active = true;
      d.opacity = 255;
      var p = d.getComponent(sp.Skeleton);
      p.clearTracks();
      p.setToSetupPose();
      p.setAnimation(0, "bg_start", false);
      p.setCompleteListener(function () {
        p.setCompleteListener(null);
        p.setAnimation(0, "bg_loop", true);
      });
    } else {
      this.freeBottomCount.active = false;
      this.freeBottomCount.getChildByName("count").active = false;
      this.freeBottomCount.getChildByName("remaining_fs").active = false;
      this.freeBottomCount.getChildByName("last_fs").active = false;
      this.freeTipNode.active = false;
      if (this.isAutoRoll) {
        this.autoBtn.node.active = true;
      } else {
        this.rollBtn.node.active = true;
      }
      this.curGameState = l.ready;
      this.rollBtn.interactable = true;
      this.btnState = u.idle;
      this.setOptBtnEnable(true);
      this.optBtns.active = true;
      for (var m = 0; m < this.freeItems.length; m++) {
        this.freeItems[m].active = false;
      }
      this.freebgani.active = false;
      this.normalbgani.active = true;
      this.normalbgani.getComponent(sp.Skeleton).setAnimation(0, "guang", true);
      this.nMulView.y = 0;
      cc.find("mask/mask", this.node).active = true;
      this.resultSureBtnCall(t);
    }
  };
  _ctor.prototype.freeResultBtnCall = function () {
    var e = this;
    if (!this.onFreeResult) {
      this.onFreeResult = true;
      gAudio.stopSound("sound/bgm_totalwin_main");
      gAudio.playSound("sound/bgm_totalwin_end", b);
      var t = this.freeTotalGet;
      this.freeResult.getChildByName("bg_anim1").getComponent(sp.Skeleton).setAnimation(0, "bg_jinbi", true);
      var i = this.freeResult.getChildByName("sure");
      var o = this.freeResult.getChildByName("btn_anim");
      var n = this.freeResult.getChildByName("count").getComponent($GoldRoll.GoldRoll);
      n.getComponent($GoldRoll.GoldRoll).pause();
      n.getComponent(cc.Label).string = t.toFixed(2);
      o.active = true;
      o.scale = 1;
      o.opacity = 255;
      i.active = true;
      var a = o.getComponent(sp.Skeleton);
      a.setAnimation(0, "anniu-start", false);
      a.setCompleteListener(function () {
        a.setCompleteListener(null);
        a.setAnimation(0, "anniu-loop", true);
      });
      var r = cc.delayTime(6);
      var c = cc.callFunc(function () {
        e.resultSureBtnCall(t);
      });
      this.freeResult.runAction(cc.sequence(r, c));
    }
  };
  _ctor.prototype.playMidTips = function () {
    var e;
    var t = this;
    for (var i = 0; i < this.midTips.childrenCount; ++i) {
      var o = this.midTips.children[i];
      o.active = false;
      o.stopAllActions();
      if (this.tipShowIndexArr[this.midTipShowIndex] == i) {
        o.active = true;
        e = o;
      }
    }
    var n = e.getBoundingBox().width;
    var a = e.parent.getBoundingBox().width;
    if (n < a) {
      e.anchorX = .5;
      e.x = a / 2;
      this.scheduleOnce(function () {
        t.midTipShowIndex++;
        if (t.midTipShowIndex >= t.midTips.childrenCount) {
          t.midTipShowIndex = 0;
          t.randomTipShowIndex();
        }
        t.playMidTips();
      }, 5.5);
    } else {
      e.anchorX = 0;
      e.x = 15;
      var r = cc.delayTime(2);
      var c = cc.moveTo(n / a * 6, cc.v2(-n - 20, 0));
      var s = cc.callFunc(function () {
        t.midTipShowIndex++;
        if (t.midTipShowIndex >= t.midTips.childrenCount) {
          t.midTipShowIndex = 0;
          t.randomTipShowIndex();
        }
        t.playMidTips();
      });
      e.runAction(cc.sequence(r, c, s));
    }
  };
  _ctor.prototype.randomTipShowIndex = function () {
    if (this.tipShowIndexArr.length <= 0) {
      for (var e = 0; e < this.midTips.childrenCount; ++e) {
        this.tipShowIndexArr.push(e);
      }
    }
    this.tipShowIndexArr.sort(function () {
      return Math.random() - .5;
    });
  };
  _ctor.prototype.bottomClick = function (e, t) {
    var i = this;
    this.testServer;
    switch (t) {
      case "start":
        this.btnState == u.roll && (this.continousClick = true);
        gAudio.playSound("sound/spinBtn", b);
        this.rollBegin();
        break;
      case "speed":
        gAudio.playSound("sound/menu_icon_press");
        this.isSpeed = !this.isSpeed;
        var o = this.isSpeed ? "已开启" : "已关闭";
        this.showTips("极速旋转" + o, "speed");
        this.setSpeedBtnState();
        break;
      case "sub_bet":
        if (this.isAutoRoll || this.curGameState == l.roll) {
          break;
        }
        this.curBet = this.testServer.getNextBet(this.curBet, false);
        this.setGoldNum(s.bet, this.curBet);
        this.goldScaleAnim(this.goldInfo.getChildByName("bet").getChildByName("num"), this.curBet);
        this.testServer.curBetStage <= 0 && this.showTips("最小投注");
        break;
      case "add_bet":
        if (this.isAutoRoll || this.curGameState == l.roll) {
          break;
        }
        this.curBet = this.testServer.getNextBet(this.curBet, true);
        this.setGoldNum(s.bet, this.curBet);
        this.goldScaleAnim(this.goldInfo.getChildByName("bet").getChildByName("num"), this.curBet);
        this.testServer.curBetStage >= this.testServer.betCount.length - 1 && this.showTips("最大投注");
        break;
      case "auto":
        if (this.isAutoRoll || this.isFree) {
          break;
        }
        gAudio.playSound("sound/menu_icon_press");
        this.autoCount = 0;
        gUI.showLayer(gConfig.layer.auto, {
          color: $YZJR_config.YZJR_config.theme_color,
          sure: function (e) {
            i.autoCount = e;
            i.readyAuto();
          },
          close: function () {
            i.autoCount = 0;
            i.isAutoRoll = false;
            i.enableAutoBtnAnim(false);
          },
          gold: this.goldInfo.getChildByName("gold").getChildByName("num").getComponent(cc.Label).string,
          bet: this.goldInfo.getChildByName("bet").getChildByName("num").getComponent(cc.Label).string,
          reward: this.goldInfo.getChildByName("reward").getChildByName("num").getComponent(cc.Label).string
        });
        break;
      case "yue_open":
        if (this.isFree || this.isAutoRoll) {
          break;
        }
        if (this.curGameState == l.roll) {
          break;
        }
        gAudio.playSound("sound/slider_effect");
        gUI.showLayer(gConfig.layer.balance, {
          gold: (this.myGold / this.testServer.goldRate).toFixed(2),
          color: $YZJR_config.YZJR_config.theme_color
        });
        break;
      case "show_menu":
        gAudio.playSound("sound/menu_icon_press");
        this.showBtns("menu");
        break;
      case "quit":
        gAudio.playSound("sound/menu_icon_press");
        gUI.showLayer(gConfig.layer.quit_game, $YZJR_config.YZJR_config.theme_color);
        break;
      case "betsel_open":
        if (this.isFree || this.isAutoRoll) {
          break;
        }
        if (this.curGameState == l.roll) {
          break;
        }
        gAudio.playSound("sound/menu_icon_press");
        gUI.showLayer(gConfig.layer.bet_custom, {
          betCount: this.testServer.panelInfo.betMoney,
          betMul: this.testServer.panelInfo.multiple,
          betBase: this.testServer.panelInfo.baseMultiple,
          bagGold: Number(cc.find("gold/num", this.goldInfo).getComponent(cc.Label).string),
          betGold: Number(cc.find("bet/num", this.goldInfo).getComponent(cc.Label).string),
          rewardGold: Number(cc.find("reward/num", this.goldInfo).getComponent(cc.Label).string),
          rate: this.testServer.goldRate,
          curBet: this.curBet,
          color: $YZJR_config.YZJR_config.theme_color,
          sure: function (e) {
            i.curBet = e.total;
            i.setGoldNum(s.bet, e.total);
            i.goldScaleAnim(i.goldInfo.getChildByName("bet").getChildByName("num"));
          }
        });
        break;
      case "sound":
        gAudio.playSound("sound/menu_icon_press");
        var n = gAudio.getMusicVolume();
        var a = gAudio.getSoundVolume();
        var r = Boolean(n);
        var c = Boolean(a);
        gAudio.setMusicVolume(r ? 0 : 1);
        gAudio.setSoundVolume(c ? 0 : 1);
        var d = gAudio.getMusicVolume() > 0 ? "sound" : "ic_soundoff";
        gHelper.loadPic("texture/common/icons/" + d, this.menuBtns.getChildByName("sound").getChildByName("btn"));
        break;
      case "odds":
        gAudio.playSound("sound/menu_icon_press");
        var h = [];
        for (var p = 1; p <= 4; ++p) {
          h.push("image/odds/odds" + p);
        }
        gUI.showLayer(gConfig.layer.odds, {
          pics: h,
          color: $YZJR_config.YZJR_config.theme_color,
          game: b
        });
        break;
      case "rule":
        gAudio.playSound("sound/menu_icon_press");
        var m = [];
        for (p = 1; p <= 4; ++p) {
          m.push("image/rule/rule" + p);
        }
        gUI.showLayer(gConfig.layer.rule, {
          pics: m,
          color: $YZJR_config.YZJR_config.theme_color,
          game: b
        });
        break;
      case "record":
        if (this.isFree || this.isAutoRoll) {
          break;
        }
        if (this.curGameState == l.roll) {
          break;
        }
        gAudio.playSound("sound/menu_icon_press");
        gUI.showLayer(gConfig.layer.bet_record, {
          rate: this.testServer.goldRate,
          color: $YZJR_config.YZJR_config.theme_color,
          freeType: $YZJR_config.YZJR_config.item_type.free,
          mulConfig: $YZJR_config.YZJR_config.item_mul,
          custom: function (e) {
            gUI.showLayer("prefab/YZJR_BetDetail", {
              goldRate: i.testServer.goldRate,
              mulConfig: $YZJR_config.YZJR_config.item_mul,
              freeType: $YZJR_config.YZJR_config.item_type.free,
              color: e.color,
              detailId: e.detailId,
              order: e.order
            }, b);
          }
        });
        break;
      case "close_menu":
        gAudio.playSound("sound/menu_icon_press");
        this.showBtns("opt");
    }
  };
  _ctor.prototype.newRecordMap = function () {};
  _ctor.prototype.newRecordItem = function () {};
  _ctor.prototype.autoStopClick = function () {
    var e = this;
    if (!this.isAutoFade) {
      this.rollBtn.node.active = true;
      var t = cc.fadeTo(.2, 0);
      var i = cc.callFunc(function () {
        e.isAutoRoll = false;
        e.autoCount = 0;
        e.autoBtn.node.active = false;
        e.isAutoFade = false;
      });
      this.enableAutoBtnAnim(false);
      this.isAutoFade = true;
      this.autoBtn.node.stopAllActions();
      this.autoBtn.node.runAction(cc.sequence(t, i));
    }
  };
  _ctor.prototype.showBtns = function (e, t) {
    var i = this;
    undefined === t && (t = true);
    if (!this.onBtnAction) {
      var o = "opt" == e;
      this.rollBtn.node.active = o;
      this.soundSmallTip.active = o && gAudio.getMusicVolume() <= 0;
      if (!t) {
        this.optBtns.active = o;
        return void (this.menuBtns.active = !o);
      }
      this.onBtnAction = true;
      this.optBtns.active = true;
      this.menuBtns.active = true;
      this.btnAction(o ? "show" : "fade", this.optBtns);
      this.btnAction(o ? "fade" : "show", this.menuBtns, function () {
        i.onBtnAction = false;
      });
    }
  };
  _ctor.prototype.btnAction = function (e, t, i) {
    var o = function (o) {
      var n = t.children[o];
      n.active = true;
      var a = n.pre_y;
      isNaN(Number(a)) && (a = n.pre_y = n.y);
      var r = "show" == e;
      var c = r ? -150 : 150;
      n.y = r ? a + c : a;
      n.opacity = r ? 0 : 255;
      var s = cc.moveTo(.17, cc.v2(n.x, n.y - c));
      var l = cc.fadeTo(.17, r ? 255 : 0);
      var u = cc.spawn(s, l);
      var d = cc.callFunc(function () {
        n.active = r;
        o == t.childrenCount - 1 && i && i();
      });
      var h = cc.sequence(u, d);
      n.runAction(h);
    };
    for (var n = 0; n < t.childrenCount; ++n) {
      o(n);
    }
  };
  _ctor.prototype.setGoldColor = function (e) {
    var t = "roll_stop" == e ? cc.color(132, 235, 249) : cc.color(255, 255, 255);
    for (var i = 0; i < this.goldInfo.childrenCount; ++i) {
      this.goldInfo.children[i].getChildByName("num").color = t;
    }
    for (i = 0; i < this.goldInfo2.childrenCount; ++i) {
      this.goldInfo2.children[i].getChildByName("num").color = t;
    }
  };
  _ctor.prototype.setGoldNum = function (e, t, i) {
    undefined === i && (i = false);
    t /= this.testServer.goldRate;
    var o = "";
    if (e == s.bag) {
      o = "gold";
    } else if (e == s.bet) {
      o = "bet";
    } else {
      e == s.get && (o = "reward");
    }
    var n = this.goldInfo.getChildByName(o).getChildByName("num").getComponent(cc.Label);
    var a = this.goldInfo2.getChildByName(o).getChildByName("num").getComponent(cc.Label);
    if (i) {
      var r = n.node.getComponent($GoldRoll.GoldRoll);
      if (r) {
        r.play(n.string, t, .5);
      } else {
        n.string = Number(t).toFixed(2);
      }
      var c = a.node.getComponent($GoldRoll.GoldRoll);
      if (c) {
        c.play(a.string, t, .5);
      } else {
        a.string = Number(t).toFixed(2);
      }
    } else {
      n.string = Number(t).toFixed(2);
      a.string = Number(t).toFixed(2);
    }
  };
  _ctor.prototype.setThemeColor = function (e) {
    for (var t = 0; t < this.goldInfo.childrenCount; ++t) {
      this.goldInfo.children[t].getChildByName("icon").color = e;
    }
    for (t = 0; t < this.goldInfo2.childrenCount; ++t) {
      this.goldInfo2.children[t].getChildByName("icon").color = e;
    }
    var i = {
      sub: {
        color: e,
        normal: e,
        press: cc.color(e.r, e.g, e.b, 127.5),
        hover: e,
        disable: cc.color(e.r, e.g, e.b, 76.5)
      },
      add: {
        color: e,
        normal: e,
        press: cc.color(e.r, e.g, e.b, 127.5),
        hover: e,
        disable: cc.color(e.r, e.g, e.b, 76.5)
      },
      menu: {
        color: cc.color(255, 255, 255),
        normal: cc.color(255, 255, 255),
        press: cc.color(255, 255, 255, 127.5),
        hover: cc.color(255, 255, 255),
        disable: cc.color(255, 255, 255, 76.5)
      }
    };
    var o = i.sub;
    var n = this.optBtns.getChildByName("sub");
    var a = n.getChildByName("btn").getComponent(cc.Button);
    a.node.color = o.color;
    a.normalColor = o.normal;
    a.pressedColor = o.press;
    a.hoverColor = o.hover;
    a.disabledColor = o.disable;
    for (var r = 0; r < a.node.childrenCount; ++r) {
      a.node.children[r].color = o.color;
    }
    o = i.add;
    (a = (n = this.optBtns.getChildByName("add")).getChildByName("btn").getComponent(cc.Button)).node.color = o.color;
    a.normalColor = o.normal;
    a.pressedColor = o.press;
    a.hoverColor = o.hover;
    a.disabledColor = o.disable;
    for (r = 0; r < a.node.childrenCount; ++r) {
      a.node.children[r].color = o.color;
    }
    o = i.menu;
    (a = (n = this.optBtns.getChildByName("menu")).getChildByName("btn").getComponent(cc.Button)).node.color = o.color;
    a.normalColor = o.normal;
    a.pressedColor = o.press;
    a.hoverColor = o.hover;
    a.disabledColor = o.disable;
    for (r = 0; r < a.node.childrenCount; ++r) {
      a.node.children[r].color = o.color;
    }
    o = i.auto;
    (a = (n = this.optBtns.getChildByName("auto")).getChildByName("btn").getComponent(cc.Button)).node.color = e;
    for (r = 0; r < a.node.childrenCount; ++r) {
      a.node.children[r].color = e;
    }
    o = i.speed;
    (a = (n = this.optBtns.getChildByName("speed")).getChildByName("btn").getComponent(cc.Button)).node.color = e;
    for (r = 0; r < a.node.childrenCount; ++r) {
      a.node.children[r].color = e;
    }
    var c = {
      quit: {
        color: e,
        normal: e,
        press: cc.color(e.r, e.g, e.b, 127.5),
        hover: e,
        disable: cc.color(e.r, e.g, e.b, 127.5)
      },
      sound: {
        color: e,
        normal: e,
        press: cc.color(e.r, e.g, e.b, 127.5),
        hover: e,
        disable: cc.color(e.r, e.g, e.b, 127.5)
      },
      peilv: {
        color: e,
        normal: e,
        press: cc.color(e.r, e.g, e.b, 127.5),
        hover: e,
        disable: cc.color(e.r, e.g, e.b, 127.5)
      },
      rule: {
        color: e,
        normal: e,
        press: cc.color(e.r, e.g, e.b, 127.5),
        hover: e,
        disable: cc.color(e.r, e.g, e.b, 127.5)
      },
      record: {
        color: e,
        normal: e,
        press: cc.color(e.r, e.g, e.b, 127.5),
        hover: e,
        disable: cc.color(e.r, e.g, e.b, 127.5)
      },
      close: {
        color: cc.color(255, 255, 255),
        normal: cc.color(255, 255, 255),
        press: cc.color(255, 255, 255, 76.5),
        hover: cc.color(255, 255, 255),
        disable: cc.color(255, 255, 255, 76.5)
      }
    };
    for (var s in c) {
      var l = c[s];
      var u = this.menuBtns.getChildByName(s).getChildByName("btn").getComponent(cc.Button);
      u.node.color = l.color;
      u.normalColor = l.normal;
      u.pressedColor = l.press;
      u.hoverColor = l.hover;
      u.disabledColor = l.disable;
    }
  };
  _ctor.prototype.showWinCount = function (e, t, i, o) {
    undefined === o && (o = 0);
    t = (t / this.testServer.goldRate).toFixed(2);
    this.midTips.active = false;
    this.winCount.active = true;
    this.getFreeNode.active = false;
    var n = this.winCount.getChildByName("cur_win");
    var a = this.winCount.getChildByName("total_win");
    n.active = "cur" == e;
    a.active = "total" == e;
    var r = this.winCount.getChildByName("count").getComponent(cc.Label);
    r.string = gHelper.addThousand(t);
    this.freeTipNode.active = false;
    var c = this.winGoldAnim.getChildByName("boom");
    c.getComponent(sp.Skeleton).setAnimation(0, "com_boom", false);
    var s = this.winGoldAnim.getChildByName("bg").getComponent(sp.Skeleton);
    var l = this.node.getChildByName("win_btn");
    l.off("click");
    var u = 3.5 * this.curBet;
    if ("cur" == e) {
      this.winCount.scale = 0;
      var d = cc.scaleTo(.2, 1.2);
      var p = cc.scaleTo(.1, 1);
      this.winCount.runAction(cc.sequence(d, p));
      if (o > 1) {
        var m = (Number(t) / Number(o)).toFixed(2);
        r.string = gHelper.addThousand(m);
        n.active = false;
        gAudio.playSound("sound/prizeSmallwin", b);
        this.scheduleOnce(function () {
          i && i();
        }, .3);
      } else {
        if (this.nMulIndex > 0) {
          gAudio.playSound("sound/prizeSmallwinMultiplied", b);
        } else {
          gAudio.playSound("sound/prizeSmallwin", b);
        }
        n.active = true;
        if (Number(t) >= u && this.curLevel < u) {
          this.curLevel = 2;
          s.setAnimation(0, "v1-v2", false);
          s.setCompleteListener(function () {
            s.setCompleteListener(null);
            s.setAnimation(0, "v2-idle", true);
          });
        } else if (2 == this.curLevel) {
          s.setAnimation(0, "v1-v2", false);
          s.setCompleteListener(function () {
            s.setCompleteListener(null);
            s.setAnimation(0, "v2-idle", true);
          });
        } else {
          s.setAnimation(0, "v1-idle", true);
        }
        this.scheduleOnce(function () {
          i && i();
        }, .3);
      }
    }
    if ("total" == e) {
      var g = 3.5 * this.curBet;
      var f = 20 * this.curBet;
      if (Number(t) >= f) {
        s.setAnimation(0, "v2-v3", false);
        s.setCompleteListener(function () {
          s.setCompleteListener(null);
          s.setAnimation(0, "v3-idle", true);
        });
        if (this.BigPrize) {
          gAudio.playSound("sound/prizeInfobarTotalwin", b);
          this.scheduleOnce(function () {
            i && i();
          }, 1);
        } else {
          var v = this.winCount.getChildByName("count").getComponent($GoldRoll.GoldRoll);
          v.play(0, t, 2);
          v.endCall = function () {
            gAudio.stopSound("sound/prizeInfobarTotalwinMedMain");
            gAudio.playSound("sound/prizeInfobarTotalwinMedEnd", b);
            c.getComponent(sp.Skeleton).setAnimation(0, "com_light", false);
          };
          this.scheduleOnce(function () {
            i && i();
          }, 2.5);
          gAudio.playSound("sound/prizeInfobarTotalwinMedMain", b);
          l.on("click", function () {
            v.pause();
            r.string = gHelper.addThousand(t);
            gAudio.stopSound("sound/prizeInfobarTotalwinMedMain");
            gAudio.playSound("sound/prizeInfobarTotalwinMedEnd", b);
            c.getComponent(sp.Skeleton).setAnimation(0, "com_light", false);
            l.off("click");
          });
        }
      } else if (Number(t) >= g) {
        s.setAnimation(0, "v1-v2", false);
        s.setCompleteListener(function () {
          s.setCompleteListener(null);
          s.setAnimation(0, "v2-idle", true);
        });
        this.curBet;
        if (this.BigPrize) {
          gAudio.playSound("sound/prizeInfobarTotalwin", b);
          this.scheduleOnce(function () {
            i && i();
          }, 1);
        } else {
          var y = this.winCount.getChildByName("count").getComponent($GoldRoll.GoldRoll);
          y.play(0, t, 2);
          y.endCall = function () {
            gAudio.stopSound("sound/prizeInfobarTotalwinMedMain");
            gAudio.playSound("sound/prizeInfobarTotalwinMedEnd", b);
            c.getComponent(sp.Skeleton).setAnimation(0, "com_light", false);
          };
          gAudio.playSound("sound/prizeInfobarTotalwinMedMain", b);
          this.scheduleOnce(function () {
            i && i();
          }, 2.5);
          l.on("click", function () {
            y.pause();
            r.string = gHelper.addThousand(t);
            gAudio.stopSound("sound/prizeInfobarTotalwinMedMain");
            gAudio.playSound("sound/prizeInfobarTotalwinMedEnd", b);
            c.getComponent(sp.Skeleton).setAnimation(0, "com_light", false);
            l.off("click");
          });
        }
      } else {
        gAudio.playSound("sound/prizeInfobarTotalwin", b);
        s.setAnimation(0, "v1-idle", true);
        this.scheduleOnce(function () {
          i && i();
        }, .6);
      }
      this.BigPrize = false;
    }
  };
  _ctor.prototype.setOptBtnEnable = function (e) {
    var t = ["sub", "add", "auto", "menu"];
    for (var i = 0; i < t.length; ++i) {
      var o = this.optBtns.getChildByName(t[i]).getChildByName("btn");
      o.getComponent(cc.Button).interactable != e && (o.getComponent(cc.Button).interactable = e);
      this.curBet <= this.testServer.betCount[0] && "sub" == t[i] && (o.getComponent(cc.Button).interactable = false);
      this.curBet >= this.testServer.betCount[this.testServer.betCount.length - 1] && "add" == t[i] && (o.getComponent(cc.Button).interactable = false);
      "auto" == t[i] && (this.optBtns.getChildByName(t[i]).getChildByName("btn").opacity = e ? 255 : 38.25);
      var n = o.getChildByName("max");
      n && (n.active = !o.getComponent(cc.Button).interactable);
    }
  };
  _ctor.prototype.readyAuto = function () {
    var e = this;
    this.setOptBtnEnable(false);
    this.autoBtn.node.active = true;
    this.autoBtn.interactable = false;
    this.rollBtn.interactable = false;
    this.autoBtn.node.opacity = 0;
    this.autoBtn.node.getChildByName("count").getComponent(cc.Label).string = this.autoCount.toString();
    var t = cc.fadeTo(.3, 255);
    var i = cc.delayTime(.3);
    var o = cc.callFunc(function () {
      e.autoBtn.interactable = true;
      e.enableAutoBtnAnim(true);
      e.rollBtn.node.active = false;
      e.isAutoRoll = true;
      e.autoCount--;
      e.autoBtn.node.getChildByName("count").getComponent(cc.Label).string = e.autoCount.toString();
      e.rollBegin();
    });
    this.autoBtn.node.stopAllActions();
    this.autoBtn.node.runAction(cc.sequence(t, i, o));
  };
  _ctor.prototype.goldScaleAnim = function (e, t) {
    undefined === t && (t = 0);
    e.stopAllActions();
    var i = 1;
    if (t) {
      var o = this.betCountScale[t];
      o && (i += o);
    }
    i > 1.65 && (i = 1.65);
    var n = cc.scaleTo(.1, i);
    var a = cc.scaleTo(.1, .85);
    var r = cc.scaleTo(.1, 1).easing(cc.easeBounceInOut());
    var c = cc.scaleTo(.1, 1.15);
    var s = cc.scaleTo(.1, 1).easing(cc.easeBounceInOut());
    e.runAction(cc.sequence(n, a, r, c, s));
  };
  _ctor.prototype.setSpeedBtnState = function () {
    var e = this.optBtns.getChildByName("speed").getChildByName("btn");
    var t = this.isSpeed ? "texture/common/icons/speed" : "texture/common/icons/txt_turbo_off";
    gHelper.loadPic(t, e);
    e.children[0].active = false;
    e.children[1].active = !this.isSpeed;
    e.children[2].active = false;
    var i = this.optBtns.getChildByName("speed").getChildByName("anim");
    i.active = false;
    i.color = $YZJR_config.YZJR_config.theme_color;
    if (this.isSpeed) {
      i.active = true;
      var o = i.getComponent(sp.Skeleton);
      o.setAnimation(0, "com_but_jisu_star", false);
      o.setCompleteListener(function () {
        o.setCompleteListener(null);
        e.children[2].active = true;
        o.setAnimation(0, "com_but_jisu_loop", true);
      });
    }
  };
  _ctor.prototype.enableAutoBtnAnim = function (e) {
    var t = this.optBtns.getChildByName("auto").getChildByName("anim");
    t.active = e;
    t.color = $YZJR_config.YZJR_config.theme_color;
    var i = t.getComponent(sp.Skeleton);
    t.stopAllActions();
    var o = cc.delayTime(1);
    var n = cc.callFunc(function () {
      i.setAnimation(0, "com_but_zidong", false);
    });
    t.runAction(cc.repeatForever(cc.sequence(o, n)));
  };
  _ctor.prototype.showTips = function (e, t) {
    var i = this;
    undefined === t && (t = "");
    var o = Boolean(t);
    var n = this.popTip.children[0];
    o && (e = " " + e);
    n.getChildByName("des").getComponent(cc.Label).string = e;
    var a = n.getChildByName("icon");
    a.active = o;
    if ("bag" == t) {
      gHelper.loadPic("texture/common/icons/wallet", a);
    } else if ("speed" == t) {
      var r = this.isSpeed ? "shandian" : "speed_off";
      gHelper.loadPic("texture/common/icons/" + r, a);
    }
    this.popTip.active = true;
    this.popTip.scale = 1.1;
    this.popTip.opacity = 255;
    var c = cc.scaleTo(.1, 1.25);
    var s = cc.scaleTo(.1, 1);
    var l = cc.delayTime(2);
    var u = cc.fadeTo(1, 0);
    var d = cc.callFunc(function () {
      i.popTip.active = false;
    });
    this.popTip.stopAllActions();
    this.popTip.runAction(cc.sequence(c, s, l, u, d));
  };
  _ctor.prototype.screenStopClick = function (e) {
    var t = this.curGameState;
    if (!this.isFree) {
      t == l.roll && (this.needQuickStop = true);
      var i = e.getLocationX();
      var o = e.getLocationY();
      var n = this.node.convertToNodeSpaceAR(cc.v2(i, o));
      if (!this.pointAni.active) {
        this.pointAni.active = true;
        this.pointAni.opacity = 255;
        this.pointAni.x = n.x;
        this.pointAni.y = n.y;
        this.pointAni.getComponent(sp.Skeleton).setAnimation(0, "animation", false);
      }
    }
  };
  _ctor.prototype.screenMulClick = function (e) {
    if (this.curGameState == l.ready && !this.isAutoRoll && !this.isFree) {
      var t = e.getLocationX();
      var i = e.getLocationY();
      var o = this.itemInfoView.getChildByName("bg");
      var n = this.rollNode.convertToWorldSpaceAR(cc.v2(0, 0));
      var a = (cc.winSize.width - $YZJR_config.YZJR_config.gw * $YZJR_config.YZJR_config.w) / 2;
      if (!(i < n.y || i > n.y + $YZJR_config.YZJR_config.gh * $YZJR_config.YZJR_config.h || t < a || t > cc.winSize.width - a)) {
        gAudio.playSound("sound/uiInfo", b);
        var r = Math.floor((t - a) / $YZJR_config.YZJR_config.gw);
        var c = this.rollNode.getChildByName(r.toString());
        var s = r <= 2 ? "right" : "left";
        var u = Math.floor((i - n.y) / $YZJR_config.YZJR_config.gh) + 1;
        var d = c.getChildByName("" + u).getComponent($YZJR_item.YZJR_item);
        var h = d.cardType;
        var p = "info_";
        h != $YZJR_config.YZJR_config.item_type.free && h != $YZJR_config.YZJR_config.item_type.baida || (p = "hu_");
        p += s;
        d.isGold;
        var m = 0;
        var v = 1;
        var y = h;
        for (var C = 1; C < c.childrenCount; C++) {
          if ((S = c.getChildByName(C.toString()).getComponent($YZJR_item.YZJR_item)).scrType > 1e3) {
            var _ = S.index;
            if (u >= C && u <= C + _ - 1) {
              v = _;
              y = S.scrType;
              S.isGold;
              m = C;
            }
          }
        }
        for (C = 0; C < this.itemInfoView.childrenCount; ++C) {
          var S;
          "bg" != (S = this.itemInfoView.children[C]).name && (S.active = false);
        }
        if (!o.active) {
          o.active = true;
          o.opacity = 0;
          var B = cc.fadeTo(.15, 130);
          o.stopAllActions();
          o.runAction(B);
        }
        var N = this.itemInfoView.getChildByName(p);
        N.active = true;
        if (h != $YZJR_config.YZJR_config.item_type.free && h != $YZJR_config.YZJR_config.item_type.baida) {
          var A = Object.keys($YZJR_config.YZJR_config.item_mul[h]);
          for (C = 0; C < A.length; ++C) {
            var R = A[C];
            N.getChildByName("count" + (A.length - C)).getComponent(cc.Label).string = R;
            N.getChildByName("mul" + (A.length - C)).getComponent(cc.Label).string = $YZJR_config.YZJR_config.item_mul[h][Number(R)];
          }
        } else {
          var w = N.children[0];
          var T = h == $YZJR_config.YZJR_config.item_type.free ? "4个夺宝符号可触发免费旋转。" : "百搭符号可替代除夺宝符号外的所有符号。";
          w.getComponent(cc.Label).string = T;
        }
        var J = N.getChildByName("card").getComponent($YZJR_item.YZJR_item);
        var x = "right" == s ? $YZJR_config.YZJR_config.gw / 2 + 40 : -$YZJR_config.YZJR_config.gw / 2 - 40;
        J.node.x = x;
        J.node.y = [0, -58, -118, -177][v - 1];
        J.reset();
        J.setType(y);
        J.setGold(d.isGold);
        J.showColor();
        x = "right" == s ? -40 : $YZJR_config.YZJR_config.gw + 40;
        var k;
        var Y = r * $YZJR_config.YZJR_config.gw + a + x;
        k = v > 1 ? (m + v / 2 - 1) * $YZJR_config.YZJR_config.gh + n.y : u * $YZJR_config.YZJR_config.gh + n.y - $YZJR_config.YZJR_config.gh / 2;
        var F = this.itemInfoView.convertToNodeSpaceAR(cc.v2(Y, k));
        N.x = F.x;
        N.y = F.y;
        N.getComponent(cc.Sprite).spriteFrame = this.mulInfoBg[v - 1];
        var Z = cc.fadeTo(.15, 255);
        N.opacity = 0;
        N.stopAllActions();
        N.runAction(Z);
      }
    }
  };
  _ctor.prototype.screenMulFade = function () {
    var e = function (e) {
      var i = t.itemInfoView.children[e];
      var o = cc.fadeTo(.1, 0);
      var n = cc.callFunc(function () {
        i.active = false;
      });
      var a = cc.sequence(o, n);
      i.stopAllActions();
      i.runAction(a);
    };
    var t = this;
    for (var i = 0; i < this.itemInfoView.childrenCount; ++i) {
      e(i);
    }
  };
  _ctor.prototype.showFreeAgain = function (e, t, i) {
    var o = this;
    gAudio.playSound("sound/prizeInfobarTotalwinMedEnd", b);
    this.freeAgain.active = true;
    this.freeAgain.opacity = 255;
    var n = this.freeagainMask;
    n.active = true;
    n.opacity = 0;
    n.stopAllActions();
    n.runAction(cc.fadeTo(.1, 185));
    this.freeAgainCount.string = "+" + t;
    this.freeAgain.getChildByName("anim").getComponent(sp.Skeleton).setAnimation(0, "mfzmf_tc", false);
    var a = this.freeAgain.getChildByName("anim1");
    a.active = false;
    a.opacity = 255;
    var r = this.freeBottomCount.getChildByName("count");
    for (var c = 0; c < t; c++) {
      var s = cc.delayTime(.19 * c + 1);
      var l = cc.moveTo(.03, cc.v2(r.x, 75));
      var u = cc.callFunc(function () {
        var e = r.getComponent(cc.Label).string;
        r.getComponent(cc.Label).string = "" + (Number(e) + 1);
      });
      var d = cc.moveTo(.15, cc.v2(r.x, 100));
      var h = cc.callFunc(function () {
        a.active = true;
        a.getComponent(sp.Skeleton).setAnimation(0, "mfzmf_number", false);
        gAudio.playSound("sound/fsWonRemainingIncrease", b);
      });
      r.runAction(cc.sequence(s, l, u, d, h));
    }
    var p = cc.delayTime(1.2 + .19 * t);
    var m = cc.fadeTo(.1, 0);
    var g = cc.callFunc(function () {
      n.active = false;
      r.stopAllActions();
      o.freeAgain.active = false;
      i();
    });
    this.freeAgain.stopAllActions();
    this.freeAgain.runAction(cc.sequence(p, m, g));
  };
  _ctor.prototype.playAnimClip = function (e, t) {
    e.getComponent(cc.Animation).play().wrapMode = t ? cc.WrapMode.Loop : cc.WrapMode.Normal;
  };
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "rollNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "resultNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "goldInfo", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "goldInfo2", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "menuBtns", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "optBtns", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "speedMask", undefined);
  cc__decorate([ccp_property(cc.Prefab)], _ctor.prototype, "rollItem", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "rollBtn", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "rewardMask", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeagainMask", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "speedAnim", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeView", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeResult", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "nMulView", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "winGoldAnim", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeBottomCount", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "midTips", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "winCount", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "autoBtn", undefined);
  cc__decorate([ccp_property(cc.Prefab)], _ctor.prototype, "betSelectPrefab", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "soundSmallTip", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "popTip", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "screenBtn", undefined);
  cc__decorate([ccp_property(cc.Prefab)], _ctor.prototype, "bigWinPrefab", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "itemInfoView", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeAgain", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "ways", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeTipNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "getFreeNode", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "freeAgainCount", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freebgani", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "normalbgani", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "duobaoani", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "pointAni", undefined);
  cc__decorate([ccp_property(cc.Prefab)], _ctor.prototype, "betDetail", undefined);
  cc__decorate([ccp_property(cc.SpriteFrame)], _ctor.prototype, "mulInfoBg", undefined);
  cc__decorate([ccp_property(cc.SpriteFrame)], _ctor.prototype, "jiubei", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeItems", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($GameBase.GameBase);
exports.YZJR_main = exp_YZJR_main;