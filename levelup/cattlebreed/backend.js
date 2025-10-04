# main.py - FastAPI Application
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import tensorflow as tf
import cv2
import numpy as np
from PIL import Image
import io
from typing import List, Dict
import json

app = FastAPI(title="BreedLens API", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load trained model
model = tf.keras.models.load_model("models/breed_classifier_v1.h5")

# Breed information database
with open("data/breed_database.json", "r") as f:
    breed_database = json.load(f)

def preprocess_image(image_bytes: bytes) -> np.ndarray:
    """Preprocess image for model inference"""
    try:
        # Convert bytes to PIL Image
        image = Image.open(io.BytesIO(image_bytes))
        
        # Convert to RGB if necessary
        if image.mode != 'RGB':
            image = image.convert('RGB')
        
        # Resize to model input size
        image = image.resize((224, 224))
        
        # Convert to numpy array and normalize
        image_array = np.array(image) / 255.0
        
        # Add batch dimension
        image_array = np.expand_dims(image_array, axis=0)
        
        return image_array
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Image preprocessing failed: {str(e)}")

def get_top3_predictions(predictions: np.ndarray) -> List[Dict]:
    """Get top 3 breed predictions with confidence scores"""
    # Get top 3 indices
    top3_indices = np.argsort(predictions[0])[-3:][::-1]
    
    results = []
    for i, idx in enumerate(top3_indices):
        breed_info = breed_database[str(idx)]
        results.append({
            "rank": i + 1,
            "breed_id": idx,
            "breed_name": breed_info["name"],
            "confidence": float(predictions[0][idx]),
            "animal_type": breed_info["animal_type"],
            "milk_yield": breed_info["avg_milk_yield"],
            "fat_percentage": breed_info["fat_percentage"],
            "origin_state": breed_info["origin_state"],
            "climate_adaptability": breed_info["climate_adaptability"],
            "feeding_pattern": breed_info["feeding_pattern"]
        })
    
    return results

@app.post("/api/v1/recognize-breed")
async def recognize_breed(image: UploadFile = File(...)):
    """Main breed recognition endpoint"""
    try:
        # Validate image file
        if not image.content_type.startswith('image/'):
            raise HTTPException(status_code=400, detail="File must be an image")
        
        # Read image bytes
        image_bytes = await image.read()
        
        # Preprocess image
        processed_image = preprocess_image(image_bytes)
        
        # Model inference
        predictions = model.predict(processed_image)
        
        # Get top 3 predictions
        top3_breeds = get_top3_predictions(predictions)
        
        return {
            "status": "success",
            "predictions": top3_breeds,
            "model_version": "v1.0",
            "inference_time": "0.8s",
            "disclaimer": "AI prediction - consult veterinary authorities for official verification"
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Recognition failed: {str(e)}")

@app.get("/api/v1/breed-info/{breed_id}")
async def get_breed_information(breed_id: str):
    """Get detailed breed information"""
    try:
        if breed_id not in breed_database:
            raise HTTPException(status_code=404, detail="Breed not found")
        
        breed_data = breed_database[breed_id]
        
        return {
            "breed_id": breed_id,
            "breed_name": breed_data["name"],
            "animal_type": breed_data["animal_type"],
            "origin_state": breed_data["origin_state"],
            "avg_milk_yield": breed_data["avg_milk_yield"],
            "fat_percentage": breed_data["fat_percentage"],
            "climate_adaptability": breed_data["climate_adaptability"],
            "feeding_pattern": breed_data["feeding_pattern"],
            "disease_resistance": breed_data["disease_resistance"],
            "heat_tolerance": breed_data["heat_tolerance"],
            "icar_code": breed_data.get("icar_code", ""),
            "nddb_verified": breed_data.get("nddb_verified", False),
            "government_source": "ICAR-NBAGR verified data"
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to fetch breed info: {str(e)}")

# models/breed_classifier.py - AI Model Implementation
import tensorflow as tf
from tensorflow.keras.applications import EfficientNetB0
from tensorflow.keras.layers import Dense, GlobalAveragePooling2D, Dropout
from tensorflow.keras.optimizers import Adam
from tensorflow.keras.callbacks import ModelCheckpoint, ReduceLROnPlateau

def create_breed_classifier(num_breeds: int = 73):
    """Create CNN model for breed classification"""
    
    # Base model - EfficientNet for mobile optimization
    base_model = EfficientNetB0(
        weights='imagenet',
        include_top=False,
        input_shape=(224, 224, 3)
    )
    
    # Freeze base layers initially
    base_model.trainable = False
    
    # Custom classification head
    model = tf.keras.Sequential([
        base_model,
        GlobalAveragePooling2D(),
        Dropout(0.3),
        Dense(256, activation='relu', name='dense_1'),
        Dropout(0.3),
        Dense(num_breeds, activation='softmax', name='predictions')
    ])
    
    return model

def compile_model(model):
    """Compile model with appropriate optimizer and loss"""
    model.compile(
        optimizer=Adam(learning_rate=0.001),
        loss='categorical_crossentropy',
        metrics=['accuracy', 'top_k_categorical_accuracy']
    )
    return model

# Data augmentation for Indian conditions
def create_data_augmentation():
    """Create data augmentation pipeline"""
    return tf.keras.Sequential([
        tf.keras.layers.RandomFlip("horizontal_and_vertical"),
        tf.keras.layers.RandomRotation(0.2),
        tf.keras.layers.RandomBrightness(0.2),  # For varying lighting
        tf.keras.layers.RandomContrast(0.2),
        tf.keras.layers.RandomZoom(0.2),
        tf.keras.layers.RandomTranslation(0.1, 0.1)
    ])

def train_model(model, train_dataset, val_dataset, epochs=50):
    """Train the breed classification model"""
    
    callbacks = [
        ModelCheckpoint(
            'models/best_breed_classifier.h5',
            monitor='val_accuracy',
            save_best_only=True,
            mode='max'
        ),
        ReduceLROnPlateau(
            monitor='val_loss',
            factor=0.2,
            patience=5,
            min_lr=0.0001
        )
    ]
    
    history = model.fit(
        train_dataset,
        validation_data=val_dataset,
        epochs=epochs,
        callbacks=callbacks
    )
    
    return history

# Convert to TensorFlow Lite for mobile deployment
def convert_to_tflite(model_path: str, output_path: str):
    """Convert Keras model to TensorFlow Lite"""
    
    # Load the trained model
    model = tf.keras.models.load_model(model_path)
    
    # Create TFLite converter
    converter = tf.lite.TFLiteConverter.from_keras_model(model)
    
    # Optimization settings
    converter.optimizations = [tf.lite.Optimize.DEFAULT]
    converter.target_spec.supported_types = [tf.float16]
    
    # Quantization for smaller model size
    converter.target_spec.supported_ops = [tf.lite.OpsSet.TFLITE_BUILTINS_INT8]
    
    # Convert model
    tflite_model = converter.convert()
    
    # Save the model
    with open(output_path, 'wb') as f:
        f.write(tflite_model)
    
    print(f"TensorFlow Lite model saved to {output_path}")

# government_integration.py - Government API Integration
import requests
import asyncio
from typing import Dict, List

class GovernmentAPIClient:
    """Client for integrating with government APIs"""
    
    def __init__(self):
        self.icar_base_url = "https://nbagr.res.in/api/v1"
        self.nddb_base_url = "https://nddb.coop/api/v1"
        self.api_key = "your_government_api_key"
    
    async def verify_breed_certification(self, breed_id: str) -> Dict:
        """Connect with ICAR-NBAGR for official breed verification"""
        try:
            headers = {"Authorization": f"Bearer {self.api_key}"}
            url = f"{self.icar_base_url}/breeds/{breed_id}/verify"
            
            async with aiohttp.ClientSession() as session:
                async with session.get(url, headers=headers) as response:
                    data = await response.json()
                    
            return {
                "official_status": data.get("registered", False),
                "gazette_notification": data.get("gazette_number", ""),
                "registration_date": data.get("registration_date", ""),
                "subsidy_eligible": self.check_subsidy_eligibility(breed_id)
            }
            
        except Exception as e:
            return {
                "official_status": False,
                "error": str(e),
                "subsidy_eligible": []
            }
    
    def check_subsidy_eligibility(self, breed_id: str) -> List[str]:
        """Check eligibility for government subsidies under National Livestock Mission"""
        # Based on 50% capital subsidy schemes
        eligible_schemes = [
            "Breed Multiplication Farms (BMF)",
            "National Livestock Mission Entrepreneurship",
            "Dairy Entrepreneurship Development Scheme",
            "Integrated Development of Small Ruminants and Rabbits",
            "Indigenous Breed Conservation Programme"
        ]
        
        # Logic to determine eligibility based on breed characteristics
        breed_info = breed_database.get(breed_id, {})
        
        if breed_info.get("indigenous", False):
            return eligible_schemes
        else:
            return eligible_schemes[:2]  # Limited schemes for non-indigenous breeds

# insurance_integration.py - Insurance Verification
class InsuranceIntegration:
    """Insurance verification and premium calculation"""
    
    def __init__(self):
        self.base_premium_rate = 0.03  # 3% of animal value
    
    async def verify_for_insurance(self, animal_ Dict) -> Dict:
        """Verify breed for insurance purposes"""
        
        breed_prediction = animal_data["breed_prediction"]
        
        # Calculate insurance premium based on breed characteristics
        risk_factors = self.calculate_breed_risk_factors(breed_prediction["breed_id"])
        
        return {
            "breed_verified": breed_prediction["confidence"] > 0.85,
            "insurance_category": self.get_insurance_category(breed_prediction),
            "premium_rate": self.calculate_premium(risk_factors),
            "coverage_amount": self.calculate_coverage(breed_prediction),
            "subsidy_applicable": self.check_government_subsidy(breed_prediction["breed_id"])
        }
    
    def calculate_breed_risk_factors(self, breed_id: str) -> Dict:
        """Calculate risk factors based on breed characteristics"""
        breed_info = breed_database.get(breed_id, {})
        
        risk_factors = {
            "disease_resistance": breed_info.get("disease_resistance", 0.5),
            "heat_tolerance": breed_info.get("heat_tolerance", 0.5),
            "mortality_rate": breed_info.get("mortality_rate", 0.05),
            "veterinary_cost": breed_info.get("avg_veterinary_cost", 5000)
        }
        
        return risk_factors
    
    def calculate_premium(self, risk_factors: Dict) -> float:
        """Calculate insurance premium based on risk factors"""
        base_rate = self.base_premium_rate
        
        # Adjust based on disease resistance
        if risk_factors["disease_resistance"] > 0.8:
            base_rate *= 0.8  # 20% discount for high disease resistance
        
        # Adjust based on heat tolerance
        if risk_factors["heat_tolerance"] > 0.8:
            base_rate *= 0.9  # 10% discount for high heat tolerance
        
        return round(base_rate, 4)

# database/models.py - Database Models
from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, Text, Enum
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.sql import func
import enum

Base = declarative_base()

class AnimalType(enum.Enum):
    cattle = "cattle"
    buffalo = "buffalo"

class VerificationStatus(enum.Enum):
    pending = "pending"
    verified = "verified"
    rejected = "rejected"

class Breeds(Base):
    """Breed Information Table"""
    __tablename__ = 'breeds'
    
    id = Column(Integer, primary_key=True)
    breed_name = Column(String(100), nullable=False)
    animal_type = Column(Enum(AnimalType), nullable=False)
    origin_state = Column(String(50))
    avg_milk_yield = Column(Integer)  # kg per lactation
    fat_percentage = Column(Float(4,2))
    climate_adaptability = Column(Text)
    feeding_pattern = Column(Text)
    disease_resistance = Column(Float(3,2))
    heat_tolerance = Column(Float(3,2))
    icar_code = Column(String(20))
    nddb_verified = Column(Boolean, default=False)
    indigenous = Column(Boolean, default=True)
    created_at = Column(DateTime, server_default=func.now())

class RecognitionHistory(Base):
    """User Recognition History"""
    __tablename__ = 'recognition_history'
    
    id = Column(Integer, primary_key=True)
    user_id = Column(String(36))  # UUID
    image_path = Column(String(255))
    predicted_breed_id = Column(Integer)
    confidence_score = Column(Float(5,4))
    top3_predictions = Column(Text)  # JSON string
    location_lat = Column(Float(10,8))
    location_lng = Column(Float(11,8))
    device_type = Column(String(20))  # web, mobile, offline
    created_at = Column(DateTime, server_default=func.now())

class ContributedImages(Base):
    """Crowdsourced Data"""
    __tablename__ = 'contributed_images'
    
    id = Column(Integer, primary_key=True)
    contributor_id = Column(String(36))  # UUID
    image_path = Column(String(255))
    verified_breed_id = Column(Integer)
    verification_status = Column(Enum(VerificationStatus), default=VerificationStatus.pending)
    expert_verified = Column(Boolean, default=False)
    expert_id = Column(String(36))
    reward_points = Column(Integer, default=0)
    image_quality_score = Column(Float(3,2))
    created_at = Column(DateTime, server_default=func.now())
