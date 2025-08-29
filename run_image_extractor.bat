@echo off
echo Installing Python dependencies...
pip install -r requirements.txt

echo.
echo Starting Image Extractor...
echo.
python image_extractor.py

pause