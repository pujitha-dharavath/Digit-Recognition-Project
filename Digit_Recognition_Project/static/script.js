const canvas = document.getElementById("digitCanvas");

if (canvas) {

    const ctx = canvas.getContext("2d");

    let drawing = false;

    // -----------------------------
    // Canvas setup
    // -----------------------------

    function setupCanvas() {

        ctx.fillStyle = "white";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.strokeStyle = "black";
        ctx.lineWidth = 15;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
    }

    setupCanvas();


    // -----------------------------
    // Get mouse position
    // -----------------------------

    function getMousePosition(e) {

        const rect = canvas.getBoundingClientRect();

        return {
            x: (e.clientX - rect.left) *
               (canvas.width / rect.width),

            y: (e.clientY - rect.top) *
               (canvas.height / rect.height)
        };
    }


    // -----------------------------
    // Start drawing
    // -----------------------------

    canvas.addEventListener("mousedown", function(e) {

        e.preventDefault();

        drawing = true;

        const pos = getMousePosition(e);

        ctx.beginPath();
        ctx.moveTo(pos.x, pos.y);

    });


    // -----------------------------
    // Draw
    // -----------------------------

    canvas.addEventListener("mousemove", function(e) {

        e.preventDefault();

        if (!drawing) {
            return;
        }

        const pos = getMousePosition(e);

        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(pos.x, pos.y);

    });


    // -----------------------------
    // Stop drawing
    // -----------------------------

    canvas.addEventListener("mouseup", function(e) {

        e.preventDefault();

        drawing = false;

        ctx.beginPath();

    });


    canvas.addEventListener("mouseleave", function() {

        drawing = false;

        ctx.beginPath();

    });


    // -----------------------------
    // Touch support
    // -----------------------------

    canvas.addEventListener("touchstart", function(e) {

        e.preventDefault();

        drawing = true;

        const touch = e.touches[0];

        const rect = canvas.getBoundingClientRect();

        const x = (touch.clientX - rect.left) *
                  (canvas.width / rect.width);

        const y = (touch.clientY - rect.top) *
                  (canvas.height / rect.height);

        ctx.beginPath();
        ctx.moveTo(x, y);

    });


    canvas.addEventListener("touchmove", function(e) {

        e.preventDefault();

        if (!drawing) {
            return;
        }

        const touch = e.touches[0];

        const rect = canvas.getBoundingClientRect();

        const x = (touch.clientX - rect.left) *
                  (canvas.width / rect.width);

        const y = (touch.clientY - rect.top) *
                  (canvas.height / rect.height);

        ctx.lineTo(x, y);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(x, y);

    });


    canvas.addEventListener("touchend", function(e) {

        e.preventDefault();

        drawing = false;

        ctx.beginPath();

    });


    // -----------------------------
    // CLEAR CANVAS
    // -----------------------------

    window.clearCanvas = function() {

        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

        setupCanvas();

        const result =
            document.getElementById("canvas-result");

        if (result) {
            result.style.display = "none";
        }

        const digit =
            document.getElementById("canvas-digit");

        if (digit) {
            digit.textContent = "-";
        }

        const confidence =
            document.getElementById("canvas-confidence");

        if (confidence) {
            confidence.textContent =
                "Confidence : 0%";
        }

        console.log("Canvas cleared");

    };


    // -----------------------------
    // PREDICT CANVAS
    // -----------------------------

    window.predictCanvas = function() {

        console.log("Predict button clicked");

        const imageData =
            canvas.toDataURL("image/png");

        fetch("/predict_canvas", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                image: imageData
            })

        })

        .then(response => {

            if (!response.ok) {
                throw new Error(
                    "Server error: " +
                    response.status
                );
            }

            return response.json();

        })

        .then(data => {

            console.log(
                "Prediction:",
                data
            );

            const result =
                document.getElementById(
                    "canvas-result"
                );

            const digit =
                document.getElementById(
                    "canvas-digit"
                );

            const confidence =
                document.getElementById(
                    "canvas-confidence"
                );

            if (data.error) {

                alert(data.error);
                return;

            }

            if (result) {
                result.style.display = "block";
            }

            if (digit) {
                digit.textContent =
                    data.prediction;
            }

            if (confidence) {
                confidence.textContent =
                    "Confidence : " +
                    data.confidence +
                    "%";
            }

        })

        .catch(error => {

            console.error(
                "Prediction error:",
                error
            );

            alert(
                "Prediction failed. " +
                "Check the Flask terminal."
            );

        });

    };


    console.log(
        "Canvas JavaScript loaded successfully"
    );

}