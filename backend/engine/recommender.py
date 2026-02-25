"""
Medicine Recommendation Engine
Uses TF-IDF vectorization and cosine similarity to match user symptoms
against medicine symptom profiles and return ranked recommendations.
"""

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import numpy as np


class MedicineRecommender:
    def __init__(self):
        self.vectorizer = TfidfVectorizer(
            lowercase=True,
            stop_words='english',
            ngram_range=(1, 2)
        )
        self.medicine_vectors = None
        self.medicines = []

    def fit(self, medicines):
        """
        Build the TF-IDF model from the medicine database.
        Each medicine's symptoms are concatenated into a single text document.
        """
        self.medicines = medicines
        if not medicines:
            return

        # Create symptom text documents for each medicine
        symptom_docs = []
        for med in medicines:
            symptoms_text = ' '.join(med.get('symptoms', []))
            # Add category as an additional signal
            category = med.get('category', '')
            doc = f"{symptoms_text} {category}"
            symptom_docs.append(doc)

        # Fit and transform medicine symptom profiles
        self.medicine_vectors = self.vectorizer.fit_transform(symptom_docs)

    def recommend(self, user_symptoms, top_n=10, category_filter=None, severity_filter=None):
        """
        Given a list of user symptoms, return ranked medicine recommendations.
        
        Args:
            user_symptoms: list of symptom strings reported by the user
            top_n: number of top recommendations to return
            category_filter: optional category to filter by
            severity_filter: optional severity level filter (mild, moderate, severe)
        
        Returns:
            list of dicts with medicine info and confidence scores
        """
        if not self.medicines or self.medicine_vectors is None:
            return []

        # Transform user symptoms into TF-IDF vector
        user_text = ' '.join(user_symptoms)
        user_vector = self.vectorizer.transform([user_text])

        # Compute cosine similarity between user symptoms and all medicines
        similarities = cosine_similarity(user_vector, self.medicine_vectors).flatten()

        # Also compute a direct symptom overlap score for better matching
        overlap_scores = []
        user_symptoms_lower = set(s.lower().strip() for s in user_symptoms)

        for med in self.medicines:
            med_symptoms = set(s.lower().strip() for s in med.get('symptoms', []))
            if len(med_symptoms) == 0:
                overlap_scores.append(0.0)
            else:
                overlap = len(user_symptoms_lower & med_symptoms)
                overlap_score = overlap / max(len(user_symptoms_lower), 1)
                overlap_scores.append(overlap_score)

        overlap_scores = np.array(overlap_scores)

        # Combine cosine similarity (60%) with direct overlap (40%) for better results
        combined_scores = 0.6 * similarities + 0.4 * overlap_scores

        # Get indices sorted by combined score (descending)
        ranked_indices = np.argsort(combined_scores)[::-1]

        recommendations = []
        for idx in ranked_indices:
            score = float(combined_scores[idx])
            if score <= 0:
                continue

            med = self.medicines[idx]

            # Apply filters
            if category_filter and med.get('category', '').lower() != category_filter.lower():
                continue
            if severity_filter and med.get('severity_level', '').lower() != severity_filter.lower():
                continue

            # Calculate matched symptoms
            med_symptoms = set(s.lower().strip() for s in med.get('symptoms', []))
            matched = list(user_symptoms_lower & med_symptoms)

            recommendations.append({
                '_id': str(med.get('_id', '')),
                'name': med['name'],
                'generic_name': med.get('generic_name', ''),
                'category': med.get('category', ''),
                'description': med.get('description', ''),
                'dosage': med.get('dosage', ''),
                'side_effects': med.get('side_effects', []),
                'contraindications': med.get('contraindications', []),
                'severity_level': med.get('severity_level', 'mild'),
                'prescription_required': med.get('prescription_required', False),
                'confidence_score': round(score * 100, 1),  # percentage
                'matched_symptoms': matched,
                'all_symptoms': med.get('symptoms', [])
            })

            if len(recommendations) >= top_n:
                break

        return recommendations


# Singleton instance
_recommender = MedicineRecommender()


def get_recommender():
    """Get the singleton recommender instance."""
    return _recommender


def initialize_recommender(db):
    """Initialize the recommender with medicines from the database."""
    medicines = list(db.medicines.find())
    _recommender.fit(medicines)
    return _recommender
