/* ------------------------------
   TAB SYSTEM
------------------------------ */
const tabs = document.querySelectorAll(".tab-btn");
const pages = document.querySelectorAll(".tab-page");

tabs.forEach(btn => {
  btn.addEventListener("click", () => {
    tabs.forEach(b => b.classList.remove("active"));
    pages.forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});

/* ------------------------------
   PDF → JPG
------------------------------ */
async function convertPdfToJpg() {
  const file = document.getElementById("pdfToJpgFile").files[0];
  const output = document.getElementById("pdfToJpgOutput");

  if (!file) return output.innerHTML = "Upload a PDF first.";

  output.innerHTML = "Converting…";

  const pdfjsLib = window['pdfjs-dist/build/pdf'];
  pdfjsLib.GlobalWorkerOptions.workerSrc =
    "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.12.313/pdf.worker.min.js";

  const pdf = await pdfjsLib.getDocument(URL.createObjectURL(file)).promise;
  const page = await pdf.getPage(1);

  const scale = 2;
  const viewport = page.getViewport({ scale });

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = viewport.width;
  canvas.height = viewport.height;

  await page.render({ canvasContext: ctx, viewport }).promise;

  const imgData = canvas.toDataURL("image/jpeg");

  output.innerHTML =
    `<a class='download' download="converted.jpg" href="${imgData}">Download JPG</a>`;
}

/* ------------------------------
   PDF → PNG
------------------------------ */
async function convertPdfToPng() {
  const file = document.getElementById("pdfToPngFile").files[0];
  const output = document.getElementById("pdfToPngOutput");

  if (!file) return output.innerHTML = "Upload a PDF first.";

  output.innerHTML = "Converting…";

  const pdfjsLib = window['pdfjs-dist/build/pdf'];
  pdfjsLib.GlobalWorkerOptions.workerSrc =
    "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.12.313/pdf.worker.min.js";

  const pdf = await pdfjsLib.getDocument(URL.createObjectURL(file)).promise;
  const page = await pdf.getPage(1);

  const scale = 2;
  const viewport = page.getViewport({ scale });

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = viewport.width;
  canvas.height = viewport.height;

  await page.render({ canvasContext: ctx, viewport }).promise;

  const imgData = canvas.toDataURL("image/png");

  output.innerHTML =
    `<a class='download' download="converted.png" href="${imgData}">Download PNG</a>`;
}

/* ------------------------------
   JPG → PDF
------------------------------ */
function convertJpgToPdf() {
  const file = document.getElementById("jpgToPdfFile").files[0];
  const output = document.getElementById("jpgToPdfOutput");

  if (!file) return output.innerHTML = "Upload a JPG file first.";

  output.innerHTML = "Converting…";

  const reader = new FileReader();
  reader.onload = function (e) {
    const img = new Image();
    img.src = e.target.result;

    img.onload = function () {
      const pdf = new jsPDF("p", "mm", "a4");
      const width = pdf.internal.pageSize.getWidth();
      const height = (img.height / img.width) * width;

      pdf.addImage(img, "JPEG", 0, 10, width, height);
      pdf.save("converted.pdf");

      output.innerHTML = `<span style="color:#00bfff">Downloaded PDF successfully.</span>`;
    };
  };
  reader.readAsDataURL(file);
}

/* ------------------------------
   PNG → JPG
------------------------------ */
function convertPngToJpg() {
  const file = document.getElementById("pngToJpgFile").files[0];
  const output = document.getElementById("pngToJpgOutput");

  if (!file) return output.innerHTML = "Upload a PNG file first.";

  output.innerHTML = "Converting…";

  const reader = new FileReader();
  reader.onload = function (e) {
    const img = new Image();
    img.src = e.target.result;

    img.onload = function () {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;

      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);

      const jpg = canvas.toDataURL("image/jpeg", 0.9);

      output.innerHTML =
        `<a class='download' download="converted.jpg" href="${jpg}">Download JPG</a>`;
    };
  };
  reader.readAsDataURL(file);
}

/* ------------------------------
   JPG → PNG
------------------------------ */
function convertJpgToPng() {
  const file = document.getElementById("jpgToPngFile").files[0];
  const output = document.getElementById("jpgToPngOutput");

  if (!file) return output.innerHTML = "Upload a JPG file first.";

  output.innerHTML = "Converting…";

  const reader = new FileReader();
  reader.onload = function (e) {
    const img = new Image();
    img.src = e.target.result;

    img.onload = function () {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;

      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);

      const png = canvas.toDataURL("image/png");

      output.innerHTML =
        `<a class='download' download="converted.png" href="${png}">Download PNG</a>`;
    };
  };
  reader.readAsDataURL(file);
}

/* ------------------------------
   AUDIO CONVERSION (backend)
------------------------------ */
function audioConvert(inputId, route) {
  const file = document.getElementById(inputId).files[0];
  const outputDiv = document.getElementById(inputId.replace("File", "Output"));

  if (!file) return outputDiv.innerHTML = "Upload a file first.";

  outputDiv.innerHTML = "Uploading…";

  const formData = new FormData();
  formData.append("file", file);

  fetch(`http://localhost:4000/${route}`, {
    method: "POST",
    body: formData
  })
    .then(res => res.blob())
    .then(blob => {
      const url = URL.createObjectURL(blob);
      outputDiv.innerHTML =
        `<a class='download' download="converted.${route.includes('wav') ? 'wav' : 'mp3'}" href="${url}">Download</a>`;
    })
    .catch(err => {
      outputDiv.innerHTML = "Error converting file.";
    });
}

/* ------------------------------
   VIDEO CONVERSION (backend)
------------------------------ */
function videoConvert(inputId, route) {
  const file = document.getElementById(inputId).files[0];
  const outputDiv = document.getElementById(inputId.replace("File", "Output"));

  if (!file) return outputDiv.innerHTML = "Upload a video first.";

  outputDiv.innerHTML = "Uploading…";

  const formData = new FormData();
  formData.append("file", file);

  fetch(`http://localhost:4000/${route}`, {
    method: "POST",
    body: formData
  })
    .then(res => res.blob())
    .then(blob => {
      const url = URL.createObjectURL(blob);
      outputDiv.innerHTML =
        `<a class='download' download="converted.mp3" href="${url}">Download MP3</a>`;
    })
    .catch(() => {
      outputDiv.innerHTML = "Conversion error.";
    });
}
