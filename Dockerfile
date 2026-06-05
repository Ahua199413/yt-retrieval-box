FROM python:3.10-slim

WORKDIR /app

# 安裝基本套件 (如需要編譯工具可加入)
RUN apt-get update && apt-get install -y --no-install-recommends \
    ffmpeg \
    && rm -rf /var/lib/apt/lists/*

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY app.py .

# 建立筆記存放目錄
RUN mkdir -p /app/notes

EXPOSE 8000

CMD ["python", "app.py"]
