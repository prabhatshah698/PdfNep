FROM python:3.12-slim

# Prevent Python from buffering logs
ENV PYTHONUNBUFFERED=1

# Install LibreOffice + Ghostscript
RUN apt-get update && apt-get install -y \
    libreoffice \
    ghostscript \
    fonts-dejavu \
    && rm -rf /var/lib/apt/lists/*

# Verify installation (helps debugging on Render)
RUN which soffice && soffice --version
RUN which gs && gs --version

WORKDIR /app

# Copy requirements first
COPY requirements.txt .

# Install Python dependencies
RUN pip install --no-cache-dir -r requirements.txt

# Copy backend source
COPY . .

# Create runtime directories
RUN mkdir -p \
    uploads \
    outputs \
    pdfs \
    thumbnails \
    qr_codes \
    images \
    docx \
    pptx_files

# Tell your application where LibreOffice and Ghostscript are
ENV LIBREOFFICE_PATH=/usr/bin/soffice
ENV GS_PATH=/usr/bin/gs

EXPOSE 10000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "10000"]