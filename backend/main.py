from fastapi import FastAPI
from fastapi import APIRouter
from app.schemas import PredictRequest
from app.model_service import model_service
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from app.routes.cases import router as cases_router
import uvicorn

app = FastAPI(title="Breast Cancer Diagnostic API", version="1.0.0")
router = APIRouter(prefix="/api/v1/cases", tags=["Cases"])



app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health():
    return {"status": "ok"}

@router.post("/predict")
def predict_case(payload: PredictRequest):
    result = model_service.predict(payload.features)
    return result

app.include_router(cases_router)
app.mount("/", StaticFiles(directory="static", html=True), name="static")

if __name__ == "__main__":
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)