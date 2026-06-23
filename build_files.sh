#!/bin/bash
# Vercel lo ejecuta durante el build
pip install -r requirements.txt
python manage.py collectstatic --noinput
