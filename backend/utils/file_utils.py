import uuid
import os

def generate_file_id():
    return str(uuid.uuid4())

def get_size_mb(path):
    return os.path.getsize(path)/(1024*1024)