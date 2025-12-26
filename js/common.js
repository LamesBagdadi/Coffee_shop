 (function() {

 const BASE_CARS = [
    {
      id: "corolla-2023",
      name: "Toyota Corolla",
      year: 2023,
      category: "Economy",
      pricePerDay: 120,
      img: "img/corolla.webp",
      transmission: "أوتوماتيك",
      fuel: "بنزين",
      seats: 5,
      description: "سيارة اقتصادية ممتازة للمدينة، مكيف قوي، قيادة سلسة.",
      locationUrl:
        '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d52260.52264823448!2d13.15670828853836!3d32.8591304152186!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x13a8ecf3d9c07dc9%3A0x3d444e433d95528c!2sTripoli%20International%20Stadium!5e0!3m2!1sen!2sly!4v1766541545992!5m2!1sen!2sly" width="600" height="450" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>',
            locat_url:
       'https://maps.app.goo.gl/5xsYQGpXGcn5GA6q9' 
    },
    {
      id: "elantra-2022",
      name: "Hyundai Elantra",
      year: 2022,
      category: "Sedan",
      pricePerDay: 140,
      img: "img/elantra.webp",
      transmission: "أوتوماتيك",
      fuel: "بنزين",
      seats: 5,
      description: "سيدان مريحة للطرق اليومية، مساحة جيدة، واستهلاك ممتاز.",
      locationUrl:
        '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d79887.05786051399!2d13.214620967377382!3d32.86067937323609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x13a8ed23c0f81d43%3A0x8937573474492700!2sGrand%20Park%20Tuesday%20Market!5e0!3m2!1sen!2sly!4v1766541534027!5m2!1sen!2sly" width="600" height="450" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>',
        locat_url:
       'https://maps.app.goo.gl/5xsYQGpXGcn5GA6q9' 
    },
    {
      id: "sportage-2021",
      name: "Kia Sportage",
      year: 2021,
      category: "SUV",
      pricePerDay: 220,
      img: "img/sportage.webp",
      transmission: "أوتوماتيك",
      fuel: "بنزين",
      seats: 7,
      description: "SUV عائلية مع مساحة واسعة وأداء قوي للرحلات.",
      locationUrl:
        '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d79887.05786051399!2d13.214620967377382!3d32.86067937323609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x13a891c2a543aae3%3A0x757e99b685e33d1e!2sMitiga%20International%20Airport!5e0!3m2!1sen!2sly!4v1766541521200!5m2!1sen!2sly" width="600" height="450" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>',
        locat_url:
       'https://maps.app.goo.gl/5xsYQGpXGcn5GA6q9' 
    },
    {
      id: "nissan-sentra-2020",
      name: "Nissan Sentra",
      year: 2020,
      category: "Sedan",
      pricePerDay: 130,
      img: "img/campbell-3ZUsNJhi_Ik-unsplash.webp",
      transmission: "أوتوماتيك",
      fuel: "بنزين",
      seats: 5,
      description: "سيدان عملية للاستخدام اليومي، مريحة واقتصادية.",
      locationUrl:
        '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d79887.05786051399!2d13.214620967377382!3d32.86067937323609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x13a89353b73f447d%3A0xf90e094e46a8ca98!2zVHJpcG9saSBVbml2ZXJzaXR5INis2KfZhdi52Kkg2LfYsdin2KjZhNiz!5e0!3m2!1sen!2sly!4v1766541511956!5m2!1sen!2sly" width="600" height="450" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>',
        locat_url:
       'https://maps.app.goo.gl/5xsYQGpXGcn5GA6q9' 
    },
    {
      id: "toyota-yaris-2019",
      name: "Toyota Yaris",
      year: 2019,
      category: "Economy",
      pricePerDay: 110,
      img: "img/josh-berquist-_4sWbzH5fp8-unsplash.webp",
      transmission: "أوتوماتيك",
      fuel: "بنزين",
      seats: 5,
      description: "اقتصادية خفيفة للمدينة، سهلة الركن ومناسبة للميزانية.",
      locationUrl:
        '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d79887.05786051399!2d13.214620967377382!3d32.86067937323609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x13a89321a2b3c3c3%3A0x536bebd6c7416518!2sAl-Ittihad%20Club!5e0!3m2!1sen!2sly!4v1766541505545!5m2!1sen!2sly" width="600" height="450" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>',
            locat_url:
       'https://maps.app.goo.gl/5xsYQGpXGcn5GA6q9' 
    },
    {
      id: "honda-civic-2021",
      name: "Honda Civic",
      year: 2021,
      category: "Sedan",
      pricePerDay: 160,
      img: "img/automobile-details-close-up-new-car.webp",
      transmission: "أوتوماتيك",
      fuel: "بنزين",
      seats: 5,
      description: "سيدان رياضية مريحة بثبات ممتاز على الطريق.",
      locationUrl:
        '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d52260.52264823448!2d13.15670828853836!3d32.8591304152186!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x13a8ecf3d9c07dc9%3A0x3d444e433d95528c!2sTripoli%20International%20Stadium!5e0!3m2!1sen!2sly!4v1766541545992!5m2!1sen!2sly" width="600" height="450" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>',
        locat_url:
       'https://maps.app.goo.gl/5xsYQGpXGcn5GA6q9' 
    },
    {
      id: "toyota-rav4-2022",
      name: "Toyota RAV4",
      year: 2022,
      category: "SUV",
      pricePerDay: 260,
      img: "img/view-3d-car.webp",
      transmission: "أوتوماتيك",
      fuel: "بنزين",
      seats: 5,
      description: "SUV عملية للرحلات، مساحة تخزين جيدة وارتفاع مناسب.",
      locationUrl:
        '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d79887.05786051399!2d13.214620967377382!3d32.86067937323609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x13a8ed23c0f81d43%3A0x8937573474492700!2sGrand%20Park%20Tuesday%20Market!5e0!3m2!1sen!2sly!4v1766541534027!5m2!1sen!2sly" width="600" height="450" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>',
        locat_url:
       'https://maps.app.goo.gl/5xsYQGpXGcn5GA6q9' 
    },
    {
      id: "kia-seltos-2023",
      name: "Kia Seltos",
      year: 2023,
      category: "SUV",
      pricePerDay: 240,
      img: "img/view-3d-car (1).webp",
      transmission: "أوتوماتيك",
      fuel: "بنزين",
      seats: 5,
      description: "SUV مدمجة بتجهيزات ممتازة للاستخدام اليومي والرحلات.",
      locationUrl:
        '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d79887.05786051399!2d13.214620967377382!3d32.86067937323609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x13a891c2a543aae3%3A0x757e99b685e33d1e!2sMitiga%20International%20Airport!5e0!3m2!1sen!2sly!4v1766541521200!5m2!1sen!2sly" width="600" height="450" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>',
        locat_url:
       'https://maps.app.goo.gl/5xsYQGpXGcn5GA6q9' 
    },
    {
      id: "hyundai-tucson-2021",
      name: "Hyundai Tucson",
      year: 2021,
      category: "SUV",
      pricePerDay: 230,
      img: "img/2f046a63-c992-49c6-b1a7-1892a55d765a.webp",
      transmission: "أوتوماتيك",
      fuel: "بنزين",
      seats: 5,
      description: "SUV عائلية مريحة، مناسبة للمدينة والسفر.",
      locationUrl:
        '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d79887.05786051399!2d13.214620967377382!3d32.86067937323609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x13a89353b73f447d%3A0xf90e094e46a8ca98!2zVHJpcG9saSBVbml2ZXJzaXR5INis2KfZhdi52Kkg2LfYsdin2KjZhNiz!5e0!3m2!1sen!2sly!4v1766541511956!5m2!1sen!2sly" width="600" height="450" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>',
        locat_url:
       'https://maps.app.goo.gl/5xsYQGpXGcn5GA6q9' 
    },
    {
      id: "chevrolet-malibu-2020",
      name: "Chevrolet Malibu",
      year: 2020,
      category: "Sedan",
      pricePerDay: 170,
      img: "img/banner.webp",
      transmission: "أوتوماتيك",
      fuel: "بنزين",
      seats: 5,
      description: "سيدان واسعة ومريحة، مناسبة للطرق الطويلة.",
      locationUrl:
        '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d79887.05786051399!2d13.214620967377382!3d32.86067937323609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x13a89321a2b3c3c3%3A0x536bebd6c7416518!2sAl-Ittihad%20Club!5e0!3m2!1sen!2sly!4v1766541505545!5m2!1sen!2sly" width="600" height="450" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>',
        locat_url:
       'https://maps.app.goo.gl/5xsYQGpXGcn5GA6q9' 
    },
       {
      id: "carrola-2020",
      name: "carrola-2022",
      year: 2020,
      category: "Sedan",
      pricePerDay: 170,
      img: "img/sportage.webp",
      transmission: "أوتوماتيك",
      fuel: "بنزين",
      seats: 5,
      description: "سيدان واسعة ومريحة، مناسبة للطرق الطويلة.",
      locationUrl:
        '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d52260.52264823448!2d13.15670828853836!3d32.8591304152186!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x13a8ecf3d9c07dc9%3A0x3d444e433d95528c!2sTripoli%20International%20Stadium!5e0!3m2!1sen!2sly!4v1766541545992!5m2!1sen!2sly" width="600" height="450" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>',
       locat_url:
       'https://maps.app.goo.gl/5xsYQGpXGcn5GA6q9' 
    }

 ]
 window.CarRent = window.CarRent || {};

window.CarRent.setSelectedCarId = 
function(id) {
  localStorage.setItem("selectedCarId", id);
};

window.CarRent.getSelectedCarId = 
function() {
  return localStorage.getItem("selectedCarId");
};

document.addEventListener("click", (e) => {
  const link = e.target.closest('a[href]');
  if (!link) return;

  const href = String(link.getAttribute("href") || "");
  if (!href.includes("car-details.html") && !href.includes("booking.html")) return;

  const holder = link.closest("[data-car-id]");
  if (!holder) return;

  const carId = holder.getAttribute("data-car-id");
  if (!carId) return;

  window.CarRent.setSelectedCarId(carId);
});

window.BASE_CARS  = BASE_CARS;
})();