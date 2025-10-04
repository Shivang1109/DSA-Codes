// components/ImageUpload/DragDropUploader.jsx
import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';

const DragDropUploader = ({ onImageUpload }) => {
  const [preview, setPreview] = useState(null);

  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setPreview(reader.result);
        onImageUpload(file);
      };
      reader.readAsDataURL(file);
    }
  }, [onImageUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp']
    },
    maxFiles: 1
  });

  return (
    <div className="upload-container">
      <div {...getRootProps()} className={`dropzone ${isDragActive ? 'active' : ''}`}>
        <input {...getInputProps()} />
        {preview ? (
          <img src={preview} alt="Preview" className="preview-image" />
        ) : (
          <div className="upload-placeholder">
            <p>Drag & drop cattle/buffalo image here, or click to select</p>
            <p className="upload-hint">Supports JPG, PNG, WebP</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DragDropUploader;

// components/BreedRecognition/PredictionDisplay.jsx
import React from 'react';

const PredictionDisplay = ({ predictions, loading }) => {
  if (loading) {
    return (
      <div className="prediction-loading">
        <div className="spinner"></div>
        <p>Analyzing breed characteristics...</p>
      </div>
    );
  }

  return (
    <div className="prediction-results">
      <h2>Breed Recognition Results</h2>
      <div className="top-predictions">
        {predictions.slice(0, 3).map((prediction, index) => (
          <div key={index} className={`prediction-card rank-${index + 1}`}>
            <div className="rank-badge">{index + 1}</div>
            <div className="breed-info">
              <h3>{prediction.breed_name}</h3>
              <div className="confidence-score">
                <span>Confidence: {(prediction.confidence * 100).toFixed(1)}%</span>
                <div className="confidence-bar">
                  <div 
                    className="confidence-fill" 
                    style={{ width: `${prediction.confidence * 100}%` }}
                  ></div>
                </div>
              </div>
              <div className="breed-details">
                <p><strong>Milk Yield:</strong> {prediction.milk_yield} kg/lactation</p>
                <p><strong>Fat Content:</strong> {prediction.fat_percentage}%</p>
                <p><strong>Origin:</strong> {prediction.origin_state}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="disclaimer">
        ⚠️ <strong>Disclaimer:</strong> This tool gives top-3 AI predictions. 
        For official verification, consult veterinary authorities.
      </div>
    </div>
  );
};

export default PredictionDisplay;

// components/BreedInfo/BreedCard.jsx
import React from 'react';

const BreedCard = ({ breed }) => {
  return (
    <div className="breed-card">
      <div className="breed-header">
        <h2>{breed.breed_name}</h2>
        <span className="breed-type">{breed.animal_type}</span>
      </div>
      
      <div className="breed-metrics">
        <div className="metric">
          <span className="metric-label">Milk Yield</span>
          <span className="metric-value">{breed.avg_milk_yield} kg</span>
        </div>
        <div className="metric">
          <span className="metric-label">Fat Content</span>
          <span className="metric-value">{breed.fat_percentage}%</span>
        </div>
        <div className="metric">
          <span className="metric-label">Climate Adaptability</span>
          <span className="metric-value">{breed.climate_adaptability}</span>
        </div>
      </div>

      <div className="feeding-pattern">
        <h3>Feeding Pattern</h3>
        <p>{breed.feeding_pattern}</p>
      </div>

      <div className="government-verification">
        <span className="verification-badge">
          {breed.icar_verified ? '✓ ICAR Verified' : 'Pending Verification'}
        </span>
      </div>
    </div>
  );
};

export default BreedCard;

// components/Certification/PDFGenerator.jsx
import React from 'react';
import { jsPDF } from 'jspdf';

const PDFGenerator = ({ predictionData }) => {
  const generateCertificate = () => {
    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(20);
    doc.text('BreedLens AI Recognition Certificate', 20, 30);
    
    doc.setFontSize(12);
    doc.text('Powered by ICAR-NBAGR Verified Data', 20, 45);
    
    // Prediction details
    doc.setFontSize(14);
    doc.text(`Predicted Breed: ${predictionData.breed_name}`, 20, 70);
    doc.text(`Confidence: ${(predictionData.confidence * 100).toFixed(1)}%`, 20, 85);
    doc.text(`Milk Yield: ${predictionData.milk_yield} kg/lactation`, 20, 100);
    doc.text(`Fat Content: ${predictionData.fat_percentage}%`, 20, 115);
    
    // Timestamp
    doc.text(`Generated: ${new Date().toLocaleString()}`, 20, 140);
    
    // Disclaimer
    doc.setFontSize(10);
    doc.text('DISCLAIMER: This is an AI prediction.', 20, 170);
    doc.text('For official verification, consult veterinary authorities.', 20, 180);
    
    // Save PDF
    doc.save(`breed-certificate-${Date.now()}.pdf`);
  };

  return (
    <button 
      onClick={generateCertificate}
      className="pdf-generator-btn"
    >
      Generate PDF Certificate
    </button>
  );
};

export default PDFGenerator;

// i18n/languages.js
const languageResources = {
  hi: {
    translation: {
      "upload_image": "छवि अपलोड करें",
      "predicted_breed": "अनुमानित नस्ल",
      "milk_yield": "दूध उत्पादन",
      "confidence": "विश्वसनीयता",
      "fat_content": "वसा मात्रा",
      "feeding_pattern": "आहार पैटर्न",
      "climate_adaptability": "जलवायु अनुकूलता"
    }
  },
  gu: {
    translation: {
      "predicted_breed": "અનુમાનિત જાતિ",
      "gir_cattle": "ગિર ગાય",
      "milk_yield": "દૂધ ઉત્પાદન",
      "murrah_buffalo": "મુર્રાહ ભેંસ"
    }
  },
  en: {
    translation: {
      "upload_image": "Upload Image",
      "predicted_breed": "Predicted Breed",
      "milk_yield": "Milk Yield",
      "confidence": "Confidence"
    }
  }
};

export default languageResources;
