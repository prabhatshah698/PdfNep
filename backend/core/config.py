import os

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
]:
    os.makedirs(folder, exist_ok=True)

# ======================================
# LibreOffice
# ======================================

LIBREOFFICE_PATH = (
    r"C:\Program Files\LibreOffice\program\soffice.exe"
)

# ======================================
# Ghostscript
# ======================================

GS_PATH = (
    r"C:\Program Files\gs\gs10.07.0\bin\gswin64c.exe"
)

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

#  ======================================
THUMBNAIL_DIR = "outputs/thumbnails"

os.makedirs(THUMBNAIL_DIR, exist_ok=True)

# Edit PDF =======================================
THUMBNAIL_DIR = "thumbnails"

os.makedirs(
    THUMBNAIL_DIR,
    exist_ok=True,
)