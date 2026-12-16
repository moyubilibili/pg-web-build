var n;
var cc__extends = __extends;
var cc__decorate = __decorate;
var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SJDDJ_main = undefined;
var l;
var s;
var u;
var $Events = require("Events");
var $GoldRoll = require("GoldRoll");
var $SJDDJ_BigWin = require("SJDDJ_BigWin");
var $SJDDJ_config = require("SJDDJ_config");
var $SJDDJ_item = require("SJDDJ_item");
var $SJDDJ_recordItem = require("SJDDJ_recordItem");
var $SJDDJ_recordMap = require("SJDDJ_recordMap");
var $SJDDJ_data = require("SJDDJ_data");
var $GameBase = require("GameBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
(function (e) {
  e[e.bag = 1] = "bag";
  e[e.bet = 2] = "bet";
  e[e.get = 3] = "get";
})(l || (l = {}));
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
})(u || (u = {}));
var J = $SJDDJ_config.SJDDJ_config.bundleName;
var exp_SJDDJ_main = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.rollNode = null;
    t.resultNode = null;
    t.goldInfo = null;
    t.menuBtns = null;
    t.optBtns = null;
    t.speedMask = null;
    t.rollItem = null;
    t.rollBtn = null;
    t.rewardMask = null;
    t.speedAnim = null;
    t.freeView = null;
    t.freeResult = null;
    t.nMulView = null;
    t.freeTopBg = null;
    t.winGoldAnim = null;
    t.freeBottomCount = null;
    t.midTips = null;
    t.winCount = null;
    t.autoBtn = null;
    t.soundSmallTip = null;
    t.popTip = null;
    t.screenBtn = null;
    t.bigWinPrefab = null;
    t.itemInfoView = null;
    t.freeAgain = null;
    t.netTip = null;
    t.recordMap = null;
    t.recordItem = null;
    t.buyFreeView = null;
    t.buyFreeMain = null;
    t.freeTipNode = null;
    t.getFreeNode = null;
    t.freeBg = null;
    t.freeMask = null;
    t.freeMapMask = null;
    t.normalMapMask = null;
    t.curMul = null;
    t.oneMore = null;
    t.mulsFrame = null;
    t.testServer = new $SJDDJ_data.SJDDJ_data();
    t.curGameState = s.ready;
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
    t.freeCount = 0;
    t.firstFree = false;
    t.isFree = false;
    t.midTipShowIndex = 0;
    t.tipShowIndexArr = [];
    t.curBet = 0;
    t.curLevel = 1;
    t.autoCount = 0;
    t.isAutoRoll = false;
    t.isAutoFade = false;
    t.myGold = 0;
    t.offSpeed = .46;
    t.soundIndex = 1;
    t.soundDelay = 8;
    t.curSoundDelay = 4;
    t.isSpeed = false;
    t.preSpeed = false;
    t.needQuickStop = false;
    t.allOnRoll = false;
    t.bigWinView = null;
    t.preData = null;
    t.continousClick = false;
    t.isShake = false;
    t.freeTotalGet = 0;
    t.shakeDelay = {
      cur: 0,
      max: 2.5
    };
    t.isSpeedBegin = false;
    t.onEnterAnim = true;
    t.onScaleAnim = false;
    t.betCountScale = {};
    t.mouseOnRoll = false;
    t.topPos = [cc.v2(-410.648, -680.824), cc.v2(-270.878, -733.34), cc.v2(-154.113, -769.931), cc.v2(0, -788.835), cc.v2(144.191, -772.672), cc.v2(270.878, -733.34), cc.v2(404.717, -688.332)];
    t.topAngle = [-18.587, -18.587, -15.443, 0, 15.443, 18.587, 18.587];
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    this.setThemeColor($SJDDJ_config.SJDDJ_config.theme_color);
    this.node.scale = .83;
    var e = cc.winSize.width - .83 * cc.winSize.width;
    this.buyFreeMain.x = cc.winSize.width / 2 + e + 9;
    this.buyFreeMain.children[0].getComponent(cc.Button).interactable = false;
    this.btnState = u.gray;
  };
  _ctor.prototype.init = function () {
    var e = this;
    var t = this.testServer;
    this.testServer.initEvent();
    var o = t.first_map;
    this.lineCount = $SJDDJ_config.SJDDJ_config.h + t.showOther;
    this.createRollView(this.rollNode, o);
    this.createRollView(this.resultNode, o);
    this.setThemeColor($SJDDJ_config.SJDDJ_config.theme_color);
    this.setGoldColor("roll_stop");
    this.showBtns("opt", false);
    this.setGoldNum(l.get, 0);
    this.rollNode.active = true;
    this.rollBtn.node.active = true;
    this.onBtnAction = false;
    this.rewardMask.active = false;
    this.speedMask.active = true;
    this.resultNode.active = true;
    this.freeView.active = false;
    this.checkFree = false;
    this.enableResultNode(false);
    this.nMulView.active = true;
    this.freeResult.active = false;
    this.freeMask.active = false;
    this.freeBg.active = false;
    this.oneMore.node.active = false;
    this.freeTipNode.active = false;
    this.getFreeNode.active = false;
    this.curMul.node.opacity = 0;
    this.midTips.active = true;
    this.winCount.active = false;
    this.winGoldAnim.active = false;
    this.autoBtn.node.active = false;
    this.popTip.active = false;
    this.freeAgain.active = false;
    this.randomTipShowIndex();
    this.playMidTips();
    this.bigWinView = cc.instantiate(this.bigWinPrefab);
    this.bigWinView.parent = this.node;
    this.bigWinView.active = false;
    var n = gAudio.getMusicVolume() > 0;
    this.soundSmallTip.active = !n;
    var i = n ? "sound" : "ic_soundoff";
    gHelper.loadPic("texture/common/icons/" + i, this.menuBtns.getChildByName("sound").getChildByName("btn"));
    this.initItemInfoView();
    this.rollBtn.node.parent.getChildByName("mouse").on(cc.Node.EventType.MOUSE_ENTER, function () {
      e.mouseOnRoll = true;
    });
    this.rollBtn.node.parent.getChildByName("mouse").on(cc.Node.EventType.MOUSE_LEAVE, function () {
      e.mouseOnRoll = false;
    });
  };
  _ctor.prototype.start = function () {
    gEvent.on($Events.GameEvent.UPD_USER, this.updateUserInfo, this);
    this.preData = gPlayer.getInfo("roomInfo");
    if (this.preData && this.preData.free) {
      gAudio.playMusic("sound/bgm_fs", J);
    } else {
      gAudio.playMusic("sound/bgm_mg", J);
    }
    var e = this.testServer;
    this.preData.map && this.preData.map.length > 0 && e.initFirstMap(this.preData.map[this.preData.map.length - 1]);
    this.init();
    if (this.preData && this.preData.free) {
      this.isFree = true;
      this.freeCount = this.preData.free;
      this.freeBottomCount.active = true;
      this.freeBottomCount.getChildByName("count").getComponent(cc.Label).string = this.freeCount.toString();
      this.freeBottomCount.getChildByName("count").active = true;
      this.freeBottomCount.getChildByName("remaining_fs").active = true;
      this.freeBottomCount.getChildByName("last_fs").active = false;
      this.rollBtn.node.active = false;
      this.autoBtn.node.active = false;
      this.optBtns.active = false;
      this.goldInfo.getChildByName("bet").y = -30;
      this.goldInfo.getChildByName("reward").y = -30;
      this.goldInfo.getChildByName("gold").y = -30;
      this.setFreeTime(this.freeCount);
      this.nMulView.active = true;
      this.nMulIndex = 0;
      this.setTopMul(this.nMulIndex, true);
      this.midTips.active = false;
      this.freeTipNode.active = true;
      this.playFreeMidTips();
      this.freeBg.active = true;
      this.freeBg.getChildByName("ani").getComponent(sp.Skeleton).setAnimation(0, "mianfei-txt-glow", true);
      cc.find("mid/free_reel_bg", this.node).active = true;
      cc.find("mid/ui_reel_bg", this.node).active = false;
      this.node.getChildByName("ways_left").active = false;
      this.node.getChildByName("bottom_bg").active = false;
      var t = cc.find("mid/roll_root", this.node).getComponent(cc.Mask);
      t.spriteFrame = this.freeMapMask;
      t.node.y = -285;
      cc.find("mid/yanwu", this.node).active = false;
    } else {
      this.setTopMul(this.nMulIndex, false);
    }
    this.initBetPanel();
  };
  _ctor.prototype.updateUserInfo = function (e) {
    console.log("更新玩家信息", e);
    this.myGold = e.gold;
    this.setGoldNum(l.bag, this.myGold);
  };
  _ctor.prototype.initBetPanel = function () {
    var e = this;
    this.curGameState = s.wait;
    this.testServer.betPanel(function (t) {
      console.log("房间信息:", t);
      e.enterAnim(function () {
        e.btnState = u.idle;
        e.rollBtn.interactable = true;
        e.curGameState = s.ready;
        e.curBet = e.preData.curgrade * e.preData.curdouble * e.preData.base_arr[0];
        e.setGoldNum(l.bet, e.curBet);
        e.myGold = e.preData.gold;
        e.setGoldNum(l.bag, e.myGold);
        if (e.preData.free) {
          setTimeout(function () {
            e.freeCount--;
            e.setFreeTime(e.freeCount);
            e.rollBegin();
          }, 1e3);
          e.setGoldNum(l.get, e.preData.all_score);
        } else {
          e.setGoldNum(l.get, 0);
        }
      });
    });
  };
  _ctor.prototype.createRollView = function (e, t) {
    var o = $SJDDJ_config.SJDDJ_config;
    var n = -Math.floor(o.w / 2) * o.gw;
    var i = o.w % 2 == 0 ? o.gw / 2 : 0;
    var r = o.gh;
    var c = [-r, -r / 2, 0, 0, -r / 2, -r];
    for (var a = 0; a < o.w; ++a) {
      this.rollTopIndex[a] = this.lineCount - 1;
      this.rollStopIndex[a] = false;
      this.rollCircle[a] = 0;
      this.rollOnStop[a] = false;
      this.rollSpeedIndex[a] = false;
      this.rollOnSpeed[a] = false;
      this.rollMoveSpeed[a] = 57;
      this.rollTotalCircle[a] = 4;
      var l = new cc.Node(a.toString());
      l.parent = e;
      l.y = c[a];
      l.x = n + a * o.gw + i;
      var s = this.speedMask.children[a];
      s || ((s = cc.instantiate(this.speedMask.children[0])).parent = this.speedMask);
      s.active = false;
      s.x = l.x;
      s.width = $SJDDJ_config.SJDDJ_config.gw;
      var u = (cc.winSize.width - $SJDDJ_config.SJDDJ_config.gw * $SJDDJ_config.SJDDJ_config.w) / 2;
      if (u > 0 && (0 == a || a == $SJDDJ_config.SJDDJ_config.w - 1)) {
        s.width = $SJDDJ_config.SJDDJ_config.gw + u;
        s.x -= 0 == a ? u / 2 : -u / 2;
      }
      var d = this.speedAnim.children[a];
      d || ((d = cc.instantiate(this.speedAnim.children[0])).parent = this.speedAnim);
      d.x = l.x - 6;
      d.active = false;
      for (var p = 0; p < this.lineCount; ++p) {
        var h = cc.instantiate(this.rollItem);
        h.parent = l;
        h.x = 0;
        h.y = p * o.gh + o.gh / 2;
        h.zIndex = this.lineCount - p - 1;
        h.name = "" + p;
        var f = h.getComponent($SJDDJ_item.SJDDJ_item);
        if (p < t[a].length) {
          f.setType(t[a][p]);
          p < this.lineCount - 1 && p > 0 && f.playIdle();
        } else {
          f.randomType();
        }
        if (f.cardType == $SJDDJ_config.SJDDJ_config.item_type.free) {
          h.zIndex = 50 - this.lineCount - p - 1;
        } else {
          f.cardType == $SJDDJ_config.SJDDJ_config.item_type.baida && (h.zIndex = 40 - this.lineCount - p - 1);
        }
        0 != a && a != $SJDDJ_config.SJDDJ_config.w - 1 || (h.opacity = p >= 3 && p <= 5 ? 255 : 0);
        1 != a && a != $SJDDJ_config.SJDDJ_config.w - 2 || (h.opacity = p >= 2 && p <= 5 ? 255 : 0);
        2 != a && a != $SJDDJ_config.SJDDJ_config.w - 3 || (h.opacity = p >= 1 && p <= 5 ? 255 : 0);
      }
    }
  };
  _ctor.prototype.initItemInfoView = function () {
    for (var e = 0; e < this.itemInfoView.childrenCount; ++e) {
      var t = this.itemInfoView.children[e];
      t.active = false;
      t.opacity = 0;
      if ("bg" != t.name) {
        var o = cc.instantiate(this.rollItem);
        o.name = "card";
        o.parent = t;
      }
    }
  };
  _ctor.prototype.dealSpeedRollIndex = function () {
    if (!this.isSpeed || this.isFree) {
      var e = this.testServer.resultMap[this.resultStep];
      this.checkFree = false;
      var t = 0;
      var o = e.length;
      for (c = 0; c < e.length - 1; ++c) {
        var n = e[c];
        var i = false;
        for (var r = 1; r < n.length - 1; ++r) {
          if (n[r] == $SJDDJ_config.SJDDJ_config.item_type.free && ++t >= 2) {
            o = c + 1;
            i = true;
            break;
          }
        }
        if (i) {
          break;
        }
      }
      for (c = 0; c < e.length; ++c) {
        i = c >= o;
        this.rollSpeedIndex[c] = i;
        i && (this.checkFree = true);
      }
    } else {
      for (var c = 0; c < $SJDDJ_config.SJDDJ_config.w; ++c) {
        this.rollSpeedIndex[c] = false;
      }
      this.checkFree = false;
    }
  };
  _ctor.prototype.updateMouseOnRoll = function () {
    var e = this.rollBtn.node.getChildByName("mouse_on");
    var t = this.autoBtn.node.getChildByName("mouse_on");
    if (!this.mouseOnRoll) {
      e.active = false;
      return void (t.active = false);
    }
    if (this.isAutoRoll) {
      t.active = true;
    } else {
      e.active = this.btnState == u.idle;
    }
  };
  _ctor.prototype.rollBegin = function () {
    return cc__awaiter(this, undefined, undefined, function () {
      var e;
      var t;
      var o;
      var n;
      var i;
      var r = this;
      return cc__generator(this, function (c) {
        switch (c.label) {
          case 0:
            if ((e = this.curGameState) == s.roll) {
              this.needQuickStop = true;
              return [2];
            } else if (e != s.ready) {
              return [2];
            } else {
              this.curGameState = s.wait;
              if (this.isFree) {
                gAudio.playSound("sound/fsSpin", J);
              } else {
                gAudio.playSound("sound/spinBtn", J);
              }
              t = this.testServer;
              o = this.goldInfo.getChildByName("bet").getChildByName("num").getComponent(cc.Label).string;
              this.curBet = Number(o) * t.goldRate;
              console.log("请求转动:::", this.myGold, typeof this.myGold, this.curBet, typeof this.curBet);
              if (Number(this.myGold) < Number(this.curBet) && !this.isFree) {
                return this.showTips("钱包余额不足", "bag"), this.curGameState = s.ready, this.btnState = u.idle, this.rollBtn.interactable = true, this.autoCount > 0 && this.autoStopClick(), [2];
              } else {
                return n = function () {
                  r.curGameState = s.roll;
                  if (!r.isFree) {
                    r.myGold -= r.curBet;
                    r.setGoldNum(l.bag, r.myGold);
                  }
                  var e = r.isSpeed && !r.isFree ? 0 : .15;
                  for (var t = 0; t < $SJDDJ_config.SJDDJ_config.w; ++t) {
                    r.rollTopIndex[t] = r.lineCount - 1;
                    r.rollStopIndex[t] = false;
                    r.rollCircle[t] = r.isSpeed && !r.isFree ? r.rollTotalCircle[t] - 2 : 0;
                    r.rollOnStop[t] = false;
                    r.rollSpeedIndex[t] = false;
                    r.rollOnSpeed[t] = false;
                    r.rollMoveSpeed[t] = r.isSpeed && !r.isFree ? 90 : 57;
                    var o = r.rollNode.children[t];
                    var n = t * e;
                    var i = function (e) {
                      var i = o.getChildByName(e.toString());
                      i.active = true;
                      0 != t && t != $SJDDJ_config.SJDDJ_config.w - 1 || (i.opacity = e >= 3 && e <= 5 ? 255 : 0);
                      1 != t && t != $SJDDJ_config.SJDDJ_config.w - 2 || (i.opacity = e >= 2 && e <= 5 ? 255 : 0);
                      var r = i.getComponent($SJDDJ_item.SJDDJ_item);
                      r.cardType == $SJDDJ_config.SJDDJ_config.item_type.baida && r.playWildAni(2);
                      var c = cc.delayTime(n);
                      var a = cc.callFunc(function () {
                        i.opacity = 255;
                      });
                      var l = cc.moveBy(.12, cc.v2(0, 40)).easing(cc.easeOut(1));
                      var s = cc.callFunc(function () {
                        i.getComponent($SJDDJ_item.SJDDJ_item).setBlur(true);
                        i.stopAllActions();
                      });
                      var u = cc.sequence(c, a, l, s);
                      i.stopAllActions();
                      i.runAction(u);
                    };
                    for (var c = 0; c < o.childrenCount; ++c) {
                      i(c);
                    }
                    var a = n + .12;
                    var d = cc.delayTime(a);
                    var p = cc.callFunc(function () {
                      r.rollIndex++;
                      r.rollIndex == $SJDDJ_config.SJDDJ_config.w && (r.allOnRoll = true);
                    });
                    o.stopAllActions();
                    o.runAction(cc.sequence(d, p));
                  }
                  r.rollNode.active = true;
                  r.rollIndex = 0;
                  r.resultStep = 0;
                  r.enableResultNode(false);
                  r.dealSpeedRollIndex();
                  r.btnState = u.roll;
                  r.isAutoRoll || r.isFree || r.playBtnStartAnim();
                  var h = function (e) {
                    r.winCount.active = false;
                    r.winGoldAnim.active = false;
                    if (r.isFree) {
                      r.freeTipNode.active = true;
                      e && r.playFreeMidTips();
                    }
                    r.midTips.active = true;
                    r.randomTipShowIndex();
                    r.playMidTips();
                  };
                  if (!r.midTips.active) {
                    var f = r.winGoldAnim.getChildByName("bg");
                    if (r.winGoldAnim.active && f.active) {
                      var y = cc.fadeTo(.3, 0);
                      var v = cc.callFunc(function () {
                        f.active = false;
                        h(true);
                      });
                      f.stopAllActions();
                      f.runAction(cc.sequence(y, v));
                    } else {
                      h(false);
                    }
                  }
                  r.isFree || r.setGoldNum(l.get, 0);
                  r.itemInfoView.getChildByName("bg").active && r.screenMulFade();
                  r.continousClick = false;
                  r.preSpeed = r.isSpeed && !r.isFree;
                  gAudio.playSound("sound/1/roll_xipai", J, true);
                }, i = function () {
                  r.curGameState = s.ready;
                }, [4, t.newResult(this.curBet, n, i)];
              }
            }
          case 1:
            if (!c.sent()) {
              if (this.isFree) {
                setTimeout(function () {
                  r.setFreeTime(r.freeCount);
                  r.rollBegin();
                }, 1e3);
              } else {
                this.curGameState = s.ready;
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
    for (var e = 0; e < $SJDDJ_config.SJDDJ_config.w; ++e) {
      var t = this.rollNode.children[e];
      for (var o = 0; o < this.lineCount; ++o) {
        var n = t.getChildByName(o.toString());
        n.y = o * $SJDDJ_config.SJDDJ_config.gh + $SJDDJ_config.SJDDJ_config.gh / 2;
        n.zIndex = this.lineCount - o - 1;
        n.stopAllActions();
        n.getComponent($SJDDJ_item.SJDDJ_item).setBlur(false);
        if (n.getComponent($SJDDJ_item.SJDDJ_item).cardType == $SJDDJ_config.SJDDJ_config.item_type.free) {
          n.zIndex = 50 - this.lineCount - o - 1;
        } else {
          n.getComponent($SJDDJ_item.SJDDJ_item).cardType == $SJDDJ_config.SJDDJ_config.item_type.baida && (n.zIndex = 40 - this.lineCount - o - 1);
        }
        0 != e && e != $SJDDJ_config.SJDDJ_config.w - 1 || (n.opacity = o >= 3 && o <= 5 ? 255 : 0);
        1 != e && e != $SJDDJ_config.SJDDJ_config.w - 2 || (n.opacity = o >= 2 && o <= 5 ? 255 : 0);
        2 != e && e != $SJDDJ_config.SJDDJ_config.w - 3 || (n.opacity = o >= 1 && o <= 5 ? 255 : 0);
      }
    }
  };
  _ctor.prototype.quickStop = function () {
    if (!(this.isSpeed && !this.isFree)) {
      gAudio.playSound("sound/spinStopQuick", J);
      this.resetRoll();
      this.setResult();
      this.rollEnd();
    }
  };
  _ctor.prototype.addTopMul = function () {
    ++this.nMulIndex;
  };
  _ctor.prototype.setTopMul = function (e, t) {
    var o = t ? this.testServer.freeMuls : this.testServer.normalMuls;
    var n = e < o.length ? o[e] : o[o.length - 1];
    var i = this.nMulView.getChildByName("rotate");
    for (var r = 0; r < i.childrenCount; r++) {
      var c = i.getChildByName(r.toString());
      c.opacity = 150;
      var a = n[r].toString() + "L";
      var l = c.getComponent(cc.Sprite);
      if (3 == r) {
        c.opacity = 255;
        a = n[r].toString();
        if (t) {
          this.curMul.node.opacity = 255;
          this.curMul.setAnimation(0, "qie-huan-loop", true);
          this.curMul.node.getChildByName("num").getComponent(cc.Sprite).spriteFrame = this.mulsFrame.getSpriteFrame(a);
        } else {
          this.curMul.node.opacity = 0;
        }
      }
      l.spriteFrame = this.mulsFrame.getSpriteFrame(a);
    }
  };
  _ctor.prototype.playTopMulAnim = function (e) {
    var t = this;
    var o = e > 3 ? 4 : e;
    gAudio.playSound("sound/multiUp" + o, J);
    var n = this.nMulView.getChildByName("rotate");
    for (var i = 1; i < n.childrenCount; i++) {
      var r = cc.moveTo(.15, this.topPos[i - 1]);
      n.getChildByName(i.toString()).runAction(r);
    }
    var c = cc.find("top/guang", this.node).getComponent(sp.Skeleton);
    c.node.active = true;
    c.setAnimation(0, "qie-huan-guang", false);
    c.setCompleteListener(function () {
      c.setCompleteListener(null);
      c.node.active = false;
    });
    var a = this.isFree ? this.testServer.freeMuls : this.testServer.normalMuls;
    var l = e < a.length ? a[e] : a[a.length - 1];
    var s = cc.delayTime(.15);
    var u = cc.callFunc(function () {
      for (var o = 0; o < n.childrenCount; o++) {
        var i = n.getChildByName(o.toString());
        i.x = t.topPos[o].x;
        i.y = t.topPos[o].y;
        i.angle = t.topAngle[o];
        i.opacity = 150;
        var r = l[o].toString() + "L";
        var c = i.getComponent(cc.Sprite);
        if (3 == o && (i.opacity = 255, r = l[o].toString(), e > 0)) {
          var a = cc.fadeTo(.1, 255);
          var s = cc.callFunc(function () {
            t.curMul.setAnimation(0, "qie-huan-loop", true);
          });
          t.curMul.node.runAction(cc.sequence(a, s));
          t.curMul.node.getChildByName("num").getComponent(cc.Sprite).spriteFrame = t.mulsFrame.getSpriteFrame(r);
        }
        c.spriteFrame = t.mulsFrame.getSpriteFrame(r);
      }
    });
    n.stopAllActions();
    n.runAction(cc.sequence(s, u));
  };
  _ctor.prototype.resetTopMulAnim = function () {
    var e = this;
    if (0 != this.nMulIndex) {
      var t = this.nMulView.getChildByName("rotate");
      var o = this.nMulIndex;
      var n = this.isFree ? this.testServer.freeMuls : this.testServer.normalMuls;
      var i = function (i) {
        var c = .07 * i + .01;
        for (var a = 0; a < t.childrenCount - 1; a++) {
          var l = cc.delayTime(c);
          var s = cc.moveTo(.07, r.topPos[a + 1]);
          t.getChildByName(a.toString()).runAction(cc.sequence(l, s));
        }
        var u = n[o - i - 1];
        var d = cc.delayTime(c + .07);
        var p = cc.callFunc(function () {
          for (var o = 0; o < t.childrenCount; o++) {
            var n = t.getChildByName(o.toString());
            n.x = e.topPos[o].x;
            n.y = e.topPos[o].y;
            n.angle = e.topAngle[o];
            n.opacity = 150;
            var i = u[o].toString() + "L";
            var r = n.getComponent(cc.Sprite);
            if (3 == o) {
              n.opacity = 255;
              i = u[o].toString();
            }
            r.spriteFrame = e.mulsFrame.getSpriteFrame(i);
          }
        });
        t.runAction(cc.sequence(d, p));
      };
      var r = this;
      for (var c = 0; c < o; c++) {
        i(c);
      }
      this.nMulIndex = 0;
      var a = cc.fadeTo(.1, 0);
      this.curMul.node.runAction(a);
      if (this.isFree) {
        this.curMul.node.getChildByName("num").getComponent(cc.Sprite).spriteFrame = this.mulsFrame.getSpriteFrame("3");
        var l = cc.delayTime(.07 * o + .1);
        var s = cc.fadeTo(.1, 255);
        this.curMul.node.runAction(cc.sequence(l, s));
      }
    }
  };
  _ctor.prototype.resetTopMulAll = function () {
    this.resetTopMulAnim();
  };
  _ctor.prototype.showFreeTopMulAnim = function (e) {
    var t = this;
    gAudio.playSound("sound/fsIntroStart", J);
    var o = this.nMulView.getChildByName("rotate");
    var n = o.getChildByName("1");
    var i = o.getChildByName("2");
    var r = this.node.getChildByName("top");
    var c = r.getChildByName("shot1").getComponent(sp.Skeleton);
    var a = r.getChildByName("shot2").getComponent(sp.Skeleton);
    var l = r.getChildByName("guang2").getComponent(sp.Skeleton);
    var s = cc.moveTo(.4, cc.v2(0, 0));
    var u = cc.delayTime(.5);
    var d = cc.callFunc(function () {
      gAudio.playSound("sound/fsIntroShift", J);
      l.node.active = true;
      l.setAnimation(0, "diaopai-start-glow", false);
      l.setCompleteListener(function () {
        l.setCompleteListener(null);
        l.setAnimation(0, "diaopai-start-glow-loop", true);
      });
      var e = function (e) {
        var n = .1 * e + .01;
        for (var i = 1; i < o.childrenCount; i++) {
          var r = cc.delayTime(n);
          var c = cc.moveTo(.1, t.topPos[i - 1]);
          o.getChildByName(i.toString()).runAction(cc.sequence(r, c));
        }
        var a = t.testServer.normalMuls[e];
        var l = cc.delayTime(n + .1);
        var s = cc.callFunc(function () {
          for (var n = 0; n < o.childrenCount; n++) {
            var i = o.getChildByName(n.toString());
            i.x = t.topPos[n].x;
            i.y = t.topPos[n].y;
            i.angle = t.topAngle[n];
            i.opacity = 150;
            var r = a[n].toString() + "L";
            var c = i.getComponent(cc.Sprite);
            if (3 == n && (i.opacity = 255, r = a[n].toString(), 3 == e)) {
              var l = cc.fadeTo(.1, 255);
              var s = cc.callFunc(function () {
                t.curMul.setAnimation(0, "qie-huan-loop", true);
              });
              t.curMul.node.runAction(cc.sequence(l, s));
              t.curMul.node.getChildByName("num").getComponent(cc.Sprite).spriteFrame = t.mulsFrame.getSpriteFrame(r);
            }
            c.spriteFrame = t.mulsFrame.getSpriteFrame(r);
          }
        });
        o.runAction(cc.sequence(l, s));
      };
      for (var n = 0; n < 4; n++) {
        e(n);
      }
    });
    var p = cc.delayTime(1);
    var h = cc.callFunc(function () {
      gAudio.playSound("sound/fsIntroChange", J);
      i.active = false;
      c.node.active = true;
      c.setAnimation(0, "diaopai-bs-baodian", false);
      c.setCompleteListener(function () {
        c.setCompleteListener(null);
        c.node.active = false;
      });
      var e = cc.delayTime(.1);
      var r = cc.callFunc(function () {
        n.active = false;
        a.node.active = true;
        a.setAnimation(0, "diaopai-bs-baodian", false);
        a.setCompleteListener(function () {
          a.setCompleteListener(null);
          a.node.active = false;
        });
        n.x = -550.429;
        n.y = -639.331;
        i.x = -443.664;
        i.y = -675.922;
      });
      var s = cc.delayTime(.2);
      var u = cc.callFunc(function () {
        l.node.active = false;
        n.active = true;
        i.active = true;
        n.getComponent(cc.Sprite).spriteFrame = t.mulsFrame.getSpriteFrame("9L");
        i.getComponent(cc.Sprite).spriteFrame = t.mulsFrame.getSpriteFrame("10L");
        var e = cc.moveTo(.1, cc.v2(-270.878, -733.34));
        var o = cc.moveTo(.1, cc.v2(-154.113, -769.931));
        n.runAction(e);
        i.runAction(o);
      });
      o.runAction(cc.sequence(e, r, s, u));
    });
    var m = cc.delayTime(1);
    var g = cc.moveTo(.4, cc.v2(0, 425));
    var f = cc.callFunc(function () {
      gAudio.playSound("sound/fsIntroEnd", J);
    });
    var y = cc.callFunc(function () {
      t.nMulIndex = 0;
      e && e();
    });
    r.runAction(cc.sequence(s, u, d, p, h, m, cc.spawn(g, f), y));
  };
  _ctor.prototype.updateBtnState = function () {
    var e = u;
    var t = this.rollBtn.node.getChildByName("arrow");
    var o = this.rollBtn.node.getChildByName("arrow_gray");
    var n = this.rollBtn.node.getChildByName("arrow_blur");
    var i = this.rollBtn.node.getChildByName("arrow_blur_gray");
    t.active = o.active = n.active = i.active = false;
    var r = 0;
    if (this.btnState == e.idle) {
      r = 1.5;
      t.active = true;
      this.setOptBtnEnable(true);
      this.setGoldColor("roll_stop");
    } else if (this.btnState == e.roll) {
      r = 18;
      n.active = true;
      if (this.continousClick) {
        n.active = false;
        i.active = true;
      }
      this.setOptBtnEnable(false);
      this.setGoldColor("roll_begin");
    } else if (this.btnState == e.gray) {
      o.active = true;
      this.rollBtn.interactable = false;
      this.setOptBtnEnable(false);
      this.setGoldColor("roll_begin");
    }
    this.screenBtn.node.active = this.btnState == e.roll;
    t.angle -= r;
    o.angle -= r;
    n.angle -= r;
    i.angle -= r;
  };
  _ctor.prototype.updateSoundEffect = function (e) {
    if (this.curGameState == s.ready) {
      this.curSoundDelay += e;
      if (this.curSoundDelay > this.soundDelay) {
        this.curSoundDelay = 0;
        gAudio.playSound("sound/2/effect" + this.soundIndex, J);
        this.soundIndex++;
        this.soundIndex > 11 && (this.soundIndex = 1);
      }
    }
  };
  _ctor.prototype.playBtnStartAnim = function () {
    var e = this.rollBtn.node.parent.getChildByName("start_anim");
    e.active = true;
    var t = e.getComponent(sp.Skeleton);
    t.setAnimation(0, "an-niu-dianji", false);
    t.setCompleteListener(function () {
      t.setCompleteListener(null);
      e.active = false;
    });
  };
  _ctor.prototype.itemStopAction = function (e) {
    var t = this;
    if (!this.rollOnStop[e]) {
      var o = this.rollSpeedIndex[e];
      this.rollOnStop[e] = true;
      if (this.preSpeed) {
        e == $SJDDJ_config.SJDDJ_config.w - 1 && gAudio.playSound("sound/spinStopQuick", J);
      } else if (o && e < $SJDDJ_config.SJDDJ_config.w - 1) {
        gAudio.playSound("sound/fastspinStop", J);
      } else {
        gAudio.playSound("sound/spinStop", J);
      }
      var n = false;
      if (e < $SJDDJ_config.SJDDJ_config.w - 1) {
        var i = e + 1;
        this.rollSpeedIndex[i] && (n = true);
      }
      if (n) {
        gAudio.playSound("sound/fastspinStart", J);
        i = e + 1;
        this.enableSpeedAnim(i, true);
        this.rollOnSpeed[i] = true;
        this.rollCircle[i] -= 4;
        this.rollStopIndex[i] = false;
        var r = this.rollTopIndex[i];
        this.offSpeed = .39;
        this.rollMoveSpeed[i] = 57 - r * ($SJDDJ_config.SJDDJ_config.gh / 57) * this.offSpeed;
        var c = this.rollNode.children[i];
        for (var a = 0; a < c.childrenCount; ++a) {
          c.getChildByName(a.toString()).getComponent($SJDDJ_item.SJDDJ_item).setBlur(false);
        }
      }
      var l = o ? .2 : .1;
      var s = this.rollNode.children[e];
      var u = function (i) {
        var r = s.getChildByName(i.toString());
        r.zIndex = d.lineCount - i - 1;
        var c = r.getComponent($SJDDJ_item.SJDDJ_item);
        if (c.cardType == $SJDDJ_config.SJDDJ_config.item_type.free) {
          r.zIndex = 50 - d.lineCount - i - 1;
        } else {
          c.cardType == $SJDDJ_config.SJDDJ_config.item_type.baida && (r.zIndex = 40 - d.lineCount - i - 1);
        }
        var a = i * $SJDDJ_config.SJDDJ_config.gh + $SJDDJ_config.SJDDJ_config.gh / 2;
        o || (r.y = a);
        var u = function () {
          var a = e == $SJDDJ_config.SJDDJ_config.w - 1;
          r.getComponent($SJDDJ_item.SJDDJ_item).setBlur(false);
          if (c.cardType == $SJDDJ_config.SJDDJ_config.item_type.free) {
            if (i > 0 && i < t.lineCount - 1) {
              gAudio.playSound("sound/symScatter", J);
              if (t.checkFree) {
                if (!a) {
                  r.active = false;
                  var l;
                  var s = t.resultNode.children[e].getChildByName(i.toString());
                  s.active = true;
                  (l = s.getComponent($SJDDJ_item.SJDDJ_item)).setType(c.cardType);
                  l.playDownAnim(1);
                  r.getComponent($SJDDJ_item.SJDDJ_item).playIdle();
                }
              } else {
                (l = r.getComponent($SJDDJ_item.SJDDJ_item)).playDownAnim(2);
              }
            }
          } else {
            c.cardType == $SJDDJ_config.SJDDJ_config.item_type.baida && i > 0 && i < t.lineCount - 1 && gAudio.playSound("sound/symWild", J);
          }
          if (i == t.lineCount - 1) {
            if (o) {
              !a && t.enableSpeedMask(e, true);
              t.enableSpeedAnim(e, false);
              t.rollOnSpeed[e] = false;
            } else if (n) {
              for (var u = e; u >= 0; --u) {
                t.enableSpeedMask(u, true);
              }
            }
            a && t.rollEnd();
          }
        };
        if (d.preSpeed) {
          u();
        } else {
          0 != e && e != $SJDDJ_config.SJDDJ_config.w - 1 || (r.opacity = i >= 3 && i <= 5 ? 255 : 0);
          1 != e && e != $SJDDJ_config.SJDDJ_config.w - 2 || (r.opacity = i >= 2 && i <= 5 ? 255 : 0);
          var p = cc.moveTo(.1, cc.v2(r.x, r.y + 2));
          var h = cc.callFunc(function () {
            r.getComponent($SJDDJ_item.SJDDJ_item).setBlur(false);
          });
          var f = cc.moveTo(l, cc.v2(r.x, a));
          var y = cc.callFunc(function () {
            u();
          });
          var v = [p, h, f, y];
          o && (v = [f, y]);
          r.stopAllActions();
          r.runAction(cc.sequence(v));
          r.getComponent($SJDDJ_item.SJDDJ_item).playDownAnim(3);
        }
      };
      var d = this;
      for (var p = 0; p < this.lineCount; ++p) {
        u(p);
      }
    }
  };
  _ctor.prototype.enableSpeedAnim = function (e, t) {
    var o = this.speedAnim.children[e].getComponent(sp.Skeleton);
    o.node.active = true;
    if (t) {
      o.setAnimation(0, "jiasu-start", false);
      o.setCompleteListener(function () {
        o.setCompleteListener(null);
        o.setAnimation(0, "jiasu-loop", true);
      });
      this.getFreeNode.active = true;
      var n = this.getFreeNode.getChildByName("getfree");
      this.playAnimClip(n, true);
      var i = 0;
      for (var r = 0; r < e; ++r) {
        var c = this.rollNode.children[r];
        var a = 0;
        0 != r && r != $SJDDJ_config.SJDDJ_config.w - 1 || (a = 3);
        1 != r && r != $SJDDJ_config.SJDDJ_config.w - 2 || (a = 2);
        2 != r && r != $SJDDJ_config.SJDDJ_config.w - 3 || (a = 1);
        for (var l = a; l < this.lineCount - 1; ++l) {
          var s = c.getChildByName(l.toString());
          var u = s.getComponent($SJDDJ_item.SJDDJ_item);
          s.opacity > 0 && u.cardType == $SJDDJ_config.SJDDJ_config.item_type.free && i++;
        }
      }
      var d = n.getChildByName("tip1");
      var p = n.getChildByName("tip2");
      d.active = i < 3;
      p.active = i >= 3;
      if (!this.onScaleAnim) {
        this.onScaleAnim = true;
        var h = cc.scaleTo(2.5, .87).easing(cc.easeSineIn());
        this.node.runAction(h);
      }
    } else {
      o.setAnimation(0, "jiasu-die", false);
      o.setCompleteListener(function () {
        o.node.active = false;
      });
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
    if (this.curGameState == s.roll) {
      var t = {};
      var o = this.getOnSpeedIndex();
      for (var n = 0; n < this.rollIndex; ++n) {
        var i = this.rollNode.children[n];
        var r = this.rollMoveSpeed[n];
        if (!this.rollOnStop[n]) {
          for (var c = 0; c < i.childrenCount; ++c) {
            (l = i.getChildByName(c.toString())).y -= r;
            var a = $SJDDJ_config.SJDDJ_config.gh / 2 - 20;
            if (l.y < a) {
              if (this.rollStopIndex[n] && 0 == c) {
                if (n <= o) {
                  this.itemStopAction(n);
                  break;
                }
                t[n] = l;
              } else {
                t[n] = l;
              }
            }
          }
        }
      }
      for (n = 0; n < this.rollIndex; ++n) {
        if (t[n]) {
          i = this.rollNode.children[n];
          var l;
          var u = this.rollTopIndex[n];
          var d = i.getChildByName(u.toString());
          (l = t[n]).y = d.y + $SJDDJ_config.SJDDJ_config.gh;
          l.zIndex = d.zIndex - 1;
          var p = l.getComponent($SJDDJ_item.SJDDJ_item);
          if (++u > i.childrenCount - 1) {
            u = 0;
            if (!this.rollStopIndex[n]) {
              this.rollCircle[n]++;
              this.rollCircle[n] >= this.rollTotalCircle[n] && (this.rollStopIndex[n] = true);
            }
          }
          this.rollTopIndex[n] = u;
          if (this.rollStopIndex[n] && u >= 0 && u < $SJDDJ_config.SJDDJ_config.h + this.testServer.showOther) {
            var h = this.testServer.resultMap[this.resultStep][n][u];
            if (n > o) {
              p.randomType();
            } else {
              p.setType(h);
              p.setBlur(false);
            }
          } else {
            p.randomType();
          }
        }
      }
      for (n = 0; n < this.rollOnSpeed.length; ++n) {
        if (this.rollOnSpeed[n]) {
          this.rollMoveSpeed[n] -= this.offSpeed;
          this.rollMoveSpeed[n] < 6 && (this.rollMoveSpeed[n] = 6);
        }
      }
    }
    this.updateBtnState();
    this.updateSoundEffect(e);
    this.checkQuickStop();
    this.updateMouseOnRoll();
    this.checkRemoveShake(e);
  };
  _ctor.prototype.checkRemoveShake = function () {};
  _ctor.prototype.itemShake = function (e) {
    for (var t = 0; t < $SJDDJ_config.SJDDJ_config.w; ++t) {
      var o = this.rollNode.children[t];
      var n = this.resultNode.children[t];
      for (var i = 0; i < this.lineCount; ++i) {
        var r = o.getChildByName(i.toString());
        var c = n.getChildByName(i.toString());
        if (r.active) {
          var a = r.getComponent($SJDDJ_item.SJDDJ_item);
          if (e) {
            a.shakeStart();
          } else {
            a.shakeStop();
          }
        }
        if (c.active) {
          a = c.getComponent($SJDDJ_item.SJDDJ_item);
          if (e) {
            a.shakeStart();
          } else {
            a.shakeStop();
          }
        }
      }
    }
  };
  _ctor.prototype.checkQuickStop = function () {
    this.needQuickStop && this.allOnRoll && this.curGameState == s.roll && this.quickStop();
  };
  _ctor.prototype.showFreeView = function (e) {
    var t = this;
    gAudio.stopSound("sound/scatterWinHighlight");
    gAudio.playMusic("sound/bgm_fs", J);
    gAudio.playSound("sound/fsTrans", J);
    this.freeView.active = true;
    this.freeView.opacity = 0;
    var o = cc.fadeTo(.5, 255);
    var n = this.freeView.getChildByName("sure");
    n.active = false;
    var i = this.freeView.getChildByName("btn_anim");
    i.active = false;
    i.scale = .7;
    var r = cc.callFunc(function () {
      i.active = true;
      n.active = true;
      (s = i.getComponent(sp.Skeleton)).setAnimation(0, "anniu-idle", true);
      t.freeBottomCount.active = true;
      t.freeBottomCount.getChildByName("count").getComponent(cc.Label).string = e.toString();
      t.freeBottomCount.getChildByName("count").active = true;
      t.freeBottomCount.getChildByName("remaining_fs").active = true;
      t.freeBottomCount.getChildByName("last_fs").active = false;
      t.rollBtn.node.active = false;
      t.autoBtn.node.active = false;
      t.optBtns.active = false;
      t.goldInfo.getChildByName("bet").y = -30;
      t.goldInfo.getChildByName("reward").y = -30;
      t.goldInfo.getChildByName("gold").y = -30;
      t.freeBg.active = true;
      t.freeBg.getChildByName("ani").getComponent(sp.Skeleton).setAnimation(0, "mianfei-txt-glow", true);
      cc.find("mid/free_reel_bg", t.node).active = true;
      cc.find("mid/ui_reel_bg", t.node).active = false;
      t.node.getChildByName("ways_left").active = false;
      t.node.getChildByName("bottom_bg").active = false;
      var o = cc.find("mid/roll_root", t.node).getComponent(cc.Mask);
      o.spriteFrame = t.freeMapMask;
      o.node.y = -285;
      cc.find("mid/yanwu", t.node).active = false;
      t.freeTipNode.active = true;
      t.playFreeMidTips();
      t.nMulIndex = 0;
      t.setTopMul(t.nMulIndex, false);
    });
    var c = cc.delayTime(8);
    var a = cc.callFunc(function () {
      t.freeSureBtnCall();
    });
    var l = cc.sequence(o, r, c, a);
    this.freeView.stopAllActions();
    this.freeView.runAction(l);
    cc.find("gold/num", this.freeView).getComponent(cc.Label).string = cc.find("gold/num", this.goldInfo).getComponent(cc.Label).string;
    cc.find("bet/num", this.freeView).getComponent(cc.Label).string = cc.find("bet/num", this.goldInfo).getComponent(cc.Label).string;
    cc.find("reward/num", this.freeView).getComponent(cc.Label).string = cc.find("reward/num", this.goldInfo).getComponent(cc.Label).string;
    var s = this.freeView.getChildByName("bg_anim").getComponent(sp.Skeleton);
    s.setAnimation(0, "mfks_bg", false);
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
      gAudio.playSound("sound/uiStart", J);
      this.onFreeFade = true;
      var t = this.freeView.getChildByName("btn_anim");
      var o = t.getComponent(sp.Skeleton);
      o.setAnimation(0, "anniu-dianji", false);
      o.setCompleteListener(function () {
        var n = cc.scaleTo(.2, 0);
        t.runAction(n);
        var i = cc.fadeTo(.5, 0);
        var r = cc.callFunc(function () {
          e.freeView.active = false;
          e.onFreeFade = false;
          e.firstFree = false;
          e.showFreeTopMulAnim(function () {
            e.freeCount--;
            e.setFreeTime(e.freeCount);
            e.curGameState = s.ready;
            e.rollBegin();
          });
        });
        e.freeView.stopAllActions();
        e.freeView.runAction(cc.sequence(i, r));
        o.setCompleteListener(null);
      });
    }
  };
  _ctor.prototype.resultSureBtnCall = function (e) {
    var t = this;
    if (!this.onResultFade) {
      gAudio.stopSound("sound/bgm_totalwin_end");
      this.onResultFade = true;
      var o = this.freeResult.getChildByName("btn_anim");
      if (e <= 0) {
        o.active = false;
        var n = cc.fadeTo(0, 0);
        var i = cc.callFunc(function () {
          t.freeResult.active = false;
          t.onResultFade = false;
          t.firstFree = false;
          t.isFree = false;
          t.freeCount = 0;
          if (t.autoCount > 0) {
            t.enableAutoBtnAnim(true);
            t.isAutoRoll = true;
            t.autoCount--;
            t.autoBtn.node.children[1].getComponent(cc.Label).string = t.autoCount.toString();
            t.rollBegin();
          }
        });
        this.freeResult.stopAllActions();
        this.freeResult.runAction(cc.sequence(n, i));
      } else {
        gAudio.playSound("sound/uiCollect", J);
        var r = o.getComponent(sp.Skeleton);
        r.setAnimation(0, "anniu-dianji", false);
        var c = cc.delayTime(1);
        var a = cc.scaleTo(.2, 0);
        o.runAction(cc.sequence(c, a));
        var l = cc.delayTime(1);
        n = cc.fadeTo(.5, 0);
        i = cc.callFunc(function () {
          t.freeResult.active = false;
          t.onResultFade = false;
          t.firstFree = false;
          t.isFree = false;
          t.freeCount = 0;
          if (t.autoCount > 0) {
            t.enableAutoBtnAnim(true);
            t.isAutoRoll = true;
            t.autoCount--;
            t.autoBtn.node.children[1].getComponent(cc.Label).string = t.autoCount.toString();
            t.rollBegin();
          }
        });
        this.freeResult.stopAllActions();
        this.freeResult.runAction(cc.sequence(l, n, i));
        r.setCompleteListener(null);
      }
    }
  };
  _ctor.prototype.setResult = function (e) {
    undefined === e && (e = true);
    var t = this.testServer;
    var o = t.resultMap[this.resultStep];
    for (var n = 0; n < $SJDDJ_config.SJDDJ_config.w; ++n) {
      var i = this.rollNode.children[n];
      var r = this.resultNode.children[n];
      for (var c = 0; c < $SJDDJ_config.SJDDJ_config.h + t.showOther; ++c) {
        var a = i.getChildByName(c.toString());
        a.zIndex = this.lineCount - c - 1;
        var l = o[n][c];
        var s = a.getComponent($SJDDJ_item.SJDDJ_item);
        s.setType(l);
        if (s.cardType == $SJDDJ_config.SJDDJ_config.item_type.free) {
          a.zIndex = 50 - this.lineCount - c - 1;
        } else {
          s.cardType == $SJDDJ_config.SJDDJ_config.item_type.baida && (a.zIndex = 40 - this.lineCount - c - 1);
        }
        if (e && c > 0 && c < $SJDDJ_config.SJDDJ_config.h + t.showOther - 1) {
          if (s.cardType == $SJDDJ_config.SJDDJ_config.item_type.free) {
            s.playDownAnim(3);
          } else {
            s.cardType == $SJDDJ_config.SJDDJ_config.item_type.baida && s.playWildAni(4);
          }
        }
        var u = r.getChildByName(c.toString());
        u.y = c * $SJDDJ_config.SJDDJ_config.gh + $SJDDJ_config.SJDDJ_config.gh / 2;
        u.getComponent($SJDDJ_item.SJDDJ_item).setType(l);
      }
    }
  };
  _ctor.prototype.enableResultNode = function (e) {
    for (var t = 0; t < $SJDDJ_config.SJDDJ_config.w; ++t) {
      var o = this.resultNode.children[t];
      for (var n = 0; n < this.lineCount; ++n) {
        var i = o.getChildByName(n.toString());
        i.stopAllActions();
        i.active = e;
      }
    }
  };
  _ctor.prototype.enableRollNode = function (e) {
    for (var t = 0; t < $SJDDJ_config.SJDDJ_config.w; ++t) {
      var o = this.rollNode.children[t];
      for (var n = 0; n < this.lineCount; ++n) {
        var i = o.getChildByName(n.toString());
        i.active = e;
        i.opacity = 255;
        i.stopAllActions();
        0 != t && t != $SJDDJ_config.SJDDJ_config.w - 1 || (i.active = n >= 3 && n <= 5);
        1 != t && t != $SJDDJ_config.SJDDJ_config.w - 2 || (i.active = n >= 2 && n <= 5);
        var r = i.getComponent($SJDDJ_item.SJDDJ_item);
        e && r.cardType == $SJDDJ_config.SJDDJ_config.item_type.free && r.setType($SJDDJ_config.SJDDJ_config.item_type.free);
      }
    }
  };
  _ctor.prototype.rollEnd = function () {
    var e = this;
    this.curSoundDelay = 4;
    this.soundIndex = 1;
    gAudio.stopSound("sound/1/speed");
    gAudio.stopSound("sound/1/roll_xipai");
    console.log("所有转动完成");
    this.enableResultNode(false);
    this.enableRollNode(true);
    this.enableSpeedMask(-1, false);
    for (var t = 0; t < this.speedAnim.childrenCount; ++t) {
      this.speedAnim.children[t].active = false;
    }
    this.curGameState = s.remove;
    this.allOnRoll = false;
    this.needQuickStop = false;
    this.getFreeNode.active = false;
    this.node.stopAllActions();
    this.btnState = u.gray;
    var o = [];
    var n = cc.scaleTo(.5, 1).easing(cc.easeSineIn());
    var i = cc.delayTime(this.testServer.removeMap.length > 0 ? .2 : 0);
    var r = cc.callFunc(function () {
      e.checkRemove(e.resultStep, function () {
        cc.log("所有消除完成！");
        e.showResult();
      });
    });
    o = [i, r];
    if (this.onScaleAnim) {
      this.onScaleAnim = false;
      gAudio.playSound("sound/fastspinExit", J);
      o = [n, i, r];
    }
    this.node.runAction(cc.sequence(o));
  };
  _ctor.prototype.showResult = function (e) {
    var t = this;
    undefined === e && (e = false);
    this.curGameState = s.result;
    var o = function () {
      t.curLevel = 1;
      t.testServer.clear();
      if (t.firstFree) {
        console.log("------：：第一次中免费");
        t.showFirstFreeHuAnim(function () {
          t.freeTotalGet = 0;
          t.setGoldNum(l.get, t.freeTotalGet, false);
          t.showFreeView(t.freeCount);
        });
      } else if (t.isFree) {
        if (t.freeCount > 0) {
          console.log("------：：免费继续");
          t.resetTopMulAll();
          t.curGameState = s.ready;
          t.freeCount--;
          t.setFreeTime(t.freeCount);
          t.rollBegin();
        } else {
          console.log("------：：免费结算");
          t.scheduleOnce(function () {
            t.showFreeResult(t.freeTotalGet);
          }, .5);
        }
      } else {
        t.curGameState = s.ready;
        if (t.autoCount > 0) {
          console.log("------：：自动");
          t.resetTopMulAll();
          t.autoCount--;
          t.autoBtn.node.children[1].getComponent(cc.Label).string = t.autoCount.toString();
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
    this.setGoldNum(l.bag, this.testServer.curResult.user_gold);
    var n = this.testServer.curResult;
    var i = 0;
    this.isFree && n.free > this.freeCount && (i = n.free - this.freeCount);
    if (n.free > 0 && !this.isFree) {
      this.isFree = true;
      this.firstFree || (this.firstFree = true);
    }
    var r = this.freeCount;
    this.freeCount = n.freeNum;
    console.log("免费信息:", r, i, n.freeNum);
    var c = this.testServer.getTotalWin(this.resultStep);
    if (c > 0) {
      this.playWinAnimPop(c, function () {
        t.showWinCount("total", c, null, !e);
        if (i > 0) {
          t.showFreeAgain(r, i, function () {
            o();
          });
        } else {
          var n = .3;
          t.winGoldAnim.getChildByName("bg").active && (n = 1.1);
          t.scheduleOnce(o, n);
        }
      }, e);
    } else if (i > 0) {
      this.showFreeAgain(r, i, function () {
        o();
      });
    } else {
      var a = 0;
      this.isSpeed && !this.isFree && (a = .4);
      this.scheduleOnce(o, a);
    }
  };
  _ctor.prototype.showFirstFreeHuAnim = function (e) {
    for (var t = 0; t < $SJDDJ_config.SJDDJ_config.w; ++t) {
      var o = this.rollNode.children[t];
      for (var n = 0; n < this.lineCount; ++n) {
        var i = o.getChildByName(n.toString()).getComponent($SJDDJ_item.SJDDJ_item);
        i.cardType == $SJDDJ_config.SJDDJ_config.item_type.free && i.playDownAnim(3);
      }
    }
    gAudio.playSound("sound/scatterWinHighlight", J);
    this.scheduleOnce(function () {
      e();
    }, 1.5);
  };
  _ctor.prototype.playWinAnimPop = function (e, t, o) {
    undefined === o && (o = false);
    if (o) {
      t();
    } else {
      this.bigWinView.getComponent($SJDDJ_BigWin.SJDDJ_BigWin).endListener = t;
      var n = this.testServer.goldRate;
      this.bigWinView.getComponent($SJDDJ_BigWin.SJDDJ_BigWin).play(e / n, this.curBet / n);
    }
  };
  _ctor.prototype.enableSpeedMask = function (e, t) {
    var o = this;
    var n = function (e) {
      var n = o.speedMask.children[e];
      n.stopAllActions();
      if (t) {
        n.active = true;
        n.opacity = 0;
        var i = cc.fadeTo(.25, 160);
        n.runAction(i);
      } else if (n.active) {
        n.opacity = 160;
        i = cc.fadeTo(.35, 0);
        var r = cc.callFunc(function () {
          n.active = false;
        });
        n.runAction(cc.sequence(i, r));
      }
    };
    if (-1 != e) {
      n(e);
    } else {
      for (var i = 0; i < this.speedMask.childrenCount; ++i) {
        n(i);
      }
    }
  };
  _ctor.prototype.enableRewardMask = function (e) {
    var t = this.isFree ? this.freeMask : this.rewardMask;
    t.stopAllActions();
    t.active = true;
    if (e) {
      t.opacity = 0;
      var o = cc.fadeTo(this.isSpeed && !this.isFree ? .12 : .25, 160);
      t.runAction(o);
    } else {
      t.opacity = 160;
      o = cc.fadeTo(this.isSpeed && !this.isFree ? .12 : .25, 0);
      t.runAction(o);
    }
  };
  _ctor.prototype.dealReadyFree = function () {
    var e = this.testServer.resultMap[this.resultStep];
    this.checkFree2 = false;
    var t = 0;
    for (var o = 0; o < e.length; ++o) {
      var n = e[o];
      var i = 0;
      0 != o && o != $SJDDJ_config.SJDDJ_config.w - 1 || (i = 3);
      1 != o && o != $SJDDJ_config.SJDDJ_config.w - 2 || (i = 2);
      2 != o && o != $SJDDJ_config.SJDDJ_config.w - 3 || (i = 1);
      for (var r = i; r < n.length - 1; ++r) {
        n[r] == $SJDDJ_config.SJDDJ_config.item_type.free && t++;
      }
    }
    this.checkFree2 = !this.isFree && 2 == t;
  };
  _ctor.prototype.checkRemove = function (e, t) {
    var o = this;
    console.error("开始消除:::::::::", e);
    var n = this.testServer.removeMap[e];
    if (!n) {
      return t();
    }
    this.dealReadyFree();
    var i = this.isSpeed && !this.isFree;
    this.enableRewardMask(true);
    $SJDDJ_config.SJDDJ_config.h;
    this.testServer.showOther;
    var r = [];
    var c = [];
    var a = [];
    var s = [];
    for (var u = 0; u < $SJDDJ_config.SJDDJ_config.w; ++u) {
      var d = 0;
      c.push({
        line: u,
        height: 0
      });
      for (var p = 0; p < this.lineCount; ++p) {
        var h = n[u][p];
        if (Boolean(h >= 0)) {
          s.push(h);
          var f = this.rollNode.children[u].getChildByName(p.toString());
          var y = f.getComponent($SJDDJ_item.SJDDJ_item);
          var v = this.resultNode.children[u].getChildByName(p.toString());
          var S = v.getComponent($SJDDJ_item.SJDDJ_item);
          f.active = false;
          v.active = true;
          S.setType(y.cardType);
          S.setGold(y.isGold);
          var _ = {
            result: S,
            roll: y,
            x: u,
            y: p,
            sort: d,
            gold: y.isGold
          };
          r.push(_);
          if (!y.isGold) {
            d++;
            p > c[u].height && (c[u].height = p);
          }
        }
      }
      a.push(d);
    }
    var C;
    var D;
    var B;
    var b = Array.from(new Set(s));
    s = b;
    c.sort(function (e, t) {
      return t.line - e.line;
    });
    C = function () {
      var e = cc.delayTime(0);
      var t = cc.callFunc(function () {
        for (var e = 0; e < r.length; ++e) {
          r[e].result.node.active = false;
          var t = r[e].roll;
          t.opacity = 255;
          t.node.active = true;
          if (t.isGold) {
            t.reset();
            t.setType($SJDDJ_config.SJDDJ_config.item_type.baida);
            t.playWildAni(1);
            t.node.zIndex = 40 - o.lineCount - e - 1;
            gAudio.playSound("sound/symWild", J);
          } else {
            var n = r[e].sort;
            var i = (o.lineCount + n) * $SJDDJ_config.SJDDJ_config.gh + $SJDDJ_config.SJDDJ_config.gh / 2;
            t.node.y = i;
            t.node.zIndex = -n - 1;
            var c = o.testServer.resultMap[o.resultStep + 1];
            var l = r[e].x;
            var s = c[l][o.lineCount - a[l] + n];
            t.reset();
            t.setType(s);
            if (n == a[l] - 1) {
              t.node.opacity = 0;
              t.node.no_active = true;
            }
            t.node.offset = 50;
          }
          if (e == r.length - 1) {
            for (var u = 0; u < a.length; ++u) {
              var d = a[u];
              var p = o.rollNode.children[u].getChildByName((o.lineCount - 1).toString());
              var h = (c = o.testServer.resultMap[o.resultStep + 1])[u];
              s = h[h.length - (d + 1)];
              p.getComponent($SJDDJ_item.SJDDJ_item).reset();
              p.getComponent($SJDDJ_item.SJDDJ_item).setType(s);
              p.opacity = 0;
              p.active = true;
              p.offset = 50;
            }
            D();
          }
        }
      });
      o.node.stopAllActions();
      o.node.runAction(cc.sequence(e, t));
    };
    D = function () {
      o.addTopMul();
      var e = o.nMulIndex;
      gAudio.playSound("sound/1/bei" + (e + 1) + "gold", J);
      o.playTopMulAnim(e);
      o.node.stopAllActions();
      B();
    };
    var A = 0;
    B = function () {
      var e = [];
      var r = [];
      var a = 0;
      for (var l = 0; l < $SJDDJ_config.SJDDJ_config.w; ++l) {
        var s = [];
        var u = [];
        var d = 0;
        for (var p = 0; p < o.lineCount; ++p) {
          var h = n[l][p];
          var f = Boolean(h >= 0);
          s.push(d);
          if (f) {
            o.rollNode.children[l].getChildByName(p.toString()).getComponent($SJDDJ_item.SJDDJ_item);
            if (!o.resultNode.children[l].getChildByName(p.toString()).getComponent($SJDDJ_item.SJDDJ_item).isGold) {
              u.push({
                x: l,
                y: p
              });
              d++;
            }
          }
        }
        d > a && (a = d);
        e.push(s);
        r.push(d);
        for (var y = 0; y < u.length; ++y) {
          var v = u[y];
          if (o.checkFree2) {
            e[v.x][v.y] = 0;
          } else {
            e[v.x][v.y] = d;
          }
        }
      }
      for (l = 0; l < r.length; l++) {
        r[l] > 0 && A++;
      }
      var S = 0;
      var _ = i ? .03 : .07;
      var C = i ? .07 : .1;
      var D = i ? .07 : .1;
      var B = i ? .07 : .1;
      var b = i ? .07 : .1;
      var N = function (t) {
        var i = c[t];
        var a = e[i.line];
        var l = o.rollNode.children[i.line];
        if (r[i.line] > 0) {
          var s = cc.delayTime(S * _);
          var u = cc.callFunc(function () {
            var e = o.checkFree2 ? a.length - 1 : a.length;
            for (var t = 0; t < e; ++t) {
              var r = l.getChildByName(t.toString());
              var c = a[t];
              if (c > 0) {
                var s = c * C;
                var u = r.offset || 0;
                r.y += u;
                r.offset = 0;
                r.opacity = r.no_active ? 0 : 255;
                r.active = true;
                r.no_active = false;
                var d = c * $SJDDJ_config.SJDDJ_config.gh;
                var p = [cc.moveBy(s, 0, -d - u).easing(cc.easeIn(1.2)), cc.moveBy(D, 0, 20), cc.moveBy(B, 0, -20), cc.callFunc(function () {})];
                var h = n[i.line][t];
                var f = Boolean(h >= 0);
                var y = r.getComponent($SJDDJ_item.SJDDJ_item);
                var v = o.resultNode.children[i.line].getChildByName(t.toString()).getComponent($SJDDJ_item.SJDDJ_item).isGold;
                if (f && !v) {
                  var S = cc.delayTime(b);
                  p.unshift(S);
                }
                if ((h || t > $SJDDJ_config.SJDDJ_config.h) && y.cardType == $SJDDJ_config.SJDDJ_config.item_type.free) {
                  gAudio.playSound("sound/symScatter", J);
                  y.playDownAnim(3);
                }
                r.runAction(cc.sequence(p));
              }
            }
          });
          var d = cc.sequence(s, u);
          l.stopAllActions();
          l.runAction(d);
          S++;
        }
      };
      for (l = 0; l < c.length; ++l) {
        N(l);
      }
      var T = function () {
        o.resultStep++;
        o.resetRoll();
        o.setResult(false);
        var e = o.testServer;
        e.resultMap[o.resultStep];
        for (var n = 0; n < $SJDDJ_config.SJDDJ_config.w; ++n) {
          var i = o.rollNode.children[n];
          o.resultNode.children[n];
          for (var r = 0; r < $SJDDJ_config.SJDDJ_config.h + e.showOther; ++r) {
            i.getChildByName(r.toString()).getComponent($SJDDJ_item.SJDDJ_item).playIdle();
          }
        }
        o.checkRemove(o.resultStep, t);
      };
      var F = S * _ + a * B + D + B + b;
      var M = cc.delayTime(F);
      var k = cc.callFunc(function () {
        if (o.checkFree2) {
          w();
        } else {
          T();
        }
      });
      o.node.stopAllActions();
      o.node.runAction(cc.sequence(M, k));
    };
    (function (e) {
      var t = i ? .01 : .05;
      var n = function (n) {
        var i = r[n].result;
        var c = cc.delayTime(n * t);
        var a = cc.callFunc(function () {
          i.playRewardAnim(function () {
            if (n == r.length - 1) {
              o.enableRewardMask(false);
              gAudio.playSound("sound/symShrink", J);
              var e = o.testServer.curWin[o.resultStep];
              o.myGold += e;
              o.setGoldNum(l.bag, o.myGold, true);
              gAudio.playSound("sound/1/gold", J);
              if (s.length <= 2) {
                gAudio.playSound($SJDDJ_config.SJDDJ_config.item_sound[s[0]], J);
                o.scheduleOnce(function () {
                  gAudio.playSound($SJDDJ_config.SJDDJ_config.item_sound[s[1]], J);
                }, .2);
              } else {
                var t = 1 == gHelper.random(1, 2);
                gAudio.playSound(t ? "sound/2/quanzhong_nan" : "sound/2/quanzhong", J);
              }
            }
          }, function () {
            n == r.length - 1 && e();
          });
          if (n == r.length - 1) {
            o.showWinCount("cur", o.testServer.curWin[o.resultStep]);
            if (o.isFree) {
              o.freeTotalGet += o.testServer.curWin[o.resultStep];
              o.setGoldNum(l.get, o.freeTotalGet, true);
            } else {
              o.setGoldNum(l.get, o.testServer.getTotalWin(o.resultStep), true);
            }
          }
        });
        var u = cc.sequence(c, a);
        i.node.stopAllActions();
        i.node.runAction(u);
      };
      for (var c = 0; c < r.length; ++c) {
        n(c);
      }
    })(C);
    var w = function () {
      var e = $SJDDJ_config.SJDDJ_config;
      o.checkFree2 = false;
      o.winGoldAnim.active = false;
      o.rewardMask.active = true;
      o.rewardMask.opacity = 0;
      var t = cc.fadeTo(.1, 160);
      o.rewardMask.runAction(t);
      o.getFreeNode.active = true;
      var n = o.getFreeNode.getChildByName("getfree");
      o.playAnimClip(n, true);
      var i = n.getChildByName("tip1");
      var r = n.getChildByName("tip2");
      i.active = true;
      r.active = false;
      gAudio.playSound("sound/heartBeatNoise", J);
      o.oneMore.node.active = true;
      o.oneMore.node.opacity = 0;
      var c = cc.fadeTo(.15, 255);
      var a = cc.callFunc(function () {
        o.oneMore.setAnimation(0, "loop", true);
      });
      o.oneMore.node.runAction(cc.sequence(c, a));
      var l = [];
      for (var s = 0; s < e.w; ++s) {
        var u = o.rollNode.children[s];
        var d = 0;
        0 != s && s != e.w - 1 || (d = 3);
        1 != s && s != e.w - 2 || (d = 2);
        2 != s && s != e.w - 3 || (d = 1);
        for (var p = d; p < o.lineCount - 1; ++p) {
          var h = u.getChildByName(p.toString());
          if (h.getComponent($SJDDJ_item.SJDDJ_item).cardType == e.item_type.free && h.y >= d * e.gh + e.gh / 2 - 10 && h.y <= 5 * e.gh + e.gh / 2 + 10) {
            var f = {
              roll: h,
              result: o.resultNode.children[s].getChildByName(p.toString())
            };
            l.push(f);
          }
        }
      }
      var y = function (e) {
        var t = l[e].roll;
        var o = l[e].result;
        var n = o.getComponent($SJDDJ_item.SJDDJ_item);
        o.active = true;
        o.x = t.x;
        o.y = t.y;
        n.setType($SJDDJ_config.SJDDJ_config.item_type.free);
        n.playDownAnim(3);
        for (var i = 0; i < 3; i++) {
          var r = cc.delayTime(1 * i);
          var c = cc.callFunc(function () {
            var t = cc.scaleTo(.25, 1.2);
            var n = cc.scaleTo(.25, 1).easing(cc.easeBackOut());
            o.runAction(cc.sequence(t, n));
            e == l.length - 1 && gAudio.playSound("sound/heartBeat", J);
          });
          o.runAction(cc.sequence(r, c));
        }
      };
      for (s = 0; s < l.length; s++) {
        y(s);
      }
      var v = cc.delayTime(2.5);
      var S = cc.fadeTo(.1, 0);
      var _ = cc.callFunc(function () {
        o.enableResultNode(false);
        o.rewardMask.active = false;
        for (var e = 0; e < l.length; e++) {
          var t = l[e].roll;
          for (var n = 0; n < A; n++) {
            var i = cc.delayTime(.45 * n);
            var r = cc.callFunc(function () {
              gAudio.playSound("sound/heartBeatSlowdrop", J);
            });
            t.runAction(cc.sequence(i, r));
          }
        }
        N();
      });
      o.rewardMask.runAction(cc.sequence(v, S, _));
    };
    var N = function () {
      var e = [];
      var r = [];
      var a = 0;
      for (var l = 0; l < $SJDDJ_config.SJDDJ_config.w; ++l) {
        var s = [];
        var u = [];
        var d = 0;
        for (var p = 0; p < o.lineCount; ++p) {
          var h = n[l][p];
          var f = Boolean(h >= 0);
          s.push(0);
          if (f) {
            o.rollNode.children[l].getChildByName(p.toString()).getComponent($SJDDJ_item.SJDDJ_item);
            if (!o.resultNode.children[l].getChildByName(p.toString()).getComponent($SJDDJ_item.SJDDJ_item).isGold) {
              u.push({
                x: l,
                y: p
              });
              d++;
            }
          }
        }
        d > a && (a = d);
        e.push(s);
        r.push(d);
        for (var y = 0; y < u.length; ++y) {
          var v = u[y];
          e[v.x][v.y] = d;
          e[v.x][o.lineCount - 1] = d;
        }
      }
      var S = 0;
      var _ = i ? .07 : .1;
      var C = i ? .07 : .1;
      var D = i ? .07 : .1;
      var B = i ? .07 : .1;
      var b = function (t) {
        var i = c[t];
        var a = e[i.line];
        var l = o.rollNode.children[i.line];
        if (r[i.line] > 0) {
          var s = cc.delayTime(.45 * S);
          var u = cc.callFunc(function () {
            for (var e = 0; e < a.length; ++e) {
              var t = l.getChildByName(e.toString());
              var r = a[e];
              if (r > 0) {
                var c = r * _;
                var s = t.offset || 0;
                t.y += s;
                t.offset = 0;
                t.opacity = t.no_active ? 0 : 255;
                t.active = true;
                t.no_active = false;
                var u = r * $SJDDJ_config.SJDDJ_config.gh;
                var d = [cc.moveBy(c, 0, -u - s).easing(cc.easeIn(1.2)), cc.moveBy(C, 0, 20), cc.moveBy(D, 0, -20), cc.callFunc(function () {})];
                var p = n[i.line][e];
                var h = Boolean(p);
                var f = t.getComponent($SJDDJ_item.SJDDJ_item);
                var y = o.resultNode.children[i.line].getChildByName(e.toString()).getComponent($SJDDJ_item.SJDDJ_item).isGold;
                if (h && !y) {
                  var v = cc.delayTime(B);
                  d.unshift(v);
                }
                if ((p || e > $SJDDJ_config.SJDDJ_config.h) && f.cardType == $SJDDJ_config.SJDDJ_config.item_type.free) {
                  gAudio.playSound("sound/symScatter", J);
                  f.playDownAnim(3);
                }
                t.runAction(cc.sequence(d));
              }
            }
          });
          var d = cc.sequence(s, u);
          l.stopAllActions();
          l.runAction(d);
          S++;
        }
      };
      for (l = c.length - 1; l >= 0; --l) {
        b(l);
      }
      var A = function () {
        o.resultStep++;
        o.resetRoll();
        o.setResult(false);
        var e = o.testServer;
        e.resultMap[o.resultStep];
        for (var n = 0; n < $SJDDJ_config.SJDDJ_config.w; ++n) {
          var i = o.rollNode.children[n];
          o.resultNode.children[n];
          for (var r = 0; r < $SJDDJ_config.SJDDJ_config.h + e.showOther; ++r) {
            i.getChildByName(r.toString()).getComponent($SJDDJ_item.SJDDJ_item).playIdle();
          }
        }
        o.checkRemove(o.resultStep, t);
      };
      var w = .45 * S + a * D + C + D + B;
      var N = cc.delayTime(w);
      var T = cc.callFunc(function () {
        var e = cc.fadeTo(.15, 0);
        var t = cc.callFunc(function () {
          o.oneMore.node.active = false;
        });
        o.oneMore.node.runAction(cc.sequence(e, t));
        o.getFreeNode.active = false;
        A();
      });
      o.node.stopAllActions();
      o.node.runAction(cc.sequence(N, T));
    };
  };
  _ctor.prototype.showFreeResult = function (e) {
    var t = this;
    gAudio.playMusic("sound/bgm_mg", J);
    this.freeResult.active = true;
    this.freeResult.opacity = 0;
    if (e > 0) {
      var o = cc.fadeTo(.3, 255);
      var n = this.freeResult.getChildByName("sure");
      n.active = false;
      var i = this.freeResult.getChildByName("btn_anim");
      i.active = false;
      i.opacity = 255;
      var r = cc.callFunc(function () {
        gAudio.playSound("sound/bgm_totalwin_main", J);
        t.freeBottomCount.active = false;
        t.freeBottomCount.getChildByName("count").active = false;
        t.freeBottomCount.getChildByName("remaining_fs").active = false;
        t.freeBottomCount.getChildByName("last_fs").active = false;
        t.rollBtn.node.active = !t.isAutoRoll;
        t.autoBtn.node.active = t.isAutoRoll;
        t.curGameState = s.ready;
        t.rollBtn.interactable = true;
        t.btnState = u.idle;
        t.setOptBtnEnable(true);
        t.optBtns.active = true;
        t.goldInfo.getChildByName("bet").y = 200;
        t.goldInfo.getChildByName("reward").y = 200;
        t.goldInfo.getChildByName("gold").y = 200;
        t.freeTipNode.active = false;
        t.freeBg.active = false;
        cc.find("mid/free_reel_bg", t.node).active = false;
        cc.find("mid/ui_reel_bg", t.node).active = true;
        t.node.getChildByName("ways_left").active = true;
        t.node.getChildByName("bottom_bg").active = true;
        var o = cc.find("mid/roll_root", t.node).getComponent(cc.Mask);
        o.spriteFrame = t.normalMapMask;
        o.node.y = -203;
        var r = cc.find("mid/yanwu", t.node);
        r.active = true;
        r.getComponent(sp.Skeleton).setAnimation(0, "diban_yanwu", true);
        t.node.getChildByName("top").y = 425;
        t.isFree = false;
        t.nMulIndex = 0;
        t.setTopMul(t.nMulIndex, false);
        t.freeResult.getChildByName("count").getComponent(cc.Label).string = "0.00";
        var c = t.freeResult.getChildByName("count").getComponent($GoldRoll.GoldRoll);
        c.play(0, e / t.testServer.goldRate, 2);
        c.endCall = function () {
          gAudio.stopSound("sound/bgm_totalwin_main");
          t.freeResult.getChildByName("bg_anim1").getComponent(sp.Skeleton).setAnimation(0, "yt-chongji", false);
          n.active = true;
          i.active = true;
          i.opacity = 255;
          i.scale = .7;
          (a = i.getComponent(sp.Skeleton)).setAnimation(0, "anniu-idle", true);
          var o = 0;
          a.setCompleteListener(function () {
            if (++o >= 300) {
              a.setCompleteListener(null);
              t.resultSureBtnCall(e);
            }
          });
          gAudio.playSound("sound/bgm_totalwin_end", J);
        };
      });
      var c = cc.sequence(o, r);
      this.freeResult.stopAllActions();
      this.freeResult.runAction(c);
      var a = this.freeResult.getChildByName("bg_anim").getComponent(sp.Skeleton);
      a.setAnimation(0, "jj-loop", false);
    } else {
      this.freeBottomCount.active = false;
      this.freeTipNode.active = false;
      this.freeBottomCount.getChildByName("count").active = false;
      this.freeBottomCount.getChildByName("remaining_fs").active = false;
      this.freeBottomCount.getChildByName("last_fs").active = false;
      this.rollBtn.node.active = !this.isAutoRoll;
      this.autoBtn.node.active = this.isAutoRoll;
      this.curGameState = s.ready;
      this.rollBtn.interactable = true;
      this.btnState = u.idle;
      this.setOptBtnEnable(true);
      this.optBtns.active = true;
      this.goldInfo.getChildByName("bet").y = 195;
      this.goldInfo.getChildByName("reward").y = 195;
      this.goldInfo.getChildByName("gold").y = 195;
      this.freeBg.active = false;
      cc.find("mid/free_reel_bg", this.node).active = false;
      cc.find("mid/ui_reel_bg", this.node).active = true;
      this.node.getChildByName("ways_left").active = true;
      this.node.getChildByName("bottom_bg").active = true;
      var l = cc.find("mid/roll_root", this.node).getComponent(cc.Mask);
      l.spriteFrame = this.normalMapMask;
      l.node.y = -203;
      var d = cc.find("mid/yanwu", this.node);
      d.active = true;
      d.getComponent(sp.Skeleton).setAnimation(0, "diban_yanwu", true);
      this.node.getChildByName("top").y = 425;
      this.isFree = false;
      this.nMulIndex = 0;
      this.setTopMul(this.nMulIndex, false);
      this.resultSureBtnCall(e);
    }
  };
  _ctor.prototype.playFreeMidTips = function () {
    var e = this;
    var t = this.freeTipNode.getChildByName("freetip").children[0];
    t.active = true;
    t.stopAllActions();
    var o = t.getBoundingBox().width;
    var n = t.parent.getBoundingBox().width;
    t.anchorX = 0;
    t.x = 60;
    var i = cc.delayTime(1);
    var r = cc.moveTo(o / n * 6, cc.v2(-o - 20, 0));
    var c = cc.callFunc(function () {
      e.playFreeMidTips();
    });
    t.runAction(cc.sequence(i, r, c));
  };
  _ctor.prototype.playMidTips = function () {
    var e;
    var t = this;
    for (var o = 0; o < this.midTips.childrenCount; ++o) {
      var n = this.midTips.children[o];
      n.active = false;
      n.stopAllActions();
      if (this.tipShowIndexArr[this.midTipShowIndex] == o) {
        n.active = true;
        e = n;
      }
    }
    var i = e.getBoundingBox().width;
    var r = e.parent.getBoundingBox().width;
    if (i < r) {
      e.anchorX = .5;
      e.x = r / 2;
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
      var c = cc.delayTime(2);
      var a = cc.moveTo(i / r * 6, cc.v2(-i - 20, 0));
      var l = cc.callFunc(function () {
        t.midTipShowIndex++;
        if (t.midTipShowIndex >= t.midTips.childrenCount) {
          t.midTipShowIndex = 0;
          t.randomTipShowIndex();
        }
        t.playMidTips();
      });
      e.runAction(cc.sequence(c, a, l));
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
    var o = this;
    if (!this.onEnterAnim) {
      this.testServer;
      switch (t) {
        case "start":
          this.btnState == u.roll && (this.continousClick = true);
          this.resetTopMulAll();
          this.rollBegin();
          break;
        case "speed":
          gAudio.playSound("sound/menu_icon_press");
          this.isSpeed = !this.isSpeed;
          var n = this.isSpeed ? "已开启" : "已关闭";
          this.showTips("极速旋转" + n, "speed");
          this.setSpeedBtnState();
          break;
        case "sub_bet":
          if (this.isAutoRoll) {
            break;
          }
          this.curBet = this.testServer.getNextBet(this.curBet, false);
          this.setGoldNum(l.bet, this.curBet);
          this.goldScaleAnim(this.goldInfo.getChildByName("bet").getChildByName("num"), this.curBet);
          this.testServer.curBetStage <= 0 && this.showTips("最小投注");
          break;
        case "add_bet":
          if (this.isAutoRoll) {
            break;
          }
          this.curBet = this.testServer.getNextBet(this.curBet, true);
          this.setGoldNum(l.bet, this.curBet);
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
            color: $SJDDJ_config.SJDDJ_config.theme_color,
            sure: function (e) {
              o.autoCount = e;
              o.readyAuto();
            },
            close: function () {
              o.autoCount = 0;
              o.isAutoRoll = false;
              o.enableAutoBtnAnim(false);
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
            color: $SJDDJ_config.SJDDJ_config.theme_color
          });
          break;
        case "show_menu":
          gAudio.playSound("sound/menu_icon_press");
          this.showBtns("menu");
          break;
        case "quit":
          gAudio.playSound("sound/menu_icon_press");
          gUI.showLayer(gConfig.layer.quit_game, {
            color: $SJDDJ_config.SJDDJ_config.theme_color,
            cb: function () {
              cc.find("mid/roll_root", o.node).removeComponent(cc.Mask);
              cc.find("top/mul", o.node).removeComponent(cc.Mask);
            }
          });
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
            color: $SJDDJ_config.SJDDJ_config.theme_color,
            sure: function (e) {
              o.curBet = e.total;
              o.setGoldNum(l.bet, e.total);
              o.goldScaleAnim(o.goldInfo.getChildByName("bet").getChildByName("num"));
            }
          });
          break;
        case "sound":
          gAudio.playSound("sound/menu_icon_press");
          var i = gAudio.getMusicVolume();
          var r = gAudio.getSoundVolume();
          var c = Boolean(i);
          var a = Boolean(r);
          gAudio.setMusicVolume(c ? 0 : 1);
          gAudio.setSoundVolume(a ? 0 : 1);
          var d = gAudio.getMusicVolume() > 0 ? "sound" : "ic_soundoff";
          gHelper.loadPic("texture/common/icons/" + d, this.menuBtns.getChildByName("sound").getChildByName("btn"));
          break;
        case "odds":
          gAudio.playSound("sound/menu_icon_press");
          var p = [];
          for (var h = 1; h <= 5; ++h) {
            p.push("image/odds/rule" + h);
          }
          gUI.showLayer(gConfig.layer.odds, {
            pics: p,
            color: $SJDDJ_config.SJDDJ_config.theme_color,
            game: J
          });
          break;
        case "rule":
          gAudio.playSound("sound/menu_icon_press");
          var g = [];
          for (h = 1; h <= 4; ++h) {
            g.push("image/rule/rule" + h);
          }
          gUI.showLayer(gConfig.layer.rule, {
            pics: g,
            color: $SJDDJ_config.SJDDJ_config.theme_color,
            game: J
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
            color: $SJDDJ_config.SJDDJ_config.theme_color,
            newMap: this.newRecordMap.bind(this),
            newItem: this.newRecordItem.bind(this),
            freeType: $SJDDJ_config.SJDDJ_config.item_type.free,
            mulConfig: $SJDDJ_config.SJDDJ_config.item_mul
          });
          break;
        case "close_menu":
          gAudio.playSound("sound/menu_icon_press");
          this.showBtns("opt");
      }
    }
  };
  _ctor.prototype.newRecordMap = function (e) {
    var t = cc.instantiate(this.recordMap);
    t.getComponent($SJDDJ_recordMap.SJDDJ_recordMap).init(e);
    return t;
  };
  _ctor.prototype.newRecordItem = function (e) {
    var t = cc.instantiate(this.recordItem);
    t.getComponent($SJDDJ_recordItem.SJDDJ_recordItem).setType(e);
    return t;
  };
  _ctor.prototype.autoStopClick = function () {
    var e = this;
    if (!this.isAutoFade) {
      var t = cc.fadeTo(.2, 0);
      var o = cc.callFunc(function () {
        e.isAutoRoll = false;
        e.autoCount = 0;
        e.autoBtn.node.active = false;
        e.isAutoFade = false;
        e.curGameState == s.ready && (e.btnState = u.idle);
      });
      this.enableAutoBtnAnim(false);
      this.isAutoFade = true;
      this.autoBtn.node.stopAllActions();
      this.autoBtn.node.runAction(cc.sequence(t, o));
      this.rollBtn.node.active = true;
      this.rollBtn.node.opacity = 0;
      var n = cc.fadeTo(.2, 255);
      var i = cc.callFunc(function () {
        e.rollBtn.interactable = true;
      });
      this.rollBtn.node.stopAllActions();
      this.rollBtn.node.runAction(cc.sequence(n, i));
    }
  };
  _ctor.prototype.showBtns = function (e, t) {
    var o = this;
    undefined === t && (t = true);
    if (!this.onBtnAction) {
      var n = "opt" == e;
      this.rollBtn.node.active = n;
      this.soundSmallTip.active = n && gAudio.getMusicVolume() <= 0;
      if (!t) {
        this.optBtns.active = n;
        return void (this.menuBtns.active = !n);
      }
      this.onBtnAction = true;
      this.optBtns.active = true;
      this.menuBtns.active = true;
      this.btnAction(n ? "show" : "fade", this.optBtns);
      this.btnAction(n ? "fade" : "show", this.menuBtns, function () {
        o.onBtnAction = false;
      });
    }
  };
  _ctor.prototype.btnAction = function (e, t, o) {
    var n = function (n) {
      var i = t.children[n];
      i.active = true;
      var r = i.pre_y;
      isNaN(Number(r)) && (r = i.pre_y = i.y);
      var c = "show" == e;
      var a = c ? -150 : 150;
      i.y = c ? r + a : r;
      i.opacity = c ? 0 : 255;
      var l = cc.moveTo(.17, cc.v2(i.x, i.y - a));
      var s = cc.fadeTo(.17, c ? 255 : 0);
      var u = cc.spawn(l, s);
      var d = cc.callFunc(function () {
        i.active = c;
        n == t.childrenCount - 1 && o && o();
      });
      var p = cc.sequence(u, d);
      i.runAction(p);
    };
    for (var i = 0; i < t.childrenCount; ++i) {
      n(i);
    }
  };
  _ctor.prototype.setGoldColor = function (e) {
    var t = "roll_stop" == e ? cc.color(132, 235, 249) : cc.color(255, 255, 255);
    for (var o = 0; o < this.goldInfo.childrenCount; ++o) {
      this.goldInfo.children[o].getChildByName("num").color = t;
    }
  };
  _ctor.prototype.setGoldNum = function (e, t, o) {
    undefined === o && (o = false);
    t /= this.testServer.goldRate;
    var n = "";
    if (e == l.bag) {
      n = "gold";
    } else if (e == l.bet) {
      n = "bet";
    } else {
      e == l.get && (n = "reward");
    }
    var i = this.goldInfo.getChildByName(n).getChildByName("num").getComponent(cc.Label);
    if (o) {
      var r = i.node.getComponent($GoldRoll.GoldRoll);
      if (r) {
        r.play(i.string, t, .5);
      } else {
        i.string = Number(t).toFixed(2);
      }
    } else {
      i.string = Number(t).toFixed(2);
    }
  };
  _ctor.prototype.setThemeColor = function (e) {
    for (var t = 0; t < this.goldInfo.childrenCount; ++t) {
      this.goldInfo.children[t].getChildByName("icon").color = e;
    }
    var o = {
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
    var n = o.sub;
    var i = this.optBtns.getChildByName("sub");
    var r = i.getChildByName("btn").getComponent(cc.Button);
    r.node.color = n.color;
    r.normalColor = n.normal;
    r.pressedColor = n.press;
    r.hoverColor = n.hover;
    r.disabledColor = n.disable;
    for (var c = 0; c < r.node.childrenCount; ++c) {
      r.node.children[c].color = n.color;
    }
    n = o.add;
    (r = (i = this.optBtns.getChildByName("add")).getChildByName("btn").getComponent(cc.Button)).node.color = n.color;
    r.normalColor = n.normal;
    r.pressedColor = n.press;
    r.hoverColor = n.hover;
    r.disabledColor = n.disable;
    for (c = 0; c < r.node.childrenCount; ++c) {
      r.node.children[c].color = n.color;
    }
    n = o.menu;
    (r = (i = this.optBtns.getChildByName("menu")).getChildByName("btn").getComponent(cc.Button)).node.color = n.color;
    r.normalColor = n.normal;
    r.pressedColor = n.press;
    r.hoverColor = n.hover;
    r.disabledColor = n.disable;
    for (c = 0; c < r.node.childrenCount; ++c) {
      r.node.children[c].color = n.color;
    }
    n = o.auto;
    (r = (i = this.optBtns.getChildByName("auto")).getChildByName("btn").getComponent(cc.Button)).node.color = e;
    for (c = 0; c < r.node.childrenCount; ++c) {
      r.node.children[c].color = e;
    }
    n = o.speed;
    (r = (i = this.optBtns.getChildByName("speed")).getChildByName("btn").getComponent(cc.Button)).node.color = e;
    for (c = 0; c < r.node.childrenCount; ++c) {
      r.node.children[c].color = e;
    }
    var a = {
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
    for (var l in a) {
      var s = a[l];
      var u = this.menuBtns.getChildByName(l).getChildByName("btn").getComponent(cc.Button);
      u.node.color = s.color;
      u.normalColor = s.normal;
      u.pressedColor = s.press;
      u.hoverColor = s.hover;
      u.disabledColor = s.disable;
    }
  };
  _ctor.prototype.showWinCount = function (e, t, o, n) {
    undefined === n && (n = true);
    t = (t / this.testServer.goldRate).toFixed(2);
    this.midTips.active = false;
    this.freeTipNode.active = false;
    this.winCount.active = true;
    var i = this.winCount.getChildByName("cur_win");
    var r = this.winCount.getChildByName("total_win");
    i.active = "cur" == e;
    r.active = "total" == e;
    var c = this.winCount.getChildByName("count").getComponent(cc.Label);
    c.string = gHelper.addThousand(t);
    if (n) {
      this.winGoldAnim.active = true;
      this.winGoldAnim.opacity = 255;
      var a = this.winGoldAnim.getChildByName("boom");
      a.active = true;
      a.getComponent(sp.Skeleton).setAnimation(0, "ty-boom", false);
      var l = this.winGoldAnim.getChildByName("bg");
      l.y = 0;
      if ("cur" == e) {
        i.active = false;
        var s = Math.pow(2, this.nMulIndex);
        var u = (t / s).toFixed(2);
        c.string = gHelper.addThousand(u);
        gAudio.playSound("sound/prizeSmallwin", J);
        var d = 5 * this.curBet;
        Number(u) >= d && this.curLevel < 2 && (l.active || (this.curLevel = 2, l.opacity = 255, l.active = true, l.y = 22, l.getComponent(sp.Skeleton).setAnimation(0, "v1-v2", false), a.getComponent(sp.Skeleton).setAnimation(0, "ty-boom-loop", false)));
        if (this.nMulIndex > 0 || this.isFree) {
          if (this.nMulIndex > 4) {
            gAudio.playSound("sound/multiFlyBig", J);
          } else {
            gAudio.playSound("sound/multiFly", J);
          }
          this.curMul.node.opacity = 0;
          var h = this.nMulIndex;
          var m = this.isFree ? this.testServer.freeMuls : this.testServer.normalMuls;
          var g = (h < m.length ? m[h] : m[m.length - 1])[3].toString();
          var f = cc.instantiate(this.curMul.node);
          f.getChildByName("num").getComponent(cc.Sprite).spriteFrame = this.mulsFrame.getSpriteFrame(g);
          f.getComponent(sp.Skeleton).setAnimation(0, "qie-huan-loop", true);
          var y = this.curMul.node.convertToWorldSpaceAR(cc.v2(0, 0));
          var v = this.node.convertToNodeSpaceAR(y);
          var S = this.winCount.convertToWorldSpaceAR(cc.v2(0, 0));
          var _ = this.node.convertToNodeSpaceAR(S);
          f.active = true;
          f.opacity = 255;
          f.parent = this.node;
          f.x = v.x;
          f.y = v.y;
          f.zIndex = 1111;
          var C = cc.moveTo(.4, cc.v2(0, 0)).easing(cc.easeOut(1));
          var D = cc.scaleTo(.4, 2.5).easing(cc.easeOut(1));
          var B = cc.delayTime(.1);
          var b = cc.moveTo(.4, _).easing(cc.easeIn(1));
          var A = cc.scaleTo(.4, 1).easing(cc.easeIn(1));
          var w = cc.callFunc(function () {
            i.active = true;
            c.string = gHelper.addThousand(t);
            if (t >= d) {
              l.opacity = 255;
              l.active = true;
              l.y = 22;
              l.getComponent(sp.Skeleton).setAnimation(0, "v1-v2", false);
              a.getComponent(sp.Skeleton).setAnimation(0, "ty-boom-loop", false);
            }
            var e = gHelper.random(1, 3);
            gAudio.playSound("sound/prizeSmallwinMultiplied", J);
            gAudio.playSound("sound/prizeSmallwinMultipliedCoins", J);
            gAudio.playSound("sound/prizeSmallwinMultipliedCrowd" + e, J);
          });
          var N = cc.scaleTo(.4, 2);
          var T = cc.fadeTo(.4, 0);
          var F = cc.callFunc(function () {
            f.destroy();
          });
          f.runAction(cc.sequence(cc.spawn(C, D), B, cc.spawn(b, A), w, cc.spawn(N, T), F));
        } else {
          i.active = true;
        }
      }
      if ("total" == e) {
        if (l.active) {
          var M = l.getComponent(sp.Skeleton);
          l.y = 22;
          M.setAnimation(0, "v2-v3", false);
          gAudio.playSound("sound/1/gold", J);
          M.setCompleteListener(function () {
            M.setCompleteListener(null);
            o && o(l);
          });
          var k = this.winCount.getChildByName("count").getComponent($GoldRoll.GoldRoll);
          k.play(0, t, 1);
          k.endCall = function () {
            gAudio.stopSound("sound/prizeInfobarTotalwinMedMain");
            gAudio.playSound("sound/prizeInfobarTotalwinMedEnd", J);
          };
          gAudio.playSound("sound/prizeInfobarTotalwinMedMain", J);
        } else {
          gAudio.playSound("sound/prizeInfobarTotalwin", J);
        }
      }
    }
  };
  _ctor.prototype.setOptBtnEnable = function (e) {
    var t = ["sub", "add", "auto", "menu"];
    for (var o = 0; o < t.length; ++o) {
      var n = this.optBtns.getChildByName(t[o]).getChildByName("btn");
      n.getComponent(cc.Button).interactable != e && (n.getComponent(cc.Button).interactable = e);
      this.curBet <= this.testServer.betCount[0] && "sub" == t[o] && (n.getComponent(cc.Button).interactable = false);
      this.curBet >= this.testServer.betCount[this.testServer.betCount.length - 1] && "add" == t[o] && (n.getComponent(cc.Button).interactable = false);
      "auto" == t[o] && (this.optBtns.getChildByName(t[o]).getChildByName("btn").opacity = e ? 255 : 38.25);
      var i = n.getChildByName("max");
      i && (i.active = !n.getComponent(cc.Button).interactable);
    }
  };
  _ctor.prototype.readyAuto = function () {
    var e = this;
    this.setOptBtnEnable(false);
    this.autoBtn.node.active = true;
    this.rollBtn.interactable = false;
    this.autoBtn.node.opacity = 0;
    this.autoBtn.node.children[1].getComponent(cc.Label).string = this.autoCount.toString();
    var t = cc.fadeTo(.3, 255);
    var o = cc.delayTime(.3);
    var n = cc.callFunc(function () {
      e.enableAutoBtnAnim(true);
      e.isAutoRoll = true;
      e.resetTopMulAll();
      e.autoCount--;
      e.autoBtn.node.children[1].getComponent(cc.Label).string = e.autoCount.toString();
      e.rollBegin();
    });
    this.autoBtn.node.stopAllActions();
    this.autoBtn.node.runAction(cc.sequence(t, o, n));
    this.rollBtn.node.opacity = 255;
    var i = cc.fadeTo(.3, 0);
    this.rollBtn.node.stopAllActions();
    this.rollBtn.node.runAction(i);
  };
  _ctor.prototype.goldScaleAnim = function (e, t) {
    undefined === t && (t = 0);
    e.stopAllActions();
    var o = 1;
    if (t) {
      var n = this.betCountScale[t];
      n && (o += n);
    }
    o > 1.65 && (o = 1.65);
    var i = cc.scaleTo(.1, o);
    var r = cc.scaleTo(.1, .85);
    var c = cc.scaleTo(.1, 1).easing(cc.easeBounceInOut());
    e.runAction(cc.sequence(i, r, c));
  };
  _ctor.prototype.setSpeedBtnState = function () {
    var e = this.optBtns.getChildByName("speed").getChildByName("btn");
    var t = this.isSpeed ? "texture/common/icons/speed" : "texture/common/icons/txt_turbo_off";
    gHelper.loadPic(t, e);
    e.children[0].active = false;
    e.children[1].active = !this.isSpeed;
    e.children[2].active = false;
    var o = this.optBtns.getChildByName("speed").getChildByName("anim");
    o.active = false;
    o.color = $SJDDJ_config.SJDDJ_config.theme_color;
    if (this.isSpeed) {
      o.active = true;
      var n = o.getComponent(sp.Skeleton);
      n.setAnimation(0, "com_but_jisu_star", false);
      n.setCompleteListener(function () {
        n.setCompleteListener(null);
        e.children[2].active = true;
        n.setAnimation(0, "com_but_jisu_loop", true);
      });
    }
  };
  _ctor.prototype.enableAutoBtnAnim = function (e) {
    var t = this.optBtns.getChildByName("auto").getChildByName("anim");
    t.active = e;
    t.color = $SJDDJ_config.SJDDJ_config.theme_color;
    t.getComponent(sp.Skeleton).setAnimation(0, "com_but_zidong", true);
  };
  _ctor.prototype.showTips = function (e, t) {
    var o = this;
    undefined === t && (t = "");
    var n = Boolean(t);
    var i = this.popTip.children[0];
    n && (e = " " + e);
    i.getChildByName("des").getComponent(cc.Label).string = e;
    var r = i.getChildByName("icon");
    r.active = n;
    if ("bag" == t) {
      gHelper.loadPic("texture/common/icons/wallet", r);
    } else if ("speed" == t) {
      var c = this.isSpeed ? "shandian" : "speed_off";
      gHelper.loadPic("texture/common/icons/" + c, r);
    }
    this.popTip.active = true;
    this.popTip.scale = 1.1;
    this.popTip.opacity = 255;
    var a = cc.scaleTo(.1, 1.25);
    var l = cc.scaleTo(.1, 1);
    var s = cc.delayTime(2);
    var u = cc.fadeTo(1, 0);
    var d = cc.callFunc(function () {
      o.popTip.active = false;
    });
    this.popTip.stopAllActions();
    this.popTip.runAction(cc.sequence(a, l, s, u, d));
  };
  _ctor.prototype.screenStopClick = function () {
    this.onEnterAnim || this.curGameState == s.roll && (this.needQuickStop = true);
  };
  _ctor.prototype.screenMulClick = function (e) {
    if (!this.onEnterAnim && this.curGameState == s.ready && !this.isAutoRoll && !this.isFree) {
      var t = e.getLocationX();
      var o = e.getLocationY();
      var n = this.rollNode.convertToWorldSpaceAR(cc.v2(0, 0));
      var i = (cc.winSize.width - $SJDDJ_config.SJDDJ_config.gw * $SJDDJ_config.SJDDJ_config.w) / 2;
      if (!(o < n.y + $SJDDJ_config.SJDDJ_config.gh || o > n.y + $SJDDJ_config.SJDDJ_config.gh * ($SJDDJ_config.SJDDJ_config.h + 1) || t < i || t > cc.winSize.width - i)) {
        var r = Math.floor((t - i) / $SJDDJ_config.SJDDJ_config.gw);
        var c = 0;
        0 != r && r != $SJDDJ_config.SJDDJ_config.w - 1 || (c -= $SJDDJ_config.SJDDJ_config.gh);
        1 != r && r != $SJDDJ_config.SJDDJ_config.w - 2 || (c -= $SJDDJ_config.SJDDJ_config.gh / 2);
        var a = Math.floor((o - n.y - c) / $SJDDJ_config.SJDDJ_config.gh);
        if ((0 != r && r != $SJDDJ_config.SJDDJ_config.w - 1 || !(a <= 2 || a > 5)) && (1 != r && r != $SJDDJ_config.SJDDJ_config.w - 2 || !(a < 2 || a > 5)) && (2 != r && r != $SJDDJ_config.SJDDJ_config.w - 3 || !(a < 1 || a > 5))) {
          var l = r <= 2 ? "right" : "left";
          var u = this.rollNode.children[r].getChildByName("" + a).getComponent($SJDDJ_item.SJDDJ_item).cardType;
          var d = "info_";
          u != $SJDDJ_config.SJDDJ_config.item_type.free && u != $SJDDJ_config.SJDDJ_config.item_type.baida || (d = "hu_");
          d += l;
          var p = this.itemInfoView.getChildByName("bg");
          for (var h = 0; h < this.itemInfoView.childrenCount; ++h) {
            var f = this.itemInfoView.children[h];
            "bg" != f.name && (f.active = false);
          }
          if (!p.active) {
            p.active = true;
            p.opacity = 0;
            var y = cc.fadeTo(.15, 130);
            p.stopAllActions();
            p.runAction(y);
          }
          var v = this.itemInfoView.getChildByName(d);
          v.active = true;
          if (u != $SJDDJ_config.SJDDJ_config.item_type.free && u != $SJDDJ_config.SJDDJ_config.item_type.baida) {
            var S = Object.keys($SJDDJ_config.SJDDJ_config.item_mul[u]);
            for (h = 0; h < S.length; ++h) {
              var _ = S[h];
              v.getChildByName("count" + (S.length - h)).getComponent(cc.Label).string = _;
              v.getChildByName("mul" + (S.length - h)).getComponent(cc.Label).string = $SJDDJ_config.SJDDJ_config.item_mul[u][Number(_)];
            }
          } else {
            var C = v.children[0];
            var D = u == $SJDDJ_config.SJDDJ_config.item_type.free ? "3个夺宝符号可触发免费旋转" : "百搭符号可替代除夺宝符号外的所有符号";
            C.getComponent(cc.Label).string = D;
          }
          var J = v.getChildByName("card").getComponent($SJDDJ_item.SJDDJ_item);
          var B = "right" == l ? $SJDDJ_config.SJDDJ_config.gw / 2 + 45 : -$SJDDJ_config.SJDDJ_config.gw / 2 - 45;
          J.node.x = B;
          J.node.y = 0;
          J.reset();
          J.setType(u % 10);
          J.setGold(false);
          if (u == $SJDDJ_config.SJDDJ_config.item_type.free) {
            J.playDownAnim(4);
          } else {
            u == $SJDDJ_config.SJDDJ_config.item_type.baida && J.playWildAni(4);
          }
          B = "right" == l ? -45 : $SJDDJ_config.SJDDJ_config.gw + 45;
          var b = r * $SJDDJ_config.SJDDJ_config.gw + i + B;
          var A = (a + 1) * $SJDDJ_config.SJDDJ_config.gh + n.y - $SJDDJ_config.SJDDJ_config.gh / 2 + c;
          var w = this.itemInfoView.convertToNodeSpaceAR(cc.v2(b, A));
          v.x = w.x;
          v.y = w.y;
          v.active = true;
          v.opacity = 255;
          v.stopAllActions();
        }
      }
    }
  };
  _ctor.prototype.screenMulFade = function () {
    if (!this.onEnterAnim) {
      for (var e = 0; e < this.itemInfoView.childrenCount; ++e) {
        this.itemInfoView.children[e].active = false;
      }
    }
  };
  _ctor.prototype.showFreeAgain = function (e, t, o) {
    var n = this;
    gAudio.playSound("sound/fsWonTitle", J);
    this.freeAgain.active = true;
    this.freeAgain.opacity = 255;
    var i = this.freeAgain.getChildByName("bg");
    i.opacity = 0;
    i.stopAllActions();
    i.runAction(cc.fadeTo(.1, 116));
    this.freeAgain.getChildByName("anim").getComponent(sp.Skeleton).setAnimation(0, "start", false);
    var r = this.freeAgain.getChildByName("anim1");
    r.active = false;
    var c = this.freeBottomCount.getChildByName("count");
    for (var a = 0; a < t; a++) {
      var l = cc.delayTime(.19 * a + 1);
      var s = cc.moveTo(.09, cc.v2(150, 67));
      var u = cc.callFunc(function () {
        var e = c.getComponent(cc.Label).string;
        c.getComponent(cc.Label).string = "" + (Number(e) + 1);
        r.active = true;
        r.getComponent(sp.Skeleton).setAnimation(0, "shuzi", false);
        gAudio.playSound("sound/fsWonRemainingIncrease", J);
      });
      var d = cc.moveTo(.09, cc.v2(150, 17));
      c.runAction(cc.sequence(l, s, u, d));
    }
    var p = this.freeAgain.getChildByName("win");
    p.scale = 0;
    p.getChildByName("count").getComponent(cc.Label).string = "+" + t;
    p.stopAllActions();
    var h = cc.delayTime(.2);
    var m = cc.scaleTo(.3, 1);
    p.runAction(cc.sequence(h, m));
    h = cc.delayTime(.19 * t + 1.2);
    var g = cc.fadeTo(.1, 0);
    var f = cc.callFunc(function () {
      c.stopAllActions();
      n.freeAgain.active = false;
      o();
    });
    this.freeAgain.stopAllActions();
    this.freeAgain.runAction(cc.sequence(h, g, f));
  };
  _ctor.prototype.enterAnim = function (e) {
    var t = this;
    gAudio.playSound("sound/bgm_intro", J);
    this.node.scale = .83;
    this.btnState;
    u.gray;
    this.onEnterAnim = true;
    var o = cc.scaleTo(.7, 1).easing(cc.easeSineIn());
    var n = cc.callFunc(function () {
      for (var o = 0; o < t.optBtns.childrenCount; ++o) {
        t.optBtns.children[o].opacity = 255;
      }
      t.onEnterAnim = false;
      var n = t.node.getChildByName("top");
      var i = n.getChildByName("guang").getComponent(sp.Skeleton);
      i.node.active = false;
      n.active = true;
      n.y = t.node.height / 2 + 10;
      var r = cc.moveTo(.7, 0, 425).easing(cc.easeSineOut());
      var c = cc.callFunc(function () {
        i.node.active = true;
        i.setAnimation(0, "diaopai-saoguang", false);
      });
      n.runAction(cc.sequence(r, c));
      t.buyFreeMain.children[0].getComponent(cc.Button).interactable = true;
      e();
    });
    var i = cc.sequence(o, n);
    this.node.runAction(i);
    var r = this.node.getChildByName("zidan");
    var c = ["zidan-01", "zidan-02"];
    var a = function (e) {
      r.active = true;
      r.getComponent(sp.Skeleton).setCompleteListener(null);
      if (e >= c.length) {
        r.active = false;
      } else {
        r.getComponent(sp.Skeleton).setAnimation(0, c[e], false);
        t.scheduleOnce(function () {
          a(++e);
        }, 1.2);
      }
    };
    this.scheduleOnce(function () {
      a(0);
    }, .3);
    var l = this.buyFreeMain;
    cc.winSize.width;
    cc.winSize.width;
    var s = cc.moveTo(.7, cc.winSize.width / 2 + 9, l.y);
    l.runAction(s);
  };
  _ctor.prototype.buyClick = function (e, t) {
    if ("buy_main" == t) {
      this.buyFreeView.active = true;
      var o = this.buyFreeView.getChildByName("box");
      o.active = true;
      o.opacity = 0;
      var n = cc.fadeTo(.2, 255);
      o.runAction(n);
      gAudio.playSound("sound/featureBuyBtn", J);
    } else if ("buy_sure" == t) {
      console.log("缺失功能");
      gAudio.playSound("sound/featureBuyStart", J);
    } else if ("buy_cancle" == t) {
      this.buyFreeView.active = false;
      gAudio.playSound("sound/featureBuyCancel", J);
    }
  };
  _ctor.prototype.playAnimClip = function (e, t) {
    e.getComponent(cc.Animation).play().wrapMode = t ? cc.WrapMode.Loop : cc.WrapMode.Normal;
  };
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "rollNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "resultNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "goldInfo", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "menuBtns", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "optBtns", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "speedMask", undefined);
  cc__decorate([ccp_property(cc.Prefab)], _ctor.prototype, "rollItem", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "rollBtn", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "rewardMask", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "speedAnim", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeView", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeResult", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "nMulView", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeTopBg", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "winGoldAnim", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeBottomCount", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "midTips", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "winCount", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "autoBtn", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "soundSmallTip", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "popTip", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "screenBtn", undefined);
  cc__decorate([ccp_property(cc.Prefab)], _ctor.prototype, "bigWinPrefab", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "itemInfoView", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeAgain", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "netTip", undefined);
  cc__decorate([ccp_property(cc.Prefab)], _ctor.prototype, "recordMap", undefined);
  cc__decorate([ccp_property(cc.Prefab)], _ctor.prototype, "recordItem", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "buyFreeView", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "buyFreeMain", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeTipNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "getFreeNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeBg", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeMask", undefined);
  cc__decorate([ccp_property(cc.SpriteFrame)], _ctor.prototype, "freeMapMask", undefined);
  cc__decorate([ccp_property(cc.SpriteFrame)], _ctor.prototype, "normalMapMask", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "curMul", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "oneMore", undefined);
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "mulsFrame", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($GameBase.GameBase);
exports.SJDDJ_main = exp_SJDDJ_main;