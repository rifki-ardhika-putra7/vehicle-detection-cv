# 🚗 Vehicle Detection & Tracking System

> **Real-time traffic analysis powered by Computer Vision (OpenCV & YOLOv8).**
> *Automating traffic monitoring with high-accuracy object detection.*

![Demo Preview](https://via.placeholder.com/800x450?text=Upload+GIF+atau+Screenshot+Deteksi+Mobil+Disini)

## 🚀 Overview
Project ini adalah sistem **Computer Vision** yang dirancang untuk mendeteksi, melacak, dan menghitung kendaraan di jalan raya secara *real-time*. 

Menggunakan algoritma **YOLO (You Only Look Once)** yang terkenal cepat dan akurat, sistem ini dapat membedakan jenis kendaraan (Mobil, Motor, Bus, Truk) dan menghitung kepadatan lalu lintas secara otomatis.

## ✨ Key Features
* **🎯 Real-Time Detection:** Mendeteksi kendaraan dengan FPS tinggi menggunakan YOLOv8.
* **📍 Object Tracking:** Melacak pergerakan kendaraan antar-frame (mencegah penghitungan ganda) menggunakan algoritma *SORT/DeepSORT* (atau centroid tracking).
* **video_count:** Menghitung jumlah kendaraan yang melewati garis batas tertentu (Counting Line).
* **📊 Class Classification:** Membedakan antara Mobil, Motor, Bus, dan Truk.

## 🛠️ Tech Stack
* **Core AI:** YOLOv8 (Ultralytics)
* **Image Processing:** OpenCV
* **Language:** Python
* **Data Handling:** NumPy, Pandas

## 📦 Installation

1.  **Clone Repository**
    ```bash
    git clone [https://github.com/username-lu/vehicle-detection-cv.git](https://github.com/username-lu/vehicle-detection-cv.git)
    cd vehicle-detection-cv
    ```

2.  **Install Dependencies**
    ```bash
    pip install -r requirements.txt
    ```

3.  **Run System**
    ```bash
    python main.py
    ```
    *(Pastikan ada file video sampel `traffic.mp4` di folder)*

## 🤝 Contact
Dibuat oleh **Kay** - *AI Engineer & Computer Vision Enthusiast*.
