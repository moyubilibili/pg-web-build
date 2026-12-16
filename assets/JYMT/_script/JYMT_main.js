var o;
var cc__extends = __extends;
var cc__decorate = __decorate;
var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.JYMT_main = undefined;
var a;
var s;
var d;
var $Events = require("Events");
var $GoldRoll = require("GoldRoll");
var $JYMT_bigWin = require("JYMT_bigWin");
var $JYMT_config = require("JYMT_config");
var $JYMT_item = require("JYMT_item");
var $JYMT_TestServer = require("JYMT_TestServer");
var $GameBase = require("GameBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
(function (e) {
  e[e.bag = 1] = "bag";
  e[e.bet = 2] = "bet";
  e[e.get = 3] = "get";
})(a || (a = {}));
(function (e) {
  e[e.ready = 1] = "ready";
  e[e.roll = 2] = "roll";
  e[e.remove = 3] = "remove";
  e[e.result = 4] = "result";
  e[e.wait = 5] = "wait";
})(s || (s = {}));
(function (e) {
  e[e.idle = 1] = "idle";
  e[e.roll = 2] = "roll";
  e[e.gray = 3] = "gray";
})(d || (d = {}));
var b = $JYMT_config.JYMT_config.bundleName;
var exp_JYMT_main = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.rollNode = null;
    t.resultNode = null;
    t.wildNode = null;
    t.freeNode = null;
    t.freeRollNode = null;
    t.goldInfo = null;
    t.menuBtns = null;
    t.optBtns = null;
    t.speedMask = null;
    t.freeMask = null;
    t.lineMask = null;
    t.rollItem = null;
    t.rollBtn = null;
    t.rewardMask = null;
    t.speedAnim = null;
    t.freeView = null;
    t.freeResult = null;
    t.winGoldAnim = null;
    t.sWinAnim = null;
    t.sWinAnim2 = null;
    t.bigWinAnim = null;
    t.freeBottomCount = null;
    t.midTips = null;
    t.sideTips = null;
    t.winCount = null;
    t.autoBtn = null;
    t.betSelectPrefab = null;
    t.soundSmallTip = null;
    t.popTip = null;
    t.screenBtn = null;
    t.bigWinPrefab = null;
    t.itemInfoView = null;
    t.freeAgain = null;
    t.pointAni = null;
    t.sixStarAni = null;
    t.winCountBg = null;
    t.freeTips = null;
    t.winCountImgs = [];
    t.freeCardFrame = null;
    t.freeCardFrameSmall = null;
    t.testServer = new $JYMT_TestServer.JYMT_TestServer();
    t.curGameState = s.ready;
    t.rollIndex = 0;
    t.onBtnAction = false;
    t.rollTopIndex = [];
    t.rollStopIndex = [];
    t.rollCircle = [];
    t.rollOnStop = [];
    t.rollOnSpeed = [];
    t.rollMoveSpeed = [];
    t.rollMoveSpeedX = [];
    t.rollTotalCircle = [];
    t.rollSpeedIndex = [];
    t.checkFree = false;
    t.lineCount = 0;
    t.btnState = d.idle;
    t.onFreeFade = false;
    t.onResultFade = false;
    t.freeCount = 0;
    t.freeTotalCount = 0;
    t.firstFree = false;
    t.isFree = false;
    t.freeRoll = false;
    t.freeRollSpeed = 60;
    t.freeRollCircle = 0;
    t.freeRollTotalCircle = 15;
    t.freeRollStop = false;
    t.freeRollReadyStop = false;
    t.freeRollTopIndex = 2;
    t.freeIndex = -1;
    t.isFreeResultEnd = false;
    t.midTipShowIndex = 0;
    t.tipShowIndexArr = [];
    t.curBet = 0;
    t.autoCount = 0;
    t.isAutoRoll = false;
    t.isAutoFade = false;
    t.myGold = 0;
    t.totalWinGold = 0;
    t.isSpeed = false;
    t.preSpeed = false;
    t.needQuickStop = false;
    t.allOnRoll = false;
    t.bigWinView = null;
    t.offSpeed = .45;
    t.curLine = 0;
    t.isShowLine = false;
    t.hasPreFreeData = false;
    t.roomInfo = null;
    t.curRandIndex = [-1, -1, -1, -1, -1, -1];
    t.offsets = [8, 3, 1, -1, -3, -8];
    t.offsetY = 10;
    t.rotate = [-2, -1.5, -.5, .5, 1.5, 2];
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    this.setThemeColor($JYMT_config.JYMT_config.theme_color);
  };
  _ctor.prototype.reconnect = function (e) {
    this.roomInfo = e;
  };
  _ctor.prototype.init = function () {
    var e = this.testServer;
    this.testServer.initEvent();
    var t = e.first_map;
    this.lineCount = $JYMT_config.JYMT_config.h + e.showOther;
    this.createRollView(this.rollNode, t);
    this.createRollView(this.resultNode, t);
    this.createRollView(this.wildNode, t);
    this.createRollView(this.freeNode, t);
    this.setThemeColor($JYMT_config.JYMT_config.theme_color);
    this.setGoldColor("roll_stop");
    this.showBtns("opt", false);
    this.setGoldNum(a.get, 0);
    this.enableLineNode(false);
    this.winCountBg.spriteFrame = this.winCountImgs[0];
    this.freeBottomCount.active = false;
    this.pointAni.active = false;
    this.rollNode.active = true;
    this.rollBtn.node.active = true;
    this.onBtnAction = false;
    this.rewardMask.active = false;
    this.lineMask.active = false;
    this.speedMask.active = false;
    this.freeMask.active = false;
    this.resultNode.active = true;
    this.freeNode.active = false;
    this.freeView.active = false;
    this.checkFree = false;
    this.wildNode.active = false;
    this.enableResultNode(false);
    this.enableWildNode(false);
    this.enableFreeNode(false);
    this.freeResult.active = false;
    this.isFreeResultEnd = false;
    this.totalWinGold = 0;
    this.freeTips.active = false;
    this.sixStarAni.active = false;
    this.itemInfoView.active = true;
    this.freeRollNode.active = false;
    this.freeRoll = false;
    this.sideTips.active = true;
    this.midTips.active = true;
    this.winCount.active = false;
    this.winGoldAnim.active = false;
    this.sWinAnim.active = false;
    this.sWinAnim2.active = false;
    this.bigWinAnim.active = false;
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
    var o = i ? "Group" : "ic_soundoff";
    gHelper.loadPic("image/common/" + o, this.menuBtns.getChildByName("sound").getChildByName("btn"), b);
    this.initItemInfoView();
    this.rollBtn.node.on(cc.Node.EventType.MOUSE_ENTER, this.mouseOnRoll, this);
    this.rollBtn.node.on(cc.Node.EventType.MOUSE_LEAVE, this.mouseLeaveRoll, this);
    this.autoBtn.node.on(cc.Node.EventType.MOUSE_ENTER, this.mouseOnAuto, this);
    this.autoBtn.node.on(cc.Node.EventType.MOUSE_LEAVE, this.mouseLeaveAuto, this);
  };
  _ctor.prototype.start = function () {
    gEvent.on($Events.GameEvent.UPD_USER, this.updateUserInfo, this);
    this.roomInfo = gPlayer.getInfo("roomInfo");
    if (this.roomInfo.free) {
      this.testServer.initFirstMap(this.roomInfo.map);
      gAudio.playMusic("sound/bgm_fs", b);
    } else {
      gAudio.playMusic("sound/bgm_mg", b);
    }
    this.init();
    if (this.roomInfo.free) {
      this.hasPreFreeData = true;
      this.isFree = true;
      this.freeCount = this.roomInfo.free;
      this.freeTotalCount = this.roomInfo.all_free;
      this.freeIndex = this.roomInfo.free_coin;
      this.freeBottomCount.active = true;
      this.freeBottomCount.getChildByName("count").getComponent(cc.Label).string = this.freeCount.toString();
      var e = $JYMT_config.JYMT_config.item_frame[this.freeIndex];
      cc.find("top/left/item", this.freeBottomCount).getComponent(cc.Sprite).spriteFrame = this.freeCardFrameSmall.getSpriteFrame(e);
      this.freeBottomCount.getChildByName("count").active = true;
      this.freeBottomCount.getChildByName("rfs").active = true;
      this.freeBottomCount.getChildByName("lfs").active = false;
      this.rollBtn.node.active = false;
      this.autoBtn.node.active = false;
      this.optBtns.active = false;
      this.goldInfo.getChildByName("bet").y = -50;
      this.goldInfo.getChildByName("reward").y = -50;
      this.goldInfo.getChildByName("gold").y = -50;
      this.setFreeTime(this.freeCount);
    }
    this.initBetPanel();
  };
  _ctor.prototype.updateUserInfo = function (e) {
    console.log("更新玩家信息", e);
    this.myGold = e.gold;
    this.setGoldNum(a.bag, this.myGold);
  };
  _ctor.prototype.initBetPanel = function () {
    var e = this;
    this.curGameState = s.wait;
    this.testServer.betPanel(function (t) {
      console.log("房间信息:", t);
      e.curGameState = s.ready;
      e.curBet = e.roomInfo.curdouble * e.roomInfo.curgrade * e.roomInfo.base_arr[0];
      e.setGoldNum(a.bet, e.curBet);
      e.myGold = e.roomInfo.gold;
      e.setGoldNum(a.bag, e.myGold);
      if (e.isFree) {
        e.totalWinGold = e.roomInfo.all_score;
        e.setGoldNum(a.get, e.roomInfo.all_score);
        var i = cc.delayTime(.1);
        var o = cc.callFunc(function () {
          e.setRollNode(true);
        });
        var n = cc.delayTime(1);
        var c = cc.callFunc(function () {
          e.freeCount--;
          e.setFreeTime(e.freeCount);
          e.rollBegin();
        });
        e.node.stopAllActions();
        e.node.runAction(cc.sequence(i, o, n, c));
      } else {
        e.setGoldNum(a.get, 0);
      }
    });
  };
  _ctor.prototype.createRollView = function (e, t) {
    var i = $JYMT_config.JYMT_config;
    for (var o = 0; o < i.w; ++o) {
      this.rollTopIndex[o] = this.lineCount - 1;
      this.rollStopIndex[o] = false;
      this.rollCircle[o] = 0;
      this.rollOnStop[o] = false;
      this.rollSpeedIndex[o] = false;
      this.rollOnSpeed[o] = false;
      this.rollMoveSpeed[o] = 57;
      this.rollTotalCircle[o] = 4;
      var n = e.children[o];
      for (var c = 0; c < this.lineCount; ++c) {
        var r = cc.instantiate(this.rollItem);
        r.parent = n;
        var l = c == this.lineCount - 1 ? this.offsetY : 0;
        r.y = c * i.height - i.height / 2 + l;
        r.x = 0;
        r.angle = -this.rotate[o];
        r.zIndex = this.lineCount - c - 1;
        r.name = "" + c;
        var a = r.getComponent($JYMT_item.JYMT_item);
        if (c < t[o].length) {
          a.setType(t[o][c]);
        } else {
          a.randomType();
        }
      }
    }
  };
  _ctor.prototype.initItemInfoView = function () {
    for (var e = 0; e < this.itemInfoView.childrenCount; ++e) {
      var t = this.itemInfoView.children[e];
      t.active = false;
      t.opacity = 0;
      var i = cc.instantiate(this.rollItem);
      i.name = "card";
      i.parent = t;
    }
  };
  _ctor.prototype.dealSpeedRollIndex = function () {
    if (!this.isSpeed || this.isFree) {
      var e = this.testServer.resultMap;
      this.checkFree = false;
      var t = 0;
      var i = e.length;
      for (r = 0; r < e.length - 1; ++r) {
        var o = e[r];
        var n = false;
        for (var c = 1; c < o.length - 1; ++c) {
          if (o[c] == $JYMT_config.JYMT_config.item_type.duobao && ++t >= 2) {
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
      for (var r = 0; r < $JYMT_config.JYMT_config.w; ++r) {
        this.rollSpeedIndex[r] = false;
      }
      this.checkFree = false;
    }
  };
  _ctor.prototype.mouseOnRoll = function () {
    var e = this.rollBtn.node.getChildByName("mouse_on");
    var t = this.btnState == d.idle;
    e.active = t;
    t && this.playAnimClip(e, true);
  };
  _ctor.prototype.mouseLeaveRoll = function () {
    this.rollBtn.node.getChildByName("mouse_on").active = false;
  };
  _ctor.prototype.mouseOnAuto = function () {
    var e = this.autoBtn.node.getChildByName("ani");
    var t = this.autoCount > 0;
    e.active = t;
    t && this.playAnimClip(e, true);
  };
  _ctor.prototype.mouseLeaveAuto = function () {
    this.autoBtn.node.getChildByName("ani").active = false;
  };
  _ctor.prototype.rollBegin = function () {
    return cc__awaiter(this, undefined, undefined, function () {
      var e;
      var t;
      var i;
      var o = this;
      return cc__generator(this, function (n) {
        switch (n.label) {
          case 0:
            if ((e = this.curGameState) == s.roll) {
              this.needQuickStop = true;
              return [2];
            } else if (e != s.ready) {
              return [2];
            } else {
              this.curGameState = s.wait;
              gAudio.playSound("sound/rollbegin", b);
              (t = this.testServer).clear();
              i = this.goldInfo.getChildByName("bet").getChildByName("num").getComponent(cc.Label).string;
              this.curBet = Number(i) * t.goldRate;
              console.log("dddddd:::-------:::", this.myGold, typeof this.myGold, this.curBet, typeof this.curBet);
              if (Number(this.myGold) < Number(this.curBet) && !this.isFree) {
                return this.showTips("钱包余额不足", "bag"), this.curGameState = s.ready, this.btnState = d.idle, this.autoCount > 0 && this.autoStopClick(), [2];
              } else {
                return [4, t.newResult(this.curBet, function () {
                  o.curGameState = s.roll;
                  if (!o.isFree) {
                    o.myGold -= o.curBet;
                    o.setGoldNum(a.bag, o.myGold);
                  }
                  var e = o.isSpeed && !o.isFree ? 0 : .15;
                  for (var t = 0; t < $JYMT_config.JYMT_config.w; ++t) {
                    o.rollTopIndex[t] = o.lineCount - 1;
                    o.rollStopIndex[t] = !(!o.isSpeed || o.isFree);
                    o.rollCircle[t] = o.isSpeed && !o.isFree ? o.rollTotalCircle[t] - 1 : 0;
                    o.rollOnStop[t] = false;
                    o.rollSpeedIndex[t] = false;
                    o.rollOnSpeed[t] = false;
                    o.rollMoveSpeed[t] = o.isSpeed && !o.isFree ? 70 : 57;
                    var i = o.rollNode.children[t];
                    var n = t * e;
                    var c = function (e) {
                      var t = i.getChildByName(e.toString());
                      var c = cc.delayTime(n);
                      var r = cc.moveBy(.15, cc.v2(0, 40)).easing(cc.easeOut(1));
                      var l = cc.callFunc(function () {
                        t.getComponent($JYMT_item.JYMT_item).setBlur(!(o.isSpeed && !o.isFree));
                        t.stopAllActions();
                      });
                      var a = cc.sequence(c, r, l);
                      t.stopAllActions();
                      t.runAction(a);
                    };
                    for (var r = 0; r < i.childrenCount; ++r) {
                      c(r);
                    }
                    var l = n + .15;
                    var u = cc.delayTime(l);
                    var h = cc.callFunc(function () {
                      o.rollIndex++;
                      o.rollIndex == $JYMT_config.JYMT_config.w && (o.allOnRoll = true);
                    });
                    i.stopAllActions();
                    i.runAction(cc.sequence(u, h));
                  }
                  o.curRandIndex = [-1, -1, -1, -1, -1, -1];
                  o.hasPreFreeData = false;
                  o.rollNode.active = true;
                  o.rollIndex = 0;
                  o.enableResultNode(false);
                  o.enableFreeNode(false);
                  o.enableLineNode(false);
                  o.isShowLine = false;
                  o.curLine = 0;
                  o.isFree || o.dealSpeedRollIndex();
                  o.btnState = d.roll;
                  o.isAutoRoll || o.playBtnStartAnim();
                  if (!o.midTips.active) {
                    o.winCount.active = false;
                    o.winGoldAnim.active = false;
                    o.bigWinAnim.active = false;
                    o.sWinAnim.active = false;
                    o.sWinAnim2.active = false;
                    o.sideTips.active = true;
                    o.midTips.active = !o.isFree;
                    o.winCountBg.spriteFrame = o.winCountImgs[0];
                    o.randomTipShowIndex();
                    o.playMidTips();
                    o.isFree && o.showFreeTips();
                  }
                  o.isFree || o.setGoldNum(a.get, 0);
                  o.itemInfoView.getChildByName("bg").active && o.screenMulFade();
                  o.preSpeed = o.isSpeed && !o.isFree;
                  gAudio.playSound("sound/1/roll_xipai", b, true);
                }, function () {
                  o.curGameState = s.ready;
                })];
              }
            }
          case 1:
            if (!n.sent()) {
              if (this.isFree) {
                setTimeout(function () {
                  o.setFreeTime(o.freeCount);
                  o.rollBegin();
                }, 1e3);
              } else {
                this.curGameState = s.ready;
                this.btnState = d.idle;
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
    for (var e = 0; e < $JYMT_config.JYMT_config.w; ++e) {
      var t = this.rollNode.children[e];
      var i = this.resultNode.children[e];
      for (var o = 0; o < this.lineCount; ++o) {
        var n = t.getChildByName(o.toString());
        var c = o == this.lineCount - 1 ? this.offsetY : 0;
        n.y = o * $JYMT_config.JYMT_config.height - $JYMT_config.JYMT_config.height / 2 + c;
        n.zIndex = this.lineCount - o - 1;
        n.stopAllActions();
        n.getComponent($JYMT_item.JYMT_item).setBlur(false);
        var r = i.getChildByName(o.toString());
        r.y = o * $JYMT_config.JYMT_config.height - $JYMT_config.JYMT_config.height / 2 + c;
        r.zIndex = this.lineCount - o - 1;
        r.stopAllActions();
        r.getComponent($JYMT_item.JYMT_item).setBlur(false);
      }
    }
  };
  _ctor.prototype.quickStop = function () {
    if (!(this.isSpeed && !this.isFree)) {
      gAudio.playSound("sound/reelstopQuick");
      this.resetRoll();
      this.setResult();
      this.isFree && this.setFreeRollResult();
      this.rollEnd();
    }
  };
  _ctor.prototype.updateBtnState = function () {
    var e = d;
    var t = this.rollBtn.node.getChildByName("arrow");
    var i = this.rollBtn.node.getChildByName("arrow_gray");
    var o = this.rollBtn.node.getChildByName("arrow_blur");
    t.active = i.active = o.active = false;
    var n = 0;
    if (this.btnState == e.idle) {
      n = 1.5;
      t.active = true;
      this.setOptBtnEnable(true);
      this.setGoldColor("roll_stop");
    } else if (this.btnState == e.roll) {
      n = 18;
      o.active = true;
      this.setOptBtnEnable(false);
      this.setGoldColor("roll_begin");
    } else if (this.btnState == e.gray) {
      i.active = true;
      this.rollBtn.interactable = false;
      this.setOptBtnEnable(false);
      this.setGoldColor("roll_begin");
    }
    this.screenBtn.node.active = this.btnState == e.roll;
    t.angle -= n;
    i.angle -= n;
    o.angle -= n;
  };
  _ctor.prototype.playBtnStartAnim = function () {
    var e = this.rollBtn.node.getChildByName("start_anim");
    e.active = true;
    this.playAnimClip(e.children[0]);
    this.playAnimClip(e.children[1]);
    var t = cc.delayTime(.4);
    var i = cc.callFunc(function () {
      e.active = false;
    });
    e.runAction(cc.sequence(t, i));
  };
  _ctor.prototype.itemStopAction = function (e) {
    var t = this;
    if (!this.rollOnStop[e]) {
      var i = this.rollSpeedIndex[e];
      this.rollOnStop[e] = true;
      if (this.preSpeed) {
        e == $JYMT_config.JYMT_config.w - 1 && gAudio.playSound("sound/reelstopQuick", b);
      } else if (i) {
        $JYMT_config.JYMT_config.w;
        gAudio.playSound("sound/reelstopQuick", b);
      } else {
        gAudio.playSound("sound/reelstopNormal", b);
      }
      var o = false;
      if (e < $JYMT_config.JYMT_config.w - 1) {
        var n = e + 1;
        this.rollSpeedIndex[n] && (o = true);
      }
      if (o) {
        gAudio.playSound("sound/faspin", b);
        var c = e + 1;
        this.scheduleOnce(function () {
          t.enableSpeedAnim(c, true);
        }, .2);
        this.rollOnSpeed[c] = true;
        this.rollStopIndex[c] = false;
        var r = this.rollTopIndex[c];
        this.offSpeed = .45;
        this.rollCircle[c] -= 3;
        this.rollMoveSpeed[c] = 50 - r * ($JYMT_config.JYMT_config.height / 50) * this.offSpeed;
        var l = this.rollNode.children[c];
        for (var a = 0; a < l.childrenCount; ++a) {
          l.getChildByName(a.toString()).getComponent($JYMT_item.JYMT_item).setBlur(false);
        }
      }
      var s = this.rollNode.children[e];
      var d = this.resultNode.children[e];
      var u = function (n) {
        var c = s.getChildByName(n.toString());
        c.zIndex = h.lineCount - n - 1;
        var r = d.getChildByName(n.toString());
        r.zIndex = h.lineCount - n - 1;
        var l = c.getComponent($JYMT_item.JYMT_item);
        var a = n == h.lineCount - 1 ? h.offsetY : 0;
        var u = n * $JYMT_config.JYMT_config.height - $JYMT_config.JYMT_config.height / 2 + a;
        i || (c.y = u);
        var p = function () {
          var r = e == $JYMT_config.JYMT_config.w - 1;
          c.getComponent($JYMT_item.JYMT_item).setBlur(false);
          if (l.cardType == $JYMT_config.JYMT_config.item_type.free) {
            gAudio.playSound("sound/symScatter", b);
          } else {
            l.cardType == $JYMT_config.JYMT_config.item_type.wild && gAudio.playSound("sound/symWild", b);
          }
          if (n == t.lineCount - 1) {
            if (i) {
              t.enableSpeedAnim(e, false);
              t.rollOnSpeed[e] = false;
            } else {
              o && t.enableSpeedMask(true);
            }
            r && t.rollEnd();
          }
        };
        if (h.preSpeed) {
          p();
        } else {
          c.getComponent($JYMT_item.JYMT_item).setBlur(false);
          c.y = u - 10;
          cc.moveTo(.1, cc.v2(c.x, c.y + 20));
          cc.callFunc(function () {});
          var m = cc.moveTo(.1, cc.v2(c.x, u));
          var v = cc.callFunc(function () {
            p();
          });
          var y = [m, v];
          if (i) {
            y = [m, v];
            r.y = u - 10;
            var C = cc.moveTo(.1, cc.v2(c.x, u));
            r.runAction(C);
          }
          c.runAction(cc.sequence(y));
        }
      };
      var h = this;
      for (var p = 0; p < this.lineCount; ++p) {
        u(p);
      }
    }
  };
  _ctor.prototype.freeItemStopAction = function () {
    if (this.freeRoll) {
      this.freeRoll = false;
      gAudio.playSound("sound/1/line_down", b);
      var e = this.freeRollNode;
      for (var t = 0; t < 3; ++t) {
        var i = e.getChildByName(t.toString());
        var o = 293 * t - 153;
        i.y = o;
        cc.moveTo(.1, cc.v2(i.x, i.y + 20));
        var n = cc.moveTo(.1, cc.v2(i.x, o));
        cc.callFunc(function () {});
        i.runAction(n);
      }
    }
  };
  _ctor.prototype.enableSpeedAnim = function (e, t) {
    var i = this.speedAnim.getChildByName("speed_anim" + (e + 1));
    i.active = t;
    var o = i.getChildByName("ani1");
    var n = i.getChildByName("ani2");
    var c = i.getChildByName("ani3");
    var r = i.getChildByName("ani4");
    var l = i.getChildByName("ani5");
    this.resultNode.active = t;
    var a = this.resultNode.children[e];
    a.active = t;
    for (var s = 0; s < this.lineCount; ++s) {
      a.getChildByName(s.toString()).active = t;
    }
    if (t) {
      i.opacity = 0;
      var d = cc.fadeTo(.2, 255);
      i.runAction(d);
      this.playAnimClip(o, true);
      this.playAnimClip(n, true);
      this.playAnimClip(c, true);
      this.playAnimClip(r, true);
      this.playAnimClip(l, true);
      for (s = 0; s < e; s++) {
        var u = this.rollNode.children[s];
        var h = this.wildNode.children[s];
        for (var p = 1; p < this.lineCount - 1; p++) {
          if (u.getChildByName(p.toString()).getComponent($JYMT_item.JYMT_item).cardType == $JYMT_config.JYMT_config.item_type.duobao) {
            this.wildNode.active = true;
            var m = h.getChildByName(p.toString());
            m.getComponent($JYMT_item.JYMT_item).setType($JYMT_config.JYMT_config.item_type.duobao);
            m.active = true;
          }
        }
      }
    } else {
      d = cc.fadeTo(.2, 0);
      i.runAction(d);
      this.stopAnimClip(o);
      this.stopAnimClip(n);
      this.stopAnimClip(c);
      this.stopAnimClip(r);
      this.stopAnimClip(l);
    }
  };
  _ctor.prototype.getOnSpeedIndex = function () {
    var e = this.rollOnSpeed.length;
    for (var t = 0; t < this.rollOnSpeed.length; ++t) {
      this.rollOnSpeed[t] && (e = t);
    }
    return e;
  };
  _ctor.prototype.update = function () {
    if (this.curGameState == s.roll) {
      var e = {};
      var t = {};
      var i = this.rollNode;
      var o = this.resultNode;
      var n = this.getOnSpeedIndex();
      for (var c = 0; c < this.rollIndex; ++c) {
        var r = i.children[c];
        var l = o.children[c];
        var a = this.rollMoveSpeed[c];
        if (!this.rollOnStop[c]) {
          for (var d = 0; d < r.childrenCount; ++d) {
            (A = r.getChildByName(d.toString())).y -= a;
            (v = l.getChildByName(d.toString())).y -= a;
            var u = -$JYMT_config.JYMT_config.height / 2 - 20;
            if (A.y < u) {
              if (this.rollStopIndex[c] && 0 == d) {
                if (c <= n) {
                  this.itemStopAction(c);
                  break;
                }
                e[c] = A;
                t[c] = v;
              } else {
                e[c] = A;
                t[c] = v;
              }
            }
          }
        }
      }
      for (var h in e) {
        c = Number(h);
        r = i.children[c];
        var p = this.rollTopIndex[c];
        var m = r.getChildByName(p.toString());
        (A = e[c]).y = m.y + $JYMT_config.JYMT_config.height;
        A.zIndex = m.zIndex - 1;
        var v;
        var y = A.getComponent($JYMT_item.JYMT_item);
        (v = t[c]).y = m.y + $JYMT_config.JYMT_config.height;
        v.zIndex = m.zIndex - 1;
        var C = v.getComponent($JYMT_item.JYMT_item);
        if (++p > r.childrenCount - 1) {
          p = 0;
          if (!this.rollStopIndex[c]) {
            this.rollCircle[c]++;
            this.curRandIndex[c] = gHelper.random(2, $JYMT_config.JYMT_config.item_cnt - 2);
            this.rollCircle[c] >= this.rollTotalCircle[c] && (this.rollStopIndex[c] = true);
          }
        }
        this.rollTopIndex[c] = p;
        var _ = -1;
        this.isFree && c > 0 && c < $JYMT_config.JYMT_config.w - 1 && (_ = this.freeIndex);
        if (this.rollStopIndex[c] && p >= 0 && p < $JYMT_config.JYMT_config.h + this.testServer.showOther) {
          var B = this.testServer.resultMap[c][p];
          this.isFree && B == $JYMT_config.JYMT_config.item_type.duobao && (B = $JYMT_config.JYMT_config.item_type.free);
          if (c > n) {
            y.setType(this.curRandIndex[c], _);
            C.setType(this.curRandIndex[c]);
          } else {
            y.setType(B, _);
            C.setType(B);
          }
        } else {
          this.isFree && this.curRandIndex[c] == $JYMT_config.JYMT_config.item_type.duobao && (this.curRandIndex[c] = $JYMT_config.JYMT_config.item_type.free);
          y.setType(this.curRandIndex[c], _);
          C.setType(this.curRandIndex[c]);
        }
      }
      for (c = 0; c < this.rollOnSpeed.length; ++c) {
        if (this.rollOnSpeed[c]) {
          this.rollMoveSpeed[c] -= this.offSpeed;
          this.rollMoveSpeed[c] < 7 && (this.rollMoveSpeed[c] = 7);
        }
      }
    }
    if (this.freeRoll) {
      e = {};
      r = this.freeRollNode;
      for (c = 0; c < r.childrenCount; c++) {
        (A = r.getChildByName(c.toString())).y -= this.freeRollSpeed;
        u = -446;
        if (A.y < u) {
          gAudio.playSound("sound/v1", b);
          if (this.freeRollStop && 2 == c) {
            this.freeItemStopAction();
            break;
          }
          e[c] = A;
        }
      }
      for (var h in e) {
        c = Number(h);
        var A;
        var T = this.freeRollNode;
        p = this.freeRollTopIndex;
        m = T.getChildByName(p.toString());
        (A = e[c]).y = m.y + 293;
        A.zIndex = m.zIndex - 1;
        if (++p > T.childrenCount - 1) {
          p = 0;
          if (!this.freeRollStop) {
            this.freeRollCircle++;
            this.freeRollCircle >= this.freeRollTotalCircle - 2 && (this.freeRollReadyStop = true);
            this.freeRollCircle >= this.freeRollTotalCircle && (this.freeRollStop = true);
          }
        }
        this.freeRollTopIndex = p;
        if (this.freeRollStop && p >= 0 && p < T.childrenCount) {
          var S = gHelper.random(2, 11);
          1 == p && (S = this.freeIndex);
          var N = $JYMT_config.JYMT_config.item_frame[S];
          N += "_fs";
          A.getComponent(cc.Sprite).spriteFrame = this.freeCardFrame.getSpriteFrame(N);
        } else {
          var w = gHelper.random(2, 11);
          N = $JYMT_config.JYMT_config.item_frame[w];
          N += "_fs";
          A.getComponent(cc.Sprite).spriteFrame = this.freeCardFrame.getSpriteFrame(N);
        }
        if (this.freeRollReadyStop) {
          this.freeRollSpeed -= 8;
          this.freeRollSpeed < 7 && (this.freeRollSpeed = 7);
        }
      }
    }
    this.updateBtnState();
    this.checkQuickStop();
  };
  _ctor.prototype.checkQuickStop = function () {
    this.needQuickStop && this.allOnRoll && this.curGameState == s.roll && this.quickStop();
  };
  _ctor.prototype.showFreeView = function (e) {
    var t = this;
    gAudio.playSound("sound/freeinto", b);
    this.freeView.active = true;
    this.freeView.opacity = 255;
    var i = this.freeView.getChildByName("sure");
    i.active = false;
    var o = this.freeView.getChildByName("ani");
    o.active = true;
    this.playAnimClip(o);
    var n = this.freeView.getChildByName("top");
    n.active = false;
    n.opacity = 0;
    var c = cc.find("mid/rollAni", this.freeView);
    c.active = false;
    var r = cc.find("mid/rollEnd", this.freeView);
    r.active = false;
    var l = r.getChildByName("ani");
    var a = r.getChildByName("ani2");
    var s = r.getChildByName("ani3");
    var d = r.getChildByName("ani4");
    l.active = false;
    a.active = false;
    s.active = false;
    d.active = false;
    var u = cc.find("mid/arrow", this.freeView);
    var h = cc.find("mid/right/ani", this.freeView);
    h.active = true;
    this.playAnimClip(h, true);
    this.goldInfo.active = false;
    this.freeRollNode.active = false;
    for (var p = 0; p < this.freeRollNode.childrenCount; p++) {
      this.freeRollNode.children[p].active = false;
      this.freeRollNode.children[p].opacity = 0;
    }
    cc.find("top/count", this.freeView).getComponent(cc.Label).string = e.toString();
    this.freeIndex = this.testServer.curResult.free_coin;
    var f = cc.delayTime(1);
    var m = cc.callFunc(function () {
      n.active = true;
      t.playAnimClip(n);
      gAudio.playMusic("sound/bgm_fs", b);
    });
    var v = cc.delayTime(1);
    var y = cc.callFunc(function () {
      t.setRollNode(true);
      t.goldInfo.active = true;
      t.freeBottomCount.active = true;
      t.freeBottomCount.getChildByName("count").getComponent(cc.Label).string = e.toString();
      var i = $JYMT_config.JYMT_config.item_frame[t.freeIndex];
      cc.find("top/left/item", t.freeBottomCount).getComponent(cc.Sprite).spriteFrame = t.freeCardFrameSmall.getSpriteFrame(i);
      t.freeBottomCount.getChildByName("count").active = true;
      t.freeBottomCount.getChildByName("rfs").active = true;
      t.freeBottomCount.getChildByName("lfs").active = false;
      t.goldInfo.getChildByName("bet").y = -50;
      t.goldInfo.getChildByName("reward").y = -50;
      t.goldInfo.getChildByName("gold").y = -50;
      t.rollBtn.node.active = false;
      t.autoBtn.node.active = false;
      t.optBtns.active = false;
      t.freeRollNode.active = true;
      for (var o = 0; o < t.freeRollNode.childrenCount; o++) {
        t.freeRollNode.children[o].active = true;
        var n = cc.fadeIn(.7);
        t.freeRollNode.children[o].runAction(n);
      }
    });
    var C = cc.delayTime(1);
    var _ = cc.callFunc(function () {
      c.active = true;
      t.playAnimClip(c, true);
      t.freeRollSpeed = 68;
      t.freeRollCircle = 0;
      t.freeRollTotalCircle = 14;
      t.freeRollStop = false;
      t.freeRollTopIndex = 2;
      t.freeRollReadyStop = false;
      t.freeRoll = true;
      t.playAnimClip(u, true);
      t.playAnimClip(u.children[0], true);
    });
    var B = cc.delayTime(5.4);
    var A = cc.callFunc(function () {
      t.stopAnimClip(h);
      t.stopAnimClip(c);
      t.stopAnimClip(u);
      h.active = false;
      r.active = true;
      l.active = true;
      a.active = true;
      t.playAnimClip(l);
      t.playAnimClip(a);
      var e = cc.delayTime(.5);
      var i = cc.callFunc(function () {
        s.active = true;
        d.active = true;
        t.playAnimClip(s);
        t.playAnimClip(d);
      });
      r.runAction(cc.sequence(e, i));
    });
    var T = cc.delayTime(1.5);
    var S = cc.callFunc(function () {
      i.active = true;
      i.opacity = 0;
      var e = cc.fadeIn(.5);
      i.runAction(e);
    });
    var N = cc.delayTime(8);
    var w = cc.callFunc(function () {
      t.freeSureBtnCall();
    });
    var M = cc.sequence(f, m, v, y, C, _, B, A, T, S, N, w);
    this.freeView.stopAllActions();
    this.freeView.runAction(M);
  };
  _ctor.prototype.setRollNode = function (e) {
    cc.find("mid/roll_root/midbg", this.node).active = e;
    cc.find("bottom_bg", this.node).active = !e;
    cc.find("mid/mul_btn", this.node).getComponent(cc.Button).interactable = !e;
    cc.find("mul_info", this.node).getComponent(cc.Button).interactable = !e;
    cc.find("mid", this.node).y = e ? -138 : 0;
  };
  _ctor.prototype.setFreeTime = function (e) {
    this.freeBottomCount.getChildByName("count").getComponent(cc.Label).string = e.toString();
    if (e >= 1) {
      this.freeBottomCount.getChildByName("count").active = true;
      this.freeBottomCount.getChildByName("rfs").active = true;
      this.freeBottomCount.getChildByName("lfs").active = false;
    } else {
      this.freeBottomCount.getChildByName("count").active = false;
      this.freeBottomCount.getChildByName("rfs").active = false;
      this.freeBottomCount.getChildByName("lfs").active = true;
    }
  };
  _ctor.prototype.showFreeTimeAni = function () {
    var e = this;
    var t = cc.find("top/left/ani", this.freeBottomCount);
    var i = cc.find("top/right/ani", this.freeBottomCount);
    var o = cc.find("top/arrow/ani", this.freeBottomCount);
    var n = cc.callFunc(function () {
      e.playAnimClip(t);
    });
    var c = cc.delayTime(.3);
    var r = cc.callFunc(function () {
      e.playAnimClip(i);
    });
    var l = cc.delayTime(.3);
    var a = cc.callFunc(function () {
      e.playAnimClip(o);
    });
    this.freeBottomCount.runAction(cc.sequence(n, c, r, l, a));
  };
  _ctor.prototype.freeSureBtnCall = function () {
    var e = this;
    if (!this.onFreeFade) {
      gAudio.playSound("sound/uiClickBtn", b);
      this.onFreeFade = true;
      var t = cc.fadeTo(.5, 0);
      var i = cc.callFunc(function () {
        var t = cc.find("mid/arrow/ani", e.freeView);
        e.stopAnimClip(t);
        e.freeView.active = false;
        e.onFreeFade = false;
        e.firstFree = false;
        e.freeCount--;
        e.setFreeTime(e.freeCount);
        e.curGameState = s.ready;
        e.rollBegin();
      });
      this.freeView.stopAllActions();
      this.freeView.runAction(cc.sequence(t, i));
    }
  };
  _ctor.prototype.resultSureBtnCall = function (e) {
    var t = this;
    if (!this.onResultFade) {
      gAudio.stopSound("sound/bgm_totalwin_end");
      gAudio.resumeMusic();
      gAudio.playSound("sound/uiClickBtn", b);
      this.onResultFade = true;
      var i = cc.fadeTo(e > 0 ? .5 : 0, 0);
      var o = cc.callFunc(function () {
        t.showWinCount("total", t.totalWinGold);
        t.freeResult.active = false;
        t.onResultFade = false;
        t.firstFree = false;
        t.isFree = false;
        t.freeCount = 0;
        t.freeTotalCount = 0;
        t.totalWinGold = 0;
        t.freeIndex = -1;
        t.isFreeResultEnd = false;
        t.wildNode.active = false;
        t.enableWildNode(false);
        t.setRollNode(false);
        if (t.autoCount > 0) {
          t.enableAutoBtnAnim(true);
          t.isAutoRoll = true;
          t.autoCount--;
          t.autoBtn.node.getChildByName("count").getComponent(cc.Label).string = t.autoCount.toString();
          t.rollBegin();
        }
      });
      this.freeResult.stopAllActions();
      this.freeResult.runAction(cc.sequence(i, o));
    }
  };
  _ctor.prototype.freeResultBtnCall = function () {
    var e = this;
    if (!this.isFreeResultEnd) {
      gAudio.stopSound("sound/bgm_totalwin_main");
      gAudio.playSound("sound/bgm_totalwin_end", b);
      this.isFreeResultEnd = true;
      var t = this.freeResult.getChildByName("midNode");
      var i = t.getChildByName("count");
      i.getComponent($GoldRoll.GoldRoll).pause();
      i.getComponent(cc.Label).string = this.totalWinGold.toFixed(2);
      var o = this.freeResult.getChildByName("sure");
      o.active = false;
      o.scale = 0;
      var n = cc.scaleTo(.2, 1.1).easing(cc.easeSineOut());
      var c = cc.scaleTo(.2, 1);
      var r = cc.callFunc(function () {
        o.active = true;
        var e = cc.scaleTo(.2, 1.1);
        var t = cc.scaleTo(.2, 1);
        o.runAction(cc.sequence(e, t));
      });
      var l = cc.delayTime(6);
      var a = cc.callFunc(function () {
        gAudio.stopSound("sound/bgm_totalwin_end");
        gAudio.resumeMusic();
        e.resultSureBtnCall(e.totalWinGold);
      });
      t.stopAllActions();
      t.runAction(cc.sequence(n, c, r, l, a));
    }
  };
  _ctor.prototype.setResult = function () {
    var e = this.testServer;
    var t = e.resultMap;
    for (var i = 0; i < $JYMT_config.JYMT_config.w; ++i) {
      var o = this.rollNode.children[i];
      var n = this.resultNode.children[i];
      for (var c = 0; c < $JYMT_config.JYMT_config.h + e.showOther; ++c) {
        var r = o.getChildByName(c.toString());
        r.zIndex = this.lineCount - c - 1;
        var l = t[i][c];
        r.getComponent($JYMT_item.JYMT_item).setType(l);
        n.getChildByName(c.toString()).getComponent($JYMT_item.JYMT_item).setType(l);
      }
    }
  };
  _ctor.prototype.setFreeRollResult = function () {
    var e = this.testServer;
    var t = e.resultMap;
    for (var i = 0; i < $JYMT_config.JYMT_config.w; ++i) {
      var o = this.freeNode.children[i];
      for (var n = 0; n < $JYMT_config.JYMT_config.h + e.showOther; ++n) {
        var c = o.getChildByName(n.toString());
        var r = c.getComponent($JYMT_item.JYMT_item);
        c.zIndex = this.lineCount - n - 1;
        var l = t[i][n];
        l == $JYMT_config.JYMT_config.item_type.duobao && (l = $JYMT_config.JYMT_config.item_type.free);
        r.setType(l);
      }
    }
  };
  _ctor.prototype.enableResultNode = function (e) {
    for (var t = 0; t < $JYMT_config.JYMT_config.w; ++t) {
      var i = this.resultNode.children[t];
      for (var o = 0; o < this.lineCount; ++o) {
        var n = i.getChildByName(o.toString());
        var c = o == this.lineCount - 1 ? this.offsetY : 0;
        n.y = o * $JYMT_config.JYMT_config.height - $JYMT_config.JYMT_config.height / 2 + c;
        n.zIndex = this.lineCount - o - 1;
        n.active = e;
        n.getComponent($JYMT_item.JYMT_item).reset();
      }
    }
  };
  _ctor.prototype.enableFreeNode = function (e) {
    for (var t = 0; t < $JYMT_config.JYMT_config.w; ++t) {
      var i = this.freeNode.children[t];
      for (var o = 0; o < this.lineCount; ++o) {
        i.getChildByName(o.toString()).active = e;
      }
    }
  };
  _ctor.prototype.enableWildNode = function (e) {
    for (var t = 0; t < $JYMT_config.JYMT_config.w; ++t) {
      var i = this.wildNode.children[t];
      for (var o = 0; o < this.lineCount; ++o) {
        i.getChildByName(o.toString()).active = e;
      }
    }
  };
  _ctor.prototype.enableRollNode = function (e) {
    for (var t = 0; t < $JYMT_config.JYMT_config.w; ++t) {
      var i = this.rollNode.children[t];
      for (var o = 0; o < this.lineCount; ++o) {
        var n = i.getChildByName(o.toString());
        n.active = e;
        var c = n.getComponent($JYMT_item.JYMT_item);
        if (e && c.cardType <= $JYMT_config.JYMT_config.item_type.duobao) {
          c.setType(c.cardType);
          n.zIndex = 99;
        } else if (this.isFree && t > 0 && t < $JYMT_config.JYMT_config.w - 1) {
          c.setType(c.cardType, this.freeIndex);
        } else {
          c.setType(c.cardType);
        }
      }
    }
  };
  _ctor.prototype.rollEnd = function () {
    var e = this;
    gAudio.stopSound("sound/1/roll_xipai");
    console.log("所有转动完成");
    this.enableResultNode(false);
    this.enableRollNode(true);
    this.enableSpeedMask(false);
    for (var t = 0; t < this.speedAnim.childrenCount; ++t) {
      this.speedAnim.children[t].active = false;
    }
    this.isSpeed && !this.isFree && this.setResult();
    this.isFree && this.setFreeRollResult();
    this.curGameState = s.remove;
    this.allOnRoll = false;
    this.needQuickStop = false;
    this.node.stopAllActions();
    this.btnState = d.gray;
    var i = cc.delayTime(0);
    var o = cc.callFunc(function () {
      e.showResult();
    });
    this.node.runAction(cc.sequence(i, o));
  };
  _ctor.prototype.showResult = function () {
    var e = this;
    this.curGameState = s.result;
    var t = function () {
      if (e.firstFree) {
        console.log("------：：第一次中免费");
        e.scheduleOnce(function () {
          e.showFreeView(e.freeCount);
        }, .8);
      } else if (e.isFree) {
        if (e.freeCount > 0) {
          console.log("------：：免费继续");
          e.curGameState = s.ready;
          e.freeCount--;
          e.setFreeTime(e.freeCount);
          e.rollBegin();
        } else {
          console.log("------：：免费结算");
          e.scheduleOnce(function () {
            e.showFreeResult(e.totalWinGold);
          }, .5);
        }
      } else {
        e.curGameState = s.ready;
        if (e.autoCount > 0) {
          console.log("------：：自动");
          e.autoCount--;
          e.autoBtn.node.getChildByName("count").getComponent(cc.Label).string = e.autoCount.toString();
          e.rollBegin();
        } else {
          console.log("------：：自动11");
          e.btnState = d.idle;
          e.rollBtn.interactable = true;
          e.rollBtn.node.active = true;
          if (e.autoBtn.node.active) {
            e.isAutoRoll = false;
            e.autoStopClick();
          }
        }
      }
    };
    var i = this.testServer.curResult;
    var o = function () {
      var o = 0;
      if (!e.hasPreFreeData) {
        if (e.isFree && i && i.getfree > 0) {
          o = i.getfree;
          e.freeCount += o;
          e.freeTotalCount += o;
        }
        if (i.free > 0 && !e.isFree) {
          e.isFree = true;
          e.firstFree || (e.firstFree = true);
          e.freeCount = i.free;
          e.freeTotalCount = i.free;
        }
      }
      var n = e.testServer.getTotalWin();
      if (n > 0) {
        e.drawLine();
        e.playWinAnimPop(n, function () {
          e.showWinCount("cur", n, function () {
            e.myGold = e.testServer.curResult.user_gold;
            e.setGoldNum(a.bag, e.testServer.curResult.user_gold, true);
            if (e.isFree) {
              e.totalWinGold += n;
              e.setGoldNum(a.get, e.totalWinGold, true);
            } else {
              e.setGoldNum(a.get, n, true);
            }
            if (o > 0) {
              e.scheduleOnce(function () {
                e.showFreeAgain(function () {
                  t();
                });
              }, .7);
            } else {
              e.scheduleOnce(t, .7);
            }
          });
        });
      } else if (o > 0) {
        e.scheduleOnce(function () {
          e.showFreeAgain(function () {
            t();
          });
        }, .4);
      } else {
        var c = .4;
        e.isSpeed && !e.isFree && (c = .4);
        e.scheduleOnce(t, c);
      }
    };
    if (this.isFree) {
      this.checkWild(function () {
        o();
      });
    } else {
      o();
    }
  };
  _ctor.prototype.checkWild = function (e) {
    var t = this;
    var i = false;
    for (var o = 1; o < $JYMT_config.JYMT_config.w - 1; o++) {
      var n = this.rollNode.children[o];
      var c = this.wildNode.children[o];
      var r = this.resultNode.children[o];
      var l = function (e) {
        var t = n.getChildByName(e.toString());
        var o = t.getComponent($JYMT_item.JYMT_item);
        if (o.cardType == a.freeIndex) {
          gAudio.playSound("sound/fsSymtowildWild", b);
          o.setZhuanHuaAni();
          i = true;
          r.getChildByName(e.toString()).getComponent($JYMT_item.JYMT_item).setType($JYMT_config.JYMT_config.item_type.wild);
          var l = c.getChildByName(e.toString());
          var s = l.getComponent($JYMT_item.JYMT_item);
          l.active = false;
          s.setWild();
          var d = cc.delayTime(.7);
          var u = cc.callFunc(function () {
            l.active = true;
            s.playWildAni();
            gAudio.playSound("sound/fsSymtowild", b);
          });
          t.runAction(cc.sequence(d, u));
        } else if (o.cardType == $JYMT_config.JYMT_config.item_type.wild) {
          var h = c.getChildByName(e.toString());
          var p = h.getComponent($JYMT_item.JYMT_item);
          h.active = true;
          p.setWild();
        }
      };
      var a = this;
      for (var s = 1; s < this.lineCount - 1; ++s) {
        l(s);
      }
    }
    if (i) {
      this.wildNode.active = true;
      var d = cc.delayTime(.9);
      var u = cc.callFunc(function () {
        var e = t.freeBottomCount.getChildByName("top");
        t.playAnimClip(cc.find("left/ani", e));
        var i = cc.delayTime(.2);
        var o = cc.callFunc(function () {
          t.playAnimClip(cc.find("arrow/ani", e));
        });
        var n = cc.delayTime(.2);
        var c = cc.callFunc(function () {
          t.playAnimClip(cc.find("right/ani", e));
        });
        e.runAction(cc.sequence(i, o, n, c));
      });
      var h = cc.delayTime(1);
      var p = cc.callFunc(function () {
        e && e();
      });
      this.wildNode.runAction(cc.sequence(d, u, h, p));
    } else {
      e && e();
    }
  };
  _ctor.prototype.drawLine = function () {
    var e = this.testServer.curResult.score;
    if (Object.keys(e).length > 0) {
      this.lineMask.active = true;
      this.resultNode.active = true;
      if (0 != this.autoCount || this.isFree) {
        this.showAllLine();
      } else {
        this.isShowLine = true;
        var t = this.testServer.curResult.logo_line;
        var i = Object.keys(t);
        this.curLine = i.length;
        this.draw();
      }
    }
  };
  _ctor.prototype.draw = function () {
    var e = this;
    if (this.isShowLine) {
      var t = this.testServer.curResult.logo_line;
      var i = Object.keys(t);
      if (this.curLine < i.length) {
        this.showOneLine();
        this.curLine++;
      } else if (this.curLine == i.length) {
        this.showAllLine();
        this.curLine = 0;
      }
      if (this.isShowLine) {
        var o = cc.delayTime(2);
        var n = cc.callFunc(function () {
          e.draw();
        });
        this.lineMask.stopAllActions();
        this.lineMask.runAction(cc.sequence(o, n));
      }
    }
  };
  _ctor.prototype.showAllLine = function () {
    var e = this;
    var t = this.testServer.curResult.logo_line;
    var i = this.testServer.curResult.score;
    this.enableResultNode(false);
    for (var o in i) {
      var n = Number(t[o]);
      for (var c = 0; c < n; c++) {
        (s = this.resultNode.children[c]).active = true;
        var r = 0 * c;
        var l = function (t) {
          var i = s.getChildByName(t.toString());
          var n = i.getComponent($JYMT_item.JYMT_item);
          if (n.cardType == Number(o) || n.cardType == $JYMT_config.JYMT_config.item_type.wild) {
            i.active = true;
            var c = cc.delayTime(r);
            var l = cc.callFunc(function () {
              if (e.isFree) {
                n.playLineAni2();
              } else {
                n.playLineAni();
              }
            });
            i.stopAllActions();
            i.runAction(cc.sequence(c, l));
          }
        };
        for (var a = 1; a < s.childrenCount - 1; a++) {
          l(a);
        }
      }
      if (Number(o) == $JYMT_config.JYMT_config.item_type.duobao) {
        for (c = 0; c < $JYMT_config.JYMT_config.w; c++) {
          var s;
          (s = this.resultNode.children[c]).active = true;
          r = 0 * c;
          var d = function (t) {
            var i = s.getChildByName(t.toString());
            var o = i.getComponent($JYMT_item.JYMT_item);
            if (o.cardType == $JYMT_config.JYMT_config.item_type.duobao) {
              i.active = true;
              var n = cc.delayTime(r);
              var c = cc.callFunc(function () {
                if (e.isFree) {
                  o.playLineAni2();
                } else {
                  o.playLineAni();
                }
              });
              i.stopAllActions();
              i.runAction(cc.sequence(n, c));
            }
          };
          for (a = 1; a < s.childrenCount - 1; a++) {
            d(a);
          }
        }
      }
    }
  };
  _ctor.prototype.showOneLine = function () {
    this.sixStarAni.active = false;
    var e = this.testServer.curResult.logo_line;
    var t = Object.keys(e);
    this.enableResultNode(false);
    var i = t[this.curLine];
    var o = e[i];
    var n = this.testServer.curResult.score[i];
    var c = false;
    var r = function (e) {
      var t = l.resultNode.children[e];
      t.active = true;
      var o = 0 * e;
      var r = function (r) {
        var l = t.getChildByName(r.toString());
        var a = l.getComponent($JYMT_item.JYMT_item);
        if (a.cardType == Number(i) || a.cardType == $JYMT_config.JYMT_config.item_type.wild) {
          l.active = true;
          var s = cc.delayTime(o);
          var d = cc.callFunc(function () {
            var t = 0;
            if (!(2 != e || c)) {
              c = true;
              t = n;
            }
            a.playLineAni(t);
          });
          l.stopAllActions();
          l.runAction(cc.sequence(s, d));
        }
      };
      for (var a = 1; a < t.childrenCount - 1; a++) {
        r(a);
      }
    };
    var l = this;
    for (var a = 0; a < o; a++) {
      r(a);
    }
    if (6 == o) {
      gAudio.playSound("sound/sixstar", b);
      this.showSixStarAni();
    }
  };
  _ctor.prototype.enableLineNode = function (e) {
    this.isShowLine = e;
    this.lineMask.active = e;
    this.resultNode.active = e;
    this.sixStarAni.active = false;
    this.enableResultNode(false);
  };
  _ctor.prototype.playWinAnimPop = function (e, t) {
    this.bigWinView.getComponent($JYMT_bigWin.JYMT_bigWin).endListener = t;
    var i = this.testServer.goldRate;
    this.bigWinView.getComponent($JYMT_bigWin.JYMT_bigWin).play(e / i, this.curBet / i);
  };
  _ctor.prototype.enableSpeedMask = function (e) {
    var t = this;
    (function () {
      var i = t.speedMask;
      i.stopAllActions();
      if (e) {
        i.active = true;
        i.opacity = 0;
        var o = cc.fadeTo(.25, 160);
        i.runAction(o);
      } else {
        if (i.active) {
          i.opacity = 160;
          o = cc.fadeTo(.35, 0);
          var n = cc.callFunc(function () {
            i.active = false;
          });
          i.runAction(cc.sequence(o, n));
        }
        t.enableWildNode(false);
      }
    })();
  };
  _ctor.prototype.enableRewardMask = function (e) {
    this.rewardMask.stopAllActions();
    this.rewardMask.active = true;
    if (e) {
      this.rewardMask.opacity = 0;
      var t = cc.fadeTo(this.isSpeed && !this.isFree ? .12 : .25, 160);
      this.rewardMask.runAction(t);
    } else {
      this.rewardMask.opacity = 160;
      t = cc.fadeTo(this.isSpeed && !this.isFree ? .12 : .25, 0);
      this.rewardMask.runAction(t);
    }
  };
  _ctor.prototype.showFreeResult = function (e) {
    var t = this;
    gAudio.playMusic("sound/bgm_mg", b);
    this.freeResult.active = true;
    this.freeResult.opacity = 0;
    if (e > 0) {
      gAudio.pauseMusic();
      var i = this.freeResult.getChildByName("shine");
      i.active = true;
      i.opacity = 255;
      var o = cc.fadeOut(1);
      var n = cc.callFunc(function () {
        i.active = false;
      });
      i.runAction(cc.sequence(o, n));
      var c = cc.fadeTo(.5, 255);
      var r = this.freeResult.getChildByName("sure");
      r.active = false;
      r.scale = 0;
      var l = cc.callFunc(function () {
        gAudio.playSound("sound/bgm_totalwin_main", b);
        t.freeBottomCount.active = false;
        t.freeBottomCount.getChildByName("count").active = false;
        t.freeBottomCount.getChildByName("rfs").active = false;
        t.freeBottomCount.getChildByName("lfs").active = false;
        t.rollBtn.node.active = true;
        t.isAutoRoll && (t.autoBtn.node.active = true);
        t.curGameState = s.ready;
        t.rollBtn.interactable = true;
        t.btnState = d.idle;
        t.setOptBtnEnable(true);
        t.optBtns.active = true;
        t.goldInfo.getChildByName("bet").y = 195;
        t.goldInfo.getChildByName("reward").y = 195;
        t.goldInfo.getChildByName("gold").y = 195;
        var e = t.freeResult.getChildByName("light");
        t.playAnimClip(e, true);
      });
      var a = cc.sequence(c, l);
      this.freeResult.stopAllActions();
      this.freeResult.runAction(a);
      var u = this.freeResult.getChildByName("midNode");
      u.getChildByName("count").getComponent(cc.Label).string = "" + this.totalWinGold;
      u.getChildByName("freecount").getComponent(cc.Label).string = "" + this.freeTotalCount;
      u.getChildByName("count").getComponent($GoldRoll.GoldRoll).play(0, e / this.testServer.goldRate, 5);
      var p = u.getChildByName("shine2");
      var g = cc.delayTime(5);
      var f = cc.callFunc(function () {
        p.active = true;
        p.scale = 5;
        t.isFreeResultEnd = true;
        gAudio.playSound("sound/bgm_totalwin_end", b);
      });
      var m = cc.scaleTo(.2, 1.1);
      var v = cc.scaleTo(.2, 1);
      var y = cc.callFunc(function () {
        var e = cc.scaleTo(1, 0);
        var t = cc.callFunc(function () {
          p.active = false;
        });
        p.runAction(cc.sequence(e, t));
      });
      var C = cc.delayTime(.3);
      var _ = cc.callFunc(function () {
        r.active = true;
        var i = cc.scaleTo(.2, 1.1);
        var o = cc.scaleTo(.2, 1);
        r.runAction(cc.sequence(i, o));
        var n = cc.delayTime(6);
        var c = cc.callFunc(function () {
          gAudio.stopSound("sound/bgm_totalwin_end");
          gAudio.resumeMusic();
          t.resultSureBtnCall(e);
        });
        t.freeResult.runAction(cc.sequence(n, c));
      });
      u.stopAllActions();
      u.runAction(cc.sequence(g, f, m, v, y, C, _));
    } else {
      this.freeBottomCount.active = false;
      this.freeBottomCount.getChildByName("count").active = false;
      this.freeBottomCount.getChildByName("rfs").active = false;
      this.freeBottomCount.getChildByName("lfs").active = false;
      this.rollBtn.node.active = true;
      this.isAutoRoll && (this.autoBtn.node.active = true);
      this.curGameState = s.ready;
      this.rollBtn.interactable = true;
      this.btnState = d.idle;
      this.setOptBtnEnable(true);
      this.optBtns.active = true;
      this.goldInfo.getChildByName("bet").y = 195;
      this.goldInfo.getChildByName("reward").y = 195;
      this.goldInfo.getChildByName("gold").y = 195;
      this.resultSureBtnCall(e);
    }
  };
  _ctor.prototype.showFreeTips = function () {
    this.midTips.active = false;
    this.freeTips.active = true;
    this.freeTips.opacity = 0;
    var e = cc.fadeTo(.2, 255);
    this.freeTips.runAction(e);
    var t = this.freeTips.getChildByName("icon").getComponent(cc.Sprite);
    var i = $JYMT_config.JYMT_config.item_frame[this.freeIndex];
    t.spriteFrame = this.freeCardFrameSmall.getSpriteFrame(i);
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
    var c = e.parent.getBoundingBox().width;
    if (n < c) {
      e.anchorX = .5;
      e.x = c / 2;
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
      var l = cc.moveTo(n / c * 6, cc.v2(-n - 20, 0));
      var a = cc.callFunc(function () {
        t.midTipShowIndex++;
        if (t.midTipShowIndex >= t.midTips.childrenCount) {
          t.midTipShowIndex = 0;
          t.randomTipShowIndex();
        }
        t.playMidTips();
      });
      e.runAction(cc.sequence(r, l, a));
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
  _ctor.prototype.showSixStarAni = function () {
    var e = this;
    this.sixStarAni.active = true;
    this.sixStarAni.opacity = 0;
    var t = this.sixStarAni.getChildByName("ani");
    var i = this.sixStarAni.getChildByName("ani2");
    var o = this.sixStarAni.getChildByName("ani3");
    var n = this.sixStarAni.getChildByName("ani4");
    var c = this.sixStarAni.getChildByName("bg");
    c.opacity = 0;
    var r = this.sixStarAni.getChildByName("img");
    r.scale = 0;
    var l = cc.fadeTo(.2, 255);
    var a = cc.callFunc(function () {
      var l = cc.scaleTo(.2, .65);
      var a = cc.scaleTo(.2, .6);
      r.runAction(cc.sequence(l, a));
      var s = cc.fadeTo(.3, 255);
      var d = cc.callFunc(function () {
        e.playAnimClip(c, true);
      });
      c.runAction(cc.sequence(s, d));
      e.playAnimClip(t);
      e.playAnimClip(i);
      e.playAnimClip(o);
      e.playAnimClip(n);
    });
    this.sixStarAni.stopAllActions();
    this.sixStarAni.runAction(cc.sequence(l, a));
  };
  _ctor.prototype.bottomClick = function (e, t) {
    var i = this;
    this.testServer;
    switch (t) {
      case "start":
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
        this.curBet = this.testServer.getNextBet(this.curBet, false);
        this.setGoldNum(a.bet, this.curBet);
        this.goldScaleAnim(this.goldInfo.getChildByName("bet").getChildByName("num"));
        this.testServer.curBetStage <= 0 && this.showTips("最小投注");
        break;
      case "add_bet":
        this.curBet = this.testServer.getNextBet(this.curBet, true);
        this.setGoldNum(a.bet, this.curBet);
        this.goldScaleAnim(this.goldInfo.getChildByName("bet").getChildByName("num"));
        this.testServer.curBetStage >= this.testServer.betCount.length - 1 && this.showTips("最大投注");
        break;
      case "auto":
        if (this.isAutoRoll || this.isFree) {
          break;
        }
        gAudio.playSound("sound/menu_icon_press");
        this.autoCount = 0;
        gUI.showLayer(gConfig.layer.auto, {
          color: $JYMT_config.JYMT_config.theme_color,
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
        if (this.curGameState == s.roll) {
          break;
        }
        gAudio.playSound("sound/slider_effect");
        gUI.showLayer(gConfig.layer.balance, {
          gold: (this.myGold / this.testServer.goldRate).toFixed(2),
          color: $JYMT_config.JYMT_config.theme_color
        });
        break;
      case "show_menu":
        gAudio.playSound("sound/menu_icon_press");
        this.showBtns("menu");
        break;
      case "quit":
        gAudio.playSound("sound/menu_icon_press");
        gUI.showLayer(gConfig.layer.quit_game, $JYMT_config.JYMT_config.theme_color);
        break;
      case "betsel_open":
        if (this.isFree || this.isAutoRoll) {
          break;
        }
        if (this.curGameState == s.roll) {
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
          color: $JYMT_config.JYMT_config.theme_color,
          sure: function (e) {
            i.curBet = e.total;
            i.setGoldNum(a.bet, e.total);
            i.goldScaleAnim(i.goldInfo.getChildByName("bet").getChildByName("num"));
          }
        });
        break;
      case "sound":
        gAudio.playSound("sound/menu_icon_press");
        var n = gAudio.getMusicVolume();
        var c = gAudio.getSoundVolume();
        var r = Boolean(n);
        var l = Boolean(c);
        gAudio.setMusicVolume(r ? 0 : 1);
        gAudio.setSoundVolume(l ? 0 : 1);
        var d = gAudio.getMusicVolume() > 0 ? "Group" : "ic_soundoff";
        gHelper.loadPic("image/common/" + d, this.menuBtns.getChildByName("sound").getChildByName("btn"), b);
        break;
      case "odds":
        gAudio.playSound("sound/menu_icon_press");
        var u = [];
        for (var h = 1; h <= 2; ++h) {
          u.push("image/setting2/peifu/" + h);
        }
        gUI.showLayer(gConfig.layer.odds, {
          pics: u,
          color: $JYMT_config.JYMT_config.theme_color,
          game: b
        });
        break;
      case "rule":
        gAudio.playSound("sound/menu_icon_press");
        var p = [];
        for (h = 1; h <= 3; ++h) {
          p.push("image/setting2/rule/" + h);
        }
        gUI.showLayer(gConfig.layer.rule, {
          pics: p,
          color: $JYMT_config.JYMT_config.theme_color,
          game: b
        });
        break;
      case "record":
        if (this.isFree || this.isAutoRoll) {
          break;
        }
        if (this.curGameState == s.roll) {
          break;
        }
        gAudio.playSound("sound/menu_icon_press");
        gUI.showLayer(gConfig.layer.bet_record, {
          rate: this.testServer.goldRate,
          color: $JYMT_config.JYMT_config.theme_color,
          freeType: $JYMT_config.JYMT_config.item_type.duobao,
          mulConfig: $JYMT_config.JYMT_config.item_mul,
          custom: function (e) {
            gUI.showLayer("prefab/JYMT_BetDetail", {
              goldRate: i.testServer.goldRate,
              mulConfig: $JYMT_config.JYMT_config.item_mul,
              freeType: $JYMT_config.JYMT_config.item_type.duobao,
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
  _ctor.prototype.autoStopClick = function () {
    var e = this;
    if (!this.isAutoFade) {
      var t = cc.fadeTo(.2, 0);
      var i = cc.callFunc(function () {
        e.isAutoRoll = false;
        e.autoCount = 0;
        e.autoBtn.node.active = false;
        e.rollBtn.node.active = true;
        e.rollBtn.interactable = true;
        e.isAutoFade = false;
        e.curGameState == s.ready && (e.btnState = d.idle);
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
      var c = n.pre_y;
      isNaN(Number(c)) && (c = n.pre_y = n.y);
      var r = "show" == e;
      var l = r ? -150 : 150;
      n.y = r ? c + l : c;
      n.opacity = r ? 0 : 255;
      var a = cc.moveTo(.17, cc.v2(n.x, n.y - l));
      var s = cc.fadeTo(.17, r ? 255 : 0);
      var d = cc.spawn(a, s);
      var u = cc.callFunc(function () {
        n.active = r;
        o == t.childrenCount - 1 && i && i();
      });
      var h = cc.sequence(d, u);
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
  };
  _ctor.prototype.setGoldNum = function (e, t, i) {
    undefined === i && (i = false);
    t /= this.testServer.goldRate;
    var o = "";
    if (e == a.bag) {
      o = "gold";
    } else if (e == a.bet) {
      o = "bet";
    } else {
      e == a.get && (o = "reward");
    }
    var n = this.goldInfo.getChildByName(o).getChildByName("num").getComponent(cc.Label);
    if (i) {
      var c = n.node.getComponent($GoldRoll.GoldRoll);
      if (c) {
        c.play(n.string, t, .5);
      } else {
        n.string = Number(t).toFixed(2);
      }
    } else {
      n.string = Number(t).toFixed(2);
    }
  };
  _ctor.prototype.setThemeColor = function (e) {
    for (var t = 0; t < this.goldInfo.childrenCount; ++t) {
      this.goldInfo.children[t].getChildByName("icon").color = e;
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
    var c = n.getChildByName("btn").getComponent(cc.Button);
    c.node.color = o.color;
    c.normalColor = o.normal;
    c.pressedColor = o.press;
    c.hoverColor = o.hover;
    c.disabledColor = o.disable;
    for (var r = 0; r < c.node.childrenCount; ++r) {
      c.node.children[r].color = o.color;
    }
    o = i.add;
    (c = (n = this.optBtns.getChildByName("add")).getChildByName("btn").getComponent(cc.Button)).node.color = o.color;
    c.normalColor = o.normal;
    c.pressedColor = o.press;
    c.hoverColor = o.hover;
    c.disabledColor = o.disable;
    for (r = 0; r < c.node.childrenCount; ++r) {
      c.node.children[r].color = o.color;
    }
    o = i.menu;
    (c = (n = this.optBtns.getChildByName("menu")).getChildByName("btn").getComponent(cc.Button)).node.color = o.color;
    c.normalColor = o.normal;
    c.pressedColor = o.press;
    c.hoverColor = o.hover;
    c.disabledColor = o.disable;
    for (r = 0; r < c.node.childrenCount; ++r) {
      c.node.children[r].color = o.color;
    }
    o = i.auto;
    (c = (n = this.optBtns.getChildByName("auto")).getChildByName("btn").getComponent(cc.Button)).node.color = e;
    for (r = 0; r < c.node.childrenCount; ++r) {
      c.node.children[r].color = e;
    }
    o = i.speed;
    (c = (n = this.optBtns.getChildByName("speed")).getChildByName("btn").getComponent(cc.Button)).node.color = e;
    for (r = 0; r < c.node.childrenCount; ++r) {
      c.node.children[r].color = e;
    }
    var l = {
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
    for (var a in l) {
      var s = l[a];
      var d = this.menuBtns.getChildByName(a).getChildByName("btn").getComponent(cc.Button);
      d.node.color = s.color;
      d.normalColor = s.normal;
      d.pressedColor = s.press;
      d.hoverColor = s.hover;
      d.disabledColor = s.disable;
    }
  };
  _ctor.prototype.showWinCount = function (e, t, i) {
    var o = this;
    t = (t / this.testServer.goldRate).toFixed(2);
    this.midTips.active = false;
    this.freeTips.active = false;
    this.winCount.active = true;
    var n = this.winCount.getChildByName("cur_win");
    var c = this.winCount.getChildByName("total_win");
    n.active = false;
    c.active = false;
    var r = this.winCount.getChildByName("count").getComponent(cc.Label);
    r.string = "";
    var l = [3, 5];
    var a = this.testServer.goldRate;
    var s = Math.floor(t / a / (this.curBet / a));
    var d = -1;
    for (var u = l.length - 1; u >= 0; --u) {
      if (s >= l[u]) {
        d = u;
        break;
      }
    }
    this.sideTips.active = -1 == d;
    this.winGoldAnim.active = -1 == d;
    this.sWinAnim.active = 0 == d;
    this.bigWinAnim.active = 1 == d;
    if (-1 == d) {
      gAudio.playSound("sound/prizeSmallwin", b);
      n.active = "cur" == e;
      c.active = "total" == e;
      r.string = "" + t;
      this.winCountBg.spriteFrame = this.winCountImgs[0];
      var p = 0;
      for (var g = this.winGoldAnim.children; p < g.length; p++) {
        (A = g[p]).active = true;
        this.playAnimClip(A);
      }
      var f = cc.delayTime(.3);
      var m = cc.callFunc(function () {
        o.winGoldAnim.active = false;
        i && i();
      });
      this.winGoldAnim.runAction(cc.sequence(f, m));
    } else if (0 == d) {
      gAudio.playSound("sound/prizeMedwinMain", b);
      var v = r.node.getComponent($GoldRoll.GoldRoll);
      v.play(0, t, 2);
      v.endCall = function () {
        gAudio.stopSound("sound/prizeMedwinMain");
        gAudio.playSound("sound/prizeMedwinEnd", b);
        n.active = "cur" == e;
        c.active = "total" == e;
        var t = cc.scaleTo(.2, 1.1);
        var r = cc.scaleTo(.2, 1);
        o.winCount.runAction(cc.sequence(t, r));
        o.sWinAnim2.active = true;
        var l = 0;
        for (var a = o.sWinAnim2.children; l < a.length; l++) {
          var s = a[l];
          s.active = true;
          o.playAnimClip(s);
        }
        var d = cc.delayTime(1.1);
        var u = cc.callFunc(function () {
          o.sWinAnim2.active = false;
          i && i();
        });
        o.sWinAnim2.runAction(cc.sequence(d, u));
      };
      this.winCountBg.spriteFrame = this.winCountImgs[1];
      var y = 0;
      for (var C = this.sWinAnim.children; y < C.length; y++) {
        (A = C[y]).active = true;
        this.playAnimClip(A);
      }
      f = cc.delayTime(1.1);
      m = cc.callFunc(function () {
        o.sWinAnim.active = false;
      });
      this.sWinAnim.runAction(cc.sequence(f, m));
    } else if (1 == d) {
      gAudio.playSound("sound/prizeBigwinInfobarTotalwin", b);
      n.active = "cur" == e;
      c.active = "total" == e;
      r.string = "" + t;
      this.winCountBg.spriteFrame = this.winCountImgs[2];
      var _ = 0;
      for (var B = this.bigWinAnim.children; _ < B.length; _++) {
        var A;
        (A = B[_]).active = true;
        this.playAnimClip(A);
      }
      f = cc.delayTime(.3);
      m = cc.callFunc(function () {
        o.bigWinAnim.active = false;
        i && i();
      });
      this.winCountBg.node.stopAllActions();
      this.winCountBg.node.runAction(cc.sequence(f, m));
      var T = cc.scaleTo(.2, 1.1);
      var S = cc.scaleTo(.2, 1);
      this.winCount.runAction(cc.sequence(T, S));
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
    this.rollBtn.interactable = false;
    this.autoBtn.node.opacity = 0;
    this.autoBtn.node.getChildByName("count").getComponent(cc.Label).string = this.autoCount.toString();
    var t = cc.fadeTo(.3, 255);
    var i = cc.delayTime(.3);
    var o = cc.callFunc(function () {
      e.enableAutoBtnAnim(true);
      e.isAutoRoll = true;
      e.autoCount--;
      e.autoBtn.node.getChildByName("count").getComponent(cc.Label).string = e.autoCount.toString();
      e.rollBegin();
    });
    this.autoBtn.node.stopAllActions();
    this.autoBtn.node.runAction(cc.sequence(t, i, o));
  };
  _ctor.prototype.goldScaleAnim = function (e) {
    e.stopAllActions();
    var t = cc.scaleTo(.1, 1.3);
    var i = cc.scaleTo(.1, .85);
    var o = cc.scaleTo(.1, 1).easing(cc.easeBackOut());
    e.runAction(cc.sequence(t, i, o));
  };
  _ctor.prototype.setSpeedBtnState = function () {
    var e = this.optBtns.getChildByName("speed").getChildByName("btn");
    var t = this.isSpeed ? "image/common/speed" : "image/common/txt_turbo_off";
    gHelper.loadPic(t, e, b);
    t = this.isSpeed ? "image/common/turbo_shadow" : "image/common/speed_off";
    gHelper.loadPic(t, e.children[0], b);
    var i = this.optBtns.getChildByName("speed").getChildByName("anim");
    i.active = false;
    i.color = $JYMT_config.JYMT_config.theme_color;
    if (this.isSpeed) {
      i.active = true;
      var o = i.getComponent(sp.Skeleton);
      o.setAnimation(0, "com_but_jisu_star", false);
      o.setCompleteListener(function () {
        o.setCompleteListener(null);
        o.setAnimation(0, "com_but_jisu_loop", true);
      });
    }
  };
  _ctor.prototype.enableAutoBtnAnim = function (e) {
    var t = this.optBtns.getChildByName("auto").getChildByName("anim");
    t.active = e;
    t.color = $JYMT_config.JYMT_config.theme_color;
    t.getComponent(sp.Skeleton).setAnimation(0, "com_but_zidong", true);
  };
  _ctor.prototype.showTips = function (e, t) {
    var i = this;
    undefined === t && (t = "");
    var o = Boolean(t);
    var n = this.popTip.children[0];
    o && (e = " " + e);
    n.getChildByName("des").getComponent(cc.Label).string = e;
    var c = n.getChildByName("icon");
    c.active = o;
    if ("bag" == t) {
      gHelper.loadPic("image/common/ic_wallet_open 1", c, b);
    } else if ("speed" == t) {
      var r = this.isSpeed ? "shandian" : "speed_off";
      gHelper.loadPic("image/common/" + r, c, b);
    }
    this.popTip.active = true;
    this.popTip.scale = 1.1;
    this.popTip.opacity = 255;
    var l = cc.scaleTo(.1, 1.25);
    var a = cc.scaleTo(.1, 1);
    var s = cc.delayTime(2);
    var d = cc.fadeTo(1, 0);
    var u = cc.callFunc(function () {
      i.popTip.active = false;
    });
    this.popTip.stopAllActions();
    this.popTip.runAction(cc.sequence(l, a, s, d, u));
  };
  _ctor.prototype.screenStopClick = function (e) {
    var t = this;
    this.curGameState == s.roll && (this.needQuickStop = true);
    var i = e.getLocationX();
    var o = e.getLocationY();
    var n = this.node.convertToNodeSpaceAR(cc.v2(i, o));
    this.pointAni.active = true;
    this.pointAni.opacity = 255;
    this.pointAni.x = n.x;
    this.pointAni.y = n.y;
    this.playAnimClip(this.pointAni);
    var c = cc.delayTime(.1);
    var r = cc.fadeOut(.2);
    var l = cc.callFunc(function () {
      t.pointAni.active = false;
    });
    this.pointAni.runAction(cc.sequence(c, r, l));
  };
  _ctor.prototype.screenMulClick = function (e) {
    if (this.curGameState == s.ready && !this.isAutoRoll && !this.isFree) {
      var t = e.getLocationX();
      var i = e.getLocationY();
      var o = this.rollNode.convertToWorldSpaceAR(cc.v2(0, 0));
      var n = (cc.winSize.width - $JYMT_config.JYMT_config.width * $JYMT_config.JYMT_config.w) / 2;
      if (!(i < o.y || i > o.y + $JYMT_config.JYMT_config.height * $JYMT_config.JYMT_config.h || t < n || t > cc.winSize.width - n)) {
        gAudio.playSound("sound/payout", b);
        var c = Math.floor((t - n) / $JYMT_config.JYMT_config.width);
        var r = c <= 2 ? "right" : "left";
        var l = Math.floor((i - o.y) / $JYMT_config.JYMT_config.height) + 1;
        var a = this.rollNode.children[c].getChildByName("" + l).getComponent($JYMT_item.JYMT_item).cardType;
        var d = "info_";
        a == $JYMT_config.JYMT_config.item_type.wild && (d = "hu_");
        d += r;
        var u = this.itemInfoView.getChildByName("bg");
        for (var h = 0; h < this.itemInfoView.childrenCount; ++h) {
          var p = this.itemInfoView.children[h];
          "bg" != p.name && (p.active = false);
        }
        if (!u.active) {
          u.active = true;
          u.opacity = 0;
          var m = cc.fadeTo(.15, 130);
          u.stopAllActions();
          u.runAction(m);
        }
        var v = this.itemInfoView.getChildByName(d);
        v.active = true;
        if (a != $JYMT_config.JYMT_config.item_type.wild) {
          var y = v.getChildByName("count");
          var C = v.getChildByName("mul");
          for (h = 0; h < y.childrenCount; h++) {
            y.children[h].active = false;
            C.children[h].active = false;
          }
          var _ = Object.keys($JYMT_config.JYMT_config.item_mul[a]);
          for (h = 0; h < _.length; ++h) {
            var B = _[h];
            var A = y.getChildByName("count" + (_.length - h));
            A.active = true;
            A.getComponent(cc.Label).string = B;
            var T = C.getChildByName("mul" + (_.length - h));
            T.active = true;
            T.getComponent(cc.Label).string = $JYMT_config.JYMT_config.item_mul[a][Number(B)];
          }
        } else {
          v.children[0].getComponent(cc.Label).string = "百搭符号可替代除夺宝符号外的所有符号。";
        }
        var S = this.offsets[c] * (l - 1);
        var N = v.getChildByName("card").getComponent($JYMT_item.JYMT_item);
        var w = "right" == r ? $JYMT_config.JYMT_config.width / 2 + 5 : -$JYMT_config.JYMT_config.width / 2 - 5;
        N.node.x = w;
        N.node.y = 0;
        N.reset();
        N.setType(a);
        N.playWinAni();
        w = "right" == r ? S : $JYMT_config.JYMT_config.width + S + 10;
        var M = c * $JYMT_config.JYMT_config.width + w;
        var F = l * $JYMT_config.JYMT_config.height + o.y - $JYMT_config.JYMT_config.height / 2;
        var R = this.itemInfoView.convertToNodeSpaceAR(cc.v2(M, F));
        v.x = R.x;
        v.y = R.y;
        var J = cc.fadeTo(.15, 255);
        v.opacity = 0;
        v.stopAllActions();
        v.runAction(J);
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
      var c = cc.sequence(o, n);
      i.stopAllActions();
      i.runAction(c);
    };
    var t = this;
    for (var i = 0; i < this.itemInfoView.childrenCount; ++i) {
      e(i);
    }
  };
  _ctor.prototype.showFreeAgain = function (e) {
    var t = this;
    this.freeMask.active = true;
    this.freeAgain.active = true;
    this.freeAgain.opacity = 255;
    var i = this.freeAgain.getChildByName("boom");
    i.active = false;
    var o = this.freeAgain.getChildByName("fly");
    o.active = false;
    gAudio.playSound("sound/fsRetriggerSym", b);
    this.freeNode.active = true;
    for (var n = 0; n < this.freeNode.childrenCount; n++) {
      var c = this.freeNode.children[n];
      var r = function (e) {
        var i = c.getChildByName(e.toString());
        var n = i.getComponent($JYMT_item.JYMT_item);
        if (n.cardType == $JYMT_config.JYMT_config.item_type.free) {
          c.active = true;
          i.active = true;
          n.playFreeAni();
          var r = cc.delayTime(.5);
          var l = cc.callFunc(function () {
            gAudio.playSound("sound/fsRetriggerShoot", b);
            var e = cc.instantiate(o);
            var n = i.convertToWorldSpaceAR(cc.v2(0, 0));
            var c = t.node.convertToNodeSpaceAR(n);
            var r = t.freeBottomCount.getChildByName("count").convertToWorldSpaceAR(cc.v2(0, 0));
            var l = t.node.convertToNodeSpaceAR(r);
            e.active = true;
            e.parent = t.node;
            e.x = c.x;
            e.y = c.y;
            e.zIndex = 1111;
            t.playAnimClip(e, true);
            var a = cc.moveTo(.4, l).easing(cc.easeOut(1));
            var s = cc.callFunc(function () {
              e.destroy();
            });
            e.runAction(cc.sequence(a, s));
          });
          i.runAction(cc.sequence(r, l));
        }
      };
      for (var l = 1; l < c.childrenCount - 1; l++) {
        r(l);
      }
    }
    var a = cc.delayTime(1);
    var s = cc.callFunc(function () {
      if (t.freeBottomCount.getChildByName("lfs").active) {
        t.freeBottomCount.getChildByName("count").active = true;
        t.freeBottomCount.getChildByName("rfs").active = true;
        t.freeBottomCount.getChildByName("lfs").active = false;
      }
      i.active = true;
      t.playAnimClip(i);
      var e = t.freeBottomCount.getChildByName("count");
      var o = cc.scaleTo(.15, 1.3);
      var n = cc.callFunc(function () {
        e.getComponent(cc.Label).string = "" + t.freeCount;
      });
      var c = cc.scaleTo(.15, 1);
      e.stopAllActions();
      e.runAction(cc.sequence(o, n, c));
      gAudio.playSound("sound/fsRetriggerNumber", b);
    });
    var d = cc.delayTime(2);
    var u = cc.fadeTo(.2, 0);
    var h = cc.callFunc(function () {
      t.freeAgain.active = false;
      t.freeMask.active = false;
      e();
    });
    this.freeAgain.stopAllActions();
    this.freeAgain.runAction(cc.sequence(a, s, d, u, h));
  };
  _ctor.prototype.playAnimClip = function (e, t, i) {
    var o = e.getComponent(cc.Animation);
    (i ? o.play(i) : o.play()).wrapMode = t ? cc.WrapMode.Loop : cc.WrapMode.Normal;
  };
  _ctor.prototype.stopAnimClip = function (e) {
    e.getComponent(cc.Animation).stop();
  };
  _ctor.prototype.newRecordMap = function () {};
  _ctor.prototype.newRecordItem = function () {};
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "rollNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "resultNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "wildNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeRollNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "goldInfo", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "menuBtns", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "optBtns", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "speedMask", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeMask", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "lineMask", undefined);
  cc__decorate([ccp_property(cc.Prefab)], _ctor.prototype, "rollItem", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "rollBtn", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "rewardMask", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "speedAnim", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeView", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeResult", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "winGoldAnim", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "sWinAnim", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "sWinAnim2", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "bigWinAnim", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeBottomCount", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "midTips", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "sideTips", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "winCount", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "autoBtn", undefined);
  cc__decorate([ccp_property(cc.Prefab)], _ctor.prototype, "betSelectPrefab", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "soundSmallTip", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "popTip", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "screenBtn", undefined);
  cc__decorate([ccp_property(cc.Prefab)], _ctor.prototype, "bigWinPrefab", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "itemInfoView", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeAgain", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "pointAni", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "sixStarAni", undefined);
  cc__decorate([ccp_property(cc.Sprite)], _ctor.prototype, "winCountBg", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeTips", undefined);
  cc__decorate([ccp_property(cc.SpriteFrame)], _ctor.prototype, "winCountImgs", undefined);
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "freeCardFrame", undefined);
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "freeCardFrameSmall", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($GameBase.GameBase);
exports.JYMT_main = exp_JYMT_main;