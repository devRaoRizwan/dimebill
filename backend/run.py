from flask import Flask
from flask_cors import CORS


app = Flask(__name__)

CORS(app , resources={r"/api/*": {"origins": "http://localhost:5173"}})

@app.route('/api/health' , methods=['GET'])
def health_check():
    return {
        "status": "success",
        "message": "API is running smoothly"
        }

if __name__ == '__main__':
    app.run(debug=True , port=5000)