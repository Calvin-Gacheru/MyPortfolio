# Calvin Gacheru Mwangi
**Data Scientist & AI Engineer — machine learning, NLP, forecasting and LLM agents**

Nairobi, Kenya | [calvin.g.mwangi@gmail.com](mailto:calvin.g.mwangi@gmail.com) | [Portfolio](https://calvin-gacheru.github.io/MyPortfolio/) | [LinkedIn](https://ke.linkedin.com/in/calvin-gacheru-057672281) | [GitHub](https://github.com/Calvin-Gacheru)

---

## Profile

Final-year BSc Data Science & Analytics student at USIU-Africa. I work on real-world data, much of it African (household surveys, bank campaigns, energy series and Swahili text), and take each project through the full lifecycle: framing the business question, validating the data, choosing metrics that match the decision, evaluating honestly with calibration, backtests and out-of-time tests, then shipping the model as a tested, monitored **FastAPI** service in **Docker** with CI. I also build **LangGraph** agents and **RAG** systems. Every featured project ships with a model card that states its limits. I am looking for graduate and junior roles in data science, machine learning and AI engineering.

---

## Education

**BSc Data Science & Analytics** — Expected 2027
United States International University – Africa (USIU-Africa), Nairobi · final year (Year 4 of 4)

---

## Technical Skills

- **Languages:** Python (advanced), SQL, R, Bash
- **Statistics:** logistic regression with fixed effects and robust errors, average marginal effects, Wilson confidence intervals, Bayesian networks (pgmpy), survival analysis
- **Machine Learning:** scikit-learn, LightGBM, XGBoost, PyTorch (CNNs, transfer learning, YOLO), imbalanced learning, probability calibration, propensity modelling
- **Forecasting:** statsmodels (ETS), global gradient-boosted models, rolling-origin backtesting, MASE, empirical prediction intervals
- **NLP & Retrieval:** TF-IDF and character n-grams, text normalisation for Swahili and Sheng, BM25, Reciprocal Rank Fusion, MRR and Recall@k evaluation
- **AI Engineering:** LangGraph, LangChain, RAG, tool calling, pgvector, Qdrant, sentence-transformer embeddings, Groq, DeepSeek, Ollama, sandboxed code execution
- **Explainability:** SHAP, permutation importance, Grad-CAM, Integrated Gradients, error analysis
- **MLOps:** FastAPI, Pydantic, Docker, GitHub Actions CI, DVC, pandera data validation, pytest, Prometheus, PSI drift monitoring, GHCR
- **Data & BI:** pandas, NumPy, PostgreSQL, SQLAlchemy, ETL, Plotly, Matplotlib, Power BI, Streamlit

---

## Featured Projects

### Bank Marketing Targeting — Who Should a Bank Call? · [GitHub](https://github.com/Calvin-Gacheru/bank-marketing-targeting) · 2026
*Python · LightGBM · scikit-learn · FastAPI · Docker · DVC · Prometheus*

- Built a propensity model on **41,188 real telemarketing calls** where 89% of clients say no. Removed the leaky call-duration feature, which is only known after the call. Test ROC-AUC 0.814, PR-AUC 0.493 and **4.8× top-decile lift**; calling the top 20% reaches 66% of buyers.
- Converted calibrated probabilities into a decision in money terms (call only when expected profit is positive): **72% fewer calls and 81% more profit** than calling everyone, with a sensitivity grid over call cost and sale value.
- Ran an out-of-time stress test across the 2008 financial crisis: AUC falls from 0.81 to 0.61, and a simpler client-only model transfers better (0.67). Served via a FastAPI scoring API that returns a call / don't-call decision.

### Financial Inclusion in East Africa — Who Is Banked, and Why? · [GitHub](https://github.com/Calvin-Gacheru/financial-inclusion-east-africa) · 2026
*Python · statsmodels · LightGBM · FastAPI · pandera · Docker*

- Analysed FinScope survey data on **23,524 adults** in Kenya, Rwanda, Tanzania and Uganda. Kenya leads at 25.1% banked vs 8.6–11.5% elsewhere; tertiary education carries about 20× the adjusted odds of no schooling.
- Separated real gaps from composition with fixed-effects logistic regression and marginal effects: the gender gap falls from 8.3 to 4.0 points after controls, and the rural gap from 6.2 to 2.4.
- Built a calibrated account-ownership model (**ROC-AUC 0.867**, selected on PR-AUC) that identifies a "near-banked" segment: 22% of Kenya's unbanked adults have a banked profile.

### Swahili Sentiment API · [GitHub](https://github.com/Calvin-Gacheru/swahili-sentiment-api) · 2026
*Python · scikit-learn · FastAPI · Docker · Prometheus · AfriSenti*

- Built sentiment analysis for noisy Swahili, Sheng and code-mixed tweets, with normalisation for SMS spellings, hashtags and stretched letters. Compared six models under stratified 5-fold CV, selecting on macro-F1 because complaints are the minority class.
- Reached macro-F1 0.492, **twice the majority baseline**, and 83% accuracy on confident predictions; documented error analysis and limits. Shipped as a Dockerised FastAPI with a web demo, privacy-preserving logs and PSI drift reports.

### African News Explorer — Topic Classification & Hybrid Search · [GitHub](https://github.com/Calvin-Gacheru/african-news-explorer) · 2026
*Python · scikit-learn · BM25 · FastAPI · Docker · MasakhaNEWS*

- Wrote a search engine from scratch for Swahili and English news: BM25 on sparse matrices plus TF-IDF, fused with Reciprocal Rank Fusion. On a known-item benchmark it reaches **MRR@10 of 0.80 and 0.86** and beats each retriever alone.
- Trained topic classifiers on headline and body n-grams (macro-F1 0.79 Swahili, 0.92 English); data validation found and removed photo-gallery stubs.

### Africa Energy & CO₂ to 2030 — Backtested Forecasts · [GitHub](https://github.com/Calvin-Gacheru/africa-energy-forecast) · 2026
*Python · statsmodels · LightGBM · Plotly · GitHub Actions*

- Forecast electricity, CO₂ and renewables share for all 54 African countries. Compared naive, drift, damped ETS, a global LightGBM and a median ensemble on **41,310 rolling-origin backtested forecasts**; simple methods won.
- Built 80% intervals from real past errors and a pipeline that re-runs every week, republishing the dashboard only when quality gates pass.

### MyAnalyst — Autonomous Data Analysis Agent · [GitHub](https://github.com/Calvin-Gacheru/Automated-Junior-Analyst) · 2026
*Python · LangGraph · FastAPI · PostgreSQL/pgvector · Docker · DeepSeek*

- Built an analysis workspace where a LangGraph agent profiles, cleans and forecasts uploaded CSV/XLSX data before any question is asked, and routes each question to a quantitative, document or hybrid track.
- Ran LLM-generated pandas code in a network-isolated, non-root, resource-limited Docker sandbox with automatic retries; the hybrid track checks computed figures against document targets and cites its sources.

---

## Additional Projects

- **MPALA — cattle identification from muzzle photos** (PyTorch, YOLO, ResNet50; team of two): **90.4% rank-1** re-identification on 39 cows never seen in training, split by animal with zero leakage; weaknesses on one-shot enrolment reported openly.
- **MamaGuard — maternal risk detection** (XGBoost, SHAP, Africa's Talking): risk scores for preeclampsia, gestational diabetes and anaemia with a SHAP explanation for every flag and SMS follow-ups; high-risk F1 about 0.88 on synthetic data, not clinically validated.
- **LexiAssist — explainable handwriting screening** (PyTorch, Grad-CAM): fine-tuned ResNet18 with writer-aware group cross-validation and a recall-first threshold (≥ 0.90).
- **AI Knowledge Retrieval System** (LangChain, pgvector, Groq, FastAPI): RAG over support PDFs with grounded answers, query logging and a feedback loop.
- **MySaidi — AI productivity assistant** (LangGraph, Groq, PostgreSQL): agent that turns conversation into tool calls on tasks, calendar and habits; PWA with JWT auth.
- **Stroke prediction with Bayesian networks** (pgmpy): causal DAG with exact inference by variable elimination, structure validated with BIC/BDeu.

All 24 projects: [calvin-gacheru.github.io/MyPortfolio/projects.html](https://calvin-gacheru.github.io/MyPortfolio/projects.html)

---

## Experience

### Data Science Intern — Prodigy InfoTech
*Remote · completed with outstanding remarks | Sep 2025*

- Delivered four end-to-end projects on real-world datasets: exploratory analysis, predictive modelling, customer-churn analytics and NLP sentiment analysis.
- Shipped each as a documented, reproducible repository, with emphasis on data-quality checks and model interpretability.

---

## Certifications & Languages

- **Build AI Agents using LangGraph** — Simplilearn (credential 10119397) — Apr 2026
- **Data Science Internship, Certificate of Completion** — Prodigy InfoTech (PIT/SEP25/00116) — Oct 2025

**Languages:** English (native) | Swahili (native)

**Referees:** available on request.
