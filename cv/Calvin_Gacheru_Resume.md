# Calvin Gacheru Mwangi
**Data Scientist & AI Engineer — machine learning, NLP, forecasting and LLM agents**

Nairobi, Kenya | [calvin.g.mwangi@gmail.com](mailto:calvin.g.mwangi@gmail.com) | [Portfolio](https://calvin-gacheru.github.io/MyPortfolio/) | [LinkedIn](https://ke.linkedin.com/in/calvin-gacheru-057672281) | [GitHub](https://github.com/Calvin-Gacheru)

---

## Summary

Final-year BSc Data Science & Analytics student at USIU-Africa who turns real-world data, much of it African, into decisions and deployed models. I frame the business question, validate the data, evaluate honestly (calibration, backtests, out-of-time tests) and ship models as tested, monitored **FastAPI** services in **Docker**. Seeking graduate or junior roles in data science, machine learning or AI engineering.

---

## Skills

- **Languages:** Python (advanced), SQL, R, Bash | spoken: English, Swahili (both native)
- **ML & Statistics:** scikit-learn, LightGBM, XGBoost, PyTorch, statsmodels, logistic regression and marginal effects, calibration, time-series forecasting and backtesting, NLP, information retrieval (BM25), SHAP
- **AI Engineering:** LangGraph, LangChain, RAG, tool calling, pgvector, Qdrant, Groq, DeepSeek, Ollama
- **MLOps:** FastAPI, Docker, GitHub Actions CI, DVC, pandera data validation, pytest, Prometheus, PSI drift monitoring
- **Data & BI:** pandas, NumPy, PostgreSQL, ETL, Plotly, Power BI, Streamlit

---

## Projects

### Bank Marketing Targeting — Who Should a Bank Call? · [GitHub](https://github.com/Calvin-Gacheru/bank-marketing-targeting) · 2026
*Python · LightGBM · scikit-learn · FastAPI · Docker · Prometheus*

- Built a propensity model on **41,188 real telemarketing calls**, removing a leaky call-duration feature; ROC-AUC 0.814 and **4.8× top-decile lift**.
- Turned calibrated probabilities into a profit rule: **72% fewer calls, 81% more profit** than calling everyone. Stress-tested it across the 2008 crisis (AUC 0.81 → 0.61).

### Financial Inclusion in East Africa · [GitHub](https://github.com/Calvin-Gacheru/financial-inclusion-east-africa) · 2026
*Python · statsmodels · LightGBM · FastAPI · pandera*

- Measured who is banked in four countries (**23,524 adults**) with fixed-effects logistic regression; showed half the 8.3-point gender gap is explained by education and work.
- Built a calibrated account-ownership model (**ROC-AUC 0.867**) that sizes a "near-banked" segment: 22% of Kenya's unbanked adults.

### Swahili Sentiment API · [GitHub](https://github.com/Calvin-Gacheru/swahili-sentiment-api) · 2026
*Python · scikit-learn · FastAPI · Docker · Prometheus*

- Built sentiment analysis for Swahili, Sheng and code-mixed tweets: six models under stratified CV, **twice the baseline macro-F1**, 83% accuracy on confident predictions. Shipped as a Dockerised FastAPI with PSI drift reports.

### African News Explorer — Classification & Search · [GitHub](https://github.com/Calvin-Gacheru/african-news-explorer) · 2026
*Python · scikit-learn · BM25 · FastAPI · Docker*

- Wrote a hybrid search engine from scratch (BM25 + TF-IDF fused with Reciprocal Rank Fusion) for Swahili and English news: **MRR@10 of 0.80 and 0.86**, beating each retriever alone. Topic classifiers reach macro-F1 0.79 and 0.92.

### Africa Energy & CO₂ Forecast to 2030 · [GitHub](https://github.com/Calvin-Gacheru/africa-energy-forecast) · 2026
*Python · statsmodels · LightGBM · Plotly · GitHub Actions*

- Compared five forecasting methods on **41,310 backtested forecasts** for all 54 African countries; simple drift and ensemble methods beat a global LightGBM. Pipeline re-runs weekly and republishes a dashboard only if quality gates pass.

### MyAnalyst — Autonomous Data Analysis Agent · [GitHub](https://github.com/Calvin-Gacheru/Automated-Junior-Analyst) · 2026
*Python · LangGraph · FastAPI · PostgreSQL/pgvector · Docker · DeepSeek*

- Built a LangGraph agent that profiles, cleans and forecasts uploaded data, and answers questions by running self-correcting pandas code in a network-isolated Docker sandbox, with answers cited from documents via RAG.

**Also:** MPALA cattle re-identification (PyTorch, YOLO; **90.4% rank-1** on unseen cows) | MamaGuard maternal-risk scoring (XGBoost, SHAP) | LexiAssist (Grad-CAM, writer-aware CV) | RAG support assistant (LangChain, pgvector) | [all 24 projects](https://calvin-gacheru.github.io/MyPortfolio/projects.html)

---

## Experience

### Data Science Intern — Prodigy InfoTech
*Remote · completed with outstanding remarks | Sep 2025*

- Delivered four end-to-end projects (EDA, predictive modelling, churn, NLP sentiment) as reproducible, documented repos.

---

## Education & Certifications

- **BSc Data Science & Analytics** — USIU-Africa, Nairobi (final year) — Expected 2027
- **Build AI Agents using LangGraph** — Simplilearn — Apr 2026
- **Data Science Internship, Certificate of Completion** — Prodigy InfoTech — Oct 2025
