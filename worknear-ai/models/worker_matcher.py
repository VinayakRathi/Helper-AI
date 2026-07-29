import math

def haversine(lat1, lon1, lat2, lon2):
    R = 6371.0 # Earth radius in km
    dlat = math.radians(lat2 - lat1)
    dlon = math.radians(lon2 - lon1)
    a = math.sin(dlat / 2)**2 + math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) * math.sin(dlon / 2)**2
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
    return R * c

def match_workers(task_category: str, task_lat: float, task_lng: float, urgency: str, workers: list):
    matched = []
    
    for w in workers:
        w_id = w.get("id", 0)
        w_lat = float(w.get("latitude", task_lat))
        w_lng = float(w.get("longitude", task_lng))
        rating = float(w.get("rating", 4.0))
        completed = int(w.get("completed_tasks", 10))
        skills = w.get("skills", [])
        
        dist = haversine(task_lat, task_lng, w_lat, w_lng)
        
        # Distance score (closer = higher)
        dist_score = max(0.0, 100.0 - (dist * 15.0))
        
        # Rating score (out of 100)
        rating_score = (rating / 5.0) * 100.0
        
        # Skill match score
        has_skill = any(task_category.lower() in str(s).lower() for s in skills)
        skill_score = 100.0 if has_skill else 60.0
        
        # Experience bonus
        exp_score = min(100.0, completed * 2.0)
        
        # Total weighted score
        total_score = (dist_score * 0.45) + (rating_score * 0.25) + (skill_score * 0.20) + (exp_score * 0.10)
        
        reason = f"Located {dist:.1f}km away"
        if rating >= 4.5:
            reason += " • Top Rated Helper"
        if has_skill:
            reason += " • Skill match"
            
        matched.append({
            "worker_id": w_id,
            "match_score": round(total_score, 1),
            "distance_km": round(dist, 2),
            "recommended_reason": reason
        })
        
    matched.sort(key=lambda x: x["match_score"], reverse=True)
    return {"matches": matched}
