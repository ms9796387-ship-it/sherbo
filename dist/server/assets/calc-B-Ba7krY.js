const FIRE_DEFAULT = {
  system: "addressable",
  buildingType: "office",
  floors: 4,
  floorAreaM2: 800,
  smokeSpacingM: 9.1,
  cableLengthM: 150,
  nacDevices: 24,
  nacCurrentPerDeviceA: 0.09,
  standbyHours: 24,
  alarmMinutes: 5,
  panelStandbyA: 0.15,
  panelAlarmA: 0.5
};
function fireCalc(i) {
  const coveragePerDetector = Math.PI * Math.pow(i.smokeSpacingM * 0.7, 2);
  const detectorsPerFloor = Math.ceil(i.floorAreaM2 / coveragePerDetector);
  const totalDetectors = detectorsPerFloor * i.floors;
  const heatDetectors = Math.ceil(i.floorAreaM2 / 50 * i.floors * 0.2);
  const manualStations = i.floors * 2;
  const devicesPerLoop = i.system === "addressable" ? 125 : 20;
  const loops = Math.ceil((totalDetectors + heatDetectors + manualStations) / devicesPerLoop);
  const nacAlarmA = i.nacDevices * i.nacCurrentPerDeviceA;
  const totalAlarmA = nacAlarmA + i.panelAlarmA;
  const standbyAh = i.standbyHours * i.panelStandbyA;
  const alarmAh = i.alarmMinutes / 60 * totalAlarmA;
  const batteryAh = (standbyAh + alarmAh) * 1.25;
  const A_mm2 = i.system === "addressable" ? 1.5 : 2.5;
  const vdrop = 2 * i.cableLengthM * totalAlarmA * 0.0175 / A_mm2;
  const vdropPct = vdrop / 24 * 100;
  let recCable = `${A_mm2} mm² FR-LSZH 2-core`;
  if (vdropPct > 10) recCable = `${A_mm2 * 2} mm² FR-LSZH 2-core (VD high)`;
  return {
    coveragePerDetector,
    detectorsPerFloor,
    totalDetectors,
    heatDetectors,
    manualStations,
    loops,
    devicesPerLoop,
    nacAlarmA,
    totalAlarmA,
    batteryAh: Math.ceil(batteryAh * 10) / 10,
    standardBatterySize: nextStdBattery(batteryAh),
    vdrop,
    vdropPct,
    recCable,
    panelType: i.system === "addressable" ? `Intelligent Addressable FACP · ${loops} SLC loop${loops > 1 ? "s" : ""}` : `Conventional FACP · ${loops} zone${loops > 1 ? "s" : ""}`,
    detectorType: i.buildingType === "industrial" ? "Multi-criteria heat + flame" : i.buildingType === "hospital" ? "Photoelectric (high sensitivity)" : "Photoelectric smoke",
    standards: ["NFPA 72", "SBC 801", "EN 54-2/4"]
  };
}
const STD_BATT = [4, 7, 12, 18, 24, 38, 55, 80, 100, 150, 200];
function nextStdBattery(ah) {
  return STD_BATT.find((s) => s >= ah) ?? Math.ceil(ah / 50) * 50;
}
const CCTV_DEFAULT = {
  areaWidthM: 60,
  areaLengthM: 40,
  outdoor: false,
  resolution: "4MP",
  fps: 15,
  retentionDays: 30,
  cameraSpacingM: 18,
  poeWattsPerCam: 12
};
const CCTV_BITRATE = { "2MP": 4, "4MP": 6, "5MP": 8, "8MP": 12 };
function cctvCalc(i) {
  const perimeter = 2 * (i.areaWidthM + i.areaLengthM);
  const perimeterCams = Math.ceil(perimeter / i.cameraSpacingM);
  const interiorArea = i.areaWidthM * i.areaLengthM;
  const interiorCams = Math.ceil(interiorArea / 400);
  const totalCameras = i.outdoor ? perimeterCams : perimeterCams + interiorCams;
  const bitrate = i.bitrateMbps ?? CCTV_BITRATE[i.resolution] * (i.fps / 25);
  const storageGB = bitrate / 8 * 3600 * 24 * i.retentionDays * totalCameras / 1024;
  const storageTB = storageGB / 1024;
  const totalBandwidthMbps = bitrate * totalCameras;
  const poeTotalW = totalCameras * i.poeWattsPerCam;
  const poeBudget = Math.ceil(poeTotalW * 1.25 / 50) * 50;
  const nvrChannels = nextStdSize(totalCameras, [4, 8, 16, 32, 64, 128]);
  const switchPorts = nextStdSize(totalCameras + 4, [8, 16, 24, 48]);
  const lens = i.outdoor ? "Varifocal 2.8–12 mm (perimeter)" : "Fixed 2.8 mm wide-angle (interior)";
  const camType = i.outdoor ? "IP67 Bullet · IR 50 m" : "Vandal-proof Dome · IR 30 m";
  return {
    totalCameras,
    perimeterCams,
    interiorCams,
    bitrate: Math.round(bitrate * 10) / 10,
    totalBandwidthMbps: Math.round(totalBandwidthMbps),
    storageGB: Math.round(storageGB),
    storageTB: Math.round(storageTB * 10) / 10,
    poeTotalW,
    poeBudget,
    nvrChannels,
    switchPorts,
    lens,
    camType,
    recNVR: `${nvrChannels}-CH NVR · H.265+ · ${Math.ceil(storageTB)} TB usable (RAID 5)`,
    recSwitch: `${switchPorts}-port PoE+ switch · ${poeBudget} W budget`
  };
}
function nextStdSize(n, sizes) {
  return sizes.find((s) => s >= n) ?? sizes[sizes.length - 1];
}
const DATA_DEFAULT = {
  users: 80,
  pointsPerUser: 2,
  cableType: "Cat6A",
  longestRunM: 75,
  poeDevices: 30,
  poePerDeviceW: 15,
  redundancy: true
};
function dataCalc(i) {
  const totalPoints = i.users * i.pointsPerUser;
  const distanceLimit = i.cableType === "Fiber-OM4" ? 550 : 100;
  const distanceOk = i.longestRunM <= distanceLimit;
  const portsNeeded = Math.ceil(totalPoints * 1.1);
  const switchSize = portsNeeded > 24 ? 48 : 24;
  const switchCount = Math.ceil(portsNeeded / switchSize) * (i.redundancy ? 1 : 1);
  const patchPanels = Math.ceil(totalPoints / 24);
  const rackU = switchCount + patchPanels + Math.ceil(switchCount / 2) * 1 + 6;
  const rackSize = nextStdSize(rackU, [12, 18, 24, 32, 42, 47]);
  const poeTotal = i.poeDevices * i.poePerDeviceW;
  return {
    totalPoints,
    distanceLimit,
    distanceOk,
    portsNeeded,
    switchCount,
    switchSize,
    patchPanels,
    rackU,
    rackSize,
    poeTotal,
    recSwitch: `${switchCount}× ${switchSize}-port managed switch (PoE+ where required)`,
    recPanel: `${patchPanels}× 24-port Cat keystone patch panel`,
    recCable: i.cableType === "Cat6A" ? "U/FTP Cat6A 23AWG LSZH" : i.cableType === "Cat6" ? "U/UTP Cat6 23AWG LSZH" : "OM4 50/125 µm multimode fiber, 12-core LSZH",
    recRack: `${rackSize}U floor-standing rack · 800×1000 mm`,
    standards: ["TIA-568.2-D", "ISO/IEC 11801", "BICSI 002"]
  };
}
const ACCESS_DEFAULT = { doors: 8, lockType: "magnetic", readerType: "RFID", standbyHours: 4 };
const LOCK_A = {
  "magnetic": { current: 0.5, voltage: 12, label: "EM Lock 600 lbs · fail-safe" },
  "electric-strike": { current: 0.25, voltage: 12, label: "Electric Strike · fail-secure" },
  "electric-bolt": { current: 0.7, voltage: 12, label: "Electric Bolt · fail-safe" }
};
const READER_A = { RFID: 0.1, Fingerprint: 0.3, Face: 0.5, Keypad: 0.05 };
function accessCalc(i) {
  const lock = LOCK_A[i.lockType];
  const readerA = READER_A[i.readerType];
  const totalLockA = i.doors * lock.current;
  const totalReaderA = i.doors * readerA;
  const controllerA = Math.ceil(i.doors / 4) * 0.5;
  const totalA = totalLockA + totalReaderA + controllerA;
  const psuA = Math.ceil(totalA * 1.25);
  const batteryAh = totalA * i.standbyHours * 1.25;
  const controllerPorts = nextStdSize(i.doors, [2, 4, 8, 16, 32]);
  return {
    lockSpec: lock.label,
    totalLockA,
    totalReaderA,
    controllerA,
    totalA,
    psuA,
    batteryAh: Math.ceil(batteryAh * 10) / 10,
    standardBatterySize: nextStdBattery(batteryAh),
    recController: `${controllerPorts}-door IP controller · TCP/IP · 100k cards`,
    recPSU: `${lock.voltage} VDC · ${psuA} A regulated PSU with battery charger`,
    recCable: "Composite: 4×0.5 mm² (reader) + 2×1.5 mm² (lock) FR-LSZH",
    notes: [
      "Use fail-safe locks on emergency egress doors (fire code).",
      "REX (request-to-exit) and door contact required per door.",
      `Surge protection on all reader runs > 30 m.`
    ]
  };
}
const PA_DEFAULT = {
  areaType: "office",
  speakers: 24,
  speakerWattage: 6,
  lineVoltage: 100,
  cableLengthM: 120,
  zones: 4
};
function paCalc(i) {
  const totalLoadW = i.speakers * i.speakerWattage;
  const ampPower = Math.ceil(totalLoadW * 1.25);
  const ampStd = nextStdSize(ampPower, [60, 120, 240, 360, 480, 650, 1e3, 1500, 2e3]);
  const lineCurrent = totalLoadW / i.lineVoltage;
  const A_mm2 = totalLoadW > 200 ? 2.5 : 1.5;
  const rPerM = A_mm2 === 2.5 ? 75e-4 : 0.0125;
  const vdrop = 2 * i.cableLengthM * lineCurrent * rPerM;
  const vdropPct = vdrop / i.lineVoltage * 100;
  const speakersPerZone = Math.ceil(i.speakers / i.zones);
  return {
    totalLoadW,
    ampPower,
    ampStd,
    lineCurrent: Math.round(lineCurrent * 100) / 100,
    vdrop: Math.round(vdrop * 100) / 100,
    vdropPct: Math.round(vdropPct * 100) / 100,
    speakersPerZone,
    recAmp: `${ampStd} W mixer-amplifier · ${i.lineVoltage} V line · ${i.zones} zones`,
    recCable: `${A_mm2} mm² 2-core FR-LSZH (red/black)`,
    recSpeaker: i.areaType === "outdoor" ? "Horn speakers IP66" : i.areaType === "industrial" ? "Wall-mount cabinet 10 W" : "Ceiling speakers 6 W with fire dome",
    notes: [
      `Use ${i.lineVoltage}V constant-voltage line for runs > 30 m.`,
      vdropPct > 10 ? "Voltage drop exceeds 10% — upsize cable." : "Voltage drop within EN 60849 limits.",
      "Provide EVAC compliance per EN 54-16 if life-safety required."
    ]
  };
}
const SMATV_DEFAULT = {
  outlets: 24,
  trunkLengthM: 60,
  branchLengthM: 15,
  cableType: "RG6",
  splitterWay: 8,
  inputLevelDbuV: 100
};
const COAX_LOSS_PER_100M = { RG6: 22, RG11: 14 };
const SPLITTER_LOSS = { 2: 3.5, 4: 7.5, 8: 11, 16: 15 };
function smatvCalc(i) {
  const trunkLoss = i.trunkLengthM / 100 * COAX_LOSS_PER_100M[i.cableType];
  const branchLoss = i.branchLengthM / 100 * COAX_LOSS_PER_100M[i.cableType];
  const splitLoss = SPLITTER_LOSS[i.splitterWay];
  const outletLevel = i.inputLevelDbuV - trunkLoss - splitLoss - branchLoss;
  const ok = outletLevel >= 60 && outletLevel <= 80;
  const ampGainNeeded = outletLevel < 60 ? Math.ceil(70 - outletLevel) : 0;
  const splittersCount = Math.ceil(i.outlets / i.splitterWay);
  return {
    trunkLoss: round(trunkLoss),
    branchLoss: round(branchLoss),
    splitLoss,
    outletLevel: round(outletLevel),
    ok,
    ampGainNeeded,
    splittersCount,
    recAmp: ampGainNeeded > 0 ? `Line amplifier · gain ${ampGainNeeded} dB · 47–862 MHz / SAT IF` : "No amplifier required",
    recSplitter: `${splittersCount}× ${i.splitterWay}-way F-type splitter · 5–2400 MHz`,
    recCable: i.cableType === "RG11" ? "RG11 trunk · RG6 branches" : "RG6 quad-shield 75Ω",
    notes: [
      "Target outlet level: 60–80 dBµV per IEC 60728-1.",
      ok ? "Signal within standard window." : "Adjust amplifier or splitter ratio.",
      "Use F-type compression connectors with weatherproofing on outdoor runs."
    ]
  };
}
function round(n) {
  return Math.round(n * 10) / 10;
}
export {
  ACCESS_DEFAULT as A,
  CCTV_DEFAULT as C,
  DATA_DEFAULT as D,
  FIRE_DEFAULT as F,
  PA_DEFAULT as P,
  SMATV_DEFAULT as S,
  accessCalc as a,
  cctvCalc as c,
  dataCalc as d,
  fireCalc as f,
  paCalc as p,
  smatvCalc as s
};
