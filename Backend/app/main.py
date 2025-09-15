from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from passlib.context import CryptContext

import app.crud as crud
import app.models as models
import app.schemas as schemas
from app.database import SessionLocal, engine

# Create FastAPI app
app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # restrict later for security
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create DB tables
models.Base.metadata.create_all(bind=engine)

# Password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# DB session dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# ─────────── Routes ───────────

@app.post("/register")
async def register_user(user: schemas.UserCreate, db: Session = Depends(get_db)):
    db_user = crud.get_user_by_email(db, email=user.email)
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")

    hashed_password = pwd_context.hash(user.password)
    crud.create_user(db=db, user=user, hashed_password=hashed_password)

    return {"message": "Registration successful", "redirect": "/login"}

@app.post("/login")
async def login_user(user: schemas.UserLogin, db: Session = Depends(get_db)):
    db_user = crud.get_user_by_email(db, email=user.email)
    if db_user is None or not pwd_context.verify(user.password, db_user.hashed_password):
        raise HTTPException(status_code=400, detail="Invalid email or password")

    return {"message": "Login successful", "redirect": "/dashboard", "user_name": db_user.name}

@app.get("/dashboard")
async def dashboard():
    return {"message": "Welcome to your Dashboard!"}

@app.get("/")
def root():
    return {"Hii AMAN Your Backend is Running Perfectly Fine 🚀"}
