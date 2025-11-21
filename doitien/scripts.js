// ===== TRUY CẬP PHẦN TỬ DOM =====
const fromSelect = document.getElementById("from");
const toSelect = document.getElementById("to");
const amountFrom = document.getElementById("amountFrom");
const amountTo = document.getElementById("amountTo");
const rateText = document.getElementById("rate");
const swapBtn = document.getElementById("swap");

// ===== HÀM TẢI DANH SÁCH TIỀN TỆ =====
async function loadCurrencies() {
  try {
    const res = await fetch("https://api.exchangerate-api.com/v4/latest/USD");
    const data = await res.json();

    const currencies = Object.keys(data.rates);

    // Thêm các loại tiền tệ vào <select>
    currencies.forEach(code => {
      fromSelect.add(new Option(code, code));
      toSelect.add(new Option(code, code));
    });

    // Mặc định ban đầu
    fromSelect.value = "USD";
    toSelect.value = "EUR";

    convert();
  } catch (error) {
    rateText.innerText = "Error loading currencies!";
    console.error(error);
  }
}

// ===== HÀM CHUYỂN ĐỔI TIỀN TỆ =====
async function convert() {
  const from = fromSelect.value;
  const to = toSelect.value;
  const amount = amountFrom.value;

  try {
    const res = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`);
    const data = await res.json();

    const rate = data.rates[to];

    // Cập nhật tỷ giá hiển thị
    rateText.innerText = `1 ${from} = ${rate.toFixed(4)} ${to}`;

    // Tính kết quả và hiển thị
    amountTo.value = (amount * rate).toFixed(2);
  } catch (error) {
    rateText.innerText = "Conversion failed!";
    console.error(error);
  }
}

// ===== ĐỔI CHIỀU (Swap) =====
swapBtn.addEventListener("click", () => {
  const temp = fromSelect.value;
  fromSelect.value = toSelect.value;
  toSelect.value = temp;
  convert();
});

// ===== SỰ KIỆN NGƯỜI DÙNG =====
amountFrom.addEventListener("input", convert);
fromSelect.addEventListener("change", convert);
toSelect.addEventListener("change", convert);

// ===== KHỞI CHẠY =====
loadCurrencies();
