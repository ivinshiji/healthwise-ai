#!/bin/bash
# Convenience script to start the FastAPI backend with uvicorn (dev mode)
uvicorn app.main:app --reload --port 8000
