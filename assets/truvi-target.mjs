const form = document.querySelector(".truvi-calculator");
const rows = [...form.querySelectorAll("[data-kind]")];
const inputs = [...form.querySelectorAll("input")];
const output = form.querySelector("#truvi-net");
const balance = form.querySelector("#truvi-balance");
const netBar = form.querySelector("#truvi-net-bar");
const format = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", minimumFractionDigits: 0, maximumFractionDigits: 2 });

function position(bar, from, to, min, span) {
  bar.style.setProperty("--start", `${((Math.min(from, to) - min) / span) * 100}%`);
  bar.style.setProperty("--width", `${(Math.abs(to - from) / span) * 100}%`);
}

function update() {
  if (inputs.some((input) => !input.validity.valid)) {
    output.value = "—";
    balance.textContent = "Enter a valid value in each planning field.";
    form.classList.add("invalid-model");
    for (const row of rows) row.querySelector(".truvi-amount").textContent = "—";
    return;
  }
  form.classList.remove("invalid-model");
  const [bookings, operatorYield, waiverYield, waiverRate] = inputs.map((input) => input.valueAsNumber);
  const waiverRevenue = bookings * waiverYield;
  const amounts = [bookings * operatorYield, 200, waiverRevenue + 100, waiverRevenue * waiverRate / 100, 80];
  let running = 0;
  let revenue = 0;
  const steps = rows.map((row, index) => {
    const from = running;
    const amount = amounts[index];
    row.querySelector(".truvi-amount").textContent = format.format(amount);
    if (row.dataset.kind === "income") {
      revenue += amount;
      running += amount;
    } else {
      running -= amount;
    }
    return { from, to: running, bar: row.querySelector(".truvi-track span") };
  });
  const min = Math.min(0, running);
  const span = Math.max(1, revenue - min);
  for (const { from, to, bar } of steps) position(bar, from, to, min, span);
  position(netBar, 0, running, min, span);
  output.value = format.format(running);
  balance.textContent = `${format.format(revenue)} revenue − ${format.format(revenue - running)} payouts = ${format.format(running)} retained`;
}

form.addEventListener("input", update);
form.addEventListener("reset", () => requestAnimationFrame(update));
form.addEventListener("submit", (event) => event.preventDefault());
update();
