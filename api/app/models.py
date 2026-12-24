from datetime import datetime

from sqlalchemy import JSON, DateTime, Integer, String, func
from sqlalchemy.orm import Mapped, mapped_column

from api.app.db import Base


class FeasibilityRun(Base):
    __tablename__ = "feasibility_runs"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    profile_fingerprint: Mapped[str] = mapped_column(String(128), index=True)
    request: Mapped[dict] = mapped_column(JSON)
    result: Mapped[dict] = mapped_column(JSON)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
