from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "NIDS Enterprise Backend"
    API_V1_STR: str = "/api/v1"
    SQLALCHEMY_DATABASE_URI: str = "sqlite:///./nids_telemetry.db"
    
    # ML Model Configs
    MODEL_PATH: str = "ml_pipeline/artifacts/nids_model.joblib"
    PREPROCESSOR_PATH: str = "ml_pipeline/artifacts/preprocessor.joblib"

    class Config:
        case_sensitive = True

settings = Settings()
