import os
import shutil
import uuid
import subprocess

from fastapi import UploadFile, HTTPException
from fastapi.responses import FileResponse

from core.config import (
    UPLOAD_DIR,
    PDF_DIR,
    LIBREOFFICE_PATH,
)

# Detect LibreOffice automatically
SOFFICE = (
    LIBREOFFICE_PATH
    or os.getenv("LIBREOFFICE_PATH")
    or shutil.which("soffice")
    or r"C:\Program Files\LibreOffice\program\soffice.exe"
)


async def excel_to_pdf_service(file: UploadFile):

    if not file.filename.lower().endswith((".xlsx", ".xls")):
        raise HTTPException(
            status_code=400,
            detail="Only Excel files are allowed."
        )

    file_id = str(uuid.uuid4())

    extension = os.path.splitext(file.filename)[1]

    input_path = os.path.join(
        UPLOAD_DIR,
        f"{file_id}{extension}"
    )

    output_path = os.path.join(
        PDF_DIR,
        f"{file_id}.pdf"
    )

    # Save uploaded file
    with open(input_path, "wb") as f:
        f.write(await file.read())

    try:

        subprocess.run(
            [
                SOFFICE,
                "--headless",
                "--nologo",
                "--nofirststartwizard",
                "--convert-to",
                "pdf",
                input_path,
                "--outdir",
                PDF_DIR,
            ],
            check=True,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True,
        )

    except FileNotFoundError:
        raise HTTPException(
            status_code=500,
            detail=f"LibreOffice executable not found.\nPath used: {SOFFICE}"
        )

    except subprocess.CalledProcessError as e:
        raise HTTPException(
            status_code=500,
            detail=f"LibreOffice Error:\n{e.stderr}"
        )

    if not os.path.exists(output_path):
        raise HTTPException(
            status_code=500,
            detail="PDF was not created."
        )

    return FileResponse(
        output_path,
        media_type="application/pdf",
        filename="converted.pdf",
    )