import numpy as np
from sklearn.base import clone
from sklearn.model_selection import StratifiedKFold
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import ExtraTreesClassifier, RandomForestClassifier
from lightgbm import LGBMClassifier
from xgboost import XGBClassifier
from sklearn.metrics import matthews_corrcoef

class SuperEnsembleClassifier:
    """
    Stacked Super-Ensemble combining ExtraTrees, LightGBM, XGBoost, and RandomForest
    with a regularized Logistic Regression meta-learner and threshold optimization.
    """
    def __init__(self, random_state=42):
        self.random_state = random_state
        self.models = {
            'ExtraTrees': ExtraTreesClassifier(
                n_estimators=300, max_features='sqrt', min_samples_leaf=1,
                class_weight='balanced', random_state=random_state, n_jobs=-1
            ),
            'LightGBM': LGBMClassifier(
                n_estimators=300, learning_rate=0.05, num_leaves=31,
                colsample_bytree=0.8, subsample=0.8, class_weight='balanced',
                random_state=random_state, verbose=-1, n_jobs=-1
            ),
            'XGBoost': XGBClassifier(
                n_estimators=300, max_depth=5, learning_rate=0.05,
                colsample_bytree=0.8, subsample=0.8, reg_lambda=1.0,
                eval_metric='logloss', random_state=random_state, n_jobs=-1
            ),
            'RandomForest': RandomForestClassifier(
                n_estimators=300, max_features='sqrt', min_samples_leaf=1,
                class_weight='balanced', random_state=random_state, n_jobs=-1
            )
        }
        self.meta_learner = LogisticRegression(C=1.0, max_iter=1000, random_state=random_state)
        self.optimal_threshold = 0.5
        self.trained_models = {}
        self.fitted_meta_learner = None

    def fit(self, X, y, cv_folds=5):
        """Fits base models and trains meta-learner on out-of-fold cross-validated predictions."""
        skf = StratifiedKFold(n_splits=cv_folds, shuffle=True, random_state=self.random_state)
        oof_preds = {name: np.zeros(len(y), dtype=np.float32) for name in self.models}

        # Generate OOF predictions for meta-learner
        for train_idx, val_idx in skf.split(X, y):
            X_tr, y_tr = X[train_idx], y[train_idx]
            X_val, y_val = X[val_idx], y[val_idx]

            for name, model in self.models.items():
                m = clone(model)
                m.fit(X_tr, y_tr)
                oof_preds[name][val_idx] = m.predict_proba(X_val)[:, 1]

        # Stack OOF predictions
        oof_matrix = np.column_stack([oof_preds[name] for name in self.models])
        self.meta_learner.fit(oof_matrix, y)
        self.fitted_meta_learner = self.meta_learner

        # Calibrate optimal decision threshold on OOF probabilities
        meta_oof_proba = self.meta_learner.predict_proba(oof_matrix)[:, 1]
        best_mcc = -1.0
        best_t = 0.5
        for t in np.linspace(0.1, 0.9, 81):
            pred_t = (meta_oof_proba >= t).astype(int)
            mcc = matthews_corrcoef(y, pred_t)
            if mcc > best_mcc:
                best_mcc = mcc
                best_t = t
        self.optimal_threshold = float(best_t)

        # Fit all base models on the full dataset
        for name, model in self.models.items():
            model.fit(X, y)
            self.trained_models[name] = model

        return self

    def predict_proba(self, X):
        """Returns ensemble predicted probabilities [P(inactive), P(active)]."""
        base_preds = np.column_stack([
            self.trained_models[name].predict_proba(X)[:, 1] for name in self.models
        ])
        return self.fitted_meta_learner.predict_proba(base_preds)

    def predict(self, X, threshold=None):
        """Predicts binary class (0 or 1). Uses optimal_threshold if None."""
        t = self.optimal_threshold if threshold is None else threshold
        proba = self.predict_proba(X)[:, 1]
        return (proba >= t).astype(int)
