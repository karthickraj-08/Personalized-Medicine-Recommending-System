from flask import Blueprint, request, jsonify, current_app
from models.user import (
    create_user, get_user_by_id, get_user_by_email,
    add_to_history, get_user_history
)

user_bp = Blueprint('user', __name__)


@user_bp.route('/users', methods=['POST'])
def register_user():
    """Create a new user or return existing user by email."""
    db = current_app.config['db']
    data = request.get_json()

    if not data or 'name' not in data or 'email' not in data:
        return jsonify({
            'success': False,
            'error': 'Name and email are required'
        }), 400

    # Check if user already exists
    existing = get_user_by_email(db, data['email'])
    if existing:
        return jsonify({'success': True, 'data': existing, 'message': 'User already exists'})

    user = create_user(db, data)
    return jsonify({'success': True, 'data': user, 'message': 'User created'}), 201


@user_bp.route('/users/<user_id>', methods=['GET'])
def get_user(user_id):
    """Get user profile by ID."""
    db = current_app.config['db']
    user = get_user_by_id(db, user_id)

    if not user:
        return jsonify({'success': False, 'error': 'User not found'}), 404

    return jsonify({'success': True, 'data': user})


@user_bp.route('/users/<user_id>/history', methods=['GET'])
def user_history(user_id):
    """Get a user's recommendation history."""
    db = current_app.config['db']
    history = get_user_history(db, user_id)

    return jsonify({
        'success': True,
        'data': history,
        'count': len(history)
    })


@user_bp.route('/users/<user_id>/history', methods=['POST'])
def save_history(user_id):
    """Save a recommendation result to user's history."""
    db = current_app.config['db']
    data = request.get_json()

    if not data or 'symptoms' not in data or 'recommendations' not in data:
        return jsonify({
            'success': False,
            'error': 'Symptoms and recommendations are required'
        }), 400

    entry = add_to_history(db, user_id, data)
    return jsonify({'success': True, 'data': entry, 'message': 'History saved'})
