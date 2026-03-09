import json
import os
from datetime import datetime, timedelta

import pandas as pd
import fyers_apiv3
from fyers_apiv3 import fyersModel
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import Response
from pydantic import BaseModel

app = FastAPI(title="Historify Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:8080", "http://localhost:8081", "http://localhost:8082", "http://127.0.0.1:5173", "http://127.0.0.1:8080", "http://127.0.0.1:8081"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── In-memory state & persistence ────────────────────────────────────────────
_state: dict = {"access_token": None, "app_id": None}
TOKEN_FILE = os.path.join(os.path.dirname(__file__), ".fyers_token.json")

def _load_token() -> None:
    if os.path.exists(TOKEN_FILE):
        with open(TOKEN_FILE) as f:
            _state.update(json.load(f))

def _save_token() -> None:
    with open(TOKEN_FILE, "w") as f:
        json.dump({"access_token": _state["access_token"], "app_id": _state["app_id"]}, f)

_load_token()

# ── Constants ─────────────────────────────────────────────────────────────────
REDIRECT_URI = "https://127.0.0.1/"

TIMEFRAME_MAP = {
    "1min": "1",
    "5min": "5",
    "15min": "15",
    "30min": "30",
    "1hr": "60",
    "4hr": "240",
    "1day": "D",
}

# Fyers max days per single request per timeframe
MAX_DAYS_PER_CHUNK: dict = {
    "1min": 100,
    "5min": 100,
    "15min": 100,
    "30min": 100,
    "1hr": 100,
    "4hr": 100,
    "1day": 365,
}

KNOWN_INDICES = {
    "NIFTY": "NSE:NIFTY50-INDEX",
    "NIFTY50": "NSE:NIFTY50-INDEX",
    "BANKNIFTY": "NSE:NIFTYBANK-INDEX",
    "NIFTYBANK": "NSE:NIFTYBANK-INDEX",
    "FINNIFTY": "NSE:FINNIFTY-INDEX",
    "MIDCPNIFTY": "NSE:MIDCPNIFTY-INDEX",
    "SENSEX": "BSE:SENSEX-INDEX",
}


def to_fyers_symbol(symbol: str) -> str:
    s = symbol.upper().strip()
    return KNOWN_INDICES.get(s, f"NSE:{s}-EQ")


# ── Request/response schemas ──────────────────────────────────────────────────
class GenerateUrlRequest(BaseModel):
    app_id: str
    secret_key: str


class AuthorizeRequest(BaseModel):
    app_id: str
    secret_key: str
    auth_code: str


# ── Auth endpoints ────────────────────────────────────────────────────────────
@app.get("/auth/status")
def auth_status():
    return {"authenticated": _state["access_token"] is not None}


@app.post("/auth/generate-url")
def generate_url(req: GenerateUrlRequest):
    session = fyers_apiv3.accessToken.SessionModel(
        client_id=req.app_id,
        secret_key=req.secret_key,
        redirect_uri=REDIRECT_URI,
        response_type="code",
        grant_type="authorization_code",
    )
    url = session.generate_authcode()
    return {"url": url}


@app.post("/auth/token")
def get_token(req: AuthorizeRequest):
    session = fyers_apiv3.accessToken.SessionModel(
        client_id=req.app_id,
        secret_key=req.secret_key,
        redirect_uri=REDIRECT_URI,
        response_type="code",
        grant_type="authorization_code",
    )
    session.set_token(req.auth_code)
    response = session.generate_token()
    if "access_token" not in response:
        raise HTTPException(status_code=400, detail=response.get("message", "Failed to get access token"))
    _state["access_token"] = response["access_token"]
    _state["app_id"] = req.app_id
    _save_token()
    return {"success": True}


@app.post("/auth/logout")
def logout():
    _state["access_token"] = None
    _state["app_id"] = None
    if os.path.exists(TOKEN_FILE):
        os.remove(TOKEN_FILE)
    return {"success": True}


# ── History endpoint ──────────────────────────────────────────────────────────
@app.get("/history")
def get_history(symbol: str, timeframe: str, date_from: str, date_to: str):
    if not _state["access_token"]:
        raise HTTPException(status_code=401, detail="Not authenticated. Please connect Fyers first.")

    resolution = TIMEFRAME_MAP.get(timeframe)
    if not resolution:
        raise HTTPException(status_code=400, detail=f"Unknown timeframe: {timeframe}")

    fyers = fyersModel.FyersModel(
        client_id=_state["app_id"],
        token=_state["access_token"],
        log_path="",
    )

    fyers_symbol = to_fyers_symbol(symbol)
    from_dt = datetime.strptime(date_from, "%Y-%m-%d")
    to_dt = datetime.strptime(date_to, "%Y-%m-%d")
    max_days = MAX_DAYS_PER_CHUNK.get(timeframe, 100)

    all_candles: list = []
    current_from = from_dt

    while current_from <= to_dt:
        current_to = min(current_from + timedelta(days=max_days - 1), to_dt)

        data = {
            "symbol": fyers_symbol,
            "resolution": resolution,
            "date_format": "1",  # epoch timestamps
            "range_from": current_from.strftime("%Y-%m-%d"),
            "range_to": current_to.strftime("%Y-%m-%d"),
            "cont_flag": "1",
        }

        resp = fyers.history(data)

        if resp.get("s") != "ok":
            err = resp.get("message", "Fyers API error")
            # Fyers returns "no data" for holidays/weekends — skip chunk silently
            if "no data" in err.lower():
                current_from = current_to + timedelta(days=1)
                continue
            raise HTTPException(status_code=400, detail=err)

        all_candles.extend(resp.get("candles", []))
        current_from = current_to + timedelta(days=1)

    if not all_candles:
        raise HTTPException(status_code=404, detail="No data returned for the selected range.")

    df = pd.DataFrame(all_candles, columns=["timestamp", "open", "high", "low", "close", "volume"])
    df["datetime"] = (
        pd.to_datetime(df["timestamp"], unit="s")
        .dt.tz_localize("UTC")
        .dt.tz_convert("Asia/Kolkata")
        .dt.strftime("%Y-%m-%d %H:%M:%S")
    )
    df = df.drop(columns=["timestamp"])
    df = df[["datetime", "open", "high", "low", "close", "volume"]]
    df = df.drop_duplicates().sort_values("datetime")

    csv_content = df.to_csv(index=False)
    filename = f"{symbol}_{timeframe}_{date_from}_{date_to}.csv"

    return Response(
        content=csv_content,
        media_type="text/csv",
        headers={"Content-Disposition": f'attachment; filename="{filename}"'},
    )
