# 📊 Model Comparison Chart - Quick Visual Reference

## Side-by-Side Model Comparison

```
╔═══════════════════════════════════════════════════════════════════════════════╗
║                         REGRESSION MODELS COMPARISON                          ║
╚═══════════════════════════════════════════════════════════════════════════════╝

┌────────────────────┬─────────────────────┬─────────────────────┬──────────────────────┐
│                    │  LINEAR REGRESSION  │   DECISION TREE     │   RANDOM FOREST ⭐   │
├────────────────────┼─────────────────────┼─────────────────────┼──────────────────────┤
│ ALGORITHM          │ Ordinary Least      │ CART (Recursive     │ Ensemble of 200      │
│                    │ Squares (OLS)       │ Binary Splitting)   │ Decision Trees       │
├────────────────────┼─────────────────────┼─────────────────────┼──────────────────────┤
│ FORMULA            │ y = β₀ + β₁x₁ +     │ If-Then Rules       │ Average of 200       │
│                    │ β₂x₂ + ... + ε      │ (Tree Structure)    │ Tree Predictions     │
├────────────────────┼─────────────────────┼─────────────────────┼──────────────────────┤
│ PREPROCESSING      │ StandardScaler      │ None                │ None                 │
│                    │ (mean=0, std=1)     │                     │                      │
├────────────────────┼─────────────────────┼─────────────────────┼──────────────────────┤
│ HYPERPARAMETERS    │ • fit_intercept=True│ • max_depth = 8     │ • n_estimators = 200 │
│                    │ • normalize=False   │ • min_samples_leaf  │ • max_depth = 12     │
│                    │                     │   = 3               │ • min_samples_leaf=2 │
│                    │                     │ • random_state=42   │ • n_jobs = -1        │
│                    │                     │                     │ • random_state = 42  │
├────────────────────┼─────────────────────┼─────────────────────┼──────────────────────┤
│ TRAINING TIME      │ < 1 second          │ ~5 seconds          │ ~30 seconds          │
├────────────────────┼─────────────────────┼─────────────────────┼──────────────────────┤
│ PREDICTION TIME    │ Instant             │ Fast                │ Fast                 │
├────────────────────┼─────────────────────┼─────────────────────┼──────────────────────┤
│ MAE (Typical)      │ 180 flights         │ 160 flights         │ 140 flights          │
├────────────────────┼─────────────────────┼─────────────────────┼──────────────────────┤
│ RMSE (Typical)     │ 250 flights         │ 230 flights         │ 200 flights          │
├────────────────────┼─────────────────────┼─────────────────────┼──────────────────────┤
│ R² (Typical)       │ 0.72                │ 0.78                │ 0.85                 │
├────────────────────┼─────────────────────┼─────────────────────┼──────────────────────┤
│ MAPE (Typical)     │ 12%                 │ 10%                 │ 8%                   │
├────────────────────┼─────────────────────┼─────────────────────┼──────────────────────┤
│ INTERPRETABILITY   │ ⭐⭐⭐⭐⭐          │ ⭐⭐⭐              │ ⭐⭐                 │
│                    │ (Coefficients show  │ (Can visualize tree │ (Feature importance  │
│                    │ exact feature       │ rules)              │ only - no single     │
│                    │ weights)            │                     │ equation)            │
├────────────────────┼─────────────────────┼─────────────────────┼──────────────────────┤
│ COMPLEXITY         │ Low                 │ Medium              │ High                 │
├────────────────────┼─────────────────────┼─────────────────────┼──────────────────────┤
│ HANDLES NON-       │ ❌ No               │ ✅ Yes              │ ✅ Yes               │
│ LINEAR PATTERNS    │ (Assumes linear)    │                     │                      │
├────────────────────┼─────────────────────┼─────────────────────┼──────────────────────┤
│ HANDLES FEATURE    │ ❌ No               │ ✅ Yes              │ ✅ Yes               │
│ INTERACTIONS       │ (Needs manual       │ (Automatic)         │ (Automatic)          │
│                    │ interaction terms)  │                     │                      │
├────────────────────┼─────────────────────┼─────────────────────┼──────────────────────┤
│ OVERFITTING RISK   │ Low                 │ High (single tree)  │ Low (averaging)      │
├────────────────────┼─────────────────────┼─────────────────────┼──────────────────────┤
│ BEST FOR           │ • Baseline model    │ • Understanding     │ • Best accuracy      │
│                    │ • Interpretability  │   patterns          │ • Production         │
│                    │ • Fast predictions  │ • Rule extraction   │   deployment         │
│                    │ • Feature insights  │ • Medium complexity │ • Complex patterns   │
├────────────────────┼─────────────────────┼─────────────────────┼──────────────────────┤
│ LIMITATIONS        │ • Can't model       │ • Overfits easily   │ • Slower training    │
│                    │   non-linearity     │ • Unstable (small   │ • Black-box          │
│                    │ • Assumes constant  │   data changes =    │ • More memory        │
│                    │   variance          │   different tree)   │ • Harder to debug    │
├────────────────────┼─────────────────────┼─────────────────────┼──────────────────────┤
│ OUTPUT FEATURES    │ • Coefficients      │ • Feature           │ • Feature            │
│                    │ • Residual plot     │   importance        │   importance         │
│                    │ • Scatter plot      │ • Tree depth        │ • Forest info        │
│                    │ • Actual vs         │ • Number of leaves  │ • Scatter plot       │
│                    │   predicted         │ • Scatter plot      │ • Actual vs          │
│                    │                     │ • Actual vs         │   predicted          │
│                    │                     │   predicted         │                      │
├────────────────────┼─────────────────────┼─────────────────────┼──────────────────────┤
│ RANK (OVERALL)     │ 🥉 3rd              │ 🥈 2nd              │ 🥇 1st               │
└────────────────────┴─────────────────────┴─────────────────────┴──────────────────────┘
```

---

## 📈 Performance Visualization (ASCII Charts)

### MAE Comparison (Lower is Better)
```
Linear Regression  ████████████████████ 180
Decision Tree      ████████████████ 160
Random Forest      ██████████████ 140  ← BEST
                   ├────────────────────┤
                   0                  200
```

### RMSE Comparison (Lower is Better)
```
Linear Regression  █████████████████████████ 250
Decision Tree      ███████████████████████ 230
Random Forest      ████████████████████ 200  ← BEST
                   ├─────────────────────────┤
                   0                      250
```

### R² Comparison (Higher is Better)
```
Random Forest      █████████████████ 0.85  ← BEST
Decision Tree      ████████████████ 0.78
Linear Regression  ██████████████ 0.72
                   ├──────────────────────┤
                   0                    1.0
```

### MAPE Comparison (Lower is Better)
```
Linear Regression  ████████████ 12%
Decision Tree      ██████████ 10%
Random Forest      ████████ 8%  ← BEST
                   ├──────────────┤
                   0           15%
```

---

## 🎯 Feature Importance (Random Forest - Top 10)

```
┌──────────────────────────┬──────────────────────────────────────┬────────┐
│ Feature                  │ Importance Bar                       │ Value  │
├──────────────────────────┼──────────────────────────────────────┼────────┤
│ route_DEL-BOM            │ ████████████████████████████████████ │ 0.18   │
│ time_index               │ ██████████████████████████████████   │ 0.15   │
│ month_sin                │ ████████████████████████████         │ 0.12   │
│ airline_count            │ ██████████████████████               │ 0.09   │
│ unique_flight_numbers    │ ████████████████████                 │ 0.08   │
│ route_BOM-DEL            │ ██████████████████                   │ 0.07   │
│ month_cos                │ ████████████████                     │ 0.06   │
│ avg_departure_hour       │ ██████████████                       │ 0.05   │
│ avg_duration_min         │ ████████████                         │ 0.04   │
│ route_DEL-CCU            │ ██████████                           │ 0.03   │
└──────────────────────────┴──────────────────────────────────────┴────────┘
                           └──────────────────────┘
                                  0.00 → 0.20
```

---

## 🔄 Model Selection Decision Tree

```
                    ┌─────────────────────┐
                    │  What's Priority?   │
                    └──────────┬──────────┘
                               │
              ┌────────────────┴────────────────┐
              │                                 │
        Interpretability?                   Accuracy?
              │                                 │
              ▼                                 ▼
    ┌─────────────────┐              ┌──────────────────┐
    │ LINEAR          │              │ RANDOM FOREST ⭐ │
    │ REGRESSION      │              │                  │
    │                 │              │ • Best metrics   │
    │ • Coefficients  │              │ • R² = 0.85      │
    │ • Feature       │              │ • MAPE = 8%      │
    │   weights       │              │ • Production-    │
    │ • Fast          │              │   ready          │
    └─────────────────┘              └──────────────────┘
              │
              ▼
    Need rules/logic?
              │
              ▼
    ┌─────────────────┐
    │ DECISION TREE   │
    │                 │
    │ • If-then rules │
    │ • Medium        │
    │   accuracy      │
    │ • R² = 0.78     │
    └─────────────────┘
```

---

## 📊 Metric Interpretation Guide

### MAE (Mean Absolute Error)
```
MAE = 140 flights
     ▼
On average, predictions are off by 140 flights
     ▼
Example: Actual = 2500, Predicted could be 2360-2640
```

### RMSE (Root Mean Squared Error)
```
RMSE = 200 flights (> MAE)
      ▼
Penalizes large errors more heavily
      ▼
If you have a few predictions that are WAY off,
RMSE will be much higher than MAE
```

### R² (R-squared)
```
R² = 0.85 (85%)
    ▼
Model explains 85% of variance in the data
    ▼
Perfect predictions = 1.0
Random guessing ≈ 0.0
Worse than random = < 0.0
```

### MAPE (Mean Absolute Percentage Error)
```
MAPE = 8%
      ▼
On average, predictions are 8% off
      ▼
Example: Actual = 2500 flights
         8% error = 200 flights
         Predicted ≈ 2300-2700
```

---

## 🎓 When Professor Asks "Why This Model?"

### Why Random Forest Wins?

```
┌─────────────────────────────────────────────────────────────┐
│                     Random Forest Advantage                 │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Single Decision Tree:                                      │
│  ┌────┐                                                     │
│  │Tree│ → Prediction = 2500 (might overfit)                │
│  └────┘                                                     │
│                                                             │
│  Random Forest (200 Trees):                                 │
│  ┌────┐ → 2400                                             │
│  │Tr 1│                                                     │
│  └────┘                                                     │
│  ┌────┐ → 2500                                             │
│  │Tr 2│                                                     │
│  └────┘                                                     │
│  ┌────┐ → 2350         Average = 2430 ← More stable!       │
│  │Tr 3│                                                     │
│  └────┘                                                     │
│   ...                                                       │
│  ┌────┐ → 2420                                             │
│  │Tr200│                                                    │
│  └────┘                                                     │
│                                                             │
│  Result: Individual tree errors cancel out through          │
│          averaging (variance reduction)                     │
└─────────────────────────────────────────────────────────────┘
```

### Why Not Just Use Linear Regression?

```
Aviation Data Pattern:
─────────────────────────────────────────
         ╱‾‾‾╲    ╱‾‾‾╲    ╱‾‾‾╲
Flights ╱     ╲  ╱     ╲  ╱     ╲
       ╱       ╲╱       ╲╱       ╲
      ╱   Summer peaks, monsoon dips
     ╱    (Non-linear seasonality)
    ╱
   ╱──────────────────────────────────► Time

Linear Regression tries to fit:
        ╱
       ╱
      ╱  ← Straight line can't capture curves!
     ╱
    ╱
   ╱──────────────────────────────────► Time

Random Forest captures:
         ╱‾‾‾╲    ╱‾‾‾╲    ╱‾‾‾╲
        ╱     ╲  ╱     ╲  ╱     ╲  ← Fits curves!
       ╱       ╲╱       ╲╱       ╲
   ───────────────────────────────────► Time
```

---

## 🔍 Model Complexity Spectrum

```
Simple                                              Complex
  ◄────────────────────────────────────────────────────►

Linear          Decision Tree        Random Forest
Regression         (1 tree)          (200 trees)
   │                  │                     │
   │                  │                     │
   │                  │                     │
   ▼                  ▼                     ▼

Fast            Medium              Slow
Interpretable   Somewhat            Black-box
Linear only     Non-linear          Non-linear
No interactions Interactions        Interactions
Low accuracy    Medium accuracy     High accuracy

R² = 0.72       R² = 0.78           R² = 0.85 ⭐
```

---

## 💡 Key Takeaway Summary

```
╔═══════════════════════════════════════════════════════════════╗
║                     BOTTOM LINE                               ║
╠═══════════════════════════════════════════════════════════════╣
║                                                               ║
║  Use LINEAR REGRESSION when:                                  ║
║  • You need to explain "why" to stakeholders                  ║
║  • You need coefficient values (feature weights)              ║
║  • Speed is critical                                          ║
║  • Data is truly linear                                       ║
║                                                               ║
║  Use DECISION TREE when:                                      ║
║  • You need if-then rules                                     ║
║  • You want to visualize decision logic                       ║
║  • Medium accuracy is acceptable                              ║
║  • You have categorical features                              ║
║                                                               ║
║  Use RANDOM FOREST when: ⭐                                   ║
║  • Accuracy is the top priority                               ║
║  • You have enough computational resources                    ║
║  • You can sacrifice some interpretability                    ║
║  • You're deploying to production                             ║
║                                                               ║
║  FOR THIS PROJECT: Random Forest wins because:                ║
║  • Aviation data has complex seasonality (non-linear)         ║
║  • Route × time interactions matter                           ║
║  • 15% better accuracy than Linear Regression                 ║
║  • Robust to outliers and noise                               ║
║  • R² = 0.85 is excellent for real-world forecasting          ║
╚═══════════════════════════════════════════════════════════════╝
```

---

## 📌 Print This Page for Quick Reference During Presentation!

**Keep this chart visible on your laptop screen or printed next to you during Q&A.**

---

**Last Updated**: January 2025  
**Author**: Shubh  
**Purpose**: Quick visual reference for model comparison
