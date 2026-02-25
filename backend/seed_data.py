"""
Seed script to populate MongoDB with sample medicine data.
Run: python seed_data.py
"""

from pymongo import MongoClient
from dotenv import load_dotenv
import os

load_dotenv()

MEDICINES = [
    # ── Pain Relief ──
    {
        "name": "Ibuprofen",
        "generic_name": "Ibuprofen",
        "category": "Pain Relief",
        "symptoms": ["headache", "muscle pain", "joint pain", "fever", "inflammation", "toothache", "back pain"],
        "description": "A nonsteroidal anti-inflammatory drug (NSAID) used to reduce fever and treat pain or inflammation. Commonly used for headaches, toothaches, back pain, arthritis, menstrual cramps.",
        "dosage": "200-400mg every 4-6 hours as needed. Max 1200mg/day without prescription.",
        "side_effects": ["stomach pain", "nausea", "dizziness", "mild heartburn"],
        "contraindications": ["aspirin allergy", "stomach ulcers", "kidney disease"],
        "severity_level": "mild",
        "prescription_required": False
    },
    {
        "name": "Acetaminophen",
        "generic_name": "Paracetamol",
        "category": "Pain Relief",
        "symptoms": ["headache", "fever", "mild pain", "muscle aches", "toothache"],
        "description": "A pain reliever and fever reducer. It is used to treat many conditions such as headache, muscle aches, arthritis, backache, toothaches, colds, and fevers.",
        "dosage": "500-1000mg every 4-6 hours. Max 4000mg/day.",
        "side_effects": ["nausea", "stomach pain", "loss of appetite"],
        "contraindications": ["liver disease", "alcohol use disorder"],
        "severity_level": "mild",
        "prescription_required": False
    },
    {
        "name": "Naproxen",
        "generic_name": "Naproxen Sodium",
        "category": "Pain Relief",
        "symptoms": ["joint pain", "arthritis", "muscle pain", "menstrual cramps", "inflammation", "back pain"],
        "description": "An NSAID that works by reducing hormones that cause inflammation and pain in the body. Provides longer lasting relief compared to ibuprofen.",
        "dosage": "220-550mg twice daily. Max 1100mg/day.",
        "side_effects": ["stomach upset", "drowsiness", "headache", "dizziness"],
        "contraindications": ["aspirin allergy", "heart disease", "pregnancy"],
        "severity_level": "moderate",
        "prescription_required": False
    },
    {
        "name": "Aspirin",
        "generic_name": "Acetylsalicylic Acid",
        "category": "Pain Relief",
        "symptoms": ["headache", "fever", "mild pain", "inflammation", "heart attack prevention"],
        "description": "Used to treat pain, fever, and inflammation. Low doses are also used for heart attack and stroke prevention.",
        "dosage": "325-650mg every 4 hours. Max 4000mg/day.",
        "side_effects": ["stomach irritation", "nausea", "bleeding risk"],
        "contraindications": ["bleeding disorders", "children under 12", "asthma"],
        "severity_level": "mild",
        "prescription_required": False
    },

    # ── Cold & Flu ──
    {
        "name": "DayQuil",
        "generic_name": "Acetaminophen/Dextromethorphan/Phenylephrine",
        "category": "Cold & Flu",
        "symptoms": ["cold", "cough", "fever", "nasal congestion", "sore throat", "headache", "body aches"],
        "description": "Multi-symptom cold and flu relief. Combines a pain reliever, cough suppressant, and nasal decongestant for daytime use.",
        "dosage": "2 capsules every 4 hours. Max 8 capsules/day.",
        "side_effects": ["dizziness", "nausea", "nervousness", "sleeplessness"],
        "contraindications": ["MAO inhibitors", "liver disease", "high blood pressure"],
        "severity_level": "mild",
        "prescription_required": False
    },
    {
        "name": "NyQuil",
        "generic_name": "Acetaminophen/Dextromethorphan/Doxylamine",
        "category": "Cold & Flu",
        "symptoms": ["cold", "cough", "fever", "runny nose", "sneezing", "sore throat", "headache", "insomnia"],
        "description": "Nighttime cold and flu relief. Contains an antihistamine that helps with sleep while treating cold symptoms.",
        "dosage": "30ml every 6 hours. Max 4 doses/day.",
        "side_effects": ["drowsiness", "dizziness", "dry mouth", "nausea"],
        "contraindications": ["MAO inhibitors", "liver disease", "glaucoma"],
        "severity_level": "mild",
        "prescription_required": False
    },
    {
        "name": "Mucinex",
        "generic_name": "Guaifenesin",
        "category": "Cold & Flu",
        "symptoms": ["chest congestion", "cough", "mucus", "bronchitis"],
        "description": "An expectorant that helps loosen mucus and thin bronchial secretions to make coughs more productive.",
        "dosage": "600-1200mg every 12 hours. Max 2400mg/day.",
        "side_effects": ["nausea", "vomiting", "dizziness", "headache"],
        "contraindications": ["chronic cough", "smoking-related cough"],
        "severity_level": "mild",
        "prescription_required": False
    },
    {
        "name": "Tamiflu",
        "generic_name": "Oseltamivir",
        "category": "Cold & Flu",
        "symptoms": ["influenza", "fever", "body aches", "fatigue", "cough", "sore throat"],
        "description": "An antiviral medication used to treat and prevent influenza (flu). Most effective when started within 48 hours of symptom onset.",
        "dosage": "75mg twice daily for 5 days.",
        "side_effects": ["nausea", "vomiting", "headache", "diarrhea"],
        "contraindications": ["severe kidney disease"],
        "severity_level": "moderate",
        "prescription_required": True
    },

    # ── Allergy ──
    {
        "name": "Cetirizine",
        "generic_name": "Cetirizine Hydrochloride",
        "category": "Allergy",
        "symptoms": ["sneezing", "runny nose", "itchy eyes", "hives", "allergic reaction", "hay fever", "watery eyes"],
        "description": "A second-generation antihistamine used to treat allergy symptoms. Less likely to cause drowsiness than first-generation antihistamines.",
        "dosage": "10mg once daily.",
        "side_effects": ["drowsiness", "dry mouth", "fatigue", "headache"],
        "contraindications": ["severe kidney disease", "pregnancy"],
        "severity_level": "mild",
        "prescription_required": False
    },
    {
        "name": "Loratadine",
        "generic_name": "Loratadine",
        "category": "Allergy",
        "symptoms": ["sneezing", "runny nose", "itchy eyes", "hives", "allergic reaction", "skin rash"],
        "description": "A non-drowsy antihistamine for seasonal allergy relief. Provides 24-hour symptom relief.",
        "dosage": "10mg once daily.",
        "side_effects": ["headache", "dry mouth", "fatigue"],
        "contraindications": ["liver disease"],
        "severity_level": "mild",
        "prescription_required": False
    },
    {
        "name": "Diphenhydramine",
        "generic_name": "Diphenhydramine Hydrochloride",
        "category": "Allergy",
        "symptoms": ["allergic reaction", "itching", "hives", "sneezing", "runny nose", "insomnia", "motion sickness"],
        "description": "A first-generation antihistamine used for allergy symptoms, motion sickness, and as a sleep aid. Causes significant drowsiness.",
        "dosage": "25-50mg every 4-6 hours. Max 300mg/day.",
        "side_effects": ["drowsiness", "dry mouth", "dizziness", "blurred vision"],
        "contraindications": ["glaucoma", "urinary retention", "elderly patients"],
        "severity_level": "mild",
        "prescription_required": False
    },
    {
        "name": "Fluticasone Nasal Spray",
        "generic_name": "Fluticasone Propionate",
        "category": "Allergy",
        "symptoms": ["nasal congestion", "sneezing", "runny nose", "itchy nose", "hay fever"],
        "description": "A corticosteroid nasal spray that reduces inflammation in the nasal passages. Provides relief from seasonal and year-round allergies.",
        "dosage": "2 sprays in each nostril once daily.",
        "side_effects": ["nosebleeds", "sore throat", "headache"],
        "contraindications": ["nasal infections", "recent nasal surgery"],
        "severity_level": "mild",
        "prescription_required": False
    },

    # ── Digestive ──
    {
        "name": "Omeprazole",
        "generic_name": "Omeprazole",
        "category": "Digestive",
        "symptoms": ["heartburn", "acid reflux", "stomach ulcer", "gastritis", "indigestion"],
        "description": "A proton pump inhibitor (PPI) that reduces stomach acid production. Used for GERD, ulcers, and other acid-related conditions.",
        "dosage": "20mg once daily before breakfast for 14 days.",
        "side_effects": ["headache", "nausea", "diarrhea", "stomach pain"],
        "contraindications": ["liver disease", "low magnesium"],
        "severity_level": "moderate",
        "prescription_required": False
    },
    {
        "name": "Loperamide",
        "generic_name": "Loperamide Hydrochloride",
        "category": "Digestive",
        "symptoms": ["diarrhea", "loose stools", "stomach cramps", "traveler's diarrhea"],
        "description": "An anti-diarrheal medication that slows gut movement to reduce the frequency of bowel movements and make stool less watery.",
        "dosage": "4mg initially, then 2mg after each loose stool. Max 8mg/day.",
        "side_effects": ["constipation", "dizziness", "nausea", "stomach cramps"],
        "contraindications": ["bloody diarrhea", "bacterial colitis", "children under 2"],
        "severity_level": "mild",
        "prescription_required": False
    },
    {
        "name": "Bismuth Subsalicylate",
        "generic_name": "Bismuth Subsalicylate",
        "category": "Digestive",
        "symptoms": ["nausea", "heartburn", "indigestion", "upset stomach", "diarrhea"],
        "description": "Used for treating nausea, heartburn, indigestion, upset stomach, and diarrhea. Also has antimicrobial properties.",
        "dosage": "524mg every 30-60 minutes as needed. Max 4200mg/day.",
        "side_effects": ["dark stools", "dark tongue", "constipation"],
        "contraindications": ["aspirin allergy", "bleeding disorders", "children with flu"],
        "severity_level": "mild",
        "prescription_required": False
    },
    {
        "name": "Ranitidine",
        "generic_name": "Famotidine",
        "category": "Digestive",
        "symptoms": ["heartburn", "acid reflux", "stomach ulcer", "indigestion", "gastritis"],
        "description": "An H2 blocker that reduces stomach acid production. Used for short-term treatment of ulcers and GERD symptoms.",
        "dosage": "20-40mg twice daily.",
        "side_effects": ["headache", "dizziness", "constipation", "diarrhea"],
        "contraindications": ["kidney disease"],
        "severity_level": "moderate",
        "prescription_required": False
    },

    # ── Cardiovascular ──
    {
        "name": "Lisinopril",
        "generic_name": "Lisinopril",
        "category": "Cardiovascular",
        "symptoms": ["high blood pressure", "heart failure", "chest pain", "hypertension"],
        "description": "An ACE inhibitor used to treat high blood pressure and heart failure. Also used after heart attacks to improve survival.",
        "dosage": "10-40mg once daily.",
        "side_effects": ["dry cough", "dizziness", "headache", "fatigue"],
        "contraindications": ["pregnancy", "angioedema history", "kidney artery stenosis"],
        "severity_level": "severe",
        "prescription_required": True
    },
    {
        "name": "Amlodipine",
        "generic_name": "Amlodipine Besylate",
        "category": "Cardiovascular",
        "symptoms": ["high blood pressure", "chest pain", "angina", "hypertension"],
        "description": "A calcium channel blocker that relaxes blood vessels so blood can flow more easily. Used for high blood pressure and angina.",
        "dosage": "5-10mg once daily.",
        "side_effects": ["swelling", "dizziness", "flushing", "fatigue"],
        "contraindications": ["severe aortic stenosis", "cardiogenic shock"],
        "severity_level": "severe",
        "prescription_required": True
    },
    {
        "name": "Metoprolol",
        "generic_name": "Metoprolol Tartrate",
        "category": "Cardiovascular",
        "symptoms": ["high blood pressure", "chest pain", "rapid heartbeat", "heart failure", "palpitations"],
        "description": "A beta-blocker that affects the heart and circulation. Used to treat high blood pressure, angina, and heart failure.",
        "dosage": "25-100mg twice daily.",
        "side_effects": ["tiredness", "dizziness", "slow heartbeat", "cold hands"],
        "contraindications": ["severe bradycardia", "heart block", "cardiogenic shock"],
        "severity_level": "severe",
        "prescription_required": True
    },
    {
        "name": "Atorvastatin",
        "generic_name": "Atorvastatin Calcium",
        "category": "Cardiovascular",
        "symptoms": ["high cholesterol", "heart disease risk", "high triglycerides"],
        "description": "A statin medication that lowers cholesterol and triglycerides in the blood. Reduces the risk of heart attack and stroke.",
        "dosage": "10-80mg once daily.",
        "side_effects": ["muscle pain", "diarrhea", "joint pain", "nausea"],
        "contraindications": ["liver disease", "pregnancy", "breastfeeding"],
        "severity_level": "moderate",
        "prescription_required": True
    },

    # ── Mental Health ──
    {
        "name": "Sertraline",
        "generic_name": "Sertraline Hydrochloride",
        "category": "Mental Health",
        "symptoms": ["depression", "anxiety", "panic attacks", "OCD", "PTSD", "social anxiety"],
        "description": "A selective serotonin reuptake inhibitor (SSRI) antidepressant. Used to treat depression, anxiety disorders, PTSD, and OCD.",
        "dosage": "50-200mg once daily.",
        "side_effects": ["nausea", "insomnia", "diarrhea", "dizziness", "fatigue"],
        "contraindications": ["MAO inhibitors", "pimozide use"],
        "severity_level": "severe",
        "prescription_required": True
    },
    {
        "name": "Escitalopram",
        "generic_name": "Escitalopram Oxalate",
        "category": "Mental Health",
        "symptoms": ["depression", "anxiety", "generalized anxiety disorder", "panic attacks"],
        "description": "An SSRI used to treat depression and generalized anxiety disorder. Known for fewer side effects compared to other SSRIs.",
        "dosage": "10-20mg once daily.",
        "side_effects": ["nausea", "insomnia", "fatigue", "sexual dysfunction"],
        "contraindications": ["MAO inhibitors", "citalopram allergy"],
        "severity_level": "severe",
        "prescription_required": True
    },
    {
        "name": "Alprazolam",
        "generic_name": "Alprazolam",
        "category": "Mental Health",
        "symptoms": ["anxiety", "panic attacks", "insomnia", "nervousness", "tension"],
        "description": "A benzodiazepine used for short-term management of anxiety and panic disorders. Has a calming effect on the brain and nerves.",
        "dosage": "0.25-0.5mg three times daily.",
        "side_effects": ["drowsiness", "dizziness", "memory problems", "coordination issues"],
        "contraindications": ["glaucoma", "concurrent ketoconazole", "pregnancy"],
        "severity_level": "severe",
        "prescription_required": True
    },

    # ── Respiratory ──
    {
        "name": "Albuterol Inhaler",
        "generic_name": "Albuterol Sulfate",
        "category": "Respiratory",
        "symptoms": ["wheezing", "shortness of breath", "asthma", "bronchospasm", "chest tightness"],
        "description": "A bronchodilator that relaxes muscles in the airways and increases airflow to the lungs. Used for asthma and COPD management.",
        "dosage": "2 inhalations every 4-6 hours as needed.",
        "side_effects": ["tremor", "nervousness", "headache", "rapid heartbeat"],
        "contraindications": ["heart rhythm disorders", "hyperthyroidism"],
        "severity_level": "moderate",
        "prescription_required": True
    },
    {
        "name": "Montelukast",
        "generic_name": "Montelukast Sodium",
        "category": "Respiratory",
        "symptoms": ["asthma", "exercise-induced asthma", "allergic rhinitis", "wheezing", "breathing difficulty"],
        "description": "A leukotriene receptor antagonist used for long-term management of asthma and relief of allergic rhinitis symptoms.",
        "dosage": "10mg once daily in the evening.",
        "side_effects": ["headache", "stomach pain", "fatigue", "mood changes"],
        "contraindications": ["phenylketonuria", "mental health history"],
        "severity_level": "moderate",
        "prescription_required": True
    },

    # ── Skin & Dermatology ──
    {
        "name": "Hydrocortisone Cream",
        "generic_name": "Hydrocortisone",
        "category": "Skin & Dermatology",
        "symptoms": ["skin rash", "itching", "eczema", "dermatitis", "insect bites", "skin irritation"],
        "description": "A mild corticosteroid cream that reduces redness, itching, and swelling from skin conditions. Applied topically.",
        "dosage": "Apply thin layer to affected area 1-4 times daily.",
        "side_effects": ["skin thinning", "burning sensation", "skin discoloration"],
        "contraindications": ["skin infections", "rosacea", "acne"],
        "severity_level": "mild",
        "prescription_required": False
    },
    {
        "name": "Clotrimazole",
        "generic_name": "Clotrimazole",
        "category": "Skin & Dermatology",
        "symptoms": ["fungal infection", "athlete's foot", "ringworm", "jock itch", "skin fungus"],
        "description": "An antifungal medication applied to the skin to treat fungal infections including athlete's foot, ringworm, and jock itch.",
        "dosage": "Apply to affected area twice daily for 2-4 weeks.",
        "side_effects": ["skin irritation", "burning", "stinging", "peeling"],
        "contraindications": ["eye contact", "deep wounds"],
        "severity_level": "mild",
        "prescription_required": False
    },

    # ── Diabetes ──
    {
        "name": "Metformin",
        "generic_name": "Metformin Hydrochloride",
        "category": "Diabetes",
        "symptoms": ["type 2 diabetes", "high blood sugar", "insulin resistance", "prediabetes"],
        "description": "A first-line medication for the treatment of type 2 diabetes. Works by reducing glucose production in the liver and improving insulin sensitivity.",
        "dosage": "500mg twice daily with meals, gradually increased.",
        "side_effects": ["nausea", "diarrhea", "stomach pain", "metallic taste"],
        "contraindications": ["kidney disease", "liver disease", "heart failure"],
        "severity_level": "severe",
        "prescription_required": True
    },
    {
        "name": "Glipizide",
        "generic_name": "Glipizide",
        "category": "Diabetes",
        "symptoms": ["type 2 diabetes", "high blood sugar", "uncontrolled blood glucose"],
        "description": "A sulfonylurea that stimulates the pancreas to produce more insulin. Used when diet and exercise alone cannot control blood sugar.",
        "dosage": "5mg once daily before breakfast.",
        "side_effects": ["low blood sugar", "dizziness", "nausea", "weight gain"],
        "contraindications": ["type 1 diabetes", "diabetic ketoacidosis", "sulfa allergy"],
        "severity_level": "severe",
        "prescription_required": True
    }
]


def seed_database():
    """Populate MongoDB with sample medicine data."""
    mongo_uri = os.getenv('MONGO_URI', 'mongodb://localhost:27017/medicine_recommender')
    client = MongoClient(mongo_uri)
    db = client.get_default_database()

    # Clear existing data
    db.medicines.drop()
    print("Cleared existing medicines collection.")

    # Insert all medicines
    result = db.medicines.insert_many(MEDICINES)
    print(f"Inserted {len(result.inserted_ids)} medicines into the database.")

    # Print summary statistics
    categories = {}
    for med in MEDICINES:
        cat = med['category']
        categories[cat] = categories.get(cat, 0) + 1

    print("\nMedicine categories:")
    for cat, count in sorted(categories.items()):
        print(f"  {cat}: {count}")

    print(f"\nTotal medicines: {len(MEDICINES)}")
    print("Seed data loaded successfully!")

    client.close()


if __name__ == '__main__':
    seed_database()
