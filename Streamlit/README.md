# Sensor model comparison

The dashboard loads saved results from `Models_OPC` and `ModelsPJ`. Choose a sensor dataset in the sidebar, select a model family, then compare errors, R² scores or actual and predicted readings.

Use a separate environment compatible with the original Python package pins. Run these commands from this directory so the relative CSV paths resolve.

```sh
python -m pip install -r requirements.txt
python -m streamlit run app.py
```
