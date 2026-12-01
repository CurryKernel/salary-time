(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('./defaults.js'));
  } else {
    root.SalaryCalc = factory(root.SalaryDefaults);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Defaults) {
  'use strict';

  const BASE = Defaults.DEFAULT_SETTINGS;
  const WEEKDAY_NAMES = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  // 手动加班日默认休息时段（可在设置中修改）
  const DEFAULT_OVERTIME_RESTS = [
    { start: '12:00', end: '13:30' },
    { start: '18:00', end: '18:30' }
  ];
  // 加班时薪折算基准：固定 21.75 天、8 小时
  const OVERTIME_WORKDAYS = 21.75;
  const OVERTIME_STANDARD_HOURS = 8;
  // 个税减除费用（每月）
  const TAX_THRESHOLD = 5000;
  // 居民个人工资薪金累计预扣预缴税率表（按年度累计应纳税所得额查档）
  const TAX_BRACKETS = Object.freeze([
    { limit: 36000, rate: 3, deduction: 0 },
    { limit: 144000, rate: 10, deduction: 2520 },
    { limit: 300000, rate: 20, deduction: 16920 },
    { limit: 420000, rate: 25, deduction: 31920 },
    { limit: 660000, rate: 30, deduction: 52920 },
    { limit: 960000, rate: 35, deduction: 85920 },
    { limit: Infinity, rate: 45, deduction: 181920 }
  ]);
  // 全年一次性奖金单独计税：奖金 ÷ 12 查按月换算后的综合所得税率表
  const BONUS_TAX_BRACKETS = Object.freeze([
    { limit: 3000, rate: 3, deduction: 0 },
    { limit: 12000, rate: 10, deduction: 210 },
    { limit: 25000, rate: 20, deduction: 1410 },
    { limit: 35000, rate: 25, deduction: 2660 },
    { limit: 55000, rate: 30, deduction: 4410 },
    { limit: 80000, rate: 35, deduction: 7160 },
    { limit: Infinity, rate: 45, deduction: 15160 }
  ]);

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function normalizeSettings(settings) {
    const s = Object.assign({}, BASE, settings || {});
    s.baseSalary = toNumber(s.baseSalary, BASE.baseSalary);
    s.bonusSalary = toNumber(s.bonusSalary, BASE.bonusSalary);
    s.alwaysOnTop = s.alwaysOnTop !== false;
    s.openAtLogin = !!s.openAtLogin;
    s.overtimeDays = normalizeOvertimeDays(
      s.overtimeDays,
      normalizeClock(s.workStart, BASE.workStart),
      normalizeClock(s.workEnd, BASE.workEnd)
    );
    s.overtimeRests = normalizeOvertimeRests(s.overtimeRests);
    s.compConversion = normalizeCompConversion(s.compConversion);
    s.compConversions = normalizeCompConversions(s.compConversions);
    s.insurance = normalizeInsurance(s.insurance);
    s.salaryRaises = normalizeSalaryRaises(s.salaryRaises);
    s.tax = normalizeTax(s.tax);
    s.yearEndBonuses = normalizeYearEndBonuses(s.yearEndBonuses);
    s.partyDues = Math.max(0, toNumber(s.partyDues, BASE.partyDues));
    return s;
  }

  function toNumber(value, fallback) {
    const n = Number(value);
    return Number.isFinite(n) ? n : fallback;
  }

  function round2(value) {
    return Math.round((Number(value) + Number.EPSILON) * 100) / 100;
  }

  function normalizeInsuranceItem(item, defaultRatio) {
    const source = item && typeof item === 'object' ? item : {};
    return {
      enabled: source.enabled !== false,
      mode: source.mode === 'fixed' ? 'fixed' : 'ratio',
      ratio: Math.min(100, Math.max(0, toNumber(source.ratio, defaultRatio))),
      amount: Math.max(0, toNumber(source.amount, 0))
    };
  }

  function normalizeCompConversion(input) {
    const source = input && typeof input === 'object' ? input : {};
    return {
      enabled: !!source.enabled,
      hours: Math.min(1000, Math.max(0, toNumber(source.hours, 0)))
    };
  }

  /** 按月份保存的兑换配额：{ 'YYYY-MM': { enabled, hours } } */
  function normalizeCompConversions(input) {
    const source = input && typeof input === 'object' && !Array.isArray(input) ? input : {};
    const out = {};
    for (const key of Object.keys(source)) {
      const parsed = parseMonthKey(key);
      if (!parsed) continue;
      out[parsed.year + '-' + pad2(parsed.month + 1)] = normalizeCompConversion(source[key]);
    }
    return out;
  }

  /** 某月的兑换配额；没有记录时视为不兑换 */
  function compConversionForMonthNormalized(s, year, month) {
    const key = year + '-' + pad2(month + 1);
    return normalizeCompConversion(s.compConversions ? s.compConversions[key] : null);
  }

  function normalizeInsurance(input) {
    const source = input && typeof input === 'object' ? input : {};
    const rawBase = source.base;
    const base = rawBase == null || rawBase === ''
      ? null
      : Math.max(0, toNumber(rawBase, 0));
    return {
      base,
      social: normalizeInsuranceItem(source.social, 10.5),
      housingFund: normalizeInsuranceItem(source.housingFund, 5)
    };
  }

  /** 专项附加扣除记录：按开始/结束月份分段，空月份表示不限制 */
  function normalizeSpecialDeductions(input) {
    if (!Array.isArray(input)) return [];
    const list = [];
    for (const item of input) {
      if (!item || typeof item !== 'object') continue;
      const amount = Number(item.amount);
      if (!Number.isFinite(amount) || amount <= 0) continue;
      const start = parseMonthKey(item.startMonth);
      const end = parseMonthKey(item.endMonth);
      const startMonth = start ? start.year + '-' + pad2(start.month + 1) : '';
      const endMonth = end ? end.year + '-' + pad2(end.month + 1) : '';
      if (startMonth && endMonth && endMonth < startMonth) continue;
      list.push({
        amount: round2(Math.max(0, amount)),
        startMonth,
        endMonth
      });
    }
    return list.sort((a, b) => {
      if (a.startMonth === b.startMonth) return 0;
      if (!a.startMonth) return -1;
      if (!b.startMonth) return 1;
      return a.startMonth < b.startMonth ? -1 : 1;
    });
  }

  /** 某月适用的专项附加扣除：有记录时按记录求和，否则沿用旧版全年额度 */
  function specialDeductionForMonthNormalized(s, year, month) {
    const target = monthIndex(year, month);
    const records = s.tax.specialDeductions || [];
    if (records.length === 0) return round2(Math.max(0, s.tax.monthlyReduction));
    let total = 0;
    for (const record of records) {
      const start = parseMonthKey(record.startMonth);
      const end = parseMonthKey(record.endMonth);
      if (start && monthIndex(start.year, start.month) > target) continue;
      if (end && monthIndex(end.year, end.month) < target) continue;
      total += record.amount;
    }
    return round2(total);
  }

  function normalizeTax(input) {
    const source = input && typeof input === 'object' ? input : {};
    const anchor = parseMonthKey(source.anchorMonth);
    return {
      // 旧版固定税率：保留字段但不参与计算
      rate: Math.min(100, Math.max(0, toNumber(source.rate, 10))),
      monthlyReduction: Math.max(0, toNumber(source.monthlyReduction, 0)),
      specialDeductions: normalizeSpecialDeductions(source.specialDeductions),
      anchorMonth: anchor ? anchor.year + '-' + pad2(anchor.month + 1) : '',
      anchorIncome: normalizeNullableAmount(source.anchorIncome),
      anchorTaxable: normalizeNullableAmount(source.anchorTaxable),
      anchorTaxPaid: normalizeNullableAmount(source.anchorTaxPaid)
    };
  }

  function normalizeNullableAmount(value) {
    if (value == null || value === '') return null;
    const n = Number(value);
    return Number.isFinite(n) ? round2(Math.max(0, n)) : null;
  }

  /** 'YYYY-MM' -> { year, month(0-11) }，非法返回 null */
  function parseMonthKey(value) {
    const match = /^(\d{4})-(\d{2})$/.exec(String(value == null ? '' : value).trim());
    if (!match) return null;
    const year = Number(match[1]);
    const month = Number(match[2]) - 1;
    if (month < 0 || month > 11) return null;
    return { year, month };
  }

  function monthIndex(year, month) {
    return year * 12 + month;
  }

  /** 调薪记录：按生效月份去重（同月以后出现的为准）并升序排列 */
  function normalizeSalaryRaises(input) {
    if (!Array.isArray(input)) return [];
    const byMonth = new Map();
    for (const item of input) {
      if (!item || typeof item !== 'object') continue;
      const parsed = parseMonthKey(item.month);
      if (!parsed) continue;
      const baseSalary = Number(item.baseSalary);
      const bonusSalary = Number(item.bonusSalary);
      if (!Number.isFinite(baseSalary) || !Number.isFinite(bonusSalary)) continue;
      const key = parsed.year + '-' + pad2(parsed.month + 1);
      byMonth.set(key, {
        month: key,
        baseSalary: round2(Math.max(0, baseSalary)),
        bonusSalary: round2(Math.max(0, bonusSalary)),
        insuranceBase: item.insuranceBase == null || item.insuranceBase === ''
          ? null
          : round2(Math.max(0, toNumber(item.insuranceBase, 0)))
      });
    }
    return Array.from(byMonth.values())
      .sort((a, b) => (a.month < b.month ? -1 : a.month > b.month ? 1 : 0));
  }

  /** 年终奖记录：保留有效记录，按发放月份升序；同一月可同时存在多笔 */
  function normalizeYearEndBonuses(input) {
    if (!Array.isArray(input)) return [];
    const list = [];
    for (let index = 0; index < input.length; index++) {
      const item = input[index];
      if (!item || typeof item !== 'object') continue;
      const parsed = parseMonthKey(item.month);
      const amount = Number(item.amount);
      if (!parsed || !Number.isFinite(amount) || amount <= 0) continue;
      const taxMode = item.taxMode === 'combined' ? 'combined' : 'separate';
      const taxPaid = normalizeNullableAmount(item.taxPaid);
      list.push({
        month: parsed.year + '-' + pad2(parsed.month + 1),
        amount: round2(Math.max(0, amount)),
        taxMode,
        taxPaid: taxMode === 'separate' ? taxPaid : null,
        id: typeof item.id === 'string' && item.id ? item.id : 'bonus-' + index
      });
    }
    return list.sort((a, b) => (a.month < b.month ? -1 : a.month > b.month ? 1 : 0));
  }

  /** 某月生效的月薪：取“生效月份 <= 当月”的最近一条调薪记录，否则用当前月薪 */
  function salaryForMonthNormalized(s, year, month) {
    const target = monthIndex(year, month);
    let hit = null;
    for (const raise of s.salaryRaises) {
      const parsed = parseMonthKey(raise.month);
      if (!parsed) continue;
      if (monthIndex(parsed.year, parsed.month) <= target) hit = raise;
      else break;
    }
    return {
      baseSalary: hit ? hit.baseSalary : s.baseSalary,
      bonusSalary: hit ? hit.bonusSalary : s.bonusSalary,
      insuranceBase: hit && hit.insuranceBase != null ? hit.insuranceBase : s.insurance.base
    };
  }

  function salaryForMonth(settings, year, month) {
    return salaryForMonthNormalized(normalizeSettings(settings), year, month);
  }

  /** 用某月生效的月薪替换薪资与五险基数，得到该月的计算配置 */
  function settingsForMonthNormalized(s, year, month) {
    const salary = salaryForMonthNormalized(s, year, month);
    return Object.assign({}, s, {
      baseSalary: salary.baseSalary,
      bonusSalary: salary.bonusSalary,
      insurance: Object.assign({}, s.insurance, { base: salary.insuranceBase })
    });
  }

  function overtimeHourly(baseSalary) {
    return ((baseSalary / OVERTIME_WORKDAYS) * 2) / OVERTIME_STANDARD_HOURS;
  }

  /** 按年度累计应纳税所得额查档 */
  function taxBracketFor(cumulativeTaxable) {
    const value = Number(cumulativeTaxable);
    if (!Number.isFinite(value) || value <= 0) return TAX_BRACKETS[0];
    for (const bracket of TAX_BRACKETS) {
      if (value <= bracket.limit) return bracket;
    }
    return TAX_BRACKETS[TAX_BRACKETS.length - 1];
  }

  /** 累计应扣税 = max(0, 累计应纳税所得额 × 预扣率 − 速算扣除数) */
  function cumulativeTaxFor(cumulativeTaxable) {
    const value = Math.max(0, toNumber(cumulativeTaxable, 0));
    const bracket = taxBracketFor(value);
    return {
      rate: bracket.rate,
      quickDeduction: bracket.deduction,
      tax: round2(Math.max(0, value * bracket.rate / 100 - bracket.deduction))
    };
  }

  function previousMonth(year, month) {
    return month === 0
      ? { year: year - 1, month: 11 }
      : { year, month: month - 1 };
  }

  /** 某月登记的年终奖记录 */
  function bonusesForMonthNormalized(s, year, month) {
    return s.yearEndBonuses.filter((item) => {
      const parsed = parseMonthKey(item.month);
      return parsed && parsed.year === year && parsed.month === month;
    });
  }

  /** 年终奖单独计税：奖金 ÷ 12 查按月税率表 */
  function separateBonusTax(amount) {
    const value = Math.max(0, toNumber(amount, 0));
    if (value <= 0) return { rate: 3, quickDeduction: 0, tax: 0 };
    const monthly = value / 12;
    let bracket = BONUS_TAX_BRACKETS[BONUS_TAX_BRACKETS.length - 1];
    for (const item of BONUS_TAX_BRACKETS) {
      if (monthly <= item.limit) {
        bracket = item;
        break;
      }
    }
    return {
      rate: bracket.rate,
      quickDeduction: bracket.deduction,
      tax: round2(Math.max(0, value * bracket.rate / 100 - bracket.deduction))
    };
  }

  /**
   * 某月年终奖汇总。
   * separate = 单独计税，不并入当月综合所得；combined = 并入当月综合所得。
   * taxPaid 为个税 APP / 工资条上的实际扣税，单独计税时优先使用。
   */
  function bonusSummaryForMonthNormalized(s, year, month) {
    const summary = {
      amount: 0,
      separateAmount: 0,
      combinedAmount: 0,
      separateTax: 0,
      estimatedTax: 0,
      actualTax: 0,
      bonusRate: 0,
      records: []
    };
    for (const record of bonusesForMonthNormalized(s, year, month)) {
      summary.amount += record.amount;
      if (record.taxMode === 'combined') {
        summary.combinedAmount += record.amount;
        summary.records.push(Object.assign({}, record, {
          estimatedTax: 0,
          tax: 0,
          rate: 0,
          taxSource: 'combined'
        }));
        continue;
      }
      summary.separateAmount += record.amount;
      const estimated = separateBonusTax(record.amount);
      const tax = record.taxPaid == null ? estimated.tax : record.taxPaid;
      summary.separateTax += tax;
      summary.estimatedTax += estimated.tax;
      if (record.taxPaid != null) summary.actualTax += record.taxPaid;
      summary.bonusRate = Math.max(summary.bonusRate, estimated.rate);
      summary.records.push(Object.assign({}, record, {
        estimatedTax: estimated.tax,
        tax,
        rate: estimated.rate,
        taxSource: record.taxPaid == null ? 'estimated' : 'actual'
      }));
    }
    summary.amount = round2(summary.amount);
    summary.separateAmount = round2(summary.separateAmount);
    summary.combinedAmount = round2(summary.combinedAmount);
    summary.separateTax = round2(summary.separateTax);
    summary.estimatedTax = round2(summary.estimatedTax);
    summary.actualTax = round2(summary.actualTax);
    return summary;
  }

  /** 某月选择「发工资」的周末加班与兑换配额（这两项在次月发放） */
  function paidOvertimeForMonthNormalized(s, year, month) {
    const monthSettings = settingsForMonthNormalized(s, year, month);
    let pay = 0;
    let paidDays = 0;
    let compDays = 0;
    for (const entry of monthSettings.overtimeDays) {
      const date = parseDateKey(entry.date);
      if (!date || date.getFullYear() !== year || date.getMonth() !== month) continue;
      if (entry.compTime) {
        compDays += 1;
        continue;
      }
      paidDays += 1;
      pay += dayAmountForDate(date, monthSettings);
    }
    return { pay: round2(pay), paidDays, compDays };
  }

  function conversionPayForMonthNormalized(s, year, month) {
    const monthSettings = settingsForMonthNormalized(s, year, month);
    const hourly = overtimeHourly(monthSettings.baseSalary);
    const conversion = compConversionForMonthNormalized(monthSettings, year, month);
    if (!conversion.enabled) {
      return { hours: 0, hourly, pay: 0 };
    }
    const hours = conversion.hours;
    return { hours, hourly, pay: round2(hours * hourly) };
  }

  /** 上月加班与兑换配额，在本月工资中发放 */
  function deferredOvertimeForMonthNormalized(s, year, month) {
    const prev = previousMonth(year, month);
    const overtime = paidOvertimeForMonthNormalized(s, prev.year, prev.month);
    const conversion = conversionPayForMonthNormalized(s, prev.year, prev.month);
    return {
      previousYear: prev.year,
      previousMonth: prev.month,
      overtimePay: overtime.pay,
      paidOvertimeDays: overtime.paidDays,
      compOvertimeDays: overtime.compDays,
      conversionHours: conversion.hours,
      conversionHourly: conversion.hourly,
      conversionPay: conversion.pay,
      total: round2(overtime.pay + conversion.pay)
    };
  }

  /**
   * 某月税前收入：
   * 固定月薪 + 上月发工资的加班费 + 上月兑换配额 + 本月年终奖（可选含单独计税部分）。
   * 本月自己的加班费与兑换配额顺延到下月，不计入本月。
   */
  function monthGrossNormalized(s, year, month, options) {
    const includeSeparate = !options || options.includeSeparate !== false;
    const monthSettings = settingsForMonthNormalized(s, year, month);
    let gross = monthSettings.baseSalary + monthSettings.bonusSalary;
    gross += deferredOvertimeForMonthNormalized(s, year, month).total;
    const bonus = bonusSummaryForMonthNormalized(s, year, month);
    gross += bonus.combinedAmount;
    if (includeSeparate) gross += bonus.separateAmount;
    return round2(gross);
  }

  function monthlyTaxableNormalized(s, year, month, gross) {
    const monthSettings = settingsForMonthNormalized(s, year, month);
    const insurance = monthlyInsurance(monthSettings);
    const specialDeduction = specialDeductionForMonthNormalized(s, year, month);
    return round2(gross - insurance.total - TAX_THRESHOLD - specialDeduction);
  }

  /**
   * 用累计收入推算累计应纳税所得额（当未直接填写应纳税所得额时使用）：
   * 累计收入 − 5000 × 月数 − 累计五险一金 − 累计专项附加扣除。
   */
  function estimateAnchorTaxable(s, year, month, income) {
    const months = month + 1;
    let gross = 0;
    let insuranceTotal = 0;
    let specialDeductionTotal = 0;
    for (let m = 0; m <= month; m++) {
      gross += monthGrossNormalized(s, year, m, { includeSeparate: false });
      insuranceTotal += monthlyInsurance(settingsForMonthNormalized(s, year, m)).total;
      specialDeductionTotal += specialDeductionForMonthNormalized(s, year, m);
    }
    const taxable = income - TAX_THRESHOLD * months - insuranceTotal -
      specialDeductionTotal;
    return round2(Math.max(0, taxable));
  }

  /** 同一纳税年度内，锚点（含锚点月）之后才生效；跨年自动从零开始 */
  function taxAnchorNormalized(s, year, month) {
    const parsed = parseMonthKey(s.tax.anchorMonth);
    if (!parsed) return null;
    if (parsed.year !== year || parsed.month > month) return null;
    if (s.tax.anchorTaxPaid == null) return null;
    let taxable = s.tax.anchorTaxable;
    if (taxable == null && s.tax.anchorIncome != null) {
      taxable = estimateAnchorTaxable(s, parsed.year, parsed.month, s.tax.anchorIncome);
    }
    if (taxable == null) return null;
    return {
      month: parsed.month,
      taxable,
      tax: s.tax.anchorTaxPaid,
      income: s.tax.anchorIncome
    };
  }

  function isTaxCalibrated(settings, now) {
    const s = normalizeSettings(settings);
    const date = now instanceof Date ? now : new Date(now == null ? Date.now() : now);
    return !!taxAnchorNormalized(s, date.getFullYear(), date.getMonth());
  }

  /**
   * 累计预扣法逐月滚算：
   * 锚点月及之后用校准累计值起步，其后每月重新查档，
   * 本月个税 = 本月累计应扣税 − 上月累计应扣税。
   * targetGross 为当月「应纳税」税前收入（不含单独计税年终奖）。
   */
  function taxForMonth(settings, year, month, targetGross) {
    const s = normalizeSettings(settings);
    const anchor = taxAnchorNormalized(s, year, month);
    const bonus = bonusSummaryForMonthNormalized(s, year, month);
    const result = {
      calibrated: !!anchor,
      source: anchor ? 'calibrated' : 'simulated',
      rate: TAX_BRACKETS[0].rate,
      taxable: 0,
      cumulativeTaxable: 0,
      cumulativeTax: 0,
      salaryTax: 0,
      bonusTax: bonus.separateTax,
      bonusRate: bonus.bonusRate,
      bonusAmount: bonus.amount,
      bonusSeparateAmount: bonus.separateAmount,
      bonusCombinedAmount: bonus.combinedAmount,
      amount: 0
    };

    // 锚点月本身：累计值以用户校准值为准，本月个税由“校准累计税 − 模拟的上月累计税”推得
    if (anchor && anchor.month === month) {
      let beforeTaxable = 0;
      let beforeTax = 0;
      for (let m = 0; m < month; m++) {
        const gross = monthGrossNormalized(s, year, m, { includeSeparate: false });
        beforeTaxable = round2(beforeTaxable + monthlyTaxableNormalized(s, year, m, gross));
        beforeTax = cumulativeTaxFor(beforeTaxable).tax;
      }
      result.rate = taxBracketFor(anchor.taxable).rate;
      result.taxable = round2(anchor.taxable - beforeTaxable);
      result.cumulativeTaxable = round2(anchor.taxable);
      result.cumulativeTax = round2(anchor.tax);
      result.salaryTax = round2(anchor.tax - beforeTax);
      result.amount = round2(result.salaryTax + bonus.separateTax);
      return result;
    }

    let cumulativeTaxable = anchor ? anchor.taxable : 0;
    let cumulativeTax = anchor ? anchor.tax : 0;
    let rate = taxBracketFor(cumulativeTaxable).rate;
    let taxable = 0;
    let amount = 0;
    const startMonth = anchor ? anchor.month + 1 : 0;

    for (let m = startMonth; m <= month; m++) {
      const gross = m === month && Number.isFinite(targetGross)
        ? targetGross
        : monthGrossNormalized(s, year, m, { includeSeparate: false });
      taxable = monthlyTaxableNormalized(s, year, m, gross);
      cumulativeTaxable = round2(cumulativeTaxable + taxable);
      const bracket = taxBracketFor(cumulativeTaxable);
      const nextTax = round2(Math.max(0,
        cumulativeTaxable * bracket.rate / 100 - bracket.deduction));
      rate = bracket.rate;
      amount = round2(nextTax - cumulativeTax);
      cumulativeTax = nextTax;
    }

    result.rate = rate;
    result.taxable = round2(taxable);
    result.cumulativeTaxable = round2(cumulativeTaxable);
    result.cumulativeTax = round2(cumulativeTax);
    result.salaryTax = round2(amount);
    result.amount = round2(amount + bonus.separateTax);
    return result;
  }

  /** 个人五险一金月扣款：基数默认基础工资，分项四舍五入到分 */
  function monthlyInsurance(settings) {
    const s = normalizeSettings(settings);
    const base = s.insurance.base == null
      ? s.baseSalary
      : s.insurance.base;
    const pick = (item) => {
      if (!item.enabled) return 0;
      return item.mode === 'fixed'
        ? round2(item.amount)
        : round2(base * item.ratio / 100);
    };
    const social = pick(s.insurance.social);
    const housingFund = pick(s.insurance.housingFund);
    return {
      base: round2(base),
      social,
      housingFund,
      total: round2(social + housingFund)
    };
  }

  function formatDateKey(date) {
    return date.getFullYear() + '-' + pad2(date.getMonth() + 1) + '-' + pad2(date.getDate());
  }

  function parseDateKey(value) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || '').trim());
    if (!match) return null;
    const year = Number(match[1]);
    const month = Number(match[2]) - 1;
    const day = Number(match[3]);
    const date = new Date(year, month, day);
    if (date.getFullYear() !== year || date.getMonth() !== month || date.getDate() !== day) return null;
    return date;
  }

  function normalizeClock(value, fallback) {
    const seconds = parseTimeToSeconds(value);
    if (seconds == null) return fallback;
    return pad2(Math.floor(seconds / 3600)) + ':' + pad2(Math.floor((seconds % 3600) / 60));
  }

  function normalizeOvertimeEntry(entry, fallbackStart, fallbackEnd) {
    if (!entry || typeof entry !== 'object') return null;
    const date = parseDateKey(entry.date);
    if (!date) return null;
    const weekday = date.getDay();
    if (weekday !== 0 && weekday !== 6) return null;
    // 月末周六统一自动转调休，不再作为手动加班记录重复添加
    if (isEndOfMonthSaturday(date)) return null;

    const startSeconds = parseTimeToSeconds(entry.workStart);
    const endSeconds = parseTimeToSeconds(entry.workEnd);

    let workStart;
    let workEnd;
    if (startSeconds == null && endSeconds == null) {
      // 旧数据没有上下班时间，退回全局上下班时间
      workStart = normalizeClock(fallbackStart, '09:00');
      workEnd = normalizeClock(fallbackEnd, '18:00');
      if (parseTimeToSeconds(workEnd) <= parseTimeToSeconds(workStart)) return null;
    } else {
      if (startSeconds == null || endSeconds == null || endSeconds <= startSeconds) return null;
      workStart = normalizeClock(entry.workStart, fallbackStart);
      workEnd = normalizeClock(entry.workEnd, fallbackEnd);
    }
    return { date: formatDateKey(date), workStart, workEnd, compTime: !!entry.compTime };
  }

  function normalizeOvertimeDays(list, fallbackStart, fallbackEnd) {
    if (!Array.isArray(list)) return [];
    const seen = new Set();
    const days = [];
    for (const entry of list) {
      const normalized = normalizeOvertimeEntry(entry, fallbackStart, fallbackEnd);
      if (!normalized || seen.has(normalized.date)) continue;
      seen.add(normalized.date);
      days.push(normalized);
    }
    days.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
    return days;
  }

  function normalizeOvertimeRest(entry, fallback) {
    const source = entry && typeof entry === 'object' ? entry : {};
    let start = normalizeClock(source.start, fallback.start);
    let end = normalizeClock(source.end, fallback.end);
    if (parseTimeToSeconds(end) < parseTimeToSeconds(start)) {
      const tmp = start;
      start = end;
      end = tmp;
    }
    return { start, end };
  }

  function normalizeOvertimeRests(list) {
    const source = Array.isArray(list) ? list : [];
    return DEFAULT_OVERTIME_RESTS.map((fallback, index) =>
      normalizeOvertimeRest(source[index], fallback));
  }

  /** 命中手动添加的周末加班记录时返回该记录 */
  function overtimeEntryForDate(date, settings) {
    if (!date) return null;
    const s = normalizeSettings(settings);
    const key = formatDateKey(date);
    return s.overtimeDays.find((entry) => entry.date === key) || null;
  }

  /** 是否为加班日（月末周六或手动添加的周末加班） */
  function isOvertimeDay(date, settings) {
    return isEndOfMonthSaturday(date) || !!overtimeEntryForDate(date, settings);
  }

  /** month-end | weekend | null */
  function overtimeKind(date, settings) {
    if (isEndOfMonthSaturday(date)) return 'month-end';
    return overtimeEntryForDate(date, settings) ? 'weekend' : null;
  }

  /** 当天是否为调休日：月末周六自动转调休，或手动加班选择转调休 */
  function isCompDay(date, settings) {
    if (isEndOfMonthSaturday(date)) return true;
    const entry = overtimeEntryForDate(date, settings);
    return !!(entry && entry.compTime);
  }

  function daysInMonth(year, month) {
    return new Date(year, month + 1, 0).getDate();
  }

  function countWeekdays(year, month) {
    let count = 0;
    const total = daysInMonth(year, month);
    for (let day = 1; day <= total; day++) {
      const weekday = new Date(year, month, day).getDay();
      if (weekday >= 1 && weekday <= 5) count++;
    }
    return count;
  }

  /** 当月最后一个周六的日期（1-31），必定存在 */
  function lastSaturdayOfMonth(year, month) {
    const total = daysInMonth(year, month);
    for (let day = total; day >= 1; day--) {
      if (new Date(year, month, day).getDay() === 6) return day;
    }
    return 0;
  }

  /** 是否为“月末周六”（当月最后一个周六，双倍工资） */
  function isEndOfMonthSaturday(date) {
    return date.getDay() === 6 &&
      date.getDate() === lastSaturdayOfMonth(date.getFullYear(), date.getMonth());
  }

  function parseTimeToSeconds(value) {
    const match = /^(\d{1,2}):(\d{2})$/.exec(String(value || '').trim());
    if (!match) return null;
    const hour = Number(match[1]);
    const minute = Number(match[2]);
    if (hour > 23 || minute > 59) return null;
    return hour * 3600 + minute * 60;
  }

  /** 一天的工作时段（扣除休息），单位秒；加班日使用自定义上下班时间与固定休息时段 */
  function workPeriod(settings, date) {
    const s = normalizeSettings(settings);
    const overtime = date ? overtimeEntryForDate(date, s) : null;

    let start;
    let end;
    let restWindows;

    if (overtime) {
      start = parseTimeToSeconds(overtime.workStart);
      end = parseTimeToSeconds(overtime.workEnd);
      restWindows = s.overtimeRests.map((rest) => [
        parseTimeToSeconds(rest.start),
        parseTimeToSeconds(rest.end)
      ]);
    } else {
      start = parseTimeToSeconds(s.workStart);
      end = parseTimeToSeconds(s.workEnd);
      restWindows = [[parseTimeToSeconds(s.lunchStart), parseTimeToSeconds(s.lunchEnd)]];
    }

    const safeStart = start == null ? 9 * 3600 : start;
    let safeEnd = end == null ? 18 * 3600 : end;
    if (safeEnd <= safeStart) safeEnd = Math.min(24 * 3600, safeStart + 8 * 3600);

    const safeWindows = [];
    for (const window of restWindows) {
      let restStart = window[0] == null ? 12 * 3600 : window[0];
      let restEnd = window[1] == null ? 13 * 3600 : window[1];
      if (restEnd < restStart) {
        const tmp = restStart;
        restStart = restEnd;
        restEnd = tmp;
      }
      restStart = Math.min(Math.max(restStart, safeStart), safeEnd);
      restEnd = Math.min(Math.max(restEnd, safeStart), safeEnd);
      if (restEnd <= restStart) continue;
      safeWindows.push([restStart, restEnd]);
    }

    // 合并重叠的休息时段，避免重复扣减
    safeWindows.sort((a, b) => a[0] - b[0]);
    const mergedWindows = [];
    for (const window of safeWindows) {
      const last = mergedWindows[mergedWindows.length - 1];
      if (last && window[0] <= last[1]) {
        last[1] = Math.max(last[1], window[1]);
      } else {
        mergedWindows.push([window[0], window[1]]);
      }
    }

    let restSeconds = 0;
    for (const window of mergedWindows) restSeconds += window[1] - window[0];

    return {
      start: safeStart,
      end: safeEnd,
      restWindows: mergedWindows,
      restSeconds,
      totalSeconds: Math.max(0, safeEnd - safeStart - restSeconds)
    };
  }

  /** workday | overtime | rest */
  function dayType(date, settings) {
    if (isOvertimeDay(date, settings)) return 'overtime';
    const weekday = date.getDay();
    return weekday >= 1 && weekday <= 5 ? 'workday' : 'rest';
  }

  /** 固定月薪摊算的日薪：月薪 ÷ 当月周一至周五天数（与计薪方式无关） */
  function normalDailyAmount(settings, year, month) {
    const s = normalizeSettings(settings);
    const days = countWeekdays(year, month);
    return days > 0 ? (s.baseSalary + s.bonusSalary) / days : 0;
  }

  /** 某一天应得的全日工资（月薪按当月工作日摊算；加班固定按 21.75 天折算） */
  function dayAmountForDate(date, settings) {
    const s = normalizeSettings(settings);

    // 月末周六自动转调休，不计工资
    if (isEndOfMonthSaturday(date)) return 0;
    const overtime = overtimeEntryForDate(date, s);
    if (overtime) {
      // 手动加班选择转调休时不计工资
      if (overtime.compTime) return 0;
      const period = workPeriod(s, date);
      return overtimeHourly(s.baseSalary) * (period.totalSeconds / 3600);
    }
    const weekday = date.getDay();
    if (weekday >= 1 && weekday <= 5) {
      return normalDailyAmount(s, date.getFullYear(), date.getMonth());
    }
    return 0;
  }

  function secondsOfDay(date) {
    return date.getHours() * 3600 + date.getMinutes() * 60 + date.getSeconds() +
      date.getMilliseconds() / 1000;
  }

  /** 今天的工作进度 0-1（休息时段冻结） */
  function fractionAt(date, settings) {
    if (dayType(date, settings) === 'rest') return 0;
    const period = workPeriod(settings, date);
    if (period.totalSeconds <= 0) {
      return secondsOfDay(date) >= period.end ? 1 : 0;
    }
    const now = secondsOfDay(date);
    if (now <= period.start) return 0;
    if (now >= period.end) return 1;

    let worked = now - period.start;
    for (const window of period.restWindows) {
      worked -= Math.max(0, Math.min(now, window[1]) - window[0]);
    }
    return Math.min(1, Math.max(0, worked / period.totalSeconds));
  }

  /** before | working | lunch | after | rest */
  function phaseAt(date, settings) {
    if (dayType(date, settings) === 'rest') return 'rest';
    const period = workPeriod(settings, date);
    const now = secondsOfDay(date);
    if (now < period.start) return 'before';
    if (now >= period.end) return 'after';
    if (period.restWindows.some((window) => now >= window[0] && now < window[1])) return 'lunch';
    return 'working';
  }

  function remainingSecondsAt(date, settings) {
    const period = workPeriod(settings, date);
    const now = secondsOfDay(date);
    switch (phaseAt(date, settings)) {
      case 'before': return Math.max(0, period.start - now);
      case 'lunch': {
        const window = period.restWindows.find((item) => now >= item[0] && now < item[1]);
        return window ? Math.max(0, window[1] - now) : 0;
      }
      case 'working': return Math.max(0, period.end - now);
      default: return 0;
    }
  }

  function dateKey(date) {
    return date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate();
  }

  /** 某天已经挣到的钱：过去整天按全额，今天按时段进度，未来为 0 */
  function earnedOnDate(date, now, settings) {
    const dayAmount = dayAmountForDate(date, settings);
    const key = dateKey(date);
    const todayKey = dateKey(now);
    if (key < todayKey) return dayAmount;
    if (key > todayKey) return 0;
    return dayAmount * fractionAt(now, settings);
  }

  /** 固定月薪在当天应摊到的金额；周末加班、月末周六等不计入固定月薪 */
  function fixedDayAmountForDate(date, settings) {
    if (isOvertimeDay(date, settings)) return 0;
    const weekday = date.getDay();
    return weekday >= 1 && weekday <= 5
      ? normalDailyAmount(settings, date.getFullYear(), date.getMonth())
      : 0;
  }

  /** 固定月薪截至某天的累计；加班费与年终奖另行加总 */
  function fixedEarnedOnDate(date, now, settings) {
    const amount = fixedDayAmountForDate(date, settings);
    const key = dateKey(date);
    const todayKey = dateKey(now);
    if (key < todayKey) return amount;
    if (key > todayKey) return 0;
    return amount * fractionAt(now, settings);
  }

  function sumDays(startDate, endDate, now, settings, fullDay) {
    let total = 0;
    const cursor = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
    const last = dateKey(endDate);
    while (dateKey(cursor) <= last) {
      total += fullDay ? dayAmountForDate(cursor, settings) : earnedOnDate(cursor, now, settings);
      cursor.setDate(cursor.getDate() + 1);
    }
    return total;
  }

  function startOfWeekMonday(date) {
    const day = date.getDay();
    const offset = day === 0 ? 6 : day - 1;
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() - offset);
  }

  function formatMonthDay(date) {
    return (date.getMonth() + 1) + '/' + date.getDate();
  }

  function compute(now, settings) {
    const date = now instanceof Date ? now : new Date(now);
    const year = date.getFullYear();
    const month = date.getMonth();
    const day = date.getDate();
    const base = normalizeSettings(settings);
    // 当月生效的月薪（支持年内多次调薪）与对应的五险基数
    const s = settingsForMonthNormalized(base, year, month);

    const totalDays = daysInMonth(year, month);
    const type = dayType(date, s);
    const period = workPeriod(s, date);
    const fraction = fractionAt(date, s);
    const dayAmount = dayAmountForDate(date, s);
    const todayEarned = dayAmount * fraction;
    const phase = phaseAt(date, s);

    const lastSaturdayDay = lastSaturdayOfMonth(year, month);
    const lastSaturday = new Date(year, month, lastSaturdayDay);

    const monthlyWorkdays = countWeekdays(year, month);
    const fixedMonthly = s.baseSalary + s.bonusSalary;
    const normalDaily = monthlyWorkdays > 0 ? fixedMonthly / monthlyWorkdays : 0;

    let monthOvertime = 0;
    let monthOvertimeDays = 0;
    let monthPaidOvertimeDays = 0;
    let monthCompOvertimeDays = 0;
    for (let d = 1; d <= totalDays; d++) {
      const cursor = new Date(year, month, d);
      // 手动添加的周末加班单独统计；发工资的加班费顺延到下月
      const overtime = overtimeEntryForDate(cursor, s);
      if (overtime) {
        monthOvertimeDays += 1;
        if (overtime.compTime) {
          monthCompOvertimeDays += 1;
        } else {
          monthPaidOvertimeDays += 1;
          monthOvertime += dayAmountForDate(cursor, s);
        }
      }
    }
    monthOvertime = round2(monthOvertime);

    // 每个月都有一个月末周六，自动转 1 天调休
    const monthEndCompDays = lastSaturdayDay > 0 ? 1 : 0;
    const monthCompDays = monthEndCompDays + monthCompOvertimeDays;

    // 本月固定月薪的已赚进度（不含加班与年终奖）
    let monthlyFixed = 0;
    for (let d = 1; d <= day; d++) {
      monthlyFixed += fixedEarnedOnDate(new Date(year, month, d), date, s);
    }
    monthlyFixed = round2(monthlyFixed);

    // 本月兑换配额与上月发工资的加班费：加班费与兑换配额均在次月发放
    const conversion = conversionPayForMonthNormalized(base, year, month);
    const conversionHours = conversion.hours;
    const conversionHourly = conversion.hourly;
    const conversionPay = conversion.pay;
    const deferred = deferredOvertimeForMonthNormalized(base, year, month);
    const bonus = bonusSummaryForMonthNormalized(base, year, month);

    const monthly = round2(monthlyFixed + deferred.total + bonus.amount);
    const monthProjected = round2(fixedMonthly + deferred.total + bonus.amount);

    const monday = startOfWeekMonday(date);
    const sunday = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + 6);
    const weekly = sumDays(monday, date, date, s, false);
    const weekProjected = sumDays(monday, sunday, date, s, true);

    const hourlyRate = period.totalSeconds > 0 ? dayAmount / (period.totalSeconds / 3600) : 0;

    const insurance = monthlyInsurance(s);
    const taxReduction = specialDeductionForMonthNormalized(base, year, month);
    // 累计预扣法：按当年 1 月起逐月滚算（或从个税 APP 校准锚点滚算）
    // 单独计税的年终奖不进入综合所得，只单独加税
    const monthProjectedTaxable = round2(monthProjected - bonus.separateAmount);
    const tax = taxForMonth(base, year, month, monthProjectedTaxable);
    const salaryTax = tax.salaryTax;
    const bonusTax = tax.bonusTax;
    const taxAmount = tax.amount;
    const partyDues = round2(s.partyDues);
    const netMonthly = round2(Math.max(0,
      monthProjected - insurance.total - salaryTax - bonusTax - partyDues));

    return {
      now: date,
      year,
      month,
      day,
      dateLabel: (month + 1) + '月' + day + '日 ' + WEEKDAY_NAMES[date.getDay()],
      monthLabel: (month + 1) + '月',
      weekRangeLabel: formatMonthDay(monday) + ' - ' + formatMonthDay(sunday),
      dayType: type,
      phase,
      fraction,
      dayAmount,
      todayEarned,
      todayRemaining: Math.max(0, dayAmount - todayEarned),
      monthly,
      weekly,
      monthProjected,
      monthlyFixed,
      monthOvertime,
      monthOvertimeDays,
      conversionEnabled: conversion.hours > 0 && conversion.pay > 0,
      conversionHours,
      conversionHourly,
      conversionPay,
      deferredOvertimePay: deferred.overtimePay,
      deferredOvertimeDays: deferred.paidOvertimeDays,
      deferredCompOvertimeDays: deferred.compOvertimeDays,
      deferredConversionHours: deferred.conversionHours,
      deferredConversionHourly: deferred.conversionHourly,
      deferredConversionPay: deferred.conversionPay,
      deferredOvertimeTotal: deferred.total,
      bonusAmount: bonus.amount,
      bonusSeparateAmount: bonus.separateAmount,
      bonusCombinedAmount: bonus.combinedAmount,
      bonusTax,
      bonusTaxRate: tax.bonusRate,
      bonusNet: round2(bonus.amount - bonusTax),
      bonusRecords: bonus.records,
      monthPaidOvertimeDays,
      monthCompOvertimeDays,
      monthEndCompDays,
      monthCompDays,
      todayIsComp: isCompDay(date, s),
      insuranceBase: insurance.base,
      socialAmount: insurance.social,
      housingFundAmount: insurance.housingFund,
      insuranceTotal: insurance.total,
      taxRate: tax.rate,
      taxRateApplied: tax.rate,
      taxReduction,
      taxBase: tax.taxable,
      taxCumulativeTaxable: tax.cumulativeTaxable,
      taxCumulativeTax: tax.cumulativeTax,
      taxSource: tax.source,
      taxCalibrated: tax.calibrated,
      salaryTax,
      taxAmount,
      partyDues,
      netMonthly,
      weekProjected,
      monthPercent: monthProjected > 0 ? Math.min(1, monthly / monthProjected) : 0,
      weekPercent: weekProjected > 0 ? Math.min(1, weekly / weekProjected) : 0,
      countdownSeconds: remainingSecondsAt(date, s),
      remainingWorkSeconds: Math.max(0, period.totalSeconds * (1 - fraction)),
      totalWorkSeconds: period.totalSeconds,
      monthlyWorkdays,
      fixedMonthly,
      normalDailyAmount: normalDaily,
      hourlyRate,
      lastSaturday,
      lastSaturdayLabel: (month + 1) + '月' + lastSaturdayDay + '日',
      overtimeKind: type === 'overtime' ? overtimeKind(date, s) : null,
      isLastSaturdayToday: isEndOfMonthSaturday(date)
    };
  }

  return {
    // 常量
    WEEKDAY_NAMES,
    TAX_THRESHOLD,
    TAX_BRACKETS,
    BONUS_TAX_BRACKETS,
    // 工具
    normalizeSettings,
    formatDateKey,
    daysInMonth,
    countWeekdays,
    lastSaturdayOfMonth,
    isEndOfMonthSaturday,
    normalizeOvertimeDays,
    normalizeOvertimeRests,
    overtimeEntryForDate,
    isOvertimeDay,
    overtimeKind,
    isCompDay,
    monthlyInsurance,
    parseTimeToSeconds,
    workPeriod,
    dayType,
    dayAmountForDate,
    fixedDayAmountForDate,
    fractionAt,
    phaseAt,
    remainingSecondsAt,
    earnedOnDate,
    fixedEarnedOnDate,
    startOfWeekMonday,
    // 调薪 / 个税（累计预扣法）
    parseMonthKey,
    normalizeSalaryRaises,
    normalizeYearEndBonuses,
    normalizeSpecialDeductions,
    specialDeductionForMonthNormalized,
    salaryForMonth,
    overtimeHourly,
    taxBracketFor,
    cumulativeTaxFor,
    separateBonusTax,
    bonusSummaryForMonthNormalized,
    deferredOvertimeForMonthNormalized,
    isTaxCalibrated,
    taxForMonth,
    // 主计算
    compute
  };
});
