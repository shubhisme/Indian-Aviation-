import pandas as pd
import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.tree import DecisionTreeRegressor
from sklearn.ensemble import RandomForestRegressor
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from config import RANDOM_STATE

def compute_metrics(y_true, y_pred):
    """Compute MAE, RMSE, R2, MAPE."""
    from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
    
    mae = mean_absolute_error(y_true, y_pred)
    rmse = np.sqrt(mean_squared_error(y_true, y_pred))
    r2 = r2_score(y_true, y_pred)
    
    # MAPE with guard against division by zero
    mask = y_true > 0
    if mask.sum() > 0:
        mape = 100 * np.mean(np.abs((y_true[mask] - y_pred[mask]) / y_true[mask]))
    else:
        mape = 0
    
    return {
        "mae": round(float(mae), 2),
        "rmse": round(float(rmse), 2),
        "r2": round(float(r2), 4),
        "mape": round(float(mape), 2),
    }

def train_linear_regression(X_train, y_train, X_test, y_test, X_forecast, feature_names, test_df):
    """Train linear regression model."""
    model = Pipeline([
        ("scaler", StandardScaler()),
        ("lr", LinearRegression()),
    ])
    
    model.fit(X_train, y_train)
    y_pred_test = model.predict(X_test)
    y_pred_forecast = np.maximum(model.predict(X_forecast), 0)
    
    metrics = compute_metrics(y_test.values, y_pred_test)
    
    # Get coefficients
    coeffs = model.named_steps["lr"].coef_
    top_features = np.argsort(np.abs(coeffs))[-15:][::-1]
    
    coefficients = [
        {
            "feature": feature_names[i],
            "value": round(float(coeffs[i]), 4),
        }
        for i in top_features if i < len(feature_names)
    ]
    
    # Actual vs predicted - use array indices
    actual_vs_pred = []
    test_df_reset = test_df.reset_index(drop=True)
    for i in range(len(y_pred_test)):
        actual_vs_pred.append({
            "date": f"{int(test_df_reset.iloc[i]['year'])}-{int(test_df_reset.iloc[i]['month']):02d}",
            "actual": int(y_test.iloc[i]),
            "predicted": int(y_pred_test[i]),
        })
    
    # Forecast
    for month_offset in range(12):
        actual_vs_pred.append({
            "date": f"2026-{month_offset + 1:02d}",
            "actual": None,
            "predicted": int(y_pred_forecast[month_offset]),
        })
    
    # Scatter plot
    sample_size = min(500, len(X_test))
    indices = np.random.RandomState(RANDOM_STATE).choice(len(X_test), sample_size, replace=False)
    scatter = [
        {
            "actual": int(y_test.iloc[i]),
            "predicted": int(y_pred_test[i]),
        }
        for i in indices
    ]
    
    # Residuals
    residuals = y_pred_test - y_test.values
    residual_indices = np.random.RandomState(RANDOM_STATE).choice(len(residuals), min(500, len(residuals)), replace=False)
    residuals_data = [
        {
            "predicted": int(y_pred_test[i]),
            "residual": round(float(residuals[i]), 2),
        }
        for i in residual_indices
    ]
    
    return {
        "metrics": metrics,
        "actual_vs_predicted": actual_vs_pred,
        "scatter": scatter,
        "coefficients": coefficients,
        "residuals": residuals_data,
    }

def train_decision_tree(X_train, y_train, X_test, y_test, X_forecast, feature_names, test_df):
    """Train decision tree model."""
    model = DecisionTreeRegressor(max_depth=8, min_samples_leaf=3, random_state=RANDOM_STATE)
    model.fit(X_train, y_train)
    
    y_pred_test = model.predict(X_test)
    y_pred_forecast = np.maximum(model.predict(X_forecast), 0)
    
    metrics = compute_metrics(y_test.values, y_pred_test)
    
    # Feature importance
    importances = model.feature_importances_
    top_features = np.argsort(importances)[-15:][::-1]
    
    feature_importance = [
        {
            "feature": feature_names[i],
            "value": round(float(importances[i]), 4),
        }
        for i in top_features if i < len(feature_names)
    ]
    
    # Actual vs predicted
    actual_vs_pred = []
    test_df_reset = test_df.reset_index(drop=True)
    for i in range(len(y_pred_test)):
        actual_vs_pred.append({
            "date": f"{int(test_df_reset.iloc[i]['year'])}-{int(test_df_reset.iloc[i]['month']):02d}",
            "actual": int(y_test.iloc[i]),
            "predicted": int(y_pred_test[i]),
        })
    
    # Forecast
    for month_offset in range(12):
        actual_vs_pred.append({
            "date": f"2026-{month_offset + 1:02d}",
            "actual": None,
            "predicted": int(y_pred_forecast[month_offset]),
        })
    
    # Scatter
    sample_size = min(500, len(X_test))
    indices = np.random.RandomState(RANDOM_STATE).choice(len(X_test), sample_size, replace=False)
    scatter = [
        {
            "actual": int(y_test.iloc[i]),
            "predicted": int(y_pred_test[i]),
        }
        for i in indices
    ]
    
    return {
        "metrics": metrics,
        "actual_vs_predicted": actual_vs_pred,
        "scatter": scatter,
        "feature_importance": feature_importance,
        "tree_info": {
            "depth": int(model.get_depth()),
            "n_leaves": int(model.get_n_leaves()),
        },
    }

def train_random_forest(X_train, y_train, X_test, y_test, X_forecast, feature_names, test_df):
    """Train random forest model."""
    model = RandomForestRegressor(
        n_estimators=200,
        max_depth=12,
        min_samples_leaf=2,
        n_jobs=-1,
        random_state=RANDOM_STATE,
    )
    model.fit(X_train, y_train)
    
    y_pred_test = model.predict(X_test)
    y_pred_forecast = np.maximum(model.predict(X_forecast), 0)
    
    metrics = compute_metrics(y_test.values, y_pred_test)
    
    # Feature importance
    importances = model.feature_importances_
    top_features = np.argsort(importances)[-15:][::-1]
    
    feature_importance = [
        {
            "feature": feature_names[i],
            "value": round(float(importances[i]), 4),
        }
        for i in top_features if i < len(feature_names)
    ]
    
    # Actual vs predicted
    actual_vs_pred = []
    test_df_reset = test_df.reset_index(drop=True)
    for i in range(len(y_pred_test)):
        actual_vs_pred.append({
            "date": f"{int(test_df_reset.iloc[i]['year'])}-{int(test_df_reset.iloc[i]['month']):02d}",
            "actual": int(y_test.iloc[i]),
            "predicted": int(y_pred_test[i]),
        })
    
    # Forecast
    for month_offset in range(12):
        actual_vs_pred.append({
            "date": f"2026-{month_offset + 1:02d}",
            "actual": None,
            "predicted": int(y_pred_forecast[month_offset]),
        })
    
    # Scatter
    sample_size = min(500, len(X_test))
    indices = np.random.RandomState(RANDOM_STATE).choice(len(X_test), sample_size, replace=False)
    scatter = [
        {
            "actual": int(y_test.iloc[i]),
            "predicted": int(y_pred_test[i]),
        }
        for i in indices
    ]
    
    return {
        "metrics": metrics,
        "actual_vs_predicted": actual_vs_pred,
        "scatter": scatter,
        "feature_importance": feature_importance,
        "forest_info": {
            "n_estimators": 200,
            "max_depth": 12,
        },
    }
