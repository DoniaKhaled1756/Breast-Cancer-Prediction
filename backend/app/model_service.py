from pathlib import Path
from typing import Any, Dict, List, Tuple
import joblib
import pandas as pd


class BreastCancerModelService:
    def __init__(self, model_path: str = "model_artifact.joblib") -> None:
        self.model_path = Path(model_path)
        self.artifact = joblib.load(self.model_path)
        self.model = self.artifact["model"]
        self.feature_names: List[str] = self.artifact["feature_names"]
        self.target_names: List[str] = self.artifact.get(
            "target_names", ["Benign", "Malignant"]
        )

    def predict(self, payload: Any) -> Tuple[str, float]:
        features: Dict[str, float] = (
            payload if isinstance(payload, dict) else payload.model_dump()
        )
        if "features" in features and isinstance(features["features"], dict):
            features = features["features"]

        ordered_row = {name: features[name] for name in self.feature_names}
        df = pd.DataFrame([ordered_row])

        prediction_idx = int(self.model.predict(df)[0])
        probabilities = self.model.predict_proba(df)[0]

        diagnosis = self.target_names[prediction_idx].lower()
        prob = round(float(probabilities[prediction_idx]), 4)
        return diagnosis, prob


model_service = BreastCancerModelService()
FEATURE_COLUMNS: List[str] = model_service.feature_names
predict_diagnosis = model_service.predict