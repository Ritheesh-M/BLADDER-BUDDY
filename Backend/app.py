from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/")
def home():
    return jsonify({"message": "Welcome to BLADDER BUDDY Backend"})

# Cycles endpoint
@app.route("/cycles", methods=["GET"])
def get_cycles():
    cycles = [
        {"id": 1, "date": "2026-06-01", "status": "completed"},
        {"id": 2, "date": "2026-06-15", "status": "upcoming"}
    ]
    return jsonify(cycles)

# Cycle history endpoint
@app.route("/api/cycle/history", methods=["GET"])
def cycle_history():
    history = [
        {"id": 1, "date": "2026-05-01", "status": "completed"},
        {"id": 2, "date": "2026-05-15", "status": "completed"}
    ]
    return jsonify(history)

# Optional: allow adding new cycles
@app.route("/cycles", methods=["POST"])
def add_cycle():
    data = request.json
    return jsonify({"message": "Cycle added successfully", "data": data}), 201

if __name__ == "__main__":
    # IMPORTANT: host="0.0.0.0" lets React (on 192.168.1.6:3000) connect
    app.run(host="0.0.0.0", port=5000, debug=True)



