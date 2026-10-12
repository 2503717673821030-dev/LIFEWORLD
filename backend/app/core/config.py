from functools import lru_cache
from os import getenv

from pydantic import BaseModel


class Settings(BaseModel):
    app_name: str
    app_version: str
    api_prefix: str


@lru_cache
def get_settings() -> Settings:
    return Settings(
        app_name=getenv("APP_NAME", "LifeWorld Backend"),
        app_version=getenv("APP_VERSION", "0.1.0"),
        api_prefix=getenv("API_PREFIX", "/api"),
    )
