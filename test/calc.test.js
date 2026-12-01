'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const { DEFAULT_SETTINGS } = require('../src/shared/defaults.js');
const calc = require('../src/shared/calc.js');

const near = (actual, expected, epsilon = 1e-6) => {
  assert.ok(Math.abs(actual - expected) < epsilon,
    `expected ${actual} to be within ${epsilon} of ${expected}`);
};

const settings = (patch) => Object.assign({}, DEFAULT_SETTINGS, patch);

const normalDaily = (base, bonus, days) => (base + bonus) / days;
const overtimeHourly = (base, days) => ((base / days) * 2) / 8;
const round2 = (value) => Math.round((value + Number.EPSILON) * 100) / 100;

test('2026 年 11 月：21 个工作日，最后一个周六是 28 号', () => {
  assert.equal(calc.countWeekdays(2026, 10), 21);
  assert.equal(calc.lastSaturdayOfMonth(2026, 10), 28);
  assert.equal(calc.isEndOfMonthSaturday(new Date(2026, 10, 28)), true);
  assert.equal(calc.isEndOfMonthSaturday(new Date(2026, 10, 21)), false);
});

test('固定月薪：普通工作日日薪 = 月薪 ÷ 当月工作日（11 月 21 天）', () => {
  const s = settings();
  const wednesday = new Date(2026, 10, 11);
  assert.equal(calc.dayType(wednesday, s), 'workday');
  near(calc.dayAmountForDate(wednesday, s), normalDaily(20000, 5000, 21));
});

test('月末周六自动转调休，不计工资', () => {
  const s = settings();
  const saturday = new Date(2026, 10, 28);
  assert.equal(calc.dayType(saturday, s), 'overtime');
  assert.equal(calc.isCompDay(saturday, s), true);
  assert.equal(calc.dayAmountForDate(saturday, s), 0);
  const result = calc.compute(new Date(2026, 10, 28, 10, 30, 0), s);
  assert.equal(result.todayIsComp, true);
  assert.equal(result.todayEarned, 0);
  assert.equal(result.monthEndCompDays, 1);
  assert.equal(result.monthCompDays, 1);
});

test('普通周末不计薪，也不是调休', () => {
  const s = settings();
  for (const day of [7, 8]) {
    const weekend = new Date(2026, 10, day);
    assert.equal(calc.dayType(weekend, s), 'rest');
    assert.equal(calc.dayAmountForDate(weekend, s), 0);
    assert.equal(calc.isCompDay(weekend, s), false);
  }
});

test('旧的实际工作日设置不再影响月末周六；月末周六固定转调休', () => {
  const legacy = settings({ useActualWorkdays: true, actualWorkdaysOverride: 22 });
  assert.equal(calc.dayAmountForDate(new Date(2026, 10, 28), legacy), 0);
  assert.equal(calc.dayAmountForDate(new Date(2026, 10, 28), settings()), 0);
});

test('工时进度：9:00-18:00，午休 12:00-13:00，共 8 小时', () => {
  const s = settings();
  const at = (h, m) => new Date(2026, 10, 11, h, m, 0);
  near(calc.fractionAt(at(8, 0), s), 0);
  near(calc.fractionAt(at(9, 0), s), 0);
  near(calc.fractionAt(at(10, 30), s), 1.5 / 8);
  near(calc.fractionAt(at(12, 0), s), 3 / 8);
  near(calc.fractionAt(at(12, 30), s), 3 / 8);
  near(calc.fractionAt(at(13, 30), s), 3.5 / 8);
  near(calc.fractionAt(at(17, 0), s), 7 / 8);
  near(calc.fractionAt(at(18, 0), s), 1);
  near(calc.fractionAt(at(21, 0), s), 1);
});

test('状态：午休冻结、下班后满额、上班前为 0', () => {
  const s = settings();
  const at = (h, m) => new Date(2026, 10, 11, h, m, 0);
  assert.equal(calc.phaseAt(at(8, 0), s), 'before');
  assert.equal(calc.phaseAt(at(12, 30), s), 'lunch');
  assert.equal(calc.phaseAt(at(15, 0), s), 'working');
  assert.equal(calc.phaseAt(at(19, 0), s), 'after');
  assert.equal(calc.phaseAt(new Date(2026, 10, 7, 15, 0), s), 'rest');

  const day = normalDaily(20000, 5000, 21);
  near(calc.compute(at(12, 30), s).todayEarned, day * (3 / 8));
  near(calc.compute(at(21, 0), s).todayEarned, day);
});

test('本月 / 本周累计（11 月 11 日 19:00）', () => {
  const s = settings();
  const now = new Date(2026, 10, 11, 19, 0, 0);
  const day = normalDaily(20000, 5000, 21);
  const result = calc.compute(now, s);

  near(result.monthly, Math.round((8 * day + Number.EPSILON) * 100) / 100);
  near(result.weekly, 3 * day);
  assert.equal(result.weekRangeLabel, '11/9 - 11/15');
  assert.equal(result.dayType, 'workday');
  assert.equal(result.phase, 'after');
});

test('午休中累计金额冻结在 12:00', () => {
  const s = settings();
  const day = normalDaily(20000, 5000, 21);
  const lunch = calc.compute(new Date(2026, 10, 11, 12, 30, 0), s);
  const noon = calc.compute(new Date(2026, 10, 11, 12, 0, 0), s);
  near(lunch.todayEarned, noon.todayEarned);
  near(lunch.todayEarned, day * (3 / 8));
});

test('本月预计 = 固定月薪（月末周六不计工资）', () => {
  const s = settings();
  const result = calc.compute(new Date(2026, 10, 11, 10, 0, 0), s);
  near(result.fixedMonthly, 25000);
  near(result.normalDailyAmount, normalDaily(20000, 5000, 21));
  near(result.weekProjected, 5 * normalDaily(20000, 5000, 21));
  near(result.monthProjected, 25000);
  near(result.monthOvertime, 0);
  assert.equal(result.monthOvertimeDays, 0);
});

test('月末正常工作结束后，本月累计正好等于本月预计', () => {
  const s = settings();
  const result = calc.compute(new Date(2026, 10, 30, 23, 0, 0), s);
  near(result.monthly, 25000);
  near(result.monthly, result.monthProjected);
  near(result.monthPercent, 1);
});

test('跨月的一周：月末周六转调休，不再计入周累计', () => {
  const s = settings();
  // 2026-11-01 是周日，本周从 10-26（周一）开始；10-31 是 10 月的月末周六
  const result = calc.compute(new Date(2026, 10, 1, 10, 0, 0), s);
  assert.equal(result.weekRangeLabel, '10/26 - 11/1');
  const octDay = normalDaily(20000, 5000, 22);
  near(result.weekly, 5 * octDay);
});

test('倒计时：上班前 / 午休 / 工作中', () => {
  const s = settings();
  const at = (h, m) => new Date(2026, 10, 11, h, m, 0);
  assert.equal(calc.compute(at(8, 0), s).countdownSeconds, 3600);
  assert.equal(calc.compute(at(12, 30), s).countdownSeconds, 1800);
  assert.equal(calc.compute(at(17, 0), s).countdownSeconds, 3600);
  assert.equal(calc.compute(at(19, 0), s).countdownSeconds, 0);
});

test('自定义工作时间与午休', () => {
  const s = settings({ workStart: '10:00', workEnd: '19:00', lunchStart: '13:00', lunchEnd: '14:00' });
  const at = (h, m) => new Date(2026, 10, 11, h, m, 0);
  near(calc.fractionAt(at(11, 0), s), 1 / 8);
  near(calc.fractionAt(at(13, 30), s), 3 / 8);
  near(calc.fractionAt(at(18, 0), s), 7 / 8);
});

test('工资为 0 时仍然可以判断工作日与进度', () => {
  const s = settings({ baseSalary: 0, bonusSalary: 0 });
  const result = calc.compute(new Date(2026, 10, 11, 12, 0, 0), s);
  assert.equal(result.dayType, 'workday');
  assert.equal(result.todayEarned, 0);
  near(result.fraction, 3 / 8);
});

test('手动添加周末加班：自定义时段，不足 8 小时按实际工时折算', () => {
  const s = settings({ overtimeDays: [{ date: '2026-11-21', workStart: '10:00', workEnd: '15:00' }] });
  const saturday = new Date(2026, 10, 21);
  assert.equal(calc.dayType(saturday, s), 'overtime');
  assert.equal(calc.overtimeKind(saturday, s), 'weekend');
  assert.equal(calc.isCompDay(saturday, s), false);
  near(calc.workPeriod(s, saturday).totalSeconds, 3.5 * 3600);
  near(calc.dayAmountForDate(saturday, s), overtimeHourly(20000, 21.75) * 3.5);
  assert.equal(calc.dayType(new Date(2026, 10, 22), s), 'rest');
  assert.equal(calc.dayAmountForDate(new Date(2026, 10, 22), s), 0);
});

test('周末加班固定休息 12:00-13:30 与 18:00-18:30 均不计薪', () => {
  const s = settings({ overtimeDays: [{ date: '2026-11-21', workStart: '09:00', workEnd: '19:00' }] });
  const at = (h, m) => new Date(2026, 10, 21, h, m, 0);
  const period = calc.workPeriod(s, new Date(2026, 10, 21));
  near(period.restSeconds, 2 * 3600);
  near(period.totalSeconds, 8 * 3600);

  assert.equal(calc.phaseAt(at(12, 30), s), 'lunch');
  assert.equal(calc.phaseAt(at(18, 10), s), 'lunch');
  near(calc.fractionAt(at(12, 30), s), 3 / 8);
  near(calc.fractionAt(at(13, 30), s), 3 / 8);
  near(calc.fractionAt(at(14, 0), s), 3.5 / 8);
  near(calc.fractionAt(at(18, 20), s), 7.5 / 8);
  near(calc.fractionAt(at(19, 0), s), 1);
});

test('周末加班当天费用 = 时薪 × 实际工时', () => {
  const s = settings({ overtimeDays: [{ date: '2026-11-21', workStart: '09:00', workEnd: '19:00' }] });
  const hourly = overtimeHourly(20000, 21.75);
  const result = calc.compute(new Date(2026, 10, 21, 21, 0, 0), s);
  near(result.dayAmount, hourly * 8);
  near(result.todayEarned, hourly * 8);
  near(result.hourlyRate, hourly);
});

test('周末加班固定按 21.75 折算时薪', () => {
  const s = settings({
    overtimeDays: [{ date: '2026-11-22', workStart: '09:00', workEnd: '18:00' }]
  });
  const period = calc.workPeriod(s, new Date(2026, 10, 22));
  near(period.totalSeconds, 7.5 * 3600);
  near(calc.dayAmountForDate(new Date(2026, 10, 22), s), overtimeHourly(20000, 21.75) * 7.5);
});

test('手动加班选择转调休：不计工资，计入调休天数', () => {
  const s = settings({
    overtimeDays: [{ date: '2026-11-21', workStart: '09:00', workEnd: '18:00', compTime: true }]
  });
  const saturday = new Date(2026, 10, 21);
  assert.equal(calc.isCompDay(saturday, s), true);
  assert.equal(calc.dayAmountForDate(saturday, s), 0);
  const result = calc.compute(new Date(2026, 10, 21, 19, 0, 0), s);
  assert.equal(result.todayIsComp, true);
  assert.equal(result.todayEarned, 0);
  assert.equal(result.monthOvertime, 0);
  assert.equal(result.monthOvertimeDays, 1);
  assert.equal(result.monthPaidOvertimeDays, 0);
  assert.equal(result.monthCompOvertimeDays, 1);
  assert.equal(result.monthCompDays, 2); // 月末周六 1 天 + 手动加班 1 天
  near(result.monthProjected, 25000);
});

test('手动加班未转调休时仍按实际工时发钱，但在次月工资发放', () => {
  const s = settings({
    overtimeDays: [{ date: '2026-11-21', workStart: '10:00', workEnd: '15:00', compTime: false }]
  });
  const november = calc.compute(new Date(2026, 10, 11, 10, 0, 0), s);
  const expectedOvertime = Math.round((overtimeHourly(20000, 21.75) * 3.5 + Number.EPSILON) * 100) / 100;
  near(november.monthOvertime, expectedOvertime);
  near(november.monthProjected, 25000);
  near(november.deferredOvertimePay, 0);
  assert.equal(november.monthOvertimeDays, 1);
  assert.equal(november.monthPaidOvertimeDays, 1);
  assert.equal(november.monthCompOvertimeDays, 0);
  assert.equal(november.monthCompDays, 1);

  const december = calc.compute(new Date(2026, 11, 31, 23, 0, 0), s);
  near(december.deferredOvertimePay, expectedOvertime);
  near(december.monthProjected, 25000 + expectedOvertime);
  near(december.monthOvertime, 0);
});

test('加班记录 compTime 会被保留；旧记录默认发工资', () => {
  const normalized = calc.normalizeSettings({
    baseSalary: 20000,
    bonusSalary: 5000,
    overtimeDays: [
      { date: '2026-11-21', workStart: '09:00', workEnd: '18:00', compTime: true },
      { date: '2026-11-22', workStart: '09:00', workEnd: '18:00' }
    ]
  });
  assert.equal(normalized.overtimeDays[0].compTime, true);
  assert.equal(normalized.overtimeDays[1].compTime, false);
});

test('月末周六不能再作为手动加班添加，旧的月末周六记录会被忽略', () => {
  const normalized = calc.normalizeSettings({
    baseSalary: 20000,
    bonusSalary: 5000,
    overtimeDays: [
      { date: '2026-11-28', workStart: '09:00', workEnd: '18:00' },
      { date: '2026-11-21', workStart: '09:00', workEnd: '18:00' }
    ]
  });
  assert.equal(normalized.overtimeDays.length, 1);
  assert.equal(normalized.overtimeDays[0].date, '2026-11-21');
  assert.equal(calc.isCompDay(new Date(2026, 10, 28), normalized), true);
});

test('工作日、非法日期与非法时段会被忽略，月末周六自动转调休', () => {
  const s = settings({
    overtimeDays: [
      { date: '2026-11-11', workStart: '09:00', workEnd: '18:00' },
      { date: '2026-02-30', workStart: '09:00', workEnd: '18:00' },
      { date: '2026-11-22', workStart: '18:00', workEnd: '09:00' },
      { date: '2026-11-21', workStart: '09:00', workEnd: '18:00' }
    ]
  });
  assert.equal(calc.normalizeSettings(s).overtimeDays.length, 1);
  assert.equal(calc.dayType(new Date(2026, 10, 11), s), 'workday');
  assert.equal(calc.overtimeKind(new Date(2026, 10, 28), s), 'month-end');
  assert.equal(calc.isCompDay(new Date(2026, 10, 28), s), true);
});

test('旧数据缺少加班起止时间时退回全局上下班时间', () => {
  const s = settings({ overtimeDays: [{ date: '2026-11-21' }] });
  const entry = calc.overtimeEntryForDate(new Date(2026, 10, 21), s);
  assert.equal(entry.workStart, '09:00');
  assert.equal(entry.workEnd, '18:00');
  assert.equal(entry.compTime, false);
});

test('五险一金：基数默认基础工资，五险 10.5% + 公积金 5%', () => {
  const s = settings();
  const result = calc.compute(new Date(2026, 10, 11, 10, 0, 0), s);
  near(result.insuranceBase, 20000);
  near(result.socialAmount, 2100);
  near(result.housingFundAmount, 1000);
  near(result.insuranceTotal, 3100);
});

test('五险一金：自定义缴费基数与固定金额', () => {
  const s = settings({
    insurance: {
      base: 10000,
      social: { enabled: true, mode: 'ratio', ratio: 10.5, amount: 0 },
      housingFund: { enabled: true, mode: 'fixed', ratio: 5, amount: 800 }
    }
  });
  const result = calc.compute(new Date(2026, 10, 11, 10, 0, 0), s);
  near(result.insuranceBase, 10000);
  near(result.socialAmount, 1050);
  near(result.housingFundAmount, 800);
  near(result.insuranceTotal, 1850);
});

test('五险一金：关闭项目后不扣款', () => {
  const s = settings({
    insurance: {
      base: null,
      social: { enabled: false, mode: 'ratio', ratio: 10.5, amount: 0 },
      housingFund: { enabled: true, mode: 'ratio', ratio: 5, amount: 0 }
    }
  });
  const result = calc.compute(new Date(2026, 10, 11, 10, 0, 0), s);
  assert.equal(result.socialAmount, 0);
  near(result.housingFundAmount, 1000);
  near(result.insuranceTotal, 1000);
});

test('个税与到手：默认不含月末周六工资（累计预扣法）', () => {
  const s = settings();
  const result = calc.compute(new Date(2026, 10, 11, 10, 0, 0), s);
  near(result.taxRateApplied, 20);
  near(result.taxReduction, 0);
  near(result.monthProjected, 25000);
  near(result.taxBase, 16900);
  near(result.taxCumulativeTaxable, 185900);
  near(result.taxCumulativeTax, 20260);
  near(result.taxAmount, 3380);
  near(result.partyDues, 0);
  near(result.netMonthly, 18520);
  assert.equal(result.taxSource, 'simulated');
  assert.equal(result.taxCalibrated, false);
});

test('个税：专项附加扣除（每月）增加后个税减少', () => {
  const s = settings({ tax: { rate: 10, monthlyReduction: 2000 } });
  const result = calc.compute(new Date(2026, 10, 11, 10, 0, 0), s);
  near(result.taxBase, 14900);
  near(result.taxCumulativeTaxable, 163900);
  near(result.taxCumulativeTax, 15860);
  near(result.taxAmount, 2980);
  near(result.netMonthly, 18920);
});

test('个税：专项附加扣除从 10 月才开始，1-9 月不抵扣', () => {
  const s = settings({
    tax: {
      rate: 10,
      monthlyReduction: 0,
      specialDeductions: [
        { amount: 2000, startMonth: '2026-10', endMonth: '' }
      ]
    }
  });
  const september = calc.compute(new Date(2026, 8, 28, 12), s);
  near(september.taxReduction, 0);
  near(september.taxBase, 16900);
  near(september.taxAmount, 2500);

  const october = calc.compute(new Date(2026, 9, 28, 12), s);
  near(october.taxReduction, 2000);
  near(october.taxBase, 14900);
  near(october.taxCumulativeTaxable, 167000);
  near(october.taxCumulativeTax, 16480);
  near(october.taxAmount, 2980);

  const november = calc.compute(new Date(2026, 10, 28, 12), s);
  near(november.taxReduction, 2000);
  near(november.taxCumulativeTaxable, 181900);
  near(november.taxAmount, 2980);
});

test('个税：多条专项附加扣除按月份累加，结束月份后停止', () => {
  const s = settings({
    tax: {
      rate: 10,
      monthlyReduction: 0,
      specialDeductions: [
        { amount: 1000, startMonth: '2026-01', endMonth: '' },
        { amount: 500, startMonth: '2026-10', endMonth: '2026-11' }
      ]
    }
  });
  const normalized = calc.normalizeSettings(s);
  near(calc.specialDeductionForMonthNormalized(normalized, 2026, 0), 1000);
  near(calc.specialDeductionForMonthNormalized(normalized, 2026, 8), 1000);
  near(calc.specialDeductionForMonthNormalized(normalized, 2026, 9), 1500);
  near(calc.specialDeductionForMonthNormalized(normalized, 2026, 10), 1500);
  near(calc.specialDeductionForMonthNormalized(normalized, 2026, 11), 1000);

  const december = calc.compute(new Date(2026, 11, 28, 12), s);
  near(december.taxReduction, 1000);
  near(december.taxBase, 15900);
});

test('专项附加扣除记录：排序、非法记录与旧版全年额度兼容', () => {
  const normalized = calc.normalizeSpecialDeductions([
    { amount: 500, startMonth: '2026-10', endMonth: '2026-11' },
    { amount: 1000, startMonth: '2026-01', endMonth: '' },
    { amount: 300, startMonth: '2026-12', endMonth: '2026-01' },
    { amount: 0, startMonth: '2026-01' },
    { amount: -100, startMonth: '2026-01' }
  ]);
  assert.equal(normalized.length, 2);
  assert.equal(normalized[0].startMonth, '2026-01');
  assert.equal(normalized[1].startMonth, '2026-10');

  const legacy = calc.normalizeSettings(settings({
    tax: { rate: 10, monthlyReduction: 2000 }
  }));
  near(calc.specialDeductionForMonthNormalized(legacy, 2026, 0), 2000);
  near(calc.specialDeductionForMonthNormalized(legacy, 2026, 11), 2000);
});

test('党费：在个税后扣除，不影响计税基数', () => {
  const s = settings({ partyDues: 150 });
  const result = calc.compute(new Date(2026, 10, 11, 10, 0, 0), s);
  near(result.taxBase, 16900);
  near(result.taxAmount, 3380);
  near(result.partyDues, 150);
  near(result.netMonthly, 18520 - 150);
});

test('本月到手：发钱的加班费在次月计入税前与个税', () => {
  const s = settings({
    overtimeDays: [{ date: '2026-11-21', workStart: '10:00', workEnd: '15:00', compTime: false }]
  });
  const november = calc.compute(new Date(2026, 10, 11, 10, 0, 0), s);
  near(november.monthProjected, 25000);
  near(november.taxAmount, 3380);

  const result = calc.compute(new Date(2026, 11, 11, 10, 0, 0), s);
  near(result.monthProjected, round2(25000 + overtimeHourly(20000, 21.75) * 3.5));
  near(result.taxBase, 17704.60);
  near(result.taxAmount, 3540.92);
  near(result.netMonthly, 19163.68);
});

test('本月到手：转调休的加班费不计税前', () => {
  const s = settings({
    overtimeDays: [{ date: '2026-11-21', workStart: '10:00', workEnd: '15:00', compTime: true }],
    partyDues: 100
  });
  const result = calc.compute(new Date(2026, 10, 11, 10, 0, 0), s);
  near(result.monthProjected, 25000);
  near(result.taxBase, 16900);
  near(result.taxAmount, 3380);
  near(result.netMonthly, 18420);
});

test('本月兑换配额：按加班时薪把小时数兑换为工资，在次月发放', () => {
  const s = settings({
    compConversions: { '2026-11': { enabled: true, hours: 2.5 } }
  });
  const hourly = overtimeHourly(20000, 21.75);
  const conversionPay = round2(2.5 * hourly);
  const november = calc.compute(new Date(2026, 10, 11, 19, 0, 0), s);
  assert.equal(calc.normalizeSettings(s).compConversions['2026-11'].hours, 2.5);
  near(november.conversionHours, 2.5);
  near(november.conversionHourly, hourly);
  near(november.conversionPay, conversionPay);
  near(november.conversionPay, 574.71);
  near(november.monthProjected, 25000);
  near(november.deferredConversionPay, 0);

  const result = calc.compute(new Date(2026, 11, 11, 19, 0, 0), s);
  near(result.conversionPay, 0);
  near(result.deferredConversionPay, conversionPay);
  near(result.monthProjected, 25000 + conversionPay);
  near(result.monthly,
    round2(9 * normalDaily(20000, 5000, 23)) + conversionPay);
  near(result.taxBase, 25000 + conversionPay - 3100 - 5000);
  near(result.taxAmount, 3494.94);
  near(result.netMonthly, 18979.77);
});

test('本月兑换配额：关闭时不兑换，即使填了小时数', () => {
  const s = settings({ compConversions: {} });
  const result = calc.compute(new Date(2026, 10, 11, 10, 0, 0), s);
  near(result.conversionHours, 0);
  near(result.conversionPay, 0);
  near(result.monthProjected, 25000);
  near(result.netMonthly, 18520);
});

test('本月兑换配额与党费同时生效（次月发放）', () => {
  const s = settings({
    compConversions: { '2026-11': { enabled: true, hours: 2.5 } },
    partyDues: 100
  });
  const result = calc.compute(new Date(2026, 11, 11, 10, 0, 0), s);
  const conversionPay = 574.71;
  near(result.deferredConversionPay, conversionPay);
  near(result.partyDues, 100);
  near(result.taxAmount, 3494.94);
  near(result.netMonthly, 18879.77);
});

test('扣除超过税前收入时，个税与到手均为 0', () => {
  const s = settings({
    insurance: {
      base: null,
      social: { enabled: true, mode: 'fixed', ratio: 10.5, amount: 1000000 },
      housingFund: { enabled: true, mode: 'ratio', ratio: 5, amount: 0 }
    }
  });
  const result = calc.compute(new Date(2026, 10, 11, 10, 0, 0), s);
  near(result.taxBase, -981000);
  near(result.taxAmount, 0);
  near(result.taxCumulativeTax, 0);
  near(result.netMonthly, 0);
});

test('旧配置缺少五险一金、个税与党费时使用默认值', () => {
  const s = calc.normalizeSettings({ baseSalary: 20000, bonusSalary: 5000 });
  assert.equal(s.insurance.base, null);
  near(s.insurance.social.ratio, 10.5);
  near(s.insurance.housingFund.ratio, 5);
  near(s.tax.rate, 10);
  assert.equal(s.tax.monthlyReduction, 0);
  assert.equal(s.tax.anchorMonth, '');
  assert.equal(s.tax.anchorTaxable, null);
  assert.equal(s.tax.anchorTaxPaid, null);
  assert.deepEqual(s.salaryRaises, []);
  assert.equal(s.partyDues, 0);
});

test('加班休息时段可配置', () => {
  const s = settings({
    overtimeDays: [{ date: '2026-11-21', workStart: '09:00', workEnd: '19:00' }],
    overtimeRests: [
      { start: '12:00', end: '13:00' },
      { start: '17:00', end: '17:30' }
    ]
  });
  const period = calc.workPeriod(s, new Date(2026, 10, 21));
  near(period.restSeconds, 1.5 * 3600);
  near(period.totalSeconds, 8.5 * 3600);

  const at = (h, m) => new Date(2026, 10, 21, h, m, 0);
  assert.equal(calc.phaseAt(at(17, 10), s), 'lunch');
  near(calc.fractionAt(at(17, 10), s), 7 / 8.5);
  near(calc.fractionAt(at(18, 0), s), 7.5 / 8.5);
  near(calc.dayAmountForDate(new Date(2026, 10, 21), s), overtimeHourly(20000, 21.75) * 8.5);
});

test('加班休息时段重叠时自动合并，不重复扣减', () => {
  const s = settings({
    overtimeDays: [{ date: '2026-11-21', workStart: '09:00', workEnd: '19:00' }],
    overtimeRests: [
      { start: '12:00', end: '14:00' },
      { start: '13:00', end: '15:00' }
    ]
  });
  const period = calc.workPeriod(s, new Date(2026, 10, 21));
  near(period.restSeconds, 3 * 3600);
  near(period.totalSeconds, 7 * 3600);
});

test('加班休息时段缺失或非法时使用默认值', () => {
  const s = calc.normalizeSettings({
    baseSalary: 20000,
    bonusSalary: 5000,
    overtimeRests: [{ start: '20:00', end: '19:00' }]
  });
  assert.equal(s.overtimeRests.length, 2);
  assert.equal(s.overtimeRests[0].start, '19:00');
  assert.equal(s.overtimeRests[0].end, '20:00');
  assert.equal(s.overtimeRests[1].start, '18:00');
  assert.equal(s.overtimeRests[1].end, '18:30');
});

/* ------------------------- 累计预扣法个税 ------------------------- */

test('累计预扣率表：单档 30,000 适用 3%，累计税 900', () => {
  const result = calc.cumulativeTaxFor(30000);
  assert.equal(result.rate, 3);
  assert.equal(result.quickDeduction, 0);
  near(result.tax, 900);
});

test('累计预扣率表：跨档 100,000 应扣 100,000×10% − 2,520 = 7,480', () => {
  const result = calc.cumulativeTaxFor(100000);
  assert.equal(result.rate, 10);
  assert.equal(result.quickDeduction, 2520);
  near(result.tax, 7480);
});

test('爬档：收入不变的月份个税逐月上升，跨 36,000 当月跳档', () => {
  const s = settings();
  const monthlyTaxes = [];
  const rates = [];
  for (let month = 0; month < 12; month++) {
    const result = calc.compute(new Date(2026, month, 28, 12), s);
    monthlyTaxes.push(result.taxAmount);
    rates.push(result.taxRateApplied);
  }
  assert.deepEqual(monthlyTaxes,
    [507, 507, 1536, 1690, 1690, 1690, 1690, 1690, 2500, 3380, 3380, 3380]);
  assert.deepEqual(rates, [3, 3, 10, 10, 10, 10, 10, 10, 20, 20, 20, 20]);
  near(calc.compute(new Date(2026, 11, 28, 12), s).taxCumulativeTax, 23640);
});

test('锚点滚算：锚点累计 (90,000 / 2,270)，之后两个月与手工推算一致', () => {
  const s = settings({
    tax: {
      rate: 10,
      monthlyReduction: 0,
      anchorMonth: '2026-09',
      anchorTaxable: 90000,
      anchorTaxPaid: 2270
    }
  });
  const september = calc.compute(new Date(2026, 8, 28, 12), s);
  near(september.taxCumulativeTaxable, 90000);
  near(september.taxCumulativeTax, 2270);
  assert.equal(september.taxSource, 'calibrated');

  const october = calc.compute(new Date(2026, 9, 28, 12), s);
  near(october.taxCumulativeTaxable, 106900);
  near(october.taxCumulativeTax, 8170);
  near(october.taxAmount, 5900);
  assert.equal(october.taxSource, 'calibrated');

  const november = calc.compute(new Date(2026, 10, 28, 12), s);
  near(november.taxCumulativeTaxable, 123800);
  near(november.taxCumulativeTax, 9860);
  near(november.taxAmount, 1690);
});

test('多次调薪：7 月与 10 月各按生效月份取对应月薪', () => {
  const s = settings({
    salaryRaises: [
      { month: '2026-07', baseSalary: 22000, bonusSalary: 6000, insuranceBase: null },
      { month: '2026-10', baseSalary: 26000, bonusSalary: 7000, insuranceBase: null }
    ]
  });
  const june = calc.compute(new Date(2026, 5, 28, 12), s);
  near(june.fixedMonthly, 25000);
  near(june.insuranceTotal, 3100);

  const july = calc.compute(new Date(2026, 6, 28, 12), s);
  near(july.fixedMonthly, 28000);
  near(july.insuranceTotal, 3410);
  near(july.taxBase, 19590);

  const october = calc.compute(new Date(2026, 9, 28, 12), s);
  near(october.fixedMonthly, 33000);
  near(october.insuranceTotal, 4030);
  near(october.taxBase, 23970);
  near(october.taxCumulativeTaxable, 184140);
  near(october.taxAmount, 4794);
});

test('调薪记录：同月去重、按月份排序，非法记录被忽略', () => {
  const normalized = calc.normalizeSalaryRaises([
    { month: '2026-10', baseSalary: 26000, bonusSalary: 7000 },
    { month: '2026-07', baseSalary: 22000, bonusSalary: 6000, insuranceBase: 22000 },
    { month: '2026-07', baseSalary: 23000, bonusSalary: 6500 },
    { month: '2026-13', baseSalary: 1, bonusSalary: 1 },
    { month: 'abc' }
  ]);
  assert.equal(normalized.length, 2);
  assert.equal(normalized[0].month, '2026-07');
  near(normalized[0].baseSalary, 23000);
  assert.equal(normalized[0].insuranceBase, null);
  assert.equal(normalized[1].month, '2026-10');
});

test('负数月：累计所得额下降，月税允许为负（退税）', () => {
  const s = settings({
    salaryRaises: [{ month: '2026-03', baseSalary: 0, bonusSalary: 0, insuranceBase: null }]
  });
  const march = calc.compute(new Date(2026, 2, 28, 12), s);
  near(march.taxBase, -5000);
  near(march.taxCumulativeTaxable, 28800);
  near(march.taxCumulativeTax, 864);
  near(march.taxAmount, -150);
  near(march.netMonthly, 150);
});

test('跨年归零：锚点属于上一年时，今年 1 月从零开始', () => {
  const s = settings({
    tax: {
      rate: 10,
      monthlyReduction: 0,
      anchorMonth: '2025-12',
      anchorTaxable: 100000,
      anchorTaxPaid: 5000
    }
  });
  const january = calc.compute(new Date(2027, 0, 28, 12), s);
  near(january.taxCumulativeTaxable, 16900);
  near(january.taxCumulativeTax, 507);
  near(january.taxAmount, 507);
  assert.equal(january.taxSource, 'simulated');
  assert.equal(calc.isTaxCalibrated(s, new Date(2027, 0, 20)), false);
});

test('未校准降级：从当年 1 月滚算，与“入职即当前配置”一致', () => {
  const s = settings();
  const november = calc.compute(new Date(2026, 10, 28, 12), s);
  near(november.taxCumulativeTaxable, 185900);
  near(november.taxCumulativeTax, 20260);
  near(november.taxAmount, 3380);
  assert.equal(november.taxSource, 'simulated');
  assert.equal(calc.isTaxCalibrated(s, new Date(2026, 10, 20)), false);
});

test('个税校准：只填累计收入时按本地五险一金与专项扣除推算应纳税所得额', () => {
  const s = settings({
    tax: {
      rate: 10,
      monthlyReduction: 0,
      anchorMonth: '2026-09',
      anchorIncome: 200000,
      anchorTaxable: null,
      anchorTaxPaid: 10000
    }
  });
  const october = calc.compute(new Date(2026, 9, 28, 12), s);
  assert.equal(october.taxSource, 'calibrated');
  assert.equal(october.taxCalibrated, true);
  near(october.taxCumulativeTaxable, 144000);
  near(october.taxCumulativeTax, 11880);
  near(october.taxAmount, 1880);
  assert.equal(calc.isTaxCalibrated(s, new Date(2026, 9, 20)), true);
});

test('年终奖单独计税：36000 元按 3% 计 1080 元，不并入综合所得', () => {
  const s = settings({
    yearEndBonuses: [{ month: '2026-12', amount: 36000, taxMode: 'separate' }]
  });
  const december = calc.compute(new Date(2026, 11, 31, 23), s);
  near(december.bonusAmount, 36000);
  near(december.bonusSeparateAmount, 36000);
  near(december.bonusCombinedAmount, 0);
  near(december.bonusTax, 1080);
  near(december.bonusTaxRate, 3);
  near(december.salaryTax, 3380);
  near(december.taxAmount, 4460);
  near(december.monthProjected, 61000);
  near(december.netMonthly, 53440);
  // 单独计税年终奖不进入累计综合所得
  near(december.taxCumulativeTaxable, 202800);
});

test('年终奖并入综合所得：计入发放当月累计所得并爬档', () => {
  const s = settings({
    yearEndBonuses: [{ month: '2026-12', amount: 36000, taxMode: 'combined' }]
  });
  const december = calc.compute(new Date(2026, 11, 31, 23), s);
  near(december.bonusAmount, 36000);
  near(december.bonusSeparateAmount, 0);
  near(december.bonusCombinedAmount, 36000);
  near(december.bonusTax, 0);
  near(december.salaryTax, 10580);
  near(december.taxAmount, 10580);
  near(december.taxCumulativeTaxable, 238800);
  near(december.netMonthly, 47320);
});

test('年终奖已扣税额优先于估算值', () => {
  const s = settings({
    yearEndBonuses: [{
      month: '2026-12',
      amount: 36000,
      taxMode: 'separate',
      taxPaid: 2000
    }]
  });
  const december = calc.compute(new Date(2026, 11, 31, 23), s);
  near(december.bonusTax, 2000);
  near(december.taxAmount, 5380);
  near(december.netMonthly, 52520);
});

test('年终奖单独计税税率表：跨档与速算扣除数', () => {
  near(calc.separateBonusTax(36000).tax, 1080);
  assert.equal(calc.separateBonusTax(36000).rate, 3);
  near(calc.separateBonusTax(36001).tax, 3390.1);
  assert.equal(calc.separateBonusTax(36001).rate, 10);
  near(calc.separateBonusTax(144000).tax, 14190);
  assert.equal(calc.separateBonusTax(144000).rate, 10);
  near(calc.separateBonusTax(144001).tax, 27390.2);
  assert.equal(calc.separateBonusTax(144001).rate, 20);
});

test('年终奖记录：非法记录被忽略，按月份排序，并入综合所得不保留已扣税额', () => {
  const normalized = calc.normalizeYearEndBonuses([
    { month: '2026-12', amount: 36000, taxMode: 'combined', taxPaid: 1000 },
    { month: '2026-01', amount: 10000, taxMode: 'separate', taxPaid: 300 },
    { month: '2026-13', amount: 1 },
    { month: '2026-02', amount: 0 },
    { month: 'bad', amount: 100 }
  ]);
  assert.equal(normalized.length, 2);
  assert.equal(normalized[0].month, '2026-01');
  near(normalized[0].taxPaid, 300);
  assert.equal(normalized[1].month, '2026-12');
  assert.equal(normalized[1].taxMode, 'combined');
  assert.equal(normalized[1].taxPaid, null);
});

test('旧字段迁移：存在 tax.rate 不崩溃、不参与计算', () => {
  const legacy = settings({ tax: { rate: 25, monthlyReduction: 0 } });
  const normalized = calc.normalizeSettings(legacy);
  near(normalized.tax.rate, 25);
  const november = calc.compute(new Date(2026, 10, 28, 12), legacy);
  near(november.taxAmount, 3380);
  near(november.taxCumulativeTax, 20260);
});

test('调薪记录可选填新的五险一金基数', () => {
  const s = settings({
    salaryRaises: [
      { month: '2026-07', baseSalary: 22000, bonusSalary: 6000, insuranceBase: 30000 }
    ]
  });
  const july = calc.compute(new Date(2026, 6, 28, 12), s);
  near(july.insuranceBase, 30000);
  near(july.insuranceTotal, 4650);
  near(july.taxBase, 18350);
  const june = calc.compute(new Date(2026, 5, 28, 12), s);
  near(june.insuranceBase, 20000);
  near(june.insuranceTotal, 3100);
});
