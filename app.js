// Bangladesh MFS Cash-Out Rates (per 1,000 BDT, inclusive of VAT)
const MFS_DATA = [
  {
    id: 'bkash',
    nameBn: 'বিকাশ',
    nameEn: 'bKash',
    color: '#e2136e',
    channels: [
      {
        id: 'priyo',
        name: 'প্রিয় এজেন্ট (অ্যাপ/USSD)',
        desc: 'মাসিক ৫০,০০০৳ পর্যন্ত (সর্বোচ্চ ২টি প্রিয় এজেন্ট)',
        ratePer1000: 13.95,
        isPriyo: true,
        fallbackRatePer1000: 18.50,
      },
      {
        id: 'regular',
        name: 'সাধারণ এজেন্ট (অ্যাপ / *247#)',
        desc: 'প্রিয় লিমিটের বাইরে বা সাধারণ এজেন্ট',
        ratePer1000: 18.50,
      },
      {
        id: 'atm',
        name: 'এটিএম ক্যাশ আউট (ATM)',
        desc: 'BRAC, City Bank ও Q-Cash এটিএম',
        ratePer1000: 14.90,
      },
    ],
  },
  {
    id: 'nagad',
    nameBn: 'নগদ',
    nameEn: 'Nagad',
    color: '#f7941d',
    channels: [
      {
        id: 'app',
        name: 'নগদ অ্যাপ (রেগুলার)',
        desc: 'সবচেয়ে কম চার্জে অ্যাপ থেকে ক্যাশ আউট',
        ratePer1000: 12.99,
      },
      {
        id: 'ussd',
        name: 'নগদ USSD (*167#)',
        desc: 'বাটন ফোন বা ডায়াল কোড দিয়ে',
        ratePer1000: 15.00,
      },
      {
        id: 'islamic',
        name: 'নগদ ইসলামিক (অ্যাপ/USSD)',
        desc: 'ইসলামিক অ্যাকাউন্টের নির্ধারিত চার্জ',
        ratePer1000: 15.00,
      },
    ],
  },
  {
    id: 'rocket',
    nameBn: 'রকেট',
    nameEn: 'Rocket',
    color: '#8c3494',
    channels: [
      {
        id: 'agent',
        name: 'সাধারণ এজেন্ট (অ্যাপ / *322#)',
        desc: 'যেকোনো রকেট এজেন্ট পয়েন্ট থেকে',
        ratePer1000: 16.70,
      },
      {
        id: 'atm',
        name: 'DBBL এটিএম / ব্রাঞ্চ',
        desc: 'ডাচ্-বাংলা ব্যাংকের এটিএম বা শাখা',
        ratePer1000: 9.00,
      },
      {
        id: 'salary',
        name: 'স্যালারি / উপবৃত্তি (এজেন্ট)',
        desc: 'বিশেষ স্যালারি বা স্টাইপেন্ড অ্যাকাউন্ট',
        ratePer1000: 9.00,
      },
    ],
  },
  {
    id: 'upay',
    nameBn: 'উপায়',
    nameEn: 'Upay',
    color: '#0066b3',
    channels: [
      {
        id: 'agent',
        name: 'সাধারণ এজেন্ট (অ্যাপ / *268#)',
        desc: 'মাসিক ৩০,০০০৳ পর্যন্ত ডিসকাউন্ট রেট',
        ratePer1000: 11.99,
      },
      {
        id: 'atm',
        name: 'UCB এটিএম বুথ',
        desc: 'ইউনাইটেড কমার্শিয়াল ব্যাংক এটিএম',
        ratePer1000: 8.00,
      },
      {
        id: 'salary',
        name: 'স্যালারি / রেমিট্যান্স (এজেন্ট)',
        desc: 'স্যালারি বা রেমিট্যান্স অ্যাকাউন্ট',
        ratePer1000: 10.00,
      },
      {
        id: 'disburse',
        name: 'ডিসবার্সমেন্ট (এজেন্ট)',
        desc: 'সরকারি/বেসরকারি ভাতা অ্যাকাউন্ট',
        ratePer1000: 7.00,
      },
    ],
  },
  {
    id: 'tap',
    nameBn: 'ট্যাপ',
    nameEn: 'TAP',
    color: '#00a651',
    channels: [
      {
        id: 'app',
        name: 'সাধারণ এজেন্ট (অ্যাপ)',
        desc: 'ট্যাপ অ্যাপ দিয়ে এজেন্ট থেকে',
        ratePer1000: 14.70,
      },
      {
        id: 'ussd',
        name: 'সাধারণ এজেন্ট (USSD *733#)',
        desc: 'ডায়াল কোডের মাধ্যমে ক্যাশ আউট',
        ratePer1000: 18.00,
      },
      {
        id: 'student',
        name: 'স্টুডেন্ট অ্যাকাউন্ট (এজেন্ট)',
        desc: 'শিক্ষার্থীদের বিশেষ রেট',
        ratePer1000: 12.00,
      },
      {
        id: 'branch',
        name: 'ব্যাংক ব্রাঞ্চ',
        desc: 'ট্রাস্ট ব্যাংক ব্রাঞ্চ থেকে',
        ratePer1000: 10.00,
      },
    ],
  },
  {
    id: 'okwallet',
    nameBn: 'ওকে ওয়ালেট',
    nameEn: 'OK Wallet',
    color: '#e11d48',
    channels: [
      {
        id: 'app',
        name: 'এজেন্ট (অ্যাপ)',
        desc: 'ওকে ওয়ালেট অ্যাপ থেকে',
        ratePer1000: 17.00,
      },
      {
        id: 'ussd',
        name: 'এজেন্ট (USSD)',
        desc: 'বাটন ফোন দিয়ে (ন্যূনতম ৳১০)',
        ratePer1000: 18.00,
      },
      {
        id: 'atm',
        name: 'OBL / MTB এটিএম ও ব্রাঞ্চ',
        desc: 'ব্যাংক এটিএম বা শাখা',
        ratePer1000: 10.00,
      },
    ],
  },
  {
    id: 'meghnapay',
    nameBn: 'মেঘনাপে',
    nameEn: 'MeghnaPay',
    color: '#0f766e',
    channels: [
      {
        id: 'app',
        name: 'এজেন্ট (অ্যাপ)',
        desc: 'মেঘনাপে অ্যাপ থেকে',
        ratePer1000: 14.00,
      },
      {
        id: 'ussd',
        name: 'এজেন্ট (USSD)',
        desc: 'ডায়াল কোড দিয়ে',
        ratePer1000: 16.00,
      },
      {
        id: 'atm',
        name: 'এটিএম / ব্যাংক ব্রাঞ্চ',
        desc: 'যেকোনো ব্যাংক শাখা বা এটিএম',
        ratePer1000: 10.00,
      },
    ],
  },
  {
    id: 'custom',
    nameBn: 'কাস্টম',
    nameEn: 'Custom Rate',
    color: '#4f46e5',
    channels: [
      {
        id: 'custom',
        name: 'নিজের রেট বসান',
        desc: 'অফার বা পরিবর্তিত রেট হিসাবের জন্য',
        ratePer1000: 14.90,
        isCustom: true,
      },
    ],
  },
];

// App State
const state = {
  mode: 'max', // 'max' | 'charge'
  providerId: 'bkash',
  channelId: 'priyo',
  amount: 10125,
  priyoLimit: 50000,
  customRate: 14.90,
  activeView: 'mfs',
  calcExpr: '',
  calcHistory: [],
};

// Format Helpers
const fmtMoney = (num, decimals = 2) => {
  if (!Number.isFinite(num)) return '৳0';
  return '৳' + num.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
};

const fmtInt = (num) => {
  if (!Number.isFinite(num)) return '৳0';
  return '৳' + Math.floor(num).toLocaleString('en-US');
};

function getCurrentProvider() {
  return MFS_DATA.find((p) => p.id === state.providerId) || MFS_DATA[0];
}

function getCurrentChannel() {
  const provider = getCurrentProvider();
  return provider.channels.find((c) => c.id === state.channelId) || provider.channels[0];
}

function getEffectiveRate(channel) {
  if (channel.isCustom) return Math.max(0, Number(state.customRate) || 0);
  return channel.ratePer1000;
}

/**
 * Computes cash-out figures for both modes, including optional bKash Priyo split.
 */
function calculateFor(amount, mode, channel, priyoLimit = 50000) {
  const amt = Math.max(0, Number(amount) || 0);
  const rate1 = getEffectiveRate(channel) / 1000;
  const hasSplit = Boolean(channel.isPriyo && channel.fallbackRatePer1000);
  const rate2 = hasSplit ? channel.fallbackRatePer1000 / 1000 : rate1;
  const limit = hasSplit ? Math.max(0, Number(priyoLimit) || 0) : Infinity;

  if (mode === 'max') {
    // Balance -> Max Cash Out
    let maxExact = 0;
    let chargeExact = 0;
    let usedSplit = false;
    let part1 = 0;
    let part2 = 0;

    const maxBalanceForPriyo = limit * (1 + rate1);
    if (hasSplit && amt > maxBalanceForPriyo) {
      usedSplit = true;
      part1 = limit;
      const remainingBalance = amt - maxBalanceForPriyo;
      part2 = remainingBalance / (1 + rate2);
      maxExact = part1 + part2;
      chargeExact = amt - maxExact;
    } else {
      maxExact = amt / (1 + rate1);
      chargeExact = amt - maxExact;
      part1 = maxExact;
    }

    const maxFloor = Math.floor(maxExact + 1e-9);
    // Exact charge on the floored whole-taka withdrawal
    let chargeFloor = 0;
    if (hasSplit && maxFloor > limit) {
      chargeFloor = limit * rate1 + (maxFloor - limit) * rate2;
    } else {
      chargeFloor = maxFloor * rate1;
    }
    const leftover = Math.max(0, amt - (maxFloor + chargeFloor));

    return {
      input: amt,
      maxExact,
      maxFloor,
      chargeExact,
      chargeFloor,
      leftover,
      effectiveRatePer1000: maxExact > 0 ? (chargeExact / maxExact) * 1000 : rate1 * 1000,
      effectivePercent: maxExact > 0 ? (chargeExact / maxExact) * 100 : rate1 * 100,
      usedSplit,
      part1,
      part2,
      rate1Per1000: rate1 * 1000,
      rate2Per1000: rate2 * 1000,
    };
  }

  // Withdraw Amount -> Charge & Total Needed
  let charge = 0;
  let usedSplit = false;
  let part1 = 0;
  let part2 = 0;

  if (hasSplit && amt > limit) {
    usedSplit = true;
    part1 = limit;
    part2 = amt - limit;
    charge = part1 * rate1 + part2 * rate2;
  } else {
    charge = amt * rate1;
    part1 = amt;
  }

  const totalNeeded = amt + charge;
  return {
    input: amt,
    withdraw: amt,
    charge,
    totalNeeded,
    effectiveRatePer1000: amt > 0 ? (charge / amt) * 1000 : rate1 * 1000,
    effectivePercent: amt > 0 ? (charge / amt) * 100 : rate1 * 100,
    usedSplit,
    part1,
    part2,
    rate1Per1000: rate1 * 1000,
    rate2Per1000: rate2 * 1000,
  };
}

// DOM References
const el = {
  themeToggle: document.getElementById('themeToggle'),
  amountInput: document.getElementById('amountInput'),
  amountLabel: document.getElementById('amountLabel'),
  clearAmountBtn: document.getElementById('clearAmountBtn'),
  quickChips: document.getElementById('quickChips'),
  modeMaxBtn: document.getElementById('modeMaxBtn'),
  modeChargeBtn: document.getElementById('modeChargeBtn'),
  providerGrid: document.getElementById('providerGrid'),
  channelList: document.getElementById('channelList'),
  rateBadge: document.getElementById('rateBadge'),
  priyoBox: document.getElementById('priyoBox'),
  priyoLimitInput: document.getElementById('priyoLimitInput'),
  customRateBox: document.getElementById('customRateBox'),
  customRateInput: document.getElementById('customRateInput'),
  resultDot: document.getElementById('resultDot'),
  resultProviderText: document.getElementById('resultProviderText'),
  copyResultBtn: document.getElementById('copyResultBtn'),
  heroCaption: document.getElementById('heroCaption'),
  heroAmount: document.getElementById('heroAmount'),
  heroSub: document.getElementById('heroSub'),
  stat1Label: document.getElementById('stat1Label'),
  stat1Value: document.getElementById('stat1Value'),
  stat2Label: document.getElementById('stat2Label'),
  stat2Value: document.getElementById('stat2Value'),
  stat3Label: document.getElementById('stat3Label'),
  stat3Value: document.getElementById('stat3Value'),
  stat4Label: document.getElementById('stat4Label'),
  stat4Value: document.getElementById('stat4Value'),
  splitNotice: document.getElementById('splitNotice'),
  explainText: document.getElementById('explainText'),
  miniCompareList: document.getElementById('miniCompareList'),
  openCompareTabBtn: document.getElementById('openCompareTabBtn'),
  compareAmountInput: document.getElementById('compareAmountInput'),
  compareModeSelect: document.getElementById('compareModeSelect'),
  compareTableBody: document.getElementById('compareTableBody'),
  thCol3: document.getElementById('thCol3'),
  thCol4: document.getElementById('thCol4'),
  thCol5: document.getElementById('thCol5'),
  toast: document.getElementById('toast'),
  // Calculator
  calcExpr: document.getElementById('calcExpr'),
  calcResult: document.getElementById('calcResult'),
  calcKeys: document.getElementById('calcKeys'),
  sendToMaxBtn: document.getElementById('sendToMaxBtn'),
  sendToChargeBtn: document.getElementById('sendToChargeBtn'),
  calcHistory: document.getElementById('calcHistory'),
  clearHistoryBtn: document.getElementById('clearHistoryBtn'),
  // Guide
  guideFilterBar: document.getElementById('guideFilterBar'),
  guideGrid: document.getElementById('guideGrid'),
};

// Cash-Out Guides for All Supported Bangladeshi MFS Providers
const GUIDE_DATA = [
  {
    id: 'bkash',
    nameBn: 'বিকাশ',
    nameEn: 'bKash',
    color: '#e2136e',
    ussd: '*247#',
    appSteps: [
      'বিকাশ অ্যাপ খুলে আপনার পিন দিয়ে লগইন করুন।',
      'হোম স্ক্রিন থেকে "ক্যাশ আউট" (Cash Out) অপশনে ট্যাপ করুন।',
      'এজেন্ট নম্বর লিখুন বা QR কোড স্ক্যান করুন (প্রিয় এজেন্ট হলে কম চার্জ দেখাবে)।',
      'টাকার পরিমাণ লিখে পিন দিয়ে ট্যাপ করে ধরে রাখুন।',
    ],
    ussdSteps: [
      'ফোনের ডায়াল প্যাড থেকে *247# ডায়াল করুন।',
      'Cash Out সিলেক্ট করে "From Agent" বেছে নিন।',
      'এজেন্টের বিকাশ নম্বর ও টাকার পরিমাণ দিন।',
      'পিন নম্বর দিয়ে কনফার্ম করুন।',
    ],
    atmSteps: [
      'বিকাশ অ্যাপ বা *247# থেকে "Cash Out → From ATM" নির্বাচন করুন।',
      'পিন দিয়ে ওয়ান-টাইম সিকিউরিটি কোড (OTP) নিন (মেয়াদ ৫ মিনিট)।',
      'BRAC Bank, City Bank বা Q-Cash এটিএম-এ গিয়ে "bKash Cash Out" সিলেক্ট করে নম্বর, পরিমাণ ও কোড দিন।',
    ],
    tip: '⭐ প্রিয় এজেন্ট সেট করতে: অ্যাপ → ক্যাশ আউট → প্রিয় এজেন্ট (সর্বোচ্চ ২টি এজেন্ট)। মাসে ৳৫০,০০০ পর্যন্ত ৳১৩.৯৫/হাজার চার্জ কাটবে।',
  },
  {
    id: 'nagad',
    nameBn: 'নগদ',
    nameEn: 'Nagad',
    color: '#f7941d',
    ussd: '*167#',
    appSteps: [
      'নগদ অ্যাপে লগইন করে "ক্যাশ আউট" অপশনে ট্যাপ করুন।',
      'এজেন্টের নম্বর দিন অথবা QR কোড স্ক্যান করুন।',
      'টাকার পরিমাণ লিখে পরের ধাপে যান (অ্যাপে ৳১২.৯৯/হাজার রেট)।',
      'পিন দিয়ে ট্যাপ করে ধরে লেনদেন সম্পন্ন করুন।',
    ],
    ussdSteps: [
      'ফোন থেকে *167# ডায়াল করুন।',
      'মেনু থেকে "1. Cash Out" নির্বাচন করুন।',
      'উদ্যোক্তার (এজেন্ট) নগদ নম্বর ও টাকার পরিমাণ লিখুন।',
      'আপনার পিন নম্বর দিয়ে নিশ্চিত করুন (USSD রেট ৳১৫.০০/হাজার)।',
    ],
    atmSteps: [
      'নগদ সাধারণত এজেন্ট/উদ্যোক্তা পয়েন্টের মাধ্যমে ক্যাশ আউট সুবিধা দেয়।',
      'নগদ ইসলামিক অ্যাকাউন্টের ক্ষেত্রে অ্যাপ ও USSD উভয়েই ৳১৫.০০/হাজার চার্জ প্রযোজ্য।',
    ],
    tip: '💡 কম চার্জ পেতে বাটন ফোনের (*167#) বদলে নগদ অ্যাপ ব্যবহার করুন — প্রতি হাজারে প্রায় ৳২.০১ সাশ্রয় হবে।',
  },
  {
    id: 'rocket',
    nameBn: 'রকেট',
    nameEn: 'Rocket',
    color: '#8c3494',
    ussd: '*322#',
    appSteps: [
      'রকেট অ্যাপ খুলে পিন দিয়ে লগইন করুন।',
      '"Cash Out" অপশনে ট্যাপ করুন।',
      '"Agent" বা "ATM/Branch" অপশন বেছে নিন।',
      'এজেন্ট নম্বর/পরিমাণ ও পিন দিয়ে কনফার্ম করুন।',
    ],
    ussdSteps: [
      'ফোনে *322# ডায়াল করুন।',
      '"Cash Out" মেনু নির্বাচন করে এজেন্টের ১২ সংখ্যার নম্বর দিন।',
      'টাকার পরিমাণ লিখে পিন দিন।',
      'এসএমএস কনফার্মেশন পেলেই এজেন্টের কাছ থেকে টাকা সংগ্রহ করুন।',
    ],
    atmSteps: [
      'DBBL এটিএম-এ গিয়ে "Mobile Banking / Rocket" অপশন সিলেক্ট করুন।',
      'রকেট অ্যাপ বা *322# থেকে সিকিউরিটি কোড (ATM Cash Out) জেনারেট করুন।',
      'এটিএম-এ আপনার ১২ সংখ্যার রকেট নম্বর, পরিমাণ ও কোড দিয়ে টাকা তুলুন (চার্জ মাত্র ৳৯.০০/হাজার)।',
    ],
    tip: '💡 এজেন্টের চেয়ে DBBL এটিএম বুথ থেকে তুললে অনেক কম খরচ (০.৯০% বনাম ১.৬৭%)। স্যালারি/উপবৃত্তি অ্যাকাউন্টে এজেন্ট চার্জও ০.৯০%।',
  },
  {
    id: 'upay',
    nameBn: 'উপায়',
    nameEn: 'Upay',
    color: '#0066b3',
    ussd: '*268#',
    appSteps: [
      'উপায় অ্যাপে লগইন করে "ক্যাশ আউট" বাটনে ট্যাপ করুন।',
      'এজেন্টের নম্বর দিন অথবা QR স্ক্যান করুন।',
      'টাকার পরিমাণ লিখে পিন দিয়ে স্লাইড/ট্যাপ করে নিশ্চিত করুন।',
    ],
    ussdSteps: [
      'ডায়াল প্যাড থেকে *268# ডায়াল করুন।',
      '"Cash Out" সিলেক্ট করে এজেন্ট নম্বর দিন।',
      'পরিমাণ ও পিন নম্বর দিয়ে কনফার্ম করুন।',
    ],
    atmSteps: [
      'উপায় অ্যাপ → ক্যাশ আউট → "ATM" সিলেক্ট করে টাকা ও পিন দিয়ে কোড নিন।',
      'যেকোনো UCB এটিএম বুথে গিয়ে "upay Cash Out" অপশনে কোড ও নম্বর দিয়ে টাকা তুলুন (চার্জ ৳৮.০০/হাজার)।',
    ],
    tip: '💡 এজেন্টে ৳১১.৯৯/হাজার ডিসকাউন্ট রেট সাধারণত মাসিক ৳৩০,০০০ পর্যন্ত প্রযোজ্য। এটিএম থেকে তুললে আরও কম খরচ।',
  },
  {
    id: 'tap',
    nameBn: 'ট্যাপ',
    nameEn: 'TAP',
    color: '#00a651',
    ussd: '*733#',
    appSteps: [
      'TAP অ্যাপে লগইন করে "Cash Out" নির্বাচন করুন।',
      'এজেন্টের নম্বর বা QR কোড দিয়ে টাকার পরিমাণ লিখুন।',
      'পিন দিয়ে নিশ্চিত করুন (অ্যাপে ১.৪৭%)।',
    ],
    ussdSteps: [
      'ফোনে *733# ডায়াল করুন।',
      '"Cash Out" সিলেক্ট করে এজেন্ট নম্বর ও পরিমাণ দিন।',
      'পিন দিয়ে কনফার্ম করুন (USSD রেট ১.৮০%)।',
    ],
    atmSteps: [
      'ট্রাস্ট ব্যাংকের শাখা (Bank Branch) থেকে ক্যাশ আউট করলে মাত্র ১.০০% (৳১০/হাজার) চার্জ লাগে।',
    ],
    tip: '💡 স্টুডেন্ট অ্যাকাউন্ট হলে এজেন্টে কম চার্জে (১.২০%) ক্যাশ আউট করা যায়।',
  },
  {
    id: 'okwallet',
    nameBn: 'ওকে ওয়ালেট',
    nameEn: 'OK Wallet',
    color: '#e11d48',
    ussd: '*269#',
    appSteps: [
      'ওকে ওয়ালেট অ্যাপ খুলে "Cash Out" অপশনে যান।',
      'এজেন্ট নম্বর লিখে বা QR স্ক্যান করে টাকার পরিমাণ দিন।',
      'পিন দিয়ে কনফার্ম করুন (অ্যাপে ১.৭০%)।',
    ],
    ussdSteps: [
      'ফোন থেকে *269# ডায়াল করে "Cash Out" বেছে নিন।',
      'এজেন্ট নম্বর, পরিমাণ ও পিন দিয়ে সম্পন্ন করুন (১.৮০% বা ন্যূনতম ৳১০)।',
    ],
    atmSteps: [
      'ONE Bank (OBL) বা MTB এটিএম ও ব্রাঞ্চ থেকে তুললে মাত্র ১.০০% (৳১০/হাজার, ন্যূনতম ৳৫) চার্জ লাগে।',
    ],
    tip: '💡 USSD-তে ছোট অ্যামাউন্ট তুললে ন্যূনতম ৳১০ চার্জ কাটতে পারে, তাই অ্যাপ বা এটিএম ব্যবহার করা সাশ্রয়ী।',
  },
  {
    id: 'meghnapay',
    nameBn: 'মেঘনাপে',
    nameEn: 'MeghnaPay',
    color: '#0f766e',
    ussd: '*735#',
    appSteps: [
      'মেঘনাপে অ্যাপে লগইন করে "Cash Out" নির্বাচন করুন।',
      'এজেন্ট নম্বর বা QR স্ক্যান করে টাকার পরিমাণ লিখুন।',
      'পিন দিয়ে লেনদেন নিশ্চিত করুন (অ্যাপে ১.৪০%)।',
    ],
    ussdSteps: [
      'ফোনে *735# ডায়াল করে "Cash Out" মেনুতে যান।',
      'এজেন্ট নম্বর, পরিমাণ ও পিন দিয়ে কনফার্ম করুন (১.৬০% বা ন্যূনতম ৳৫)।',
    ],
    atmSteps: [
      'ব্যাংক ব্রাঞ্চ বা এটিএম বুথ থেকে ক্যাশ আউট করলে ১.০০% (ন্যূনতম ৳৫) চার্জ প্রযোজ্য।',
    ],
    tip: '🔒 নিরাপত্তা টিপস: কখনোই কাউকে আপনার পিন বা OTP বলবেন না। ক্যাশ আউট করার আগে স্ক্রিনে প্রদর্শিত চার্জ মিলিয়ে নিন।',
  },
];

let selectedGuideFilter = 'all';

function renderGuideFilter() {
  const filters = [
    { id: 'all', name: 'সবগুলো', color: '#111827' },
    ...GUIDE_DATA.map((g) => ({ id: g.id, name: g.nameBn, color: g.color })),
  ];
  el.guideFilterBar.innerHTML = filters.map((f) => {
    const active = selectedGuideFilter === f.id ? 'active' : '';
    return `<button type="button" class="guide-filter-btn ${active}" data-guide-filter="${f.id}" style="--g-color:${f.color}">${f.name}</button>`;
  }).join('');
}

function renderGuides() {
  const list = selectedGuideFilter === 'all'
    ? GUIDE_DATA
    : GUIDE_DATA.filter((g) => g.id === selectedGuideFilter);

  el.guideGrid.innerHTML = list.map((g) => `
    <article class="guide-card" style="--g-color:${g.color}">
      <div class="guide-card-head">
        <div class="guide-title-wrap">
          <span class="guide-badge-dot"></span>
          <div>
            <h3>${g.nameBn}</h3>
            <div class="guide-sub">${g.nameEn} ক্যাশ আউট নির্দেশিকা</div>
          </div>
        </div>
        <button type="button" class="ussd-copy-btn" data-copy-ussd="${g.ussd}" title="কোড কপি করুন">
          ${g.ussd} 📋
        </button>
      </div>

      <div class="guide-section">
        <div class="guide-section-title">📱 অ্যাপ দিয়ে ক্যাশ আউট</div>
        <ol class="guide-steps">
          ${g.appSteps.map((s) => `<li>${s}</li>`).join('')}
        </ol>
      </div>

      <div class="guide-section">
        <div class="guide-section-title">📞 USSD কোড (${g.ussd}) দিয়ে</div>
        <ol class="guide-steps">
          ${g.ussdSteps.map((s) => `<li>${s}</li>`).join('')}
        </ol>
      </div>

      <div class="guide-section">
        <div class="guide-section-title">🏧 এটিএম / ব্যাংক / বিশেষ তথ্য</div>
        <ol class="guide-steps">
          ${g.atmSteps.map((s) => `<li>${s}</li>`).join('')}
        </ol>
      </div>

      <div class="guide-note">${g.tip}</div>
    </article>
  `).join('');
}

function applyThemeColor(color) {
  document.documentElement.style.setProperty('--accent', color);
  // Convert hex to RGB for soft/glow variables
  const hex = color.replace('#', '');
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  document.documentElement.style.setProperty('--accent-soft', `rgba(${r}, ${g}, ${b}, 0.11)`);
  document.documentElement.style.setProperty('--accent-glow', `rgba(${r}, ${g}, ${b}, 0.24)`);
}

function renderProviders() {
  el.providerGrid.innerHTML = MFS_DATA.map((p) => {
    const active = p.id === state.providerId ? 'active' : '';
    return `
      <button type="button" class="provider-btn ${active}" data-provider="${p.id}" style="--p-color:${p.color}">
        <span class="p-dot" style="background:${p.color}"></span>
        <span class="p-name">${p.nameBn}</span>
        <span class="p-en">${p.nameEn}</span>
      </button>
    `;
  }).join('');
}

function renderChannels() {
  const provider = getCurrentProvider();
  el.channelList.innerHTML = provider.channels.map((c) => {
    const active = c.id === state.channelId ? 'active' : '';
    const rate = getEffectiveRate(c);
    return `
      <button type="button" class="channel-btn ${active}" data-channel="${c.id}">
        <div>
          <div class="channel-title">${c.name}</div>
          <div class="channel-desc">${c.desc}</div>
        </div>
        <span class="channel-rate">৳${rate.toFixed(2)}</span>
      </button>
    `;
  }).join('');
}

function renderResult() {
  const provider = getCurrentProvider();
  const channel = getCurrentChannel();
  const rate = getEffectiveRate(channel);

  applyThemeColor(provider.color);
  el.resultDot.style.background = provider.color;
  el.resultProviderText.textContent = `${provider.nameBn} • ${channel.name}`;
  el.rateBadge.textContent = `৳${rate.toFixed(2)} / হাজার`;

  // Conditional helper boxes
  el.priyoBox.classList.toggle('hidden', !channel.isPriyo);
  el.customRateBox.classList.toggle('hidden', !channel.isCustom);

  // Mode labels
  if (state.mode === 'max') {
    el.amountLabel.textContent = 'আপনার অ্যাকাউন্টে কত টাকা আছে?';
    el.amountInput.placeholder = 'যেমন: 10125';
  } else {
    el.amountLabel.textContent = 'আপনি কত টাকা ক্যাশ আউট করতে চান?';
    el.amountInput.placeholder = 'যেমন: 10000';
  }

  const res = calculateFor(state.amount, state.mode, channel, state.priyoLimit);

  if (state.mode === 'max') {
    el.heroCaption.textContent = 'সর্বোচ্চ ক্যাশ আউট করতে পারবেন (পূর্ণ টাকা)';
    el.heroAmount.textContent = fmtInt(res.maxFloor);
    el.heroSub.textContent = `দশমিকসহ সর্বোচ্চ: ${fmtMoney(res.maxExact)}`;

    el.stat1Label.textContent = 'ক্যাশ আউট চার্জ';
    el.stat1Value.textContent = fmtMoney(res.chargeFloor);
    el.stat2Label.textContent = 'অ্যাকাউন্টে বাকি থাকবে';
    el.stat2Value.textContent = fmtMoney(res.leftover);
    el.stat3Label.textContent = 'প্রতি হাজারে খরচ';
    el.stat3Value.textContent = fmtMoney(res.effectiveRatePer1000);
    el.stat4Label.textContent = 'শতকরা হার';
    el.stat4Value.textContent = `${res.effectivePercent.toFixed(3)}%`;

    el.explainText.textContent =
      `আপনার ব্যালেন্স ${fmtMoney(res.input)}। পূর্ণ টাকায় ${fmtInt(res.maxFloor)} তুললে চার্জ কাটবে ${fmtMoney(res.chargeFloor)} (মোট ${fmtMoney(res.maxFloor + res.chargeFloor)}) এবং অ্যাকাউন্টে অবশিষ্ট থাকবে ${fmtMoney(res.leftover)}।`;
  } else {
    el.heroCaption.textContent = 'মোট ক্যাশ আউট চার্জ';
    el.heroAmount.textContent = fmtMoney(res.charge);
    el.heroSub.textContent = `মোট ব্যালেন্স লাগবে: ${fmtMoney(res.totalNeeded)}`;

    el.stat1Label.textContent = 'তুলতে চান';
    el.stat1Value.textContent = fmtMoney(res.withdraw);
    el.stat2Label.textContent = 'মোট ব্যালেন্স প্রয়োজন';
    el.stat2Value.textContent = fmtMoney(res.totalNeeded);
    el.stat3Label.textContent = 'প্রতি হাজারে খরচ';
    el.stat3Value.textContent = fmtMoney(res.effectiveRatePer1000);
    el.stat4Label.textContent = 'শতকরা হার';
    el.stat4Value.textContent = `${res.effectivePercent.toFixed(3)}%`;

    el.explainText.textContent =
      `${fmtMoney(res.withdraw)} ক্যাশ আউট করতে ${fmtMoney(res.charge)} চার্জসহ আপনার অ্যাকাউন্টে অন্তত ${fmtMoney(res.totalNeeded)} থাকতে হবে।`;
  }

  // Split notice for bKash Priyo overflow
  if (res.usedSplit) {
    el.splitNotice.classList.remove('hidden');
    el.splitNotice.textContent =
      `⚠️ প্রিয় এজেন্ট লিমিটের (${fmtInt(res.part1)}) অংশে ৳${res.rate1Per1000.toFixed(2)}/হাজার এবং বাকি ${fmtMoney(res.part2)} অংশে সাধারণ এজেন্ট রেট ৳${res.rate2Per1000.toFixed(2)}/হাজার হিসাব করা হয়েছে।`;
  } else {
    el.splitNotice.classList.add('hidden');
  }

  renderMiniCompare();
  // Keep compare tab synced initially
  el.compareAmountInput.value = state.amount || '';
  el.compareModeSelect.value = state.mode;
  renderCompareTable();
}

function getAllCompareRows(amount, mode) {
  const rows = [];
  for (const p of MFS_DATA) {
    if (p.id === 'custom') continue;
    for (const c of p.channels) {
      const res = calculateFor(amount, mode, c, state.priyoLimit);
      rows.push({
        provider: p,
        channel: c,
        res,
        sortKey: mode === 'max' ? -res.maxExact : res.charge,
      });
    }
  }
  rows.sort((a, b) => a.sortKey - b.sortKey);
  return rows;
}

function renderMiniCompare() {
  const highlights = [
    { pId: 'upay', cId: 'agent' },
    { pId: 'nagad', cId: 'app' },
    { pId: 'bkash', cId: 'priyo' },
    { pId: 'rocket', cId: 'agent' },
    { pId: 'bkash', cId: 'regular' },
  ];

  const items = highlights.map(({ pId, cId }) => {
    const p = MFS_DATA.find((x) => x.id === pId);
    const c = p.channels.find((x) => x.id === cId);
    const res = calculateFor(state.amount, state.mode, c, state.priyoLimit);
    return { p, c, res };
  });

  items.sort((a, b) =>
    state.mode === 'max'
      ? b.res.maxExact - a.res.maxExact
      : a.res.charge - b.res.charge
  );

  el.miniCompareList.innerHTML = items.map((item, idx) => {
    const best = idx === 0 ? 'best' : '';
    const shortLabel =
      item.p.id === 'bkash' && item.c.id === 'priyo'
        ? 'বিকাশ (প্রিয়)'
        : item.p.id === 'bkash' && item.c.id === 'regular'
        ? 'বিকাশ (সাধারণ)'
        : item.p.id === 'nagad'
        ? 'নগদ (অ্যাপ)'
        : item.p.id === 'upay'
        ? 'উপায় (এজেন্ট)'
        : 'রকেট (এজেন্ট)';

    const valueText =
      state.mode === 'max'
        ? `${fmtInt(item.res.maxFloor)} তোলা যাবে`
        : `${fmtMoney(item.res.charge)} খরচ`;

    return `
      <div class="mini-item ${best}">
        <span class="mini-name">
          <span class="mini-dot" style="background:${item.p.color}"></span>
          ${shortLabel} ${idx === 0 ? '<span class="best-badge">সেরা</span>' : ''}
        </span>
        <span class="mini-val">${valueText}</span>
      </div>
    `;
  }).join('');
}

function renderCompareTable() {
  const amt = Number(el.compareAmountInput.value) || 0;
  const mode = el.compareModeSelect.value;

  if (mode === 'max') {
    el.thCol3.textContent = 'সর্বোচ্চ তোলা যাবে';
    el.thCol4.textContent = 'চার্জ';
    el.thCol5.textContent = 'অবশিষ্ট';
  } else {
    el.thCol3.textContent = 'চার্জ (খরচ)';
    el.thCol4.textContent = 'মোট প্রয়োজন';
    el.thCol5.textContent = 'শতকরা হার';
  }

  const rows = getAllCompareRows(amt, mode);
  el.compareTableBody.innerHTML = rows.map((row, idx) => {
    const isBest = idx === 0;
    const badge = isBest ? '<span class="best-badge">সাশ্রয়ী</span>' : '';
    const col3 = mode === 'max' ? fmtInt(row.res.maxFloor) : fmtMoney(row.res.charge);
    const col4 = mode === 'max' ? fmtMoney(row.res.chargeFloor) : fmtMoney(row.res.totalNeeded);
    const col5 = mode === 'max' ? fmtMoney(row.res.leftover) : `${row.res.effectivePercent.toFixed(2)}%`;

    return `
      <tr class="${isBest ? 'best-row' : ''}">
        <td>
          <span style="display:inline-flex;align-items:center;gap:7px;">
            <span class="mini-dot" style="background:${row.provider.color}"></span>
            <strong>${row.provider.nameBn}</strong>
            <span class="muted">(${row.channel.name})</span>
            ${badge}
          </span>
        </td>
        <td class="num-cell">৳${row.channel.ratePer1000.toFixed(2)}</td>
        <td class="num-cell">${col3}</td>
        <td class="num-cell">${col4}</td>
        <td class="num-cell">${col5}</td>
      </tr>
    `;
  }).join('');
}

function showToast(msg) {
  el.toast.textContent = msg;
  el.toast.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.toast.classList.remove('show'), 2200);
}

function switchView(viewName) {
  state.activeView = viewName;
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    const active = btn.dataset.view === viewName;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', active ? 'true' : 'false');
  });
  document.querySelectorAll('.view').forEach((v) => {
    v.classList.toggle('active', v.id === `view-${viewName}`);
  });
}

// Built-in Safe Calculator Evaluator
function safeEvalExpr(expr) {
  const cleaned = expr.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').trim();
  if (!cleaned) return 0;
  // Support basic percentage e.g. 5000*1.85% -> 5000*1.85/100
  const withPct = cleaned.replace(/(\d+(\.\d+)?)%/g, '($1/100)');
  if (!/^[0-9+\-*/().\s]+$/.test(withPct)) {
    throw new Error('Invalid expression');
  }
  // eslint-disable-next-line no-new-func
  const val = Function(`"use strict"; return (${withPct});`)();
  if (typeof val !== 'number' || !Number.isFinite(val)) {
    throw new Error('Math error');
  }
  return Math.round(val * 1e6) / 1e6;
}

function updateCalcDisplay(live = true) {
  el.calcExpr.innerHTML = state.calcExpr
    ? state.calcExpr.replace(/\*/g, '×').replace(/\//g, '÷')
    : '&nbsp;';
  if (!state.calcExpr) {
    el.calcResult.textContent = '0';
    return;
  }
  if (live) {
    try {
      const val = safeEvalExpr(state.calcExpr);
      el.calcResult.textContent = val.toLocaleString('en-US', { maximumFractionDigits: 6 });
    } catch {
      // Keep previous display while typing operator
    }
  }
}

function renderCalcHistory() {
  if (!state.calcHistory.length) {
    el.calcHistory.innerHTML = '<p class="muted">এখনো কোনো হিসাব নেই। ক্যালকুলেটরে হিসাব করে সহজেই ক্যাশ আউট পেজে পাঠাতে পারবেন।</p>';
    return;
  }
  el.calcHistory.innerHTML = state.calcHistory.map((h) => `
    <div class="history-item" data-val="${h.result}">
      <span class="history-expr">${h.expr.replace(/\*/g, '×').replace(/\//g, '÷')}</span>
      <span class="history-val">= ${h.result.toLocaleString('en-US', { maximumFractionDigits: 6 })}</span>
    </div>
  `).join('');
}

function handleCalcAction(val, action) {
  if (action === 'clear') {
    state.calcExpr = '';
    el.calcResult.textContent = '0';
    updateCalcDisplay(false);
    return;
  }
  if (action === 'backspace') {
    state.calcExpr = state.calcExpr.slice(0, -1);
    updateCalcDisplay(true);
    return;
  }
  if (action === 'equals') {
    if (!state.calcExpr) return;
    try {
      const result = safeEvalExpr(state.calcExpr);
      state.calcHistory.unshift({ expr: state.calcExpr, result });
      state.calcHistory = state.calcHistory.slice(0, 12);
      renderCalcHistory();
      el.calcExpr.textContent = state.calcExpr.replace(/\*/g, '×').replace(/\//g, '÷') + ' =';
      state.calcExpr = String(result);
      el.calcResult.textContent = result.toLocaleString('en-US', { maximumFractionDigits: 6 });
    } catch {
      el.calcResult.textContent = 'ত্রুটি';
    }
    return;
  }
  if (val) {
    state.calcExpr += val;
    updateCalcDisplay(true);
  }
}

function sendCalcValueToMFS(mode) {
  let num = 0;
  try {
    num = state.calcExpr ? safeEvalExpr(state.calcExpr) : 0;
  } catch {
    num = 0;
  }
  state.mode = mode;
  state.amount = Math.max(0, num);
  el.amountInput.value = state.amount;
  el.modeMaxBtn.classList.toggle('active', mode === 'max');
  el.modeChargeBtn.classList.toggle('active', mode === 'charge');
  renderResult();
  switchView('mfs');
  showToast('ক্যালকুলেটরের মান বসানো হয়েছে!');
}

// Event Listeners
document.querySelectorAll('.nav-tab').forEach((btn) => {
  btn.addEventListener('click', () => switchView(btn.dataset.view));
});

el.openCompareTabBtn.addEventListener('click', () => switchView('compare'));

el.themeToggle.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark');
  el.themeToggle.querySelector('.theme-icon').textContent = isDark ? '☀️' : '🌙';
  localStorage.setItem('taka_hishab_theme', isDark ? 'dark' : 'light');
});

el.modeMaxBtn.addEventListener('click', () => {
  state.mode = 'max';
  el.modeMaxBtn.classList.add('active');
  el.modeChargeBtn.classList.remove('active');
  renderResult();
});

el.modeChargeBtn.addEventListener('click', () => {
  state.mode = 'charge';
  el.modeChargeBtn.classList.add('active');
  el.modeMaxBtn.classList.remove('active');
  renderResult();
});

el.amountInput.addEventListener('input', () => {
  state.amount = Number(el.amountInput.value) || 0;
  renderResult();
});

el.clearAmountBtn.addEventListener('click', () => {
  state.amount = 0;
  el.amountInput.value = '';
  el.amountInput.focus();
  renderResult();
});

el.quickChips.addEventListener('click', (e) => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  state.amount = Number(chip.dataset.val);
  el.amountInput.value = state.amount;
  renderResult();
});

el.providerGrid.addEventListener('click', (e) => {
  const btn = e.target.closest('.provider-btn');
  if (!btn) return;
  state.providerId = btn.dataset.provider;
  const provider = getCurrentProvider();
  state.channelId = provider.channels[0].id;
  renderProviders();
  renderChannels();
  renderResult();
});

el.channelList.addEventListener('click', (e) => {
  const btn = e.target.closest('.channel-btn');
  if (!btn) return;
  state.channelId = btn.dataset.channel;
  renderChannels();
  renderResult();
});

el.priyoLimitInput.addEventListener('input', () => {
  state.priyoLimit = Math.max(0, Number(el.priyoLimitInput.value) || 0);
  renderResult();
});

el.customRateInput.addEventListener('input', () => {
  state.customRate = Math.max(0, Number(el.customRateInput.value) || 0);
  renderChannels();
  renderResult();
});

el.compareAmountInput.addEventListener('input', renderCompareTable);
el.compareModeSelect.addEventListener('change', renderCompareTable);

el.copyResultBtn.addEventListener('click', async () => {
  const provider = getCurrentProvider();
  const channel = getCurrentChannel();
  const res = calculateFor(state.amount, state.mode, channel, state.priyoLimit);

  let text = '';
  if (state.mode === 'max') {
    text = `${provider.nameBn} (${channel.name})\nব্যালেন্স: ${fmtMoney(res.input)}\nসর্বোচ্চ তোলা যাবে: ${fmtInt(res.maxFloor)} (দশমিকসহ ${fmtMoney(res.maxExact)})\nক্যাশ আউট চার্জ: ${fmtMoney(res.chargeFloor)}\nঅবশিষ্ট থাকবে: ${fmtMoney(res.leftover)}`;
  } else {
    text = `${provider.nameBn} (${channel.name})\nক্যাশ আউট পরিমাণ: ${fmtMoney(res.withdraw)}\nচার্জ (খরচ): ${fmtMoney(res.charge)}\nমোট ব্যালেন্স লাগবে: ${fmtMoney(res.totalNeeded)}`;
  }

  try {
    await navigator.clipboard.writeText(text);
    showToast('হিসাব কপি হয়েছে!');
  } catch {
    showToast('কপি করা যায়নি, ম্যানুয়ালি কপি করুন।');
  }
});

// Calculator events
el.calcKeys.addEventListener('click', (e) => {
  const btn = e.target.closest('.ckey');
  if (!btn) return;
  handleCalcAction(btn.dataset.val, btn.dataset.action);
});

el.calcHistory.addEventListener('click', (e) => {
  const item = e.target.closest('.history-item');
  if (!item) return;
  state.calcExpr = item.dataset.val;
  updateCalcDisplay(true);
});

el.clearHistoryBtn.addEventListener('click', () => {
  state.calcHistory = [];
  renderCalcHistory();
});

el.sendToMaxBtn.addEventListener('click', () => sendCalcValueToMFS('max'));
el.sendToChargeBtn.addEventListener('click', () => sendCalcValueToMFS('charge'));

// Keyboard support when on calculator tab
document.addEventListener('keydown', (e) => {
  if (state.activeView !== 'calculator') return;
  if (e.key >= '0' && e.key <= '9') {
    handleCalcAction(e.key, null);
  } else if (['+', '-', '*', '/', '.', '%'].includes(e.key)) {
    handleCalcAction(e.key, null);
  } else if (e.key === 'Enter' || e.key === '=') {
    e.preventDefault();
    handleCalcAction(null, 'equals');
  } else if (e.key === 'Backspace') {
    handleCalcAction(null, 'backspace');
  } else if (e.key === 'Escape') {
    handleCalcAction(null, 'clear');
  }
});

// Restore saved theme
if (localStorage.getItem('taka_hishab_theme') === 'dark') {
  document.body.classList.add('dark');
  el.themeToggle.querySelector('.theme-icon').textContent = '☀️';
}

// Guide events
el.guideFilterBar.addEventListener('click', (e) => {
  const btn = e.target.closest('.guide-filter-btn');
  if (!btn) return;
  selectedGuideFilter = btn.dataset.guideFilter;
  renderGuideFilter();
  renderGuides();
});

el.guideGrid.addEventListener('click', async (e) => {
  const btn = e.target.closest('.ussd-copy-btn');
  if (!btn) return;
  const code = btn.dataset.copyUssd;
  try {
    await navigator.clipboard.writeText(code);
    showToast(`${code} কপি হয়েছে!`);
  } catch {
    showToast(`কোড: ${code}`);
  }
});

// Initial Render
renderProviders();
renderChannels();
renderResult();
renderGuideFilter();
renderGuides();
