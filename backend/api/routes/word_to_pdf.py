# from fastapi import APIRouter,UploadFile,File,HTTPException
# from fastapi.responses import FileResponse

# import shutil

# from app.core.config import *
# from app.utils.file_utils import generate_file_id
# from app.services.word_service import WordService

# router=APIRouter()

# @router.post('/word-to-pdf')
# async def convert(file:UploadFile=File(...)):

#     if not file.filename.endswith('.docx'):
#         raise HTTPException(400,'DOCX only')

#     file_id=generate_file_id()

#     input_path=f'{UPLOAD_DIR}/{file_id}.docx'
#     output_path=f'{OUTPUT_DIR}/{file_id}.pdf'

#     with open(input_path,'wb') as f:
#         shutil.copyfileobj(file.file,f)

#     WordService.word_to_pdf(
#       input_path,
#       output_path
#     )

#     return FileResponse(
#       output_path,
#       filename='output.pdf'
#     )

from fastapi import APIRouter, UploadFile, File

from services.word_service import word_to_pdf_service

router = APIRouter()


@router.post("/word-to-pdf/")
async def word_to_pdf(file: UploadFile = File(...)):
    return await word_to_pdf_service(file)