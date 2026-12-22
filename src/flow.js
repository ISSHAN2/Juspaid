// Destinations use the numbered frames on Page 3. Hit regions use design pixels.
export const descriptions = {
  1: ["Splash screen", "Five accounts come together in one place."],
  2: [
    "Personal news",
    "A company you own made news today. That earns the first spot ahead of a spending report.",
    248,
  ],
  3: [
    "Progress since June",
    "Six extra deposits brought Japan two months closer. The app shows what changed.",
    555,
  ],
  4: [
    "What changed",
    "Start with today’s filing, then explain why it matters to this investor.",
  ],
  5: [
    "Across accounts",
    "A share held with two brokers still belongs to one person. Show the combined position.",
  ],
  6: [
    "What’s pending",
    "The review is one step. An alert can follow the next decision.",
  ],
  7: [
    "Everyday payments",
    "Familiar payment shortcuts stay within reach. Suggestions appear when they can save money.",
    335,
  ],
  8: [
    "Before paying",
    "Compare eligible cards before checkout, while the buyer can still switch.",
    332,
  ],
  9: [
    "Your market pulse",
    "A single view brings market updates, holdings and saved alerts together.",
    175,
  ],
  10: [
    "Measuring progress",
    "Separate deposits the user approved from returns earned in the market.",
    340,
  ],
  11: [
    "Looking ahead",
    "The dotted line shows an estimate. Contributions and assumed returns stay visible.",
    300,
  ],
  12: [
    "One portfolio",
    "Holdings from both brokers share a performance view. Pricol links back to today’s story.",
    340,
  ],
  13: [
    "Personal discovery",
    "A saved interest in solar brings this opening back into view.",
    475,
  ],
  14: [
    "Compare demand",
    "Retail and institutional bids tell different stories. Neither guarantees a gain.",
    348,
  ],
  15: [
    "Investment fit",
    "Check one lot against what’s available after bills and planned spending.",
    470,
  ],
  16: [
    "Before approval",
    "Review the amount that could be blocked and what stays available. No order is placed.",
    440,
  ],
  17: [
    "Shared progress",
    "One view tracks how the same portfolio supports different goals.",
    320,
  ],
  18: [
    "Two months closer",
    "The new date comes from six approved top-ups. Each funding source is visible below.",
    365,
  ],
  19: [
    "Link existing assets",
    "Assigning fund units changes the goal without moving money or counting it twice.",
    548,
  ],
  20: [
    "Connected accounts",
    "Balances and liabilities roll up into net worth. Transfers between accounts count once.",
    240,
  ],
  21: [
    "Follow the money",
    "A debit at HDFC and a credit at Groww describe the same investment.",
    344,
  ],
  22: [
    "Keep the routine",
    "Find rewards at places the user already visits, without asking them to eat out less.",
    438,
  ],
  23: [
    "One decision",
    "The question connects a possible IPO bid to an existing trip, using both plans.",
    355,
  ],
  24: [
    "Try August",
    "An earlier date changes the monthly deposit and what remains for everyday life.",
    400,
  ],
  25: [
    "A head start",
    "Existing savings can fund a new goal from day one.",
    470,
  ],
  26: [
    "Beyond demand",
    "Sales grew faster than profits. Check the margin before placing a bid.",
    395,
  ],
};
export const endScreens = [8, 16, 20, 22, 26];
export const tabs = [2, 7, 9, 12, 21];
export const active = (id) =>
  id <= 3
    ? 2
    : id <= 8
      ? 7
      : id <= 11 || id === 23
        ? 9
        : id === 21 || id === 22
          ? 21
          : 12;
const wealthTabs = [12, 13, 17, 20].map((target, i) => [
  target,
  17 + i * 92,
  137,
  92,
  52,
]);
const wide = (dest, y, h) => [dest, 14, y, 374, h];
export const flow = {
  2: [
    wide(4, 185, 196),
    wide(15, 392, 210),
    [12, 16, 608, 124, 126],
    [21, 140, 608, 122, 126],
    [7, 262, 608, 124, 126],
  ],
  3: [
    wide(7, 112, 210),
    [17, 280, 326, 119, 55],
    wide(18, 378, 110),
    wide(10, 494, 185),
    wide(20, 680, 105),
  ],
  7: [[8, 196, 288, 95, 118], wide(20, 700, 80)],
  9: [
    wide(4, 102, 93),
    wide(12, 410, 64),
    wide(11, 474, 67),
    wide(10, 557, 126),
    wide(23, 692, 94),
  ],
  10: [wide(18, 365, 188), wide(11, 696, 87)],
  11: [],
  12: [
    ...wealthTabs.map(([d, x]) => [d, x, 96, 92, 60]),
    wide(11, 454, 70),
    wide(4, 660, 72),
    wide(11, 733, 52),
  ],
  13: [
    ...wealthTabs.map(([d, x]) => [d, x, 102, 92, 54]),
    [14, 198, 212, 93, 109],
    wide(14, 360, 59),
    wide(15, 420, 195),
    wide(4, 709, 76),
  ],
  14: [wide(15, 195, 205), wide(13, 552, 190)],
  15: [wide(26, 392, 200), wide(16, 644, 134)],
  16: [],
  17: [
    ...wealthTabs,
    wide(18, 285, 103),
    wide(10, 533, 157),
    wide(25, 695, 87),
  ],
  18: [wide(24, 342, 193), wide(19, 540, 149), wide(24, 690, 88)],
  19: [],
  20: [...wealthTabs, wide(12, 550, 128)],
  21: [wide(22, 105, 303), wide(10, 420, 197), wide(22, 618, 160)],
  22: [wide(7, 555, 171)],
  23: [wide(18, 127, 105), wide(16, 596, 57), wide(24, 655, 55)],
  24: [],
  25: [wide(19, 373, 112), wide(19, 622, 107)],
  26: [],
};
