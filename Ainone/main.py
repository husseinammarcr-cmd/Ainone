from fastapi import FastAPI
from inference import router as inference_router

app = FastAPI()

app.include_router(inference_router)

@app.get("/")
def read_root():
    return {"message": "Welcome to the Dental AI System API!"}