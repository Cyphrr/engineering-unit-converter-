const units = {
  length: {
    m: ["metre (m)", 1], mm: ["millimetre (mm)", 0.001], cm: ["centimetre (cm)", 0.01],
    km: ["kilometre (km)", 1000], in: ["inch (in)", 0.0254], ft: ["foot (ft)", 0.3048],
    yd: ["yard (yd)", 0.9144], mi: ["mile (mi)", 1609.344]
  },
  area: {
    "m²": ["square metre (m²)", 1], "cm²": ["square centimetre (cm²)", 0.0001],
    "mm²": ["square millimetre (mm²)", 0.000001], "km²": ["square kilometre (km²)", 1e6],
    ha: ["hectare (ha)", 10000], acre: ["acre", 4046.8564224], "ft²": ["square foot (ft²)", 0.09290304]
  },
  volume: {
    "m³": ["cubic metre (m³)", 1], L: ["litre (L)", 0.001], mL: ["millilitre (mL)", 0.000001],
    "cm³": ["cubic centimetre (cm³)", 0.000001], "ft³": ["cubic foot (ft³)", 0.028316846592],
    galUS: ["US gallon", 0.003785411784]
  },
  mass: {
    kg: ["kilogram (kg)", 1], g: ["gram (g)", 0.001], mg: ["milligram (mg)", 0.000001],
    tonne: ["metric tonne (t)", 1000], lb: ["pound (lb)", 0.45359237], oz: ["ounce (oz)", 0.028349523125]
  },
  force: {
    N: ["newton (N)", 1], kN: ["kilonewton (kN)", 1000], MN: ["meganewton (MN)", 1e6],
    lbf: ["pound-force (lbf)", 4.4482216152605], kgf: ["kilogram-force (kgf)", 9.80665]
  },
  pressure: {
    Pa: ["pascal (Pa)", 1], kPa: ["kilopascal (kPa)", 1000], MPa: ["megapascal (MPa)", 1e6],
    GPa: ["gigapascal (GPa)", 1e9], bar: ["bar", 100000], atm: ["standard atmosphere (atm)", 101325],
    psi: ["pound per square inch (psi)", 6894.757293168], mmHg: ["millimetre of mercury (mmHg)", 133.322387415]
  },
  energy: {
    J: ["joule (J)", 1], kJ: ["kilojoule (kJ)", 1000], MJ: ["megajoule (MJ)", 1e6],
    Wh: ["watt-hour (Wh)", 3600], kWh: ["kilowatt-hour (kWh)", 3600000],
    cal: ["calorie (cal)", 4.184], kcal: ["kilocalorie (kcal)", 4184]
  },
  power: {
    W: ["watt (W)", 1], kW: ["kilowatt (kW)", 1000], MW: ["megawatt (MW)", 1e6],
    hp: ["mechanical horsepower (hp)", 745.699871582], BTUh: ["BTU per hour (BTU/h)", 0.29307107]
  },
  torque: {
    "N·m": ["newton metre (N·m)", 1], "kN·m": ["kilonewton metre (kN·m)", 1000],
    "N·cm": ["newton centimetre (N·cm)", 0.01], "lbf·ft": ["pound-force foot (lbf·ft)", 1.3558179483314],
    "lbf·in": ["pound-force inch (lbf·in)", 0.1129848290276]
  },
  speed: {
    "m/s": ["metre per second (m/s)", 1], "km/h": ["kilometre per hour (km/h)", 1/3.6],
    mph: ["mile per hour (mph)", 0.44704], knot: ["knot (kn)", 0.514444444444]
  },
  temperature: {
    C: ["degree Celsius (°C)"], F: ["degree Fahrenheit (°F)"], K: ["kelvin (K)"]
  }
};

const category = document.getElementById("category");
const inputValue = document.getElementById("inputValue");
const outputValue = document.getElementById("outputValue");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");
const summary = document.getElementById("summary");
const errorMessage = document.getElementById("errorMessage");

function populateUnits(preferredFrom, preferredTo) {
  const options = units[category.value];
  const keys = Object.keys(options);
  fromUnit.innerHTML = "";
  toUnit.innerHTML = "";
  keys.forEach(key => {
    const label = options[key][0];
    fromUnit.add(new Option(label, key));
    toUnit.add(new Option(label, key));
  });
  fromUnit.value = preferredFrom && options[preferredFrom] ? preferredFrom : keys[0];
  toUnit.value = preferredTo && options[preferredTo] ? preferredTo : keys[1] || keys[0];
  convert();
}

function convertTemperature(value, from, to) {
  let celsius;
  if (from === "C") celsius = value;
  if (from === "F") celsius = (value - 32) * 5 / 9;
  if (from === "K") celsius = value - 273.15;
  if (to === "C") return celsius;
  if (to === "F") return celsius * 9 / 5 + 32;
  return celsius + 273.15;
}

function formatNumber(number) {
  if (!Number.isFinite(number)) return "—";
  if (Object.is(number, -0)) number = 0;
  return Number(number.toPrecision(10)).toLocaleString(undefined, { maximumFractionDigits: 10 });
}

function convert() {
  const value = Number(inputValue.value);
  const from = fromUnit.value;
  const to = toUnit.value;
  errorMessage.textContent = "";

  if (inputValue.value.trim() === "" || !Number.isFinite(value)) {
    outputValue.textContent = "—";
    summary.textContent = "Enter a valid number to convert.";
    return;
  }

  let result;
  if (category.value === "temperature") {
    result = convertTemperature(value, from, to);
    if (from === "K" && value < 0) {
      errorMessage.textContent = "Kelvin cannot be below absolute zero.";
      outputValue.textContent = "—";
      summary.textContent = "Conversion not available.";
      return;
    }
  } else {
    const baseValue = value * units[category.value][from][1];
    result = baseValue / units[category.value][to][1];
  }

  outputValue.textContent = formatNumber(result);
  summary.textContent = `${formatNumber(value)} ${from} = ${formatNumber(result)} ${to}`;
}

category.addEventListener("change", () => populateUnits());
[inputValue, fromUnit, toUnit].forEach(element => element.addEventListener("input", convert));
document.getElementById("swapButton").addEventListener("click", () => {
  const oldFrom = fromUnit.value;
  fromUnit.value = toUnit.value;
  toUnit.value = oldFrom;
  convert();
});

document.querySelectorAll(".quick-list button").forEach(button => {
  button.addEventListener("click", () => {
    category.value = button.dataset.category;
    populateUnits(button.dataset.from, button.dataset.to);
    inputValue.value = button.dataset.value;
    convert();
    document.querySelector(".converter").scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

populateUnits("m", "ft");
