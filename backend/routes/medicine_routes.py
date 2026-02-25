from flask import Blueprint, request, jsonify, current_app
from models.medicine import (
    get_all_medicines, get_medicine_by_id, get_all_symptoms,
    get_medicines_by_category, get_all_categories
)
from engine.recommender import initialize_recommender, get_recommender

medicine_bp = Blueprint('medicine', __name__)


@medicine_bp.route('/medicines', methods=['GET'])
def list_medicines():
    """Get all medicines, optionally filtered by category."""
    db = current_app.config['db']
    category = request.args.get('category')

    if category:
        medicines = get_medicines_by_category(db, category)
    else:
        medicines = get_all_medicines(db)

    return jsonify({
        'success': True,
        'data': medicines,
        'count': len(medicines)
    })


@medicine_bp.route('/medicines/<medicine_id>', methods=['GET'])
def get_medicine(medicine_id):
    """Get a single medicine by ID."""
    db = current_app.config['db']
    medicine = get_medicine_by_id(db, medicine_id)

    if not medicine:
        return jsonify({'success': False, 'error': 'Medicine not found'}), 404

    return jsonify({'success': True, 'data': medicine})


@medicine_bp.route('/symptoms', methods=['GET'])
def list_symptoms():
    """Get all unique symptoms from the database."""
    db = current_app.config['db']
    symptoms = get_all_symptoms(db)
    return jsonify({
        'success': True,
        'data': symptoms,
        'count': len(symptoms)
    })


@medicine_bp.route('/categories', methods=['GET'])
def list_categories():
    """Get all medicine categories."""
    db = current_app.config['db']
    categories = get_all_categories(db)
    return jsonify({
        'success': True,
        'data': categories,
        'count': len(categories)
    })


@medicine_bp.route('/recommend', methods=['POST'])
def recommend():
    """
    Get medicine recommendations based on symptoms.
    
    Request body:
    {
        "symptoms": ["headache", "fever", "body pain"],
        "category": "optional filter",
        "severity": "optional: mild|moderate|severe",
        "top_n": 10
    }
    """
    db = current_app.config['db']
    data = request.get_json()

    if not data or 'symptoms' not in data:
        return jsonify({
            'success': False,
            'error': 'Please provide symptoms in the request body'
        }), 400

    symptoms = data['symptoms']
    if not isinstance(symptoms, list) or len(symptoms) == 0:
        return jsonify({
            'success': False,
            'error': 'Symptoms must be a non-empty array'
        }), 400

    # Initialize/refresh the recommender with current data
    recommender = initialize_recommender(db)

    # Get recommendations
    top_n = data.get('top_n', 10)
    category_filter = data.get('category')
    severity_filter = data.get('severity')

    recommendations = recommender.recommend(
        user_symptoms=symptoms,
        top_n=top_n,
        category_filter=category_filter,
        severity_filter=severity_filter
    )

    return jsonify({
        'success': True,
        'data': recommendations,
        'count': len(recommendations),
        'query': {
            'symptoms': symptoms,
            'category': category_filter,
            'severity': severity_filter
        }
    })
