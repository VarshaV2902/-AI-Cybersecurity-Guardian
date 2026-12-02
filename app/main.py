from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from app.llm import analyze_with_ai


app = FastAPI(
    title="AI Cybersecurity Guardian",
    description="An Agentic AI assistant for cybersecurity threat analysis",
    version="1.0.0"
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class InvestigationRequest(BaseModel):

    message: str = Field(
        min_length=5,
        max_length=2000,
        description="Suspicious message reported by the user"
    )

    url: str | None = Field(
        default=None,
        description="Suspicious URL, if available"
    )


@app.get("/")
def home():
    return {
        "message": "Welcome to AI Cybersecurity Guardian!",
        "status": "Running"
    }


@app.get("/health")
def health_check():
    return {
        "status": "Healthy"
    }


@app.post("/investigate")
def investigate(request: InvestigationRequest):

    try:

        ai_analysis = analyze_with_ai(
            message=request.message,
            url=request.url
        )

        return {
            "message": "AI investigation completed",
            "user_input": request.message,
            "submitted_url": request.url,
            "investigation_results": {
                "ai_analysis": ai_analysis
            }
        }

    except Exception as error:

        raise HTTPException(
            status_code=502,
            detail=f"AI investigation failed: {str(error)}"
        )