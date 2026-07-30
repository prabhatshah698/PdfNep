from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from core.config import THUMBNAIL_DIR
from fastapi.middleware.cors import CORSMiddleware

from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
from starlette.exceptions import HTTPException as StarletteHTTPException

from api.routes.word_to_pdf import router as word_pdf_router
from api.routes.image_to_pdf import router as image_pdf_router
from api.routes.ppt_to_pdf import router as ppt_pdf_router
from api.routes.compress import router as compress_router
from api.routes.merge_pdf import router as merge_pdf_router
from api.routes.excel_to_pdf import router as excel_router
from api.routes.split_pdf import router as split_pdf_router
from api.routes.organize_pdf import router as organize_pdf_router
from api.routes.protect_pdf import router as protect_pdf_router
from api.routes.unlock_pdf import router as unlock_pdf_router

from utils.cleanup import start_cleanup

app = FastAPI(title="PdfNep API")

@app.exception_handler(StarletteHTTPException)
async def custom_http_exception_handler(
    request: Request,
    exc: StarletteHTTPException,
):
    if exc.status_code == 404:
        return JSONResponse(
            status_code=404,
            content={
                "success": False,
                "message": "Route not found."
            },
        )

    return JSONResponse(
        status_code=exc.status_code,
        content={
            "success": False,
            "message": exc.detail,
        },
    )

origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "https://pdf-nep.vercel.app",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def startup():
    start_cleanup()

@app.get("/")
def home():
    return {"message": "Backend running 🚀"}

app.mount(
    "/thumbnails",
    StaticFiles(directory=THUMBNAIL_DIR),
    name="thumbnails",
)

app.include_router(word_pdf_router)
app.include_router(image_pdf_router)
app.include_router(ppt_pdf_router)
app.include_router(compress_router)
app.include_router(merge_pdf_router)
app.include_router(excel_router)
app.include_router(split_pdf_router)
app.include_router(organize_pdf_router)
app.include_router(protect_pdf_router)
app.include_router(unlock_pdf_router)