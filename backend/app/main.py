from fastapi import FastAPI

app = FastAPI(
    title="GroundTruth API",
    description="Infrastructure Reporting and Management System",
    version="1.0.0"
)


@app.get("/")
def root():
    return {"message": "Welcome to GroundTruth API"}


@app.get("/health")
def health_check():
    return {"status": "healthy"}