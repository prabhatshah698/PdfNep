# import os
# import uuid
# import subprocess

# from fastapi import UploadFile, HTTPException
# from fastapi.responses import FileResponse

# from core.config import (
#     UPLOAD_DIR,
#     PDF_DIR,
#     LIBREOFFICE_PATH,
# )


# async def excel_to_pdf_service(file: UploadFile):

#     if not file.filename.lower().endswith(
#         (".xlsx", ".xls")
#     ):
#         raise HTTPException(
#             400,
#             "Only Excel files are allowed."
#         )

#     file_id = str(uuid.uuid4())

#     extension = os.path.splitext(
#         file.filename
#     )[1]

#     input_path = os.path.join(
#         UPLOAD_DIR,
#         f"{file_id}{extension}",
#     )

#     output_dir = PDF_DIR

#     with open(input_path, "wb") as f:
#         f.write(await file.read())

#     command = [
#         LIBREOFFICE_PATH,
#         "--headless",
#         "--convert-to",
#         "pdf",
#         input_path,
#         "--outdir",
#         output_dir,
#     ]

#     try:

#         subprocess.run(
#             command,
#             check=True,
#             stdout=subprocess.PIPE,
#             stderr=subprocess.PIPE,
#         )

#     except subprocess.CalledProcessError as e:
#         raise HTTPException(
#             500,
#             e.stderr.decode()
#         )

#     pdf_path = os.path.join(
#         output_dir,
#         f"{file_id}.pdf",
#     )

#     if not os.path.exists(pdf_path):
#         raise HTTPException(
#             500,
#             "PDF was not generated."
#         )

#     return FileResponse(
#         pdf_path,
#         media_type="application/pdf",
#         filename="converted.pdf",
#     )

import os
import uuid
import shutil
import subprocess

from fastapi import UploadFile, HTTPException
from fastapi.responses import FileResponse

from core.config import (
    UPLOAD_DIR,
    PDF_DIR,
    LIBREOFFICE_PATH,
)


async def excel_to_pdf_service(file: UploadFile):

    if not file.filename.lower().endswith((".xlsx", ".xls")):
        raise HTTPException(
            status_code=400,
            detail="Only Excel files are allowed.",
        )

    file_id = str(uuid.uuid4())

    extension = os.path.splitext(file.filename)[1]

    input_path = os.path.join(
        UPLOAD_DIR,
        f"{file_id}{extension}",
    )

    with open(input_path, "wb") as f:
        f.write(await file.read())

    # Windows -> use configured path
    # Linux/Render -> use installed soffice
    if os.path.exists(LIBREOFFICE_PATH):
        soffice = LIBREOFFICE_PATH
    else:
        soffice = shutil.which("soffice")

    if not soffice:
        raise HTTPException(
            status_code=500,
            detail="LibreOffice is not installed on the server.",
        )

    command = [
        soffice,
        "--headless",
        "--convert-to",
        "pdf",
        input_path,
        "--outdir",
        PDF_DIR,
    ]

    try:
        result = subprocess.run(
            command,
            check=True,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True,
        )

        print(result.stdout)
        print(result.stderr)

    except subprocess.CalledProcessError as e:
        raise HTTPException(
            status_code=500,
            detail=e.stderr,
        )

    pdf_path = os.path.join(
        PDF_DIR,
        f"{file_id}.pdf",
    )

    if not os.path.exists(pdf_path):
        raise HTTPException(
            status_code=500,
            detail="PDF was not generated.",
        )

    return FileResponse(
        pdf_path,
        media_type="application/pdf",
        filename="converted.pdf",
    )