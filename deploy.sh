#!/bin/bash

# Configuration
PROJECT_ID="data-winmanagement-webapp"
SERVICE_NAME="crokiller"
REGION="europe-west1" # Default region, change if needed
IMAGE_NAME="gcr.io/$PROJECT_ID/$SERVICE_NAME"
CONDA_ENV="goros"

echo "🚀 Starting deployment for $SERVICE_NAME to project $PROJECT_ID..."

# Try to activate conda environment if requested
if command -v conda &> /dev/null; then
    echo "🔍 Activating conda environment: $CONDA_ENV"
    # shellcheck disable=SC1091
    source "$(conda info --base)/etc/profile.d/conda.sh"
    conda activate "$CONDA_ENV" || echo "⚠️ Warning: Could not activate conda environment '$CONDA_ENV'. Proceeding with system environment."
else
    echo "ℹ️ Conda not found. Proceeding with system environment."
fi

# Set GCP Project
echo "📌 Setting Google Cloud project to $PROJECT_ID..."
gcloud config set project "$PROJECT_ID"

# Build and Push using Cloud Build (preferred for ease)
echo "📦 Building and pushing Docker image to Google Container Registry..."
gcloud builds submit --tag "$IMAGE_NAME" .

# Deploy to Cloud Run
echo "🚢 Deploying to Cloud Run..."
gcloud run deploy "$SERVICE_NAME" \
    --image "$IMAGE_NAME" \
    --platform managed \
    --region "$REGION" \
    --allow-unauthenticated \
    --project "$PROJECT_ID"

echo "✅ Deployment complete!"
