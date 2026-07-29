import math

def predict_eta(worker_lat: float, worker_lng: float, dest_lat: float, dest_lng: float, mode: str = "BIKE"):
    R = 6371.0
    dlat = math.radians(dest_lat - worker_lat)
    dlon = math.radians(dest_lng - worker_lng)
    a = math.sin(dlat / 2)**2 + math.cos(math.radians(worker_lat)) * math.cos(math.radians(dest_lat)) * math.sin(dlon / 2)**2
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
    dist = R * c
    
    # Speed in km/h based on transport mode
    speeds = {
        "WALK": 4.5,
        "CYCLE": 12.0,
        "BIKE": 25.0,
        "CAR": 20.0
    }
    speed = speeds.get(mode.upper(), 25.0)
    
    # Base travel time in minutes
    base_time_mins = (dist / speed) * 60.0
    
    # Add buffer for traffic and lights
    traffic_factor = 1.3
    eta = math.ceil(base_time_mins * traffic_factor) + 3
    
    condition = "Moderate Traffic" if eta > 15 else "Clear Traffic"
    
    return {
        "eta_minutes": max(3, eta),
        "distance_km": round(dist, 2),
        "traffic_condition": condition
    }
