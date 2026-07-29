from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from schemas.ai_schemas import (
    PriceEstimateRequest, PriceEstimateResponse,
    TaskClassifyRequest, TaskClassifyResponse,
    WorkerMatchRequest, WorkerMatchResponse,
    ETAPredictRequest, ETAPredictResponse,
    FraudDetectRequest, FraudDetectResponse,
    AnalyzeTaskRequest
)
from models.price_estimator import estimate_price
from models.task_classifier import classify_task
from models.worker_matcher import match_workers
from models.eta_predictor import predict_eta
from models.fraud_detector import detect_fraud

app = FastAPI(
    title="WorkNear AI Service",
    description="Microservice for task pricing, worker matching, classification, ETA & fraud detection",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health_check():
    return {"status": "UP", "service": "WorkNear AI Microservice", "version": "1.0.0"}

@app.post("/ai/estimate-price", response_model=PriceEstimateResponse)
def api_estimate_price(req: PriceEstimateRequest):
    res = estimate_price(req.category, req.urgency, req.distance_km, req.estimated_duration_mins, req.time_of_day_hour)
    return res

@app.post("/ai/classify-task", response_model=TaskClassifyResponse)
def api_classify_task(req: TaskClassifyRequest):
    res = classify_task(req.title, req.description)
    return res

@app.post("/ai/match-workers", response_model=WorkerMatchResponse)
def api_match_workers(req: WorkerMatchRequest):
    res = match_workers(req.task_category, req.task_lat, req.task_lng, req.urgency, req.workers)
    return res

@app.post("/ai/predict-eta", response_model=ETAPredictResponse)
def api_predict_eta(req: ETAPredictRequest):
    res = predict_eta(req.worker_lat, req.worker_lng, req.destination_lat, req.destination_lng, req.transport_mode)
    return res

@app.post("/ai/detect-fraud", response_model=FraudDetectResponse)
def api_detect_fraud(req: FraudDetectRequest):
    res = detect_fraud(req.user_id, req.task_title, req.offered_price, req.location_lat, req.location_lng, req.user_history_task_count)
    return res

@app.post("/ai/analyze")
def api_analyze_task(req: AnalyzeTaskRequest):
    classification = classify_task(req.title, req.description or "")
    cat = req.category if req.category and req.category != "OTHER" else classification["category"]
    pricing = estimate_price(cat, req.urgency or "NORMAL")
    return {
        "suggestedPrice": pricing["suggested_price"],
        "minPrice": pricing["min_price"],
        "maxPrice": pricing["max_price"],
        "category": cat,
        "difficulty": classification["difficulty"],
        "estimatedTime": classification["estimated_duration_mins"],
        "confidence": pricing["confidence_score"],
        "fraudScore": 5
    }

