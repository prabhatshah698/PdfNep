FROM python:3.12-slim

# Install LibreOffice + Ghostscript
RUN apt-get update && apt-get install -y \
    libreoffice \
    ghostscript \
    fonts-dejavu \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy requirements
COPY requirements.txt .

# Install Python packages
RUN pip install --no-cache-dir -r requirements.txt

# Copy backend source
COPY . .

# Create folders
RUN mkdir -p uploads outputs pdfs thumbnails qr_codes

EXPOSE 10000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "10000"]