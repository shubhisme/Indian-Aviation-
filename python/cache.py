import threading
from typing import Optional, Dict, Any

# Global cache
_cache: Dict[str, Any] = {}
_lock = threading.Lock()

def cache_data(key: str, data: Any) -> None:
    """Cache data with a key."""
    with _lock:
        _cache[key] = data

def get_cache(key: str) -> Optional[Any]:
    """Get cached data by key."""
    with _lock:
        return _cache.get(key)

def has_cache(key: str) -> bool:
    """Check if key exists in cache."""
    with _lock:
        return key in _cache

def clear_cache() -> None:
    """Clear all cached data."""
    with _lock:
        _cache.clear()

# Cache keys
CACHE_KEY_DATA = "processed_data"
CACHE_KEY_ANALYTICS = "analytics"
CACHE_KEY_LINEAR_REGRESSION = "linear_regression"
CACHE_KEY_DECISION_TREE = "decision_tree"
CACHE_KEY_RANDOM_FOREST = "random_forest"
CACHE_KEY_ROUTES = "routes_list"