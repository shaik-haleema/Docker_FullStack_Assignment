
from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route("/")
def home():
    return "Flask Backend is running!"

@app.route("/submit", methods=["POST"])
def submit():
    data = request.get_json()

    item_name = data.get("itemName")
    item_description = data.get("itemDescription")

    print("Item Name:", item_name)
    print("Item Description:", item_description)

    return jsonify({
        "message": "To-Do item submitted successfully!",
        "itemName": item_name,
        "itemDescription": item_description
    })

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=False)
