from fastapi import FastAPI, HTTPException
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from starlette.middleware.base import BaseHTTPMiddleware

from app.database import Base, engine
from app.exception_handlers import (
    http_exception_handler,
    validation_exception_handler,
    global_exception_handler,
)
from app.middleware import log_requests

from app.routes import (
    auth_routes,
    product_routes,
    cart_routes,
    order_routes,
    admin_routes,
    review_routes,
    payment_routes,
    wishlist_routes,
    vendor_dashboard_routes,
    profile_routes,
    coupon_routes,
)

import os

app = FastAPI(
    title="Multi-Vendor E-commerce Platform",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create database tables
try:
    Base.metadata.create_all(bind=engine)
    print("Database connected successfully.")
except Exception as e:
    print(f"Database connection failed: {e}")

# Include routers
app.include_router(auth_routes.router)
app.include_router(product_routes.router)
app.include_router(cart_routes.router)
app.include_router(order_routes.router)
app.include_router(admin_routes.router)
app.include_router(review_routes.router)
app.include_router(payment_routes.router)
app.include_router(wishlist_routes.router)
app.include_router(vendor_dashboard_routes.router)
app.include_router(profile_routes.router)
app.include_router(coupon_routes.router)

# Uploads folder
os.makedirs("uploads/products", exist_ok=True)

app.mount(
    "/uploads",
    StaticFiles(directory="uploads"),
    name="uploads"
)

# Middleware
app.add_middleware(
    BaseHTTPMiddleware,
    dispatch=log_requests
)

# Exception handlers
app.add_exception_handler(
    HTTPException,
    http_exception_handler
)

app.add_exception_handler(
    RequestValidationError,
    validation_exception_handler
)

app.add_exception_handler(
    Exception,
    global_exception_handler
)

@app.get("/")
def root():
    return {
        "message": "Multi-Vendor E-commerce API running"
    }