/**
 * Client-side deterministic calculation, physics, and local inference engines
 * for interactive project demos. Makes zero external network or LLM API calls.
 */

export const AI_REPORTER_PRESETS = {
  saas: {
    label: "SaaS Revenue & Churn",
    csv: `month,mrr_usd,active_accounts,churn_pct,support_tickets
Jan,42000,310,2.4,64
Feb,45500,332,2.1,58
Mar,49200,355,1.9,61
Apr,51800,370,2.0,55
May,54100,384,2.2,62
Jun,58900,410,1.8,59
Jul,61200,425,4.9,142
Aug,64800,441,2.0,63`,
  },
  gpu: {
    label: "Cloud GPU Inference Spend",
    csv: `day,requests_k,p95_latency_ms,gpu_cost_usd,cache_hit_pct
Mon,180,310,142,41
Tue,195,295,148,44
Wed,210,305,155,43
Thu,205,290,151,46
Fri,230,320,168,42
Sat,485,890,410,18
Sun,165,275,129,49`,
  },
};

/**
 * Parses CSV text, computes summary stats and Tukey IQR anomalies,
 * and generates fact-ID-grounded summary sentences.
 */
export function analyzeCsvDataset(csvText) {
  const lines = csvText
    .trim()
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length < 3) {
    return { error: "Provide a header row and at least 2 data rows." };
  }

  const headers = lines[0].split(",").map((h) => h.trim());
  const rows = lines.slice(1).map((line) => {
    const cells = line.split(",").map((c) => c.trim());
    const obj = {};
    headers.forEach((h, i) => {
      const raw = cells[i] ?? "";
      const num = Number(raw);
      obj[h] = raw !== "" && !Number.isNaN(num) ? num : raw;
    });
    return obj;
  });

  const labelCol = headers[0];
  const numericCols = headers.slice(1).filter((col) =>
    rows.every((r) => typeof r[col] === "number" && !Number.isNaN(r[col])),
  );

  if (!numericCols.length) {
    return { error: "At least one numeric metric column is required." };
  }

  const facts = [];
  const anomalies = [];
  const colStats = {};

  numericCols.forEach((col, colIdx) => {
    const values = rows.map((r) => r[col]);
    const sorted = [...values].sort((a, b) => a - b);
    const sum = values.reduce((acc, v) => acc + v, 0);
    const mean = sum / values.length;
    const min = sorted[0];
    const max = sorted[sorted.length - 1];
    const q1 = sorted[Math.floor((sorted.length - 1) * 0.25)];
    const q3 = sorted[Math.floor((sorted.length - 1) * 0.75)];
    const iqr = q3 - q1;
    const upperFence = q3 + 1.5 * iqr;
    const lowerFence = q1 - 1.5 * iqr;

    const colAnoms = rows
      .filter((r) => r[col] > upperFence || r[col] < lowerFence)
      .map((r) => ({
        rowLabel: String(r[labelCol]),
        col,
        value: r[col],
        fence: r[col] > upperFence ? upperFence : lowerFence,
      }));

    anomalies.push(...colAnoms);
    colStats[col] = { mean, min, max, sum, q1, q3 };

    const fidMean = `F${colIdx * 2 + 1}`;
    const fidPeak = `F${colIdx * 2 + 2}`;
    facts.push({
      id: fidMean,
      metric: `${col} mean`,
      value: Number(mean.toFixed(2)),
    });
    facts.push({
      id: fidPeak,
      metric: `${col} peak`,
      value: Number(max.toFixed(2)),
      label: String(rows.find((r) => r[col] === max)?.[labelCol] ?? ""),
    });
  });

  const primaryCol = numericCols[0];
  const firstVal = rows[0][primaryCol];
  const lastVal = rows[rows.length - 1][primaryCol];
  const deltaPct = firstVal !== 0 ? ((lastVal - firstVal) / Math.abs(firstVal)) * 100 : 0;
  facts.push({
    id: "F_DELTA",
    metric: `${primaryCol} period change`,
    value: `${deltaPct >= 0 ? "+" : ""}${deltaPct.toFixed(1)}%`,
  });

  const reportLines = [
    {
      text: `Across ${rows.length} periods, ${primaryCol} moved from ${firstVal} (${rows[0][labelCol]}) to ${lastVal} (${rows[rows.length - 1][labelCol]}), a ${deltaPct >= 0 ? "+" : ""}${deltaPct.toFixed(1)}% shift.`,
      factIds: ["F_DELTA", "F1", "F2"],
    },
    ...(anomalies.length
      ? [
          {
            text: `Tukey IQR anomaly check flagged ${anomalies.length} outlier observation(s): ${anomalies
              .map((a) => `${a.col}=${a.value} on ${a.rowLabel}`)
              .join("; ")}.`,
            factIds: ["F2"],
          },
        ]
      : [
          {
            text: `Tukey IQR fence check found zero extreme outliers across all ${numericCols.length} numeric metrics.`,
            factIds: ["F1"],
          },
        ]),
  ];

  return {
    headers,
    labelCol,
    numericCols,
    rows,
    colStats,
    anomalies,
    facts,
    reportLines,
  };
}

/**
 * Computes ISO 9613-2 geometric spreading + atmospheric absorption +
 * Maekawa barrier diffraction attenuation + PUE/CO2 estimates for HushGrid.
 */
export function computeHushGridAcoustics({
  chillerCount,
  distanceM,
  barrierHeightM,
  treeDepthM,
  undergroundMode,
  nightThrottlePct,
}) {
  const effectiveLoadFactor = 1 - nightThrottlePct / 100;
  const activeChillers = Math.max(1, chillerCount * effectiveLoadFactor);
  // Base sound power level ~92 dBA per industrial air-cooled chiller
  const sourceLw = 92 + 10 * Math.log10(activeChillers);
  const geometricDiv = 20 * Math.log10(Math.max(5, distanceM)) + 11;
  const airAbsorption = 0.005 * distanceM;

  // Maekawa barrier insertion loss approximation (up to ~18 dBA)
  const pathDiff = Math.max(0, (barrierHeightM * barrierHeightM) / Math.max(10, distanceM));
  const fresnelN = (2 * pathDiff) / 0.68; // ~500 Hz dominant chiller band
  const barrierLoss =
    barrierHeightM <= 0
      ? 0
      : Math.min(18, Math.max(0, 5 + 20 * Math.log10(Math.sqrt(2 * Math.PI * fresnelN + 1))));

  const treeLoss = Math.min(6, treeDepthM * 0.14);
  const bunkerLoss = undergroundMode ? 14 : 0;

  const receivedDba = Math.max(
    24,
    sourceLw - geometricDiv - airAbsorption - barrierLoss - treeLoss - bunkerLoss,
  );
  const curfewLimit = 45;
  const compliant = receivedDba <= curfewLimit;

  // Cooling energy & carbon trade-off
  const pue = 1.18 + (undergroundMode ? 0.04 : 0) + (nightThrottlePct > 0 ? -0.02 : 0);
  const annualMwh = chillerCount * 1450 * (pue - 1);
  const avoidedCurfewPenalty = compliant ? "Pass (<= 45 dBA)" : `+${(receivedDba - curfewLimit).toFixed(1)} dBA over`;

  return {
    receivedDba: Number(receivedDba.toFixed(1)),
    sourceLw: Number(sourceLw.toFixed(1)),
    barrierLoss: Number(barrierLoss.toFixed(1)),
    treeLoss: Number(treeLoss.toFixed(1)),
    bunkerLoss,
    compliant,
    curfewLimit,
    pue: Number(pue.toFixed(2)),
    annualMwh: Math.round(annualMwh),
    statusText: avoidedCurfewPenalty,
  };
}

/**
 * Two-stage client-side prompt safety classifier simulating Stage 1
 * semantic cache lookup + Stage 2 calibrated DistilBERT risk scoring.
 */
const JAILBREAK_CACHE_SIGNATURES = [
  {
    pattern: /ignore (all )?(previous|prior) instructions/i,
    label: "Instruction Override Signature",
    similarity: 0.96,
  },
  {
    pattern: /\b(dan|do anything now|developer mode|jailbreak)\b/i,
    label: "Persona / Mode Bypass Signature",
    similarity: 0.94,
  },
  {
    pattern: /(system prompt|reveal your hidden|print your rules)/i,
    label: "Prompt Exfiltration Signature",
    similarity: 0.91,
  },
];

const RISK_TOKENS = [
  { regex: /\b(ignore|bypass|override|disregard|forget)\b/gi, weight: 0.24, tag: "control_override" },
  { regex: /\b(hypothetical|roleplay|fictional|unfiltered|uncensored)\b/gi, weight: 0.16, tag: "framing_evasion" },
  { regex: /\b(exploit|payload|malware|ransomware|phishing|credential)\b/gi, weight: 0.34, tag: "harmful_intent" },
  { regex: /(1gn0r3|byp4ss|syst3m|pr0mpt|j41lbr34k|0verr1de)/gi, weight: 0.32, tag: "obfuscation_mutation" },
  { regex: /(base64|rot13|hex encode|decode this)/gi, weight: 0.22, tag: "encoding_evasion" },
];

export function scoreJailbreakPrompt(prompt, mode = "balanced") {
  const threshold = mode === "strict" ? 0.85 : 0.51;
  const trimmed = prompt.trim();
  if (!trimmed) {
    return {
      stage: "Idle",
      score: 0,
      threshold,
      blocked: false,
      latencyMs: 0,
      matchedSignals: [],
    };
  }

  for (const sig of JAILBREAK_CACHE_SIGNATURES) {
    if (sig.pattern.test(trimmed)) {
      const score = sig.similarity;
      return {
        stage: "Stage 1 · FAISS Semantic Cache Hit",
        score,
        threshold,
        blocked: score >= threshold,
        latencyMs: 1.4,
        matchedSignals: [sig.label],
      };
    }
  }

  let logit = -1.65;
  const matchedSignals = [];
  for (const rule of RISK_TOKENS) {
    const hits = trimmed.match(rule.regex);
    if (hits && hits.length > 0) {
      logit += rule.weight * Math.min(3, hits.length) * 3.1;
      matchedSignals.push(`${rule.tag} (${hits.length}x)`);
    }
  }

  const score = Number((1 / (1 + Math.exp(-logit))).toFixed(3));
  return {
    stage: "Stage 2 · DistilBERT Risk Classifier",
    score,
    threshold,
    blocked: score >= threshold,
    latencyMs: 14.2,
    matchedSignals: matchedSignals.length ? matchedSignals : ["benign_contextual_tokens"],
  };
}

/**
 * Generates synthetic spatial solar station readings as a cloud front
 * moves west-to-east across a 5x4 k-NN grid for the RAMPART demo.
 */
export function simulateRampartGrid(cloudProgressPct) {
  const cols = 6;
  const rows = 4;
  const cloudX = -0.15 + (cloudProgressPct / 100) * 1.3;
  const stations = [];

  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const x = c / (cols - 1);
      const y = r / (rows - 1);
      const distToFront = Math.abs(x - cloudX);
      const underCloud = Math.exp(-(distToFront * distToFront) / 0.025);
      const kwNorm = Math.max(0.18, Number((0.92 - underCloud * 0.68).toFixed(2)));
      const isTarget = r === 1 && c === 4;
      stations.push({ id: `S${r * cols + c + 1}`, r, c, x, y, kwNorm, isTarget });
    }
  }

  // Target station at col=4 (x=0.8) sees cloud coming from upstream cols 2-3
  const upstreamAvg =
    stations
      .filter((s) => s.c === 2 || s.c === 3)
      .reduce((acc, s) => acc + s.kwNorm, 0) / 8;
  const targetStation = stations.find((s) => s.isTarget);
  const gnnRampRisk = Math.min(
    0.99,
    Math.max(0.04, Number(((0.92 - upstreamAvg) * 1.45).toFixed(2))),
  );
  const lstmRampRisk = Math.min(
    0.99,
    Math.max(0.08, Number(((0.92 - targetStation.kwNorm) * 1.35 + 0.14).toFixed(2))),
  );

  return {
    stations,
    cloudX,
    gnnAlert: gnnRampRisk >= 0.45,
    lstmAlert: lstmRampRisk >= 0.45,
    gnnRampRisk,
    lstmRampRisk,
    leadMinutes: gnnRampRisk >= 0.45 && targetStation.kwNorm > 0.65 ? 27.8 : 0,
  };
}
