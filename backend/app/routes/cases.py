from pathlib import Path
from typing import List
from fastapi import APIRouter, HTTPException, Query
import pandas as pd

from app.model_service import FEATURE_COLUMNS, predict_diagnosis
from app.schemas import CaseRecord, PredictRequest, PredictResponse

router = APIRouter(prefix="/api/v1/cases", tags=["Cases"])

CSV_PATH = Path(__file__).resolve().parents[2] / "breast_cancer_wisconsin_diagnostic.csv"
DF = pd.read_csv(CSV_PATH)


@router.get("/summary")
def get_summary():
    counts = DF["diagnosis"].value_counts().to_dict()
    return {
        "total_records": int(len(DF)),
        "features_count": len(FEATURE_COLUMNS),
        "diagnosis_counts": counts,
    }


@router.get("", response_model=List[CaseRecord])
def list_cases(
    limit: int = Query(20, ge=1, le=200),
    offset: int = Query(0, ge=0),
):
    slice_df = DF.iloc[offset : offset + limit]
    return slice_df.to_dict(orient="records")


@router.get("/{case_id}", response_model=CaseRecord)
def get_case(case_id: int):
    matched = DF[DF["id"] == case_id]
    if matched.empty:
        raise HTTPException(status_code=404, detail="Case not found")
    return matched.iloc[0].to_dict()


@router.post("/predict", response_model=PredictResponse)
def predict_case(req: PredictRequest):
    payload = req.features.model_dump(by_alias=True)
    diagnosis, prob = predict_diagnosis(payload)
    return PredictResponse(
        case_id=req.case_id,
        diagnosis=diagnosis,
        malignant_probability=prob,
    )