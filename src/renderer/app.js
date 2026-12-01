'use strict';

(function () {
  const Calc = window.SalaryCalc;
  const Defaults = window.SalaryDefaults;

  const $ = (id) => document.getElementById(id);

  const ui = {
    widget: $('widget'),
    headerTitle: $('headerTitle'),
    mainView: $('mainView'),
    settingsView: $('settingsView'),
    dateLabel: $('dateLabel'),
    dayBadge: $('dayBadge'),
    todayAmount: $('todayAmount'),
    statusText: $('statusText'),
    pulse: $('pulse'),
    dayBar: $('dayBar'),
    dayPercent: $('dayPercent'),
    dayRange: $('dayRange'),
    monthTag: $('monthTag'),
    monthAmount: $('monthAmount'),
    monthSub: $('monthSub'),
    monthBar: $('monthBar'),
    netTag: $('netTag'),
    netAmount: $('netAmount'),
    netSub: $('netSub'),
    netBar: $('netBar'),
    rateInfo: $('rateInfo'),
    modeChip: $('modeChip'),
    pinBtn: $('pinBtn'),
    settingsBtn: $('settingsBtn'),
    payslipBtn: $('payslipBtn'),
    payslipView: $('payslipView'),
    payslipMonth: $('payslipMonth'),
    payslipHint: $('payslipHint'),
    payslipBackBtn: $('payslipBackBtn'),
    payslipFixed: $('payslipFixed'),
    payslipDailyLabel: $('payslipDailyLabel'),
    payslipDaily: $('payslipDaily'),
    payslipOvertimeRow: $('payslipOvertimeRow'),
    payslipOvertimeLabel: $('payslipOvertimeLabel'),
    payslipOvertime: $('payslipOvertime'),
    payslipCurrentOvertimeRow: $('payslipCurrentOvertimeRow'),
    payslipCurrentOvertimeLabel: $('payslipCurrentOvertimeLabel'),
    payslipCurrentOvertime: $('payslipCurrentOvertime'),
    payslipComp: $('payslipComp'),
    payslipConversionRow: $('payslipConversionRow'),
    payslipConversionLabel: $('payslipConversionLabel'),
    payslipConversion: $('payslipConversion'),
    payslipCurrentConversionRow: $('payslipCurrentConversionRow'),
    payslipCurrentConversionLabel: $('payslipCurrentConversionLabel'),
    payslipCurrentConversion: $('payslipCurrentConversion'),
    payslipBonusRow: $('payslipBonusRow'),
    payslipBonusLabel: $('payslipBonusLabel'),
    payslipBonus: $('payslipBonus'),
    payslipBonusTaxRow: $('payslipBonusTaxRow'),
    payslipBonusTaxLabel: $('payslipBonusTaxLabel'),
    payslipBonusTax: $('payslipBonusTax'),
    payslipGross: $('payslipGross'),
    payslipInsurance: $('payslipInsurance'),
    payslipCumulativeTaxable: $('payslipCumulativeTaxable'),
    payslipTaxRate: $('payslipTaxRate'),
    payslipTax: $('payslipTax'),
    payslipParty: $('payslipParty'),
    payslipNet: $('payslipNet'),
    hideBtn: $('hideBtn'),
    quitBtn: $('quitBtn'),
    moneyBtn: $('moneyBtn'),
    moneyRain: $('moneyRain'),
    moneyCanvas: $('moneyCanvas'),
    customBg: $('customBg'),
    bgTint: $('bgTint'),
    themeSelect: $('themeSelect'),
    bgPickBtn: $('bgPickBtn'),
    bgClearBtn: $('bgClearBtn'),
    bgFileInput: $('bgFileInput'),
    bgOpacityRow: $('bgOpacityRow'),
    bgOpacity: $('bgOpacity'),
    bgOpacityValue: $('bgOpacityValue'),
    doneBtn: $('doneBtn'),
    resetBtn: $('resetBtn'),
    baseSalary: $('baseSalary'),
    bonusSalary: $('bonusSalary'),
    raiseMonth: $('raiseMonth'),
    raiseBase: $('raiseBase'),
    raiseBonus: $('raiseBonus'),
    raiseInsuranceBase: $('raiseInsuranceBase'),
    raiseAddBtn: $('raiseAddBtn'),
    raiseList: $('raiseList'),
    raiseError: $('raiseError'),
    workStart: $('workStart'),
    workEnd: $('workEnd'),
    lunchStart: $('lunchStart'),
    lunchEnd: $('lunchEnd'),
    overtimeDate: $('overtimeDate'),
    overtimeStart: $('overtimeStart'),
    overtimeEnd: $('overtimeEnd'),
    overtimeRest1Start: $('overtimeRest1Start'),
    overtimeRest1End: $('overtimeRest1End'),
    overtimeRest2Start: $('overtimeRest2Start'),
    overtimeRest2End: $('overtimeRest2End'),
    overtimeAddBtn: $('overtimeAddBtn'),
    overtimeComp: $('overtimeComp'),
    overtimeList: $('overtimeList'),
    compConversionEnabled: $('compConversionEnabled'),
    compConversionHours: $('compConversionHours'),
    compConversionHoursRow: $('compConversionHoursRow'),
    overtimeError: $('overtimeError'),
    insuranceBase: $('insuranceBase'),
    socialEnabled: $('socialEnabled'),
    socialMode: $('socialMode'),
    socialValue: $('socialValue'),
    socialUnit: $('socialUnit'),
    housingFundEnabled: $('housingFundEnabled'),
    housingFundMode: $('housingFundMode'),
    housingFundValue: $('housingFundValue'),
    housingFundUnit: $('housingFundUnit'),
    insurancePreview: $('insurancePreview'),
    taxReduction: $('taxReduction'),
    taxReductionPreview: $('taxReductionPreview'),
    taxReductionStart: $('taxReductionStart'),
    taxReductionEnd: $('taxReductionEnd'),
    taxReductionAddBtn: $('taxReductionAddBtn'),
    taxReductionList: $('taxReductionList'),
    taxReductionError: $('taxReductionError'),
    taxAnchorMonth: $('taxAnchorMonth'),
    taxAnchorIncome: $('taxAnchorIncome'),
    taxAnchorTaxable: $('taxAnchorTaxable'),
    taxAnchorTaxPaid: $('taxAnchorTaxPaid'),
    taxBanner: $('taxBanner'),
    taxBannerOpenBtn: $('taxBannerOpenBtn'),
    taxCalibrationOpenBtn: $('taxCalibrationOpenBtn'),
    taxCalibrationModal: $('taxCalibrationModal'),
    taxCalibrationCloseBtn: $('taxCalibrationCloseBtn'),
    taxCalibrationCancelBtn: $('taxCalibrationCancelBtn'),
    taxCalibrationSaveBtn: $('taxCalibrationSaveBtn'),
    taxCalibrationError: $('taxCalibrationError'),
    taxCalibrationStatus: $('taxCalibrationStatus'),
    taxCumulativePreview: $('taxCumulativePreview'),
    taxRatePreview: $('taxRatePreview'),
    taxPreview: $('taxPreview'),
    bonusMonth: $('bonusMonth'),
    bonusAmount: $('bonusAmount'),
    bonusTaxMode: $('bonusTaxMode'),
    bonusTaxPaid: $('bonusTaxPaid'),
    bonusAddBtn: $('bonusAddBtn'),
    bonusList: $('bonusList'),
    bonusError: $('bonusError'),
    partyDues: $('partyDues'),
    alwaysOnTop: $('alwaysOnTop'),
    openAtLogin: $('openAtLogin'),
    openAtLoginRow: $('openAtLoginRow'),
    updateCheckBtn: $('updateCheckBtn'),
    autoUpdateCheck: $('autoUpdateCheck'),
    autoInstallUpdates: $('autoInstallUpdates'),
    updateStatus: $('updateStatus'),
    currentVersion: $('currentVersion'),
    previewDaily: $('previewDaily'),
    previewDailyLabel: $('previewDailyLabel'),
    previewFixed: $('previewFixed'),
    previewSaturday: $('previewSaturday'),
    previewOvertimeLabel: $('previewOvertimeLabel'),
    previewOvertime: $('previewOvertime'),
    previewDeferredOvertimeRow: $('previewDeferredOvertimeRow'),
    previewDeferredOvertimeLabel: $('previewDeferredOvertimeLabel'),
    previewDeferredOvertime: $('previewDeferredOvertime'),
    previewComp: $('previewComp'),
    previewConversionRow: $('previewConversionRow'),
    previewConversionLabel: $('previewConversionLabel'),
    previewConversion: $('previewConversion'),
    previewDeferredConversionRow: $('previewDeferredConversionRow'),
    previewDeferredConversionLabel: $('previewDeferredConversionLabel'),
    previewDeferredConversion: $('previewDeferredConversion'),
    previewBonusRow: $('previewBonusRow'),
    previewBonusLabel: $('previewBonusLabel'),
    previewBonus: $('previewBonus'),
    previewBonusTaxRow: $('previewBonusTaxRow'),
    previewBonusTaxLabel: $('previewBonusTaxLabel'),
    previewBonusTax: $('previewBonusTax'),
    previewMonth: $('previewMonth'),
    previewInsurance: $('previewInsurance'),
    previewTax: $('previewTax'),
    previewParty: $('previewParty'),
    previewNet: $('previewNet'),
    previewNote: $('previewNote')
  };

  const moneyFormatter = new Intl.NumberFormat('zh-CN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  let settings = Object.assign({}, Defaults.DEFAULT_SETTINGS);
  let computed = null;
  let packaged = false;
  let view = 'widget';

  let pendingPatch = {};
  let pendingRefresh = false;
  let settingsGeneration = 0;
  let saveTimer = null;
  let tickTimer = null;
  let moneyAnimation = null;
  let moneyParticles = [];
  let moneyCtx = null;
  let moneyStart = 0;
  let moneyLast = 0;
  let moneyWidth = 0;
  let moneyHeight = 0;
  let lastHour = null;
  let appVersion = '';
  let updateUrl = '';
  let updateChecking = false;
  let autoUpdateTimer = null;

  init();

  async function init() {
    try {
      const state = await window.salary.getState();
      if (state && state.settings) settings = state.settings;
      packaged = !!(state && state.packaged);
      appVersion = (state && state.version) || '';
    } catch (error) {
      console.error('读取设置失败', error);
    }

    fillFormValues();
    bindEvents();

    computed = Calc.compute(new Date(), settings);
    render();
    updatePinButton();
    scheduleAutoUpdateCheck();

    clearInterval(tickTimer);
    tickTimer = setInterval(() => {
      const now = new Date();
      computed = Calc.compute(now, settings);
      render();
      const hourKey = now.getFullYear() * 1000000 + now.getMonth() * 10000 +
        now.getDate() * 100 + now.getHours();
      if (lastHour === null) {
        lastHour = hourKey;
      } else if (hourKey !== lastHour) {
        lastHour = hourKey;
        if (settings.moneyEffect && view === 'widget') triggerMoneyRain();
      }
    }, 100);

    if (window.salary.onDebugView) {
      window.salary.onDebugView((target) => {
        if (target === 'settings') openSettings();
        else if (target === 'payslip') openPayslip();
      });
    }
    if (window.salary.onSettingsUpdated) {
      window.salary.onSettingsUpdated((updated) => {
        if (!updated) return;
        settingsGeneration += 1;
        settings = updated;
        fillFormValues();
        updatePinButton();
        scheduleAutoUpdateCheck();
        computed = Calc.compute(new Date(), settings);
        render();
      });
    }
  }

  /* ----------------------------- 渲染 ----------------------------- */

  function render() {
    const c = computed;
    if (!c) return;

    ui.widget.classList.toggle('is-rest', c.dayType === 'rest');
    ui.widget.classList.toggle('is-overtime', c.dayType === 'overtime');
    ui.widget.classList.toggle('is-comp', !!c.todayIsComp);

    let badgeText;
    let badgeClass = 'badge';
    if (c.dayType === 'overtime') {
      if (c.todayIsComp) {
        badgeText = c.overtimeKind === 'weekend' ? '周末加班 · 转调休' : '月末周六 · 转调休';
        badgeClass += ' badge-comp';
      } else {
        badgeText = c.overtimeKind === 'weekend' ? '周末加班 ×2 · 下月发放' : '月末周六 ×2';
        badgeClass += ' badge-overtime';
      }
    } else if (c.dayType === 'rest') {
      badgeText = '休息日';
      badgeClass += ' badge-rest';
    } else {
      badgeText = '工作日';
    }
    if (ui.dayBadge.className !== badgeClass) ui.dayBadge.className = badgeClass;
    setText(ui.dayBadge, badgeText);

    setText(ui.dateLabel, c.dateLabel);
    setText(ui.todayAmount, formatMoney(c.todayEarned));
    if (ui.todayAmount) {
      ui.todayAmount.title = (c.dayType === 'overtime' && !c.todayIsComp)
        ? '今日加班费将在下月工资发放'
        : '';
    }
    setText(ui.statusText, statusText(c));

    const pulseClass = 'pulse is-' + c.phase;
    if (ui.pulse.className !== pulseClass) ui.pulse.className = pulseClass;

    ui.dayBar.style.width = (c.fraction * 100).toFixed(3) + '%';
    setText(ui.dayPercent, formatPercent(c.fraction));
    setText(ui.dayRange, workRangeText(c));

    setText(ui.monthTag, c.monthLabel);
    setText(ui.monthAmount, '¥' + formatMoney(c.monthly));
    setText(ui.monthSub, '预计 ¥' + formatMoney(c.monthProjected));
    ui.monthBar.style.width = (c.monthPercent * 100).toFixed(2) + '%';
    if (ui.monthAmount) {
      ui.monthAmount.title = '固定月薪已赚 ¥' + formatMoney(c.monthlyFixed) +
        ' · 上月加班 ¥' + formatMoney(c.deferredOvertimeTotal) +
        ' · 年终奖 ¥' + formatMoney(c.bonusAmount);
    }

    setText(ui.netTag, c.monthLabel);
    setText(ui.netAmount, '¥' + formatMoney(c.netMonthly));
    setText(ui.netSub, '税前 ¥' + formatMoney(c.monthProjected));
    ui.netBar.style.width = (c.monthPercent * 100).toFixed(2) + '%';
    if (ui.netAmount) {
      ui.netAmount.title = '五险一金 ¥' + formatMoney(c.insuranceTotal) +
        ' · 工资个税 ¥' + formatMoney(c.salaryTax) +
        ' · 年终奖个税 ¥' + formatMoney(c.bonusTax) +
        ' · 党费 ¥' + formatMoney(c.partyDues);
    }

    setText(ui.rateInfo, rateText(c));
    setText(ui.modeChip, '本月调休 ' + c.monthCompDays + ' 天');
    if (ui.modeChip) {
      ui.modeChip.title = '月末周六自动转调休' +
        (c.monthCompOvertimeDays > 0 ? '，另有 ' + c.monthCompOvertimeDays + ' 天加班转调休' : '') +
        (c.conversionEnabled ? '，本月兑换 ' + trimNumber(c.conversionHours) + ' 小时（下月发放）' : '') +
        (c.deferredOvertimeTotal > 0 ? '，本月发放上月加班/兑换 ¥' + formatMoney(c.deferredOvertimeTotal) : '');
    }

    updateDerivedUI(c);
  }

  function statusText(c) {
    const countdown = formatCountdown(c.countdownSeconds);
    if (c.todayIsComp) {
      const label = c.overtimeKind === 'weekend' ? '周末加班' : '月末周六';
      switch (c.phase) {
        case 'before': return '距上班 ' + countdown + ' · 今日转调休';
        case 'lunch': return '午休中 · 转调休 · 还有 ' + countdown;
        case 'working': return label + '加班中 · 转调休 · 距下班 ' + countdown;
        case 'after': return '今日已下班 · 已转调休';
        default: return '今日转调休';
      }
    }
    switch (c.phase) {
      case 'before':
        return '距上班 ' + countdown;
      case 'lunch':
        return (c.overtimeKind === 'weekend' ? '休息中 · 还有 ' : '午休中 · 还有 ') + countdown + ' 继续';
      case 'working':
        if (c.dayType === 'overtime') {
          const overtimeLabel = c.overtimeKind === 'weekend' ? '周末加班中 · 下月发放' : '月末周六加班中';
          return overtimeLabel + ' · 距下班 ' + countdown;
        }
        return '上班中 · 距下班 ' + countdown;
      case 'after':
        return '今日已下班 · 明天继续';
      default:
        return '休息日 · 好好休息，明天再赚';
    }
  }

  function rateText(c) {
    if (c.todayIsComp) return '今日转调休 · 不计工资';
    const normalHourly = c.totalWorkSeconds > 0
      ? c.normalDailyAmount / (c.totalWorkSeconds / 3600)
      : 0;
    if (c.dayType === 'rest') {
      return '工作日日薪 ¥' + formatMoney(c.normalDailyAmount) + ' · 时薪 ¥' + formatMoney(normalHourly);
    }
    const label = c.dayType === 'overtime' ? '今日双倍（下月发放）' : '日薪';
    return label + ' ¥' + formatMoney(c.dayAmount) + ' · 时薪 ¥' + formatMoney(c.hourlyRate);
  }

  function workRangeText(c) {
    const period = Calc.workPeriod(settings, new Date());
    const restMinutes = Math.round(period.restSeconds / 60);
    let text = formatClock(period.start) + ' – ' + formatClock(period.end);
    if (restMinutes > 0) {
      const label = c && c.overtimeKind === 'weekend' ? '休息 ' : '午休 ';
      text += ' · ' + label + trimNumber(restMinutes / 60) + 'h';
    }
    return text;
  }

  function formatClock(totalSeconds) {
    const total = Math.max(0, Math.round(totalSeconds));
    return pad2(Math.floor(total / 3600)) + ':' + pad2(Math.floor((total % 3600) / 60));
  }

  function updateDerivedUI(c) {
    if (!c) return;
    if (ui.openAtLoginRow) ui.openAtLoginRow.hidden = !packaged;
    setText(ui.previewFixed, '¥' + formatMoney(c.fixedMonthly));
    setText(ui.previewDailyLabel, '工作日日薪（' + c.monthlyWorkdays + ' 天）');
    setText(ui.previewDaily, '¥' + formatMoney(c.normalDailyAmount));
    setText(ui.previewSaturday, c.monthEndCompDays + ' 天');
    let overtimeLabel = '本月加班（下月发放）';
    if (c.monthOvertimeDays > 0) {
      overtimeLabel += '（' + c.monthOvertimeDays + ' 天';
      if (c.monthCompOvertimeDays > 0) overtimeLabel += '，' + c.monthCompOvertimeDays + ' 天转调休';
      overtimeLabel += '）';
    }
    setText(ui.previewOvertimeLabel, overtimeLabel);
    setText(ui.previewOvertime, '¥' + formatMoney(c.monthOvertime));

    if (ui.previewDeferredOvertimeRow) {
      ui.previewDeferredOvertimeRow.hidden = c.deferredOvertimePay <= 0;
    }
    if (c.deferredOvertimePay > 0) {
      let deferredLabel = '上月加班（本月发放）';
      if (c.deferredOvertimeDays > 0) deferredLabel += '（' + c.deferredOvertimeDays + ' 天）';
      setText(ui.previewDeferredOvertimeLabel, deferredLabel);
      setText(ui.previewDeferredOvertime, '¥' + formatMoney(c.deferredOvertimePay));
    }

    setText(ui.previewComp, c.monthCompDays + ' 天');
    const conversion = currentCompConversion();
    const conversionEnabled = !!conversion.enabled;
    if (ui.compConversionHoursRow) ui.compConversionHoursRow.hidden = !conversionEnabled;
    if (ui.previewConversionRow) ui.previewConversionRow.hidden = !conversionEnabled;
    if (conversionEnabled) {
      setText(ui.previewConversionLabel,
        '本月兑换（下月发放，' + trimNumber(conversion.hours) + ' 小时）');
      setText(ui.previewConversion, '¥' + formatMoney(c.conversionPay));
    }

    if (ui.previewDeferredConversionRow) {
      ui.previewDeferredConversionRow.hidden = c.deferredConversionPay <= 0;
    }
    if (c.deferredConversionPay > 0) {
      setText(ui.previewDeferredConversionLabel,
        '上月兑换（本月发放，' + trimNumber(c.deferredConversionHours) + ' 小时）');
      setText(ui.previewDeferredConversion, '¥' + formatMoney(c.deferredConversionPay));
    }

    if (ui.previewBonusRow) ui.previewBonusRow.hidden = c.bonusAmount <= 0;
    if (c.bonusAmount > 0) {
      const mode = c.bonusCombinedAmount > 0 && c.bonusSeparateAmount > 0
        ? '单独 + 并入'
        : (c.bonusCombinedAmount > 0 ? '并入综合所得' : '单独计税');
      setText(ui.previewBonusLabel, '本月年终奖（' + mode + '）');
      setText(ui.previewBonus, '¥' + formatMoney(c.bonusAmount));
    }
    if (ui.previewBonusTaxRow) ui.previewBonusTaxRow.hidden = c.bonusTax <= 0;
    if (c.bonusTax > 0) {
      setText(ui.previewBonusTaxLabel, '年终奖个税（单独计税）');
      setText(ui.previewBonusTax, '¥' + formatMoney(c.bonusTax));
    }

    setText(ui.previewMonth, '¥' + formatMoney(c.monthProjected));
    setText(ui.previewInsurance, '¥' + formatMoney(c.insuranceTotal));
    setText(ui.previewTax, '¥' + formatMoney(c.salaryTax));
    setText(ui.previewParty, '¥' + formatMoney(c.partyDues));
    setText(ui.previewNet, '¥' + formatMoney(c.netMonthly));
    setText(ui.insurancePreview, '¥' + formatMoney(c.insuranceTotal));
    setText(ui.taxPreview, '¥' + formatMoney(c.salaryTax));
    setText(ui.taxReductionPreview, '¥' + formatMoney(c.taxReduction) + ' / 月');
    setText(ui.taxCumulativePreview, '¥' + formatMoney(c.taxCumulativeTaxable));
    setText(ui.taxRatePreview, trimNumber(c.taxRateApplied) + '%');

    const calibrated = !!c.taxCalibrated;
    if (ui.taxBanner) ui.taxBanner.hidden = calibrated;
    setText(ui.taxCalibrationStatus, calibrated ? '已校准' : '未校准');

    const note = '固定月薪 = 基础 + 绩效 = ¥' + formatMoney(c.fixedMonthly) +
      '，按当月 ' + c.monthlyWorkdays + ' 个工作日摊算（日薪 ¥' + formatMoney(c.normalDailyAmount) + '）。' +
      '月末周六自动转调休，不计工资；发工资的周末加班与兑换配额在次月发放并计税；' +
      '年终奖按所选方式单独计税或并入发放当月综合所得。' +
      '个税按累计预扣法逐月滚算（本月工资适用 ' + trimNumber(c.taxRateApplied) + '% 档），' +
      '本月到手 = 税前 − 五险一金 − 工资个税 − 年终奖个税 − 党费。';
    setText(ui.previewNote, note);
  }

  /* ----------------------------- 表单 ----------------------------- */

  function fillFormValues(force) {
    // 保存回包会刷新表单；正在输入/编辑的控件跳过，避免打断用户
    const setValue = (input, value) => {
      if (force || document.activeElement !== input) input.value = value;
    };

    const now = new Date();
    const salary = Calc.salaryForMonth(settings, now.getFullYear(), now.getMonth());
    setValue(ui.baseSalary, trimNumber(salary.baseSalary));
    setValue(ui.bonusSalary, trimNumber(salary.bonusSalary));
    setValue(ui.workStart, settings.workStart);
    setValue(ui.workEnd, settings.workEnd);
    setValue(ui.lunchStart, settings.lunchStart);
    setValue(ui.lunchEnd, settings.lunchEnd);

    const restDefaults = Defaults.DEFAULT_SETTINGS.overtimeRests;
    const overtimeRests = Array.isArray(settings.overtimeRests) ? settings.overtimeRests : [];
    const rest0 = Object.assign({}, restDefaults[0], overtimeRests[0]);
    const rest1 = Object.assign({}, restDefaults[1], overtimeRests[1]);
    setValue(ui.overtimeRest1Start, rest0.start);
    setValue(ui.overtimeRest1End, rest0.end);
    setValue(ui.overtimeRest2Start, rest1.start);
    setValue(ui.overtimeRest2End, rest1.end);

    ui.alwaysOnTop.checked = !!settings.alwaysOnTop;
    ui.openAtLogin.checked = !!settings.openAtLogin;
    ui.autoUpdateCheck.checked = settings.autoUpdateCheck !== false;
    ui.autoInstallUpdates.checked = settings.autoInstallUpdates !== false;
    setText(ui.currentVersion, appVersion ? 'v' + appVersion : '');

    const insurance = settings.insurance || {};
    const social = insurance.social || {};
    const housingFund = insurance.housingFund || {};
    setValue(ui.insuranceBase, insurance.base == null ? '' : trimNumber(insurance.base));
    ui.socialEnabled.checked = social.enabled !== false;
    ui.socialMode.value = social.mode === 'fixed' ? 'fixed' : 'ratio';
    setValue(ui.socialValue, trimNumber(social.mode === 'fixed' ? social.amount : social.ratio));
    setText(ui.socialUnit, social.mode === 'fixed' ? '元' : '%');
    ui.housingFundEnabled.checked = housingFund.enabled !== false;
    ui.housingFundMode.value = housingFund.mode === 'fixed' ? 'fixed' : 'ratio';
    setValue(ui.housingFundValue, trimNumber(housingFund.mode === 'fixed'
      ? housingFund.amount
      : housingFund.ratio));
    setText(ui.housingFundUnit, housingFund.mode === 'fixed' ? '元' : '%');

    const tax = settings.tax || {};
    setValue(ui.taxReduction, '0');
    const yearStart = new Date().getFullYear() + '-01';
    if (ui.taxReductionStart && !ui.taxReductionStart.value) {
      ui.taxReductionStart.value = yearStart;
    }
    setValue(ui.taxAnchorMonth, tax.anchorMonth || '');
    setValue(ui.taxAnchorIncome, tax.anchorIncome == null ? '' : trimNumber(tax.anchorIncome));
    setValue(ui.taxAnchorTaxable, tax.anchorTaxable == null ? '' : trimNumber(tax.anchorTaxable));
    setValue(ui.taxAnchorTaxPaid, tax.anchorTaxPaid == null ? '' : trimNumber(tax.anchorTaxPaid));
    if (ui.taxAnchorMonth) ui.taxAnchorMonth.max = currentMonthKey();
    if (ui.bonusMonth && !ui.bonusMonth.value) {
      ui.bonusMonth.value = currentMonthKey();
    }
    setValue(ui.partyDues, trimNumber(settings.partyDues || 0));

    ui.themeSelect.value = settings.theme === 'light' ? 'light' : 'dark';
    const backgroundOpacity = Number(settings.backgroundOpacity);
    setValue(ui.bgOpacity, String(Math.round(
      (Number.isFinite(backgroundOpacity) ? backgroundOpacity : 0.55) * 100)));

    const conversion = currentCompConversion();
    ui.compConversionEnabled.value = conversion.enabled ? 'yes' : 'no';
    setValue(ui.compConversionHours, trimNumber(conversion.hours || 0));

    renderOvertimeList();
    renderRaiseList();
    renderBonusList();
    renderTaxReductionList();
    if (ui.raiseMonth && !ui.raiseMonth.value) ui.raiseMonth.value = currentMonthKey();
  }

  function bindEvents() {
    ui.pinBtn.addEventListener('click', () => {
      commit({ alwaysOnTop: !settings.alwaysOnTop }, { refresh: true });
    });

    ui.settingsBtn.addEventListener('click', () => {
      if (view === 'settings') closeSettings();
      else openSettings();
    });
    ui.payslipBtn.addEventListener('click', () => {
      if (view === 'payslip') closePayslip();
      else openPayslip();
    });
    ui.payslipBackBtn.addEventListener('click', closePayslip);
    ui.payslipMonth.addEventListener('change', renderPayslip);

    ui.hideBtn.addEventListener('click', () => window.salary.hide());
    ui.quitBtn.addEventListener('click', () => window.salary.hide());
    ui.moneyBtn.addEventListener('click', () => {
      const enabled = !settings.moneyEffect;
      commit({ moneyEffect: enabled }, { refresh: true });
      if (enabled) {
        if (view === 'widget') setTimeout(triggerMoneyRain, 120);
      } else {
        clearMoneyRain();
      }
    });

    ui.themeSelect.addEventListener('change', () => {
      commit({ theme: ui.themeSelect.value === 'light' ? 'light' : 'dark' },
        { refresh: true });
    });

    ui.bgPickBtn.addEventListener('click', () => ui.bgFileInput.click());
    ui.bgClearBtn.addEventListener('click', () => {
      commit({ customBackground: '' }, { refresh: true });
    });
    ui.bgFileInput.addEventListener('change', onBackgroundPicked);
    ui.bgOpacity.addEventListener('input', () => {
      const percent = Math.min(100, Math.max(0, Number(ui.bgOpacity.value) || 0));
      setText(ui.bgOpacityValue, Math.round(percent) + '%');
      commit({ backgroundOpacity: percent / 100 });
    });
    ui.doneBtn.addEventListener('click', closeSettings);
    ui.resetBtn.addEventListener('click', resetSettings);

    bindSalaryInput(ui.baseSalary, 'baseSalary');
    bindSalaryInput(ui.bonusSalary, 'bonusSalary');
    bindRaiseForm();

    bindTime('workStart', 'workStart');
    bindTime('workEnd', 'workEnd');
    bindTime('lunchStart', 'lunchStart');
    bindTime('lunchEnd', 'lunchEnd');

    bindCheckbox('alwaysOnTop', 'alwaysOnTop');
    bindCheckbox('openAtLogin', 'openAtLogin');

    ui.updateCheckBtn.addEventListener('click', () => {
      if (updateUrl) {
        window.salary.openUpdate(updateUrl);
        return;
      }
      checkForUpdate(false);
    });
    ui.autoUpdateCheck.addEventListener('change', () => {
      commit({ autoUpdateCheck: ui.autoUpdateCheck.checked }, { refresh: true });
      scheduleAutoUpdateCheck();
    });
    ui.autoInstallUpdates.addEventListener('change', () => {
      commit({ autoInstallUpdates: ui.autoInstallUpdates.checked }, { refresh: true });
    });

    ui.overtimeAddBtn.addEventListener('click', addOvertimeDay);
    ui.overtimeList.addEventListener('click', onOvertimeListClick);
    ui.overtimeList.addEventListener('change', onOvertimeListChange);
    bindCompConversion();
    [ui.overtimeDate, ui.overtimeStart, ui.overtimeEnd].forEach((input) => {
      input.addEventListener('input', clearOvertimeError);
    });

    bindOvertimeRests();
    bindDeductions();
    bindBonus();

    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      if (ui.taxCalibrationModal && !ui.taxCalibrationModal.hidden) {
        closeTaxCalibration();
        return;
      }
      if (view === 'settings') closeSettings();
      else if (view === 'payslip') closePayslip();
    });
  }

  /* --------------------------- 薪资 / 调薪记录 --------------------------- */

  function currentMonthKey() {
    const now = new Date();
    return now.getFullYear() + '-' + pad2(now.getMonth() + 1);
  }

  /** 当前月份的兑换配额；旧版单月字段仅在还没有按月记录时用于展示 */
  function currentCompConversion() {
    const key = currentMonthKey();
    const map = settings.compConversions && typeof settings.compConversions === 'object'
      ? settings.compConversions : {};
    if (Object.prototype.hasOwnProperty.call(map, key)) {
      return map[key] || { enabled: false, hours: 0 };
    }
    if (Object.keys(map).length === 0 && settings.compConversion) {
      return settings.compConversion;
    }
    return { enabled: false, hours: 0 };
  }

  function commitCompConversion(changes) {
    const key = currentMonthKey();
    const current = currentCompConversion();
    const next = Object.assign({}, current, changes);
    const map = Object.assign({}, settings.compConversions || {}, { [key]: next });
    commit({ compConversions: map }, { refresh: true });
  }

  function currentSalary() {
    const now = new Date();
    return Calc.salaryForMonth(settings, now.getFullYear(), now.getMonth());
  }

  // 修改当前月薪 = 追加 / 更新“从本月起”的调薪记录
  function bindSalaryInput(input, field) {
    input.addEventListener('input', () => {
      const raw = input.value.trim();
      if (raw === '') return;
      const value = Number(raw);
      if (!Number.isFinite(value) || value < 0 || value > 1e9) return;
      commitSalary(field, value);
    });
    input.addEventListener('blur', () => {
      const salary = currentSalary();
      const parsed = Number(input.value);
      const value = Math.min(1e9, Math.max(0, Number.isFinite(parsed) ? parsed : salary[field]));
      input.value = trimNumber(value);
      // 未修改时不登记调薪记录，避免仅仅聚焦再失焦就产生一条记录
      if (value !== salary[field]) commitSalary(field, value);
    });
  }

  function commitSalary(field, value) {
    const salary = currentSalary();
    const next = {
      baseSalary: field === 'baseSalary' ? value : salary.baseSalary,
      bonusSalary: field === 'bonusSalary' ? value : salary.bonusSalary
    };
    const month = currentMonthKey();
    const raises = (settings.salaryRaises || []).slice();
    const index = raises.findIndex((item) => item.month === month);
    if (index >= 0) {
      raises[index] = Object.assign({}, raises[index], next);
    } else {
      raises.push({
        month,
        baseSalary: next.baseSalary,
        bonusSalary: next.bonusSalary,
        insuranceBase: null
      });
    }
    commitRaises(raises, next);
  }

  // 调薪记录变化后同步“当前月薪”，保证未命中记录的月份使用同一默认值
  function commitRaises(raises, salaryPatch) {
    const now = new Date();
    const salary = Calc.salaryForMonth(
      Object.assign({}, settings, { salaryRaises: raises }),
      now.getFullYear(), now.getMonth());
    commit(Object.assign({
      salaryRaises: raises,
      baseSalary: salary.baseSalary,
      bonusSalary: salary.bonusSalary
    }, salaryPatch), { refresh: true });
  }

  function bindRaiseForm() {
    if (!ui.raiseAddBtn) return;
    ui.raiseAddBtn.addEventListener('click', addRaiseRecord);
    ui.raiseList.addEventListener('click', onRaiseListClick);
    [ui.raiseMonth, ui.raiseBase, ui.raiseBonus, ui.raiseInsuranceBase].forEach((input) => {
      input.addEventListener('input', clearRaiseError);
    });
    ui.raiseMonth.addEventListener('blur', () => {
      if (!ui.raiseMonth.value) ui.raiseMonth.value = currentMonthKey();
    });
  }

  function addRaiseRecord() {
    clearRaiseError();
    const month = ui.raiseMonth.value;
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) {
      showRaiseError('请选择生效月份');
      return;
    }
    const salary = currentSalary();
    const baseRaw = ui.raiseBase.value.trim();
    const bonusRaw = ui.raiseBonus.value.trim();
    const baseSalary = baseRaw === '' ? salary.baseSalary : Number(baseRaw);
    const bonusSalary = bonusRaw === '' ? salary.bonusSalary : Number(bonusRaw);
    if (!Number.isFinite(baseSalary) || baseSalary < 0 ||
        !Number.isFinite(bonusSalary) || bonusSalary < 0) {
      showRaiseError('请填写有效的月薪');
      return;
    }
    const insuranceRaw = ui.raiseInsuranceBase.value.trim();
    let insuranceBase = null;
    if (insuranceRaw !== '') {
      insuranceBase = Number(insuranceRaw);
      if (!Number.isFinite(insuranceBase) || insuranceBase < 0) {
        showRaiseError('五险基数需为非负数');
        return;
      }
    }

    const raises = (settings.salaryRaises || []).filter((item) => item.month !== month);
    raises.push({
      month,
      baseSalary: Math.min(1e9, baseSalary),
      bonusSalary: Math.min(1e9, bonusSalary),
      insuranceBase: insuranceBase == null ? null : Math.min(1e9, insuranceBase)
    });
    raises.sort((a, b) => (a.month < b.month ? -1 : a.month > b.month ? 1 : 0));

    ui.raiseMonth.value = currentMonthKey();
    ui.raiseBase.value = '';
    ui.raiseBonus.value = '';
    ui.raiseInsuranceBase.value = '';
    commitRaises(raises);
  }

  function onRaiseListClick(event) {
    const button = event.target.closest('.raise-remove');
    if (!button) return;
    const month = button.dataset.month;
    const raises = (settings.salaryRaises || []).filter((item) => item.month !== month);
    commitRaises(raises);
  }

  function renderRaiseList() {
    if (!ui.raiseList) return;
    ui.raiseList.textContent = '';
    const raises = Array.isArray(settings.salaryRaises) ? settings.salaryRaises : [];
    if (raises.length === 0) {
      const empty = document.createElement('li');
      empty.className = 'raise-empty';
      empty.textContent = '暂无调薪记录';
      ui.raiseList.appendChild(empty);
      return;
    }
    raises.forEach((record) => {
      const parsed = Calc.parseMonthKey(record.month);
      if (!parsed) return;
      const item = document.createElement('li');
      item.className = 'raise-item';

      const label = document.createElement('span');
      label.className = 'raise-month-label';
      label.textContent = parsed.year + '年' + (parsed.month + 1) + '月';

      const detail = document.createElement('span');
      detail.className = 'raise-detail';
      detail.textContent = '基础 ¥' + formatMoney(record.baseSalary) +
        ' · 绩效 ¥' + formatMoney(record.bonusSalary) +
        (record.insuranceBase != null ? ' · 五险基数 ¥' + formatMoney(record.insuranceBase) : '');

      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'raise-remove';
      remove.dataset.month = record.month;
      remove.title = '删除该调薪记录';
      remove.setAttribute('aria-label', '删除 ' + record.month + ' 的调薪记录');
      remove.textContent = '×';

      item.append(label, detail, remove);
      ui.raiseList.appendChild(item);
    });
  }

  function showRaiseError(message) {
    if (!ui.raiseError) return;
    ui.raiseError.textContent = message;
    ui.raiseError.hidden = false;
  }

  function clearRaiseError() {
    if (!ui.raiseError) return;
    ui.raiseError.hidden = true;
    ui.raiseError.textContent = '';
  }

  function bindTime(id, key) {
    const input = ui[id];

    const orderIsValid = (value) => {
      if (key === 'workStart') return toSeconds(value) < toSeconds(settings.workEnd);
      if (key === 'workEnd') return toSeconds(value) > toSeconds(settings.workStart);
      if (key === 'lunchStart') return toSeconds(value) <= toSeconds(settings.lunchEnd);
      if (key === 'lunchEnd') return toSeconds(value) >= toSeconds(settings.lunchStart);
      return true;
    };

    // 键盘输入小时时会出现 01:00 之类的中间值。
    // change 在输入过程中就会触发，此时不能立刻回退，否则第二位数字永远输不进去。
    input.addEventListener('change', () => {
      const value = input.value;
      if (!/^\d{2}:\d{2}$/.test(value)) return;
      if (!orderIsValid(value)) return;
      if (value === settings[key]) return;
      commit({ [key]: value }, { refresh: true });
    });

    // 离开输入框时再做最终校验，非法值才恢复原值。
    input.addEventListener('blur', () => {
      const value = input.value;
      if (!/^\d{2}:\d{2}$/.test(value) || !orderIsValid(value)) {
        input.value = settings[key];
        return;
      }
      if (value !== settings[key]) {
        commit({ [key]: value }, { refresh: true });
      }
    });
  }

  function bindCheckbox(id, key) {
    const input = ui[id];
    input.addEventListener('change', () => {
      commit({ [key]: input.checked }, { refresh: true });
    });
  }

  /* ----------------------------- 更新检查 ----------------------------- */

  async function checkForUpdate(auto) {
    if (updateChecking) return;
    updateChecking = true;
    setText(ui.updateStatus, '正在检查更新…');
    ui.updateCheckBtn.disabled = true;
    try {
      const result = await window.salary.checkUpdate();
      if (!result || result.error) {
        updateUrl = '';
        ui.updateCheckBtn.textContent = '检查更新';
        setText(ui.updateStatus, '检查更新失败：' + ((result && result.error) || '网络异常'));
        return;
      }
      if (result.hasUpdate) {
        updateUrl = result.url || '';
        ui.updateCheckBtn.textContent = '去下载 v' + result.latest;
        setText(ui.updateStatus,
          '发现新版本 v' + result.latest + '（当前 v' + result.current +
          '），点击「去下载」打开 Release 页面。');
        if (auto && settings.autoInstallUpdates) {
          setText(ui.updateStatus,
            '发现新版本 v' + result.latest + '，正在静默更新…');
          const install = await window.salary.installUpdate();
          if (install && install.ok) {
            setText(ui.updateStatus, '正在安装更新，应用即将重启…');
          } else {
            setText(ui.updateStatus,
              '静默更新失败：' + ((install && install.error) || '未知错误') +
              '，可点击「去下载」手动安装。');
          }
        }
      } else {
        updateUrl = '';
        ui.updateCheckBtn.textContent = '检查更新';
        setText(ui.updateStatus, '已是最新版本 v' + (result.current || appVersion) + '。');
      }
    } catch (error) {
      updateUrl = '';
      ui.updateCheckBtn.textContent = '检查更新';
      setText(ui.updateStatus, '检查更新失败：' + (error && error.message ? error.message : '未知错误'));
    } finally {
      updateChecking = false;
      ui.updateCheckBtn.disabled = false;
    }
  }

  function scheduleAutoUpdateCheck() {
    clearTimeout(autoUpdateTimer);
    autoUpdateTimer = null;
    if (settings.autoUpdateCheck === false) return;
    const now = new Date();
    const next = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 3, 0, 0);
    if (next.getTime() <= now.getTime()) next.setDate(next.getDate() + 1);
    autoUpdateTimer = setTimeout(() => {
      checkForUpdate(true);
      scheduleAutoUpdateCheck();
    }, Math.max(1000, next.getTime() - now.getTime()));
  }

  function onBackgroundPicked() {
    const file = ui.bgFileInput.files && ui.bgFileInput.files[0];
    ui.bgFileInput.value = '';
    if (!file || !/^image\//.test(file.type)) return;

    const reader = new FileReader();
    reader.onload = () => {
      const image = new Image();
      image.onload = () => {
        const maxSide = 1400;
        const scale = Math.min(1, maxSide / Math.max(image.width, image.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(image.width * scale));
        canvas.height = Math.max(1, Math.round(image.height * scale));
        const context = canvas.getContext('2d');
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
        commit({
          customBackground: dataUrl,
          backgroundOpacity: Number.isFinite(Number(settings.backgroundOpacity))
            ? settings.backgroundOpacity
            : 0.55
        }, { refresh: true });
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  /* --------------------------- 周末加班 --------------------------- */

  function addOvertimeDay() {
    clearOvertimeError();
    const date = parseDateInput(ui.overtimeDate.value);
    if (!date) {
      showOvertimeError('请选择加班日期');
      return;
    }
    if (date.getDay() !== 0 && date.getDay() !== 6) {
      showOvertimeError('只能添加周六或周日的加班');
      return;
    }
    if (Calc.isEndOfMonthSaturday(date)) {
      showOvertimeError('月末周六已自动转调休，无需重复添加');
      return;
    }

    const key = Calc.formatDateKey(date);
    const days = Array.isArray(settings.overtimeDays) ? settings.overtimeDays : [];
    if (days.some((entry) => entry.date === key)) {
      showOvertimeError('该日期已添加');
      return;
    }

    const workStart = ui.overtimeStart.value;
    const workEnd = ui.overtimeEnd.value;
    if (!workStart || !workEnd) {
      showOvertimeError('请填写加班起止时间');
      return;
    }
    if (toSeconds(workEnd) <= toSeconds(workStart)) {
      showOvertimeError('加班结束时间需晚于开始时间');
      return;
    }

    const next = days
      .concat({ date: key, workStart, workEnd, compTime: !!ui.overtimeComp.checked })
      .sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
    ui.overtimeDate.value = '';
    commit({ overtimeDays: next }, { refresh: true });
  }

  function onOvertimeListClick(event) {
    const button = event.target.closest('.overtime-remove');
    if (!button) return;
    const date = button.dataset.date;
    const days = (settings.overtimeDays || []).filter((entry) => entry.date !== date);
    commit({ overtimeDays: days }, { refresh: true });
  }

  function onOvertimeListChange(event) {
    const input = event.target.closest('.overtime-comp-check');
    if (!input) return;
    const date = input.dataset.date;
    const days = (settings.overtimeDays || []).map((entry) =>
      entry.date === date ? Object.assign({}, entry, { compTime: input.checked }) : entry);
    commit({ overtimeDays: days }, { refresh: true });
  }

  function renderOvertimeList() {
    if (!ui.overtimeList) return;
    ui.overtimeList.textContent = '';

    const days = Array.isArray(settings.overtimeDays) ? settings.overtimeDays : [];
    if (days.length === 0) {
      const empty = document.createElement('li');
      empty.className = 'overtime-empty';
      empty.textContent = '暂无周末加班';
      ui.overtimeList.appendChild(empty);
      return;
    }

    const thisYear = new Date().getFullYear();
    days.forEach((entry) => {
      const date = parseDateInput(entry.date);
      if (!date) return;

      const item = document.createElement('li');
      item.className = 'overtime-item';

      const label = document.createElement('span');
      label.className = 'overtime-date';
      const yearPrefix = date.getFullYear() === thisYear ? '' : date.getFullYear() + '/';
      label.textContent = yearPrefix + (date.getMonth() + 1) + '/' + date.getDate() +
        ' ' + Calc.WEEKDAY_NAMES[date.getDay()];

      const span = document.createElement('span');
      span.className = 'overtime-rest';
      span.textContent = entry.workStart + '–' + entry.workEnd;
      span.title = '当天加班时段；12:00–13:30、18:00–18:30 休息不计薪';

      const compLabel = document.createElement('label');
      compLabel.className = 'overtime-comp';
      compLabel.title = '勾选后该加班日转调休，不发现金';
      const compInput = document.createElement('input');
      compInput.type = 'checkbox';
      compInput.className = 'overtime-comp-check';
      compInput.dataset.date = entry.date;
      compInput.checked = !!entry.compTime;
      const compText = document.createElement('span');
      compText.textContent = '转调休';
      compLabel.append(compInput, compText);

      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'overtime-remove';
      remove.dataset.date = entry.date;
      remove.title = '删除该加班日';
      remove.setAttribute('aria-label', '删除 ' + entry.date + ' 的加班');
      remove.textContent = '×';

      item.append(label, span, compLabel, remove);
      ui.overtimeList.appendChild(item);
    });
  }

  function parseDateInput(value) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || ''));
    if (!match) return null;
    const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
    if (date.getMonth() !== Number(match[2]) - 1 || date.getDate() !== Number(match[3])) return null;
    return date;
  }

  function showOvertimeError(message) {
    if (!ui.overtimeError) return;
    ui.overtimeError.textContent = message;
    ui.overtimeError.hidden = false;
  }

  function clearOvertimeError() {
    if (!ui.overtimeError) return;
    ui.overtimeError.hidden = true;
    ui.overtimeError.textContent = '';
  }

  /* --------------------------- 加班休息时段 --------------------------- */

  function currentOvertimeRests() {
    const defaults = Defaults.DEFAULT_SETTINGS.overtimeRests;
    const rests = Array.isArray(settings.overtimeRests) ? settings.overtimeRests : [];
    return defaults.map((fallback, index) => Object.assign({}, fallback, rests[index]));
  }

  function bindOvertimeRests() {
    const fields = [
      { input: ui.overtimeRest1Start, index: 0, key: 'start' },
      { input: ui.overtimeRest1End, index: 0, key: 'end' },
      { input: ui.overtimeRest2Start, index: 1, key: 'start' },
      { input: ui.overtimeRest2End, index: 1, key: 'end' }
    ];

    const isValid = (index, key, value, rests) => {
      if (!/^\d{2}:\d{2}$/.test(value)) return false;
      const rest = rests[index];
      return key === 'start'
        ? toSeconds(value) <= toSeconds(rest.end)
        : toSeconds(value) >= toSeconds(rest.start);
    };

    const commitRest = (index, key, value) => {
      const rests = currentOvertimeRests();
      rests[index] = Object.assign({}, rests[index], { [key]: value });
      commit({ overtimeRests: rests }, { refresh: true });
    };

    fields.forEach(({ input, index, key }) => {
      input.addEventListener('change', () => {
        const value = input.value;
        if (!isValid(index, key, value, currentOvertimeRests())) return;
        commitRest(index, key, value);
      });
      input.addEventListener('blur', () => {
        const rests = currentOvertimeRests();
        const value = input.value;
        if (!isValid(index, key, value, rests)) {
          input.value = rests[index][key];
          return;
        }
        if (value !== rests[index][key]) commitRest(index, key, value);
      });
    });
  }

  /* --------------------------- 五险一金 / 个税 --------------------------- */

  function commitInsurance(key, value) {
    commit({ insurance: Object.assign({}, settings.insurance, { [key]: value }) }, { refresh: true });
  }

  function bindCompConversion() {
    ui.compConversionEnabled.addEventListener('change', () => {
      commitCompConversion({ enabled: ui.compConversionEnabled.value === 'yes' });
    });

    ui.compConversionHours.addEventListener('input', () => {
      const raw = ui.compConversionHours.value.trim();
      if (raw === '') return;
      const value = Number(raw);
      if (!Number.isFinite(value) || value < 0) return;
      commitCompConversion({ hours: Math.min(1000, value) });
    });

    ui.compConversionHours.addEventListener('blur', () => {
      const value = Math.min(1000, Math.max(0, Number(ui.compConversionHours.value) || 0));
      ui.compConversionHours.value = trimNumber(value);
      commitCompConversion({ hours: value });
    });
  }

  function bindDeductions() {
    ui.insuranceBase.addEventListener('input', () => {
      const raw = ui.insuranceBase.value.trim();
      if (raw === '') {
        commitInsurance('base', null);
        return;
      }
      const value = Number(raw);
      if (!Number.isFinite(value) || value < 0) return;
      commitInsurance('base', Math.min(1e9, value));
    });
    ui.insuranceBase.addEventListener('blur', () => {
      const raw = ui.insuranceBase.value.trim();
      if (raw === '') {
        ui.insuranceBase.value = '';
        commitInsurance('base', null);
        return;
      }
      const value = Math.min(1e9, Math.max(0, Number(raw) || 0));
      ui.insuranceBase.value = trimNumber(value);
      commitInsurance('base', value);
    });

    bindInsuranceItem('social', ui.socialEnabled, ui.socialMode, ui.socialValue, ui.socialUnit);
    bindInsuranceItem('housingFund', ui.housingFundEnabled, ui.housingFundMode,
      ui.housingFundValue, ui.housingFundUnit);

    bindTaxCalibration();
    bindSpecialDeductions();

    ui.partyDues.addEventListener('input', () => {
      const value = Number(ui.partyDues.value);
      if (!Number.isFinite(value) || value < 0) return;
      commit({ partyDues: Math.min(1e9, value) });
    });
    ui.partyDues.addEventListener('blur', () => {
      const value = Math.min(1e9, Math.max(0, Number(ui.partyDues.value) || 0));
      ui.partyDues.value = trimNumber(value);
      commit({ partyDues: value });
    });
  }

  function patchTax(changes) {
    commit({ tax: Object.assign({}, settings.tax, changes) }, { refresh: true });
  }

  /* --------------------------- 专项附加扣除记录 --------------------------- */

  function bindSpecialDeductions() {
    if (!ui.taxReductionAddBtn) return;
    ui.taxReductionAddBtn.addEventListener('click', addTaxReductionRecord);
    ui.taxReductionList.addEventListener('click', onTaxReductionListClick);
    [ui.taxReduction, ui.taxReductionStart, ui.taxReductionEnd].forEach((input) => {
      input.addEventListener('input', clearTaxReductionError);
    });
    if (ui.taxReductionStart && !ui.taxReductionStart.value) {
      ui.taxReductionStart.value = new Date().getFullYear() + '-01';
    }
  }

  function currentTaxReductions() {
    return settings.tax && Array.isArray(settings.tax.specialDeductions)
      ? settings.tax.specialDeductions
      : [];
  }

  function addTaxReductionRecord() {
    clearTaxReductionError();
    const amount = Number(ui.taxReduction.value);
    if (!Number.isFinite(amount) || amount <= 0) {
      showTaxReductionError('请填写大于 0 的每月抵扣额度');
      return;
    }
    const year = new Date().getFullYear();
    const startValue = ui.taxReductionStart.value.trim();
    const startMonth = /^\d{4}-(0[1-9]|1[0-2])$/.test(startValue)
      ? startValue
      : year + '-01';
    const endValue = ui.taxReductionEnd.value.trim();
    const endMonth = endValue === '' ? '' : endValue;
    if (endMonth && !/^\d{4}-(0[1-9]|1[0-2])$/.test(endMonth)) {
      showTaxReductionError('结束月份格式不正确');
      return;
    }
    if (endMonth && endMonth < startMonth) {
      showTaxReductionError('结束月份不能早于开始月份');
      return;
    }
    const list = currentTaxReductions().slice();
    list.push({
      amount: Math.min(1e9, amount),
      startMonth,
      endMonth
    });
    commit({
      tax: Object.assign({}, settings.tax, {
        specialDeductions: list,
        monthlyReduction: 0
      })
    }, { refresh: true });
    ui.taxReduction.value = '0';
  }

  function onTaxReductionListClick(event) {
    const button = event.target.closest('.tax-reduction-remove');
    if (!button) return;
    const index = Number(button.dataset.index);
    const list = currentTaxReductions().filter((item, i) => i !== index);
    commit({
      tax: Object.assign({}, settings.tax, {
        specialDeductions: list,
        monthlyReduction: 0
      })
    }, { refresh: true });
  }

  function renderTaxReductionList() {
    if (!ui.taxReductionList) return;
    ui.taxReductionList.textContent = '';
    const list = currentTaxReductions();
    if (list.length === 0) {
      const empty = document.createElement('li');
      empty.className = 'raise-empty';
      const legacy = settings.tax && Number(settings.tax.monthlyReduction) > 0;
      empty.textContent = legacy
        ? '当前使用旧版全年额度 ¥' + formatMoney(settings.tax.monthlyReduction) + ' / 月'
        : '暂无专项附加扣除记录';
      ui.taxReductionList.appendChild(empty);
      return;
    }
    list.forEach((item, index) => {
      const row = document.createElement('li');
      row.className = 'raise-item';

      const label = document.createElement('span');
      label.className = 'raise-month-label';
      label.textContent = item.startMonth
        ? (item.endMonth ? item.startMonth + ' 至 ' + item.endMonth : item.startMonth + ' 起')
        : '全年';
      row.appendChild(label);

      const detail = document.createElement('span');
      detail.className = 'raise-detail';
      detail.textContent = '¥' + formatMoney(item.amount) + ' / 月';
      row.appendChild(detail);

      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'raise-remove tax-reduction-remove';
      remove.dataset.index = String(index);
      remove.textContent = '×';
      remove.title = '删除该抵扣记录';
      remove.setAttribute('aria-label', '删除 ' + label.textContent + ' 的专项附加扣除');
      row.appendChild(remove);

      ui.taxReductionList.appendChild(row);
    });
  }

  function showTaxReductionError(message) {
    if (!ui.taxReductionError) return;
    ui.taxReductionError.textContent = message;
    ui.taxReductionError.hidden = false;
  }

  function clearTaxReductionError() {
    if (!ui.taxReductionError) return;
    ui.taxReductionError.hidden = true;
    ui.taxReductionError.textContent = '';
  }

  function readTaxAnchorMonth() {
    const value = /^\d{4}-(0[1-9]|1[0-2])$/.test(ui.taxAnchorMonth.value)
      ? ui.taxAnchorMonth.value : '';
    // 校准月份不能晚于当前月：个税 APP 只能查到已发生月份
    return value && value <= currentMonthKey() ? value : '';
  }

  function openTaxCalibration() {
    if (!ui.taxCalibrationModal) return;
    const tax = settings.tax || {};
    ui.taxAnchorMonth.value = tax.anchorMonth || currentMonthKey();
    ui.taxAnchorMonth.max = currentMonthKey();
    ui.taxAnchorIncome.value = tax.anchorIncome == null ? '' : trimNumber(tax.anchorIncome);
    ui.taxAnchorTaxable.value = tax.anchorTaxable == null ? '' : trimNumber(tax.anchorTaxable);
    ui.taxAnchorTaxPaid.value = tax.anchorTaxPaid == null ? '' : trimNumber(tax.anchorTaxPaid);
    clearTaxCalibrationError();
    ui.taxCalibrationModal.hidden = false;
    if (ui.taxAnchorMonth.focus) ui.taxAnchorMonth.focus();
  }

  function closeTaxCalibration() {
    if (!ui.taxCalibrationModal) return;
    ui.taxCalibrationModal.hidden = true;
    clearTaxCalibrationError();
  }

  function readOptionalTaxAmount(input) {
    const raw = input.value.trim();
    if (raw === '') return null;
    const value = Number(raw);
    return Number.isFinite(value) && value >= 0 ? Math.min(1e12, value) : NaN;
  }

  function saveTaxCalibration() {
    const month = readTaxAnchorMonth();
    if (!month) {
      showTaxCalibrationError('请选择有效的校准月份（不能晚于当前月）');
      return;
    }
    const income = readOptionalTaxAmount(ui.taxAnchorIncome);
    const taxable = readOptionalTaxAmount(ui.taxAnchorTaxable);
    const taxPaid = readOptionalTaxAmount(ui.taxAnchorTaxPaid);
    if (Number.isNaN(income) || Number.isNaN(taxable) || Number.isNaN(taxPaid)) {
      showTaxCalibrationError('金额需为不小于 0 的数字');
      return;
    }
    if (income == null && taxable == null) {
      showTaxCalibrationError('请至少填写累计收入或累计应纳税所得额');
      return;
    }
    if (taxPaid == null) {
      showTaxCalibrationError('请填写截至校准月累计已预扣税额');
      return;
    }
    commit({
      tax: Object.assign({}, settings.tax, {
        anchorMonth: month,
        anchorIncome: income,
        anchorTaxable: taxable,
        anchorTaxPaid: taxPaid
      })
    }, { refresh: true });
    closeTaxCalibration();
  }

  function showTaxCalibrationError(message) {
    if (!ui.taxCalibrationError) return;
    ui.taxCalibrationError.textContent = message;
    ui.taxCalibrationError.hidden = false;
  }

  function clearTaxCalibrationError() {
    if (!ui.taxCalibrationError) return;
    ui.taxCalibrationError.hidden = true;
    ui.taxCalibrationError.textContent = '';
  }

  function bindTaxCalibration() {
    if (!ui.taxAnchorMonth) return;

    ui.taxAnchorMonth.addEventListener('change', () => {
      const value = readTaxAnchorMonth();
      if (!value && ui.taxAnchorMonth.value) return;
      patchTax({ anchorMonth: value });
    });
    ui.taxAnchorMonth.addEventListener('blur', () => {
      const value = readTaxAnchorMonth();
      patchTax({ anchorMonth: value });
    });

    bindOptionalAmount(ui.taxAnchorIncome, 'anchorIncome');
    bindOptionalAmount(ui.taxAnchorTaxable, 'anchorTaxable');
    bindOptionalAmount(ui.taxAnchorTaxPaid, 'anchorTaxPaid');

    if (ui.taxBannerOpenBtn) ui.taxBannerOpenBtn.addEventListener('click', openTaxCalibration);
    if (ui.taxCalibrationOpenBtn) {
      ui.taxCalibrationOpenBtn.addEventListener('click', openTaxCalibration);
    }
    if (ui.taxCalibrationCloseBtn) {
      ui.taxCalibrationCloseBtn.addEventListener('click', closeTaxCalibration);
    }
    if (ui.taxCalibrationCancelBtn) {
      ui.taxCalibrationCancelBtn.addEventListener('click', closeTaxCalibration);
    }
    if (ui.taxCalibrationSaveBtn) {
      ui.taxCalibrationSaveBtn.addEventListener('click', saveTaxCalibration);
    }
    if (ui.taxCalibrationModal) {
      ui.taxCalibrationModal.addEventListener('click', (event) => {
        if (event.target === ui.taxCalibrationModal) closeTaxCalibration();
      });
    }
    [ui.taxAnchorMonth, ui.taxAnchorIncome, ui.taxAnchorTaxable, ui.taxAnchorTaxPaid]
      .forEach((input) => input.addEventListener('input', clearTaxCalibrationError));
  }

  function bindOptionalAmount(input, key) {
    input.addEventListener('input', () => {
      const raw = input.value.trim();
      if (raw === '') {
        patchTax({ [key]: null });
        return;
      }
      const value = Number(raw);
      if (!Number.isFinite(value) || value < 0) return;
      patchTax({ [key]: Math.min(1e12, value) });
    });
    input.addEventListener('blur', () => {
      const raw = input.value.trim();
      if (raw === '') {
        input.value = '';
        patchTax({ [key]: null });
        return;
      }
      const value = Math.min(1e12, Math.max(0, Number(raw) || 0));
      input.value = trimNumber(value);
      patchTax({ [key]: value });
    });
  }

  /* --------------------------- 年终奖记录 --------------------------- */

  function bindBonus() {
    if (!ui.bonusAddBtn) return;
    ui.bonusAddBtn.addEventListener('click', addBonusRecord);
    ui.bonusList.addEventListener('click', onBonusListClick);
    [ui.bonusMonth, ui.bonusAmount, ui.bonusTaxPaid].forEach((input) => {
      input.addEventListener('input', clearBonusError);
    });
    ui.bonusTaxMode.addEventListener('change', () => {
      updateBonusTaxPaidState();
      clearBonusError();
    });
    updateBonusTaxPaidState();
  }

  function updateBonusTaxPaidState() {
    if (!ui.bonusTaxPaid) return;
    const separate = ui.bonusTaxMode.value !== 'combined';
    ui.bonusTaxPaid.disabled = !separate;
    if (!separate) ui.bonusTaxPaid.value = '';
  }

  function addBonusRecord() {
    clearBonusError();
    const month = ui.bonusMonth.value;
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) {
      showBonusError('请选择年终奖发放月份');
      return;
    }
    const amount = Number(ui.bonusAmount.value);
    if (!Number.isFinite(amount) || amount <= 0) {
      showBonusError('请填写大于 0 的年终奖金额');
      return;
    }
    const taxMode = ui.bonusTaxMode.value === 'combined' ? 'combined' : 'separate';
    let taxPaid = null;
    if (taxMode === 'separate' && ui.bonusTaxPaid.value.trim() !== '') {
      const value = Number(ui.bonusTaxPaid.value);
      if (!Number.isFinite(value) || value < 0) {
        showBonusError('已扣税额需为不小于 0 的数字');
        return;
      }
      taxPaid = value;
    }
    const list = (settings.yearEndBonuses || []).slice();
    list.push({
      month,
      amount: Math.min(1e12, amount),
      taxMode,
      taxPaid
    });
    commit({ yearEndBonuses: list }, { refresh: true });
    ui.bonusAmount.value = '';
    ui.bonusTaxPaid.value = '';
    ui.bonusMonth.value = currentMonthKey();
  }

  function onBonusListClick(event) {
    const button = event.target.closest('.bonus-remove');
    if (!button) return;
    const index = Number(button.dataset.index);
    const list = (settings.yearEndBonuses || []).filter((item, i) => i !== index);
    commit({ yearEndBonuses: list }, { refresh: true });
  }

  function renderBonusList() {
    if (!ui.bonusList) return;
    ui.bonusList.textContent = '';
    const list = Array.isArray(settings.yearEndBonuses) ? settings.yearEndBonuses : [];
    if (list.length === 0) {
      const empty = document.createElement('li');
      empty.className = 'raise-empty';
      empty.textContent = '暂无年终奖记录';
      ui.bonusList.appendChild(empty);
      return;
    }
    list.forEach((item, index) => {
      const row = document.createElement('li');
      row.className = 'raise-item';

      const month = document.createElement('span');
      month.className = 'raise-month-label';
      month.textContent = item.month;
      row.appendChild(month);

      const detail = document.createElement('span');
      detail.className = 'raise-detail';
      const modeLabel = item.taxMode === 'combined' ? '并入综合所得' : '单独计税';
      let text = '¥' + formatMoney(item.amount) + ' · ' + modeLabel;
      if (item.taxMode !== 'combined') {
        const estimated = Calc.separateBonusTax(item.amount).tax;
        const tax = item.taxPaid == null ? estimated : item.taxPaid;
        text += ' · 税 ¥' + formatMoney(tax) +
          (item.taxPaid == null ? '（估算）' : '（已扣）');
      }
      detail.textContent = text;
      detail.title = text;
      row.appendChild(detail);

      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'raise-remove bonus-remove';
      remove.dataset.index = String(index);
      remove.textContent = '×';
      remove.title = '删除该年终奖记录';
      remove.setAttribute('aria-label', '删除 ' + item.month + ' 的年终奖记录');
      row.appendChild(remove);

      ui.bonusList.appendChild(row);
    });
  }

  function showBonusError(message) {
    if (!ui.bonusError) return;
    ui.bonusError.textContent = message;
    ui.bonusError.hidden = false;
  }

  function clearBonusError() {
    if (!ui.bonusError) return;
    ui.bonusError.hidden = true;
    ui.bonusError.textContent = '';
  }

  function bindInsuranceItem(key, enabledInput, modeInput, valueInput, unitLabel) {
    const current = () => (settings.insurance && settings.insurance[key]) || {};
    const patch = (changes) => {
      const next = Object.assign({}, current(), changes);
      commit({ insurance: Object.assign({}, settings.insurance, { [key]: next }) }, { refresh: true });
    };

    enabledInput.addEventListener('change', () => {
      patch({ enabled: enabledInput.checked });
    });

    modeInput.addEventListener('change', () => {
      const mode = modeInput.value === 'fixed' ? 'fixed' : 'ratio';
      const item = current();
      const nextValue = mode === 'fixed' ? (item.amount || 0) : Math.min(100, item.ratio || 0);
      valueInput.value = trimNumber(nextValue);
      setText(unitLabel, mode === 'fixed' ? '元' : '%');
      patch({ mode });
    });

    valueInput.addEventListener('input', () => {
      const raw = valueInput.value.trim();
      if (raw === '') return;
      const numeric = Number(raw);
      if (!Number.isFinite(numeric) || numeric < 0) return;
      const item = current();
      if (item.mode === 'fixed') {
        patch({ amount: Math.min(1e9, numeric) });
      } else {
        patch({ ratio: Math.min(100, numeric) });
      }
    });

    valueInput.addEventListener('blur', () => {
      const item = current();
      let numeric = Number(valueInput.value);
      if (!Number.isFinite(numeric) || numeric < 0) numeric = 0;
      if (item.mode === 'fixed') {
        numeric = Math.min(1e9, numeric);
        valueInput.value = trimNumber(numeric);
        patch({ amount: numeric });
      } else {
        numeric = Math.min(100, numeric);
        valueInput.value = trimNumber(numeric);
        patch({ ratio: numeric });
      }
    });
  }

  async function quitApp() {
    clearTimeout(saveTimer);
    saveTimer = null;
    if (Object.keys(pendingPatch).length > 0) {
      try {
        await flushSave();
      } catch (error) {
        console.error('退出前保存设置失败', error);
      }
    }
    window.salary.quit();
  }

  async function resetSettings() {
    settingsGeneration += 1;
    clearTimeout(saveTimer);
    saveTimer = null;
    pendingPatch = {};
    pendingRefresh = false;
    try {
      settings = await window.salary.resetSettings();
      fillFormValues(true);
      updatePinButton();
      scheduleAutoUpdateCheck();
      computed = Calc.compute(new Date(), settings);
      render();
    } catch (error) {
      console.error('恢复默认失败', error);
    }
  }

  /* ----------------------------- 存储 ----------------------------- */

  function commit(patch, options) {
    settings = Object.assign({}, settings, patch);
    Object.assign(pendingPatch, patch);
    if (options && options.refresh) pendingRefresh = true;

    updatePinButton();
    computed = Calc.compute(new Date(), settings);
    render();
    if (Object.prototype.hasOwnProperty.call(patch, 'overtimeDays')) renderOvertimeList();
    if (Object.prototype.hasOwnProperty.call(patch, 'salaryRaises')) renderRaiseList();
    if (Object.prototype.hasOwnProperty.call(patch, 'yearEndBonuses')) renderBonusList();
    if (patch.tax && Object.prototype.hasOwnProperty.call(patch.tax, 'specialDeductions')) {
      renderTaxReductionList();
    }
    scheduleSave();
  }

  function scheduleSave() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(flushSave, 350);
  }

  async function flushSave() {
    const generation = settingsGeneration;
    const patch = pendingPatch;
    const refresh = pendingRefresh;
    pendingPatch = {};
    pendingRefresh = false;

    try {
      const saved = await window.salary.saveSettings(patch);
      if (saved && generation === settingsGeneration) {
        // 保存期间用户可能又改了别的字段，保留这些较新的本地修改
        settings = Object.assign({}, saved, pendingPatch);
        if (refresh && Object.keys(pendingPatch).length === 0) fillFormValues();
        updatePinButton();
        computed = Calc.compute(new Date(), settings);
        render();
      }
    } catch (error) {
      console.error('保存设置失败', error);
    }
  }

  function updatePinButton() {
    ui.pinBtn.classList.toggle('active', !!settings.alwaysOnTop);
    ui.pinBtn.title = settings.alwaysOnTop ? '已置顶（点击取消）' : '始终置顶';
    if (ui.alwaysOnTop.checked !== !!settings.alwaysOnTop) {
      ui.alwaysOnTop.checked = !!settings.alwaysOnTop;
    }
    ui.moneyBtn.classList.toggle('money-active', !!settings.moneyEffect);
    ui.moneyBtn.title = settings.moneyEffect ? '整点撒钱特效（开）' : '整点撒钱特效（关）';
    ui.moneyBtn.setAttribute('aria-pressed', settings.moneyEffect ? 'true' : 'false');
    applyAppearance();
  }

  /* ----------------------------- 外观 ----------------------------- */

  function applyAppearance() {
    const light = settings.theme === 'light';
    ui.widget.classList.toggle('theme-light', light);

    const background = typeof settings.customBackground === 'string' ? settings.customBackground : '';
    const opacity = Math.min(1, Math.max(0, Number(settings.backgroundOpacity) || 0));
    if (background) {
      ui.customBg.hidden = false;
      ui.bgTint.hidden = false;
      ui.customBg.style.backgroundImage = 'url("' + background + '")';
      ui.customBg.style.opacity = String(opacity);
    } else {
      ui.customBg.hidden = true;
      ui.bgTint.hidden = true;
      ui.customBg.style.backgroundImage = '';
    }
    if (ui.bgOpacityRow) ui.bgOpacityRow.hidden = !background;
    if (ui.bgOpacity && document.activeElement !== ui.bgOpacity) {
      ui.bgOpacity.value = String(Math.round(opacity * 100));
    }
    setText(ui.bgOpacityValue, Math.round(opacity * 100) + '%');
  }

  /* ----------------------------- 撒钱特效 ----------------------------- */

  function triggerMoneyRain() {
    if (!ui.moneyRain || !ui.moneyCanvas) return;
    cancelAnimationFrame(moneyAnimation);
    moneyAnimation = null;
    moneyParticles = [];
    ui.moneyRain.hidden = false;
    ui.moneyRain.dataset.active = '1';

    const rect = ui.moneyRain.getBoundingClientRect();
    const width = Math.max(1, Math.round(rect.width));
    const height = Math.max(1, Math.round(rect.height));
    const dpr = window.devicePixelRatio || 1;
    const canvas = ui.moneyCanvas;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    moneyCtx = ctx;
    moneyWidth = width;
    moneyHeight = height;

    const count = 34;
    for (let index = 0; index < count; index++) {
      const size = 9 + Math.random() * 14;
      moneyParticles.push({
        x: Math.random() * width,
        y: -size - Math.random() * 60,
        vx: (Math.random() * 2 - 1) * 45,
        vy: 20 + Math.random() * 70,
        gravity: 260 + Math.random() * 180,
        size,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() * 2 - 1) * 4.5,
        delay: Math.random() * 1.9,
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: 6 + Math.random() * 18,
        swayFreq: 1.1 + Math.random() * 1.6,
        alpha: 1
      });
    }

    moneyStart = performance.now();
    moneyLast = moneyStart;
    moneyAnimation = requestAnimationFrame(stepMoneyRain);
  }

  function stepMoneyRain(now) {
    if (!moneyCtx) return;
    const elapsed = (now - moneyStart) / 1000;
    const dt = Math.min(0.05, Math.max(0, (now - moneyLast) / 1000));
    moneyLast = now;
    const ctx = moneyCtx;
    ctx.clearRect(0, 0, moneyWidth, moneyHeight);

    for (const particle of moneyParticles) {
      if (elapsed < particle.delay) continue;
      particle.vy += particle.gravity * dt;
      const sway = Math.sin(elapsed * particle.swayFreq + particle.swayPhase) * particle.swayAmp;
      particle.x += (particle.vx + sway) * dt;
      particle.y += particle.vy * dt;
      particle.rot += particle.vr * dt;
      particle.vx *= (1 - 0.35 * dt);

      const fadeIn = Math.min(1, Math.max(0, (elapsed - particle.delay) / 0.15));
      const fadeOut = particle.y > moneyHeight * 0.68
        ? Math.max(0, 1 - (particle.y - moneyHeight * 0.68) / (moneyHeight * 0.42))
        : 1;
      particle.alpha = Math.min(fadeIn, fadeOut);
      if (particle.alpha > 0 && particle.y < moneyHeight + particle.size * 2) {
        drawCoin(ctx, particle);
      }
    }

    moneyParticles = moneyParticles.filter((particle) =>
      particle.y < moneyHeight + particle.size * 2 && particle.alpha > 0);

    if (elapsed > 5.6 || (elapsed > 2.2 && moneyParticles.length === 0)) {
      clearMoneyRain();
      return;
    }
    moneyAnimation = requestAnimationFrame(stepMoneyRain);
  }

  function drawCoin(ctx, particle) {
    const radius = particle.size / 2;
    ctx.save();
    ctx.globalAlpha = particle.alpha;
    ctx.translate(particle.x, particle.y);
    ctx.rotate(particle.rot);
    const gradient = ctx.createRadialGradient(
      -radius * 0.35, -radius * 0.35, radius * 0.12,
      0, 0, radius
    );
    gradient.addColorStop(0, '#fff9db');
    gradient.addColorStop(0.28, '#fde68a');
    gradient.addColorStop(0.65, '#fbbf24');
    gradient.addColorStop(1, '#b45309');
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();
    ctx.lineWidth = Math.max(1, radius * 0.1);
    ctx.strokeStyle = 'rgba(120, 53, 15, 0.7)';
    ctx.stroke();
    ctx.fillStyle = '#713f12';
    ctx.font = '800 ' + Math.max(7, radius * 0.95) +
      'px -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('¥', 0, radius * 0.04);
    ctx.restore();
  }

  function clearMoneyRain() {
    cancelAnimationFrame(moneyAnimation);
    moneyAnimation = null;
    moneyParticles = [];
    moneyCtx = null;
    if (!ui.moneyRain) return;
    ui.moneyRain.hidden = true;
    ui.moneyRain.dataset.active = '0';
  }

  /* ----------------------------- 视图 ----------------------------- */

  function openSettings() {
    if (view === 'settings' || !computed) return;
    clearMoneyRain();
    view = 'settings';
    ui.mainView.hidden = true;
    ui.payslipView.hidden = true;
    ui.payslipBtn.classList.remove('active');
    ui.settingsView.hidden = false;
    ui.settingsBtn.classList.add('active');
    ui.settingsBtn.title = '返回主界面';
    setText(ui.headerTitle, '设置');
    window.salary.setView('settings');
    updateDerivedUI(computed);
  }

  function closeSettings() {
    if (view !== 'settings') return;
    closeTaxCalibration();
    view = 'widget';
    ui.settingsView.hidden = true;
    ui.mainView.hidden = false;
    ui.settingsBtn.classList.remove('active');
    ui.settingsBtn.title = '设置';
    setText(ui.headerTitle, '工资实时统计');
    window.salary.setView('widget');
  }

  function openPayslip() {
    if (view === 'payslip' || !computed) return;
    clearMoneyRain();
    const now = new Date();
    const monthValue = now.getFullYear() + '-' + pad2(now.getMonth() + 1);
    if (!ui.payslipMonth.value) ui.payslipMonth.value = monthValue;
    ui.payslipMonth.max = monthValue;
    view = 'payslip';
    ui.mainView.hidden = true;
    ui.settingsView.hidden = true;
    ui.payslipView.hidden = false;
    ui.settingsBtn.classList.remove('active');
    ui.settingsBtn.title = '设置';
    ui.payslipBtn.classList.add('active');
    setText(ui.headerTitle, '工资单');
    window.salary.setView('payslip');
    renderPayslip();
  }

  function closePayslip() {
    if (view !== 'payslip') return;
    view = 'widget';
    ui.payslipView.hidden = true;
    ui.mainView.hidden = false;
    ui.payslipBtn.classList.remove('active');
    setText(ui.headerTitle, '工资实时统计');
    window.salary.setView('widget');
  }

  function renderPayslip() {
    if (!ui.payslipMonth || !settings) return;
    const now = new Date();
    const match = /^(\d{4})-(\d{2})$/.exec(ui.payslipMonth.value);
    let year = now.getFullYear();
    let month = now.getMonth();
    if (match) {
      year = Number(match[1]);
      month = Number(match[2]) - 1;
    }
    if (year > now.getFullYear() || (year === now.getFullYear() && month > now.getMonth())) {
      year = now.getFullYear();
      month = now.getMonth();
    }
    ui.payslipMonth.value = year + '-' + pad2(month + 1);
    const lastDate = new Date(year, month + 1, 0);
    const c = Calc.compute(new Date(year, month, lastDate.getDate(), 23, 59, 59), settings);
    const isCurrent = year === now.getFullYear() && month === now.getMonth();

    setText(ui.payslipHint,
      year + '年' + (month + 1) + '月 · ' +
      (isCurrent ? '当月预计工资单' : '工资单（按当前设置重算）') +
      ' · 个税' + (c.taxSource === 'calibrated' ? '校准值' : '模拟值') +
      ' · 加班费与兑换在次月发放');
    setText(ui.payslipFixed, '¥' + formatMoney(c.fixedMonthly));
    setText(ui.payslipDailyLabel, '工作日日薪（' + c.monthlyWorkdays + ' 天）');
    setText(ui.payslipDaily, '¥' + formatMoney(c.normalDailyAmount));

    if (ui.payslipOvertimeRow) ui.payslipOvertimeRow.hidden = c.deferredOvertimePay <= 0;
    let deferredOvertimeLabel = '上月加班（本月发放）';
    if (c.deferredOvertimeDays > 0) deferredOvertimeLabel += '（' + c.deferredOvertimeDays + ' 天）';
    setText(ui.payslipOvertimeLabel, deferredOvertimeLabel);
    setText(ui.payslipOvertime, '¥' + formatMoney(c.deferredOvertimePay));

    if (ui.payslipCurrentOvertimeRow) ui.payslipCurrentOvertimeRow.hidden = c.monthOvertime <= 0;
    let currentOvertimeLabel = '本月加班（下月发放）';
    if (c.monthOvertimeDays > 0) {
      currentOvertimeLabel += '（' + c.monthOvertimeDays + ' 天';
      if (c.monthCompOvertimeDays > 0) currentOvertimeLabel += '，' + c.monthCompOvertimeDays + ' 天转调休';
      currentOvertimeLabel += '）';
    }
    setText(ui.payslipCurrentOvertimeLabel, currentOvertimeLabel);
    setText(ui.payslipCurrentOvertime, '¥' + formatMoney(c.monthOvertime));

    setText(ui.payslipComp, c.monthCompDays + ' 天');

    if (ui.payslipConversionRow) ui.payslipConversionRow.hidden = c.deferredConversionPay <= 0;
    setText(ui.payslipConversionLabel,
      '上月兑换（本月发放，' + trimNumber(c.deferredConversionHours) + ' 小时）');
    setText(ui.payslipConversion, '¥' + formatMoney(c.deferredConversionPay));

    if (ui.payslipCurrentConversionRow) {
      ui.payslipCurrentConversionRow.hidden = !(c.conversionEnabled && c.conversionPay > 0);
    }
    setText(ui.payslipCurrentConversionLabel,
      '本月兑换（下月发放，' + trimNumber(c.conversionHours) + ' 小时）');
    setText(ui.payslipCurrentConversion, '¥' + formatMoney(c.conversionPay));

    if (ui.payslipBonusRow) ui.payslipBonusRow.hidden = c.bonusAmount <= 0;
    if (c.bonusAmount > 0) {
      const mode = c.bonusCombinedAmount > 0 && c.bonusSeparateAmount > 0
        ? '单独 + 并入'
        : (c.bonusCombinedAmount > 0 ? '并入综合所得' : '单独计税');
      setText(ui.payslipBonusLabel, '年终奖（' + mode + '）');
      setText(ui.payslipBonus, '¥' + formatMoney(c.bonusAmount));
    }

    setText(ui.payslipGross, '¥' + formatMoney(c.monthProjected));
    setText(ui.payslipInsurance, '¥' + formatMoney(c.insuranceTotal));
    setText(ui.payslipCumulativeTaxable, '¥' + formatMoney(c.taxCumulativeTaxable));
    setText(ui.payslipTaxRate, trimNumber(c.taxRateApplied) + '%');
    setText(ui.payslipTax, '¥' + formatMoney(c.salaryTax));

    if (ui.payslipBonusTaxRow) ui.payslipBonusTaxRow.hidden = c.bonusTax <= 0;
    setText(ui.payslipBonusTaxLabel, '年终奖个税（单独计税）');
    setText(ui.payslipBonusTax, '¥' + formatMoney(c.bonusTax));

    setText(ui.payslipParty, '¥' + formatMoney(c.partyDues));
    setText(ui.payslipNet, '¥' + formatMoney(c.netMonthly));
  }

  /* ----------------------------- 工具 ----------------------------- */

  function toSeconds(value) {
    const parts = String(value).split(':');
    return Number(parts[0]) * 3600 + Number(parts[1]) * 60;
  }

  function formatMoney(value) {
    return moneyFormatter.format(Number.isFinite(value) ? value : 0);
  }

  function formatPercent(fraction) {
    const percent = Math.min(1, Math.max(0, fraction)) * 100;
    return (percent >= 99.95 ? '100' : percent.toFixed(1)) + '%';
  }

  function formatCountdown(seconds) {
    const total = Math.max(0, Math.ceil(seconds));
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    return pad2(h) + ':' + pad2(m) + ':' + pad2(s);
  }

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function trimNumber(value) {
    if (!Number.isFinite(value)) return '0';
    return String(Number(value.toFixed(4)));
  }

  function setText(element, text) {
    if (element && element.textContent !== text) element.textContent = text;
  }
})();
