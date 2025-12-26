document.addEventListener("DOMContentLoaded", () => {
  const cars = window.BASE_CARS || [];
  const select = document.getElementById("carSelect");
  const selectedId = window.CarRent.getSelectedCarId();

  // تعبئة القائمة
  cars.forEach(car => {
    const opt = document.createElement("option");
    opt.value = car.id;
    opt.className = "option-item";
    opt.textContent = `${car.name} (${car.pricePerDay} د.ل)`;
    if (car.id === selectedId) opt.selected = true;
    select.appendChild(opt);
  });

  const start = document.getElementById("startDate");
  const end = document.getElementById("endDate");
  const daysInput = document.getElementById("daysInput");
  const totalInput = document.getElementById("totalInput");

  function calc() {
    if (!start.value || !end.value) return;

    const days =
      (new Date(end.value) - new Date(start.value)) /
      (1000 * 60 * 60 * 24) ;
// إذا قام المستخدم باختيار تاريخ نهاية قبل تاريخ البداية، لا تفعل شيئاً.
    if (days <= 0) return;

    const car = cars.find(c => c.id === select.value);
    daysInput.value = days;
    totalInput.value = days * car.pricePerDay + " د.ل";
  }

  start.addEventListener("change", calc);
  end.addEventListener("change", calc);
  select.addEventListener("change", calc);
});