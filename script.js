// ===== بيانات المدينة =====

const places = [
  { name: "سوق صرمان الداخلي", desc: "من الأماكن التجارية التي تشهد حركة البيع والشراء، ويعكس جانبًا من الحياة اليومية لسكان المدينة، ويمثل مساحة للتواصل الاجتماعي بين الأهالي والزوار.", img: "images/place1.jpg" },
  { name: "المركز الثقافي بصرمان", desc: "من المرافق الثقافية في المدينة، ويحتضن الأنشطة والفعاليات الثقافية والاجتماعية التي تهتم بالمجتمع والموروث المحلي.", img: "images/place2.jpg" },
  { name: "غابة صرمان والمنتزه الوطني", desc: "من المساحات الطبيعية المعروفة في المدينة، تتميز بالأشجار والغطاء النباتي، وتوفر مكانًا مناسبًا للتنزه والاستمتاع بالطبيعة والهواء الطلق.", img: "images/place3.jpg" },
  { name: "الأبيار", desc: "أعماق مائية تقع بين الصخور بالقرب من الشاطئ، يقصدها بعض الزوار للسباحة والغطس، وهي مرتبطة بذاكرة البحر لدى سكان المدينة.", img: "images/place4.jpg" },
  { name: "ساحل صرمان", desc: "يمتد على البحر الأبيض المتوسط، ويتميز بطبيعته الساحلية وإطلالاته البحرية، ويقصده الأهالي للاستمتاع بالبحر والأجواء الساحلية.", img: "images/place5.jpg" },
  { name: "متحف صرمان البلدي", desc: "مساحة للتعريف بتاريخ المدينة وتراثها، والمحافظة على المقتنيات والصور والوثائق التي توثق جوانب من حياة صرمان عبر الزمن.", img: "images/place6.jpg" },
  { name: "مدرسة صرمان المركزية", desc: "من أبرز المعالم التعليمية والتاريخية في المدينة، تأسست سنة 1926 واحتفلت في يناير 2026 بمرور مئة عام، وهي من أقدم المؤسسات التعليمية في المنطقة وجزء من ذاكرة المدينة وتاريخها.", img: "images/place7.jpg" },
  { name: "المجلس البلدي صرمان", desc: "الجهة المحلية التي تخدم مدينة صرمان وأهلها. (غيري هذا الوصف بكلامك)", img: "images/place8.jpg" }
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