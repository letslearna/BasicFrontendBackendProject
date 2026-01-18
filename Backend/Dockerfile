FROM python:3.9-slim

WORKDIR /app

ENV PYTHON_VERSION=3.9

COPY app.py /app/app.py

RUN pip install flask

RUN pip install flask-cors

EXPOSE 5000

CMD ["python", "app.py"]