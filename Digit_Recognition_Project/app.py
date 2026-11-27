from flask import Flask, render_template, request, send_from_directory, jsonify
from tensorflow.keras.models import load_model
from PIL import Image, ImageOps
import numpy as np
import os
import base64
import io

app = Flask(__name__)

# ==========================
# Configuration
# ==========================

UPLOAD_FOLDER = "uploads"
STATIC_FOLDER = "static"

app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER

os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(STATIC_FOLDER, exist_ok=True)

# ==========================
# Load CNN Model
# ==========================

model = load_model("digit_model.keras")

# ==========================
# Home Page
# ==========================

@app.route("/")
def home():
    return render_template(
        "index.html",
        prediction=None,
        confidence=None,
        image_file=None,
        probabilities=None,
        original_image=None,
        gray_image=None,
        inverted_image=None,
        resized_image=None
    )


# ==========================
# Show Uploaded Files
# ==========================

@app.route("/uploads/<filename>")
def uploaded_file(filename):
    return send_from_directory(
        app.config["UPLOAD_FOLDER"],
        filename
    )


# ==========================
# Predict Uploaded Image
# ==========================

@app.route("/predict", methods=["POST"])
def predict():

    if "file" not in request.files:
        return render_template("index.html")

    file = request.files["file"]

    if file.filename == "":
        return render_template("index.html")

    filepath = os.path.join(
        app.config["UPLOAD_FOLDER"],
        file.filename
    )

    file.save(filepath)

    # ==========================
    # Image Processing
    # ==========================

    original = Image.open(filepath).convert("L")
    original.save("static/original.png")

    gray = original
    gray.save("static/gray.png")

    inverted = ImageOps.invert(gray)
    inverted.save("static/inverted.png")

    resized = inverted.resize((28, 28))
    resized.save("static/resized.png")

    img_array = np.array(resized)

    img_array = img_array.astype("float32") / 255.0

    img_array = img_array.reshape(
        1,
        28,
        28,
        1
    )

    # ==========================
    # CNN Prediction
    # ==========================

    prediction = model.predict(img_array, verbose=0)

    digit = int(np.argmax(prediction))

    confidence = float(
        np.max(prediction) * 100
    )

    probabilities = (
        prediction[0] * 100
    ).round(2).tolist()

    # ==========================
    # Render Result
    # ==========================

    return render_template(
        "index.html",
        prediction=digit,
        confidence=round(confidence, 2),
        image_file=file.filename,
        probabilities=probabilities,

        original_image="original.png",
        gray_image="gray.png",
        inverted_image="inverted.png",
        resized_image="resized.png"
    )


# ============================================================
# PREDICT DRAWN CANVAS
# ============================================================

@app.route("/predict_canvas", methods=["POST"])
def predict_canvas():

    try:

        # Get JSON data from JavaScript
        data = request.get_json()

        if not data or "image" not in data:
            return jsonify({
                "error": "No canvas image received"
            }), 400

        # ==========================
        # Get Base64 Image
        # ==========================

        image_data = data["image"]

        # Remove:
        # data:image/png;base64,
        if "," in image_data:
            image_data = image_data.split(",", 1)[1]

        # Decode image
        image_bytes = base64.b64decode(image_data)

        # Open image using PIL
        image = Image.open(
            io.BytesIO(image_bytes)
        ).convert("L")

        # ==========================
        # Convert for MNIST
        # ==========================

        # Canvas:
        # black digit + white background

        # MNIST:
        # white digit + black background

        image = ImageOps.invert(image)

        # Resize to 28 x 28
        image = image.resize(
            (28, 28)
        )

        # Convert to NumPy
        img_array = np.array(image)

        # Normalize
        img_array = (
            img_array.astype("float32") / 255.0
        )

        # CNN input shape
        img_array = img_array.reshape(
            1,
            28,
            28,
            1
        )

        # ==========================
        # CNN Prediction
        # ==========================

        prediction = model.predict(
            img_array,
            verbose=0
        )

        digit = int(
            np.argmax(prediction)
        )

        confidence = float(
            np.max(prediction) * 100
        )

        # ==========================
        # Send Result to JavaScript
        # ==========================

        return jsonify({
            "prediction": digit,
            "confidence": round(
                confidence,
                2
            )
        })

    except Exception as e:

        print(
            "Canvas prediction error:",
            str(e)
        )

        return jsonify({
            "error": str(e)
        }), 500


# ==========================
# Run App
# ==========================

if __name__ == "__main__":

    app.run(
        debug=True,
        host="0.0.0.0",
        port=5000
    )