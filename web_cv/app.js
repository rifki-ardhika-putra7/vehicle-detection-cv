document.addEventListener("DOMContentLoaded", () => {
  const imageUploader = document.getElementById("imageUploader");
  const imagePreview = document.getElementById("imagePreview");
  const canvas = document.getElementById("detectionCanvas");
  const ctx = canvas.getContext("2d"); // Ini "alat gambar" kita
  const hasilCountsDiv = document.getElementById("hasilCounts");
  const loadingDiv = document.getElementById("loading");

  const API_URL = "http://127.0.0.1:8004/detect_objects";

  imageUploader.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // 1. Tampilkan gambar di <img>
    const reader = new FileReader();
    reader.onload = (event) => {
      imagePreview.src = event.target.result;

      // 2. (PENTING) Tunggu gambar beneran ke-load
      imagePreview.onload = () => {
        // 3. Samain ukuran canvas sama persis kayak ukuran gambar
        canvas.width = imagePreview.clientWidth;
        canvas.height = imagePreview.clientHeight;

        // 4. Bersihin canvas lama
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        hasilCountsDiv.innerHTML = "";

        // 5. Kirim gambar ke API
        kirimKeApi(file);
      };
    };
    reader.readAsDataURL(file);
  });

  function kirimKeApi(file) {
    loadingDiv.style.display = "block";
    const formData = new FormData();
    formData.append("file_gambar", file);

    fetch(API_URL, {
      method: "POST",
      body: formData,
    })
      .then((response) => response.json())
      .then((data) => {
        loadingDiv.style.display = "none";
        if (data.error) throw new Error(data.error);

        console.log("Hasil:", data);

        // 6. (INTINYA) Gambar kotaknya!
        gambarKotak(data.boxes);

        // 7. Tampilkan hitungannya
        tampilkanHitungan(data.counts);
      })
      .catch((error) => {
        console.error("Error:", error);
        loadingDiv.style.display = "none";
        hasilCountsDiv.innerHTML = `<span style="color: red;">Error: ${error.message}</span>`;
      });
  }

  function gambarKotak(boxes) {
    // (PENTING) Kita harus tau rasio skala antara gambar asli dan gambar yg tampil
    const scaleX = canvas.width / imagePreview.naturalWidth;
    const scaleY = canvas.height / imagePreview.naturalHeight;

    ctx.clearRect(0, 0, canvas.width, canvas.height); // Bersihin lagi

    boxes.forEach((boxData) => {
      const { label, confidence, box } = boxData;

      // Kalkulasi koordinat yg udah di-scale
      const [x1, y1, x2, y2] = [
        box[0] * scaleX,
        box[1] * scaleY,
        box[2] * scaleX,
        box[3] * scaleY,
      ];
      const width = x2 - x1;
      const height = y2 - y1;

      // Bikin kotaknya
      ctx.strokeStyle = "red"; // Warna kotak
      ctx.lineWidth = 2;
      ctx.strokeRect(x1, y1, width, height);

      // Bikin teks label
      ctx.fillStyle = "red";
      ctx.font = "14px sans-serif";
      const text = `${label} (${(confidence * 100).toFixed(0)}%)`;
      ctx.fillText(text, x1, y1 > 10 ? y1 - 5 : 10); // Tulis di atas kotak
    });
  }

  function tampilkanHitungan(counts) {
    let text = "<b>Objek Terdeteksi:</b><br>";
    if (Object.keys(counts).length === 0) {
      text = "Tidak ada objek terdeteksi.";
    } else {
      for (const [label, count] of Object.entries(counts)) {
        text += `${label}: ${count}<br>`;
      }
    }
    hasilCountsDiv.innerHTML = text;
  }
});
