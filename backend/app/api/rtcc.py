import asyncio
import json
import logging
from typing import List, Dict, Any, Optional
from datetime import datetime, timezone
from fastapi import APIRouter, WebSocket, WebSocketDisconnect, Query
from pydantic import BaseModel, Field

logger = logging.getLogger("crimenexus.rtcc")

router = APIRouter(tags=["Real-Time Crime Center (RTCC)"])

class RTCCDispatch(BaseModel):
    incident_id: str
    unit_id: str
    priority: str = "HIGH"
    location: str
    instructions: str

# Sample stream buffers for the 4 command panels (Delhi NCR & Dubai Police HQ Oyoon Network)
SAMPLE_ALERTS = [
    {"id": "ALT-901", "type": "WEAPON_DETECTED", "location": "Connaught Place Block B", "time": "Just now", "severity": "CRITICAL", "confidence": 0.94, "hub": "DELHI"},
    {"id": "ALT-902", "type": "PANIC_BUTTON", "location": "Nizamuddin Railway Station Outer", "time": "2m ago", "severity": "HIGH", "confidence": 0.99, "hub": "DELHI"},
    {"id": "ALT-903", "type": "UNATTENDED_BAGGAGE", "location": "Kashmere Gate Metro ISBT", "time": "5m ago", "severity": "MEDIUM", "confidence": 0.88, "hub": "DELHI"},
    {"id": "OYOON-DXB-901", "type": "OYOON_AI_FACIAL_MATCH", "location": "Dubai Int'l Airport (DXB) Terminal 3 Gate B14", "time": "12s ago", "severity": "CRITICAL", "confidence": 0.994, "hub": "DUBAI", "details": "Oyoon AI biometrics matched Interpol Red Notice fugitive to 99.4% vector accuracy."},
    {"id": "OYOON-DXB-902", "type": "SKYDOME_DRONE_LAUNCH", "location": "Sheikh Zayed Road (E11) Interchange 4", "time": "45s ago", "severity": "HIGH", "confidence": 0.982, "hub": "DUBAI", "details": "Autonomous Drone-in-a-Box Pod #04 airborne, ETA to high-speed intercept: 72 seconds."},
    {"id": "OYOON-DXB-903", "type": "SPS_UNMANNED_ALERT", "location": "Smart Police Station (SPS) City Walk Dubai", "time": "3m ago", "severity": "HIGH", "confidence": 0.965, "hub": "DUBAI", "details": "Automated e-FIR logged in Arabic/English without human officer; cross-border mule flagged."}
]

SAMPLE_ANPR = [
    {"id": "ANPR-881", "plate": "DL-1CAB-9012", "vehicle": "White Hyundai Creta", "location": "Dhaula Kuan Junction Northbound", "flag": "STOLEN_IN_FIR_882", "speed": "68 km/h", "timestamp": "12s ago", "hub": "DELHI"},
    {"id": "ANPR-882", "plate": "HR-26-DQ-4410", "vehicle": "Black Scorpio S11", "location": "Cyber City Exit NH-48", "flag": "INTERPOL_WATCHLIST", "speed": "74 km/h", "timestamp": "45s ago", "hub": "DELHI"},
    {"id": "ANPR-883", "plate": "UP-16-AZ-1109", "vehicle": "Silver Swift Dzire", "location": "Chilla Border Toll Plaza", "flag": "SUSPECT_INTERCEPTION", "speed": "32 km/h", "timestamp": "2m ago", "hub": "DELHI"},
    {"id": "ANPR-DXB-01", "plate": "DXB-A-9901", "vehicle": "Black Bentley Continental GT", "location": "Al Mustaqbal St, Downtown Dubai", "flag": "INTERPOL_RED_NOTICE_GHAITH_LOCK", "speed": "82 km/h", "timestamp": "8s ago", "hub": "DUBAI"},
    {"id": "ANPR-DXB-02", "plate": "AD-5-77410", "vehicle": "White Nissan Patrol Super Safari", "location": "Dubai-Al Ain Road (E66) Toll Gantry", "flag": "OYOON_CONVOY_SUSPECT", "speed": "138 km/h", "timestamp": "29s ago", "hub": "DUBAI"},
    {"id": "ANPR-DXB-03", "plate": "DXB-V-1209", "vehicle": "Matte Grey Mercedes G63 AMG", "location": "Jebel Ali Free Zone Gate 3", "flag": "GOLD_SMURF_SURVEILLANCE", "speed": "45 km/h", "timestamp": "1m ago", "hub": "DUBAI"}
]

SAMPLE_CDR = [
    {"id": "CDR-501", "imei": "864920048123490", "target": "Target Echo-4 (Syndicate Courier)", "tower_id": "TOW-DEL-CP-04", "lat": 28.6315, "lon": 77.2167, "cell_azimuth": "120 deg", "timestamp": "5s ago", "hub": "DELHI"},
    {"id": "CDR-502", "imei": "359182057194021", "target": "Suspect Beta (Safehouse Scout)", "tower_id": "TOW-DEL-NZM-02", "lat": 28.5889, "lon": 77.2534, "cell_azimuth": "240 deg", "timestamp": "28s ago", "hub": "DELHI"},
    {"id": "CDR-503", "imei": "860491048821934", "target": "Burner Handset #9", "tower_id": "TOW-DEL-KSH-01", "lat": 28.6675, "lon": 77.2285, "cell_azimuth": "045 deg", "timestamp": "1m ago", "hub": "DELHI"},
    {"id": "CDR-DXB-01", "imei": "358912048991203", "target": "Transnational Hawala Node (Deira)", "tower_id": "TOW-DXB-DIFC-02", "lat": 25.2048, "lon": 55.2708, "cell_azimuth": "310 deg", "timestamp": "4s ago", "hub": "DUBAI"},
    {"id": "CDR-DXB-02", "imei": "861920059102481", "target": "Dubai-Mumbai Mule Controller", "tower_id": "TOW-DXB-JAFZA-01", "lat": 25.0112, "lon": 55.0617, "cell_azimuth": "180 deg", "timestamp": "18s ago", "hub": "DUBAI"}
]

SAMPLE_MARKERS = [
    {"id": "GEO-1", "title": "Stolen Creta Moving", "lat": 28.5921, "lon": 77.1583, "type": "VEHICLE", "status": "PURSUIT_ACTIVE", "hub": "DELHI"},
    {"id": "GEO-2", "title": "Critical Weapon Sighting", "lat": 28.6328, "lon": 77.2197, "type": "ALERT", "status": "CONTAINMENT", "hub": "DELHI"},
    {"id": "GEO-3", "title": "Burner IMEI Triangulation", "lat": 28.6675, "lon": 77.2285, "type": "CDR", "status": "SURVEILLANCE", "hub": "DELHI"},
    {"id": "GEO-DXB-1", "title": "Ghaith Patrol Unit 01 (Pursuit)", "lat": 25.1972, "lon": 55.2744, "type": "VEHICLE", "status": "GHAITH_PURSUIT_ACTIVE", "hub": "DUBAI"},
    {"id": "GEO-DXB-2", "title": "SkyDome Drone #04 (Airborne)", "lat": 25.1320, "lon": 55.2210, "type": "DRONE", "status": "AUTONOMOUS_INTERCEPT", "hub": "DUBAI"},
    {"id": "GEO-DXB-3", "title": "Oyoon AI Biometric Locus (DXB T3)", "lat": 25.2532, "lon": 55.3657, "type": "ALERT", "status": "TERMINAL_LOCKDOWN", "hub": "DUBAI"}
]

@router.get("/rtcc/health", summary="RTCC Health Check")
def rtcc_health():
    return {
        "status": "healthy",
        "service": "Real-Time Crime Center (RTCC)",
        "streams": ["LIVE_ALERTS", "ANPR_HOTLIST", "CDR_PINGS", "GEO_TELEMETRY", "OYOON_AI_FEED", "GHAITH_SMART_PATROL"],
        "active_units_online": 72,
        "command_hubs": ["DELHI_NCR_SECTOR20", "DUBAI_POLICE_HQ_OYOON"],
        "version": "2.4.0"
    }

@router.get("/rtcc/cameras", summary="Get Active RTCC Tactical CCTV Camera Feeds")
def rtcc_cameras(hub: Optional[str] = Query("ALL", description="Filter cameras by command hub: DELHI, DUBAI, or ALL")):
    all_cameras = [
        {"camera_id": "CAM-DEL-CP-01", "name": "Connaught Place Inner Circle", "lat": 28.6315, "lon": 77.2167, "status": "LIVE", "ptz": True, "hub": "DELHI"},
        {"camera_id": "CAM-DEL-ISBT-02", "name": "Kashmere Gate ISBT Entry Gate", "lat": 28.6675, "lon": 77.2285, "status": "LIVE", "ptz": False, "hub": "DELHI"},
        {"camera_id": "CAM-DEL-NZM-03", "name": "Hazrat Nizamuddin Terminal", "lat": 28.5889, "lon": 77.2534, "status": "LIVE", "ptz": True, "hub": "DELHI"},
        {"camera_id": "CAM-DXB-AIRPORT-T3", "name": "Dubai Int'l Airport T3 Arrivals (Oyoon AI)", "lat": 25.2532, "lon": 55.3657, "status": "LIVE", "ptz": True, "hub": "DUBAI"},
        {"camera_id": "CAM-DXB-MARINA-01", "name": "Dubai Marina Walkway 360° AI Feed", "lat": 25.0805, "lon": 55.1403, "status": "LIVE", "ptz": True, "hub": "DUBAI"},
        {"camera_id": "CAM-DXB-SZR-04", "name": "Sheikh Zayed Road High-Speed Gantry 4", "lat": 25.2048, "lon": 55.2708, "status": "LIVE", "ptz": True, "hub": "DUBAI"},
        {"camera_id": "CAM-DXB-GOLD-SOUK-01", "name": "Deira Gold Souk Pedestrian AI Sentry", "lat": 25.2711, "lon": 55.2974, "status": "LIVE", "ptz": True, "hub": "DUBAI"}
    ]
    if hub and hub != "ALL":
        return [c for c in all_cameras if c.get("hub") == hub]
    return all_cameras

@router.get("/rtcc/events", summary="Get Latest RTCC Multi-Panel Feed Snapshot")
def rtcc_events_snapshot(hub: Optional[str] = Query("ALL", description="Filter events by command hub: DELHI, DUBAI, or ALL")):
    if hub and hub != "ALL":
        return {
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "hub": hub,
            "alerts": [a for a in SAMPLE_ALERTS if a.get("hub") == hub],
            "anpr": [a for a in SAMPLE_ANPR if a.get("hub") == hub],
            "cdr": [c for c in SAMPLE_CDR if c.get("hub") == hub],
            "markers": [m for m in SAMPLE_MARKERS if m.get("hub") == hub]
        }
    return {
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "hub": "ALL",
        "alerts": SAMPLE_ALERTS,
        "anpr": SAMPLE_ANPR,
        "cdr": SAMPLE_CDR,
        "markers": SAMPLE_MARKERS
    }

@router.post("/rtcc/dispatch", summary="Dispatch Tactical Unit from RTCC")
def rtcc_dispatch(payload: RTCCDispatch):
    return {
        "status": "DISPATCHED",
        "incident_id": payload.incident_id,
        "unit_id": payload.unit_id,
        "priority": payload.priority,
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "acknowledgement": f"PCR Van {payload.unit_id} tasked to {payload.location}."
    }

@router.websocket("/ws/rtcc")
@router.websocket("/api/v1/rtcc/ws")
async def rtcc_websocket(websocket: WebSocket):
    """
    WebSocket endpoint streaming live multi-source intelligence events
    to the 4-panel RTCC command screen.
    """
    await websocket.accept()
    logger.info("RTCC client connected via WebSocket.")
    try:
        # Send initial snapshot
        await websocket.send_text(json.dumps({
            "type": "INITIAL_SNAPSHOT",
            "data": rtcc_events_snapshot()
        }))
        
        step = 0
        while True:
            await asyncio.sleep(3.0)
            step += 1
            # Push periodic live simulated telemetry
            sim_event = {
                "type": "TELEMETRY_UPDATE",
                "timestamp": datetime.now(timezone.utc).isoformat(),
                "event": {
                    "source": "ANPR" if step % 2 == 0 else "CDR",
                    "data": SAMPLE_ANPR[step % len(SAMPLE_ANPR)] if step % 2 == 0 else SAMPLE_CDR[step % len(SAMPLE_CDR)]
                }
            }
            await websocket.send_text(json.dumps(sim_event))
    except WebSocketDisconnect:
        logger.info("RTCC client disconnected from WebSocket.")
    except Exception as e:
        logger.warning("RTCC WebSocket error: %s", e)
