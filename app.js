/* =========================================================
   Boleh Survive? — 12-Month Malaysian Financial Survival
   100% Client-Side | Zero Tracking | Educational Simulation
   ========================================================= */

const CONFIG = {
  // Update these two values before deploying to personalize the soft WhatsApp CTA
  agentName: "[YOUR_NAME]",
  whatsappNumber: "[WHATSAPP_NUMBER]"
};

// Inline fallback in case index.html is opened directly via file:// without a local server.
// On GitHub Pages or any HTTP server, ./scenarios.json is fetched dynamically first.
const FALLBACK_DATA = {
  meta: {
    title: "Boleh Survive?",
    currency: "RM",
    startingCash: 6000,
    monthlyTakeHome: 4500,
    baseLivingCost: 3400,
    safetyNetMonthlyCost: 250,
    startingPeace: 75,
    startingFamily: 70,
    emergencyBorrowAmount: 4500,
    emergencyBorrowPeaceDelta: -25,
    emergencyBorrowFamilyDelta: -15
  },
  scenarios: [
    {
      month: 1,
      monthLabel: "Jan",
      tag: "Family & Budget",
      shockType: null,
      title: "New Year, New Budget",
      description: "First paycheck of the year lands. Mak casually mentions pasar prices went up again, while your savings tracker is begging for discipline.",
      choices: [
        {
          label: "Send RM 600 home & meal-prep",
          subtext: "Tighter lunches, happier parents",
          cash: -600,
          peace: 4,
          family: 10,
          feedback: "You batch-cooked chicken breast all month. Your wallet feels it slightly, but Mak's voice note makes it worth every sen."
        },
        {
          label: "Send RM 300 & keep a buffer",
          subtext: "Protect your cash early",
          cash: -300,
          peace: -3,
          family: -5,
          feedback: "Your savings stay healthier, though you feel a quiet pang of guilt whenever the family WhatsApp group mentions grocery bills."
        }
      ]
    },
    {
      month: 2,
      monthLabel: "Feb",
      tag: "Social Pressure",
      shockType: null,
      title: "Bestie's 5-Star KL Wedding",
      description: "Your uni bestie is tying the knot at a 5-star hotel. The group chat is flexing new outfits, hefty angpau rates, and a Langkawi after-party.",
      choices: [
        {
          label: "Dinner only (RM 450 total)",
          subtext: "Skip the island after-party",
          cash: -450,
          peace: 2,
          family: 0,
          feedback: "You showed up, ate the braised abalone, and went home guilt-free. True friends understand a budget."
        },
        {
          label: "Go all-in + Langkawi trip",
          subtext: "RM 1,900 for the full vibe",
          cash: -1900,
          peace: 8,
          family: -4,
          feedback: "Unforgettable sunset pics for Instagram—and an unforgettable dent in your bank balance when you check on Monday."
        }
      ]
    },
    {
      month: 3,
      monthLabel: "Mar",
      tag: "Festive Season",
      shockType: null,
      title: "Balik Kampung & Raya Prep",
      description: "Highway tolls, duit raya for 18 nieces and nephews, festive baju, and open-house trays are all staring down your banking app.",
      choices: [
        {
          label: "Cap budget at RM 1,400",
          subtext: "Reuse baju, modest duit raya",
          cash: -1400,
          peace: 5,
          family: 6,
          feedback: "Nobody noticed last year's baju once the rendang came out. You enjoyed the kampung warmth without a financial hangover."
        },
        {
          label: "Go big for the kampung vibe",
          subtext: "RM 3,200 for full festive flex",
          cash: -3200,
          peace: -4,
          family: 12,
          feedback: "You were the favorite auntie/uncle of the year! Your emergency fund, however, is quietly sweating."
        }
      ]
    },
    {
      month: 4,
      monthLabel: "Apr",
      tag: "Car Trouble",
      shockType: null,
      title: "The Federal Highway Shudder",
      description: "Your trusty daily car starts jerking in jam. The mechanic wipes his hands and says, \"Boss, gearbox solenoid and mounting—cannot drag.\"",
      choices: [
        {
          label: "Fix properly with warranty",
          subtext: "RM 2,400 at trusted workshop",
          cash: -2400,
          peace: 6,
          family: 4,
          feedback: "Painful swipe, smooth drive. At least you won't be calling a tow truck in the middle of a downpour."
        },
        {
          label: "Cheap roadside patch-up",
          subtext: "RM 800 temporary fix",
          cash: -800,
          peace: -10,
          family: -5,
          feedback: "You saved RM 1,600 today, but every weird rattle on the highway now spikes your heart rate."
        }
      ]
    },
    {
      month: 5,
      monthLabel: "May",
      tag: "Side Hustle",
      shockType: null,
      title: "Weekend Freelance Hustle",
      description: "An ex-colleague offers a weekend project paying RM 1,500 extra this month—but it means zero rest days and skipping Sunday family dinners.",
      choices: [
        {
          label: "Take the hustle (+RM 1,500)",
          subtext: "Stack cash, sacrifice rest",
          cash: 1500,
          peace: -10,
          family: -8,
          feedback: "Your bank balance loves the RM 1,500 boost, though your eyebags now have their own postcode and family misses you."
        },
        {
          label: "Pass & recharge with family",
          subtext: "RM 0 extra, protect burnout",
          cash: 0,
          peace: 8,
          family: 8,
          feedback: "Slow Sunday makan with the family resets your battery. No extra cash, but your sanity is intact."
        }
      ]
    },
    {
      month: 6,
      monthLabel: "Jun",
      tag: "Medical Inflation",
      shockType: "medical",
      title: "15% Medical Cost Jump",
      description: "A nasty dengue scare lands you in a private clinic for blood panels and IV drips. Fees jumped 15% from last year—medical inflation hits hard.",
      choices: [
        {
          label: "Private clinic fast-track",
          subtext: "RM 1,650 for quick IV care",
          cash: -1650,
          peace: -4,
          family: 0,
          feedback: "You recovered quickly in comfort, though seeing a RM 1,650 outpatient bill stings.",
          safetyNet: {
            cashSaved: 1350,
            peaceSaved: 8,
            note: "Protection Buffer absorbed RM 1,350 of the private bill—you only paid RM 300 out-of-pocket."
          }
        },
        {
          label: "Queue at public clinic",
          subtext: "RM 50 fee, 6-hour wait",
          cash: -50,
          peace: -12,
          family: -4,
          feedback: "You preserved your cash, but sitting through a 6-hour wait while dizzy and feverish drained your energy.",
          safetyNet: {
            cashSaved: 0,
            peaceSaved: 4,
            note: "You chose the public queue, while your Protection Buffer covered follow-up lab monitoring."
          }
        }
      ]
    },
    {
      month: 7,
      monthLabel: "Jul",
      tag: "Coverage Gap",
      shockType: "medical",
      title: "Company Card Hits Sub-Limit",
      description: "A torn knee ligament from futsal needs day surgery. Your employer medical card covers part of it, but hits an annual sub-limit and co-payment—leaving a RM 4,200 gap.",
      choices: [
        {
          label: "Pay RM 4,200 gap for surgery",
          subtext: "Fix it immediately",
          cash: -4200,
          peace: -10,
          family: -5,
          feedback: "Surgery went smoothly, but realizing how fast a company card sub-limit maxes out was a brutal wake-up call.",
          safetyNet: {
            cashSaved: 3700,
            peaceSaved: 14,
            note: "Protection Buffer bridged the employer sub-limit gap—saving you RM 3,700 in cash and major stress."
          }
        },
        {
          label: "Wait on public list + braces",
          subtext: "RM 600 meds, months of limping",
          cash: -600,
          peace: -18,
          family: -8,
          feedback: "Your savings survived the hit, but limping through commutes for months takes a heavy toll on your mood.",
          safetyNet: {
            cashSaved: 400,
            peaceSaved: 10,
            note: "Protection Buffer covered RM 400 in private physio sessions while you waited."
          }
        }
      ]
    },
    {
      month: 8,
      monthLabel: "Aug",
      tag: "Lifestyle Creep",
      shockType: null,
      title: "Phone Battery & BNPL FOMO",
      description: "Your 4-year-old phone dies by 2pm every day. Everyone at lunch is flexing the new flagship on \"0% easy installments.\"",
      choices: [
        {
          label: "Swap battery for RM 250",
          subtext: "Boring, effective, debt-free",
          cash: -250,
          peace: 4,
          family: 2,
          feedback: "Fresh battery, zero installment traps. Your future self sends a quiet high-five."
        },
        {
          label: "Buy new flagship (RM 3,600)",
          subtext: "Treat yourself outright",
          cash: -3600,
          peace: 5,
          family: -8,
          feedback: "Silky 120Hz screen and crisp camera—just don't open your banking app on it for a week."
        }
      ]
    },
    {
      month: 9,
      monthLabel: "Sep",
      tag: "Family Shock",
      shockType: "family_medical",
      title: "Unexpected Family Hospitalization",
      description: "Ayah is rushed to the ER with chest tightness and needs a 4-day ward stay and angiogram. Siblings are stretched thin and look to you for the upfront deposit.",
      choices: [
        {
          label: "Cover RM 4,800 private ward",
          subtext: "Immediate specialist care",
          cash: -4800,
          peace: -12,
          family: 12,
          feedback: "Ayah gets immediate specialist care and stabilizes quickly. Family is relieved, though your cash cushion just took a massive hit.",
          safetyNet: {
            cashSaved: 4000,
            peaceSaved: 15,
            note: "Family Protection Buffer covered RM 4,000 of the admission deposit—letting you focus on Ayah, not the bill."
          }
        },
        {
          label: "Split & transfer to gov ward",
          subtext: "RM 1,500 share, longer wait",
          cash: -1500,
          peace: -14,
          family: -6,
          feedback: "You kept your finances afloat by splitting costs and transferring wards, though the family WhatsApp group got tense.",
          safetyNet: {
            cashSaved: 1000,
            peaceSaved: 10,
            note: "Protection Buffer eased RM 1,000 in specialist consults and post-discharge medication."
          }
        }
      ]
    },
    {
      month: 10,
      monthLabel: "Oct",
      tag: "Income Shock",
      shockType: "income_loss",
      title: "3-Month Unpaid Recovery Gap",
      description: "Post-op complications force strict doctor-ordered rest. Your paid medical leave runs dry, leaving a brutal unpaid income gap while rent and bills keep rolling in.",
      choices: [
        {
          label: "Take full unpaid recovery",
          subtext: "Burn RM 5,200 from savings",
          cash: -5200,
          peace: -10,
          family: -6,
          feedback: "You healed properly, but watching RM 5,200 evaporate while no paycheck arrives is genuinely scary.",
          safetyNet: {
            cashSaved: 4200,
            peaceSaved: 16,
            note: "Income-Loss Buffer replaced RM 4,200 of your unpaid gap so bills stayed paid while you recovered."
          }
        },
        {
          label: "Force yourself back early",
          subtext: "RM 1,800 loss, heavy burnout",
          cash: -1800,
          peace: -22,
          family: -12,
          feedback: "You dragged yourself back to your desk half-recovered. Less cash lost, but your health and peace of mind took a beating.",
          safetyNet: {
            cashSaved: 1400,
            peaceSaved: 12,
            note: "Income-Loss Buffer cushioned RM 1,400 of your reduced hours so you didn't have to overwork as hard."
          }
        }
      ]
    },
    {
      month: 11,
      monthLabel: "Nov",
      tag: "Monsoon & Bills",
      shockType: null,
      title: "Road Tax & Flash Flood Detour",
      description: "Monsoon season strikes. Annual car road tax and renewal land the same week flash floods force Grab rides and door-seal repairs.",
      choices: [
        {
          label: "Renew & fix cleanly (RM 1,450)",
          subtext: "No shortcuts in flood season",
          cash: -1450,
          peace: 4,
          family: 4,
          feedback: "Car is road-legal and dry inside. Boring adulting, zero drama."
        },
        {
          label: "Bare minimum & delay seals",
          subtext: "RM 700 now, damp carpet risk",
          cash: -700,
          peace: -8,
          family: -6,
          feedback: "You saved RM 750, though your car now smells faintly like wet socks after every storm."
        }
      ]
    },
    {
      month: 12,
      monthLabel: "Dec",
      tag: "Final Stretch",
      shockType: null,
      title: "Year-End Bonus & Reflection",
      description: "You made it to December! A modest RM 1,500 bonus lands. Everyone's booking year-end flights—what's your final move?",
      choices: [
        {
          label: "Bank the RM 1,500 bonus",
          subtext: "Lock in your runway",
          cash: 1500,
          peace: 10,
          family: 8,
          feedback: "Disciplined finish! You celebrate with a solid steamboat dinner and a much stronger financial cushion."
        },
        {
          label: "Bali year-end escape (-RM 1,800)",
          subtext: "Spend bonus + RM 1,800 savings",
          cash: -1800,
          peace: 12,
          family: -4,
          feedback: "Beach clubs and sunset vibes after a wild year—just hope January starts gently!"
        }
      ]
    }
  ]
};

// ==================== STATE ====================
let gameData = FALLBACK_DATA;
let selectedMode = "standard"; // "standard" | "safety_net"

const state = {
  mode: "standard",
  monthIndex: 0,
  cash: 6000,
  peace: 75,
  family: 70,
  monthsSurvived: 0,
  usedEmergencyDebt: false,
  endedEarly: false,
  totalCashSaved: 0,
  totalPeaceSaved: 0,
  currentArchetype: null,
  locked: false
};

// ==================== DOM REFS ====================
const el = {
  startScreen: document.getElementById("startScreen"),
  gameScreen: document.getElementById("gameScreen"),
  endScreen: document.getElementById("endScreen"),

  modeStandardBtn: document.getElementById("modeStandardBtn"),
  modeSafetyBtn: document.getElementById("modeSafetyBtn"),
  startGameBtn: document.getElementById("startGameBtn"),
  restartTopBtn: document.getElementById("restartTopBtn"),

  monthCounter: document.getElementById("monthCounter"),
  activeModeBadge: document.getElementById("activeModeBadge"),
  monthProgressBar: document.getElementById("monthProgressBar"),
  hudCash: document.getElementById("hudCash"),
  hudPeace: document.getElementById("hudPeace"),
  hudFamily: document.getElementById("hudFamily"),
  barCash: document.getElementById("barCash"),
  barPeace: document.getElementById("barPeace"),
  barFamily: document.getElementById("barFamily"),
  cashflowLabel: document.getElementById("cashflowLabel"),
  debtStatusBadge: document.getElementById("debtStatusBadge"),

  decisionCard: document.getElementById("decisionCard"),
  stampLeft: document.getElementById("stampLeft"),
  stampRight: document.getElementById("stampRight"),
  cardMonthTag: document.getElementById("cardMonthTag"),
  cardShockBadge: document.getElementById("cardShockBadge"),
  cardTitle: document.getElementById("cardTitle"),
  cardDesc: document.getElementById("cardDesc"),
  cardSafetyHint: document.getElementById("cardSafetyHint"),

  choiceBtn0: document.getElementById("choiceBtn0"),
  choiceBtn1: document.getElementById("choiceBtn1"),
  choiceLabel0: document.getElementById("choiceLabel0"),
  choiceSub0: document.getElementById("choiceSub0"),
  choiceLabel1: document.getElementById("choiceLabel1"),
  choiceSub1: document.getElementById("choiceSub1"),

  feedbackModal: document.getElementById("feedbackModal"),
  feedbackMonth: document.getElementById("feedbackMonth"),
  feedbackTitle: document.getElementById("feedbackTitle"),
  feedbackText: document.getElementById("feedbackText"),
  cushionCallout: document.getElementById("cushionCallout"),
  cushionNote: document.getElementById("cushionNote"),
  cushionBadges: document.getElementById("cushionBadges"),
  deltaGrid: document.getElementById("deltaGrid"),
  surplusBreakdown: document.getElementById("surplusBreakdown"),
  nextMonthBtn: document.getElementById("nextMonthBtn"),

  brokeModal: document.getElementById("brokeModal"),
  brokeMonthLabel: document.getElementById("brokeMonthLabel"),
  brokeCashAmt: document.getElementById("brokeCashAmt"),
  borrowBtn: document.getElementById("borrowBtn"),
  acceptBrokeBtn: document.getElementById("acceptBrokeBtn"),

  archetypeCard: document.getElementById("archetypeCard"),
  endModeChip: document.getElementById("endModeChip"),
  endEmoji: document.getElementById("endEmoji"),
  endArchetypeTitle: document.getElementById("endArchetypeTitle"),
  endArchetypeVerdict: document.getElementById("endArchetypeVerdict"),
  endMonths: document.getElementById("endMonths"),
  endCash: document.getElementById("endCash"),
  endPeace: document.getElementById("endPeace"),
  endFamily: document.getElementById("endFamily"),
  endSafetySummary: document.getElementById("endSafetySummary"),
  endCashSaved: document.getElementById("endCashSaved"),
  endPeaceSaved: document.getElementById("endPeaceSaved"),

  replaySafetyBtn: document.getElementById("replaySafetyBtn"),
  shareResultBtn: document.getElementById("shareResultBtn"),
  whatsappCtaLink: document.getElementById("whatsappCtaLink"),
  whatsappCtaText: document.getElementById("whatsappCtaText"),
  replaySameModeBtn: document.getElementById("replaySameModeBtn"),

  toast: document.getElementById("toast")
};

// ==================== UTILITIES ====================
function formatRM(amount, includeSign = false) {
  const absFormatted = Math.abs(Math.round(amount)).toLocaleString("en-MY");
  if (amount < 0) return `-RM ${absFormatted}`;
  if (includeSign && amount > 0) return `+RM ${absFormatted}`;
  return `RM ${absFormatted}`;
}

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function getMonthlySurplus(mode) {
  const { monthlyTakeHome, baseLivingCost, safetyNetMonthlyCost } = gameData.meta;
  const baseSurplus = monthlyTakeHome - baseLivingCost;
  return mode === "safety_net" ? baseSurplus - safetyNetMonthlyCost : baseSurplus;
}

let toastTimer = null;
function showToast(message) {
  el.toast.textContent = message;
  el.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.toast.hidden = true;
  }, 2400);
}

function switchScreen(target) {
  el.startScreen.hidden = target !== "start";
  el.gameScreen.hidden = target !== "game";
  el.endScreen.hidden = target !== "end";
}

// ==================== DATA LOADING ====================
async function loadScenarios() {
  if (window.location.protocol === "file:") {
    gameData = FALLBACK_DATA;
    return;
  }
  try {
    const response = await fetch("./scenarios.json", { cache: "no-cache" });
    if (response.ok) {
      const json = await response.json();
      if (json && Array.isArray(json.scenarios) && json.scenarios.length > 0) {
        gameData = json;
      }
    }
  } catch {
    gameData = FALLBACK_DATA;
  }
}

// ==================== GAME FLOW ====================
function selectStartMode(mode) {
  selectedMode = mode;
  el.modeStandardBtn.classList.toggle("active", mode === "standard");
  el.modeSafetyBtn.classList.toggle("active", mode === "safety_net");
  el.modeStandardBtn.setAttribute("aria-pressed", String(mode === "standard"));
  el.modeSafetyBtn.setAttribute("aria-pressed", String(mode === "safety_net"));
}

function startRun(mode) {
  const meta = gameData.meta;
  state.mode = mode;
  state.monthIndex = 0;
  state.cash = meta.startingCash;
  state.peace = meta.startingPeace;
  state.family = meta.startingFamily;
  state.monthsSurvived = 0;
  state.usedEmergencyDebt = false;
  state.endedEarly = false;
  state.totalCashSaved = 0;
  state.totalPeaceSaved = 0;
  state.currentArchetype = null;
  state.locked = false;

  el.feedbackModal.hidden = true;
  el.brokeModal.hidden = true;

  updateHUD();
  renderCurrentCard();
  switchScreen("game");
}

function updateHUD() {
  const total = gameData.scenarios.length;
  const displayMonth = Math.min(state.monthIndex + 1, total);

  el.monthCounter.textContent = `Month ${displayMonth} / ${total}`;
  el.monthProgressBar.style.width = `${(displayMonth / total) * 100}%`;

  const isSafety = state.mode === "safety_net";
  el.activeModeBadge.textContent = isSafety ? "🛡️ Safety Net" : "Standard";
  el.activeModeBadge.classList.toggle("safety-active", isSafety);

  const surplus = getMonthlySurplus(state.mode);
  el.cashflowLabel.innerHTML = isSafety
    ? `Monthly surplus: <strong>+${formatRM(surplus)}</strong> (after RM 250 buffer)`
    : `Monthly net surplus: <strong>+${formatRM(surplus)}</strong>`;

  el.debtStatusBadge.hidden = !state.usedEmergencyDebt;

  // Cash HUD
  el.hudCash.textContent = formatRM(state.cash);
  el.hudCash.classList.toggle("danger", state.cash < 1000);
  const cashPct = clamp((state.cash / 12000) * 100, 0, 100);
  el.barCash.style.width = `${cashPct}%`;
  el.barCash.classList.toggle("low", state.cash >= 1000 && state.cash < 2500);
  el.barCash.classList.toggle("critical", state.cash < 1000);

  // Peace HUD
  el.hudPeace.textContent = `${state.peace}`;
  el.barPeace.style.width = `${state.peace}%`;
  el.barPeace.classList.toggle("critical", state.peace < 30);

  // Family HUD
  el.hudFamily.textContent = `${state.family}`;
  el.barFamily.style.width = `${state.family}%`;
  el.barFamily.classList.toggle("critical", state.family < 30);
}

function renderCurrentCard() {
  const scenario = gameData.scenarios[state.monthIndex];
  if (!scenario) {
    finishRun();
    return;
  }

  state.locked = false;
  resetCardTransform();

  const isShock = Boolean(scenario.shockType);
  el.decisionCard.classList.toggle("is-shock", isShock);
  el.decisionCard.classList.remove("card-enter");
  // Trigger reflow for crisp entrance animation
  void el.decisionCard.offsetWidth;
  el.decisionCard.classList.add("card-enter");

  el.cardMonthTag.textContent = `${scenario.monthLabel} · ${scenario.tag}`;
  el.cardShockBadge.hidden = !isShock;
  el.cardTitle.textContent = scenario.title;
  el.cardDesc.textContent = scenario.description;
  el.cardSafetyHint.hidden = !(isShock && state.mode === "safety_net");

  const [c0, c1] = scenario.choices;
  el.choiceLabel0.textContent = c0.label;
  el.choiceSub0.textContent = c0.subtext;
  el.choiceLabel1.textContent = c1.label;
  el.choiceSub1.textContent = c1.subtext;
}

function handleChoice(choiceIdx) {
  if (state.locked) return;
  const scenario = gameData.scenarios[state.monthIndex];
  if (!scenario) return;

  state.locked = true;
  const choice = scenario.choices[choiceIdx];
  const surplus = getMonthlySurplus(state.mode);

  let decisionCash = choice.cash;
  let decisionPeace = choice.peace;
  const decisionFamily = choice.family;

  let cashSaved = 0;
  let peaceSaved = 0;
  let cushionNote = "";

  if (state.mode === "safety_net" && choice.safetyNet) {
    cashSaved = choice.safetyNet.cashSaved || 0;
    peaceSaved = choice.safetyNet.peaceSaved || 0;
    cushionNote = choice.safetyNet.note || "";
    decisionCash += cashSaved;
    decisionPeace += peaceSaved;
    state.totalCashSaved += cashSaved;
    state.totalPeaceSaved += peaceSaved;
  }

  const netCashDelta = surplus + decisionCash;
  state.cash += netCashDelta;
  state.peace = clamp(state.peace + decisionPeace, 0, 100);
  state.family = clamp(state.family + decisionFamily, 0, 100);

  updateHUD();
  showFeedbackModal({
    scenario,
    choice,
    surplus,
    decisionCash,
    netCashDelta,
    decisionPeace,
    decisionFamily,
    cashSaved,
    peaceSaved,
    cushionNote
  });
}

function showFeedbackModal(data) {
  const {
    scenario,
    choice,
    surplus,
    decisionCash,
    netCashDelta,
    decisionPeace,
    decisionFamily,
    cashSaved,
    peaceSaved,
    cushionNote
  } = data;

  el.feedbackMonth.textContent = `Month ${scenario.month} (${scenario.monthLabel}) Outcome`;
  el.feedbackTitle.textContent = choice.label;
  el.feedbackText.textContent = choice.feedback;

  // Safety Net Cushion Callout
  if (state.mode === "safety_net" && (cashSaved > 0 || peaceSaved > 0)) {
    el.cushionCallout.hidden = false;
    el.cushionNote.textContent = cushionNote;
    const pills = [];
    if (cashSaved > 0) {
      pills.push(`<span class="cushion-pill">Saved ${formatRM(cashSaved)} Cash</span>`);
    }
    if (peaceSaved > 0) {
      pills.push(`<span class="cushion-pill">Saved +${peaceSaved} Peace</span>`);
    }
    el.cushionBadges.innerHTML = pills.join("");
  } else {
    el.cushionCallout.hidden = true;
  }

  // Exact Stat Deltas
  const cashClass = netCashDelta > 0 ? "delta-pos" : netCashDelta < 0 ? "delta-neg" : "delta-zero";
  const peaceClass = decisionPeace > 0 ? "delta-pos" : decisionPeace < 0 ? "delta-neg" : "delta-zero";
  const familyClass = decisionFamily > 0 ? "delta-pos" : decisionFamily < 0 ? "delta-neg" : "delta-zero";

  const fmtSigned = (n) => (n > 0 ? `+${n}` : `${n}`);

  el.deltaGrid.innerHTML = `
    <div class="delta-chip">
      <span class="delta-label">Net Cash</span>
      <span class="delta-val ${cashClass}">${formatRM(netCashDelta, true)}</span>
    </div>
    <div class="delta-chip">
      <span class="delta-label">Peace</span>
      <span class="delta-val ${peaceClass}">${fmtSigned(decisionPeace)}</span>
    </div>
    <div class="delta-chip">
      <span class="delta-label">Family</span>
      <span class="delta-val ${familyClass}">${fmtSigned(decisionFamily)}</span>
    </div>
  `;

  el.surplusBreakdown.textContent = `Includes ${formatRM(surplus, true)} monthly surplus ${decisionCash >= 0 ? "+" : "−"} ${formatRM(Math.abs(decisionCash))} decision impact`;

  const isLastMonth = state.monthIndex === gameData.scenarios.length - 1;
  if (state.cash < 0) {
    el.nextMonthBtn.textContent = "Check Account Balance";
  } else {
    el.nextMonthBtn.textContent = isLastMonth ? "See My Survival Archetype" : `Continue to Month ${scenario.month + 1}`;
  }

  el.feedbackModal.hidden = false;
}

function advanceAfterFeedback() {
  el.feedbackModal.hidden = true;

  // Check if cash dropped below RM 0
  if (state.cash < 0) {
    if (!state.usedEmergencyDebt) {
      // Offer one-time high-stress emergency borrowing or end run
      el.brokeMonthLabel.textContent = `Month ${state.monthIndex + 1} · Cash Below RM 0!`;
      el.brokeCashAmt.textContent = formatRM(state.cash);
      el.brokeModal.hidden = false;
      return;
    } else {
      // Already used emergency debt -> Game Over early
      state.endedEarly = true;
      state.monthsSurvived = state.monthIndex;
      finishRun();
      return;
    }
  }

  state.monthsSurvived = state.monthIndex + 1;
  state.monthIndex += 1;

  if (state.monthIndex >= gameData.scenarios.length) {
    finishRun();
  } else {
    updateHUD();
    renderCurrentCard();
  }
}

function takeEmergencyCredit() {
  const meta = gameData.meta;
  state.usedEmergencyDebt = true;
  state.cash += meta.emergencyBorrowAmount;
  state.peace = clamp(state.peace + meta.emergencyBorrowPeaceDelta, 0, 100);
  state.family = clamp(state.family + meta.emergencyBorrowFamilyDelta, 0, 100);
  el.brokeModal.hidden = true;

  showToast("Emergency credit active (+RM 4,500). Watch your stress!");

  state.monthsSurvived = state.monthIndex + 1;
  state.monthIndex += 1;

  if (state.monthIndex >= gameData.scenarios.length) {
    finishRun();
  } else {
    updateHUD();
    renderCurrentCard();
  }
}

function acceptBrokeAndEnd() {
  el.brokeModal.hidden = true;
  state.endedEarly = true;
  state.monthsSurvived = state.monthIndex;
  finishRun();
}

// ==================== ARCHETYPES & END SCREEN ====================
function determineArchetype() {
  // 1. Broke early or ended deep in the red
  if (state.endedEarly || state.cash < 0) {
    return {
      title: "The Month-7 Cliffhanger",
      emoji: "📉",
      theme: "theme-rose",
      verdict: `You made it through ${state.monthsSurvived} month${state.monthsSurvived === 1 ? "" : "s"} before back-to-back curveballs drained the buffer. One major shock was all it took to flip the script.`
    };
  }

  // 2. High cash + strong Peace & Family
  if (state.cash >= 5000 && state.peace >= 65 && state.family >= 65) {
    return {
      title: "The Calm Strategist",
      emoji: "🧭",
      theme: "theme-emerald",
      verdict: "All 12 months cleared with strong cash, high Peace of Mind, and solid Family Security. You absorbed shocks without losing sleep."
    };
  }

  // 3. Scraped by with low cash or needed emergency debt
  if (state.usedEmergencyDebt || state.cash < 2000) {
    return {
      title: "The 'Company Card Is Enough' Optimist",
      emoji: "🤞",
      theme: "",
      verdict: "You crossed the December finish line—barely! Employer perks and grit got you far, until sub-limits and unpaid gaps showed how razor-thin the margin really is."
    };
  }

  // 4. Survived solidly through sheer discipline & grit
  return {
    title: "The Spreadsheet Survivor",
    emoji: "📊",
    theme: "theme-emerald",
    verdict: "Discipline, meal-prep, and tough trade-offs carried you through all 12 months. Your wallet survived—even if your Peace of Mind took a few hits along the way."
  };
}

function finishRun() {
  const archetype = determineArchetype();
  state.currentArchetype = archetype;

  el.archetypeCard.className = `archetype-card ${archetype.theme}`.trim();
  el.endModeChip.textContent = state.mode === "safety_net" ? "🛡️ Safety Net Mode" : "Standard Mode";
  el.endEmoji.textContent = archetype.emoji;
  el.endArchetypeTitle.textContent = archetype.title;
  el.endArchetypeVerdict.textContent = archetype.verdict;

  el.endMonths.textContent = `${state.monthsSurvived} / ${gameData.scenarios.length}`;
  el.endCash.textContent = formatRM(state.cash);
  el.endCash.classList.toggle("text-rose", state.cash < 0);
  el.endCash.classList.toggle("text-emerald", state.cash >= 3000);
  el.endPeace.textContent = `${state.peace}/100`;
  el.endFamily.textContent = `${state.family}/100`;

  // Safety Net impact summary
  if (state.mode === "safety_net") {
    el.endSafetySummary.hidden = false;
    el.endCashSaved.textContent = formatRM(state.totalCashSaved);
    el.endPeaceSaved.textContent = `+${state.totalPeaceSaved}`;
    el.replaySafetyBtn.innerHTML = "<span>⚡ Try Standard Mode (No Safety Net)</span>";
  } else {
    el.endSafetySummary.hidden = true;
    el.replaySafetyBtn.innerHTML = "<span>🛡️ Replay With a Safety Net</span>";
  }

  // Soft WhatsApp CTA
  const safeName = CONFIG.agentName;
  const waText = encodeURIComponent(
    `Hi ${safeName}, I just played Boleh Survive and got my archetype. Curious to see how my real runway looks.`
  );
  el.whatsappCtaText.textContent = `Stress-test your real numbers with ${safeName}`;
  el.whatsappCtaLink.href = `https://wa.me/${CONFIG.whatsappNumber}?text=${waText}`;

  switchScreen("end");
}

function copyShareResult() {
  const arch = state.currentArchetype ? state.currentArchetype.title : "Survivor";
  const modeText = state.mode === "safety_net" ? "Safety Net Mode" : "Standard Mode";
  const shareText = [
    `I played "Boleh Survive?" (${modeText}) and got: ${arch}!`,
    `Survived: ${state.monthsSurvived}/12 months | Final Cash: ${formatRM(state.cash)} | Peace: ${state.peace}/100`,
    `Can you survive 12 Malaysian months on RM 4,500/mo? Try it here: ${window.location.href}`
  ].join("\n");

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(shareText)
      .then(() => showToast("Result copied — ready to paste in WhatsApp!"))
      .catch(() => fallbackCopy(shareText));
  } else {
    fallbackCopy(shareText);
  }
}

function fallbackCopy(text) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
    showToast("Result copied — ready to paste in WhatsApp!");
  } catch {
    showToast("Could not copy automatically — screenshot the card above!");
  }
  document.body.removeChild(ta);
}

// ==================== SWIPE GESTURES ====================
let dragStartX = 0;
let dragDeltaX = 0;
let isDragging = false;
const SWIPE_THRESHOLD = 82;

function resetCardTransform() {
  el.decisionCard.classList.remove("is-dragging");
  el.decisionCard.style.transform = "";
  el.stampLeft.style.opacity = "0";
  el.stampRight.style.opacity = "0";
}

function onPointerDown(e) {
  if (state.locked) return;
  isDragging = true;
  dragStartX = e.clientX;
  dragDeltaX = 0;
  el.decisionCard.classList.add("is-dragging");
  if (el.decisionCard.setPointerCapture) {
    try { el.decisionCard.setPointerCapture(e.pointerId); } catch {}
  }
}

function onPointerMove(e) {
  if (!isDragging || state.locked) return;
  dragDeltaX = e.clientX - dragStartX;
  const rotate = clamp(dragDeltaX * 0.06, -12, 12);
  el.decisionCard.style.transform = `translateX(${dragDeltaX}px) rotate(${rotate}deg)`;

  const ratio = clamp(Math.abs(dragDeltaX) / SWIPE_THRESHOLD, 0, 1);
  if (dragDeltaX < -10) {
    el.stampLeft.style.opacity = String(ratio);
    el.stampRight.style.opacity = "0";
  } else if (dragDeltaX > 10) {
    el.stampRight.style.opacity = String(ratio);
    el.stampLeft.style.opacity = "0";
  } else {
    el.stampLeft.style.opacity = "0";
    el.stampRight.style.opacity = "0";
  }
}

function onPointerUp() {
  if (!isDragging) return;
  isDragging = false;
  el.decisionCard.classList.remove("is-dragging");

  if (dragDeltaX <= -SWIPE_THRESHOLD) {
    el.decisionCard.style.transform = "translateX(-120%) rotate(-14deg)";
    setTimeout(() => handleChoice(0), 140);
  } else if (dragDeltaX >= SWIPE_THRESHOLD) {
    el.decisionCard.style.transform = "translateX(120%) rotate(14deg)";
    setTimeout(() => handleChoice(1), 140);
  } else {
    resetCardTransform();
  }
}

// ==================== EVENT BINDINGS & INIT ====================
function bindEvents() {
  el.modeStandardBtn.addEventListener("click", () => selectStartMode("standard"));
  el.modeSafetyBtn.addEventListener("click", () => selectStartMode("safety_net"));
  el.startGameBtn.addEventListener("click", () => startRun(selectedMode));
  el.restartTopBtn.addEventListener("click", () => switchScreen("start"));

  el.choiceBtn0.addEventListener("click", () => handleChoice(0));
  el.choiceBtn1.addEventListener("click", () => handleChoice(1));

  el.nextMonthBtn.addEventListener("click", advanceAfterFeedback);
  el.borrowBtn.addEventListener("click", takeEmergencyCredit);
  el.acceptBrokeBtn.addEventListener("click", acceptBrokeAndEnd);

  el.replaySafetyBtn.addEventListener("click", () => {
    const nextMode = state.mode === "safety_net" ? "standard" : "safety_net";
    selectStartMode(nextMode);
    startRun(nextMode);
  });
  el.replaySameModeBtn.addEventListener("click", () => startRun(state.mode));
  el.shareResultBtn.addEventListener("click", copyShareResult);

  // Pointer swipe on card
  el.decisionCard.addEventListener("pointerdown", onPointerDown);
  el.decisionCard.addEventListener("pointermove", onPointerMove);
  el.decisionCard.addEventListener("pointerup", onPointerUp);
  el.decisionCard.addEventListener("pointercancel", onPointerUp);
}

async function init() {
  bindEvents();
  await loadScenarios();
  switchScreen("start");
}

document.addEventListener("DOMContentLoaded", init);
