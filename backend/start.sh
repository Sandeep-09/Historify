#!/bin/bash
cd "$(dirname "$0")"

if [ ! -d "venv" ]; then
  echo "Creating virtual environment..."
  python3.11 -m venv venv
fi

source venv/bin/activate

echo "Installing dependencies..."
pip install -q -r requirements.txt

echo "Starting Historify backend on http://localhost:8000 ..."
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
