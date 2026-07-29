import math

BASE_RATES = {
    "GROCERY": 150.0,
    "MEDICINE": 120.0,
    "CLEANING": 350.0,
    "COOKING": 400.0,
    "HOSPITAL": 300.0,
    "BILLS": 100.0,
    "QUEUE": 200.0,
    "PET": 250.0,
    "LUGGAGE": 200.0,
    "DOCUMENT": 150.0,
    "ELDERLY": 300.0,
    "OTHER": 200.0
}

URGENCY_MULTIPLIERS = {
    "LOW": 0.9,
    "NORMAL": 1.0,
    "URGENT": 1.35,
    "EMERGENCY": 1.8
}

def estimate_price(category: str, urgency: str, distance_km: float, duration_mins: int, hour: int):
    base = BASE_RATES.get(category.upper(), 200.0)
    urgency_mult = URGENCY_MULTIPLIERS.get(urgency.upper(), 1.0)
    
    # Distance surcharge (₹15 per km after first 2km)
    dist_fee = max(0.0, distance_km - 2.0) * 15.0
    
    # Duration factor (baseline 60 mins)
    duration_mult = max(0.5, duration_mins / 60.0)
    
    # Peak hour surge (8-10 AM, 6-9 PM)
    surge = 1.25 if (8 <= hour <= 10 or 18 <= hour <= 21) else 1.0
    
    suggested = math.ceil((base * duration_mult + dist_fee) * urgency_mult * surge)
    min_price = math.floor(suggested * 0.85)
    max_price = math.ceil(suggested * 1.3)
    
    return {
        "suggested_price": float(suggested),
        "min_price": float(min_price),
        "max_price": float(max_price),
        "currency": "INR",
        "confidence_score": 0.92,
        "factors": {
            "base_rate": base,
            "urgency_multiplier": urgency_mult,
            "distance_fee": dist_fee,
            "peak_surge": surge
        }
    }
