import os
import platform
import shutil

# ======================================
# Base Directory
# ======================================

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# ======================================
# Directories
# ======================================

UPLOAD_DIR = os.path.join(BASE_DIR, "uploads")
PDF_DIR = os.path.join(BASE_DIR, "pdfs")
DOCX_DIR = os.path.join(BASE_DIR, "docx")
PPTX_DIR = os.path.join(BASE_DIR, "pptx_files")
QR_DIR = os.path.join(BASE_DIR, "qr_codes")
IMAGE_DIR = os.path.join(BASE_DIR, "images")
THUMBNAIL_DIR = os.path.join(BASE_DIR, "thumbnails")
os.makedirs(
    THUMBNAIL_DIR,
    exist_ok=True,
)

# ======================================
# Create folders automatically
# ======================================

for folder in [
    UPLOAD_DIR,
    PDF_DIR,
    DOCX_DIR,
    PPTX_DIR,
    QR_DIR,
    IMAGE_DIR,
    THUMBNAIL_DIR,
]:
    os.makedirs(folder, exist_ok=True)

# ======================================
# LibreOffice & Ghostscript
# Works on both Windows and Linux (Render)
# ======================================

if platform.system() == "Windows":
    LIBREOFFICE_PATH = r"C:\Program Files\LibreOffice\program\soffice.exe"
    GS_PATH = r"C:\Program Files\gs\gs10.07.0\bin\gswin64c.exe"
else:
    # Linux / Docker / Render
    LIBREOFFICE_PATH = shutil.which("soffice") or "soffice"
    GS_PATH = shutil.which("gs") or "gs"

# ======================================
# Compression Settings
# ======================================

MIN_DPI = 50
MAX_DPI = 300
SEARCH_ITERATIONS = 10

# ======================================
# Cleanup Settings
# ======================================

FILE_TTL = 30 * 60

# Compress pdf
# ====================================

import shutil

LIBREOFFICE_PATH = (
    os.getenv("LIBREOFFICE_PATH")
    or shutil.which("soffice")
    or r"C:\Program Files\LibreOffice\program\soffice.exe"
)

GS_PATH = (
    os.getenv("GS_PATH")
    or shutil.which("gs")
    or shutil.which("gswin64c")
    or r"C:\Program Files\gs\gs10.07.0\bin\gswin64c.exe"
)