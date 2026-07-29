from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any

class PriceEstimateRequest(BaseModel):
    category: str
    urgency: str = "NORMAL"
    distance_km: float = 2.0
    estimated_duration_mins: int = 60
    time_of_day_hour: int = 14

class PriceEstimateResponse(BaseModel):
    suggested_price: float
    min_price: float
    max_price: float
    currency: str = "INR"
    confidence_score: float
    factors: Dict[str, Any]

class TaskClassifyRequest(BaseModel):
    title: str
    description: str

class TaskClassifyResponse(BaseModel):
    category: str
    difficulty: str
    estimated_duration_mins: int
    suggested_skills: List[str]
    confidence_score: float

class WorkerMatchRequest(BaseModel):
    task_category: str
    task_lat: float
    task_lng: float
    urgency: str = "NORMAL"
    workers: List[Dict[str, Any]]

class MatchScore(BaseModel):
    worker_id: int
    match_score: float
    distance_km: float
    recommended_reason: str

class WorkerMatchResponse(BaseModel):
    matches: List[MatchScore]

class ETAPredictRequest(BaseModel):
    worker_lat: float
    worker_lng: float
    destination_lat: float
    destination_lng: float
    transport_mode: str = "BIKE"

class ETAPredictResponse(BaseModel):
    eta_minutes: int
    distance_km: float
    traffic_condition: str

class FraudDetectRequest(BaseModel):
    user_id: int
    task_title: str
    offered_price: float
    location_lat: float
    location_lng: float
    user_history_task_count: int = 5

class FraudDetectResponse(BaseModel):
    is_suspicious: bool
    risk_score: int  # 0 to 100
    flags: List[str]
    recommendation: str

class AnalyzeTaskRequest(BaseModel):
    title: str
    description: Optional[str] = ""
    category: Optional[str] = "OTHER"
    urgency: Optional[str] = "NORMAL"
    latitude: Optional[float] = 19.0760
    longitude: Optional[float] = 72.8777

