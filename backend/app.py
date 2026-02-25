from flask import Flask
from flask_cors import CORS
from pymongo import MongoClient
from dotenv import load_dotenv
import os

load_dotenv()

# MongoDB client
mongo_client = None
db = None


def create_app():
    global mongo_client, db

    app = Flask(__name__)
    app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'dev-secret-key')

    # Enable CORS for React frontend
    CORS(app, resources={r"/api/*": {"origins": "*"}})

    # MongoDB connection
    mongo_uri = os.getenv('MONGO_URI', 'mongodb://localhost:27017/medicine_recommender')
    mongo_client = MongoClient(mongo_uri)
    db = mongo_client.get_default_database()

    # Store db reference in app config
    app.config['db'] = db

    # Register blueprints
    from routes.medicine_routes import medicine_bp
    from routes.user_routes import user_bp

    app.register_blueprint(medicine_bp, url_prefix='/api')
    app.register_blueprint(user_bp, url_prefix='/api')

    @app.route('/')
    def health_check():
        return {'status': 'ok', 'message': 'Medicine Recommender API is running'}

    return app


if __name__ == '__main__':
    app = create_app()
    port = int(os.getenv('FLASK_PORT', 5000))
    app.run(debug=True, port=port)
