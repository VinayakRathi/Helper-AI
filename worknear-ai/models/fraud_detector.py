def detect_fraud(user_id: int, title: str, offered_price: float, lat: float, lng: float, task_count: int):
    flags = []
    risk_score = 0
    
    # Unusually high or low price
    if offered_price > 10000:
        flags.append("Unusually high payment amount (> ₹10,000)")
        risk_score += 45
    elif offered_price < 50:
        flags.append("Suspiciously low price (< ₹50)")
        risk_score += 20
        
    # Suspicious keywords in title
    suspicious_terms = ["bitcoin", "crypto", "transfer money", "otp", "bank detail", "password", "cash advance"]
    for term in suspicious_terms:
        if term in title.lower():
            flags.append(f"Contains prohibited financial term: '{term}'")
            risk_score += 50
            
    # New user posting high value task
    if task_count == 0 and offered_price > 2000:
        flags.append("First-time user posting high-value task")
        risk_score += 25
        
    is_suspicious = risk_score >= 40
    recommendation = "FLAG_FOR_REVIEW" if is_suspicious else "APPROVED"
    
    return {
        "is_suspicious": is_suspicious,
        "risk_score": min(100, risk_score),
        "flags": flags,
        "recommendation": recommendation
    }
