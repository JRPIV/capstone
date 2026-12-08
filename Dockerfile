FROM python:3.12-slim

COPY --from=ghcr.io/astral-sh/uv:0.13.7 /uv /usr/local/bin/uv

WORKDIR /app

COPY requirements.txt requirements.lock ./
RUN uv pip install --system --require-hashes --no-cache -r requirements.lock \
    && rm -f /usr/local/bin/uv

COPY onboarding onboarding
COPY workspace workspace

RUN groupadd --gid 10001 onboarding \
    && useradd --uid 10001 --gid 10001 --create-home onboarding \
    && mkdir -p /data \
    && chown -R onboarding:onboarding /app /data

USER onboarding

ENV AAMAD_TARGET_RUNTIME=crewai \
    ONBOARDING_HOST=0.0.0.0 \
    PORT=8000 \
    ONBOARDING_DB_PATH=/data/onboarding.sqlite \
    PYTHONUNBUFFERED=1

EXPOSE 8000

HEALTHCHECK --interval=30s --timeout=5s --start-period=40s --retries=3 \
    CMD ["python", "-c", "import os, urllib.request; urllib.request.urlopen('http://127.0.0.1:' + os.environ.get('PORT', '8000') + '/health', timeout=3)"]

CMD ["python", "-m", "onboarding.server"]
