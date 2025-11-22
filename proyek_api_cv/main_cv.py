from ultralytics import YOLO
from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
import io
from PIL import Image
from collections import Counter

print("Mencoba memuat model YOLOv8...")

try:
    model = YOLO("yolov8n.pt")
    CLASS_NAMES = model.names
    print("Model YOLOv8n.pt berhasil di-load.")
except Exception as e:
    print(f"Error pas load model: {e}")
    model = None

app = FastAPI(title="API Deteksi Objek YOLOv8")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], allow_methods=["*"], allow_headers=["*"],
)

@app.post("/detect_objects")
async def detect_objects(file_gambar: UploadFile = File(...)):
    
    if model is None:
        return {"error": "Model tidak siap."}
    

    contents = await file_gambar.read()

    image = Image.open(io.BytesIO(contents))
    
    print(f"Menerima gambar: {file_gambar.filename}")

    # 5. (INTINYA) Jalankan Prediksi
    try:
        results = model(image) # Ini dia 'magic'-nya
        
        # 6. Olah Hasil Biar Jadi JSON Keren
        detections = [] # Buat nyimpen kotak-kotaknya
        object_counts = Counter() # Buat ngitung jumlahnya

        # 'results[0].boxes' berisi semua deteksi
        for box in results[0].boxes:
            # Ambil ID kelas (misal: 2)
            class_id = int(box.cls[0])
            # Ambil nama kelasnya (misal: 'car')
            label = CLASS_NAMES[class_id]
            # Ambil skor keyakinan
            confidence = float(box.conf[0])
            # Ambil koordinat kotak [x1, y1, x2, y2]
            coordinates = box.xyxy[0].tolist()

            # Tambahin ke list
            detections.append({
                "label": label,
                "confidence": confidence,
                "box": coordinates
            })
            
            # Tambahin ke hitungan
            object_counts[label] += 1
            
        print(f"Hasil deteksi: {dict(object_counts)}")

        # 7. Kirim balik JSON
        return {
            "counts": dict(object_counts), # Cth: {"car": 15, "motorcycle": 8}
            "boxes": detections           # List semua kotak
        }
        
    except Exception as e:
        return {"error": f"Error pas prediksi: {e}"}

@app.get("/")
def read_root():
    return {"message": "API Deteksi Objek YOLOv8 v1.0"}