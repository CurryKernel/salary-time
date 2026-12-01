(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.SalaryDefaults = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const DEFAULT_SETTINGS = Object.freeze({
    // 薪资：baseSalary / bonusSalary 为当前月薪，也是未命中调薪记录月份的默认月薪
    baseSalary: 20000,
    bonusSalary: 5000,
    // 调薪记录：{ month: 'YYYY-MM', baseSalary, bonusSalary, insuranceBase: number|null }
    // 按生效月份排序，当月取“生效月份 <= 当月”的最近一条；insuranceBase 为空时沿用当前缴费基数
    salaryRaises: [],
    // 工作时间
    workStart: '09:00',
    workEnd: '18:00',
    lunchStart: '12:00',
    lunchEnd: '13:00',
    // 手动添加的周六 / 周日加班：{ date: 'YYYY-MM-DD', workStart, workEnd, compTime }
    overtimeDays: [],
    // 手动加班日固定休息时段（全局，可设置）
    overtimeRests: [
      { start: '12:00', end: '13:30' },
      { start: '18:00', end: '18:30' }
    ],
    // 本月调休兑换：按加班时薪把若干小时调休兑换为工资（旧版单月字段，保留兼容）
    compConversion: { enabled: false, hours: 0 },
    // 按月份记录的兑换配额：{ 'YYYY-MM': { enabled, hours } }
    // 当月兑换的金额顺延到下月工资发放
    compConversions: {},
    // 五险一金（个人缴纳部分）：base 为 null 时使用基础工资
    insurance: {
      base: null,
      social: { enabled: true, mode: 'ratio', ratio: 10.5, amount: 0 },
      housingFund: { enabled: true, mode: 'ratio', ratio: 5, amount: 0 }
    },
    // 个税：居民工资薪金累计预扣法，减除费用固定 5000
    // rate 为旧版固定税率字段，仅保留用于兼容旧配置，不再参与计算
    // monthlyReduction 为旧版全年固定额度，specialDeductions 为空时作为全年默认值
    // anchorMonth / anchorTaxable / anchorTaxPaid 为从个税 APP 抄录的校准锚点
    tax: {
      rate: 10,
      // 旧版全年每月固定额度：specialDeductions 为空时作为全年默认值
      monthlyReduction: 0,
      // 专项附加扣除记录：{ amount, startMonth: 'YYYY-MM'|'', endMonth: 'YYYY-MM'|'' }
      // startMonth 为空表示从当年 1 月起；endMonth 为空表示长期有效
      specialDeductions: [],
      anchorMonth: '',
      // 从个税 APP 抄录的累计收入（选填，用于推算累计应纳税所得额）
      anchorIncome: null,
      anchorTaxable: null,
      anchorTaxPaid: null
    },
    // 年终奖记录：{ month: 'YYYY-MM', amount, taxMode: 'separate' | 'combined', taxPaid: number|null }
    // separate = 单独计税；combined = 并入发放当月综合所得
    yearEndBonuses: [],
    // 党费：固定金额，在个税后扣除
    partyDues: 0,
    // 窗口 / 系统
    alwaysOnTop: true,
    moneyEffect: false,
    // 外观
    theme: 'dark',
    customBackground: '',
    backgroundOpacity: 0.55,
    // 每天自动检查更新；autoInstallUpdates 为 true 时在凌晨静默安装
    autoUpdateCheck: true,
    autoInstallUpdates: true,
    openAtLogin: false,
    // 悬浮窗位置与尺寸；panelBounds 为设置 / 工资单页的尺寸
    windowBounds: null,
    panelBounds: null
  });

  return { DEFAULT_SETTINGS };
});
