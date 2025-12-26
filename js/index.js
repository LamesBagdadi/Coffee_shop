(function() {
  "use strict";
  const BASE_CARS = [
    // ... بيانات السيارات كما في كودك
  ];

  function buildCard(car) {
    const article = document.createElement("article");
    article.className = "card reveal";
    article.innerHTML = `
      <div class="card-img">
        <img src="${car.img}" alt="${car.name}" loading="lazy" decoding="async">
      </div>
      <div class="card-body">
        <div class="card-title">
          <span>${car.name} ${car.year}</span>
          <span class="badge">${car.category}</span>
        </div>
        <div class="meta">
          <span>${car.transmission}</span>
          <span>${car.fuel}</span>
          <span>${car.seats} مقاعد</span>
        </div>
        <div class="price">${car.pricePerDay} <small>د.ل / يوم</small></div>
        <div class="card-actions">
          <a class="btn btn-primary" href="booking.html">احجز الآن</a>
          <a class="btn" href="car-details.html" onclick="setSelectedCar('${car.id}')">عرض التفاصيل</a>
        </div>
      </div>
    `;
            
    return article;
  }

  function renderLatestCars() {
    const grid = document.getElementById("latestCarsGrid");
    if (!grid) return;
    grid.innerHTML = "";
   window.BASE_CARS.slice(0, 3).forEach(car => grid.appendChild(buildCard(car)));
  }

  document.addEventListener("DOMContentLoaded", renderLatestCars);
})();
