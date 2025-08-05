from flask import Flask, request, jsonify
import random
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Dummy movie data (genre bhi included)
movies = [
    {"title": "3 Idiots", "img": "https://encrypted-tbn0.gstatic.com/images?q=tbn%3AANd9GcQYC7w2Kb4gmhIOYExY0EuMcACddLYmvtTOjg&usqp=CAU", "genre": "Comedy"},
    {"title": "Dangal", "img": "https://encrypted-tbn0.gstatic.com/images?q=tbn%3AANd9GcTNFpwjQ23O-_Awewibvlu7ExPkHG99zTzodQ&usqp=CAU", "genre": "Sports"},
    {"title": "Sholey", "img": "https://encrypted-tbn0.gstatic.com/images?q=tbn%3AANd9GcQf_xYZN9tUcBJIbbfPFI7N7xxyzYlMhCEPLg&usqp=CAU", "genre": "Action"},
    {"title": "Chhichhore", "img": "https://encrypted-tbn0.gstatic.com/images?q=tbn%3AANd9GcShcNz6IO0k7UFN8qiZUhNpJqMaNLiPjaUv7A&usqp=CAU", "genre": "Drama"},
    {"title": "Final Destination", "img": "https://encrypted-tbn0.gstatic.com/images?q=tbn%3AANd9GcSpJ0EgKz15eTTtFlaAAmGlm9JoujqR3lONqw&usqp=CAU", "genre": "Adventure"},
    # ... aur movies add kar sakte hain
]

@app.route('/recommend', methods=['POST'])
def recommend():
    user_input = request.json.get('search', '').strip().lower()
    # Content-based filtering: title ya genre match
    if user_input:
        filtered = [
            m for m in movies
            if user_input in m['title'].lower() or user_input in m['genre'].lower()
        ]
        # Agar filtered empty hai to random recommend karo
        recommended = filtered if filtered else random.sample(movies, min(5, len(movies)))
    else:
        recommended = random.sample(movies, min(5, len(movies)))
    return jsonify(recommended)

if __name__ == '__main__':
    app.run(debug=True)