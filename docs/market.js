/* Real job posts for work in Egypt, each read in full on 25 December 2026 from the company's own hiring page
   (Workable, Lever, SmartRecruiters, Ashby). Every count on the page comes from this list.
   A tool is listed when the post names it, as a requirement, a nice-to-have or one option of several.
   To add a post: append one line. r = role (da, bi, de, ds, ai), k = positions in "tools", y = years as written. */
window.MARKET = {
  read: "2026-12-25",
  // [tool, topic in data.js that teaches it]
  tools: [
    ["SQL", "sql"], // 0
    ["Python", "python"], // 1
    ["R", "python"], // 2
    ["Scala / Java", "spark"], // 3
    ["Excel", "excel"], // 4
    ["Power BI", "bi"], // 5
    ["Tableau", "bi"], // 6
    ["Looker", "bi"], // 7
    ["Metabase", "bi"], // 8
    ["Qlik", "bi"], // 9
    ["DAX", "bidev"], // 10
    ["Power Query (M)", "bidev"], // 11
    ["IBM Cognos", "bidev"], // 12
    ["SSIS", "bidev"], // 13
    ["SSAS", "bidev"], // 14
    ["SSRS", "bidev"], // 15
    ["SQL Server", "bidev"], // 16
    ["Oracle", "sql"], // 17
    ["PostgreSQL", "sql"], // 18
    ["MongoDB / NoSQL", "dwh"], // 19
    ["ETL / data pipelines", "pipelines"], // 20
    ["Data modelling / warehouse", "dwh"], // 21
    ["Spark", "spark"], // 22
    ["Kafka", "streaming"], // 23
    ["Flink", "streaming"], // 24
    ["Hadoop / Hive", "spark"], // 25
    ["Iceberg / Delta", "spark"], // 26
    ["Airflow", "pipelines"], // 27
    ["Prefect / Dagster", "pipelines"], // 28
    ["Airbyte", "pipelines"], // 29
    ["NiFi", "pipelines"], // 30
    ["dbt", "pipelines"], // 31
    ["Informatica", "pipelines"], // 32
    ["Talend", "pipelines"], // 33
    ["Databricks", "spark"], // 34
    ["Snowflake", "spark"], // 35
    ["BigQuery", "cloud"], // 36
    ["Redshift", "cloud"], // 37
    ["Microsoft Fabric", "bidev"], // 38
    ["Azure Synapse", "cloud"], // 39
    ["Azure Data Factory", "cloud"], // 40
    ["AWS", "cloud"], // 41
    ["Azure", "cloud"], // 42
    ["Google Cloud", "cloud"], // 43
    ["Docker", "linux"], // 44
    ["Kubernetes", "deploy"], // 45
    ["Git", "setup"], // 46
    ["CI/CD", "deploy"], // 47
    ["Terraform", "cloud"], // 48
    ["Statistics", "stats"], // 49
    ["A/B testing", "experiments"], // 50
    ["scikit-learn", "ml"], // 51
    ["XGBoost / LightGBM", "ml"], // 52
    ["PyTorch", "frameworks"], // 53
    ["TensorFlow", "frameworks"], // 54
    ["Hugging Face", "frameworks"], // 55
    ["NLP", "nlp"], // 56
    ["Computer vision", "dl"], // 57
    ["MLOps", "mlops"], // 58
    ["MLflow", "mlops"], // 59
    ["LLMs / GenAI", "llm"], // 60
    ["RAG / vector search", "aieng"], // 61
    ["AI agents", "aieng"], // 62
    ["LangChain / LangGraph", "aieng"], // 63
    ["LLM APIs", "aieng"], // 64
    ["FastAPI / Flask", "deploy"], // 65
  ],
  posts: [
    { r: "ai", c: "Foodics", t: "AI Evaluation Engineer", d: "2026-12-24", y: "3+", remote: 1, k: [1, 46, 47, 60, 62, 64], u: "https://jobs.workable.com/view/e1ehFJmtVj1Y8Pap93PYUA/remote-ai-evaluation-engineer-in-cairo-at-foodics" },
    { r: "de", c: "Optasia", t: "Data Engineer, Fintech", d: "2026-12-11", y: "2–3", k: [0, 1, 19, 20, 21, 22, 23, 27, 30, 41, 45, 47, 48], u: "https://jobs.workable.com/view/bLGpA5JgXMvsyviLrFAcWf/hybrid-data-engineer%2C-fintech-in-cairo-at-optasia" },
    { r: "ai", c: "Bask Health", t: "Machine Learning Engineer, Personalization", d: "2026-12-02", y: "3+", remote: 1, k: [0, 1, 20, 41, 46, 49, 50, 51, 53, 54, 64], u: "https://jobs.workable.com/view/q9taGT2iEkMrt7TzSfCpVK/remote-machine-learning-engineer%2C-personalization-in-egypt-at-bask-health" },
    { r: "ai", c: "Bask Health", t: "Junior Applied AI Engineer", d: "2026-12-02", y: "0–2", remote: 1, k: [0, 1, 41, 46, 60, 61, 63, 64], u: "https://jobs.workable.com/view/1zsiAGqGUQwRnThh8FkGTb/remote-junior-applied-ai-engineer-in-egypt-at-bask-health" },
    { r: "de", c: "Integrant", t: "Principal Data Engineer", d: "2026-11-25", y: "6+", k: [0, 5, 13, 14, 15, 16, 19, 20, 21, 22, 23, 25, 34, 35, 39, 40, 42, 44, 45, 58], u: "https://jobs.workable.com/view/tGSVMBaNsYuSP9s5NCqvzi/hybrid-principal-data-engineer-in-maadi-at-integrant" },
    { r: "ai", c: "", t: "AI Engineer", d: "2026-11-24", y: "", k: [1, 58, 60, 62], u: "https://jobs.workable.com/view/1cbMdFYr6usKeyms8PLraA/ai-engineer-in-cairo-at-company" },
    { r: "ai", c: "Intella", t: "Senior AI and Machine Learning Engineer", d: "2026-11-23", y: "5+", k: [0, 1, 20, 22, 25, 44, 51, 53, 54, 56], u: "https://jobs.workable.com/view/8yAVi3DYNRsngp7UAWixNR/senior-ai-and-machine-learning-engineer-in-maadi-at-intella" },
    { r: "da", c: "Pavago", t: "Data Analyst / Data Engineer", d: "2026-11-18", y: "2+", remote: 1, rec: 1, k: [0, 1, 4, 5, 6, 7, 20, 21], u: "https://jobs.workable.com/view/bCP4TSr1gpyTWWq3mBsRnr/remote-data-analyst-%2F-data-engineer-in-egypt-at-pavago" },
    { r: "ai", c: "Pavago", t: "AI Engineer / AI Automation Specialist", d: "2026-11-18", y: "", remote: 1, rec: 1, k: [1, 60, 62], u: "https://jobs.workable.com/view/3L279s3oWquZDEmoDCQ4Vn/remote-ai-engineer-%2F-ai-automation-specialist-in-egypt-at-pavago" },
    { r: "ds", c: "Nawy Real Estate", t: "Senior Data Science & AI Engineer", d: "2026-11-17", y: "4+", k: [1, 41, 42, 43, 53, 54, 60, 61, 62, 63], u: "https://jobs.workable.com/view/8CwWnGWHzBPs4vT8AUGDKz/hybrid-senior-data-science-%26-ai-engineer-in-cairo-at-nawy-real-estate" },
    { r: "ai", c: "Mondia Group", t: "Agentic AI Engineer", d: "2026-11-10", y: "4+", k: [1, 18, 46, 47, 60, 61, 62, 64], u: "https://jobs.workable.com/view/5FxQAFNndULxWhp3GwqHRa/hybrid-agentic-ai-engineer-in-cairo-at-mondia-group" },
    { r: "ai", c: "SSC HR Solutions", t: "Senior ML Engineer (Telecom/Banking)", d: "2026-11-07", y: "", remote: 1, rec: 1, k: [58], u: "https://jobs.workable.com/view/5eJET5tH756CwkyET3izYj/remote-senior-ml-engineer-(telecom%2Fbanking)-in-cairo-at-ssc-hr-solutions" },
    { r: "de", c: "Huzzle", t: "Data Engineer", d: "2026-11-06", y: "2+", remote: 1, rec: 1, k: [0, 1, 3, 20, 21, 27, 28, 34, 35, 36, 37, 41, 42, 43], u: "https://jobs.workable.com/view/megtrppQUBvM35V9AzcgUm/remote-data-engineer-in-egypt-at-huzzle" },
    { r: "bi", c: "Advansys", t: "Power BI Developer", d: "2026-11-02", y: "3+", k: [4, 5, 49], u: "https://jobs.workable.com/view/wj6jcDyVPY3paxPNxx9j4P/hybrid-power-bi-developer-in-nasr-city-at-advansys" },
    { r: "ai", c: "Lamdax", t: "AI Engineer", d: "2026-10-28", y: "", remote: 1, k: [0, 1, 44, 51, 53, 54, 55], u: "https://jobs.workable.com/view/goKUSzWgZXZZMrM3MTYvEU/remote-ai-engineer-in-egypt-at-lamdax" },
    { r: "de", c: "Nawy Real Estate", t: "Data Engineer", d: "2026-10-27", y: "1+", k: [0, 1, 20, 21, 22, 23, 24, 41, 42, 43], u: "https://jobs.workable.com/view/5ZxyHXxuGsop5ycdWZLUFo/hybrid-data-engineer-in-maadi-at-nawy-real-estate" },
    { r: "de", c: "Nawy Real Estate", t: "Senior Data Engineer", d: "2026-10-27", y: "4+", k: [0, 1, 20, 21, 22, 23, 24, 41, 42, 43], u: "https://jobs.workable.com/view/rzyXJuEba2pfjkYEXpUpMs/hybrid-senior-data-engineer-in-maadi-at-nawy-real-estate" },
    { r: "da", c: "Nawy Real Estate", t: "Senior Data Analyst", d: "2026-10-27", y: "3+", k: [0, 5, 6, 7, 21, 49], u: "https://jobs.workable.com/view/55iuYoWHfciZe1fPB7Swao/hybrid-senior-data-analyst-in-maadi-at-nawy-real-estate" },
    { r: "bi", c: "Müller's Solutions", t: "IBM Cognos Analytics Developer", d: "2026-10-26", y: "5+", k: [0, 1, 12, 16, 17, 18, 20, 21], u: "https://jobs.workable.com/view/7spn12LbtK5jDSUYtGMxP4/ibm-cognos-analytics-developer-in-cairo-at-m%C3%BCller%60s-solutions" },
    { r: "ai", c: "BlackStone eIT", t: "AI Team Lead", d: "2026-10-21", y: "6+", k: [1, 42, 44, 45, 47, 53, 54, 55, 56, 57, 58, 59, 61, 62, 63], u: "https://jobs.workable.com/view/55iCcG1ji31BnipD67caGj/ai-team-lead-in-cairo-at-blackstone-eit" },
    { r: "ai", c: "Nawy Real Estate", t: "Lead AI Engineer", d: "2026-10-19", y: "6+", k: [1, 20, 41, 42, 43, 47, 50, 51, 52, 53, 56, 58, 60, 61, 62, 63], u: "https://jobs.workable.com/view/awCFtGY9PmLxM3QGZW3jrt/hybrid-lead-ai-engineer-in-cairo-at-nawy-real-estate" },
    { r: "bi", c: "Robusta Technology Group", t: "Senior Power BI Developer - RTG", d: "2026-10-18", y: "5+", remote: 1, k: [0, 5, 10, 11, 20, 21, 38, 42], u: "https://jobs.workable.com/view/azTxrSTHgZby79EqtVcR1d/remote-senior-power-bi-developer---rtg-in-cairo-at-robusta-technology-group" },
    { r: "bi", c: "Advansys", t: "BI Reporting & Data Modeling", d: "2026-10-11", y: "1–3", k: [0, 17, 21], u: "https://jobs.workable.com/view/w5gf3ZqmTZQjrLDja1SeUW/hybrid-bi-reporting-%26-data-modeling-in-6th-of-october-city-at-advansys" },
    { r: "de", c: "Integrant", t: "Senior Lead Data Engineer", d: "2026-10-07", y: "10–12", k: [0, 1, 3, 5, 6, 7, 9, 13, 14, 16, 17, 19, 20, 21, 22, 23, 25, 26, 27, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 58, 59, 60, 62, 63, 64], u: "https://jobs.workable.com/view/vozp8eCPyLTadM8UKqxk62/hybrid-senior-lead-data-engineer-in-cairo-at-integrant" },
    { r: "de", c: "Egyptian Banks Company", t: "Leader, Data Engineering", d: "2026-10-06", y: "6+", k: [0, 5, 6, 9, 19, 20, 21, 23, 25, 27, 30, 32, 34, 35, 38, 47], u: "https://jobs.workable.com/view/hmxjMj6jDLEiu2AjNDbaYL/leader%2C-data-engineering-in-new-cairo-city-at-egyptian-banks-company" },
    { r: "ai", c: "Envision Employment Solutions", t: "AI Stack Development Lead", d: "2026-10-05", y: "12+", rec: 1, k: [0, 1, 5, 32, 34, 38, 39, 40, 42, 58, 60, 62, 63, 64], u: "https://jobs.workable.com/view/gruDn4T4JNYQHZnnu6V5ca/hybrid-ai-stack-development-lead-in-new-cairo-city-at-envision-employment-solutions" },
    { r: "ai", c: "SSC HR Solutions", t: "Senior ML Engineer", d: "2026-10-04", y: "4+", remote: 1, rec: 1, k: [0, 1, 22, 58, 59], u: "https://jobs.workable.com/view/dG16ED95TusX4Qj6TWNxRt/remote-senior-ml-engineer-in-cairo-at-ssc-hr-solutions" },
    { r: "de", c: "SSC HR Solutions", t: "Senior Data Engineer (Spark)", d: "2026-09-23", y: "", remote: 1, rec: 1, k: [20, 21, 22, 26], u: "https://jobs.workable.com/view/ebiTsaxBRv8FMPYFWgkh32/remote-senior-data-engineer-(spark)-in-cairo-at-ssc-hr-solutions" },
    { r: "de", c: "SSC HR Solutions", t: "Senior Data Engineer (Flink)", d: "2026-09-17", y: "", remote: 1, rec: 1, k: [0, 1, 3, 21, 23, 24, 26, 27, 44, 45], u: "https://jobs.workable.com/view/2abEfYtAaNjApw4ZxpXX9A/remote-senior-data-engineer-(flink)-in-cairo-at-ssc-hr-solutions" },
    { r: "de", c: "Robusta Technology Group", t: "Lead Data Engineer - RTG", d: "2026-09-17", y: "", k: [0, 1, 20, 21, 47], u: "https://jobs.workable.com/view/hXvXoHGdJUHLseMZ2Mh5Pb/hybrid-lead-data-engineer---rtg-in-cairo-at-robusta-technology-group" },
    { r: "ds", c: "AIS", t: "Data Scientist", d: "2026-09-09", y: "2+", k: [0, 1, 2, 5, 6, 20, 22, 25, 41, 42, 43, 49, 51, 53, 54, 58], u: "https://jobs.workable.com/view/46stQVQkb3sg2JFjEGrQoP/hybrid-data-scientist-in-cairo-at-ais" },
    { r: "ai", c: "Witness AI", t: "Machine Learning Engineer", d: "2026-09-04", y: "2–5+", remote: 1, k: [1, 22, 23, 27, 41, 42, 43, 44, 45, 47, 53, 56, 60], u: "https://jobs.ashbyhq.com/witnessai/17fc7435-f9b0-4c70-b582-d8f86d4f4d4c" },
    { r: "da", c: "Linah Group", t: "Data Analyst - Agriculture Sector", d: "2026-09-03", y: "3+", k: [0, 1, 2, 4, 5, 6, 7], u: "https://jobs.workable.com/view/9NCH2a7wnPm8ZGCBNPQsdU/data-analyst---agriculture-sector-in-dokki-at-linah-group" },
    { r: "ai", c: "SSC HR Solutions", t: "Lead AI Engineer - Generative AI & Azure AI Platform", d: "2026-08-30", y: "8–10+", rec: 1, k: [0, 1, 18, 20, 21, 34, 38, 39, 40, 41, 42, 43, 45, 46, 47, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64], u: "https://jobs.workable.com/view/9YYEeJMRm3uzLJvwtnnSzC/lead-ai-engineer---generative-ai-%26-azure-ai-platform-in-new-cairo-city-at-ssc-hr-solutions" },
    { r: "ds", c: "Integrant", t: "Principal Data Scientist - AI & Machine Learning (Databricks)", d: "2026-08-13", y: "7+", k: [1, 20, 22, 34, 41, 42, 43, 47, 49, 51, 53, 54, 58, 59, 60, 61, 62, 63, 65], u: "https://jobs.workable.com/view/sgn4u6bayyS6SMYtjYgZ8z/hybrid-principal-data-scientist---ai-%26-machine-learning-(databricks)-in-cairo-at-integrant" },
    { r: "da", c: "Lucidya", t: "Senior Product Analyst - Analytics & Insights", d: "2026-08-12", y: "4+", remote: 1, k: [0, 1, 2, 5, 6, 7, 8, 21, 49, 50], u: "https://jobs.workable.com/view/rjWoTDzES1se36suPMcFB9/remote-senior-product-analyst---analytics-%26-insights-in-egypt-at-lucidya" },
    { r: "de", c: "Yassir", t: "Mid/Senior Data Engineer", d: "2026-08-12", y: "", k: [0, 1, 3, 7, 19, 20, 21, 22, 27, 28, 31, 36, 43, 44, 45, 48], u: "https://jobs.lever.co/Yassir/4b844e49-adca-4412-b7b1-a7cd44bb0dc3" },
    { r: "de", c: "SSC HR Solutions", t: "Data Engineer", d: "2026-08-11", y: "3–5", rec: 1, k: [0, 1, 20, 21, 22, 34, 39, 40, 42, 46], u: "https://jobs.workable.com/view/wSv8zFjaA7AZx2vtxBSLYS/data-engineer-in-cairo-at-ssc-hr-solutions" },
    { r: "ai", c: "Mozn", t: "AI Infrastructure Engineer III", d: "2026-07-27", y: "4–6", remote: 1, k: [1, 41, 42, 43, 45, 47, 48, 53, 54, 55, 58, 59, 60, 61], u: "https://jobs.workable.com/view/ovcEenuaNevaK82iSML4Ej/remote-ai-infrastructure-engineer-iii-in-cairo-at-mozn" },
    { r: "de", c: "Sana Commerce", t: "Senior Data Engineer - Alexandria", d: "2026-07-14", y: "5+", k: [0, 1, 20, 21, 22, 34, 42, 60, 64], u: "https://jobs.smartrecruiters.com/SanaCommerce/744000137625569-senior-data-engineer-alexandria" },
    { r: "da", c: "SSC HR Solutions", t: "Business Intelligence Analyst - Commercial (Oil & Gas / Industrial)", d: "2026-07-09", y: "2–3", rec: 1, k: [], u: "https://jobs.workable.com/view/5SC7wCUs8HZZ4SmrLt2Bbj/business-intelligence-analyst---commercial-(oil-%26-gas-%2F-industrial)-in-cairo-at-ssc-hr-solutions" },
    { r: "da", c: "Klivvr", t: "Senior Data Analyst", d: "2026-07-05", y: "5+", k: [0, 1, 2, 5, 6, 7, 21, 31, 35, 36, 37, 49, 50], u: "https://jobs.lever.co/klivvr/61360669-cdb1-441b-9a09-afbc792dcca1" },
    { r: "da", c: "Yassir", t: "Senior Data Analyst - Fintech", d: "2026-06-30", y: "2–5", k: [0, 1, 5, 6, 7, 36, 43, 49, 50], u: "https://jobs.lever.co/Yassir/3e4f2f5a-401b-45ce-9de8-5f512a77cafd" },
    { r: "ds", c: "Integrant", t: "Lead Data Scientist - AI & Machine Learning", d: "2026-06-11", y: "10+", k: [1, 20, 22, 34, 41, 42, 43, 47, 49, 51, 53, 54, 58, 59, 60, 61, 62, 63, 65], u: "https://jobs.workable.com/view/gSYL6tpmr8D6ok6jNCLyXd/hybrid-lead-data-scientist---ai-%26-machine-learning-in-cairo-at-integrant" },
    { r: "ai", c: "Intetics", t: "AI Engineer (3 Month Project)", d: "2026-06-11", y: "", remote: 1, k: [1, 56, 60, 61], u: "https://jobs.workable.com/view/956ZEDSXBq9VKLMFF3onCF/remote-ai-engineer-(3-month-project)-in-egypt-at-intetics" },
    { r: "ds", c: "Integrant", t: "Principal Data Scientist - AI & Machine Learning", d: "2026-06-10", y: "7+", k: [1, 20, 22, 34, 41, 42, 43, 47, 49, 51, 53, 54, 58, 59, 60, 61, 62, 63, 65], u: "https://jobs.workable.com/view/ss2UVJ8HR8rpojjyHeVLUp/hybrid-principal-data-scientist---ai-%26-machine-learning-in-cairo-at-integrant" },
    { r: "ai", c: "Infomineo", t: "AI & Analytics - Sr. Software Engineer With AI Background - Cairo", d: "2026-06-08", y: "4–6", k: [1, 20, 21, 41, 42, 43, 44, 45, 46, 47, 48, 58, 60, 61, 62, 63, 64, 65], u: "https://jobs.workable.com/view/sg6UyasrmND1FMXvx5Nb2C/hybrid-ai-%26-analytics---sr.-software-engineer-with-ai-background---cairo-in-cairo-at-infomineo" },
    { r: "de", c: "Bosta", t: "Senior Data Engineer", d: "2026-05-25", y: "4+", k: [0, 1, 6, 8, 19, 23, 24, 26, 27, 28, 29, 31, 34, 35, 36, 37, 47, 48, 60, 61, 62], u: "https://jobs.lever.co/Bosta/002239d4-d595-468f-8a2b-de9b6f3ff549" },
    { r: "bi", c: "Müller's Solutions", t: "Microsoft Power BI Developer", d: "2026-04-28", y: "", k: [0, 4, 5, 10, 11, 16, 20, 21], u: "https://jobs.workable.com/view/ttU6KBpTpzdmLK9ZknaQAp/microsoft-power-bi-developer-in-cairo-at-m%C3%BCller%60s-solutions" },
    { r: "bi", c: "Müller's Solutions", t: "Power BI Consultant", d: "2026-04-14", y: "3–5", remote: 1, k: [0, 5, 10, 11, 21], u: "https://jobs.workable.com/view/d71DGs7fBqh7Nbgv8xij3c/remote-power-bi-consultant-in-cairo-at-m%C3%BCller%60s-solutions" },
    { r: "ds", c: "b_labs", t: "Senior Data Scientist", d: "2026-03-30", y: "4+", k: [0, 1, 44, 49, 58], u: "https://jobs.workable.com/view/gFVXh4nkJxasssj88kHViD/hybrid-senior-data-scientist-in-new-cairo-city-at-b_labs" },
    { r: "de", c: "Eva Pharma", t: "Senior Data Engineer Lead", d: "2026-03-09", y: "7–10", k: [0, 1, 20, 21, 22, 23, 27, 28, 31, 34, 35, 36, 46], u: "https://jobs.workable.com/view/bLRBbGJ2yJeQ9xDT9YAWQ9/hybrid-senior-data-engineer-lead-in-cairo-at-eva-pharma" },
    { r: "ds", c: "b_labs", t: "Senior Data Scientist", d: "2026-03-08", y: "5+", k: [0, 1, 2, 5, 6, 22], u: "https://jobs.workable.com/view/nqyZhwLHFABJYPnYHWpRP2/hybrid-senior-data-scientist-in-cairo-at-b_labs" },
    { r: "de", c: "Müller's Solutions", t: "Big Data Engineer", d: "2026-03-04", y: "3+", k: [1, 3, 20, 22, 23, 25, 36, 41, 42, 43, 44, 45], u: "https://jobs.workable.com/view/8yxFLu9iLMdL1v3NTt6GWC/big-data-engineer-in-cairo-at-m%C3%BCller%60s-solutions" },
    { r: "ds", c: "Yassir", t: "Data Scientist - Pricing", d: "2026-03-04", y: "2+", k: [0, 1, 43, 49, 58], u: "https://jobs.lever.co/Yassir/9caf7e04-195a-4011-9b55-e1105615c0a2" },
    { r: "ai", c: "AIS", t: "AI Software Engineer", d: "2026-02-26", y: "2+", k: [0, 1, 3, 16, 18, 41, 42, 46, 47, 53, 54, 60, 61, 63, 64], u: "https://jobs.workable.com/view/ktgrZm9U3mvxbWeAV63Df9/hybrid-ai-software-engineer-in-nasr-city-at-ais" },
  ],
  // {Tool name} is replaced by "x of y companies", {n} by the number of companies
  notes: {
    da: { en: "SQL: {SQL}. Every post that names a BI tool offers a choice: Power BI, Tableau, Looker or something similar, so one is enough to start applying. Excel is named by {Excel}.",
          ar: "{SQL} ذكرت SQL. كل إعلان ذكر أداة BI سايبلك الاختيار: Power BI أو Tableau أو Looker أو حاجة شبههم، يعني واحدة تكفي تبدأ تقدّم. أما Excel فذكرته {Excel}." },
    bi: { en: "Only {n} companies here, so read these as examples, not a pattern. Even so, they differ: one post is built on IBM Cognos, another on Oracle PL/SQL, the rest on Power BI.",
          ar: "هنا {n} شركات بس، فاعتبرهم أمثلة مش قاعدة. ومع كده مختلفين: إعلان شغال على IBM Cognos، والتاني على Oracle PL/SQL، والباقي على Power BI." },
    de: { en: "SQL and Python lead, and the rest splits. Airflow: {Airflow}. Azure Data Factory: {Azure Data Factory}. Some companies accept AWS, Azure or Google Cloud, and others are built on one of them.",
          ar: "SQL و Python في الأول، والباقي بيتفرق. {Airflow} ذكرت Airflow، و {Azure Data Factory} ذكرت Azure Data Factory. فيه شركات بتقبل AWS أو Azure أو Google Cloud، وشركات شغالة على واحد منهم بس." },
    ds: { en: "Only {n} companies, mostly senior roles. Python: {Python}. SQL: {SQL}. MLOps: {MLOps}, so shipping a model counts as much as training one.",
          ar: "{n} شركات بس، وأغلبها وظايف سينيور. {Python} ذكرت Python، و {SQL} ذكرت SQL، و {MLOps} ذكرت MLOps، يعني تشغيل الموديل مهم زي تدريبه." },
    ai: { en: "Python: {Python}. LLMs: {LLMs / GenAI}. RAG or vector search: {RAG / vector search}. PyTorch: {PyTorch}. Some posts are LLM application work and others are classic machine learning, so read which one it is.",
          ar: "{Python} ذكرت Python، و {LLMs / GenAI} ذكرت LLMs، و {RAG / vector search} ذكرت RAG أو Vector Search، و {PyTorch} ذكرت PyTorch. فيه إعلانات شغلها تطبيقات LLM وإعلانات Machine Learning كلاسيك، فاقرا الإعلان وشوف هو أنهي نوع." }
  }
};
