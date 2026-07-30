import os
import shutil
import uuid
import subprocess

from fastapi import UploadFile, HTTPException
from fastapi.responses import FileResponse

from core.config import (
    UPLOAD_DIR,
    PDF_DIR,
    GS_PATH as CONFIG_GS_PATH,
)

# Detect Ghostscript automatically
GS_PATH = (
    CONFIG_GS_PATH
    or os.getenv("GS_PATH")
    or shutil.which("gs")
    or shutil.which("gswin64c")
    or r"C:\Program Files\gs\gs10.07.0\bin\gswin64c.exe"
)


async def compress_pdf_service(
    file: UploadFile,
    quality: str = "ebook",
):

    if not file.filename.lower().endswith(".pdf"):
        raise HTTPException(
            status_code=400,
            detail="Only PDF files are allowed."
        )

    file_id = str(uuid.uuid4())

    input_path = os.path.join(
        UPLOAD_DIR,
        f"{file_id}.pdf"
    )

    output_path = os.path.join(
        PDF_DIR,
        f"{file_id}_compressed.pdf"
    )

    with open(input_path, "wb") as f:
        f.write(await file.read())

    quality_map = {
        "screen": "/screen",
        "ebook": "/ebook",
        "printer": "/printer",
        "prepress": "/prepress",
        "default": "/default",
    }

    pdf_quality = quality_map.get(
        quality,
        "/ebook",
    )

    try:

        subprocess.run(
            [
                GS_PATH,
                "-sDEVICE=pdfwrite",
                "-dCompatibilityLevel=1.4",
                f"-dPDFSETTINGS={pdf_quality}",
                "-dNOPAUSE",
                "-dQUIET",
                "-dBATCH",
                f"-sOutputFile={output_path}",
                input_path,
            ],
            check=True,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True,
        )

    except FileNotFoundError:
        raise HTTPException(
            status_code=500,
            detail=f"Ghostscript executable not found.\nPath used: {GS_PATH}"
        )

    except subprocess.CalledProcessError as e:
        raise HTTPException(
            status_code=500,
            detail=f"Ghostscript Error:\n{e.stderr}"
        )

    if not os.path.exists(output_path):
        raise HTTPException(
            status_code=500,
            detail="Compressed PDF was not created."
        )

    return FileResponse(
        output_path,
        media_type="application/pdf",
        filename="compressed.pdf",
    )