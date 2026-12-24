from fastapi.testclient import TestClient

from api.app.main import app

client = TestClient(app)


def test_health_and_headers():
    response = client.get("/healthz")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}
    assert response.headers["x-content-type-options"] == "nosniff"


def test_unknown_profile_is_not_presented_as_compatible():
    response = client.post(
        "/api/v1/feasibility",
        json={
            "feasibility": "Model-dependent",
            "proof_status": "Needs device verification",
            "requirements": ["Exact TV model and firmware"],
            "profile": {"device": "", "operating_system": "Not sure yet"},
        },
    )
    assert response.status_code == 200
    assert response.json()["verdict"] == "INSUFFICIENT EVIDENCE"


def test_automation_path_is_explicit():
    response = client.post(
        "/api/v1/feasibility",
        json={
            "feasibility": "AI not needed",
            "proof_status": "Documented path",
            "profile": {"device": "ESP32", "operating_system": "Ubuntu / Linux"},
        },
    )
    assert response.json()["verdict"] == "AUTOMATION IS BETTER"
