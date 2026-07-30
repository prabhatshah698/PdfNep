import os
import time
from threading import Thread

from core.config import (
    UPLOAD_DIR,
    PDF_DIR,
    DOCX_DIR,
    PPTX_DIR,
    QR_DIR,
    IMAGE_DIR,
    FILE_TTL,
    THUMBNAIL_DIR,
)

FOLDERS = [
    UPLOAD_DIR,
    PDF_DIR,
    DOCX_DIR,
    PPTX_DIR,
    QR_DIR,
    IMAGE_DIR,
    THUMBNAIL_DIR,
]


def cleanup_files():
    while True:

        now = time.time()

        for folder in FOLDERS:

            os.makedirs(folder, exist_ok=True)

            for filename in os.listdir(folder):

                path = os.path.join(folder, filename)

                if (
                    os.path.isfile(path)
                    and now - os.path.getmtime(path) > FILE_TTL
                ):
                    try:
                        os.remove(path)
                        print(f"Deleted: {path}")
                    except Exception as e:
                        print(e)

        time.sleep(300)


def start_cleanup():
    Thread(
        target=cleanup_files,
        daemon=True,
    ).start()