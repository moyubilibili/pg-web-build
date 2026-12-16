var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.MJHL2_main = undefined;
var c;
var s;
var u;
var $Events = require("Events");
var $GoldRoll = require("GoldRoll");
var $MJHL2_BigWin = require("MJHL2_BigWin");
var $MJHL2_config = require("MJHL2_config");
var $MJHL2_item = require("MJHL2_item");
var $MJHL2_data = require("MJHL2_data");
var $MJHL2_recordMap = require("MJHL2_recordMap");
var $MJHL2_recordItem = require("MJHL2_recordItem");
var $GameBase = require("GameBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
(function (e) {
  e[e.bag = 1] = "bag";
  e[e.bet = 2] = "bet";
  e[e.get = 3] = "get";
})(c || (c = {}));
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
var S = $MJHL2_config.MJHL2_config.bundleName;
var exp_MJHL2_main = function (e) {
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
    t.fMulView = null;
    t.changeFreeLight = null;
    t.freeTopBg = null;
    t.freeTopPar = null;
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
    t.freeLong = null;
    t.freeMajing = null;
    t.freeMajingMovePos = null;
    t.recordMap = null;
    t.recordItem = null;
    t.testServer = new $MJHL2_data.MJHL2_data();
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
    t.lineCount = 0;
    t.btnState = u.idle;
    t.nMulIndex = 0;
    t.fMulIndex = 0;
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
    t.offSpeed = .36;
    t.soundIndex = 1;
    t.soundDelay = 8;
    t.curSoundDelay = 4;
    t.isSpeed = false;
    t.preSpeed = false;
    t.needQuickStop = false;
    t.allOnRoll = false;
    t.bigWinView = null;
    t.preData = null;
    t.preDataNomal = null;
    t.shakeDelay = {
      cur: 0,
      max: 2.5
    };
    t.isSpeedBegin = false;
    t.huCount = 0;
    t.mouseOnRoll = false;
    t.isPlayRollBtnAnim = false;
    t.canPlayFreeLong = true;
    t.onPlayLongAnim = false;
    t.betCountScale = {};
    t.roomInfo = null;
    t.freeTotalGet = 0;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    this.roomInfo = gPlayer.getInfo("roomInfo");
    this.setThemeColor($MJHL2_config.MJHL2_config.theme_color);
  };
  _ctor.prototype.init = function () {
    var e = this;
    var t = this.testServer;
    this.testServer.initEvent();
    var o = t.first_map;
    this.lineCount = $MJHL2_config.MJHL2_config.h + t.showOther;
    this.createRollView(this.rollNode, o);
    this.createRollView(this.resultNode, o);
    this.setThemeColor($MJHL2_config.MJHL2_config.theme_color);
    this.setGoldColor("roll_stop");
    this.showBtns("opt", false);
    this.setGoldNum(c.get, 0);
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
    this.fMulView.active = false;
    this.changeFreeLight.node.active = false;
    this.setTopMul(this.nMulIndex);
    this.freeResult.active = false;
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
    this.freeLong.node.active = false;
    this.freeMajingMovePos.active = false;
    var i = gAudio.getMusicVolume() > 0;
    this.soundSmallTip.active = !i;
    var n = i ? "sound" : "ic_soundoff";
    gHelper.loadPic("texture/common/icons/" + n, this.menuBtns.getChildByName("sound").getChildByName("btn"));
    this.initItemInfoView();
    this.initGoldLine();
    this.rollBtn.node.parent.getChildByName("mouse").on(cc.Node.EventType.MOUSE_ENTER, function () {
      e.mouseOnRoll = true;
    });
    this.rollBtn.node.parent.getChildByName("mouse").on(cc.Node.EventType.MOUSE_LEAVE, function () {
      e.mouseOnRoll = false;
      e.isPlayRollBtnAnim = false;
    });
  };
  _ctor.prototype.initGoldLine = function () {
    var e = $MJHL2_config.MJHL2_config;
    var t = [e.item_type.ertong, e.item_type.wutiao, e.item_type.ertong, e.item_type.bawan, e.item_type.santong];
    var o = t.length;
    for (var i = 0; i < o; ++i) {
      var n = cc.instantiate(this.rollItem);
      n.parent = this.freeMajing;
      n.x = 0;
      n.y = i * e.gh + e.gh / 2;
      n.zIndex = o - i - 1;
      n.name = "" + i;
      n.pre_y = n.y;
      n.getComponent($MJHL2_item.MJHL2_item).setType(t[i] + 100);
      n.active = false;
    }
  };
  _ctor.prototype.start = function () {
    gEvent.on($Events.GameEvent.UPD_USER, this.updateUserInfo, this);
    this.preData = gPlayer.getInfo("roomInfo");
    if (this.preData.free) {
      gAudio.playMusic("sound/bgm_bonus_loop", S);
    } else {
      gAudio.playMusic("sound/bgm_mg", S);
    }
    var e = this.testServer;
    this.preData.map && this.preData.map.length > 0 && e.initFirstMap(this.preData.map[this.preData.map.length - 1]);
    this.init();
    this.setBgType("normal");
    if (this.preData.free) {
      this.isFree = true;
      this.freeCount = this.preData.free;
      this.freeBottomCount.active = true;
      this.freeBottomCount.getChildByName("count").getComponent(cc.Label).string = this.preData.free.toString();
      this.freeTopPar.node.active = true;
      this.freeTopPar.setAnimation(0, "mf_sxtx", true);
      this.freeBottomCount.getChildByName("count").active = true;
      this.freeBottomCount.getChildByName("remaining_fs").active = true;
      this.freeBottomCount.getChildByName("last_fs").active = false;
      this.rollBtn.node.active = false;
      this.autoBtn.node.active = false;
      this.optBtns.active = false;
      this.goldInfo.getChildByName("bet").y = 16;
      this.goldInfo.getChildByName("reward").y = 16;
      this.goldInfo.getChildByName("gold").y = 16;
      this.setBgType("free");
      this.setFreeTime(this.freeCount);
      this.nMulView.active = false;
      this.fMulView.active = true;
      var t = [2, 4, 6, 10];
      for (var o = 0; o < t.length; ++o) {
        if (this.preData.bonusMultiple == t[o]) {
          this.fMulIndex = o;
          break;
        }
      }
      this.fMulIndex = 0;
      this.setTopMul(this.fMulIndex);
    }
    this.initBetPanel();
  };
  _ctor.prototype.updateUserInfo = function (e) {
    console.log("更新玩家信息", e);
    this.myGold = e.gold;
    this.setGoldNum(c.bag, this.myGold);
  };
  _ctor.prototype.initBetPanel = function () {
    var e = this;
    this.curGameState = s.wait;
    this.testServer.betPanel(function (t) {
      console.log("房间信息:", t);
      e.curGameState = s.ready;
      e.curBet = e.preData.curgrade * e.preData.curdouble * e.preData.base_arr[0];
      e.setGoldNum(c.bet, e.curBet);
      e.myGold = e.preData.gold;
      e.setGoldNum(c.bag, e.myGold);
      if (e.preData.free) {
        setTimeout(function () {
          e.freeCount--;
          e.setFreeTime(e.freeCount);
          e.rollBegin();
        }, 1e3);
        e.setGoldNum(c.get, e.preData.all_score);
      } else {
        e.setGoldNum(c.get, 0);
      }
      var o = .2;
      for (var i = 0; i < e.testServer.betCount.length; ++i) {
        e.betCountScale[e.testServer.betCount[i]] = o;
        o += .04;
      }
      console.log("投注加减缩放:", e.betCountScale);
    });
  };
  _ctor.prototype.createRollView = function (e, t) {
    var o = $MJHL2_config.MJHL2_config;
    var i = -Math.floor(o.w / 2) * o.gw;
    var n = o.w % 2 == 0 ? o.gw / 2 : 0;
    var r = $MJHL2_config.MJHL2_config.gh / 2;
    var a = [r, 0, 0, 0, r];
    for (var l = 0; l < o.w; ++l) {
      this.rollTopIndex[l] = this.lineCount - 1;
      this.rollStopIndex[l] = false;
      this.rollCircle[l] = 0;
      this.rollOnStop[l] = false;
      this.rollSpeedIndex[l] = false;
      this.rollOnSpeed[l] = false;
      this.rollMoveSpeed[l] = 57;
      this.rollTotalCircle[l] = 4;
      var c = new cc.Node(l.toString());
      c.parent = e;
      c.y = a[l];
      c.x = i + l * o.gw + n;
      var s = this.speedMask.children[l];
      s || ((s = cc.instantiate(this.speedMask.children[0])).parent = this.speedMask);
      s.active = false;
      s.x = c.x;
      s.width = $MJHL2_config.MJHL2_config.gw;
      var u = (cc.winSize.width - $MJHL2_config.MJHL2_config.gw * $MJHL2_config.MJHL2_config.w) / 2;
      if (u > 0 && (0 == l || l == $MJHL2_config.MJHL2_config.w - 1)) {
        s.width = $MJHL2_config.MJHL2_config.gw + u;
        s.x -= 0 == l ? u / 2 : -u / 2;
      }
      var d = this.speedAnim.children[l];
      d || ((d = cc.instantiate(this.speedAnim.children[0])).parent = this.speedAnim);
      d.x = c.x - 3;
      d.active = false;
      for (var h = 0; h < this.lineCount; ++h) {
        var p = cc.instantiate(this.rollItem);
        p.parent = c;
        p.x = 0;
        p.y = h * o.gh + o.gh / 2;
        p.zIndex = this.lineCount - h - 1;
        p.name = "" + h;
        var g = p.getComponent($MJHL2_item.MJHL2_item);
        if (h < t[l].length) {
          g.setType(t[l][h]);
        } else {
          g.randomType();
        }
      }
    }
  };
  _ctor.prototype.initItemInfoView = function () {
    for (var e = 0; e < this.itemInfoView.childrenCount; ++e) {
      var t = this.itemInfoView.children[e];
      if ("long" != t.name) {
        t.active = false;
        t.opacity = 0;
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
      for (a = 0; a < e.length - 1; ++a) {
        var i = e[a];
        var n = false;
        for (var r = 1; r < i.length - 1; ++r) {
          if (i[r] == $MJHL2_config.MJHL2_config.item_type.free && ++t >= 2) {
            o = a + 1;
            n = true;
            break;
          }
        }
        if (n) {
          break;
        }
      }
      for (a = 0; a < e.length; ++a) {
        n = a >= o;
        this.rollSpeedIndex[a] = n;
        n && (this.checkFree = true);
      }
    } else {
      for (var a = 0; a < $MJHL2_config.MJHL2_config.w; ++a) {
        this.rollSpeedIndex[a] = false;
      }
      this.checkFree = false;
    }
  };
  _ctor.prototype.updateMouseOnRoll = function () {
    var e = this.rollBtn.node.getChildByName("mouse_on");
    var t = this.mouseOnRoll && (this.btnState == u.idle || this.isAutoRoll);
    e.active = t;
    t && (this.isPlayRollBtnAnim || (this.isPlayRollBtnAnim = true, e.getComponent(sp.Skeleton).setAnimation(0, "spin_xuanfu", true)));
  };
  _ctor.prototype.rollBegin = function () {
    return cc__awaiter(this, undefined, undefined, function () {
      var e;
      var t;
      var o;
      var i;
      var n;
      var r = this;
      return cc__generator(this, function (a) {
        switch (a.label) {
          case 0:
            if ((e = this.curGameState) == s.roll) {
              this.needQuickStop = true;
              return [2];
            } else if (e != s.ready) {
              return [2];
            } else {
              this.curGameState = s.wait;
              gAudio.playSound("sound/1/roll_btn", S);
              this.huCount = 0;
              t = this.testServer;
              o = this.goldInfo.getChildByName("bet").getChildByName("num").getComponent(cc.Label).string;
              this.curBet = Number(o) * t.goldRate;
              console.log("请求转动:::", this.myGold, typeof this.myGold, this.curBet, typeof this.curBet);
              if (Number(this.myGold) < Number(this.curBet) && !this.isFree) {
                return this.showTips("钱包余额不足", "bag"), this.curGameState = s.ready, this.btnState = u.idle, this.rollBtn.interactable = true, this.autoCount > 0 && this.autoStopClick(), [2];
              } else {
                return i = function () {
                  r.curGameState = s.roll;
                  if (!r.isFree) {
                    r.myGold -= r.curBet;
                    r.setGoldNum(c.bag, r.myGold);
                  }
                  var e = r.isSpeed && !r.isFree ? 0 : .12;
                  for (var t = 0; t < $MJHL2_config.MJHL2_config.w; ++t) {
                    r.rollTopIndex[t] = r.lineCount - 1;
                    r.rollStopIndex[t] = false;
                    r.rollCircle[t] = r.isSpeed && !r.isFree ? r.rollTotalCircle[t] - 2 : 0;
                    r.rollOnStop[t] = false;
                    r.rollSpeedIndex[t] = false;
                    r.rollOnSpeed[t] = false;
                    r.rollMoveSpeed[t] = r.isSpeed && !r.isFree ? 90 : 59;
                    var o = r.rollNode.children[t];
                    var i = t * e;
                    var n = function (e) {
                      var t = o.getChildByName(e.toString());
                      var n = cc.delayTime(i);
                      var r = cc.moveBy(.12, cc.v2(0, 40)).easing(cc.easeOut(1));
                      var a = cc.callFunc(function () {
                        t.getComponent($MJHL2_item.MJHL2_item).setBlur(true);
                        t.stopAllActions();
                      });
                      var l = cc.sequence(n, r, a);
                      t.stopAllActions();
                      t.runAction(l);
                    };
                    for (var a = 0; a < o.childrenCount; ++a) {
                      n(a);
                    }
                    var l = i + .12;
                    var d = cc.delayTime(l);
                    var h = cc.callFunc(function () {
                      r.rollIndex++;
                      r.rollIndex == $MJHL2_config.MJHL2_config.w && (r.allOnRoll = true);
                    });
                    o.stopAllActions();
                    o.runAction(cc.sequence(d, h));
                  }
                  r.onPlayLongAnim = true;
                  r.showfreeLong(function () {
                    r.onPlayLongAnim = false;
                  });
                  r.rollNode.active = true;
                  r.rollIndex = 0;
                  r.resultStep = 0;
                  r.enableResultNode(false);
                  r.dealSpeedRollIndex();
                  r.btnState = u.roll;
                  r.isAutoRoll || r.playBtnStartAnim();
                  var p = function () {
                    r.winCount.active = false;
                    r.winGoldAnim.active = false;
                    r.midTips.active = true;
                    r.randomTipShowIndex();
                    r.playMidTips();
                  };
                  if (!r.midTips.active) {
                    var g = r.winGoldAnim.getChildByName("bg");
                    if (r.winGoldAnim.active && g.active) {
                      var v = cc.fadeTo(.3, 0);
                      var y = cc.callFunc(function () {
                        g.active = false;
                        p();
                      });
                      g.stopAllActions();
                      g.runAction(cc.sequence(v, y));
                    } else {
                      p();
                    }
                  }
                  r.isFree || r.setGoldNum(c.get, 0);
                  r.itemInfoView.getChildByName("bg").active && r.screenMulFade();
                  r.preSpeed = r.isSpeed && !r.isFree;
                  gAudio.playSound("sound/1/roll_xipai", S, true);
                }, n = function () {
                  r.curGameState = s.ready;
                }, [4, t.newResult(this.curBet, i, n)];
              }
            }
          case 1:
            if (!a.sent()) {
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
  _ctor.prototype.showfreeLong = function (e) {
    var t = this;
    if (this.isFree && this.canPlayFreeLong) {
      for (var o = 0; o < $MJHL2_config.MJHL2_config.w; ++o) {
        this.rollCircle[o] -= 6;
      }
      this.freeLong.node.active = true;
      gAudio.playSound("sound/1/fsDragonFly", $MJHL2_config.MJHL2_config.bundleName);
      this.freeLong.setAnimation(0, "animation", false);
      this.freeLong.setCompleteListener(function () {
        t.freeLong.node.active = false;
      });
      var i = cc.delayTime(1.2);
      var n = cc.callFunc(function () {
        var o = t.freeMajing.childrenCount;
        var i = function (i) {
          var n = t.freeMajing.getChildByName("" + i);
          var r = t.freeMajingMovePos.children[i];
          n.x = r.x;
          n.y = r.y + $MJHL2_config.MJHL2_config.gh / 2;
          n.active = true;
          n.getComponent($MJHL2_item.MJHL2_item).setBlur(false);
          var a = cc.delayTime(.05 * i);
          var l = cc.callFunc(function () {
            var r = cc.moveTo(.3, 0, n.pre_y);
            var a = cc.callFunc(function () {
              var n;
              var r;
              if (i == o - 1) {
                n = cc.delayTime(.4);
                r = cc.callFunc(function () {
                  var o = t.freeMajing.childrenCount;
                  var i = function (i) {
                    var n = t.freeMajing.getChildByName("" + i);
                    var r = cc.delayTime(.06 * i);
                    var a = cc.moveBy(.3, 0, -$MJHL2_config.MJHL2_config.gh * o).easing(cc.easeIn(2));
                    var l = cc.callFunc(function () {
                      n.active = false;
                      i == o - 1 && e();
                    });
                    n.stopAllActions();
                    n.runAction(cc.sequence(r, a, l));
                  };
                  for (var n = 0; n < o; ++n) {
                    i(n);
                  }
                });
                t.node.stopAllActions();
                t.node.runAction(cc.sequence(n, r));
              }
            });
            n.stopAllActions();
            n.runAction(cc.sequence(r, a));
          });
          n.stopAllActions();
          n.runAction(cc.sequence(a, l));
        };
        for (var n = 0; n < o; ++n) {
          i(n);
        }
        t.freeMajing.runAction(cc.moveBy(6, cc.v2(0, -170)));
      });
      this.freeMajing.y = -250;
      this.freeMajing.stopAllActions();
      this.freeMajing.runAction(cc.sequence(i, n));
    } else {
      e();
    }
  };
  _ctor.prototype.resetRoll = function () {
    for (var e = 0; e < $MJHL2_config.MJHL2_config.w; ++e) {
      var t = this.rollNode.children[e];
      for (var o = 0; o < this.lineCount; ++o) {
        var i = t.getChildByName(o.toString());
        i.y = o * $MJHL2_config.MJHL2_config.gh + $MJHL2_config.MJHL2_config.gh / 2;
        i.zIndex = this.lineCount - o - 1;
        i.stopAllActions();
        i.getComponent($MJHL2_item.MJHL2_item).setBlur(false);
      }
    }
  };
  _ctor.prototype.quickStop = function () {
    if (!(this.isSpeed && !this.isFree)) {
      gAudio.playSound("sound/1/quick_down", S);
      this.resetRoll();
      this.setResult();
      this.rollEnd();
    }
  };
  _ctor.prototype.addTopMul = function () {
    if (this.isFree) {
      ++this.fMulIndex;
    } else {
      ++this.nMulIndex;
    }
    this.fMulIndex >= this.testServer.freeMul.length && (this.fMulIndex = this.testServer.freeMul.length - 1);
    this.nMulIndex >= this.testServer.normalMul.length && (this.nMulIndex = this.testServer.normalMul.length - 1);
  };
  _ctor.prototype.setTopMul = function (e) {
    var t = this.isFree ? this.fMulView : this.nMulView;
    for (var o = 0; o < t.childrenCount; ++o) {
      var i = o == e;
      t.children[o].getChildByName("light").active = i;
    }
  };
  _ctor.prototype.playTopMulAnim = function (e) {
    this.resetTopMulAnim();
    var t = (this.isFree ? this.fMulView : this.nMulView).children[e].getChildByName("anim");
    t.active = true;
    t.getComponent(sp.Skeleton).setAnimation(0, "beishu_tx", true);
    var o = this.isFree ? this.testServer.freeMul : this.testServer.normalMul;
    gAudio.playSound("sound/2/" + o[e] + "bei", S);
  };
  _ctor.prototype.resetTopMulAnim = function () {
    for (var e = 0; e < this.nMulView.childrenCount; ++e) {
      var t = this.nMulView.children[e];
      var o = this.fMulView.children[e];
      t.getChildByName("anim").active = false;
      o.getChildByName("anim").active = false;
    }
  };
  _ctor.prototype.showFreeTopMulAnim = function (e) {
    var t = this;
    this.fMulIndex = 0;
    var o = cc.delayTime(.1);
    var i = cc.callFunc(function () {
      gAudio.playSound("sound/1/22-1", S);
      t.fMulView.active = true;
      var o = function (o) {
        var i = t.nMulView.children[o];
        i.active = true;
        var n = t.fMulView.children[o];
        n.active = true;
        n.opacity = 0;
        n.scale = 1.1;
        var r = n.getChildByName("light");
        r.active = true;
        var a = cc.delayTime(.18 * o);
        var l = cc.fadeTo(.3, 255);
        var c = cc.scaleTo(.3, 1);
        var s = cc.spawn(l, c);
        var u = cc.callFunc(function () {
          var a = n.getChildByName("anim");
          a.active = true;
          var l = a.getComponent(sp.Skeleton);
          l.setAnimation(0, "beishu_tx", false);
          l.setCompleteListener(function () {
            l.setCompleteListener(null);
            a.active = false;
            o == t.fMulView.childrenCount - 1 && e && e();
          });
          i.active = false;
          r.active = o == t.fMulIndex;
        });
        n.runAction(cc.sequence(a, s, u));
      };
      for (var i = 0; i < t.fMulView.childrenCount; ++i) {
        o(i);
      }
    });
    var n = cc.sequence(o, i);
    this.freeTopBg.runAction(n);
    this.changeFreeLight.node.active = true;
    this.changeFreeLight.setAnimation(0, "mf_db_guang", true);
    this.changeFreeLight.setCompleteListener(function () {
      t.changeFreeLight.setCompleteListener(null);
      t.changeFreeLight.node.active = false;
    });
  };
  _ctor.prototype.updateBtnState = function () {
    var e = u;
    var t = this.rollBtn.node.getChildByName("arrow");
    var o = this.rollBtn.node.getChildByName("arrow_gray");
    var i = this.rollBtn.node.getChildByName("arrow_blur");
    var n = this.rollBtn.node.getChildByName("arrow_blur_gray");
    t.active = o.active = i.active = n.active = false;
    var r = 0;
    if (this.btnState == e.idle) {
      r = 1.5;
      t.active = true;
      this.setOptBtnEnable(true);
      this.setGoldColor("roll_stop");
    } else if (this.btnState == e.roll) {
      r = 18;
      i.active = true;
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
    i.angle -= r;
    n.angle -= r;
  };
  _ctor.prototype.updateSoundEffect = function (e) {
    if (this.curGameState == s.ready) {
      this.curSoundDelay += e;
      if (this.curSoundDelay > this.soundDelay) {
        this.curSoundDelay = 0;
        gAudio.playSound("sound/2/effect" + this.soundIndex, S);
        this.soundIndex++;
        this.soundIndex > 11 && (this.soundIndex = 1);
      }
    }
  };
  _ctor.prototype.playBtnStartAnim = function () {
    var e = this.rollBtn.node.getChildByName("start_anim");
    e.active = true;
    var t = e.getComponent(sp.Skeleton);
    t.setAnimation(0, "spin_dianji", false);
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
        e == $MJHL2_config.MJHL2_config.w - 1 && gAudio.playSound("sound/1/quick_down", S);
      } else if (o) {
        if (e < $MJHL2_config.MJHL2_config.w - 1) {
          gAudio.playSound("sound/1/speed_stop", S);
        } else {
          gAudio.playSound("sound/1/final_speed_stop", S);
        }
      } else {
        gAudio.playSound("sound/1/line_down", S);
      }
      var i = false;
      if (e < $MJHL2_config.MJHL2_config.w - 1) {
        var n = e + 1;
        this.rollSpeedIndex[n] && (i = true);
      }
      if (i) {
        gAudio.playSound("sound/1/speed", S);
        n = e + 1;
        this.enableSpeedAnim(n, true);
        this.rollOnSpeed[n] = true;
        this.rollCircle[n] -= 5;
        this.rollStopIndex[n] = false;
        var r = this.rollTopIndex[n];
        this.offSpeed = .36;
        this.rollMoveSpeed[n] = 61 - r * ($MJHL2_config.MJHL2_config.gh / 61) * this.offSpeed;
        var a = this.rollNode.children[n];
        for (var l = 0; l < a.childrenCount; ++l) {
          a.getChildByName(l.toString()).getComponent($MJHL2_item.MJHL2_item).setBlur(false);
        }
      }
      var c = o ? .2 : .1;
      var s = this.rollNode.children[e];
      var u = function (n) {
        var r = s.getChildByName(n.toString());
        r.zIndex = d.lineCount - n - 1;
        var a = r.getComponent($MJHL2_item.MJHL2_item);
        var l = n * $MJHL2_config.MJHL2_config.gh + $MJHL2_config.MJHL2_config.gh / 2;
        o || (r.y = l);
        var u = function () {
          var l = e == $MJHL2_config.MJHL2_config.w - 1;
          r.getComponent($MJHL2_item.MJHL2_item).setBlur(false);
          if (a.cardType == $MJHL2_config.MJHL2_config.item_type.free && n > 0 && n < t.lineCount - 1) {
            gAudio.playSound("sound/1/hu_down", S);
            if (t.checkFree) {
              if (l) {
                (c = r.getComponent($MJHL2_item.MJHL2_item)).playHuDownAnim();
              } else {
                r.active = false;
                var c;
                var s = t.resultNode.children[e].getChildByName(n.toString());
                s.active = true;
                (c = s.getComponent($MJHL2_item.MJHL2_item)).setType(a.cardType);
                c.playHuDownAnim();
              }
            } else {
              (c = r.getComponent($MJHL2_item.MJHL2_item)).playHuDownAnim();
            }
          }
          if (n == t.lineCount - 1) {
            if (o) {
              !l && t.enableSpeedMask(e, true);
              t.enableSpeedAnim(e, false);
              t.rollOnSpeed[e] = false;
            } else if (i) {
              for (var u = e; u >= 0; --u) {
                t.enableSpeedMask(u, true);
              }
            }
            l && t.rollEnd();
          }
        };
        if (d.preSpeed) {
          u();
        } else {
          var h = cc.moveTo(.1, cc.v2(r.x, r.y + 20));
          var p = cc.callFunc(function () {
            r.getComponent($MJHL2_item.MJHL2_item).setBlur(false);
          });
          var g = cc.moveTo(c, cc.v2(r.x, l));
          var v = cc.callFunc(function () {
            u();
          });
          var y = [h, p, g, v];
          o && (y = [g, v]);
          r.runAction(cc.sequence(y));
        }
      };
      var d = this;
      for (var h = 0; h < this.lineCount; ++h) {
        u(h);
      }
    }
  };
  _ctor.prototype.enableSpeedAnim = function (e, t) {
    var o = this.speedAnim.children[e].getComponent(sp.Skeleton);
    o.node.active = true;
    if (t) {
      o.setAnimation(0, "start", false);
      o.setCompleteListener(function () {
        o.setCompleteListener(null);
        o.setAnimation(0, "loop", true);
      });
    } else {
      o.setAnimation(0, "end", false);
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
      for (var i = 0; i < this.rollIndex; ++i) {
        var n = this.rollNode.children[i];
        var r = this.rollMoveSpeed[i];
        if (!this.rollOnStop[i]) {
          for (var a = 0; a < n.childrenCount; ++a) {
            (c = n.getChildByName(a.toString())).y -= r;
            var l = $MJHL2_config.MJHL2_config.gh / 2 - 40;
            if (c.y < l) {
              if (this.rollStopIndex[i] && 0 == a) {
                if (i <= o) {
                  this.itemStopAction(i);
                  break;
                }
                t[i] = c;
              } else {
                t[i] = c;
              }
            }
          }
        }
      }
      for (i = 0; i < this.rollIndex; ++i) {
        if (t[i]) {
          n = this.rollNode.children[i];
          var c;
          var u = this.rollTopIndex[i];
          var d = n.getChildByName(u.toString());
          (c = t[i]).y = d.y + $MJHL2_config.MJHL2_config.gh;
          c.zIndex = d.zIndex - 1;
          var h = c.getComponent($MJHL2_item.MJHL2_item);
          if (++u > n.childrenCount - 1) {
            u = 0;
            if (!this.rollStopIndex[i]) {
              this.rollCircle[i]++;
              this.rollCircle[i] >= this.rollTotalCircle[i] && (this.rollStopIndex[i] = true);
            }
          }
          this.rollTopIndex[i] = u;
          if (this.rollStopIndex[i] && u >= 0 && u < $MJHL2_config.MJHL2_config.h + this.testServer.showOther) {
            var p = this.testServer.resultMap[this.resultStep][i][u];
            if (i > o) {
              if (this.isFree && 2 == i) {
                h.randomTypeGold();
              } else {
                h.randomType();
              }
            } else {
              h.setType(p);
            }
          } else if (this.isFree && 2 == i) {
            h.randomTypeGold();
          } else {
            h.randomType();
          }
        }
      }
      for (i = 0; i < this.rollOnSpeed.length; ++i) {
        if (this.rollOnSpeed[i]) {
          this.rollMoveSpeed[i] -= this.offSpeed;
          this.rollMoveSpeed[i] < 6 && (this.rollMoveSpeed[i] = 6);
        }
      }
    }
    this.updateBtnState();
    this.updateSoundEffect(e);
    this.checkQuickStop();
    this.updateMouseOnRoll();
  };
  _ctor.prototype.itemShake = function (e) {
    for (var t = 0; t < $MJHL2_config.MJHL2_config.w; ++t) {
      var o = this.rollNode.children[t];
      var i = this.resultNode.children[t];
      for (var n = 0; n < this.lineCount; ++n) {
        var r = o.getChildByName(n.toString());
        var a = i.getChildByName(n.toString());
        if (r.active) {
          var l = r.getComponent($MJHL2_item.MJHL2_item);
          if (e) {
            l.shakeStart();
          } else {
            l.shakeStop();
          }
        }
        if (a.active) {
          l = a.getComponent($MJHL2_item.MJHL2_item);
          if (e) {
            l.shakeStart();
          } else {
            l.shakeStop();
          }
        }
      }
    }
  };
  _ctor.prototype.checkQuickStop = function () {
    this.onPlayLongAnim || this.needQuickStop && this.allOnRoll && this.curGameState == s.roll && this.quickStop();
  };
  _ctor.prototype.showFreeView = function (e) {
    var t = this;
    gAudio.playMusic("sound/bgm_bonus_loop", S);
    gAudio.playSound("sound/1/getfree", S);
    this.freeView.active = true;
    this.freeView.opacity = 0;
    var o = cc.fadeTo(.5, 255);
    var i = this.freeView.getChildByName("sure");
    i.active = false;
    var n = this.freeView.getChildByName("btn_anim");
    n.active = false;
    n.scale = 1;
    var r = cc.callFunc(function () {
      n.active = true;
      i.active = true;
      var o = n.getComponent(sp.Skeleton);
      o.setAnimation(0, "star_button", false);
      o.setCompleteListener(function () {
        var e = 0;
        o.setCompleteListener(null);
        o.setCompleteListener(function () {
          if (++e >= 5) {
            o.setCompleteListener(null);
            t.freeSureBtnCall();
          }
        });
        o.setAnimation(0, "loop_button", true);
      });
      t.freeBottomCount.active = true;
      t.freeBottomCount.getChildByName("count").getComponent(cc.Label).string = e.toString();
      t.freeTopPar.node.active = true;
      t.freeTopPar.setAnimation(0, "mf_sxtx", true);
      t.freeBottomCount.getChildByName("count").active = true;
      t.freeBottomCount.getChildByName("remaining_fs").active = true;
      t.freeBottomCount.getChildByName("last_fs").active = false;
      t.rollBtn.node.active = false;
      t.autoBtn.node.active = false;
      t.optBtns.active = false;
      t.goldInfo.getChildByName("bet").y = 23;
      t.goldInfo.getChildByName("reward").y = 23;
      t.goldInfo.getChildByName("gold").y = 23;
      t.setBgType("free");
    });
    var a = cc.sequence(o, r);
    this.freeView.stopAllActions();
    this.freeView.runAction(a);
    var l = this.freeView.getChildByName("bl_icon");
    l.scale = .2;
    var c = cc.scaleTo(.23, 1.3);
    var s = cc.scaleTo(.12, .78);
    var u = cc.scaleTo(.12, 1);
    l.stopAllActions();
    l.runAction(cc.sequence(c, s, u));
    (l = this.freeView.getChildByName("count")).scale = .1;
    c = cc.scaleTo(.23, 1.3);
    s = cc.scaleTo(.12, .78);
    u = cc.scaleTo(.12, 1);
    l.stopAllActions();
    l.runAction(cc.sequence(c, s, u));
    (l = this.freeView.getChildByName("freespin_won")).scale = .1;
    c = cc.scaleTo(.28, 1.38);
    s = cc.scaleTo(.12, .78);
    u = cc.scaleTo(.12, 1);
    l.stopAllActions();
    l.runAction(cc.sequence(c, s, u));
    this.freeView.getChildByName("bg_anim").getComponent(sp.Skeleton).setAnimation(0, "mf_xzjj", false);
    this.freeView.getChildByName("count").getComponent(cc.Label).string = e.toString();
  };
  _ctor.prototype.setBgType = function (e) {
    var t = "free" == e;
    var o = this.node.getChildByName("mul_info");
    (o = o.getChildByName("long")).getChildByName("long").active = !t;
    o.getChildByName("long1").active = !t;
    o.getChildByName("long_free").active = t;
    o.getChildByName("long1_free").active = t;
    (o = this.node.getChildByName("top")).getChildByName("main_top_a").active = !t;
    o.getChildByName("main_top_a_free").active = t;
    this.node.getChildByName("bottom_bg").active = !t;
    this.node.getChildByName("bottom_bg_free").active = t;
    (o = this.node.getChildByName("mid")).getChildByName("bg").active = !t;
    o.getChildByName("bg_free").active = t;
    (o = this.node.getChildByName("top")).getChildByName("normalbg").active = !t;
    o.getChildByName("freebg").active = t;
    (o = this.node.getChildByName("bottom_tip")).getChildByName("tip").getChildByName("bg1").active = !t;
    o.getChildByName("tip").getChildByName("bg2").active = t;
    o.getChildByName("tip").getChildByName("icon1").active = !t;
    o.getChildByName("tip").getChildByName("icon2").active = t;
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
      gAudio.playSound("sound/1/free_begin_sure", S);
      this.onFreeFade = true;
      var t = this.freeView.getChildByName("btn_anim");
      var o = t.getComponent(sp.Skeleton);
      o.setAnimation(0, "star_button_click", false);
      o.setCompleteListener(function () {
        var i = cc.scaleTo(.2, 0);
        t.runAction(i);
        var n = cc.fadeTo(.5, 0);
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
        e.freeView.runAction(cc.sequence(n, r));
        o.setCompleteListener(null);
      });
    }
  };
  _ctor.prototype.resultSureBtnCall = function () {
    var e = this;
    if (!this.onResultFade) {
      this.onResultFade = true;
      var t = this.freeResult.getChildByName("btn_anim");
      var o = this.freeResult.getChildByName("bg_anim1").getComponent(sp.Skeleton);
      o.setAnimation(0, "winfree_button", false);
      gAudio.playSound("sound/1/free_result_sure", S);
      (o = t.getComponent(sp.Skeleton)).setAnimation(0, "anniu_end", false);
      o.setCompleteListener(function () {
        var t = cc.fadeTo(.5, 0);
        var i = cc.callFunc(function () {
          e.freeResult.active = false;
          e.onResultFade = false;
          e.firstFree = false;
          e.isFree = false;
          e.freeCount = 0;
          if (e.autoCount > 0) {
            e.enableAutoBtnAnim(true);
            e.isAutoRoll = true;
            e.autoCount--;
            e.autoBtn.node.children[0].getComponent(cc.Label).string = e.autoCount.toString();
            e.rollBegin();
          }
        });
        e.freeResult.stopAllActions();
        e.freeResult.runAction(cc.sequence(t, i));
        o.setCompleteListener(null);
      });
    }
  };
  _ctor.prototype.setResult = function (e) {
    undefined === e && (e = true);
    var t = this.testServer;
    var o = t.resultMap[this.resultStep];
    for (var i = 0; i < $MJHL2_config.MJHL2_config.w; ++i) {
      var n = this.rollNode.children[i];
      var r = this.resultNode.children[i];
      for (var a = 0; a < $MJHL2_config.MJHL2_config.h + t.showOther; ++a) {
        var l = n.getChildByName(a.toString());
        l.zIndex = this.lineCount - a - 1;
        var c = o[i][a];
        var s = l.getComponent($MJHL2_item.MJHL2_item);
        s.setType(c);
        e && a > 0 && a < $MJHL2_config.MJHL2_config.h + t.showOther - 1 && s.playHuDownAnim();
        r.getChildByName(a.toString()).getComponent($MJHL2_item.MJHL2_item).setType(c);
      }
    }
  };
  _ctor.prototype.enableResultNode = function (e) {
    for (var t = 0; t < $MJHL2_config.MJHL2_config.w; ++t) {
      var o = this.resultNode.children[t];
      for (var i = 0; i < this.lineCount; ++i) {
        o.getChildByName(i.toString()).active = e;
      }
    }
  };
  _ctor.prototype.enableRollNode = function (e) {
    for (var t = 0; t < $MJHL2_config.MJHL2_config.w; ++t) {
      var o = this.rollNode.children[t];
      for (var i = 0; i < this.lineCount; ++i) {
        var n = o.getChildByName(i.toString());
        n.active = e;
        var r = n.getComponent($MJHL2_item.MJHL2_item);
        e && r.cardType == $MJHL2_config.MJHL2_config.item_type.free && r.setType($MJHL2_config.MJHL2_config.item_type.free);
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
    this.node.stopAllActions();
    this.btnState = u.gray;
    var o = cc.delayTime(this.testServer.removeMap.length > 0 ? .2 : 0);
    var i = cc.callFunc(function () {
      e.checkRemove(e.resultStep, function () {
        cc.log("所有消除完成！");
        e.showResult();
      });
    });
    this.node.runAction(cc.sequence(o, i));
  };
  _ctor.prototype.showResult = function () {
    var e = this;
    this.curGameState = s.result;
    var t = function () {
      e.resetTopMulAnim();
      e.curLevel = 1;
      e.testServer.clear();
      if (e.firstFree) {
        console.log("------：：第一次中免费");
        e.showFirstFreeHuAnim(function () {
          e.freeTotalGet = 0;
          e.setGoldNum(c.get, e.freeTotalGet, false);
          e.showFreeView(e.freeCount);
        });
      } else if (e.isFree) {
        if (e.freeCount > 0) {
          console.log("------：：免费继续");
          e.curGameState = s.ready;
          e.fMulIndex = 0;
          e.setTopMul(e.fMulIndex);
          e.freeCount--;
          e.setFreeTime(e.freeCount);
          e.rollBegin();
        } else {
          console.log("------：：免费结算");
          e.scheduleOnce(function () {
            e.showFreeResult(e.freeTotalGet);
          }, .5);
        }
      } else {
        e.curGameState = s.ready;
        if (e.autoCount > 0) {
          console.log("------：：自动");
          e.resetTopMulAll();
          e.autoCount--;
          e.autoBtn.node.children[0].getComponent(cc.Label).string = e.autoCount.toString();
          e.rollBegin();
        } else {
          console.log("------：：等待");
          e.btnState = u.idle;
          e.rollBtn.interactable = true;
          if (e.autoBtn.node.active) {
            e.isAutoRoll = false;
            e.autoStopClick();
          }
        }
      }
    };
    this.isFree && (this.canPlayFreeLong = this.testServer.removeMap.length > 0);
    this.myGold = this.testServer.curResult.user_gold;
    this.setGoldNum(c.bag, this.testServer.curResult.user_gold);
    var o = this.testServer.curResult;
    var i = 0;
    this.isFree && o.freeNum > this.freeCount && (i = o.freeNum - this.freeCount);
    if (o.freeNum > 0 && !this.isFree) {
      this.isFree = true;
      this.firstFree || (this.firstFree = true);
    }
    var n = this.freeCount;
    this.freeCount = o.freeNum;
    console.log("免费信息:", n, i, o.freeNum);
    var r = this.testServer.getTotalWin(this.resultStep);
    if (r > 0) {
      this.playWinAnimPop(r, function () {
        gAudio.resumeMusic();
        e.showWinCount("total", r);
        if (i > 0) {
          e.showFreeAgain(n, i, function () {
            t();
          });
        } else {
          var o = .3;
          e.winGoldAnim.getChildByName("bg").active && (o = 1.1);
          e.scheduleOnce(t, o);
        }
      });
    } else if (i > 0) {
      this.showFreeAgain(n, i, function () {
        t();
      });
    } else {
      var a = 0;
      this.isSpeed && !this.isFree && (a = .4);
      this.scheduleOnce(t, a);
    }
  };
  _ctor.prototype.showFirstFreeHuAnim = function (e) {
    for (var t = 0; t < $MJHL2_config.MJHL2_config.w; ++t) {
      var o = this.rollNode.children[t];
      for (var i = 0; i < this.lineCount; ++i) {
        var n = o.getChildByName(i.toString()).getComponent($MJHL2_item.MJHL2_item);
        n.cardType == $MJHL2_config.MJHL2_config.item_type.free && n.playHuDownAnim();
      }
    }
    gAudio.playSound("sound/2/mjhl", S);
    this.scheduleOnce(function () {
      e();
    }, 1.5);
  };
  _ctor.prototype.playWinAnimPop = function (e, t) {
    gAudio.pauseMusic();
    this.bigWinView.getComponent($MJHL2_BigWin.MJHL2_BigWin).endListener = t;
    var o = this.testServer.goldRate;
    this.bigWinView.getComponent($MJHL2_BigWin.MJHL2_BigWin).play(e / o, this.curBet / o);
  };
  _ctor.prototype.enableSpeedMask = function (e, t) {
    var o = this;
    var i = function (e) {
      var i = o.speedMask.children[e];
      i.stopAllActions();
      if (t) {
        i.active = true;
        i.opacity = 0;
        var n = cc.fadeTo(.25, 160);
        i.runAction(n);
      } else if (i.active) {
        i.opacity = 160;
        n = cc.fadeTo(.35, 0);
        var r = cc.callFunc(function () {
          i.active = false;
        });
        i.runAction(cc.sequence(n, r));
      }
    };
    if (-1 != e) {
      i(e);
    } else {
      for (var n = 0; n < this.speedMask.childrenCount; ++n) {
        i(n);
      }
    }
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
  _ctor.prototype.checkRemove = function (e, t) {
    var o = this;
    var i = this.testServer.removeMap[e];
    if (!i) {
      return t();
    }
    var n = this.isSpeed && !this.isFree;
    this.enableRewardMask(true);
    $MJHL2_config.MJHL2_config.h;
    this.testServer.showOther;
    var r = [];
    var a = [];
    var l = [];
    var s = [];
    for (var u = 0; u < $MJHL2_config.MJHL2_config.w; ++u) {
      var d = 0;
      a.push({
        line: u,
        height: 0
      });
      for (var h = 0; h < this.lineCount; ++h) {
        var p = i[u][h];
        if (Boolean(p)) {
          p <= 11 && s.push(p);
          var g = this.rollNode.children[u].getChildByName(h.toString());
          var v = g.getComponent($MJHL2_item.MJHL2_item);
          var y = this.resultNode.children[u].getChildByName(h.toString());
          var _ = y.getComponent($MJHL2_item.MJHL2_item);
          g.active = false;
          y.active = true;
          _.setType(v.cardType);
          _.setGold(v.isGold);
          var C = {
            result: _,
            roll: v,
            x: u,
            y: h,
            sort: d
          };
          r.push(C);
          if (!v.isGold) {
            d++;
            h > a[u].height && (a[u].height = h);
          }
        }
      }
      l.push(d);
    }
    var b;
    var B;
    var M;
    var A = Array.from(new Set(s));
    s = A;
    a.sort(function (e, t) {
      return t.line - e.line;
    });
    b = function () {
      var e = cc.delayTime(0);
      var t = cc.callFunc(function () {
        gAudio.playSound("sound/1/remove_gold", S);
        gAudio.playSound("1/remove_down", S);
        var e = function (e) {
          var t = r[e].result;
          t.playRewardAnim(2, function () {
            t.node.active = false;
            var i = r[e].roll;
            if (i.isGold) {
              i.reset();
              i.setType($MJHL2_config.MJHL2_config.item_type.baida);
            } else {
              var n = r[e].sort;
              var a = (o.lineCount + n) * $MJHL2_config.MJHL2_config.gh + $MJHL2_config.MJHL2_config.gh / 2;
              i.node.y = a;
              i.node.zIndex = -n - 1;
              var c = o.testServer.resultMap[o.resultStep + 1];
              var s = r[e].x;
              var u = c[s][o.lineCount - l[s] + n];
              i.reset();
              i.setType(u);
            }
            i.node.active = true;
            e == r.length - 1 && B();
          });
          t.playRemoveAnim(function () {});
        };
        for (var t = 0; t < r.length; ++t) {
          e(t);
        }
      });
      o.node.stopAllActions();
      o.node.runAction(cc.sequence(e, t));
    };
    B = function () {
      o.addTopMul();
      var e = o.isFree ? o.fMulIndex : o.nMulIndex;
      gAudio.playSound("sound/1/bei" + (e + 1) + "gold", S);
      o.setTopMul(e);
      o.playTopMulAnim(e);
      o.node.stopAllActions();
      M();
    };
    M = function () {
      var e = [];
      var r = [];
      var l = 0;
      for (var c = 0; c < $MJHL2_config.MJHL2_config.w; ++c) {
        var s = [];
        var u = [];
        var d = 0;
        for (var h = 0; h < o.lineCount; ++h) {
          var p = i[c][h];
          var g = Boolean(p);
          s.push(d);
          if (g) {
            o.rollNode.children[c].getChildByName(h.toString()).getComponent($MJHL2_item.MJHL2_item);
            if (!o.resultNode.children[c].getChildByName(h.toString()).getComponent($MJHL2_item.MJHL2_item).isGold) {
              u.push({
                x: c,
                y: h
              });
              d++;
            }
          }
        }
        d > l && (l = d);
        e.push(s);
        r.push(d);
        for (var v = 0; v < u.length; ++v) {
          var y = u[v];
          e[y.x][y.y] = d;
        }
      }
      var _ = 0;
      var C = n ? .03 : .07;
      var b = n ? .07 : .1;
      var B = n ? .07 : .1;
      var M = n ? .07 : .1;
      var A = n ? .07 : .1;
      var w = function (t) {
        var n = a[t];
        var l = e[n.line];
        var c = o.rollNode.children[n.line];
        if (r[n.line] > 0) {
          var s = cc.delayTime(_ * C);
          var u = cc.callFunc(function () {
            for (var e = 0; e < l.length; ++e) {
              var t = c.getChildByName(e.toString());
              var r = l[e];
              if (r > 0) {
                var a = r * b;
                var s = r * $MJHL2_config.MJHL2_config.gh;
                var u = [cc.moveBy(a, 0, -s).easing(cc.easeIn(1.2)), cc.moveBy(B, 0, 20), cc.moveBy(M, 0, -20), cc.callFunc(function () {})];
                var d = i[n.line][e];
                var h = Boolean(d);
                var p = t.getComponent($MJHL2_item.MJHL2_item);
                var g = o.resultNode.children[n.line].getChildByName(e.toString()).getComponent($MJHL2_item.MJHL2_item).isGold;
                if (h && !g) {
                  var v = cc.delayTime(A);
                  u.unshift(v);
                }
                if ((d || e > $MJHL2_config.MJHL2_config.h) && p.cardType == $MJHL2_config.MJHL2_config.item_type.free) {
                  gAudio.playSound("sound/1/hu_down", S);
                  p.playHuDownAnim();
                }
                t.runAction(cc.sequence(u));
              }
            }
          });
          var d = cc.sequence(s, u);
          c.runAction(d);
          _++;
        }
      };
      for (c = 0; c < a.length; ++c) {
        w(c);
      }
      var L = _ * C + l * M + B + M + A;
      var N = cc.delayTime(L);
      var H = cc.callFunc(function () {
        o.resultStep++;
        o.resetRoll();
        o.setResult(false);
        o.checkRemove(o.resultStep, t);
      });
      o.node.stopAllActions();
      o.node.runAction(cc.sequence(N, H));
    };
    (function (e) {
      var t = n ? .01 : .05;
      var i = function (i) {
        var n = r[i].result;
        var a = cc.delayTime(i * t);
        var l = cc.callFunc(function () {
          n.playRewardAnim(1, function () {
            if (i == r.length - 1) {
              o.enableRewardMask(false);
              e && e();
            }
          });
        });
        var c = cc.sequence(a, l);
        n.node.runAction(c);
      };
      for (var a = 0; a < r.length; ++a) {
        i(a);
      }
      var l = o.testServer.curWin[o.resultStep];
      o.myGold += l;
      o.setGoldNum(c.bag, o.myGold, true);
      gAudio.playSound("sound/1/gold", S);
      o.showWinCount("cur", o.testServer.curWin[o.resultStep]);
      if (o.isFree) {
        o.freeTotalGet += o.testServer.curWin[o.resultStep];
        o.setGoldNum(c.get, o.freeTotalGet, true);
      } else {
        o.setGoldNum(c.get, o.testServer.getTotalWin(o.resultStep), true);
      }
      gAudio.playSound("sound/1/reward1", S);
      if (s.length <= 2) {
        gAudio.playSound($MJHL2_config.MJHL2_config.item_sound[s[0]], S);
        o.scheduleOnce(function () {
          gAudio.playSound($MJHL2_config.MJHL2_config.item_sound[s[1]], S);
        }, .2);
      } else {
        var u = 1 == gHelper.random(1, 2);
        gAudio.playSound(u ? "sound/2/quanzhong_nan" : "sound/2/quanzhong", S);
      }
    })(b);
  };
  _ctor.prototype.showFreeResult = function (e) {
    var t = this;
    gAudio.playMusic("sound/bgm_mg", S);
    this.freeResult.active = true;
    this.freeResult.opacity = 0;
    if (e > 0) {
      var o = cc.fadeTo(.3, 255);
      var i = this.freeResult.getChildByName("sure");
      i.active = false;
      var n = this.freeResult.getChildByName("btn_anim");
      n.active = false;
      var r = cc.callFunc(function () {
        gAudio.playSound("sound/1/freeresult1", S);
        i.active = true;
        (c = n.getComponent(sp.Skeleton)).setAnimation(0, "anniu_start", false);
        c.setCompleteListener(function () {
          var o = 0;
          c.setCompleteListener(null);
          c.setCompleteListener(function () {
            if (++o >= 3) {
              c.setCompleteListener(null);
              t.resultSureBtnCall(e);
            }
          });
          c.setAnimation(0, "anniu_loop", true);
        });
        t.freeBottomCount.active = false;
        t.freeTopPar.node.active = false;
        t.freeBottomCount.getChildByName("count").active = false;
        t.freeBottomCount.getChildByName("remaining_fs").active = false;
        t.freeBottomCount.getChildByName("last_fs").active = false;
        t.rollBtn.node.active = true;
        t.isAutoRoll && (t.autoBtn.node.active = true);
        t.curGameState = s.ready;
        t.rollBtn.interactable = true;
        t.btnState = u.idle;
        t.setOptBtnEnable(true);
        t.optBtns.active = true;
        t.goldInfo.getChildByName("bet").y = 195;
        t.goldInfo.getChildByName("reward").y = 195;
        t.goldInfo.getChildByName("gold").y = 195;
        t.setBgType("normal");
        t.freeResult.getChildByName("count").getComponent(cc.Label).string = "0.00";
        var o = t.freeResult.getChildByName("count").getComponent($GoldRoll.GoldRoll);
        o.play(0, e / t.testServer.goldRate, 2);
        o.endCall = function () {
          n.active = true;
          n.scale = 0;
          n.runAction(cc.scaleTo(.3, 1).easing(cc.easeBackOut()));
          gAudio.playSound("sound/1/freeresult2", S);
        };
      });
      var a = cc.sequence(o, r);
      this.freeResult.stopAllActions();
      this.freeResult.runAction(a);
      var l = this.freeResult.getChildByName("bg_anim");
      var c = l.getComponent(sp.Skeleton);
      c.setAnimation(0, "bg", true);
      l = this.freeResult.getChildByName("bg_anim1");
      (c = l.getComponent(sp.Skeleton)).setAnimation(0, "winfree_button", false);
      this.resetTopMulAll();
    } else {
      this.resetTopMulAll();
      this.freeBottomCount.active = false;
      this.freeTopPar.node.active = false;
      this.freeBottomCount.getChildByName("count").active = false;
      this.freeBottomCount.getChildByName("remaining_fs").active = false;
      this.freeBottomCount.getChildByName("last_fs").active = false;
      this.rollBtn.node.active = true;
      this.isAutoRoll && (this.autoBtn.node.active = true);
      this.curGameState = s.ready;
      this.rollBtn.interactable = true;
      this.btnState = u.idle;
      this.setOptBtnEnable(true);
      this.optBtns.active = true;
      this.goldInfo.getChildByName("bet").y = 195;
      this.goldInfo.getChildByName("reward").y = 195;
      this.goldInfo.getChildByName("gold").y = 195;
      this.resultSureBtnCall(e);
      this.setBgType("normal");
    }
  };
  _ctor.prototype.resetTopMulAll = function () {
    this.nMulView.active = true;
    this.fMulView.active = false;
    this.nMulIndex = 0;
    this.fMulIndex = 0;
    this.setTopMul(this.nMulIndex);
    this.freeTopBg.active = false;
    this.resetTopMulAnim();
    for (var e = 0; e < this.fMulView.childrenCount; ++e) {
      this.fMulView.children[e].active = false;
      this.nMulView.children[e].active = true;
    }
  };
  _ctor.prototype.playMidTips = function () {
    var e;
    var t = this;
    for (var o = 0; o < this.midTips.childrenCount; ++o) {
      var i = this.midTips.children[o];
      i.active = false;
      i.stopAllActions();
      if (this.tipShowIndexArr[this.midTipShowIndex] == o) {
        i.active = true;
        e = i;
      }
    }
    var n = e.getBoundingBox().width;
    var r = e.parent.getBoundingBox().width;
    if (n < r) {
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
      e.x = 25;
      var a = cc.delayTime(2);
      var l = cc.moveTo(n / r * 6, cc.v2(-n - 20, -2.5));
      var c = cc.callFunc(function () {
        t.midTipShowIndex++;
        if (t.midTipShowIndex >= t.midTips.childrenCount) {
          t.midTipShowIndex = 0;
          t.randomTipShowIndex();
        }
        t.playMidTips();
      });
      e.runAction(cc.sequence(a, l, c));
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
    this.testServer;
    switch (t) {
      case "start":
        this.resetTopMulAll();
        this.rollBegin();
        break;
      case "speed":
        gAudio.playSound("sound/menu_icon_press");
        this.isSpeed = !this.isSpeed;
        var i = this.isSpeed ? "已开启" : "已关闭";
        this.showTips("极速旋转" + i, "speed");
        this.setSpeedBtnState();
        break;
      case "sub_bet":
        if (this.isAutoRoll) {
          break;
        }
        this.curBet = this.testServer.getNextBet(this.curBet, false);
        this.setGoldNum(c.bet, this.curBet);
        this.goldScaleAnim(this.goldInfo.getChildByName("bet").getChildByName("num"), this.curBet);
        this.testServer.curBetStage <= 0 && this.showTips("最小投注");
        break;
      case "add_bet":
        if (this.isAutoRoll || this.isFree) {
          break;
        }
        this.curBet = this.testServer.getNextBet(this.curBet, true);
        this.setGoldNum(c.bet, this.curBet);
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
          color: $MJHL2_config.MJHL2_config.theme_color,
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
          color: $MJHL2_config.MJHL2_config.theme_color
        });
        break;
      case "show_menu":
        gAudio.playSound("sound/menu_icon_press");
        this.showBtns("menu");
        break;
      case "quit":
        gAudio.playSound("sound/menu_icon_press");
        gUI.showLayer(gConfig.layer.quit_game, $MJHL2_config.MJHL2_config.theme_color);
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
          color: $MJHL2_config.MJHL2_config.theme_color,
          sure: function (e) {
            o.curBet = e.total;
            o.setGoldNum(c.bet, e.total);
            o.goldScaleAnim(o.goldInfo.getChildByName("bet").getChildByName("num"));
          }
        });
        break;
      case "sound":
        gAudio.playSound("sound/menu_icon_press");
        var n = gAudio.getMusicVolume();
        var r = Boolean(n);
        gAudio.setMusicVolume(r ? 0 : 1);
        gAudio.setSoundVolume(r ? 0 : 1);
        var a = gAudio.getMusicVolume() > 0 ? "sound" : "ic_soundoff";
        gHelper.loadPic("texture/common/icons/" + a, this.menuBtns.getChildByName("sound").getChildByName("btn"));
        break;
      case "odds":
        gAudio.playSound("sound/menu_icon_press");
        var l = [];
        for (var u = 1; u <= 4; ++u) {
          l.push("image/odds/rule" + u);
        }
        gUI.showLayer(gConfig.layer.odds, {
          color: $MJHL2_config.MJHL2_config.theme_color,
          game: S,
          pics: l
        });
        break;
      case "rule":
        gAudio.playSound("sound/menu_icon_press");
        var d = [];
        for (u = 1; u <= 4; ++u) {
          d.push("image/rule/rule" + u);
        }
        gUI.showLayer(gConfig.layer.rule, {
          color: $MJHL2_config.MJHL2_config.theme_color,
          game: S,
          pics: d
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
          color: $MJHL2_config.MJHL2_config.theme_color,
          newMap: this.newRecordMap.bind(this),
          newItem: this.newRecordItem.bind(this),
          freeType: $MJHL2_config.MJHL2_config.item_type.free,
          mulConfig: $MJHL2_config.MJHL2_config.item_mul
        });
        break;
      case "close_menu":
        gAudio.playSound("sound/menu_icon_press");
        this.showBtns("opt");
    }
  };
  _ctor.prototype.newRecordMap = function (e) {
    var t = cc.instantiate(this.recordMap);
    t.getComponent($MJHL2_recordMap.MJHL2_recordMap).init(e);
    return t;
  };
  _ctor.prototype.newRecordItem = function (e) {
    var t = cc.instantiate(this.recordItem);
    t.getComponent($MJHL2_recordItem.MJHL2_recordItem).setType(e);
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
        e.rollBtn.node.active = true;
        e.rollBtn.interactable = true;
        e.curGameState == s.ready && (e.btnState = u.idle);
      });
      this.enableAutoBtnAnim(false);
      this.isAutoFade = true;
      this.autoBtn.node.stopAllActions();
      this.autoBtn.node.runAction(cc.sequence(t, o));
    }
  };
  _ctor.prototype.showBtns = function (e, t) {
    var o = this;
    undefined === t && (t = true);
    if (!this.onBtnAction) {
      var i = "opt" == e;
      this.rollBtn.node.active = i;
      this.soundSmallTip.active = i && gAudio.getMusicVolume() <= 0;
      if (!t) {
        this.optBtns.active = i;
        return void (this.menuBtns.active = !i);
      }
      this.onBtnAction = true;
      this.optBtns.active = true;
      this.menuBtns.active = true;
      this.btnAction(i ? "show" : "fade", this.optBtns);
      this.btnAction(i ? "fade" : "show", this.menuBtns, function () {
        o.onBtnAction = false;
      });
    }
  };
  _ctor.prototype.btnAction = function (e, t, o) {
    var i = function (i) {
      var n = t.children[i];
      n.active = true;
      var r = n.pre_y;
      isNaN(Number(r)) && (r = n.pre_y = n.y);
      var a = "show" == e;
      var l = a ? -150 : 150;
      n.y = a ? r + l : r;
      n.opacity = a ? 0 : 255;
      var c = cc.moveTo(.17, cc.v2(n.x, n.y - l));
      var s = cc.fadeTo(.17, a ? 255 : 0);
      var u = cc.spawn(c, s);
      var d = cc.callFunc(function () {
        n.active = a;
        i == t.childrenCount - 1 && o && o();
      });
      var h = cc.sequence(u, d);
      n.runAction(h);
    };
    for (var n = 0; n < t.childrenCount; ++n) {
      i(n);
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
    var i = "";
    if (e == c.bag) {
      i = "gold";
    } else if (e == c.bet) {
      i = "bet";
    } else {
      e == c.get && (i = "reward");
    }
    var n = this.goldInfo.getChildByName(i).getChildByName("num").getComponent(cc.Label);
    if (o) {
      var r = n.node.getComponent($GoldRoll.GoldRoll);
      if (r) {
        r.play(n.string, t, .5);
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
    var i = o.sub;
    var n = this.optBtns.getChildByName("sub");
    var r = n.getChildByName("btn").getComponent(cc.Button);
    r.node.color = i.color;
    r.normalColor = i.normal;
    r.pressedColor = i.press;
    r.hoverColor = i.hover;
    r.disabledColor = i.disable;
    for (var a = 0; a < r.node.childrenCount; ++a) {
      r.node.children[a].color = i.color;
    }
    i = o.add;
    (r = (n = this.optBtns.getChildByName("add")).getChildByName("btn").getComponent(cc.Button)).node.color = i.color;
    r.normalColor = i.normal;
    r.pressedColor = i.press;
    r.hoverColor = i.hover;
    r.disabledColor = i.disable;
    for (a = 0; a < r.node.childrenCount; ++a) {
      r.node.children[a].color = i.color;
    }
    i = o.menu;
    (r = (n = this.optBtns.getChildByName("menu")).getChildByName("btn").getComponent(cc.Button)).node.color = i.color;
    r.normalColor = i.normal;
    r.pressedColor = i.press;
    r.hoverColor = i.hover;
    r.disabledColor = i.disable;
    for (a = 0; a < r.node.childrenCount; ++a) {
      r.node.children[a].color = i.color;
    }
    i = o.auto;
    (r = (n = this.optBtns.getChildByName("auto")).getChildByName("btn").getComponent(cc.Button)).node.color = e;
    for (a = 0; a < r.node.childrenCount; ++a) {
      r.node.children[a].color = e;
    }
    i = o.speed;
    (r = (n = this.optBtns.getChildByName("speed")).getChildByName("btn").getComponent(cc.Button)).node.color = e;
    for (a = 0; a < r.node.childrenCount; ++a) {
      r.node.children[a].color = e;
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
    for (var c in l) {
      var s = l[c];
      var u = this.menuBtns.getChildByName(c).getChildByName("btn").getComponent(cc.Button);
      u.node.color = s.color;
      u.normalColor = s.normal;
      u.pressedColor = s.press;
      u.hoverColor = s.hover;
      u.disabledColor = s.disable;
    }
  };
  _ctor.prototype.showWinCount = function (e, t, o, i) {
    undefined === i && (i = true);
    t = (t / this.testServer.goldRate).toFixed(2);
    this.midTips.active = false;
    this.winCount.active = true;
    var n = this.winCount.getChildByName("cur_win");
    var r = this.winCount.getChildByName("total_win");
    n.active = "cur" == e;
    r.active = "total" == e;
    this.winCount.getChildByName("count").getComponent(cc.Label).string = gHelper.addThousand(t);
    if (i) {
      this.winGoldAnim.active = true;
      this.winGoldAnim.opacity = 255;
      var a = this.winGoldAnim.getChildByName("boom");
      var l = this.winGoldAnim.getChildByName("bg");
      if ("cur" == e) {
        var c = this.testServer.getTotalWin(this.resultStep);
        var s = 5 * this.curBet;
        l.opacity = 255;
        l.active = true;
        if (c >= s) {
          if (this.curLevel < 2) {
            this.curLevel = 2;
            l.getComponent(sp.Skeleton).setAnimation(0, "v2", false);
            l.y = -6;
          }
        } else {
          var u = "v1";
          this.isFree && (u = "mianfei_v1");
          l.getComponent(sp.Skeleton).setAnimation(0, u, false);
          l.y = 2;
        }
        a.active = true;
        a.opacity = 255;
        a.getComponent(sp.Skeleton).setAnimation(0, "com_shuzhi", false);
      } else if ("total" == e) {
        if (this.curLevel >= 2) {
          var d = l.getComponent(sp.Skeleton);
          d.setAnimation(0, "v3", false);
          l.y = -4;
          gAudio.playSound("sound/1/gold", S);
          d.setCompleteListener(function () {
            d.setCompleteListener(null);
            o && o(l);
          });
          var p = this.winCount.getChildByName("count").getComponent($GoldRoll.GoldRoll);
          p.play(0, t, 1);
          p.endCall = function () {
            gAudio.stopSound("sound/1/total_win");
            gAudio.playSound("sound/1/18", S);
          };
          gAudio.playSound("sound/1/total_win", S);
        } else {
          var f = "v1";
          this.isFree && (f = "mianfei_v1");
          l.getComponent(sp.Skeleton).setAnimation(0, f, false);
          l.y = 2;
        }
        a.active = true;
        a.opacity = 255;
        a.getComponent(sp.Skeleton).setAnimation(0, "com_shuzhi", false);
      }
    }
  };
  _ctor.prototype.setOptBtnEnable = function (e) {
    var t = ["sub", "add", "auto", "menu"];
    for (var o = 0; o < t.length; ++o) {
      var i = this.optBtns.getChildByName(t[o]).getChildByName("btn");
      i.getComponent(cc.Button).interactable != e && (i.getComponent(cc.Button).interactable = e);
      this.curBet <= this.testServer.betCount[0] && "sub" == t[o] && (i.getComponent(cc.Button).interactable = false);
      this.curBet >= this.testServer.betCount[this.testServer.betCount.length - 1] && "add" == t[o] && (i.getComponent(cc.Button).interactable = false);
      "auto" == t[o] && (this.optBtns.getChildByName(t[o]).getChildByName("btn").opacity = e ? 255 : 38.25);
      var n = i.getChildByName("max");
      n && (n.active = !i.getComponent(cc.Button).interactable);
    }
  };
  _ctor.prototype.readyAuto = function () {
    var e = this;
    this.setOptBtnEnable(false);
    this.autoBtn.node.active = true;
    this.rollBtn.interactable = false;
    this.autoBtn.node.opacity = 0;
    this.autoBtn.node.children[0].getComponent(cc.Label).string = this.autoCount.toString();
    var t = cc.fadeTo(.3, 255);
    var o = cc.delayTime(.3);
    var i = cc.callFunc(function () {
      e.enableAutoBtnAnim(true);
      e.isAutoRoll = true;
      e.resetTopMulAll();
      e.autoCount--;
      e.autoBtn.node.children[0].getComponent(cc.Label).string = e.autoCount.toString();
      e.rollBegin();
    });
    this.autoBtn.node.stopAllActions();
    this.autoBtn.node.runAction(cc.sequence(t, o, i));
  };
  _ctor.prototype.goldScaleAnim = function (e, t) {
    undefined === t && (t = 0);
    e.stopAllActions();
    var o = 1;
    if (t) {
      var i = this.betCountScale[t];
      i && (o += i);
    }
    o > 1.65 && (o = 1.65);
    var n = cc.scaleTo(.1, o);
    var r = cc.scaleTo(.1, .85);
    var a = cc.scaleTo(.1, 1).easing(cc.easeBounceInOut());
    e.runAction(cc.sequence(n, r, a));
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
    o.color = $MJHL2_config.MJHL2_config.theme_color;
    if (this.isSpeed) {
      o.active = true;
      var i = o.getComponent(sp.Skeleton);
      i.setAnimation(0, "com_but_jisu_star", false);
      i.setCompleteListener(function () {
        i.setCompleteListener(null);
        e.children[2].active = true;
        i.setAnimation(0, "com_but_jisu_loop", true);
      });
    }
  };
  _ctor.prototype.enableAutoBtnAnim = function (e) {
    var t = this.optBtns.getChildByName("auto").getChildByName("anim");
    t.active = e;
    t.color = $MJHL2_config.MJHL2_config.theme_color;
    t.getComponent(sp.Skeleton).setAnimation(0, "com_but_zidong", true);
  };
  _ctor.prototype.showTips = function (e, t) {
    var o = this;
    undefined === t && (t = "");
    var i = Boolean(t);
    var n = this.popTip.children[0];
    i && (e = " " + e);
    n.getChildByName("des").getComponent(cc.Label).string = e;
    var r = n.getChildByName("icon");
    r.active = i;
    if ("bag" == t) {
      gHelper.loadPic("texture/common/icons/wallet", r);
    } else if ("speed" == t) {
      var a = this.isSpeed ? "shandian" : "speed_off";
      gHelper.loadPic("texture/common/icons/" + a, r);
    }
    this.popTip.active = true;
    this.popTip.scale = 1.1;
    this.popTip.opacity = 255;
    var l = cc.scaleTo(.1, 1.25);
    var c = cc.scaleTo(.1, 1);
    var s = cc.delayTime(2);
    var u = cc.fadeTo(1, 0);
    var d = cc.callFunc(function () {
      o.popTip.active = false;
    });
    this.popTip.stopAllActions();
    this.popTip.runAction(cc.sequence(l, c, s, u, d));
  };
  _ctor.prototype.screenStopClick = function () {
    this.curGameState == s.roll && (this.needQuickStop = true);
  };
  _ctor.prototype.screenMulClick = function (e) {
    if (this.curGameState == s.ready && !this.isAutoRoll && !this.isFree) {
      var t = e.getLocationX();
      var o = e.getLocationY();
      var i = this.rollNode.convertToWorldSpaceAR(cc.v2(0, 0));
      var n = (cc.winSize.width - $MJHL2_config.MJHL2_config.gw * $MJHL2_config.MJHL2_config.w) / 2;
      if (!(o < i.y + $MJHL2_config.MJHL2_config.gh || o > i.y + $MJHL2_config.MJHL2_config.gh * ($MJHL2_config.MJHL2_config.h + 1) || t < n || t > cc.winSize.width - n)) {
        var r = Math.floor((t - n) / $MJHL2_config.MJHL2_config.gw);
        var a = r <= 2 ? "right" : "left";
        var l = 0;
        (r <= 0 || r >= $MJHL2_config.MJHL2_config.w - 1) && (l += $MJHL2_config.MJHL2_config.gh / 2);
        var c = Math.floor((o - i.y - l) / $MJHL2_config.MJHL2_config.gh);
        if (!(r <= 0 || r >= $MJHL2_config.MJHL2_config.w - 1) || !(c <= 0 || c > 4)) {
          var u = this.rollNode.children[r].getChildByName("" + c).getComponent($MJHL2_item.MJHL2_item);
          var d = u.cardType;
          var h = "info_";
          d != $MJHL2_config.MJHL2_config.item_type.free && d != $MJHL2_config.MJHL2_config.item_type.baida || (h = "hu_");
          h += a;
          var p = this.itemInfoView.getChildByName("bg");
          for (var g = 0; g < this.itemInfoView.childrenCount; ++g) {
            var v = this.itemInfoView.children[g];
            "bg" != v.name && "long" != v.name && (v.active = false);
          }
          if (!p.active) {
            p.active = true;
            p.opacity = 0;
            var y = cc.fadeTo(.15, 130);
            p.stopAllActions();
            p.runAction(y);
          }
          var _ = this.itemInfoView.getChildByName(h);
          _.active = true;
          if (d != $MJHL2_config.MJHL2_config.item_type.free && d != $MJHL2_config.MJHL2_config.item_type.baida) {
            var C = Object.keys($MJHL2_config.MJHL2_config.item_mul[d]);
            for (g = 0; g < C.length; ++g) {
              var b = C[g];
              _.getChildByName("count" + (C.length - g)).getComponent(cc.Label).string = b;
              _.getChildByName("mul" + (C.length - g)).getComponent(cc.Label).string = $MJHL2_config.MJHL2_config.item_mul[d][Number(b)];
            }
          } else {
            var B = _.children[0];
            var S = d == $MJHL2_config.MJHL2_config.item_type.free ? "3个夺宝符号可触发免费旋转" : "百搭符号可替代除夺宝符号外的所有符号";
            B.getComponent(cc.Label).string = S;
          }
          var M = _.getChildByName("card").getComponent($MJHL2_item.MJHL2_item);
          var A = "right" == a ? $MJHL2_config.MJHL2_config.gw / 2 + 12 : -$MJHL2_config.MJHL2_config.gw / 2 - 12;
          M.node.x = A;
          M.node.y = 0;
          M.reset();
          M.setType(d);
          M.setGold(u.isGold);
          A = "right" == a ? -12 : $MJHL2_config.MJHL2_config.gw + 12;
          var w = r * $MJHL2_config.MJHL2_config.gw + n + A;
          var L = (c + 1) * $MJHL2_config.MJHL2_config.gh + i.y - $MJHL2_config.MJHL2_config.gh / 2 + l;
          var N = this.itemInfoView.convertToNodeSpaceAR(cc.v2(w, L));
          _.x = N.x;
          _.y = N.y;
          var H = cc.fadeTo(.15, 255);
          _.opacity = 0;
          _.stopAllActions();
          _.runAction(H);
        }
      }
    }
  };
  _ctor.prototype.screenMulFade = function () {
    var e = function (e) {
      var o = t.itemInfoView.children[e];
      if ("long" != o.name) {
        var i = cc.fadeTo(.1, 0);
        var n = cc.callFunc(function () {
          o.active = false;
        });
        var r = cc.sequence(i, n);
        o.stopAllActions();
        o.runAction(r);
      }
    };
    var t = this;
    for (var o = 0; o < this.itemInfoView.childrenCount; ++o) {
      e(o);
    }
  };
  _ctor.prototype.showFreeAgain = function (e, t, o) {
    var i = this;
    this.freeAgain.active = true;
    this.freeAgain.opacity = 255;
    var n = this.freeAgain.getChildByName("bg");
    n.opacity = 0;
    n.stopAllActions();
    n.runAction(cc.fadeTo(.1, 116));
    this.freeAgain.getChildByName("anim").getComponent(sp.Skeleton).setAnimation(0, "win_1", false);
    var r = this.freeBottomCount.getChildByName("count");
    var a = .8 / t;
    var l = cc.delayTime(a);
    var c = cc.callFunc(function () {
      var o = r.getComponent(cc.Label).string;
      Number(o) < e + t && (r.getComponent(cc.Label).string = "" + (Number(o) + 1));
    });
    var s = cc.sequence(l, c);
    var u = cc.repeatForever(s);
    r.stopAllActions();
    r.runAction(u);
    this.freeAgain.getChildByName("anim1").getComponent(sp.Skeleton).setAnimation(0, "win_2", false);
    var d = this.freeAgain.getChildByName("win");
    d.scale = 0;
    d.getChildByName("count").getComponent(cc.Label).string = t;
    d.stopAllActions();
    l = cc.delayTime(.2);
    var h = cc.scaleTo(.3, 1);
    d.runAction(cc.sequence(l, h));
    l = cc.delayTime(2.3);
    var p = cc.fadeTo(.1, 0);
    c = cc.callFunc(function () {
      r.stopAllActions();
      i.freeAgain.active = false;
      o();
    });
    this.freeAgain.stopAllActions();
    this.freeAgain.runAction(cc.sequence(l, p, c));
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
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "fMulView", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "changeFreeLight", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeTopBg", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "freeTopPar", undefined);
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
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "freeLong", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeMajing", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeMajingMovePos", undefined);
  cc__decorate([ccp_property(cc.Prefab)], _ctor.prototype, "recordMap", undefined);
  cc__decorate([ccp_property(cc.Prefab)], _ctor.prototype, "recordItem", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($GameBase.GameBase);
exports.MJHL2_main = exp_MJHL2_main;