document.addEventListener("DOMContentLoaded", () => {
  const allCars = window.BASE_CARS || []; // make sure BASE_CARS is available on this page too
  const selectedId = window.CarRent.getSelectedCarId();
  const car = allCars.find(c => c.id === selectedId) || allCars[0];

  if (!car) return;

  // Fill the details
  document.getElementById("carTitle").textContent = `${car.name} ${car.year}`;
  document.getElementById("carCategory").textContent = car.category;
  document.getElementById("carMetaTransmission").textContent = car.transmission;
  document.getElementById("carMetaFuel").textContent = car.fuel;
  document.getElementById("carMetaSeats").textContent = `${car.seats} مقاعد`;
  document.getElementById("carPrice").textContent = car.pricePerDay;
  document.getElementById("carImage").src = car.img;
  document.getElementById("specModel").value = car.year;
  document.getElementById("specPrice").value = `${car.pricePerDay} د.ل`;
  document.getElementById("specTransmission").value = car.transmission;
  document.getElementById("specSeats").value = car.seats;
  document.getElementById("specDescription").value = car.description;

  // Google Maps
  const iframe = document.getElementById("carLocationMap");
  const link = document.getElementById("carLocationLink");
  const iframeSrc = car.locationUrl.match(/src="([^"]+)"/)[1];
  iframe.src = iframeSrc;
  link.href = car.locat_url;
});
