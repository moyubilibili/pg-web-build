var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SJNW_main = undefined;
var c;
var s;
var d;
var $Events = require("Events");
var $GoldRoll = require("GoldRoll");
var $GameBase = require("GameBase");
var $SJNW_BigWin = require("SJNW_BigWin");
var $SJNW_config = require("SJNW_config");
var $SJNW_data = require("SJNW_data");
var $SJNW_item = require("SJNW_item");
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
})(d || (d = {}));
var _ = $SJNW_config.SJNW_config.bundleName;
var exp_SJNW_main = function (e) {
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
    t.lineAnim = null;
    t.lineId = null;
    t.betDetail = null;
    t.women = null;
    t.beishuFrame = null;
    t.paoLiangNum1 = [];
    t.paoLiangNum2 = [];
    t.paoAnNum1 = [];
    t.paoAnNum2 = [];
    t.testServer = new $SJNW_data.SJNW_data();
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
    t.btnState = d.idle;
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
    t.onFreeSelect = false;
    t.isShake = false;
    t.freeTotalGet = 0;
    t.freeTotalCount = 0;
    t.shakeDelay = {
      cur: 0,
      max: 2.5
    };
    t.isSpeedBegin = false;
    t.betCountScale = {};
    t.womenState = "idle_01";
    t.freeSelGunagIndex = 0;
    t.womenIdleTime = {
      max: 5,
      cur: 0
    };
    t.mouseOnRoll = false;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    this.setThemeColor($SJNW_config.SJNW_config.theme_color);
  };
  _ctor.prototype.init = function () {
    var e = this;
    var t = this.testServer;
    this.testServer.initEvent();
    var o = t.first_map;
    this.lineCount = $SJNW_config.SJNW_config.h + t.showOther;
    this.createRollView(this.rollNode, o);
    this.createRollView(this.resultNode, o);
    this.setThemeColor($SJNW_config.SJNW_config.theme_color);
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
    this.freeResult.active = false;
    this.freeTotalCount = 0;
    this.midTips.active = true;
    this.winCount.active = false;
    this.autoBtn.node.active = false;
    this.popTip.active = false;
    this.freeAgain.active = false;
    this.randomTipShowIndex();
    this.playMidTips();
    this.resetLineNode();
    for (var i = 0; i < 4; i++) {
      this.paoLiangNum1[i].node.active = false;
      this.paoLiangNum2[i].node.active = false;
      this.paoAnNum1[i].node.active = false;
      this.paoAnNum2[i].node.active = false;
    }
    this.bigWinView = cc.instantiate(this.bigWinPrefab);
    this.bigWinView.parent = this.node;
    this.bigWinView.active = false;
    var n = gAudio.getMusicVolume() > 0;
    this.soundSmallTip.active = !n;
    var r = n ? "sound" : "ic_soundoff";
    gHelper.loadPic("texture/common/icons/" + r, this.menuBtns.getChildByName("sound").getChildByName("btn"));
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
    if (this.preData.free) {
      gAudio.playMusic("sound/bgm_fs", _);
    } else {
      gAudio.playMusic("sound/bgm_mg", _);
    }
    var e = this.testServer;
    this.preData.map && this.preData.map.length > 0 && e.initFirstMap(this.preData.map[this.preData.map.length - 1]);
    this.init();
    if (this.preData.free) {
      this.isFree = true;
      this.freeCount = this.preData.free;
      this.freeTotalCount = this.preData.all_free;
      this.freeBottomCount.active = true;
      this.freeBottomCount.getChildByName("count").getComponent(cc.Label).string = this.preData.free.toString();
      this.freeBottomCount.getChildByName("count").active = true;
      this.freeBottomCount.getChildByName("remaining_fs").active = true;
      this.freeBottomCount.getChildByName("last_fs").active = false;
      this.rollBtn.node.active = false;
      this.rollBtn.node.parent.getChildByName("shadow").active = false;
      this.autoBtn.node.active = false;
      this.optBtns.active = false;
      this.goldInfo.getChildByName("bet").y = -42;
      this.goldInfo.getChildByName("reward").y = -42;
      this.goldInfo.getChildByName("gold").y = -42;
      cc.find("bottom_bg/bottom2", this.node).active = true;
      cc.find("bottom_tip/info_free", this.node).active = true;
      cc.find("top/bg1", this.node).getComponent(sp.Skeleton).setAnimation(0, "mf-bg", true);
      this.setFreeTime(this.freeCount);
      var t = this.preData.win_double_arr;
      for (var o in this.testServer.stageConfig) {
        if (this.testServer.stageConfig[o][0] == t[0]) {
          this.testServer.satgeSel = Number(o);
          break;
        }
      }
      var i = this.testServer.stageConfig[this.testServer.satgeSel];
      for (var n = 0; n < i.length; ++n) {
        if (this.preData.bonusMultiple == i[n]) {
          this.fMulIndex = n;
          break;
        }
      }
      this.setTopMul(this.fMulIndex, true);
    } else {
      this.testServer.satgeSel = 1;
      this.setTopMul(this.nMulIndex, true);
    }
    this.initBetPanel();
  };
  _ctor.prototype.updateUserInfo = function (e) {
    console.log("更新玩家信息", e);
    this.myGold = gConfig.unlimitedGold ? 999999999 : e.gold;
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
      e.myGold = gConfig.unlimitedGold ? 999999999 : e.preData.gold;
      e.setGoldNum(c.bag, e.myGold);
      if (e.preData.free) {
        e.freeTotalGet = e.preData.all_score;
        e.setGoldNum(c.get, e.preData.all_score);
        setTimeout(function () {
          e.freeCount--;
          e.setFreeTime(e.freeCount);
          e.rollBegin();
        }, 1e3);
        e.setGoldNum(c.get, e.preData.all_score);
      } else {
        e.setGoldNum(c.get, 0);
      }
    });
  };
  _ctor.prototype.createRollView = function (e, t) {
    var o = $SJNW_config.SJNW_config;
    var i = -Math.floor(o.w / 2) * o.gw;
    var n = o.w % 2 == 0 ? o.gw / 2 : 0;
    for (var r = 0; r < o.w; ++r) {
      this.rollTopIndex[r] = this.lineCount - 1;
      this.rollStopIndex[r] = false;
      this.rollCircle[r] = 0;
      this.rollOnStop[r] = false;
      this.rollSpeedIndex[r] = false;
      this.rollOnSpeed[r] = false;
      this.rollMoveSpeed[r] = 57;
      this.rollTotalCircle[r] = 4;
      var l = new cc.Node(r.toString());
      l.parent = e;
      l.y = 0;
      l.x = i + r * o.gw + n;
      var a = this.speedMask.children[r];
      a || ((a = cc.instantiate(this.speedMask.children[0])).parent = this.speedMask);
      a.active = false;
      a.x = l.x;
      a.width = $SJNW_config.SJNW_config.gw;
      var c = (cc.winSize.width - $SJNW_config.SJNW_config.gw * $SJNW_config.SJNW_config.w) / 2;
      if (c > 0 && (0 == r || r == $SJNW_config.SJNW_config.w - 1)) {
        a.width = $SJNW_config.SJNW_config.gw + c;
        a.x -= 0 == r ? c / 2 : -c / 2;
      }
      var s = this.speedAnim.children[r];
      s || ((s = cc.instantiate(this.speedAnim.children[0])).parent = this.speedAnim);
      s.x = l.x - 6;
      s.active = false;
      for (var d = 0; d < this.lineCount; ++d) {
        var u = cc.instantiate(this.rollItem);
        u.parent = l;
        u.x = 0;
        u.y = d * o.gh + o.gh / 2;
        u.zIndex = this.lineCount - d - 1;
        u.name = "" + d;
        var h = u.getComponent($SJNW_item.SJNW_item);
        if (d < t[r].length) {
          h.setType(t[r][d]);
          d < this.lineCount - 1 && h.playIdle();
        } else {
          h.randomType();
        }
      }
    }
  };
  _ctor.prototype.initItemInfoView = function () {
    for (var e = 0; e < this.itemInfoView.childrenCount; ++e) {
      var t = this.itemInfoView.children[e];
      t.active = false;
      t.opacity = 0;
      var o = cc.instantiate(this.rollItem);
      o.name = "card";
      o.parent = t;
    }
  };
  _ctor.prototype.dealSpeedRollIndex = function () {
    if (!this.isSpeed || this.isFree) {
      var e = this.testServer.resultMap[this.resultStep];
      this.checkFree = false;
      var t = 0;
      var o = e.length;
      for (l = 0; l < e.length - 1; ++l) {
        var i = e[l];
        var n = false;
        for (var r = 1; r < i.length - 1; ++r) {
          if (i[r] == $SJNW_config.SJNW_config.item_type.free && ++t >= 2) {
            o = l + 1;
            n = true;
            break;
          }
        }
        if (n) {
          break;
        }
      }
      for (l = 0; l < e.length; ++l) {
        n = l >= o;
        this.rollSpeedIndex[l] = n;
        n && (this.checkFree = true);
      }
    } else {
      for (var l = 0; l < $SJNW_config.SJNW_config.w; ++l) {
        this.rollSpeedIndex[l] = false;
      }
      this.checkFree = false;
    }
  };
  _ctor.prototype.updateMouseOnRoll = function () {
    var e = this.rollBtn.node.getChildByName("mouse_on");
    var t = this.mouseOnRoll && (this.btnState == d.idle || this.isAutoRoll);
    e.active = t;
    t && e.getComponent(sp.Skeleton).setAnimation(0, "xuanfu", true);
  };
  _ctor.prototype.rollBegin = function () {
    return cc__awaiter(this, undefined, undefined, function () {
      var e;
      var t;
      var o;
      var i;
      var n;
      var r;
      var l = this;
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
              t = this.isFree ? "sound/fsSpin" : "sound/spinBtn";
              gAudio.playSound(t, _);
              o = this.testServer;
              i = this.goldInfo.getChildByName("bet").getChildByName("num").getComponent(cc.Label).string;
              this.curBet = Number(i) * o.goldRate;
              console.log("请求转动:::", this.myGold, typeof this.myGold, this.curBet, typeof this.curBet);
              if (false && Number(this.myGold) < Number(this.curBet) && !this.isFree) {
                return this.showTips("钱包余额不足", "bag"), this.curGameState = s.ready, this.btnState = d.idle, this.rollBtn.interactable = true, this.autoCount > 0 && this.autoStopClick(), [2];
              } else {
                return n = function () {
                  l.curGameState = s.roll;
                  if (!l.isFree) {
                    l.myGold = gConfig.unlimitedGold ? 999999999 : l.myGold - l.curBet;
                    l.setGoldNum(c.bag, l.myGold);
                  }
                  var e = l.isSpeed && !l.isFree ? 0 : .15;
                  for (var t = 0; t < $SJNW_config.SJNW_config.w; ++t) {
                    l.rollTopIndex[t] = l.lineCount - 1;
                    l.rollStopIndex[t] = false;
                    l.rollCircle[t] = l.isSpeed && !l.isFree ? l.rollTotalCircle[t] - 2 : 0;
                    l.rollOnStop[t] = false;
                    l.rollSpeedIndex[t] = false;
                    l.rollOnSpeed[t] = false;
                    l.rollMoveSpeed[t] = l.isSpeed && !l.isFree ? 80 : 50;
                    var o = l.rollNode.children[t];
                    var i = t * e;
                    var n = function (e) {
                      var t = o.getChildByName(e.toString());
                      var n = cc.delayTime(i);
                      var r = cc.moveBy(.12, cc.v2(0, 40)).easing(cc.easeOut(1));
                      var l = cc.callFunc(function () {
                        t.getComponent($SJNW_item.SJNW_item).setBlur(true);
                        t.stopAllActions();
                      });
                      var a = cc.sequence(n, r, l);
                      t.stopAllActions();
                      t.runAction(a);
                    };
                    for (var r = 0; r < o.childrenCount; ++r) {
                      n(r);
                    }
                    var a = i + .12;
                    var u = cc.delayTime(a);
                    var h = cc.callFunc(function () {
                      l.rollIndex++;
                      l.rollIndex == $SJNW_config.SJNW_config.w && (l.allOnRoll = true);
                    });
                    o.stopAllActions();
                    o.runAction(cc.sequence(u, h));
                  }
                  l.rollNode.active = true;
                  l.rollIndex = 0;
                  l.resultStep = 0;
                  l.enableResultNode(false);
                  l.dealSpeedRollIndex();
                  l.btnState = d.roll;
                  l.isAutoRoll || l.playBtnStartAnim();
                  var p = function () {
                    l.winCount.active = false;
                    l.winGoldAnim.active = false;
                    l.midTips.active = true;
                    l.randomTipShowIndex();
                    l.playMidTips();
                  };
                  if (!l.midTips.active) {
                    var g = l.winGoldAnim.getChildByName("bg");
                    if (l.winGoldAnim.active && g.active) {
                      var f = cc.fadeTo(.3, 0);
                      var y = cc.callFunc(function () {
                        g.active = false;
                        p();
                      });
                      g.stopAllActions();
                      g.runAction(cc.sequence(f, y));
                    } else {
                      p();
                    }
                  }
                  l.isFree || l.setGoldNum(c.get, 0);
                  l.itemInfoView.getChildByName("bg").active && l.screenMulFade();
                  l.continousClick = false;
                  l.preSpeed = l.isSpeed && !l.isFree;
                  gAudio.playSound("sound/1/roll_xipai", _, true);
                }, r = function () {
                  l.curGameState = s.ready;
                }, [4, o.newResult(this.curBet, n, r)];
              }
            }
          case 1:
            if (!a.sent()) {
              if (this.isFree) {
                setTimeout(function () {
                  l.setFreeTime(l.freeCount);
                  l.rollBegin();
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
    for (var e = 0; e < $SJNW_config.SJNW_config.w; ++e) {
      var t = this.rollNode.children[e];
      for (var o = 0; o < this.lineCount; ++o) {
        var i = t.getChildByName(o.toString());
        i.y = o * $SJNW_config.SJNW_config.gh + $SJNW_config.SJNW_config.gh / 2;
        i.zIndex = this.lineCount - o - 1;
        i.stopAllActions();
        i.getComponent($SJNW_item.SJNW_item).setBlur(false);
      }
    }
  };
  _ctor.prototype.quickStop = function () {
    if (!(this.isSpeed && !this.isFree)) {
      gAudio.playSound("sound/1/quick_down", _);
      this.resetRoll();
      this.setResult(true);
      this.rollEnd();
    }
  };
  _ctor.prototype.addTopMul = function () {
    var e = this.testServer;
    var t = this.isFree ? this.fMulIndex : this.nMulIndex;
    if (this.isFree) {
      ++this.fMulIndex;
    } else {
      ++this.nMulIndex;
    }
    if (this.isFree) {
      e.stageConfig[e.satgeSel] || (e.satgeSel = 1);
      this.fMulIndex >= e.stageConfig[e.satgeSel].length && (this.fMulIndex = e.stageConfig[e.satgeSel].length - 1);
    } else {
      this.nMulIndex >= e.normalMul.length && (this.nMulIndex = e.normalMul.length - 1);
    }
    var o = this.isFree ? this.fMulIndex : this.nMulIndex;
    this.playWomenAnim(["multiplier_up", "idle_01"]);
    var i = ["a", "b", "c", "d"];
    var n = this.node.getChildByName("top").getChildByName("pao" + (o + 1));
    n.getComponent(sp.Skeleton).setAnimation(0, "pt-" + i[o], false);
    n.getComponent(sp.Skeleton).setCompleteListener(function () {
      n.getComponent(sp.Skeleton).setCompleteListener(null);
      n.getComponent(sp.Skeleton).setAnimation(0, "pt-" + i[o] + "-liang", true);
    });
    t >= o && (t = o - 1);
    var r = this.node.getChildByName("top").getChildByName("pao" + (t + 1));
    r.getComponent(sp.Skeleton).setAnimation(0, "pt-" + i[t] + "-bianan", false);
    r.getComponent(sp.Skeleton).setCompleteListener(function () {
      r.getComponent(sp.Skeleton).setCompleteListener(null);
      r.getComponent(sp.Skeleton).setAnimation(0, "pt-" + i[t] + "-hei", true);
    });
    this.setTopMul(o, true);
    gAudio.playSound("sound/prizeMultiUp" + o, _);
  };
  _ctor.prototype.setTopMul = function (e, t) {
    var o = ["a", "b", "c", "d"];
    for (var i = 1; i <= 4; ++i) {
      var n = i - 1 == e ? "-liang" : "-hei";
      this.node.getChildByName("top").getChildByName("pao" + i).getComponent(sp.Skeleton).setAnimation(0, "pt-" + o[i - 1] + n, true);
    }
    t && this.setPaoMul(e);
  };
  _ctor.prototype.resetTopMulAnim = function () {
    for (var e = 1; e <= 4; ++e) {
      var t = this.node.getChildByName("top").getChildByName("boom" + e);
      t && (t.active = false);
    }
  };
  _ctor.prototype.showFreeTopMulAnim = function (e) {
    var t = this;
    var o = this.node.getChildByName("top");
    this.fMulIndex = 0;
    var i = this.testServer;
    var n = i.stageConfig[i.satgeSel];
    gAudio.playSound("sound/fsWheelPowerUp", _);
    var r = ["a", "b", "c", "d"];
    var l = function (i) {
      var l = a.beishuFrame.getSpriteFrame("X" + n[i]);
      var c = a.beishuFrame.getSpriteFrame("X" + n[i] + "G");
      var s = o.getChildByName("pao" + (i + 1));
      var d = s.getComponent(sp.Skeleton).setAnimation(0, "pt-" + r[i] + "-mf", false);
      s.getComponent(sp.Skeleton).setTrackEventListener(d, function (e, o) {
        var n = o.data.name;
        if ("number_Change" == n) {
          t.paoLiangNum1[i].node.active = true;
          t.paoAnNum1[i].node.active = false;
          t.paoLiangNum1[i].spriteFrame = l;
        }
        if ("txt_hei" == n) {
          t.paoLiangNum1[i].node.active = false;
          t.paoAnNum1[i].node.active = true;
          t.paoAnNum1[i].spriteFrame = c;
        }
      });
      s.getComponent(sp.Skeleton).setCompleteListener(function () {
        s.getComponent(sp.Skeleton).setCompleteListener(null);
        if (3 == i) {
          t.setTopMul(0, true);
          e();
        }
      });
    };
    var a = this;
    for (var c = 0; c < 4; ++c) {
      l(c);
    }
  };
  _ctor.prototype.updateBtnState = function () {
    var e = d;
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
      if (this.continousClick) {
        i.active = false;
        n.active = true;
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
    i.angle -= r;
    n.angle -= r;
  };
  _ctor.prototype.updateSoundEffect = function (e) {
    if (this.curGameState == s.ready) {
      this.curSoundDelay += e;
      if (this.curSoundDelay > this.soundDelay) {
        this.curSoundDelay = 0;
        gAudio.playSound("sound/2/effect" + this.soundIndex, _);
        this.soundIndex++;
        this.soundIndex > 11 && (this.soundIndex = 1);
      }
    }
  };
  _ctor.prototype.playBtnStartAnim = function () {
    var e = this.rollBtn.node.getChildByName("start_anim");
    e.active = true;
    var t = e.getComponent(sp.Skeleton);
    t.setAnimation(0, "dianji", false);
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
        e == $SJNW_config.SJNW_config.w - 1 && gAudio.playSound("sound/spinStopQuick", _);
      } else if (o) {
        $SJNW_config.SJNW_config.w;
        gAudio.playSound("sound/spinStop1", _);
      } else {
        gAudio.playSound("sound/spinStop1", _);
      }
      var i = false;
      if (e < $SJNW_config.SJNW_config.w - 1) {
        var n = e + 1;
        this.rollSpeedIndex[n] && (i = true);
      }
      if (i) {
        gAudio.playSound("sound/fastspinStart", _);
        n = e + 1;
        this.enableSpeedAnim(n, true);
        this.rollOnSpeed[n] = true;
        var r = 5;
        this.rollTopIndex[n] > 4 && (r = 6);
        this.rollCircle[n] -= r;
        this.rollStopIndex[n] = false;
        var l = this.rollNode.children[n];
        for (var a = 0; a < l.childrenCount; ++a) {
          l.getChildByName(a.toString()).getComponent($SJNW_item.SJNW_item).setBlur(false);
        }
      }
      var c = this.rollNode.children[e];
      var s = function (n) {
        var r = c.getChildByName(n.toString());
        r.zIndex = d.lineCount - n - 1;
        var l = r.getComponent($SJNW_item.SJNW_item);
        var a = n * $SJNW_config.SJNW_config.gh + $SJNW_config.SJNW_config.gh / 2;
        o || (r.y = a);
        var s = function () {
          var a = e == $SJNW_config.SJNW_config.w - 1;
          r.getComponent($SJNW_item.SJNW_item).setBlur(false);
          if (l.cardType == $SJNW_config.SJNW_config.item_type.free) {
            if (n > 0 && n < t.lineCount - 1) {
              if (t.checkFree) {
                if (a) {
                  r.getComponent($SJNW_item.SJNW_item).playSpecial();
                } else {
                  r.active = false;
                  var c;
                  var s = t.resultNode.children[e].getChildByName(n.toString());
                  s.active = true;
                  (c = s.getComponent($SJNW_item.SJNW_item)).setType(l.cardType);
                  c.playSpecial();
                  r.getComponent($SJNW_item.SJNW_item).playIdle();
                }
              } else {
                r.getComponent($SJNW_item.SJNW_item).playSpecial();
              }
            }
          } else {
            (c = r.getComponent($SJNW_item.SJNW_item)).playSpecial();
          }
          if (n == t.lineCount - 1) {
            if (o) {
              !a && t.enableSpeedMask(e, true);
              t.enableSpeedAnim(e, false);
              t.rollOnSpeed[e] = false;
              a && t.playWomenAnim(["fastspin_exit", "idle_01"]);
            } else if (i) {
              for (var d = e; d >= 0; --d) {
                t.enableSpeedMask(d, true);
              }
              t.playWomenAnim(["fastspin_enter", "fastspin_idle"]);
            }
            a && t.rollEnd();
          }
        };
        if (d.preSpeed) {
          s();
        } else {
          var u = cc.moveTo(.1, cc.v2(r.x, r.y + -60));
          var h = cc.callFunc(function () {
            r.getComponent($SJNW_item.SJNW_item).setBlur(false);
          });
          var p = cc.moveTo(.1, cc.v2(r.x, a));
          var g = cc.callFunc(function () {
            s();
          });
          var f = [u, h, p, g];
          o && (f = [p, g]);
          r.runAction(cc.sequence(f));
        }
      };
      var d = this;
      for (var u = 0; u < this.lineCount; ++u) {
        s(u);
      }
    }
  };
  _ctor.prototype.enableSpeedAnim = function (e, t) {
    var o = this.speedAnim.children[e].getComponent(sp.Skeleton);
    o.node.opacity = 255;
    o.node.active = true;
    o.node.stopAllActions();
    if (t) {
      o.setCompleteListener(null);
      o.setAnimation(0, "start", false);
      o.setCompleteListener(function () {
        o.setCompleteListener(null);
        o.setAnimation(0, "loop", true);
      });
    } else {
      gHelper.fadeTo(.2, 0, o.node, function () {
        o.node.opacity = 255;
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
          for (var l = 0; l < n.childrenCount; ++l) {
            (c = n.getChildByName(l.toString())).y -= r;
            var a = $SJNW_config.SJNW_config.gh / 2 - 20;
            if (c.y < a) {
              if (this.rollStopIndex[i] && 0 == l) {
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
          var d = this.rollTopIndex[i];
          var u = n.getChildByName(d.toString());
          (c = t[i]).y = u.y + $SJNW_config.SJNW_config.gh;
          c.zIndex = u.zIndex - 1;
          var h = c.getComponent($SJNW_item.SJNW_item);
          if (++d > n.childrenCount - 1) {
            d = 0;
            if (!this.rollStopIndex[i]) {
              this.rollCircle[i]++;
              this.rollCircle[i] >= this.rollTotalCircle[i] && (this.rollStopIndex[i] = true);
            }
          }
          this.rollTopIndex[i] = d;
          if (this.rollStopIndex[i] && d >= 0 && d < $SJNW_config.SJNW_config.h + this.testServer.showOther) {
            var p = this.testServer.resultMap[this.resultStep][i][d];
            h.hideAllAnim();
            if (i > o) {
              h.randomType();
            } else {
              h.setType(p);
            }
          } else {
            h.hideAllAnim();
            h.randomType();
          }
        }
      }
      for (i = 0; i < this.rollOnSpeed.length; ++i) {
        if (this.rollOnSpeed[i]) {
          this.rollMoveSpeed[i] -= .36;
          this.rollMoveSpeed[i] < 6 && (this.rollMoveSpeed[i] = 6);
        }
      }
    }
    this.updateBtnState();
    this.updateSoundEffect(e);
    this.checkQuickStop();
    this.updateMouseOnRoll();
    this.checkRemoveShake(e);
    this.updateWomenIdle(e);
  };
  _ctor.prototype.checkRemoveShake = function () {};
  _ctor.prototype.itemShake = function (e) {
    for (var t = 0; t < $SJNW_config.SJNW_config.w; ++t) {
      var o = this.rollNode.children[t];
      var i = this.resultNode.children[t];
      for (var n = 0; n < this.lineCount; ++n) {
        var r = o.getChildByName(n.toString());
        var l = i.getChildByName(n.toString());
        if (r.active) {
          var a = r.getComponent($SJNW_item.SJNW_item);
          if (e) {
            a.shakeStart();
          } else {
            a.shakeStop();
          }
        }
        if (l.active) {
          a = l.getComponent($SJNW_item.SJNW_item);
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
    if (this.needQuickStop && this.allOnRoll && this.curGameState == s.roll) {
      this.quickStop();
      "idle_01" != this.womenState && this.playWomenAnim(["idle_01"]);
    }
  };
  _ctor.prototype.showFreeView = function () {
    var e = this;
    gAudio.playMusic("sound/bgm_fs", _);
    this.freeView.active = true;
    this.freeView.opacity = 0;
    var t = this.freeView.getChildByName("bg");
    var o = this.freeView.getChildByName("bg_blur");
    var i = this.freeView.getChildByName("top");
    var n = this.freeView.getChildByName("time");
    t.active = true;
    t.stopAllActions();
    o.active = true;
    o.opacity = 255;
    for (var r = 0; r < t.childrenCount; ++r) {
      t.children[r].children[0].active = false;
      t.children[r].children[0].opacity = 255;
      t.children[r].children[0].stopAllActions();
      t.children[r].children[0].off("click");
      t.children[r].children[1].active = false;
      t.children[r].children[1].stopAllActions();
      t.children[r].children[1].opacity = 255;
      var l = this.testServer.stageCount[r + 1];
      t.children[r].children[1].children[1].getComponent(cc.Label).string = l.toString();
    }
    n.active = false;
    i.active = true;
    i.opacity = 0;
    this.freeSelGunagIndex = 0;
    var a = cc.fadeTo(.3, 255);
    var c = cc.callFunc(function () {
      i.opacity = 0;
      i.scale = 3;
      i.y = 0;
      i.stopAllActions();
      var r;
      var l = cc.fadeTo(.2, 255);
      var a = cc.scaleTo(.2, 1);
      var s = cc.spawn(l, a);
      var d = cc.delayTime(1);
      var u = cc.moveTo(.4, 0, 607).easing(cc.easeBackOut());
      i.runAction(cc.sequence(s, d, u));
      gAudio.playSound("sound/sel/bnSelTitle", _);
      d = cc.delayTime(1);
      l = cc.fadeTo(.2, 0);
      o.stopAllActions();
      o.runAction(cc.sequence(d, l));
      var h = function (e) {
        t.children[e].children[1].active = true;
        t.children[e].children[1].opacity = 0;
        var o = cc.delayTime(1);
        var i = cc.fadeTo(.2, 255);
        var n = cc.callFunc(function () {
          e == t.childrenCount - 1 && r();
        });
        t.children[e].children[1].runAction(cc.sequence(o, i, n));
      };
      for (var p = 0; p < t.childrenCount; ++p) {
        h(p);
      }
      var g = function () {
        t.children[e.freeSelGunagIndex].children[0].active = true;
        t.children[e.freeSelGunagIndex].children[0].opacity = 0;
        var o = cc.fadeTo(.3, 255);
        var i = cc.fadeTo(.3, 0);
        t.children[e.freeSelGunagIndex].children[0].stopAllActions();
        t.children[e.freeSelGunagIndex].children[0].runAction(cc.sequence(o, i));
        e.freeSelGunagIndex++;
        e.freeSelGunagIndex >= t.childrenCount && (e.freeSelGunagIndex = 0);
      };
      var m = function () {
        for (var e = 0; e < t.childrenCount; ++e) {
          t.children[e].children[0].active = true;
          t.children[e].children[0].opacity = 0;
          t.children[e].children[0].stopAllActions();
        }
      };
      var f = function (o) {
        gAudio.playSound("sound/sel/bnSelSelect", _);
        e.onFreeSelect = true;
        var i = t.children[o - 1].children[1];
        var r = cc.scaleTo(.2, 1.2);
        var l = cc.scaleTo(.2, 1);
        i.runAction(cc.sequence(r, l));
        n.children[2].stopAllActions();
        e.testServer.freeSelectReq(o, function (t) {
          e.freeTotalCount = t;
          e.freeSureBtnCall(t);
          e.onFreeSelect = false;
        }, function () {});
      };
      r = function () {
        t.stopAllActions();
        var o = [cc.delayTime(.6), cc.callFunc(g), cc.delayTime(.6), cc.callFunc(g), cc.delayTime(.6), cc.callFunc(g), cc.delayTime(.6)];
        t.runAction(cc.repeatForever(cc.sequence(o)));
        var i = -1;
        var n = function (o) {
          var n = t.children[o].children[1];
          n.off(cc.Node.EventType.MOUSE_ENTER);
          n.on(cc.Node.EventType.MOUSE_ENTER, function () {
            if (!e.onFreeSelect) {
              n.stopAllActions();
              t.pauseAllActions();
              m();
              i != o && gAudio.playSound("sound/sel/bnSelHover", _);
              i = o;
              t.children[o].children[0].opacity = 255;
              t.children[o].children[0].active = true;
            }
          });
          n.off("click");
          n.on("click", function () {
            if (!e.onFreeSelect) {
              n.stopAllActions();
              t.stopAllActions();
              m();
              t.children[o].children[0].opacity = 255;
              t.children[o].children[0].active = true;
              f(o + 1);
            }
          });
        };
        for (var r = 0; r < t.childrenCount; ++r) {
          n(r);
        }
      };
      n.stopAllActions();
      n.opacity = 0;
      n.active = true;
      n.children[2].getComponent(cc.Label).string = "30";
      n.children[2].stopAllActions();
      d = cc.delayTime(.8);
      l = cc.fadeTo(.2, 255);
      c = cc.callFunc(function () {
        var e = cc.sequence(cc.delayTime(1), cc.callFunc(function () {
          var e = n.children[2].getComponent(cc.Label).string;
          var t = Number(e) - 1;
          if (t <= 0) {
            f(1);
          } else {
            gAudio.playSound("sound/sel/bnSelCdTick", _);
            n.children[2].getComponent(cc.Label).string = t.toString();
          }
        }));
        n.children[2].runAction(cc.repeatForever(e));
      });
      n.runAction(cc.sequence(d, l, c));
      e.freeBottomCount.active = true;
      e.freeBottomCount.getChildByName("count").active = true;
      e.freeBottomCount.getChildByName("remaining_fs").active = true;
      e.freeBottomCount.getChildByName("last_fs").active = false;
      e.rollBtn.node.active = false;
      e.rollBtn.node.parent.getChildByName("shadow").active = false;
      e.autoBtn.node.active = false;
      e.optBtns.active = false;
      e.goldInfo.getChildByName("bet").y = -42;
      e.goldInfo.getChildByName("reward").y = -42;
      e.goldInfo.getChildByName("gold").y = -42;
      cc.find("bottom_bg/bottom2", e.node).active = true;
      cc.find("bottom_tip/info_free", e.node).active = true;
      cc.find("top/bg1", e.node).getComponent(sp.Skeleton).setAnimation(0, "mf-bg", true);
      e.setTopMul(0, false);
    });
    var s = cc.sequence(a, c);
    this.freeView.stopAllActions();
    this.freeView.runAction(s);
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
  _ctor.prototype.freeSureBtnCall = function (e) {
    var t = this;
    if (!this.onFreeFade) {
      gAudio.playSound("sound/1/free_begin_sure", _);
      this.onFreeFade = true;
      this.freeCount = e;
      this.setFreeTime(this.freeCount);
      var o = cc.fadeTo(.5, 0);
      var i = cc.callFunc(function () {
        t.freeView.active = false;
        t.onFreeFade = false;
        t.firstFree = false;
        t.showFreeTopMulAnim(function () {
          t.freeCount--;
          t.setFreeTime(t.freeCount);
          t.curGameState = s.ready;
          t.rollBegin();
        });
      });
      this.freeView.stopAllActions();
      this.freeView.runAction(cc.sequence(o, i));
    }
  };
  _ctor.prototype.resultSureBtnCall = function (e) {
    var t = this;
    if (!this.onResultFade) {
      this.onResultFade = true;
      var o = this.freeResult.getChildByName("btn_anim");
      if (e <= 0) {
        o.active = false;
        var i = cc.fadeTo(0, 0);
        var n = cc.callFunc(function () {
          t.freeResult.active = false;
          t.onResultFade = false;
          t.unscheduleAllCallbacks();
          t.firstFree = false;
          t.isFree = false;
          t.freeCount = 0;
          t.freeTotalCount = 0;
          gAudio.resumeMusic();
          gAudio.playMusic("sound/bgm_mg", _);
          if (t.autoCount > 0) {
            t.enableAutoBtnAnim(true);
            t.isAutoRoll = true;
            t.autoCount--;
            t.autoBtn.node.children[2].getComponent(cc.Label).string = t.autoCount.toString();
            t.rollBegin();
          }
        });
        this.freeResult.stopAllActions();
        this.freeResult.runAction(cc.sequence(i, n));
      } else {
        gAudio.playSound("sound/1/free_result_sure", _);
        var r = o.getComponent(sp.Skeleton);
        r.setAnimation(0, "an_niu_dianji", false);
        r.setCompleteListener(function () {
          var e = cc.scaleTo(.2, 0);
          o.runAction(e);
          var i = cc.fadeTo(.5, 0);
          var n = cc.callFunc(function () {
            t.freeResult.active = false;
            t.onResultFade = false;
            t.unscheduleAllCallbacks();
            t.firstFree = false;
            t.isFree = false;
            t.freeCount = 0;
            gAudio.resumeMusic();
            gAudio.playMusic("sound/bgm_mg", _);
            if (t.autoCount > 0) {
              t.enableAutoBtnAnim(true);
              t.isAutoRoll = true;
              t.autoCount--;
              t.autoBtn.node.children[2].getComponent(cc.Label).string = t.autoCount.toString();
              t.rollBegin();
            }
          });
          t.freeResult.stopAllActions();
          t.freeResult.runAction(cc.sequence(i, n));
          r.setCompleteListener(null);
        });
      }
    }
  };
  _ctor.prototype.setResult = function () {
    var e = this.testServer;
    var t = e.resultMap[this.resultStep];
    for (var o = 0; o < $SJNW_config.SJNW_config.w; ++o) {
      var i = this.rollNode.children[o];
      var n = this.resultNode.children[o];
      for (var r = 0; r < $SJNW_config.SJNW_config.h + e.showOther; ++r) {
        var l = i.getChildByName(r.toString());
        l.zIndex = this.lineCount - r - 1;
        var a = t[o][r];
        l.getComponent($SJNW_item.SJNW_item).setType(a);
        n.getChildByName(r.toString()).getComponent($SJNW_item.SJNW_item).setType(a);
      }
    }
  };
  _ctor.prototype.enableResultNode = function (e) {
    for (var t = 0; t < $SJNW_config.SJNW_config.w; ++t) {
      var o = this.resultNode.children[t];
      for (var i = 0; i < this.lineCount; ++i) {
        var n = o.getChildByName(i.toString());
        n.active = e;
        n.getComponent($SJNW_item.SJNW_item).reset();
      }
    }
  };
  _ctor.prototype.enableRollNode = function (e) {
    for (var t = 0; t < $SJNW_config.SJNW_config.w; ++t) {
      var o = this.rollNode.children[t];
      for (var i = 0; i < this.lineCount; ++i) {
        var n = o.getChildByName(i.toString());
        n.active = e;
        i < this.lineCount - 1 && n.getComponent($SJNW_item.SJNW_item).playSpecial();
      }
    }
  };
  _ctor.prototype.rollEnd = function () {
    var e = this;
    this.curSoundDelay = 4;
    this.soundIndex = 1;
    gAudio.stopSound("sound/1/speed");
    gAudio.stopSound("sound/1/roll_xipai");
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
    this.btnState = d.gray;
    var o = cc.delayTime(this.testServer.removeMap.length > 0 ? .2 : 0);
    var i = cc.callFunc(function () {
      e.checkRemove(e.resultStep, function () {
        e.showResult();
      });
    });
    this.node.runAction(cc.sequence(o, i));
  };
  _ctor.prototype.showResult = function (e) {
    var t = this;
    undefined === e && (e = false);
    this.curGameState = s.result;
    var o = function () {
      if (!e) {
        var o = [];
        var i = t.isFree ? t.fMulIndex : t.nMulIndex;
        if (i > 1) {
          if (t.testServer.getTotalWin(t.resultStep) > .1 * t.curBet) {
            if (i <= 2) {
              var n = gHelper.random(1, 2) <= 1 ? "B" : "A";
              gAudio.playSound("sound/women/prizeMultiUpVox" + n + i, _);
            } else {
              gAudio.playSound("sound/women/prizeMultiUpVoxA3", _);
            }
            o = ["win_medium", "idle_01"];
            t.playWomenAnim(o);
          }
        } else if (1 == i) {
          gAudio.playSound("sound/women/prizeInfobarTotalwinSmallVox", _);
          o = ["win_small", "idle_01"];
          t.playWomenAnim(o);
        }
      }
      t.resetTopMulAll();
      t.curLevel = 1;
      t.testServer.clear();
      if (t.firstFree) {
        console.log("------：：第一次中免费");
        t.showFirstFreeHuAnim(function () {
          t.freeTotalGet = 0;
          t.setGoldNum(c.get, t.freeTotalGet, false);
          t.showFreeView();
        });
      } else if (t.isFree) {
        if (t.freeCount > 0) {
          t.curGameState = s.ready;
          t.fMulIndex = 0;
          t.setTopMul(t.fMulIndex, true);
          t.freeCount--;
          t.setFreeTime(t.freeCount);
          t.rollBegin();
        } else {
          t.scheduleOnce(function () {
            t.showFreeResult(t.freeTotalGet);
          }, .5);
        }
      } else {
        t.curGameState = s.ready;
        if (t.autoCount > 0) {
          t.resetTopMulAll();
          t.autoCount--;
          t.autoBtn.node.children[2].getComponent(cc.Label).string = t.autoCount.toString();
          t.rollBegin();
        } else {
          console.log("------：：等待");
          t.btnState = d.idle;
          t.rollBtn.interactable = true;
          if (t.autoBtn.node.active) {
            t.isAutoRoll = false;
            t.autoStopClick();
          }
        }
      }
    };
    this.myGold = gConfig.unlimitedGold ? 999999999 : this.testServer.curResult.user_gold;
    this.setGoldNum(c.bag, gConfig.unlimitedGold ? 999999999 : this.testServer.curResult.user_gold);
    var i = this.testServer.curResult;
    var n = 0;
    if (this.isFree && i.free > this.freeCount) {
      n = i.free - this.freeCount;
      this.freeTotalCount += n;
    }
    if (i.getfree > 0 && !this.isFree) {
      this.isFree = true;
      this.firstFree || (this.firstFree = true);
    }
    var r = this.freeCount;
    this.freeCount = i.free;
    var l = this.testServer.getTotalWin(this.resultStep);
    if (l > 0) {
      this.playWinAnimPop(l, function (i) {
        gAudio.resumeMusic();
        t.showWinCount("total", l, null, !e, i);
        if (n > 0) {
          t.showFreeAgain(r, n, function () {
            o();
          });
        } else {
          var a = .3;
          t.winGoldAnim.getChildByName("bg").active && (a = 1.1);
          t.scheduleOnce(o, a);
        }
      }, e);
    } else if (n > 0) {
      this.showFreeAgain(r, n, function () {
        o();
      });
    } else {
      var a = 0;
      this.isSpeed && !this.isFree && (a = .4);
      this.scheduleOnce(o, a);
    }
  };
  _ctor.prototype.showFirstFreeHuAnim = function (e) {
    for (var t = 0; t < $SJNW_config.SJNW_config.w; ++t) {
      var o = this.rollNode.children[t];
      for (var i = 0; i < this.lineCount; ++i) {
        var n = o.getChildByName(i.toString()).getComponent($SJNW_item.SJNW_item);
        n.cardType == $SJNW_config.SJNW_config.item_type.free && n.playWin();
      }
    }
    gAudio.playSound("sound/2/mjhl", _);
    this.scheduleOnce(function () {
      e();
    }, 1.5);
  };
  _ctor.prototype.playWinAnimPop = function (e, t, o) {
    undefined === o && (o = false);
    if (o) {
      t(false);
    } else {
      gAudio.pauseMusic();
      this.bigWinView.getComponent($SJNW_BigWin.SJNW_BigWin).endListener = t;
      var i = this.testServer.goldRate;
      this.bigWinView.getComponent($SJNW_BigWin.SJNW_BigWin).play(e / i, this.curBet / i);
    }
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
    $SJNW_config.SJNW_config.h;
    this.testServer.showOther;
    var r = [];
    var l = [];
    var a = [];
    var s = [];
    for (var d = 0; d < $SJNW_config.SJNW_config.w; ++d) {
      var u = 0;
      l.push({
        line: d,
        height: 0
      });
      for (var h = 0; h < this.lineCount; ++h) {
        var p = i[d][h];
        if (Boolean(p >= 0)) {
          s.push(p);
          var g = this.rollNode.children[d].getChildByName(h.toString());
          var f = g.getComponent($SJNW_item.SJNW_item);
          var y = this.resultNode.children[d].getChildByName(h.toString());
          var S = y.getComponent($SJNW_item.SJNW_item);
          g.active = false;
          y.active = true;
          S.setType(f.cardType);
          var C = {
            result: S,
            roll: f,
            x: d,
            y: h,
            sort: u,
            gold: f.isGold
          };
          r.push(C);
          if (!f.isGold) {
            u++;
            h > l[d].height && (l[d].height = h);
          }
        }
      }
      a.push(u);
    }
    var N;
    var b;
    var B;
    var A = Array.from(new Set(s));
    s = A;
    l.sort(function (e, t) {
      return t.line - e.line;
    });
    N = function () {
      var e = cc.delayTime(0);
      var t = cc.callFunc(function () {
        gAudio.playSound("sound/1/remove_gold", _);
        gAudio.playSound("1/remove_down", _);
        for (var e = 0; e < r.length; ++e) {
          r[e].result.node.active = false;
          var t = r[e].roll;
          if (t.isGold) {
            t.reset();
            t.setType($SJNW_config.SJNW_config.item_type.baida);
          } else {
            var i = r[e].sort;
            var n = (o.lineCount + i) * $SJNW_config.SJNW_config.gh + $SJNW_config.SJNW_config.gh / 2;
            t.node.y = n;
            t.node.zIndex = -i - 1;
            var l = o.testServer.resultMap[o.resultStep + 1];
            var c = r[e].x;
            var s = l[c][o.lineCount - a[c] + i];
            t.reset();
            t.setType(s);
          }
          t.node.active = true;
          e == r.length - 1 && b();
        }
      });
      o.node.stopAllActions();
      o.node.runAction(cc.sequence(e, t));
    };
    b = function () {
      o.addTopMul();
      var e = o.isFree ? o.fMulIndex : o.nMulIndex;
      gAudio.playSound("sound/1/bei" + (e + 1) + "gold", _);
      o.node.stopAllActions();
      B();
    };
    B = function () {
      var e = [];
      var r = [];
      var a = 0;
      for (var c = 0; c < $SJNW_config.SJNW_config.w; ++c) {
        var s = [];
        var d = [];
        var u = 0;
        for (var h = 0; h < o.lineCount; ++h) {
          var p = i[c][h];
          var g = Boolean(p >= 0);
          s.push(u);
          if (g) {
            o.rollNode.children[c].getChildByName(h.toString()).getComponent($SJNW_item.SJNW_item);
            if (!o.resultNode.children[c].getChildByName(h.toString()).getComponent($SJNW_item.SJNW_item).isGold) {
              d.push({
                x: c,
                y: h
              });
              u++;
            }
          }
        }
        u > a && (a = u);
        e.push(s);
        r.push(u);
        for (var f = 0; f < d.length; ++f) {
          var y = d[f];
          e[y.x][y.y] = u;
        }
      }
      var S = 0;
      var C = n ? .03 : .07;
      var N = n ? .07 : .1;
      var b = n ? .07 : .1;
      var B = n ? .07 : .1;
      var A = n ? .07 : .1;
      var w = function (t) {
        var n = l[t];
        var a = e[n.line];
        var c = o.rollNode.children[n.line];
        if (r[n.line] > 0) {
          var s = cc.delayTime(S * C);
          var d = cc.callFunc(function () {
            for (var e = 0; e < a.length; ++e) {
              var t = c.getChildByName(e.toString());
              var r = a[e];
              if (r > 0) {
                var l = r * N;
                var s = r * $SJNW_config.SJNW_config.gh;
                var d = [cc.moveBy(l, 0, -s).easing(cc.easeIn(1.2)), cc.moveBy(b, 0, 20), cc.moveBy(B, 0, -20), cc.callFunc(function () {})];
                var u = i[n.line][e];
                var h = Boolean(u >= 0);
                var p = t.getComponent($SJNW_item.SJNW_item);
                var g = o.resultNode.children[n.line].getChildByName(e.toString()).getComponent($SJNW_item.SJNW_item).isGold;
                if (h && !g) {
                  var f = cc.delayTime(A);
                  d.unshift(f);
                }
                p.cardType != $SJNW_config.SJNW_config.item_type.free && p.cardType != $SJNW_config.SJNW_config.item_type.baida || (u || e > $SJNW_config.SJNW_config.h) && (gAudio.playSound("sound/1/hu_down", _), p.playSpecial());
                t.runAction(cc.sequence(d));
              }
            }
          });
          var u = cc.sequence(s, d);
          c.runAction(u);
          S++;
        }
      };
      for (c = 0; c < l.length; ++c) {
        w(c);
      }
      var W = function () {
        o.resultStep++;
        o.resetRoll();
        o.setResult(false);
        var e = o.testServer;
        e.resultMap[o.resultStep];
        for (var i = 0; i < $SJNW_config.SJNW_config.w; ++i) {
          var n = o.rollNode.children[i];
          o.resultNode.children[i];
          for (var r = 0; r < $SJNW_config.SJNW_config.h + e.showOther; ++r) {
            n.getChildByName(r.toString()).getComponent($SJNW_item.SJNW_item).playIdle();
          }
        }
        o.checkRemove(o.resultStep, t);
      };
      var T = S * C + a * B + b + B + A;
      var k = cc.delayTime(T);
      var I = cc.callFunc(function () {
        W();
      });
      o.node.stopAllActions();
      o.node.runAction(cc.sequence(k, I));
    };
    (function (e) {
      gAudio.playSound("sound/prizeSymHighlight", _);
      var t = function (t) {
        r[t].result.playRewardAnim(function () {
          if (t == r.length - 1) {
            o.enableRewardMask(false);
            var e = o.testServer.curWin[o.resultStep];
            o.myGold += e;
            o.setGoldNum(c.bag, o.myGold, true);
            o.resetLineNode();
            gAudio.playSound("sound/prizeMultiTrigger", _);
            o.showWinCount("cur", o.testServer.curWin[o.resultStep]);
            if (o.isFree) {
              o.freeTotalGet += o.testServer.curWin[o.resultStep];
              o.setGoldNum(c.get, o.freeTotalGet, true);
            } else {
              o.setGoldNum(c.get, o.testServer.getTotalWin(o.resultStep), true);
            }
            gAudio.playSound("sound/1/reward1", _);
            if (s.length <= 2) {
              gAudio.playSound($SJNW_config.SJNW_config.item_sound[s[0]], _);
              o.scheduleOnce(function () {
                gAudio.playSound($SJNW_config.SJNW_config.item_sound[s[1]], _);
              }, .2);
            } else {
              var i = 1 == gHelper.random(1, 2);
              gAudio.playSound(i ? "sound/2/quanzhong_nan" : "sound/2/quanzhong", _);
            }
            var n = o.isFree ? o.fMulIndex : o.nMulIndex;
            var l = o.testServer.stageConfig[o.testServer.satgeSel];
            if (l[n] > 1) {
              var a = o.node.getChildByName("top").getChildByName("boom" + (n + 1));
              a.active = true;
              var d = a.getComponent(sp.Skeleton).getComponent(sp.Skeleton);
              d.setAnimation(0, "pt-" + ["a", "b", "c", "d"][n] + "-boom", false);
              d.setCompleteListener(function () {
                d.setCompleteListener(null);
                a.active = false;
              });
              var u = o.beishuFrame.getSpriteFrame("X" + l[n]);
              o.paoLiangNum2[n].node.active = true;
              o.paoLiangNum2[n].spriteFrame = u;
            }
          }
        }, function () {
          e();
        });
      };
      for (var i = 0; i < r.length; ++i) {
        t(i);
      }
      if (o.testServer.curResult.line) {
        var n = o.testServer.curResult.line[o.resultStep];
        var l = Object.keys(n);
        for (i = 0; i < l.length; ++i) {
          var a = 20 - Number(l[i]);
          o.showLineAnim(a);
        }
      }
    })(N);
  };
  _ctor.prototype.showFreeResult = function (e) {
    var t = this;
    this.testServer.satgeSel = 1;
    this.freeResult.active = true;
    this.freeResult.opacity = 0;
    var o = this.freeResult.getChildByName("node");
    o.scale = 0;
    o.getChildByName("time").getComponent(cc.Label).string = "" + this.freeTotalCount;
    this.freeResult.getChildByName("node").getChildByName("count").getComponent(cc.Label).string = "0.00";
    if (e > 0) {
      var i = cc.fadeTo(.3, 255);
      var n = this.freeResult.getChildByName("sure");
      n.active = false;
      var r = this.freeResult.getChildByName("btn_anim");
      r.active = false;
      this.freeResult.getChildByName("guang").active = false;
      this.freeResult.getChildByName("guang1").active = false;
      var l = cc.callFunc(function () {
        gAudio.pauseMusic();
        gAudio.playSound("sound/bgm_totalwin_main", _);
        var i = cc.delayTime(.35);
        var l = cc.scaleTo(.2, 1);
        var a = cc.callFunc(function () {
          var o = t.freeResult.getChildByName("node").getChildByName("count").getComponent($GoldRoll.GoldRoll);
          o.play(0, e / t.testServer.goldRate, 2);
          o.endCall = function () {
            gAudio.stopSound("sound/bgm_totalwin_main");
            gAudio.playSound("sound/bgm_totalwin_end", _);
            n.active = true;
            n.opacity = 255;
            n.scale = 1;
            r.active = true;
            r.opacity = 255;
            r.scale = 1;
            var o = r.getComponent(sp.Skeleton);
            o.setAnimation(0, "an_niu_start", false);
            o.setCompleteListener(function () {
              o.setCompleteListener(null);
              o.setAnimation(0, "an_niu_loop", true);
              t.freeResult.getChildByName("guang").active = true;
              t.freeResult.getChildByName("guang").getComponent(sp.Skeleton).setAnimation(0, "number_end", false);
              t.scheduleOnce(function () {
                t.resultSureBtnCall(e);
              }, 3);
            });
          };
        });
        o.runAction(cc.sequence(i, l, a));
        var c = t.freeResult.getChildByName("guang1").getComponent(sp.Skeleton);
        c.node.active = true;
        c.setAnimation(0, "bg_start", false);
        c.setCompleteListener(function () {
          c.setCompleteListener(null);
          c.setAnimation(0, "bg_loop", true);
        });
        t.freeBottomCount.active = false;
        t.freeBottomCount.getChildByName("count").active = false;
        t.freeBottomCount.getChildByName("remaining_fs").active = false;
        t.freeBottomCount.getChildByName("last_fs").active = false;
        t.rollBtn.node.active = true;
        t.rollBtn.node.parent.getChildByName("shadow").active = true;
        t.isAutoRoll && (t.autoBtn.node.active = true);
        t.curGameState = s.ready;
        t.rollBtn.interactable = true;
        t.btnState = d.idle;
        t.setOptBtnEnable(true);
        t.optBtns.active = true;
        t.goldInfo.getChildByName("bet").y = 195;
        t.goldInfo.getChildByName("reward").y = 195;
        t.goldInfo.getChildByName("gold").y = 195;
        cc.find("bottom_bg/bottom2", t.node).active = false;
        cc.find("bottom_tip/info_free", t.node).active = false;
        cc.find("top/bg1", t.node).getComponent(sp.Skeleton).setAnimation(0, "bg", true);
        t.resetTopMulAll();
      });
      var a = cc.sequence(i, l);
      this.freeResult.stopAllActions();
      this.freeResult.runAction(a);
    } else {
      this.resetTopMulAll();
      this.freeBottomCount.active = false;
      this.freeBottomCount.getChildByName("count").active = false;
      this.freeBottomCount.getChildByName("remaining_fs").active = false;
      this.freeBottomCount.getChildByName("last_fs").active = false;
      this.rollBtn.node.active = true;
      this.rollBtn.node.parent.getChildByName("shadow").active = true;
      this.isAutoRoll && (this.autoBtn.node.active = true);
      this.curGameState = s.ready;
      this.rollBtn.interactable = true;
      this.btnState = d.idle;
      this.setOptBtnEnable(true);
      this.optBtns.active = true;
      this.goldInfo.getChildByName("bet").y = 195;
      this.goldInfo.getChildByName("reward").y = 195;
      this.goldInfo.getChildByName("gold").y = 195;
      cc.find("bottom_bg/bottom2", this.node).active = false;
      cc.find("bottom_tip/info_free", this.node).active = false;
      cc.find("top/bg1", this.node).getComponent(sp.Skeleton).setAnimation(0, "bg", true);
      this.resultSureBtnCall(e);
    }
  };
  _ctor.prototype.resetTopMulAll = function () {
    this.nMulIndex = 0;
    this.fMulIndex = 0;
    this.setTopMul(this.nMulIndex, true);
    this.resetTopMulAnim();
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
      e.x = 15;
      var l = cc.delayTime(2);
      var a = cc.moveTo(n / r * 6, cc.v2(-n - 20, 0));
      var c = cc.callFunc(function () {
        t.midTipShowIndex++;
        if (t.midTipShowIndex >= t.midTips.childrenCount) {
          t.midTipShowIndex = 0;
          t.randomTipShowIndex();
        }
        t.playMidTips();
      });
      e.runAction(cc.sequence(l, a, c));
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
        this.btnState == d.roll && (this.continousClick = true);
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
          color: $SJNW_config.SJNW_config.theme_color,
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
          color: $SJNW_config.SJNW_config.theme_color
        });
        break;
      case "show_menu":
        gAudio.playSound("sound/menu_icon_press");
        this.showBtns("menu");
        break;
      case "quit":
        gAudio.playSound("sound/menu_icon_press");
        gUI.showLayer(gConfig.layer.quit_game, $SJNW_config.SJNW_config.theme_color);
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
          color: $SJNW_config.SJNW_config.theme_color,
          title3: "投注线",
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
        var r = gAudio.getSoundVolume();
        var l = Boolean(n);
        var a = Boolean(r);
        gAudio.setMusicVolume(l ? 0 : 1);
        gAudio.setSoundVolume(a ? 0 : 1);
        var u = gAudio.getMusicVolume() > 0 ? "sound" : "ic_soundoff";
        gHelper.loadPic("texture/common/icons/" + u, this.menuBtns.getChildByName("sound").getChildByName("btn"));
        break;
      case "odds":
        gAudio.playSound("sound/menu_icon_press");
        var h = [];
        for (var p = 1; p <= 3; ++p) {
          h.push("image/odds/rule" + p);
        }
        gUI.showLayer(gConfig.layer.odds, {
          pics: h,
          color: $SJNW_config.SJNW_config.theme_color,
          game: _
        });
        break;
      case "rule":
        gAudio.playSound("sound/menu_icon_press");
        var g = [];
        for (p = 1; p <= 4; ++p) {
          g.push("image/rule/rule" + p);
        }
        gUI.showLayer(gConfig.layer.rule, {
          pics: g,
          color: $SJNW_config.SJNW_config.theme_color,
          game: _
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
          color: $SJNW_config.SJNW_config.theme_color,
          mulConfig: $SJNW_config.SJNW_config.item_mul,
          freeType: $SJNW_config.SJNW_config.item_type.free,
          custom: function (e) {
            gUI.showLayer("prefab/SJNW_BetDetail", {
              freeType: $SJNW_config.SJNW_config.item_type.free,
              goldRate: o.testServer.goldRate,
              mulConfig: $SJNW_config.SJNW_config.item_mul,
              color: e.color,
              detailId: e.detailId,
              order: e.order
            }, _);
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
      var t = cc.fadeTo(.2, 0);
      var o = cc.callFunc(function () {
        e.isAutoRoll = false;
        e.autoCount = 0;
        e.autoBtn.node.active = false;
        e.isAutoFade = false;
        e.rollBtn.node.active = true;
        e.rollBtn.interactable = true;
        e.curGameState == s.ready && (e.btnState = d.idle);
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
      this.rollBtn.node.stopAllActions();
      var n = this.rollBtn.node.parent.getChildByName("shadow");
      n.stopAllActions();
      gHelper.fadeTo(.1, i ? 255 : 0, this.rollBtn.node);
      gHelper.fadeTo(.1, i ? 255 : 0, n);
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
      var l = "show" == e;
      var a = l ? -150 : 150;
      n.y = l ? r + a : r;
      n.opacity = l ? 0 : 255;
      var c = cc.moveTo(.17, cc.v2(n.x, n.y - a));
      var s = cc.fadeTo(.17, l ? 255 : 0);
      var d = cc.spawn(c, s);
      var u = cc.callFunc(function () {
        n.active = l;
        i == t.childrenCount - 1 && o && o();
      });
      var h = cc.sequence(d, u);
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
    for (var l = 0; l < r.node.childrenCount; ++l) {
      r.node.children[l].color = i.color;
    }
    i = o.add;
    (r = (n = this.optBtns.getChildByName("add")).getChildByName("btn").getComponent(cc.Button)).node.color = i.color;
    r.normalColor = i.normal;
    r.pressedColor = i.press;
    r.hoverColor = i.hover;
    r.disabledColor = i.disable;
    for (l = 0; l < r.node.childrenCount; ++l) {
      r.node.children[l].color = i.color;
    }
    i = o.menu;
    (r = (n = this.optBtns.getChildByName("menu")).getChildByName("btn").getComponent(cc.Button)).node.color = i.color;
    r.normalColor = i.normal;
    r.pressedColor = i.press;
    r.hoverColor = i.hover;
    r.disabledColor = i.disable;
    for (l = 0; l < r.node.childrenCount; ++l) {
      r.node.children[l].color = i.color;
    }
    i = o.auto;
    (r = (n = this.optBtns.getChildByName("auto")).getChildByName("btn").getComponent(cc.Button)).node.color = e;
    for (l = 0; l < r.node.childrenCount; ++l) {
      r.node.children[l].color = e;
    }
    i = o.speed;
    (r = (n = this.optBtns.getChildByName("speed")).getChildByName("btn").getComponent(cc.Button)).node.color = e;
    for (l = 0; l < r.node.childrenCount; ++l) {
      r.node.children[l].color = e;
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
    for (var c in a) {
      var s = a[c];
      var d = this.menuBtns.getChildByName(c).getChildByName("btn").getComponent(cc.Button);
      d.node.color = s.color;
      d.normalColor = s.normal;
      d.pressedColor = s.press;
      d.hoverColor = s.hover;
      d.disabledColor = s.disable;
    }
  };
  _ctor.prototype.showWinCount = function (e, t, o, i, n) {
    undefined === i && (i = true);
    undefined === n && (n = false);
    t = (t / this.testServer.goldRate).toFixed(2);
    this.midTips.active = false;
    this.winCount.active = true;
    var r = this.winCount.getChildByName("cur_win");
    var l = this.winCount.getChildByName("total_win");
    r.active = "cur" == e;
    l.active = "total" == e;
    this.winCount.getChildByName("count").getComponent(cc.Label).string = gHelper.addThousand(t);
    if (i) {
      this.winGoldAnim.active = true;
      this.winGoldAnim.opacity = 255;
      var a = this.winGoldAnim.getChildByName("boom");
      a.active = true;
      a.getComponent(sp.Skeleton).setAnimation(0, "ty_zj", false);
      var c = this.winGoldAnim.getChildByName("bg");
      this.testServer.getTotalWin(this.resultStep) >= 5 * this.curBet && this.curLevel < 2 && (c.active || (this.curLevel = 2, c.opacity = 255, c.y = 9, c.active = true, c.getComponent(sp.Skeleton).setAnimation(0, "v1_v2", false)));
      if ("total" == e && c.active) {
        if (n) {
          var s = c.getComponent(sp.Skeleton);
          c.y = 13;
          s.setAnimation(0, "v2_v3", false);
          gAudio.playSound("sound/winbar/prizeInfobarTotalwinMedMain", _);
          s.setCompleteListener(function () {
            s.setCompleteListener(null);
            o && o(c);
          });
          var d = this.winCount.getChildByName("count").getComponent($GoldRoll.GoldRoll);
          d.play(0, t, 1);
          d.endCall = function () {
            gAudio.playSound("sound/winbar/prizeInfobarTotalwinMedEnd", _);
            gAudio.stopSound("sound/winbar/prizeInfobarTotalwinMedMain");
          };
        } else {
          gAudio.playSound("sound/winbar/prizeInfobarTotalwinSmall", _);
        }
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
    this.autoBtn.node.children[2].getComponent(cc.Label).string = this.autoCount.toString();
    var t = cc.fadeTo(.3, 255);
    var o = cc.delayTime(.3);
    var i = cc.callFunc(function () {
      e.enableAutoBtnAnim(true);
      e.isAutoRoll = true;
      e.resetTopMulAll();
      e.autoCount--;
      e.autoBtn.node.children[2].getComponent(cc.Label).string = e.autoCount.toString();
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
    var l = cc.scaleTo(.1, 1).easing(cc.easeBounceInOut());
    e.runAction(cc.sequence(n, r, l));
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
    o.color = $SJNW_config.SJNW_config.theme_color;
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
    t.color = $SJNW_config.SJNW_config.theme_color;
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
    r.color = $SJNW_config.SJNW_config.theme_color;
    if ("bag" == t) {
      gHelper.loadPic("texture/common/icons/wallet", r);
    } else if ("speed" == t) {
      var l = this.isSpeed ? "shandian" : "speed_off";
      gHelper.loadPic("texture/common/icons/" + l, r);
    }
    this.popTip.active = true;
    this.popTip.scale = 1.1;
    this.popTip.opacity = 255;
    var a = cc.scaleTo(.1, 1.25);
    var c = cc.scaleTo(.1, 1);
    var s = cc.delayTime(2);
    var d = cc.fadeTo(1, 0);
    var u = cc.callFunc(function () {
      o.popTip.active = false;
    });
    this.popTip.stopAllActions();
    this.popTip.runAction(cc.sequence(a, c, s, d, u));
  };
  _ctor.prototype.screenStopClick = function () {
    this.curGameState == s.roll && (this.needQuickStop = true);
  };
  _ctor.prototype.screenMulClick = function (e) {
    if (this.curGameState == s.ready && !this.isAutoRoll && !this.isFree) {
      var t = e.getLocationX();
      var o = e.getLocationY();
      var i = this.rollNode.convertToWorldSpaceAR(cc.v2(0, 0));
      var n = (cc.winSize.width - $SJNW_config.SJNW_config.gw * $SJNW_config.SJNW_config.w) / 2;
      if (!(o < i.y + $SJNW_config.SJNW_config.gh || o > i.y + $SJNW_config.SJNW_config.gh * ($SJNW_config.SJNW_config.h + 1) || t < n || t > cc.winSize.width - n)) {
        var r = Math.floor((t - n) / $SJNW_config.SJNW_config.gw);
        var l = r <= 2 ? "right" : "left";
        var a = Math.floor((o - i.y) / $SJNW_config.SJNW_config.gh);
        var c = this.rollNode.children[r].getChildByName("" + a).getComponent($SJNW_item.SJNW_item).cardType;
        var d = "info_";
        c != $SJNW_config.SJNW_config.item_type.free && c != $SJNW_config.SJNW_config.item_type.baida || (d = "hu_");
        d += l;
        var u = this.itemInfoView.getChildByName("bg");
        for (var h = 0; h < this.itemInfoView.childrenCount; ++h) {
          var p = this.itemInfoView.children[h];
          "bg" != p.name && (p.active = false);
        }
        if (!u.active) {
          u.active = true;
          u.opacity = 0;
          var g = cc.fadeTo(.15, 130);
          u.stopAllActions();
          u.runAction(g);
        }
        var f = this.itemInfoView.getChildByName(d);
        f.active = true;
        if (c != $SJNW_config.SJNW_config.item_type.free && c != $SJNW_config.SJNW_config.item_type.baida) {
          var y = Object.keys($SJNW_config.SJNW_config.item_mul[c]);
          for (h = 0; h < y.length; ++h) {
            var S = y[h];
            f.getChildByName("count" + (y.length - h)).getComponent(cc.Label).string = S;
            f.getChildByName("mul" + (y.length - h)).getComponent(cc.Label).string = $SJNW_config.SJNW_config.item_mul[c][Number(S)];
          }
        } else {
          var C = f.children[0];
          var N = c == $SJNW_config.SJNW_config.item_type.free ? "当3个或更多夺宝符号出现在卷轴的任意位置时，免费旋转模式将被触发。" : "百搭符号可替代除夺宝符号外的所有符号。";
          C.getComponent(cc.Label).string = N;
          C.color = cc.color(251, 189, 33);
        }
        var b = f.getChildByName("card").getComponent($SJNW_item.SJNW_item);
        var B = "right" == l ? $SJNW_config.SJNW_config.gw / 2 : -$SJNW_config.SJNW_config.gw / 2;
        b.node.x = B;
        b.node.y = 0;
        b.reset();
        b.setType(c);
        b.playCheck();
        B = "right" == l ? 0 : $SJNW_config.SJNW_config.gw;
        var A = r * $SJNW_config.SJNW_config.gw + n + B;
        var w = (a + 1) * $SJNW_config.SJNW_config.gh + i.y - $SJNW_config.SJNW_config.gh / 2;
        var W = this.itemInfoView.convertToNodeSpaceAR(cc.v2(A, w));
        f.x = W.x;
        f.y = W.y;
        console.log("dddddddd:::========::", $SJNW_config.SJNW_config.check_sound[c]);
        gAudio.playSound($SJNW_config.SJNW_config.check_sound[c], _);
        var T = cc.fadeTo(.15, 255);
        f.opacity = 0;
        f.stopAllActions();
        f.runAction(T);
      }
    }
  };
  _ctor.prototype.screenMulFade = function () {
    var e = function (e) {
      var o = t.itemInfoView.children[e];
      var i = cc.fadeTo(.1, 0);
      var n = cc.callFunc(function () {
        o.active = false;
      });
      var r = cc.sequence(i, n);
      o.stopAllActions();
      o.runAction(r);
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
    this.freeAgain.getChildByName("bg").opacity = 0;
    var n = this.freeAgain.getChildByName("anim").getComponent(sp.Skeleton);
    n.setAnimation(0, "tc_start", false);
    n.setCompleteListener(function () {
      n.setCompleteListener(null);
      n.setAnimation(0, "tc_loop", true);
    });
    var r = this.freeBottomCount.getChildByName("count");
    var l = .8 / t;
    var a = cc.delayTime(l);
    var c = cc.callFunc(function () {
      var o = r.getComponent(cc.Label).string;
      Number(o) < e + t && (r.getComponent(cc.Label).string = "" + (Number(o) + 1));
    });
    var s = cc.sequence(a, c);
    var d = cc.repeatForever(s);
    r.stopAllActions();
    r.runAction(d);
    this.freeAgain.getChildByName("anim1").getComponent(sp.Skeleton).setAnimation(0, "shuzi-eff", true);
    var u = this.freeAgain.getChildByName("win");
    u.scale = 0;
    u.getChildByName("count").getComponent(cc.Label).string = t;
    u.stopAllActions();
    a = cc.delayTime(0);
    var h = cc.scaleTo(.2, 1);
    u.runAction(cc.sequence(a, h));
    a = cc.delayTime(2.3);
    var p = cc.fadeTo(.1, 0);
    c = cc.callFunc(function () {
      r.stopAllActions();
      i.freeAgain.active = false;
      o();
    });
    this.freeAgain.stopAllActions();
    this.freeAgain.runAction(cc.sequence(a, p, c));
  };
  _ctor.prototype.resetLineNode = function () {
    for (var e = 0; e < this.lineAnim.childrenCount; ++e) {
      this.lineAnim.children[e].active = false;
    }
    for (e = 0; e < this.lineId.childrenCount; ++e) {
      this.lineId.children[e].active = false;
    }
  };
  _ctor.prototype.showLineAnim = function (e, t) {
    var o = this.lineAnim.getChildByName("" + e);
    o.active = true;
    o.getComponent(sp.Skeleton).setAnimation(0, "line_" + e, true);
    this.scheduleOnce(function () {
      t && t();
    }, .5);
    this.lineId.getChildByName("l" + e).active = true;
  };
  _ctor.prototype.playWomenAnim = function (e, t, o) {
    var i = this;
    var n = function (r) {
      if (r >= e.length) {
        o && o();
      } else {
        var l = r == e.length - 1;
        i.women.setAnimation(0, e[r], l);
        i.women.setCompleteListener(function () {
          i.women.setCompleteListener(null);
          t && t();
          i.womenState = e[r];
          n(++r);
        });
      }
    };
    n(0);
  };
  _ctor.prototype.setPaoMul = function (e) {
    var t = this.testServer.stageConfig[this.testServer.satgeSel];
    for (var o = 0; o < 4; ++o) {
      var i = this.beishuFrame.getSpriteFrame("X" + t[o]);
      var n = this.beishuFrame.getSpriteFrame("X" + t[o] + "G");
      this.node.getChildByName("top").getChildByName("pao" + (o + 1));
      if (o == e) {
        this.paoLiangNum1[o].node.active = true;
        this.paoAnNum1[o].node.active = false;
        this.paoLiangNum1[o].spriteFrame = i;
      } else {
        this.paoLiangNum1[o].node.active = false;
        this.paoAnNum1[o].node.active = true;
        this.paoAnNum1[o].spriteFrame = n;
      }
    }
  };
  _ctor.prototype.updateWomenIdle = function (e) {
    if ("idle_01" == this.womenState) {
      this.womenIdleTime.cur += e;
      if (this.womenIdleTime.cur > this.womenIdleTime.max) {
        this.womenIdleTime.cur = 0;
        var t = 1 == gHelper.random(1, 2) ? "idle_02" : "idle_03";
        this.playWomenAnim([t, "idle_01"]);
      }
    } else {
      this.womenIdleTime.cur = 0;
    }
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
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "lineAnim", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "lineId", undefined);
  cc__decorate([ccp_property(cc.Prefab)], _ctor.prototype, "betDetail", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "women", undefined);
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "beishuFrame", undefined);
  cc__decorate([ccp_property(cc.Sprite)], _ctor.prototype, "paoLiangNum1", undefined);
  cc__decorate([ccp_property(cc.Sprite)], _ctor.prototype, "paoLiangNum2", undefined);
  cc__decorate([ccp_property(cc.Sprite)], _ctor.prototype, "paoAnNum1", undefined);
  cc__decorate([ccp_property(cc.Sprite)], _ctor.prototype, "paoAnNum2", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($GameBase.GameBase);
exports.SJNW_main = exp_SJNW_main;