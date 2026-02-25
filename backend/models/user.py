from bson import ObjectId
from datetime import datetime


def create_user(db, user_data):
    """Create a new user document."""
    user = {
        'name': user_data['name'],
        'email': user_data['email'],
        'search_history': [],
        'created_at': datetime.utcnow()
    }
    result = db.users.insert_one(user)
    user['_id'] = str(result.inserted_id)
    return user


def get_user_by_id(db, user_id):
    """Get a user by ID."""
    try:
        user = db.users.find_one({'_id': ObjectId(user_id)})
        if user:
            user['_id'] = str(user['_id'])
        return user
    except Exception:
        return None


def get_user_by_email(db, email):
    """Get a user by email."""
    user = db.users.find_one({'email': email})
    if user:
        user['_id'] = str(user['_id'])
    return user


def add_to_history(db, user_id, history_entry):
    """Add a recommendation result to user's search history."""
    entry = {
        'symptoms': history_entry['symptoms'],
        'recommendations': history_entry['recommendations'],
        'timestamp': datetime.utcnow()
    }
    db.users.update_one(
        {'_id': ObjectId(user_id)},
        {'$push': {'search_history': entry}}
    )
    return entry


def get_user_history(db, user_id):
    """Get a user's search history."""
    user = get_user_by_id(db, user_id)
    if user:
        return user.get('search_history', [])
    return []
