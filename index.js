const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const amountInput = document.querySelector(".amount input");
const resultBox = document.getElementById("convertedValue");
const swapIcon = document.querySelector(".icon i");

const Countrylist = {
  USD: "US",
  EUR: "FR",
  GBP: "GB",
  CHF: "CH",
  AUD: "AU",
  CAD: "CA",
  CNY: "CN",
  JPY: "JP",
  HKD: "HK",
  INR: "IN",
  AED: "AE",
  SGD: "SG",
  ZAR: "ZA",
  NZD: "NZ",
  KRW: "KR"
};

const updateFlag = (element) => {
  let currCode = element.value;
  let countryCode = Countrylist[currCode];
  if (!countryCode) return;
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newSrc;
};

for (let select of dropdowns) {
  for (let currCode in Countrylist) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;

    if (select.name === "from" && currCode === "USD") {
      newOption.selected = "selected";
    } else if (select.name === "to" && currCode === "INR") {
      newOption.selected = "selected";
    }

    select.append(newOption);
  }

  select.addEventListener("change", (evt) => updateFlag(evt.target));
}

const updateExchangeRate = async () => {
  let amtVal = parseFloat(amountInput.value);

  if (isNaN(amtVal) || amtVal <= 0) {
    resultBox.value = "Enter valid amount";
    return;
  }

  let from = fromCurr.value.toLowerCase();
  let to = toCurr.value.toLowerCase();

  if (from === to) {
    resultBox.value = `${amtVal.toFixed(2)} ${to.toUpperCase()}`;
    return;
  }

  try {
    const BASE_URL = "https://latest.currency-api.pages.dev/v1/currencies";
    const url = `${BASE_URL}/${from}.json`;

    let response = await fetch(url);
    let data = await response.json();

    if (!data || !data[from] || !data[from][to]) {
      resultBox.value = "Rate not available";
      return;
    }

    let rate = data[from][to];
    let finalAmount = amtVal * rate;
    resultBox.value = `${finalAmount.toFixed(2)} ${to.toUpperCase()}`;
  } catch (error) {
    resultBox.value = "Error fetching rate";
    console.error("Exchange rate error:", error);
  }
};

swapIcon.addEventListener("click", () => {
  [fromCurr.value, toCurr.value] = [toCurr.value, fromCurr.value];
  updateFlag(fromCurr);
  updateFlag(toCurr);
  updateExchangeRate();
});

btn.addEventListener("click", (evt) => {
  evt.preventDefault();
  updateExchangeRate();
});

window.addEventListener("load", () => {
  updateFlag(fromCurr);
  updateFlag(toCurr);
  updateExchangeRate();
}); 
