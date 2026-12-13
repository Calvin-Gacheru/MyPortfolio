# Calvin Gacheru Mwangi
**Data Scientist & Analyst — statistics, experimentation, forecasting and machine learning**

Nairobi, Kenya | [calvin.g.mwangi@gmail.com](mailto:calvin.g.mwangi@gmail.com) | [Portfolio](https://calvin-gacheru.github.io/MyPortfolio/) | [LinkedIn](https://ke.linkedin.com/in/calvin-gacheru-057672281) | [GitHub](https://github.com/Calvin-Gacheru)

---

## Profile

Final-year Data Science & Analytics student at USIU-Africa who turns messy, real-world data into decisions: which customers to target, whether a change should ship, and where the numbers are heading. I work in **SQL** and **Python**, design and analyse experiments, model data for reporting and evaluate honestly; every analysis ends in a written recommendation. I also build **LLM agents** and **RAG** systems. Seeking graduate and junior roles in data science and analytics.

---

## Education

**BSc Data Science & Analytics** — United States International University – Africa (USIU-Africa), Nairobi · final year (Year 4 of 4) · *Expected 2027*

---

## Technical Skills

- **Languages:** Python (advanced), SQL, R, Bash
- **Experimentation:** A/B test design, power analysis, SRM checks, CUPED, sequential testing, Holm correction
- **Statistics:** fixed-effects logistic regression, marginal effects, survival analysis, Bayesian networks
- **Analytics & BI:** dbt, DuckDB, PostgreSQL, star schemas, cohort analysis, pandas, Power BI, Plotly
- **Forecasting:** ETS, gradient-boosted models, rolling-origin backtesting, MASE, prediction intervals
- **Machine learning:** scikit-learn, LightGBM, XGBoost, PyTorch, NLP, calibration, propensity modelling, SHAP
- **Deployment:** FastAPI, Docker, GitHub Actions, pytest, pandera, Prometheus, drift monitoring
- **AI engineering:** LangGraph, LangChain, RAG, tool calling, pgvector, Qdrant, Groq, Ollama

---

## Data Science & Analytics Projects

### [Bank Marketing Targeting — Who Should a Bank Call?](https://github.com/Calvin-Gacheru/bank-marketing-targeting) (2026)
*Python · LightGBM · scikit-learn · FastAPI · Docker · DVC*
- Built a propensity model on **41,188 real telemarketing calls** where 89% of clients say no, removing a leaky feature only known after the call. Test ROC-AUC 0.814 and **4.8× top-decile lift**.
- Turned calibrated probabilities into a profit rule (call only when expected profit is positive): **72% fewer calls and 81% more profit** than calling everyone.
- Stress-tested it across the 2008 financial crisis (AUC 0.81 → 0.61), where a simpler model transfers better.

### [A/B Testing & Experimentation Toolkit](https://github.com/Calvin-Gacheru/ab-testing-experimentation) (2026)
*Python · SciPy · statsmodels · pytest*
- Wrote an installable toolkit (**42 unit tests**) covering an experiment end to end: sample size, sample-ratio checks, effect intervals, Holm correction, CUPED, sequential boundaries and a ship rule.
- Analysed two real experiments on **154,189 users**: advised **not shipping** a game change (7-day retention −0.82 pp, p = 0.006) and **shipping** an email (+$0.77 per customer).
- Showed by simulation that daily peeking lifts false positives from 5% to 22%; sequential boundaries hold them at 5.2%.

### [E-Commerce Analytics — dbt Star Schema & KPI Marts](https://github.com/Calvin-Gacheru/E-Commerce-Analytics) (2026)
*SQL · dbt · DuckDB · Python · Jupyter*
- Modelled **100k Olist marketplace orders** from 9 raw tables into staging, a Kimball star schema (4 facts, 4 dimensions) and revenue, cohort and delivery marts, guarded by **179 data tests**.
- Found that GMV grew about 8× in 2017 (R$ 15.7M in total) but only 3% of customers buy again, and that late deliveries, not freight cost, drive bad reviews (**4.3 vs 1.7 stars**).

### [Financial Inclusion in East Africa — Who Is Banked, and Why?](https://github.com/Calvin-Gacheru/financial-inclusion-east-africa) (2026)
*Python · statsmodels · LightGBM · FastAPI · pandera*
- Analysed FinScope survey data on **23,524 adults** in Kenya, Rwanda, Tanzania and Uganda: Kenya leads at 25.1% banked vs 8.6–11.5% elsewhere.
- Separated real gaps from composition with fixed-effects logistic regression: the gender gap falls from 8.3 to 4.0 points after controls, and the rural gap from 6.2 to 2.4.
- Built a calibrated ownership model (**ROC-AUC 0.867**) that sizes a "near-banked" segment: 22% of Kenya's unbanked adults.

### [Africa Energy & CO₂ to 2030 — Backtested Forecasts](https://github.com/Calvin-Gacheru/africa-energy-forecast) (2026)
*Python · statsmodels · LightGBM · Plotly · GitHub Actions*
- Forecast electricity, CO₂ and renewables share for all 54 African countries, comparing five methods on **41,310 rolling-origin backtested forecasts**; simple methods beat a global LightGBM.
- Built 80% intervals from real past errors and a pipeline that re-runs weekly, republishing the dashboard only when quality gates pass.

### [Swahili Sentiment API](https://github.com/Calvin-Gacheru/swahili-sentiment-api) (2026)
*Python · scikit-learn · FastAPI · Docker · Prometheus*
- Classified sentiment in Swahili, Sheng and code-mixed tweets, comparing six models under stratified 5-fold CV: **twice the baseline macro-F1** and 83% accuracy on confident predictions. Shipped as a Dockerised API with drift reports.

### [African News Explorer — Topic Classification & Hybrid Search](https://github.com/Calvin-Gacheru/african-news-explorer) (2026)
*Python · scikit-learn · BM25 · FastAPI*
- Wrote a hybrid search engine from scratch (BM25 + TF-IDF with Reciprocal Rank Fusion) for Swahili and English news: **MRR@10 of 0.80 and 0.86**. Topic classifiers reach macro-F1 0.79 and 0.92.

---

## AI Engineering Projects

### [MyAnalyst — Autonomous Data Analysis Agent](https://github.com/Calvin-Gacheru/Automated-Junior-Analyst) (2026)
*Python · LangGraph · FastAPI · PostgreSQL/pgvector · Docker*
- Built a LangGraph agent that profiles, cleans and forecasts uploaded data, then answers questions by running self-correcting pandas code in a network-isolated Docker sandbox, citing documents via RAG.

- **AI Knowledge Retrieval System** (LangChain, pgvector, Groq): RAG over support PDFs with grounded answers, query logging and a feedback loop.
- **MySaidi** (LangGraph, Groq, PostgreSQL): conversational agent that manages tasks, calendar and habits through tool calls.

---

## Additional Machine Learning Projects

- **MPALA — cattle identification from muzzle photos** (PyTorch, YOLO, ResNet50; team of two): **90.4% rank-1** on 39 cows never seen in training.
- **MamaGuard — maternal risk detection** (XGBoost, SHAP): risk scores with a SHAP explanation for every flag and SMS follow-ups; synthetic data, not clinically validated.
- **LexiAssist — handwriting screening** (PyTorch, Grad-CAM): ResNet18 with writer-aware cross-validation.
- **Stroke prediction with Bayesian networks** (pgmpy): causal DAG with exact inference.

All 26 projects: [calvin-gacheru.github.io/MyPortfolio/projects.html](https://calvin-gacheru.github.io/MyPortfolio/projects.html)

---

## Experience

### Data Science Intern — Prodigy InfoTech (Sep 2025)
*Remote · completed with outstanding remarks*
- Delivered four end-to-end projects on real-world datasets: exploratory analysis, predictive modelling, customer-churn analytics and NLP sentiment analysis.
- Shipped each as a documented, reproducible repository with data-quality checks.

---

## Certifications & Languages

- **Build AI Agents using LangGraph** — Simplilearn (credential 10119397) · Apr 2026
- **Data Science Internship, Certificate of Completion** — Prodigy InfoTech (PIT/SEP25/00116) · Oct 2025
- **Languages:** English (native), Swahili (native)
- **Referees:** available on request.
