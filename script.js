const OFFICIAL_LINE_URL = "https://lin.ee/flapA01";

const form = document.querySelector("#bookingForm");
const summaryPanel = document.querySelector("#summaryPanel");
const summaryText = document.querySelector("#summaryText");
const copyButton = document.querySelector("#copyButton");
const lineButton = document.querySelector("#lineButton");
const statusMessage = document.querySelector("#statusMessage");
const dateInput = document.querySelector("#date");
const painInput = document.querySelector("#pain");
const tickleInput = document.querySelector("#tickle");
const painValue = document.querySelector("#painValue");
const tickleValue = document.querySelector("#tickleValue");

const today = new Date();
const yyyy = today.getFullYear();
const mm = String(today.getMonth() + 1).padStart(2, "0");
const dd = String(today.getDate()).padStart(2, "0");
dateInput.min = `${yyyy}-${mm}-${dd}`;

function syncRangeValue(input, output) {
  output.textContent = input.value;
}

painInput.addEventListener("input", () => syncRangeValue(painInput, painValue));
tickleInput.addEventListener("input", () => syncRangeValue(tickleInput, tickleValue));

function getValue(formData, key, fallback = "未填寫") {
  const value = String(formData.get(key) || "").trim();
  return value || fallback;
}

function formatDate(dateValue) {
  if (!dateValue) return "未選擇";
  const [year, month, day] = dateValue.split("-");
  return `${year}/${month}/${day}`;
}

function buildSummary() {
  const formData = new FormData(form);
  const notes = getValue(formData, "notes", "無");

  return [
    "Z flow｜肌流 預約需求",
    "",
    `服務項目：${getValue(formData, "service")}`,
    `希望日期：${formatDate(getValue(formData, "date", ""))}`,
    `希望時段：${getValue(formData, "time")}`,
    "",
    `姓名：${getValue(formData, "name")}`,
    `電話：${getValue(formData, "phone")}`,
    `是否第一次來：${getValue(formData, "firstVisit")}`,
    "",
    `怕痛程度：${getValue(formData, "pain")}/5`,
    `怕癢程度：${getValue(formData, "tickle")}/5`,
    `主要想舒緩部位：${getValue(formData, "bodyArea")}`,
    `開刀或受傷史：${getValue(formData, "history")}`,
    "",
    `備註：${notes}`,
    "",
    "想請 Z flow｜肌流協助確認是否可預約，謝謝。"
  ].join("\n");
}

async function copySummary(showStatus = true) {
  const text = summaryText.textContent.trim();
  if (!text) return false;

  try {
    await navigator.clipboard.writeText(text);
  } catch (error) {
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.left = "-9999px";
    document.body.appendChild(helper);
    helper.select();
    const copied = document.execCommand("copy");
    helper.remove();
    if (!copied) return false;
  }

  if (showStatus) {
    statusMessage.textContent = "已複製預約內容。";
  }
  return true;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.reportValidity()) {
    return;
  }

  summaryText.textContent = buildSummary();
  summaryPanel.hidden = false;
  statusMessage.textContent = "預約內容已整理完成。";
  summaryPanel.scrollIntoView({ behavior: "smooth", block: "start" });
});

copyButton.addEventListener("click", () => {
  copySummary();
});

lineButton.addEventListener("click", async () => {
  const copied = await copySummary(false);
  statusMessage.textContent = copied
    ? "已複製預約內容，請貼到官方 LINE 對話中送出。"
    : "請手動複製預約內容後，再貼到官方 LINE。";
  window.open(OFFICIAL_LINE_URL, "_blank", "noopener,noreferrer");
});
