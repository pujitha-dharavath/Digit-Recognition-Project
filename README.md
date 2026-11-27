# 🔢 Digit Recognition Project

## 📌 Overview

The **Digit Recognition Project** is a machine learning-based application designed to recognize handwritten digits from images. It uses a trained deep learning model to predict the digit (0–9) from an uploaded image.

The project provides a simple web interface where users can upload handwritten digit images and get instant predictions.

## ✨ Features

- Recognizes handwritten digits from 0 to 9.
- Uses a trained deep learning model.
- Simple and user-friendly web interface.
- Upload images for digit prediction.
- Displays the predicted digit.
- Supports model training and prediction.

## 🛠️ Technologies Used

- **Python** – Programming language
- **TensorFlow / Keras** – Deep learning model
- **Flask** – Web application framework
- **HTML, CSS** – Frontend development
- **NumPy** – Numerical computations
- **Pillow (PIL)** – Image processing

## 📂 Project Structure

```text
Digit-Recognition-Project/
│
└── Digit_Recognition_Project/
    ├── .vscode/
    ├── static/
    ├── templates/
    │   └── index.html
    ├── uploads/
    │
    ├── app.py
    ├── digit_model.keras
    ├── requirements.txt
    └── train_model.py
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/pujitha-dharavath/Digit-Recognition-Project.git
```

### 2. Navigate to the Project Folder

```bash
cd Digit-Recognition-Project/Digit_Recognition_Project
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Run the Application

```bash
python app.py
```

### 5. Open in Browser

Open your browser and visit:

```text
http://127.0.0.1:5000/
```

## 🚀 How It Works

1. The user opens the digit recognition web application.
2. The user uploads an image containing a handwritten digit.
3. The application processes the uploaded image.
4. The trained deep learning model analyzes the image.
5. The model predicts the handwritten digit.
6. The predicted result is displayed on the webpage.

## 🧠 Model Training

The project includes `train_model.py` for training the digit recognition model.

To train the model, execute:

```bash
python train_model.py
```

The trained model is saved as:

```text
digit_model.keras
```

## 🎯 Applications

- Handwritten digit recognition
- Automatic number recognition
- Educational machine learning projects
- Image classification
- Basic pattern recognition systems

## 🔮 Future Enhancements

- Improve prediction accuracy.
- Add confidence scores for predictions.
- Support multiple digit recognition.
- Improve the user interface.
- Deploy the application online.

## 👩‍💻 Author

**Pujitha Dharavath**

GitHub: [@pujitha-dharavath](https://github.com/pujitha-dharavath)

## ⭐ Support

If you find this project useful, please consider giving this repository a ⭐ on GitHub!

---

**Thank you for visiting the Digit Recognition Project!**
