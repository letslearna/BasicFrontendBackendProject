import os
from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS

@app.route('/api/data', methods=['GET'])
def get_data():
    python_version = os.getenv("PYTHON_VERSION", "Unknown")
    return jsonify({"message": f"Hello from the Flask backend running on Python Version: {python_version}"})

if __name__ == '__main__':
    app.run(host="0.0.0.0", port=5000)