KEYWORDS = {
    "MEDICINE": ["medicine", "tablet", "pharmacy", "doctor", "prescription", "chemist", "syrup"],
    "GROCERY": ["grocery", "vegetable", "fruit", "milk", "supermarket", "store", "ration", "bread"],
    "CLEANING": ["clean", "dust", "sweep", "mop", "wash", "housekeeping", "sanitizer", "maid"],
    "COOKING": ["cook", "food", "meal", "kitchen", "dinner", "lunch", "breakfast", "roti", "dish"],
    "HOSPITAL": ["hospital", "clinic", "wheelchair", "checkup", "patient", "nursing", "escort"],
    "BILLS": ["bill", "electricity", "water", "recharge", "bank", "challan", "deposit"],
    "QUEUE": ["queue", "line", "token", "stand in line", "waiting", "counter"],
    "PET": ["pet", "dog", "cat", "walk", "veterinary", "vet", "feed"],
    "LUGGAGE": ["luggage", "bag", "carry", "shift", "heavy", "parcel", "courier"],
    "ELDERLY": ["elderly", "companion", "walk", "senior", "assistance", "old age", "talk"]
}

def classify_task(title: str, description: str):
    text = (title + " " + description).lower()
    
    scores = {}
    for category, words in KEYWORDS.items():
        score = sum(1 for w in words if w in text)
        if score > 0:
            scores[category] = score
            
    if not scores:
        detected_category = "OTHER"
        confidence = 0.60
    else:
        detected_category = max(scores, key=scores.get)
        confidence = min(0.95, 0.70 + 0.10 * scores[detected_category])
        
    length = len(text)
    if "urgent" in text or "emergency" in text or "heavy" in text:
        difficulty = "HIGH"
        est_mins = 90
    elif length > 150:
        difficulty = "MEDIUM"
        est_mins = 60
    else:
        difficulty = "EASY"
        est_mins = 45
        
    skills = [detected_category.capitalize() + " Assistance", "Local Navigation", "Communication"]
    
    return {
        "category": detected_category,
        "difficulty": difficulty,
        "estimated_duration_mins": est_mins,
        "suggested_skills": skills,
        "confidence_score": round(confidence, 2)
    }
