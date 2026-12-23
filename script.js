// ===== بيانات المدينة =====

const places = [
  { name: "سوق صرمان الداخلي", desc: "من الأماكن التجارية التي تشهد حركة البيع والشراء، ويعكس جانبًا من الحياة اليومية لسكان المدينة، ويمثل مساحة للتواصل الاجتماعي بين الأهالي والزوار.", img: "images/place1.jpg" },
  { name: "المركز الثقافي بصرمان", desc: "من المرافق الثقافية في المدينة، ويحتضن الأنشطة والفعاليات الثقافية والاجتماعية التي تهتم بالمجتمع والموروث المحلي.", img: "images/place2.jpg" },
  { name: "غابة صرمان والمنتزه الوطني", desc: "من المساحات الطبيعية المعروفة في المدينة، تتميز بالأشجار والغطاء النباتي، وتوفر مكانًا مناسبًا للتنزه والاستمتاع بالطبيعة والهواء الطلق.", img: "images/place3.jpg" },
  { name: "الأبيار", desc: "أعماق مائية تقع بين الصخور بالقرب من الشاطئ، يقصدها بعض الزوار للسباحة والغطس، وهي مرتبطة بذاكرة البحر لدى سكان المدينة.", img: "images/place4.jpg" },
  { name: "ساحل صرمان", desc: "يمتد على البحر الأبيض المتوسط، ويتميز بطبيعته الساحلية وإطلالاته البحرية، ويقصده الأهالي للاستمتاع بالبحر والأجواء الساحلية.", img: "images/place5.jpg" },
  { name: "متحف صرمان البلدي", desc: "مساحة للتعريف بتاريخ المدينة وتراثها، والمحافظة على المقتنيات والصور والوثائق التي توثق جوانب من حياة صرمان عبر الزمن.", img: "images/place6.jpg" },
  { name: "مدرسة صرمان المركزية", desc: "من أبرز المعالم التعليمية والتاريخية في المدينة، تأسست سنة 1926 واحتفلت في يناير 2026 بمرور مئة عام، وهي من أقدم المؤسسات التعليمية في المنطقة وجزء من ذاكرة المدينة وتاريخها.", img: "images/place7.jpg" },
  { name: "المجلس البلدي صرمان", desc: "يُعد المجلس البلدي صرمان من المؤسسات المحلية المهمة في المدينة، ويقوم بدور أساسي في متابعة شؤونها والعمل على تطوير الخدمات والمرافق العامة بما يلبي احتياجات المواطنين، ويساهم في تحسين جودة الحياة. ويعمل المجلس على متابعة مشروعات البنية التحتية وصيانة الطرق والاهتمام بملفات المياه والخدمات العامة، إلى جانب التنسيق مع المؤسسات والجهات المختصة في المجالات التعليمية والأمنية والبيئية. كما يسعى إلى دعم التنمية المحلية ومتابعة احتياجات الأحياء والمناطق التابعة للبلدية، وتعزيز التعاون بين المؤسسات والمجتمع المحلي، بما يساهم في الارتقاء بمدينة صرمان والمحافظة على مرافقها ومقدراتها. ومن أعمال عام 2026 في البلدية، بمشاركة جهات حكومية: بدء ضخ مياه الشرب عبر الخط الممتد من جزيرة بريش إلى تقاطع ابن خلدون ومدخل الطرابلسي في يونيو، وإعلان وزارة الإسكان في يوليو بدء المرحلة النهائية لربط شبكة مياه الشرب، واكتمال رصف الطريق من أم الحشان إلى طريق فطناسة حسب إعلان مارس.", img: "images/place8.jpg" }
];
const foods = [
  { name: "المرفوسة", desc: "من الأكلات الشعبية الليبية التقليدية، تُحضّر من العجين المفتّت وتُقدّم مع المرق، وتتميز بطعمها المعروف وحضورها على الموائد الشعبية.", img: "images/food1.jpg" },
  { name: "البازين", desc: "من أشهر الأكلات التراثية في ليبيا، يُحضّر من دقيق الشعير ويُقدّم عادةً مع مرق اللحم والبطاطا والبيض، ويرتبط بالعادات والتقاليد الليبية.", img: "images/food2.jpg" },
  { name: "الكسكسي", desc: "من الأكلات التقليدية المحبوبة في ليبيا، يُحضّر من حبيبات السميد ويُقدّم مع المرق والخضروات واللحم، ويكثر تقديمه في المناسبات الاجتماعية.", img: "images/food3.jpg" }
];

const gallery = ["g1", "g2", "g3", "g4", "g5", "g6"].map((n) => "images/" + n + ".jpg");

const facts = [
  "تلقب صرمان بـ«أم الربيع» لجمال طبيعتها وازدهارها في فصل الربيع.",
  "تبعد صرمان عن العاصمة طرابلس نحو 60 إلى 70 كيلومترًا غربًا.",
  "تأسست مدرسة صرمان المركزية سنة 1926، واحتفلت في يناير 2026 بمرور مئة عام.",
  "تُعرف صرمان بزراعة البرتقال.",
  "سوق الأحد يجمع التجار والمتسوقين من المدينة والمناطق المجاورة."
];

// ===== تحويل عنصر إلى بطاقة =====

function cardHTML(item) {
  return '<div class="card"><img src="' + item.img + '" alt="' + item.name +
    '" loading="lazy"><div><h3>' + item.name + "</h3><p>" + item.desc +
    "</p></div></div>";
}

document.getElementById("placesBox").innerHTML = places.map(cardHTML).join("");
document.getElementById("foodBox").innerHTML = foods.map(cardHTML).join("");
document.getElementById("factsBox").innerHTML =
  facts.map((f) => "<li>" + f + "</li>").join("");

// ===== معرض الصور مع التكبير =====

const galleryBox = document.getElementById("galleryBox");
const lightbox = document.getElementById("lightbox");
const bigImg = document.getElementById("bigImg");

gallery.forEach((src) => {
  const img = document.createElement("img");
  img.src = src;
  img.alt = "صورة من المدينة";
  img.loading = "lazy";
  img.addEventListener("click", () => {
    bigImg.src = src;
    lightbox.hidden = false;
  });
  galleryBox.appendChild(img);
});

lightbox.addEventListener("click", () => { lightbox.hidden = true; });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") lightbox.hidden = true;
});
document.querySelectorAll(".card img").forEach((img) => {
  img.style.height = "auto";
  img.style.cursor = "zoom-in";
  img.addEventListener("click", () => {
    document.getElementById("bigImg").src = img.src;
    document.getElementById("lightbox").hidden = false;
  });
});
const topBtn = document.createElement("button");
topBtn.textContent = "↑";
topBtn.setAttribute("aria-label", "العودة للأعلى");
topBtn.style.cssText = "position:fixed; bottom:20px; left:20px; width:48px; height:48px; border:none; border-radius:50%; background:#7c3aed; color:#fff; font-size:24px; cursor:pointer; z-index:5; display:none;";
document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {
  topBtn.style.display = window.scrollY > 300 ? "block" : "none";
});

topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.animate(
        [{ opacity: 0, transform: "translateY(30px)" }, { opacity: 1, transform: "none" }],
        { duration: 600, easing: "ease-out" }
      );
      observer.unobserve(entry.target);
    }
  });
});
document.querySelectorAll(".card").forEach((card) => observer.observe(card));
(() => {
  const extra = document.createElement("section");
  extra.className = "block";
  extra.innerHTML =
    '<h2>خريطة صرمان</h2>' +
    '<iframe title="خريطة صرمان" style="width:100%; height:350px; border:0; border-radius:14px;" loading="lazy" ' +
    'src="https://www.openstreetmap.org/export/embed.html?bbox=12.52,32.72,12.62,32.79&layer=mapnik&marker=32.7567,12.5717"></iframe>' +
    '<h2>الطقس الآن</h2><p id="weather">جاري التحميل...</p>';
  document.querySelector("footer").before(extra);

  const weather = document.getElementById("weather");
  fetch("https://api.open-meteo.com/v1/forecast?latitude=32.7567&longitude=12.5717&current=temperature_2m,wind_speed_10m")
    .then((res) => res.json())
    .then((data) => {
      weather.textContent = "درجة الحرارة: " + data.current.temperature_2m + " °م، سرعة الرياح: " + data.current.wind_speed_10m + " كم/س";
    })
    .catch(() => {
      weather.textContent = "تعذر تحميل الطقس، تأكدي من الإنترنت.";
    });
})();
