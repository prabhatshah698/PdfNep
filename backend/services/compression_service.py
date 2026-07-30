import os
import uuid
import subprocess

from fastapi import UploadFile, HTTPException
from fastapi.responses import FileResponse

from core.config import (
    UPLOAD_DIR,
    PDF_DIR,
    GS_PATH,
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
        "-dPDFSETTINGS=/screen",
        "-dColorImageResolution=72",
        "-dGrayImageResolution=72",
        "-dMonoImageResolution=72",
        "-dNOPAUSE",
        "-dQUIET",
        "-dBATCH",
        f"-sOutputFile={output_path}",
        input_path,
    ],
    check=True,
)

    except subprocess.CalledProcessError as e:
        raise HTTPException(
            status_code=500,
            detail=f"Compression failed: {e}",
        )

    except FileNotFoundError:
        raise HTTPException(
            status_code=500,
            detail="Ghostscript not found.",
        )

    return FileResponse(
        output_path,
        filename="compressed.pdf",
        media_type="application/pdf",
    )