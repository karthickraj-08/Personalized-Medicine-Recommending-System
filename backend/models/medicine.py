from bson import ObjectId
from datetime import datetime


def create_medicine(db, medicine_data):
    """Insert a new medicine document into MongoDB."""
    medicine = {
        'name': medicine_data['name'],
        'generic_name': medicine_data.get('generic_name', ''),
        'category': medicine_data['category'],
        'symptoms': medicine_data['symptoms'],  # list of symptom strings
        'description': medicine_data.get('description', ''),
        'dosage': medicine_data.get('dosage', ''),
        'side_effects': medicine_data.get('side_effects', []),
        'contraindications': medicine_data.get('contraindications', []),
        'severity_level': medicine_data.get('severity_level', 'mild'),  # mild, moderate, severe
        'prescription_required': medicine_data.get('prescription_required', False),
        'image_url': medicine_data.get('image_url', ''),
        'created_at': datetime.utcnow()
    }
    result = db.medicines.insert_one(medicine)
    medicine['_id'] = str(result.inserted_id)
    return medicine


def get_all_medicines(db):
    """Get all medicines from the database."""
    medicines = list(db.medicines.find())
    for m in medicines:
        m['_id'] = str(m['_id'])
    return medicines


def get_medicine_by_id(db, medicine_id):
    """Get a single medicine by its ID."""
    try:
        medicine = db.medicines.find_one({'_id': ObjectId(medicine_id)})
        if medicine:
            medicine['_id'] = str(medicine['_id'])
        return medicine
    except Exception:
        return None


def get_all_symptoms(db):
    """Get all unique symptoms from the medicines collection."""
    pipeline = [
        {'$unwind': '$symptoms'},
        {'$group': {'_id': '$symptoms'}},
        {'$sort': {'_id': 1}}
    ]
    result = list(db.medicines.aggregate(pipeline))
    return [r['_id'] for r in result]


def get_medicines_by_category(db, category):
    """Get all medicines in a specific category."""
    medicines = list(db.medicines.find({'category': category}))
    for m in medicines:
        m['_id'] = str(m['_id'])
    return medicines


def get_all_categories(db):
    """Get all unique medicine categories."""
    return db.medicines.distinct('category')
