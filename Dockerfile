FROM ghcr.io/astral-sh/uv:0.12.9-python3.14-trixie-slim

WORKDIR /app

ENV UV_LINK_MODE=copy \
    UV_COMPILE_BYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    UV_CACHE_DIR=/tmp/uv-cache

# Install dependencies before copying the code.
COPY pyproject.toml uv.lock ./
RUN uv sync --frozen --no-dev --no-install-project

# Copy the application code.
COPY README.md ./
COPY src/ src/
RUN uv sync --frozen --no-dev

ENV PATH="/app/.venv/bin:$PATH"

RUN useradd --system --no-create-home ledger \
    && mkdir -p /tmp/uv-cache \
    && chown -R ledger:ledger /tmp/uv-cache

USER ledger

EXPOSE 8000
CMD ["fastapi", "run", "src/ledger/api.py", "--port", "8000"]