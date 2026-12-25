<a href="https://htmlpreview.github.io/?https://github.com/Moataz-Elmesmary/Data-Science-Roadmap/blob/a2b81b661de1207d493efd3c64e4bb0fc2d63550/docs/index.html"><img src="https://raw.githubusercontent.com/Moataz-Elmesmary/Data-Science-Roadmap/a2b81b661de1207d493efd3c64e4bb0fc2d63550/docs/assets/banner.webp" align="top" width="730" alt="Open the interactive Data Science Roadmap 2027"></a><br>
<img align="center" width="730" height="720" src="https://github.com/Moataz-Elmesmary/Data-Science-Roadmap/assets/92026137/95f2d5a6-990b-46cf-90c1-098059a9c706">

# Data Science Roadmap 2027 :pirate_flag:

**Data Science Roadmap for anyone interested in how to break into the field!**

This repository is intended to provide a free Self-Learning Roadmap to learn the field of Data Science. I provide some of the best free resources.

<p>
<a href="#-beginner-"><img src=".github/images/beginner.svg" width="236" alt="Beginner: 14 topics"></a>
<a href="#-intermediate-"><img src=".github/images/intermediate.svg" width="236" alt="Intermediate: 8 topics"></a>
<a href="#-advanced-"><img src=".github/images/advanced.svg" width="236" alt="Advanced: 11 topics"></a><br>
<a href="#prepare-your-workspace"><img src=".github/images/workspace.svg" width="176" alt="Workspace"></a>
<a href="#-choose-your-route"><img src=".github/images/routes.svg" width="176" alt="Choose a route"></a>
<a href="#-projects-"><img src=".github/images/projects.svg" width="176" alt="Projects"></a>
<a href="#-common-tools-"><img src=".github/images/tools.svg" width="176" alt="Common tools"></a><br>
<a href="#-more-books"><img src=".github/images/books.svg" width="176" alt="Books"></a>
<a href="#-cheat-sheets"><img src=".github/images/cheatsheets.svg" width="176" alt="Cheat sheets"></a>
<a href="#-competitions"><img src=".github/images/competitions.svg" width="176" alt="Competitions"></a>
<a href="#-interview-preparation"><img src=".github/images/interviews.svg" width="176" alt="Interviews"></a><br>
<a href="#-data-analysis-recommendations"><img src=".github/images/data-analysis.svg" width="176" alt="Data Analysis"></a>
<a href="#-bi-developer-recommendations"><img src=".github/images/bi-developer.svg" width="176" alt="BI Developer"></a>
<a href="#-data-engineering-recommendations"><img src=".github/images/data-engineering.svg" width="176" alt="Data Engineering"></a>
<a href="#-cv--resumes"><img src=".github/images/cv.svg" width="176" alt="CV / Resume"></a>
</p>

> [!TIP]
> **New in 2027: the [interactive roadmap](https://htmlpreview.github.io/?https://github.com/Moataz-Elmesmary/Data-Science-Roadmap/blob/a2b81b661de1207d493efd3c64e4bb0fc2d63550/docs/index.html).** Pick a route, tick off each topic as you finish it, and filter the resources by Arabic, free or new. It works in English and Arabic, on phone and desktop.

[Our Previous Roadmap](https://github.com/Seif-Mohamed1/DataScience-Squad) ♥️

> [!IMPORTANT]
> **Before we start:** if you don't know what Data Science is, the project life cycle (from business understanding to deployment), which programming language you should go for, the job descriptions, the soft and hard skills needed, the applications, or the most common mistakes, then
> :pushpin: **[this video](https://www.youtube.com/watch?v=5zRvq7CG6Zw) is for you** (highly recommended :heavy_check_mark:).

## Data Science vs Data Analytics vs Data Engineering: what's the difference?

![Data Science, Data Analytics and Data Engineering](https://user-images.githubusercontent.com/92026137/163718013-30b3af7b-5b3c-4a08-a54e-1c81b994a5f6.png)

*These terms are wrongly used interchangeably. There are distinct differences:*

| :small_orange_diamond: **Data Science** | :small_orange_diamond: **Data Analytics** | :small_orange_diamond: **Data Engineering** | :small_orange_diamond: **ML / AI Engineering** 🆕 |
| --- | --- | --- | --- |
| A multidisciplinary field that looks at raw and structured data and turns it into actionable insights and predictions. It is about asking the right questions as much as finding answers. Data Scientists need Computer Science, Mathematics and Statistics, and use machine learning, regression, experimentation and predictive modelling, mainly with Python (and R). | Focuses on existing data: capturing, processing and organising it to draw actionable insights and find process, business and engineering improvements. It needs Statistics, Mathematics and a working knowledge of Computer Science, and involves data cleaning, visualisation and simple modelling. Common tools: Excel, SQL, Power BI and Tableau. | Builds the infrastructure and tools the business runs on: the best ways to store, move and serve data, pipelines and data warehouses. It needs Software Engineering, Computer Science and some Data Science. Common tools: Python, SQL, Spark, Airflow, dbt, Kafka and the cloud. | Takes models, including large language models, into products that real users rely on: APIs, retrieval (RAG), agents, evaluation, monitoring and cost. It needs Software Engineering plus a solid understanding of ML and deep learning. Common tools: Python, PyTorch, Hugging Face, FastAPI, Docker and LLM APIs. |

## Prepare your workspace
<details><summary><h3>Tip :one: : Pick one and stick to it. (:file_folder: click)</h3></summary>
<br>

[VS Code](https://code.visualstudio.com/docs/datascience/overview) 🆕: a free editor with Jupyter notebooks, Python and Git built in. <br />
[Google Colab](https://colab.research.google.com/): like a Jupyter Notebook but in the cloud. You don't need to install anything, and libraries such as NumPy, pandas, Matplotlib and scikit-learn are already installed. <br />
[Anaconda](https://www.anaconda.com/download): a toolkit with everything you need to write and run code, from the prompt to Jupyter Notebook and Spyder, even RStudio (if you want to try R).

![Anaconda](https://user-images.githubusercontent.com/92026137/163717819-4689c927-6022-47da-b204-169693bfa397.png)

[uv](https://docs.astral.sh/uv/) 🆕: a very fast tool to install Python and manage packages and virtual environments. A modern alternative to pip + venv. <br />
[PyCharm](https://www.jetbrains.com/pycharm/): an excellent IDE that integrates with NumPy and Matplotlib, with array viewers and interactive plots. <br />
[Thonny](https://thonny.org/): an IDE for learning to program, with a debugger, code completion and syntax-error highlighting. <br />
[The Missing Semester (MIT)](https://missing.csail.mit.edu/) 🆕: the terminal, Git, editors and scripting.

> Atom, which this list used to recommend, was [retired by GitHub in December 2022](https://github.blog/2022-06-08-sunsetting-atom/). Use VS Code instead.
</details>

Most learning platforms have built-in code exercises where you don't need to install anything. But to learn it right, you should have an editor installed on your own machine.

### Tip :two: : Focus on one course at least.
### Tip :three: : Don't chase certifications. Build projects.
### Tip :four: : Don't rush into ML without a good background in programming & maths.
### Tip :five: : Use AI assistants as a tutor, not a crutch. 🆕

Ask them to explain, quiz you and review your code, but write the code yourself first.

### This track is divided into 3 phases :arrow_down:

1. **Beginner**: a basic understanding of data analysis, its tools and techniques.
2. **Intermediate**: deeper into ML, maths, statistics and experimentation.
3. **Advanced**: deep learning, LLMs and AI engineering, deployment and MLOps.

## 🧭 Choose your route

You don't need everything. Follow the route you want (times are rough estimates at about 10 hours a week):

| Route | Path | ≈ Time |
| --- | --- | --- |
| **Data Analyst** | Workspace → Excel → Statistics → SQL → Visualization → Power BI / Tableau → Python → pandas → Cleaning → A/B testing | ~6 months |
| **BI Developer** 🆕 | Workspace → Excel → SQL → Statistics → DWH & modelling → Visualization → Power BI / Tableau → DAX, Power Query & SSIS/SSAS → Cloud (Azure / Fabric) → Python | ~7 months |
| **Data Engineer** 🆕 | Workspace → Linux, Bash & Docker → Python → SQL → pandas → DWH & modelling → Cloud (Azure / AWS / GCP) → Spark & Databricks → Pipelines: Airflow & dbt → Streaming: Kafka | ~8 months |
| **Data Scientist** | Workspace → Python → Statistics → Probability → pandas → SQL → Cleaning → Visualization → Math for ML → ML → Feature engineering → Inferential stats → A/B testing → Time series → Deep learning → Deployment | ~13 months |
| **ML Engineer** | Workspace → Linux & Docker → Python → pandas → SQL → Math for ML → ML → Feature engineering → Deep learning → PyTorch → Deployment → MLOps → Cloud | ~12 months |
| **AI Engineer** 🆕 | Workspace → Linux & Docker → Python → pandas → Math for ML → ML → Deep learning → PyTorch → NLP & transformers → LLMs → RAG, agents & evals → Deployment → MLOps | ~12 months |

On the [interactive roadmap](https://htmlpreview.github.io/?https://github.com/Moataz-Elmesmary/Data-Science-Roadmap/blob/a2b81b661de1207d493efd3c64e4bb0fc2d63550/docs/index.html) each route is a map you can tick off as you go.

:bell: For DataCamp courses, the [GitHub Student Developer Pack](https://education.github.com/pack) gives you free months. <br> <i>If you already used it, don't hesitate to contact us for an account with free access. :hibiscus:</i><br>
:bell: Many Coursera courses can be **audited for free**: open the course and choose "Audit" in the enrolment dialog.

## Legend
* :video_camera: / 📹 Video content
* :closed_book: / 📕 Online article / book
* 📝 Practice
* 🆕 Added in the 2027 edition
* (Ar) Arabic content

### 💡 Roadmap explanation ▶️ [YouTube video](https://youtu.be/HbIPJuvzRLk) :movie_camera:<img src="https://media.giphy.com/media/mBYkXvLxkHZFmqBHIC/giphy.gif" width=50px height=40px>

<p align="center"><img src=".github/images/divider.svg" height="20" width="100%" alt=""></p>

## 🔰 Beginner 🔰

<details open>
<summary><b>14 topics</b> (click to open or close): statistics, probability, R / Python, pandas, NumPy, SciPy, cleaning, visualization, EDA, dashboards, SQL, DWH, regex, time series</summary>
<br>

- 📕 [Grokking Algorithms](https://github.com/cjbt/Free-Algorithm-Books/blob/master/book/Grokking%20Algorithms%20-%20An%20illustrated%20guide%20for%20programmers%20and%20other%20curious%20people.pdf) <i>Every piece of code could be called an algorithm, but this book covers the more interesting bits.</i>
- 📹 [Data Structures and Algorithms Specialization](https://www.coursera.org/specializations/data-structures-algorithms)

### 1. Descriptive Statistics <img src="https://raw.githubusercontent.com/mrankitgupta/66DaysOfData/c8c040f1c85d921db317152567f331354446286a/statistics-21.svg" alt="Statistics" width="25" height="25"/>

- 📹 [Introduction to Statistics - DataCamp](https://www.datacamp.com/courses/introduction-to-statistics)
- 📹 [Intro to Descriptive Statistics - YouTube](https://www.youtube.com/watch?v=ApEV6IupW7o&list=PLAwxTw4SYaPn22DmaF6x8JtG4TeWOJk_1) (old Udacity course)
- 📹 [Statistics Fundamentals - StatQuest - YouTube](https://www.youtube.com/playlist?list=PLblh5JKOoLUK0FLuzwntyYI10UQFUhsY9)
- 📹 [Introduction to Statistics - YouTube](https://www.youtube.com/playlist?list=PL0KQuRyPJoe6KjlUM6iNYgt8d0DwI-IGR)
- 📹 [Statistics & Probability - Khan Academy](https://www.khanacademy.org/math/statistics-probability)
- 📕 [Online Statistics Education](http://onlinestatbook.com/Online_Statistics_Education.pdf)
- 📕 [Seeing Theory](https://seeing-theory.brown.edu/) 🆕 <i>a beautiful visual introduction to probability and statistics.</i>
- 📹 Arabic courses [1](https://www.youtube.com/watch?v=_Lg1QtwZHvk&list=PLO3fADoO5fwNTr4Zjmz-cacmMh1S0o4Ml) - [2](https://www.youtube.com/watch?v=d5jh5mmwcKI&list=PLY99ZSsxRyJiu6kb4WRRpeEFqK1pAr-EO)
- 📹 [Intro to Inferential Statistics](https://www.udacity.com/course/intro-to-inferential-statistics--ud201)++
- 📕 [Practical Statistics for Data Scientists](https://github.com/Moataz-Elmesmary/Data-Science-Roadmap/blob/main/Books/Practical%20Statistics%20for%20Data%20Scientists.pdf)

### 2. Probability

- 📹 [Khan Academy](https://www.khanacademy.org/math/statistics-probability/probability-library)
- 📹 [Probability Bootcamp by Dr. Steve - Oct 2024 - YouTube](https://www.youtube.com/playlist?list=PLMrJAkhIeNNR3sNYvfgiKgcStwuPSts9V)
- 📹 [Statistics 110: Probability - Harvard](https://projects.iq.harvard.edu/stat110) 🆕 <i>lectures, notes and problems, all free.</i>
- 📹 [Arabic course](https://www.youtube.com/playlist?list=PL158D091D26F47358)
- 📹 [Probability and Statistics for AI and DS - Arabic (Dr. Hatem Elattar)](https://www.youtube.com/playlist?list=PLJM7jJIw2GC2Ihr__bRSeMxzsiFMZEsx7)
- 📕 [Introduction to Probability](https://drive.google.com/file/d/15Y0oFNHQRls1qvQNvO3DFLJVhIZvUjTD/view?usp=sharing)

### 3. Programming Languages

&emsp;🔹*R* - *a good tool for visualization and statistical analysis.*<br>

- 📹 [Introduction to R (DataCamp)](https://www.datacamp.com/courses/free-introduction-to-r)
- 📹 [Data Science Specialization - Coursera](https://www.coursera.org/specializations/jhu-data-science)
- 📕 [An Introduction to R](https://cran.r-project.org/doc/manuals/R-intro.pdf)
- 📕 [R for Data Science](https://r4ds.had.co.nz/) | [2nd edition](https://r4ds.hadley.nz/) 🆕

&emsp;🔹*Python* :100: <br>

- 📹 [Python Full Course - freeCodeCamp on YouTube](https://www.youtube.com/watch?v=rfscVS0vtbw)
- 📹 [CS50's Introduction to Programming with Python - Harvard](https://cs50.harvard.edu/python/) 🆕
- 📹 [Python for Everybody](https://www.py4e.com/) 🆕
- 📹 [Introduction to Python Programming](https://www.udacity.com/course/introduction-to-python--ud1110)
- 📹 [OOP in Python - DataCamp](https://www.datacamp.com/courses/object-oriented-programming-in-python) | [more on OOP](https://www.futurelearn.com/courses/object-oriented-principles)
- 📹 Arabic - [Hassouna](https://www.youtube.com/watch?v=MxYLqE3Ils8&list=PLHIfW1KZRIfnM9y0sQRwjVz2-IwvnEJep) | [Elzero](https://www.youtube.com/watch?v=mvZHDpCHphk&list=PLDoPjvoNmBAyE_gei5d18qkfIe-Z8mocs)
- 📕 [Intro to Python for CS and Data Science](https://drive.google.com/file/d/1rXkYFjw1iKbXCra_B4Ykm0AMRgo6v93w/view)

### 4. Pandas

- 📕 [Python for Data Analysis, 3rd edition - free online by the creator of pandas](https://wesmckinney.com/book/) 🆕
- 📹 [Corey Schafer - YouTube](https://www.youtube.com/watch?v=ZyhVh-qRZPA&list=PL-osiE80TeTsWmV9i9c58mdDCSskIFdDS)
- 📕 [Kaggle](https://www.kaggle.com/learn/pandas)
- 📕 [Docs: 10 minutes to pandas](https://pandas.pydata.org/docs/user_guide/10min.html)
- 📹 [Data School - YouTube](https://www.youtube.com/watch?v=yzIMircGU5I&list=PL5-da3qGB5ICCsgW1MxlZ0Hq8LL5U3u9y)
- 📹 [Arabic course](https://www.youtube.com/watch?v=3ISW655DemU&list=PLvLvlVqNQGHCb2_ygmr1DQOMOv0yXp84F)
- 📹 PandasAI 🐼 [1](https://www.youtube.com/watch?v=BtmMNZLxbuI) - [2](https://www.youtube.com/watch?v=5w6eZaoDVVk) *adds generative AI on top of pandas.*
- 🆕 **When pandas gets slow:** [Polars](https://docs.pola.rs/) (a much faster DataFrame library) and [DuckDB](https://duckdb.org/docs/) (run SQL directly on CSV / Parquet files on your laptop).

### 5. NumPy

- 📕 [Docs: NumPy, the absolute basics](https://numpy.org/doc/stable/user/absolute_beginners.html) &emsp;<img src="https://raw.githubusercontent.com/mrankitgupta/mrankitgupta/2a582d085b324cff4917325112229027309ecae3/Numpy-logo.svg" alt="numpy" width="25" height="20"/>
- 📕 [Kaggle notebook](https://www.kaggle.com/legendadnan/numpy-tutorial-for-beginners-data-science)
- 📹 [NumPy Tutorial by Keith Galli - YouTube](https://www.youtube.com/watch?v=5-5CrLmf2vk&list=PLIA_seGogbkGDYq-dnVCsELEIq_7HK7Ca)
- 📹 [Arabic course](https://www.youtube.com/playlist?list=PLUgz8T_NoatsJCH-DmieQhqhSL2WBvlm-)
- 📕 [Python & NumPy tutorial - CS231n](https://cs231n.github.io/python-numpy-tutorial/)

### 6. SciPy

- 📕 [Tutorial - CS231n](https://cs231n.github.io/python-numpy-tutorial/#scipy)
- 📕 [Docs: SciPy user guide](https://docs.scipy.org/doc/scipy/tutorial/index.html)

### 7. Data Cleaning

One of the **MOST** important skills to master as a data scientist. Practise it on many datasets.<br>

- 📕 [Read this](https://towardsdatascience.com/the-ultimate-guide-to-data-cleaning-3969843991d4)
- 📹 [Course - DataCamp](https://www.datacamp.com/courses/cleaning-data-in-python)
- 📕 [Notebook 1](https://www.kaggle.com/bandiatindra/telecom-churn-prediction)
- 📕 [Notebook 2](https://drive.google.com/drive/folders/1OQAEQ8rC4j6oBP7AyDU4bKpPr8sSStJI)
- 📕 [Notebook 3](https://www.kaggle.com/ashishg21/data-cleaning-and-some-analysis-shoe-prices)
- 📕 [Kaggle: Data Cleaning](https://www.kaggle.com/learn/data-cleaning)

### 8. Data Visualization :bar_chart:

- 📹 [Introduction to Data Visualization with Matplotlib - DataCamp](https://www.datacamp.com/courses/introduction-to-data-visualization-with-matplotlib) or
- 📹 [Corey Schafer - Playlist on YouTube](https://www.youtube.com/watch?v=UO98lJQ3QGI&list=PL-osiE80TeTvipOqomVEeZ1HRrcEvtZB_) or
- 📹 [sentdex - Playlist on YouTube](https://www.youtube.com/watch?v=q7Bo_J8x_dw&list=PLQVvvaa0QuDfefDfXb9Yf0la1fPDKluPF)
- 📕 [Kaggle: Data Visualization with Seaborn](https://www.kaggle.com/learn/data-visualization)
- 📹 [Playlist - YouTube](https://www.youtube.com/watch?v=z7ZINBk8EUk&list=PL998lXKj66MpNd0_XkEXwzTGPxY2jYM2d)
- 📹 [Course 1: Intro to Data Visualization with Seaborn](https://www.datacamp.com/courses/introduction-to-data-visualization-with-seaborn)
- 📹 [Course 2: Intermediate Data Visualization with Seaborn](https://www.datacamp.com/courses/intermediate-data-visualization-with-seaborn)
- 📹 [Course 3: Understanding and Visualizing Data with Python](https://www.coursera.org/learn/understanding-visualization-data)
- 📕 [Plotly for Python](https://plotly.com/python/) 🆕 <i>interactive charts.</i>
- 📕 [From Data to Viz](https://www.data-to-viz.com/) 🆕 <i>which chart for which data?</i>

### 9. EDA

Note: it's already covered in the probability course above.<br>

- 📹 [DataCamp - EDA in Python](https://www.datacamp.com/courses/exploratory-data-analysis-in-python)
- 📹 [IBM - EDA for Machine Learning](https://www.coursera.org/learn/ibm-exploratory-data-analysis-for-machine-learning)

<img align="right" width="290" height="203" src="https://github.com/user-attachments/assets/6b55d5e6-1253-417e-8e24-f29e95acb949">

### 10. Dashboards

&emsp;*Power BI*<br>

- 📹 [Power BI - YouTube (Alex)](https://youtube.com/playlist?list=PLUaB-1hjhk8HqnmK0gQhfmIdCbxwoAoys)
- 📹 [Power BI training - Microsoft Learn](https://learn.microsoft.com/en-us/training/powerplatform/power-bi)
- 📹 [Arabic - YouTube (Zanoon)](https://www.youtube.com/watch?v=P_Nr0FMyn9w&list=PL69umUTzySPGWMxnmhX9SV5PIEbdnHv63)
- 📹 [Arabic - YouTube](https://www.youtube.com/watch?v=ykvAWKML9Gk&list=PLof3yw6ZFPFhV75Ptf-5Q88bgUtLOBvOw)
- 📹 [Guy in a Cube - YouTube](https://www.youtube.com/@GuyInACube/featured)

&emsp;*Tableau* <img src="https://raw.githubusercontent.com/mrankitgupta/mrankitgupta/a768d6bf0a001f03327578ae12f8867e4056cbaf/tableau-software.svg" alt="tableau" width="20" height="20"/><br>

- 📹 [Data With Baraa - YouTube](https://www.youtube.com/watch?v=_TT1D3tH1_c&list=PLNcg_FV9n7qZJqrKcUUCWCWPYCrlcVm9v)
- 📕 [Tutorial](https://www.datacamp.com/tutorial/data-visualisation-tableau)
- 📹 [Tableau free training videos](https://www.tableau.com/learn/training)
- 📹 [Course - DataCamp](https://www.datacamp.com/courses/introduction-to-tableau)
- 📹 [Simplilearn - YouTube](https://www.youtube.com/watch?v=SSq5NwsUNGI&list=PLEiEAq2VkUUJEvrsey26P-Bj4Vk6BLBVC)

### 11. SQL and Databases

- 📹 SQL for Data Analysis ([Udacity](https://www.udacity.com/course/sql-for-data-analysis--ud198) - notes [*📋*](https://github.com/julianjohannesen/Udacity-SQL-Notes/tree/main) or [Simplilearn](https://www.simplilearn.com/free-online-course-to-learn-sql-basics-skillup))
- 📹 [Intro to SQL - DataCamp](https://www.datacamp.com/courses/introduction-to-sql) **or** [IBM (SQL for Data Science)](https://www.coursera.org/learn/sql-data-science)
- 📹 [Intro to Relational Databases in SQL](https://www.datacamp.com/courses/introduction-to-relational-databases-in-sql)
- 📹 Arabic course ([Theoretical](https://www.youtube.com/playlist?list=PL37D52B7714788190) - [Practical](https://www.youtube.com/playlist?list=PL1DUmTEdeA6J6oDLTveTt4Z7E5qEfFluE)) Eldesouki
- 📹 Arabic - [ITI by Eng. Ramy](https://www.youtube.com/playlist?list=PLSGEGD0dbMKrvd5ppnyFLm7q3xEH97T-t) *Advanced* - *([Labs answers + notes + full materials](https://github.com/Moataz-Elmesmary/ITI-SQL-Labs))*
- 📹 Arabic - [SQL for Data Analysis](https://www.youtube.com/watch?v=kb-_GbpH3sQ) by Ahmed Sami
- 📹 [Data With Baraa - YouTube](https://www.youtube.com/@DataWithBaraa/playlists) - [[Materials]](https://datawithbaraa.substack.com/p/access-to-course-materials)
- 📹 [365 Data Science - SQL](https://mega.nz/folder/wswGEIhb#tsqUggTZyfy5HyRWUkV9sg/folder/R1AxXCxB)
- 📹 [CMU Intro to Database Systems - Fall 2022](https://www.youtube.com/playlist?list=PLSE8ODhjZXjaKScG3l0nuOiDTTqpfnWFf) - *<[Schedule 📅](https://15445.courses.cs.cmu.edu/fall2022/schedule.html)>* - [Book 📕](https://github.com/Moataz-Elmesmary/Data-Science-Roadmap/blob/main/Books/Abraham%20Silberschatz%2C%20Henry%20Korth%20and%20S.%20Sudarshan%20-%20Database%20System%20Concepts.%207-McGraw-Hill%20Education%20(2020).pdf)
- 📕 [SQL for Data Analysis](https://github.com/Moataz-Elmesmary/Data-Science-Roadmap/blob/main/Books/SQL%20for%20Data%20Analysis.pdf)
- 📝 Practice: [SQLBolt](https://sqlbolt.com/) 🆕 & [InterviewMaster](https://www.interviewmaster.ai/) & [HackerRank](https://www.hackerrank.com/domains/sql) & [LeetCode Top SQL 50](https://leetcode.com/studyplan/top-sql-50/) & [DataLemur](https://datalemur.com/)

### 12. DWH

*A system used for reporting, and a core component of business intelligence.*<br>
*Mostly used by data engineers and BI developers.*<br>

- 📕 [The Data Warehouse Toolkit](https://github.com/Moataz-Elmesmary/Data-Science-Roadmap/blob/main/Books/The-Data-Warehouse-Toolkit-3rd-Edition.pdf)
- 📹 [Data Warehousing Tutorial Videos](https://www.youtube.com/playlist?list=PL9ooVrP1hQOEDSc5QEbI8WYVV_EbWKJwX)
- 📹 [Garage Education](https://www.youtube.com/playlist?list=PLxNoJq6k39G_Ffv8Na1oRbob0sVHfFc_T) (Ar)
- 📹 [Implementing a Data Warehouse in Arabic](https://www.youtube.com/playlist?list=PL1565idytjOTwGN63vZK7lNK6pVXpGo3s) (Ar)
- 📹 [More in Arabic?](https://www.youtube.com/playlist?list=PLx5yn1EeCC_6ampJnoF2hHnHMj_-EGkU4) (Ar)
- 📹 [Data Warehouse - University of Colorado](https://www.coursera.org/learn/dwdesign)
- 📹 **[SSIS]** [SQL Server Integration Services](https://www.youtube.com/playlist?list=PLgOQg5m1pmp84jmXHGNWWYuU3m4bNCmfs) (Ar)
- 📹 [Project - Building a Sales Data Mart Using SSIS, step by step](https://www.youtube.com/playlist?list=PLcAbhg_RWLaLUaYpAAvOLu2hlyVgZlRjb) (Ar)
- 📹 [Project - Create DWH Facts and Dimensions](https://www.youtube.com/watch?v=8TSUoolAk2I) (Ar)
- 📹 [Implement SCD in SSIS](https://www.youtube.com/watch?v=7uj463csru0) *continue the playlist*
- 📹 [CDC in SSIS tutorial](https://www.youtube.com/watch?v=QVF1JGFFt8w)

### 13. Python Regular Expressions

- 📕 [Tutorial](https://www.datacamp.com/tutorial/python-regular-expression-tutorial)
- 📹 [Regular Expressions by Corey Schafer - YouTube](https://www.youtube.com/watch?v=K8L6KVGG-7o)
- 📹 [Arabic course - Elzero](https://www.youtube.com/playlist?list=PLDoPjvoNmBAyE_gei5d18qkfIe-Z8mocs) *starting from the 95th video.*

### 14. Time Series Analysis

- 📕 [Forecasting: Principles and Practice, 3rd ed.](https://otexts.com/fpp3/) 🆕 <i>the classic, free online.</i>
- 📹 [Track - DataCamp](https://www.datacamp.com/tracks/time-series-with-python)
- 📹 [Course - Coursera](https://www.coursera.org/learn/practical-time-series-analysis)
- 📕 [Book: Practical Time Series Analysis](https://www.oreilly.com/library/view/practical-time-series/9781492041641/)
- 📕 [Prophet](https://facebook.github.io/prophet/docs/quick_start.html) (formerly fbprophet)
- 📹 Arabic source [Video 1](https://www.youtube.com/watch?v=TvhaHPq6xLU) & [Video 2](https://www.youtube.com/watch?v=mipF7mRVpk0)

<h4><i>At the end of the Beginner phase, apply what you've learned on a project.</i></h4>

</details>

<p align="center"><img src=".github/images/divider.svg" height="20" width="100%" alt=""></p>

## 🔰 Intermediate 🔰

<details>
<summary><b>8 topics</b> (click to open or close): math for ML, machine learning, web scraping & APIs, stats, advanced SQL, feature engineering, SHAP, A/B testing</summary>
<br>

### 1. Math for ML

Linear Algebra, Calculus and PCA. <br>

- 📹 [Mathematics for Machine Learning and Data Science - Andrew Ng](https://www.coursera.org/specializations/mathematics-for-machine-learning-and-data-science)
- 📹 [Mathematics for Machine Learning Specialization - Imperial](https://www.coursera.org/specializations/mathematics-machine-learning)
- 📹 [Mathematics for Machine Learning - most of the needed basics](https://www.youtube.com/watch?v=vLJcduC4lBM&list=PLcQCwsZDEzFmlSc6levE3UV9rZ8yY-D_7)
- 📕 [Mathematics for Machine Learning (free book)](https://mml-book.github.io/)

:small_blue_diamond: Linear Algebra<br>

- 📹 [Khan Academy - Linear Algebra](https://www.khanacademy.org/math/linear-algebra)
- 📹 [Mathematics for Machine Learning: Linear Algebra](https://www.coursera.org/learn/linear-algebra-machine-learning)
- 📹 [3Blue1Brown - Essence of Linear Algebra](https://www.3blue1brown.com/topics/linear-algebra)

:small_blue_diamond: Calculus<br>

- 📹 [Multivariate Calculus - Coursera](https://www.coursera.org/learn/multivariate-calculus-machine-learning)
- 📹 [3Blue1Brown - Essence of Calculus](https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr)

:small_blue_diamond: PCA<br>

- 📹 [PCA - Coursera](https://www.coursera.org/learn/pca-machine-learning)

### 2. Machine Learning

- 📹 [Andrew Ng's Machine Learning Specialization (Python)](https://www.coursera.org/specializations/machine-learning-introduction)
- 📹 [Machine Learning - StatQuest - YouTube](https://www.youtube.com/playlist?list=PLblh5JKOoLUICTaGLRoHQDuF_7q2GfuJF)
- 📹 [Stanford CS229: Machine Learning (2018) - YouTube](https://www.youtube.com/playlist?list=PLoROMvodv4rMiGQp3WXShtMGgzqpfVfbU) 🆕
- 📹 [Machine Learning Stanford full course on YouTube by Andrew Ng (classic)](https://www.youtube.com/watch?v=PPLop4L2eGk&list=PLLssT5z_DsK-h9vYZkQkYNWcItqhlRJLN)
- 📕 [scikit-learn MOOC - Inria (by the scikit-learn team)](https://inria.github.io/scikit-learn-mooc/) 🆕
- 📕 Kaggle Learn: [Intro to ML](https://www.kaggle.com/learn/intro-to-machine-learning) & [Intermediate ML](https://www.kaggle.com/learn/intermediate-machine-learning) 🆕
- 📹 [CS480/680 Intro to Machine Learning - Spring 2019 - University of Waterloo](https://www.youtube.com/playlist?list=PLdAoL1zKcqTW-uzoSVBNEecKHsnug_M0k)
- 📹 [SYDE 522 – Machine Intelligence (Winter 2018, University of Waterloo)](https://www.youtube.com/playlist?list=PL4upCU5bnihwCX93Gv6AQnKmVMwx4AZoT)
- 📹 [Machine Learning for Engineers](https://apmonitor.com/pds/) / ([YouTube](https://www.youtube.com/watch?v=Gh5rbBLh4JY&list=PLLBUgWXdTBDg1K1bu60lHypSzSP-WSBmx))
- 📹 [Introduction to Machine Learning Course - Udacity](https://www.udacity.com/course/intro-to-machine-learning--ud120)
- 📹 [Hesham Asem - Arabic content](https://www.youtube.com/c/HeshamAsem/playlists)
- 📹 [IBM ML with Python](https://www.coursera.org/learn/machine-learning-with-python)
- 📹 [Machine Learning From Scratch - YouTube (Python Engineer)](https://www.youtube.com/watch?v=ngLyX54e1LU&list=PLqnslRFeH2Upcrywf-u2etjdxxkL8nl7E)
- 📕 Hands-On ML ([1st](https://drive.google.com/file/d/1uro1p6SlYolSkF0fbFKau0pOQ9ENZqny/view?usp=sharing) & [2nd](https://drive.google.com/file/d/1rS95FTNfiVG4WjGnPjd73GqrmEKey4N1/view?usp=sharing) & [3rd](https://drive.google.com/file/d/11VeqPJw8s9SC9Ru7IVeQhiTyV_9TliOE/view?usp=sharing)) editions | Code: [![View on Github](https://img.shields.io/badge/Examples-Notebooks-orange?logo=Github)](https://github.com/ageron/handson-ml) | [3rd edition code](https://github.com/ageron/handson-ml3) 🆕
- 📕 Gradient boosting wins most tabular problems: [XGBoost](https://xgboost.readthedocs.io/) & [LightGBM](https://lightgbm.readthedocs.io/) docs 🆕
- 📹 [ML Algorithms in Practice](https://www.coursera.org/specializations/machine-learning-algorithms-real-world)
- 📹 [ML Scientist track - DataCamp](https://www.datacamp.com/tracks/machine-learning-scientist-with-python)
- 📹 [Project](https://www.coursera.org/learn/applied-data-science-capstone)

### 3. Web Scraping / APIs

- 📹 [Course - DataCamp](https://www.datacamp.com/courses/web-scraping-with-python)
- 📕 [Intro](https://www.dataquest.io/blog/web-scraping-tutorial-python/)
- 📕 [Tutorial - Real Python](https://realpython.com/beautiful-soup-web-scraper-python/)
- 📕 [Book for both topics](https://b-ok.africa/book/3515980/5d50aa)

APIs <br>

- 📕 [Tutorial](https://www.dataquest.io/blog/python-api-tutorial/)
- 📕 [Article](https://towardsdatascience.com/how-to-pull-data-from-an-api-using-python-requests-edcc8d6441b1)
- 📕 [Tutorial - RapidAPI](https://rapidapi.com/blog/how-to-use-an-api-with-python/)

### 4. Stats

- 📕 [Think Stats - Book](https://greenteapress.com/thinkstats/thinkstats.pdf)
- 📕 [Think Bayes - Book](https://www.greenteapress.com/thinkbayes/thinkbayes.pdf)

### 5. Advanced SQL

- 📹 [Joining Data in SQL - DataCamp](https://www.datacamp.com/courses/joining-data-in-postgresql)
- 📹 [Intermediate SQL - DataCamp](https://www.datacamp.com/courses/intermediate-sql)
- 📹 [More advanced SQL](https://www.coursera.org/lecture/data-driven-astronomy/more-advanced-sql-GDmo5)
- 📝 Practise window functions, CTEs and query plans on [DataLemur](https://datalemur.com/) and [LeetCode](https://leetcode.com/studyplan/top-sql-50/).

### 6. Feature Engineering

- 📕 [Tutorial - Kaggle](https://www.kaggle.com/learn/feature-engineering)
- 📕 [Article](https://towardsdatascience.com/feature-engineering-for-machine-learning-3a5e293a5114)
- 📕 [Book](https://drive.google.com/file/d/1BkJYO0tqMYptTWUDQ7X0vd2aygohHRm8/view?usp=sharing)

### 7. Interpret Shapley-based explanations of ML models

- 📕 [SHAP](https://shap.readthedocs.io/en/latest/)
- 📕 [Kaggle ML explainability](https://www.kaggle.com/learn/machine-learning-explainability)
- 📕 [Interpretable Machine Learning - Christoph Molnar (free book)](https://christophm.github.io/interpretable-ml-book/) 🆕

### 8. A/B Testing & Causal Inference 🆕

- 📹 [A/B Testing by Google - Udacity](https://www.udacity.com/course/ab-testing--ud257)
- 📕 [Causal Inference for the Brave and True (free, Python)](https://matheusfacure.github.io/python-causality-handbook/)
- 📕 [The Effect (free online)](https://theeffectbook.net/)
- 📕 [Causal Inference: The Mixtape (free online)](https://mixtape.scunning.com/)
- 📕 [Trustworthy Online Controlled Experiments](https://experimentguide.com/) <i>the A/B testing bible.</i>

<h4><i>After finishing this level, build 2 or 3 good-sized projects.</i></h4>

<i>Read this book, please</i> :open_book: [Introduction to Statistical Learning with Applications in R](https://github.com/Moataz-Elmesmary/Data-Science-Roadmap/blob/main/Books/Introduction%20to%20Statistical%20Learning%20with%20Applications%20in%20R.pdf) بقولك اقرأه <img src="https://c.tenor.com/SOVMSXmWB1kAAAAi/tony-star-jumping.gif" width="35"> (there is a [Python edition](https://www.statlearning.com/) too 🆕)

</details>

<p align="center"><img src=".github/images/divider.svg" height="20" width="100%" alt=""></p>

## 🔰 Advanced 🔰

<details>
<summary><b>11 topics</b> (click to open or close): deep learning, TensorFlow, PyTorch, computer vision, NLP & LLMs, AI engineering, inferential & Bayesian statistics, deployment, MLOps, graphical models</summary>
<br>

### 1. Deep Learning

- 📹 [Neural Networks: Zero to Hero - Andrej Karpathy](https://karpathy.ai/zero-to-hero.html) 🆕 <i>build neural nets (and GPT) from scratch. The best intuition you can get.</i>
- 📹 [Neural Networks - 3Blue1Brown](https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi) 🆕
- 📹 [Deep Learning Fundamentals](https://www.youtube.com/playlist?list=PLZbbT5o_s2xq7LwI2y8_QtvuXZedL6tQU)
- 📹 [Introduction to Deep Learning - MIT 6.S191](https://introtodeeplearning.com/)
- 📹 [Deep Learning Specialization](https://www.coursera.org/specializations/deep-learning)
- 📹 [Practical Deep Learning for Coders - fast.ai](https://course.fast.ai/)
- 📕 [Understanding Deep Learning - Simon Prince (free PDF)](https://udlbook.github.io/udlbook/) 🆕
- 📕 [Dive into Deep Learning (En)](https://d2l.ai/d2l-en.pdf) | (Ar) version :arrow_right: [Part 1](https://drive.google.com/file/d/1SrmT_r8dNK42IqyS0gwXtbLCZbk5G8eu/view) & [Part 2](https://drive.google.com/file/d/1UqEu0amRfAvJD0L1HosIn3UJi0FkNemU/view) | [GitHub](https://github.com/d2l-ai/d2l-en)
- 📕 [Deep Learning - Goodfellow, Bengio & Courville (free online)](https://www.deeplearningbook.org/)
- 📹 [Deep Learning UC Berkeley](https://www.youtube.com/playlist?list=PLZSO_6-bSqHQHBCoGaObUljoXAyyqhpFW)
- 📹 [Stanford CS231n - Convolutional Neural Networks for Visual Recognition](https://www.youtube.com/watch?v=vT1JzLTH4G4&list=PL3FW7Lu3i5JvHM8ljYj-zLfQRF3EO8sYv)
- 📕 [Deep Learning for coders with fastai & PyTorch](https://dl.ebooksworld.ir/books/Deep.Learning.for.Coders.with.fastai.and.PyTorch.Howard.Gugger.OReilly.9781492045526.EBooksWorld.ir.pdf) | [official notebooks](https://github.com/fastai/fastbook) 🆕

### 2. TensorFlow

- 📹 [Specialization](https://www.coursera.org/specializations/tensorflow-in-practice)
- 📹 [YouTube](https://www.youtube.com/playlist?list=PLZbbT5o_s2xrwRnXk_yCPtnqqo4_u2YGL)
- 📕 [Keras: getting started](https://keras.io/getting_started/)

<i>Hugging Face and most new research code use PyTorch. TensorFlow / Keras is still found in production systems and on mobile. Learn one well; switching later is easy.</i>

### 3. PyTorch

- 📕 [PyTorch official tutorials](https://pytorch.org/tutorials/) 🆕
- 📹 [Learn PyTorch for Deep Learning: Zero to Mastery](https://www.learnpytorch.io/) 🆕
- 📹 [PyTorch (UC Berkeley - YouTube) - Lec 3 (the 5 parts)](https://www.youtube.com/watch?v=AOypIa_8RXg&list=PL_iWQOsE6TfXxKgI1GgyV1B_Xa0DxE5eH&index=11)
- 📹 [PyTorch - Dr. Data Science - YouTube](https://www.youtube.com/watch?v=vVQs4h6HUvA&list=PLLeO8f6PhlKb_FAC7qxOBtxT9-8EPDAqk)
- 📹 [PyTorch Tutorial - Aladdin - YouTube](https://www.youtube.com/watch?v=2S1dgHpqCdk&list=PLhhyoLH6IjfxeoooqP9rhU3HJIAVAJ3Vz)
- 📹 [PyTorch Course (2022) - YouTube](https://www.youtube.com/watch?v=v43SlgBcZ5Y&list=PLkdGijFCNuVk9fO1IMfdV1Igob0FUHhkB)
- 📕 [Deep Learning With PyTorch](https://drive.google.com/file/d/1-KG_ufeg7zw2iLgG5RrJSFpyonLwulgF/view?usp=sharing)
- 📕 [Machine Learning with PyTorch and Scikit-Learn - 2022](https://dl.ebooksworld.ir/books/Machine.Learning.with.PyTorch.and.Scikit-Learn.Sebastian.Raschka.Packt.9781801819312.EBooksWorld.ir.pdf) | [author's page](https://sebastianraschka.com/books/) 🆕

### 4. Advanced Data Science

- 📹 [Advanced Data Science with IBM Specialization](https://www.coursera.org/specializations/advanced-data-science-ibm) *includes Apache Spark*

&emsp;☠️ *Advanced ML topics 🧠 | Lectures (YouTube)* <br>

- 📹 [Stanford CS330: Deep Multi-Task and Meta Learning, Autumn 2022](https://www.youtube.com/playlist?list=PLoROMvodv4rNjRoawgt72BBNwL2V7doGI) - [Materials](https://cs330.stanford.edu/)
- 📹 [18.409 Algorithmic Aspects of Machine Learning, Spring 2015 - MIT](https://www.youtube.com/playlist?list=PLB3sDpSRdrOvI1hYXNsa6Lety7K8FhPpx)

&emsp;☠️ *ML-based Computer Vision | Lectures (YouTube)* <br>

- 📹 [CS 198-126: Modern Computer Vision, Fall 2022 (UC Berkeley)](https://www.youtube.com/playlist?list=PLzWRmD0Vi2KVsrCqA4VnztE4t71KnTnP5)
- 📹 [NOC: Deep Learning for Visual Computing - IIT Kharagpur](https://nptel.ac.in/courses/108105103)
- 📹 [Deep Learning for Computer Vision - Michigan](https://www.youtube.com/playlist?list=PL5-TkQAfAZFbzxjBHtzdVCWE0Zbhomg7r)

### 5. NLP

- 📹 [Hugging Face courses (LLMs, agents, transformers) - free](https://huggingface.co/learn) 🆕
- 📹 [Specialization - Coursera](https://www.coursera.org/specializations/natural-language-processing)
- 📹 [Arabic - Ahmed El Sallab](https://www.youtube.com/playlist?list=PLxmZ0b-n395VxzEUL8-Dy257zSqYZe4yU)
- 📹 [Stanford CS224N: NLP with Deep Learning - YouTube](https://www.youtube.com/playlist?list=PLoROMvodv4rMFqRtEuo6SGjY4XbRIVRd4)
- 📹 [Stanford CS224U: Natural Language Understanding](https://web.stanford.edu/class/cs224u/)
- 📹 [Introduction to Natural Language Processing in Python](https://www.datacamp.com/courses/natural-language-processing-fundamentals-in-python)

&emsp;🔸 *LLMs: [what's a Large Language Model](https://www.snowflake.com/guides/what-large-language-model-and-what-can-llms-do-data-science)?* <br>

- 📹 [Intro to Large Language Models - Andrej Karpathy](https://www.youtube.com/watch?v=zjkBMFhNj_g) 🆕 <i>the best 1-hour overview.</i>
- 📹 [Let's build GPT: from scratch, in code - Andrej Karpathy](https://www.youtube.com/watch?v=kCc8FmEb1nY) 🆕
- 📕 [Build a Large Language Model (From Scratch) - Sebastian Raschka (code)](https://github.com/rasbt/LLMs-from-scratch) 🆕
- 📹 [Stanford CS336: Language Modeling from Scratch](https://cs336.stanford.edu/) 🆕
- 📹 [Generative AI for Everyone (Andrew Ng) - Coursera](https://www.coursera.org/learn/generative-ai-for-everyone)
- 📹 [Generative AI with LLMs](https://www.deeplearning.ai/courses/generative-ai-with-llms/)
- 📹 [Stanford CS236: Deep Generative Models](https://deepgenerativemodels.github.io/)
- 📹 [Stanford CS25 - Transformers United - YouTube](https://www.youtube.com/playlist?list=PLoROMvodv4rNiJRchCzutFw5ItR_Z27CM)
- 📹 [Recent Advances on Foundation Models - Winter 2024 - University of Waterloo](https://cs.uwaterloo.ca/~wenhuche/teaching/cs886/)
- 📹 [Understanding LLMs: Foundations and Safety - UC Berkeley - Spring 2024 - YouTube](https://www.youtube.com/playlist?list=PLJ66BAXN6D8H_gRQJGjmbnS5qCWoxJNfe)
- 📹 [LLM Foundations](https://fullstackdeeplearning.com/llm-bootcamp/spring-2023/llm-foundations/)
- 📹 How do ChatGPT / Transformers work? [1](https://www.youtube.com/watch?v=bQ5BoolX9Ag) - [2](https://jalammar.github.io/how-gpt3-works-visualizations-animations/) - [3](https://jalammar.github.io/illustrated-transformer/) *overview & the maths behind*

### 6. 🆕 AI Engineering: RAG, Agents & Evals

<i>Building reliable products on top of LLMs. Learn prompting, retrieval, tool use and, above all, evaluation.</i><br>

- 📕 [Prompt Engineering Guide - DAIR.AI](https://www.promptingguide.ai/) <i>prompting techniques, RAG and agents in one place.</i>
- 📕 [Sentence Transformers](https://www.sbert.net/) <i>embeddings for semantic search and RAG.</i> | [pgvector](https://github.com/pgvector/pgvector) <i>vector search inside Postgres.</i>
- 📕 [Model Context Protocol (MCP)](https://modelcontextprotocol.io/) <i>the open standard for connecting AI apps to tools and data.</i>
- 📹 [Hugging Face AI Agents course](https://huggingface.co/learn/agents-course)
- 📹 [DeepLearning.AI short courses (RAG, agents, evals, fine-tuning)](https://www.deeplearning.ai/short-courses/)
- 📕 [Your AI product needs evals - Hamel Husain](https://hamel.dev/blog/posts/evals/)
- 📕 [AI Engineering - Chip Huyen (book resources & notes)](https://github.com/chiphuyen/aie-book)
- 📕 Frameworks: [LlamaIndex](https://docs.llamaindex.ai/) | [LangGraph](https://www.langchain.com/langgraph)
- 📹 [Prompt Engineering](https://fullstackdeeplearning.com/llm-bootcamp/spring-2023/prompt-engineering/) | ([Ar](https://www.youtube.com/watch?v=A-sNuzZgY8g&list=PLvLvlVqNQGHDNUshQJBWWCIRGgC0PN7VL)) *if you want to get the most out of LLMs*
- 📹 [LLMOps](https://fullstackdeeplearning.com/llm-bootcamp/spring-2023/llmops/) *a lecture going through the entire LLM pipeline*
- 🛠️ <b>Build:</b> a RAG assistant over your own documents, plus 30 test questions to evaluate it.

### 7. Inferential Statistics

<img align="right" width="158" height="200" src="https://github.com/user-attachments/assets/924bb6b4-b855-491d-ab80-3b9ce7d28669">

- 📹 [Statistics with Python Specialization, 2nd & 3rd courses](https://www.coursera.org/specializations/statistics-with-python)
- 📹 [Improving your statistical inferences](https://www.coursera.org/learn/statistical-inferences)

### 8. Bayesian Statistics

- 📹 [1 - From Concept to Data Analysis](https://www.coursera.org/learn/bayesian-statistics)
- 📹 [2 - Techniques and Models](https://www.coursera.org/learn/mcmc-bayesian-statistics)
- 📹 [3 - Mixture Models](https://www.coursera.org/learn/mixture-models)
- 📹 [Statistical Rethinking - Richard McElreath (lectures + code)](https://github.com/rmcelreath/stat_rethinking_2024) 🆕

### 9. Model Deployment

- 📕 [FastAPI](https://fastapi.tiangolo.com/) + [Docker](https://docs.docker.com/get-started/) 🆕 <i>the standard way to serve a model as an API.</i>
- 📕 [Streamlit](https://docs.streamlit.io/) / [Gradio](https://www.gradio.app/guides/quickstart) + [Hugging Face Spaces](https://huggingface.co/spaces) 🆕 <i>a free, shareable demo for your portfolio in an afternoon.</i>
- 📕 [Flask tutorial](https://towardsdatascience.com/deploying-a-deep-learning-model-using-flask-3ec166ef59fb)
- 📹 [TensorFlow: Data and Deployment Specialization](https://www.coursera.org/specializations/tensorflow-data-and-deployment)
- 📹 [Deploy Models with TensorFlow Serving and Flask](https://www.coursera.org/projects/deploy-models-tensorflow-serving-flask)
- 📹 [How to Deploy a Machine Learning Model to Google Cloud - Daniel Bourke](https://www.youtube.com/watch?v=fw6NMQrYc6w)
- 📹 [Full Stack Deep Learning (2022)](https://fullstackdeeplearning.com/course/2022/)

### 10. MLOps

Model deployment, serving, monitoring and maintenance.<br>

- 🔗 [MLOps Zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp)
- 🔗 [Made With ML](https://madewithml.com/) 🆕
- 🔗 [MLOps guide](https://github.com/Nyandwi/machine_learning_complete/blob/main/010_mlops/1_mlops_guide.md)
- 🔗 [MLflow docs](https://mlflow.org/docs/latest/) 🆕 <i>experiment tracking & model registry.</i>
- 📕 [Designing Machine Learning Systems - Chip Huyen (notes)](https://github.com/chiphuyen/dmls-book) 🆕
- 📕 [Practical MLOps](https://drive.google.com/file/d/17RhXQ2ix6rFMaas3HI7bnM_GL8lS7u3f/view?usp=sharing)

### 11. Probabilistic Graphical Models

- 📹 [Specialization - Coursera](https://www.coursera.org/specializations/probabilistic-graphical-models)
- 📹 [Spring 2016, University of Utah - YouTube](https://www.youtube.com/playlist?list=PLbuogVdPnkCpvxdF-Gy3gwaBObx7AnQut)

</details>

<p align="center"><img src=".github/images/divider.svg" height="20" width="100%" alt=""></p>

:star2: <i>Read these books, they will be beneficial to you.</i><br>

- :open_book: [Bayesian Reasoning and Machine Learning](https://drive.google.com/file/d/18fh0orqSNAaIyhLkVwh9cGuWBywCBbuw/view?usp=sharing)
- :open_book: [The Elements of Statistical Learning](https://drive.google.com/file/d/1ePRkuB9Zm5Fkw-1-VG8prQXfj8pI6dWX/view?usp=sharing)
- :open_book: [Pattern Recognition and Machine Learning - Bishop](https://drive.google.com/file/d/1QkQj_azL6O7qUzshB8lPzueYWj0TRwEu/view?usp=sharing) (Advanced)
- :open_book: [Deep Learning: Foundations and Concepts - Bishop (2024)](https://www.bishopbook.com/) 🆕

<i>Recommended by [Eng. Mohamed Hammad](https://www.linkedin.com/posts/mohamed-hammad-a720a622_%D9%83%D8%AA%D8%A7%D8%A8-%D9%83%D9%84-%D9%85%D8%B1%D9%87-%D8%A7%D8%AD%D8%AA%D8%A7%D8%AC%D9%87-%D9%88%D8%A7%D8%B1%D8%AC%D8%B9%D9%84%D9%87-%D8%A7%D8%A8%D9%82%D9%8A-%D8%B9%D8%A7%D9%88%D8%B2-%D9%83%D9%84-%D8%A7%D9%84%D9%84%D9%8A-activity-7080526619525693441-nNn0).</i> <img src="https://media.giphy.com/media/mBYkXvLxkHZFmqBHIC/giphy.gif" width=50px height=40px>

<p align="center"><img src=".github/images/divider.svg" height="20" width="100%" alt=""></p>

## 📌 Projects ⏬

<img align="right" width="309" height="250" src="https://github.com/Moataz-Elmesmary/Data-Science-Roadmap/assets/92026137/60cd8545-7720-499a-8e08-6d6dda50ee62">

- 🎥 [Deena Gergis - End-to-end project](https://www.youtube.com/playlist?list=PLatl6hdtJ0RnbkReSAuel6PeCPO155FpG)
- 🎥 [Machine Learning Projects - YouTube](https://www.youtube.com/watch?v=fiz1ORTBGpY&list=PLfFghEzKVmjvuSA67LszN1dZ-Dd_pkus6)
- 💻 [Top 10 Data Science Projects for Beginners](https://www.kdnuggets.com/2021/06/top-10-data-science-projects-beginners.html)
- 💻 [12 Data Science Projects for Beginners and Experts](https://builtin.com/data-science/data-science-projects)
- 💻 [Data Science Projects & Ideas](https://nevonprojects.com/data-science-projects-solutions/)
- 💻 [Machine Learning Project Ideas](https://data-flair.training/blogs/machine-learning-project-ideas/)
- 💻 [10 End-to-End Guided Data Science Projects](https://pub.towardsai.net/10-end-to-end-guided-data-science-projects-to-build-your-portfolio-b7b9047fe6c9)
- 🎥 [Real-World ML Tutorial w/ scikit-learn](https://www.youtube.com/watch?v=M9Itm95JzL0)
- 💻 [Python Codes in Data Science](https://github.com/RubensZimbres/Repo-2017/)
- 🎥 [End-to-End ML Project with Docker, GitHub Actions and Deployment](https://www.youtube.com/watch?v=MJ1vWb1rGwM)
- 💻 [12 free Data Science projects to practise Python and pandas (solve interactively online)](https://www.datawars.io/articles/12-free-data-science-projects-to-practice-python-and-pandas)

> 🆕 **A good portfolio:** 2–3 projects on *your own* question and data (not Titanic), each with a clear README, a live demo (Streamlit / Gradio on Hugging Face Spaces) and a short write-up of what you found and what you'd do next. Every topic on the [interactive roadmap](https://htmlpreview.github.io/?https://github.com/Moataz-Elmesmary/Data-Science-Roadmap/blob/a2b81b661de1207d493efd3c64e4bb0fc2d63550/docs/index.html) suggests a small project to build.

<p align="center"><img src=".github/images/divider.svg" height="20" width="100%" alt=""></p>

## 📌 Common Tools 🛠
<img align="right" width="158" height="85" src="https://github.com/Moataz-Elmesmary/Data-Science-Roadmap/assets/92026137/38a970a5-e723-4831-bc35-153c228beebf">

English | Arabic | Book
--- | --- | ---
:movie_camera: [Git - Udacity](https://www.udacity.com/course/version-control-with-git--ud123) | :movie_camera: [شخبط وانت مطمن](https://www.youtube.com/watch?v=Q6G-J54vgKc) 🚀 | :closed_book: [Pro Git](https://git-scm.com/book/en/v2)
📖 [w3schools](https://www.w3schools.com/git/) | :movie_camera: [Almdrasa](https://almdrasa.com/tracks/programming-foundations/courses/git-github/) |
:movie_camera: [The Missing Semester - MIT](https://missing.csail.mit.edu/) 🆕 | :movie_camera: [Elzero](https://www.youtube.com/playlist?list=PLDoPjvoNmBAw4eOj58MZPakHjaO3frVMF) |
:movie_camera: [Docker for beginners - TechWorld with Nana](https://www.youtube.com/watch?v=3c-iBn73dDE) 🆕 | 📖 [Linux Journey](https://linuxjourney.com/) 🆕 | 📖 [The Linux Command Line](https://linuxcommand.org/tlcl.php) 🆕

<p align="center"><img src=".github/images/divider.svg" height="20" width="100%" alt=""></p>

## 📚 More Books

**[:pushpin: Check this!](https://drive.google.com/drive/folders/1iW7IPrVUqsHumgXUMH_rgeBLpJjRDCmJ?usp=sharing)**

<img align="right" width="250" height="197" src="https://github.com/Moataz-Elmesmary/Data-Science-Roadmap/assets/92026137/b41c09b2-47c4-4ee3-b932-eb14b1c243bf">

- 📕 [:fire: Free important books :fire:](https://github.com/Moataz-Elmesmary/Data-Science-Roadmap/tree/main/Books)
- 📕 [Mathematics for Machine Learning](https://mml-book.github.io/)
- 📕 [An Introduction to Statistical Learning](https://www.statlearning.com/)
- 📕 [Understanding ML: From Theory to Algorithms](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf)
- 📕 [Probabilistic Machine Learning: An Introduction](https://probml.github.io/pml-book/book1.html)
- 📕 [Understanding Deep Learning](https://udlbook.github.io/udlbook/) 🆕
- 📕 [Storytelling with Data](https://drive.google.com/file/d/1OQu6ZWImGnHbuI_WJOLPdSvKWCABSWMH/view?usp=sharing) ✔️ an important data visualization guide.

<p align="center"><img src=".github/images/divider.svg" height="20" width="100%" alt=""></p>

## 📌 Cheat Sheets

<details>
<summary><b>Collection of the best cheat sheets (click to open)</b></summary>

1. [Importing Data](https://lnkd.in/e3jnyTEi)
2. Pandas: [(1)](https://lnkd.in/eiXuBbWh_) - [(2)](https://lnkd.in/e8PKwQQQ) - [(3)](https://lnkd.in/ewQfqe8q)
3. [Matplotlib](https://lnkd.in/ejxbW8ak)
4. [Seaborn](https://lnkd.in/ejhxUp2K)
5. [Probability](https://lnkd.in/e4Jxx6xP)
6. [Supervised Learning](https://github.com/afshinea/stanford-cs-229-machine-learning/blob/master/en/cheatsheet-supervised-learning.pdf)
7. [Unsupervised Learning](https://github.com/afshinea/stanford-cs-229-machine-learning/blob/master/en/cheatsheet-unsupervised-learning.pdf)
8. [Deep Learning](https://github.com/afshinea/stanford-cs-229-machine-learning/blob/master/en/cheatsheet-deep-learning.pdf)
9. [Machine Learning Tips and Tricks](https://github.com/afshinea/stanford-cs-229-machine-learning/blob/master/en/cheatsheet-machine-learning-tips-and-tricks.pdf)
10. [Probabilities and Statistics](https://github.com/afshinea/stanford-cs-229-machine-learning/blob/master/en/refresher-probabilities-statistics.pdf)
11. [Comprehensive Stanford Master Cheat Sheet](https://github.com/afshinea/stanford-cs-229-machine-learning/blob/master/en/super-cheatsheet-machine-learning.pdf)
12. [Linear Algebra and Calculus](https://github.com/afshinea/stanford-cs-229-machine-learning/blob/master/en/refresher-algebra-calculus.pdf)
13. [Data Science Cheat Sheet](https://s3.amazonaws.com/assets.datacamp.com/blog_assets/PythonForDataScience.pdf)
14. [Keras Cheat Sheet](https://s3.amazonaws.com/assets.datacamp.com/blog_assets/Keras_Cheat_Sheet_Python.pdf)
15. [Deep Learning with Keras Cheat Sheet](https://github.com/rstudio/cheatsheets/raw/master/keras.pdf)
16. [Visual Guide to Neural Network Infrastructures](http://www.asimovinstitute.org/wp-content/uploads/2016/09/neuralnetworks.png)
17. [Scikit-Learn Python Cheat Sheet](https://s3.amazonaws.com/assets.datacamp.com/blog_assets/Scikit_Learn_Cheat_Sheet_Python.pdf)
18. [Scikit-learn: Choosing the Right Estimator](https://scikit-learn.org/stable/machine_learning_map.html)
19. [TensorFlow Cheat Sheet](https://github.com/kailashahirwar/cheatsheets-ai/blob/master/PDFs/Tensorflow.pdf)
20. [Machine Learning Test Cheat Sheet](https://www.cheatography.com/lulu-0012/cheat-sheets/test-ml/pdf/)
21. [Machine Learning Cheat Sheets (Recommended Guide)](https://drive.google.com/file/d/1rQRJvWk5s9rUCesri0apxutbF4eDHR69/view?usp=sharing) *راجع المواضيع اللي في الشيت دي يا عزيزي وشوف اللي ناقصك*
</details>

<p align="center"><img src=".github/images/divider.svg" height="20" width="100%" alt=""></p>

## 🏆 Competitions

**The best way to practice is to take part in competitions.** <img src="https://media.tenor.com/0ENB5HuTH0gAAAAi/trophy-beker.gif" width="30px" height="30px"><img src="https://media.tenor.com/0ENB5HuTH0gAAAAi/trophy-beker.gif" width="30px" height="30px">

Competitions will make you even more proficient in Data Science.<br>
When we talk about top data science competitions, [**Kaggle**](https://www.kaggle.com/competitions) is one of the most popular platforms. It has competitions for every level: start with the Playground series, read the top notebooks, then compete.<br>

**You can also check these platforms for data science competitions:**<br>

- [Zindi](https://zindi.africa/) 🆕 *Africa's data science competition platform.*<br>
- [DrivenData](https://www.drivendata.org/competitions/)<br>
- [Codabench](https://www.codabench.org/) 🆕 (the successor of [CodaLab](https://competitions.codalab.org/))<br>
- [AIcrowd](https://www.aicrowd.com/) 🆕<br>
- [Iron Viz](https://www.tableau.com/community/iron-viz)<br>
- [Topcoder](https://www.topcoder.com/challenges)<br>
- [Bitgrit](https://bitgrit.net/)<br>
- [CrowdANALYTIX Community](https://www.crowdanalytix.com/community)<br>

<p align="center"><img src=".github/images/divider.svg" height="20" width="100%" alt=""></p>

## 🚀 Interview Preparation

<b>📓 Data Science Interview Questions:</b> :arrow_forward:
[(1)](https://github.com/youssefHosni/Data-Science-Interview-Questions) -
[(2)](https://github.com/alexeygrigorev/data-science-interviews) -
[(3)](https://github.com/rbhatia46/Data-Science-Interview-Resources) -
[(4)](https://github.com/iamtodor/data-science-interview-questions-and-answers) -
[(5)](https://github.com/milaan9/DataScience_Interview_Questions) -
[(6) Arabic podcast](https://www.youtube.com/watch?v=YjloQOreudk) :headphones: -
[(7) 30 days of interview preparation](https://github.com/Moataz-Elmesmary/Data-Science-Roadmap/blob/main/30%20days%20of%20interview%20preparation.pdf) :book:<br>
<b>🚀 Practical interview questions from actual companies:</b> [Data Analysis](https://prepare.sh/interviews/data-analysis) & [Data Engineering](https://prepare.sh/interviews/data-engineering) by <i>Prepare.sh</i>.

<p align="center"><img src=".github/images/divider.svg" height="20" width="100%" alt=""></p>

## 🎧 Data Science Podcasts

<img align="right" width="190" height="145" src="https://github.com/Moataz-Elmesmary/Data-Science-Roadmap/assets/92026137/251a2659-c71e-4051-b431-2e93f8ce4187">
<details><summary><b>English podcasts</b><br><i>The best way to stay up to date on the latest data science trends and developments</i> <img src="https://github.com/TheDudeThatCode/TheDudeThatCode/blob/master/Assets/Rocket.gif" width="29px"></summary>

<br>

Podcast | About | Hosted by
-- | --- | --
[Latent Space](https://www.latent.space/podcast) 🆕 | The AI engineer podcast: LLMs, agents, evals and the tools to build with them. | swyx & Alessio Fanelli
[Practical AI](https://changelog.com/practicalai) 🆕 | Making AI practical, productive and accessible to everyone. | Daniel Whitenack & Chris Benson (Changelog)
[Super Data Science](https://www.superdatascience.com/podcast) 🆕 | Interviews about data science, ML and AI careers and research. | Jon Krohn
[Data Science at Home](https://datascienceathome.com/) | Practical advice and discussions on data science, ML and AI. | Francesco Gadaleta
[Data Stories](https://datastori.es/) | Data visualization: interviews with the people who make it. | Enrico Bertini & Moritz Stefaner
[O'Reilly Data Show](https://www.oreilly.com/radar/topics/oreilly-data-show-podcast/) *(archive)* | Data science topics from machine learning to big data. | Ben Lorica
[Learning Machines 101](https://www.learningmachines101.com/) | The mathematics, statistics and algorithms behind machine learning systems. | Richard M. Golden (Professor, UT Dallas)
[Data Engineering Podcast](https://www.dataengineeringpodcast.com/) | Tools, techniques and difficulties of data engineering: databases, workflows and automation. | Tobias Macey
[Data Science Mixer](https://community.alteryx.com/t5/Data-Science-Mixer/bg-p/mixer) | Trends in the field and the stories of data scientists. | Alteryx
[Chai Time Data Science](https://www.youtube.com/playlist?list=PLLvvXm0q8zUbiNdoIazGzlENMXvZ9bd3x) | Interviews with top data scientists, practitioners and researchers. | Sanyam Bhutani
[Becoming a Data Scientist](https://www.becomingadatascientist.com/category/podcast/) | Data scientists talk about their journey into the field. | Renée Teate
[AI Today Podcast](https://www.aidatatoday.com/aitoday/) | The latest trends and developments in artificial intelligence. | Ron Schmelzer & Kathleen Walch
[Gradient Dissent](https://wandb.ai/fully-connected/podcast) | How machine learning works in the real world, with industry leaders. | Lukas Biewald (Weights & Biases)
[Data Skeptic](https://dataskeptic.com/) | Challenges conventional wisdom in data science and asks tough questions. | Kyle Polich
[Linear Digressions](https://lineardigressions.com/) *(archive)* | A wide range of data science topics, from the technical to the theoretical. | Katie Malone & Ben Jaffe
[The Data Engineering Show](https://www.dataengineeringshow.com/) | Practical, day-to-day data challenges with data engineering leaders. | Eldad Farkash & Benjamin Wagner
[DataTalks.Club](https://podcasters.spotify.com/pod/show/datatalksclub) | A data community that learns together through meetups, courses and a podcast. | Alexey Grigorev
[Datacast](https://jameskle.com/writes/category/Datacast) | Conversations with practitioners in the data and AI infrastructure space. | James Le
[How to Get an Analytics Job](https://www.youtube.com/playlist?list=PLBvzkZLydYX0D28bbnfRCV6M4zMQrhXsd) | Guests share how they got started and how to succeed in analytics. | John David Ariansen
[The Analytics Power Hour](https://analyticshour.io/) | The hottest data and analytics topics of the day, with a guest. | Tim Wilson, Michael Helbling & co-hosts
</details>

<br>

<details><summary>:eyes: <b>Arabic podcasts??</b></summary>

###### :trollface: شايفك ياللي زهقان في المواصلات

- 📻 [Arabic Data Podcast](https://www.youtube.com/@arabic_data_podcast) | [Spotify](https://open.spotify.com/show/6xo79RT4NP73wQA39TgAq1) by Eng. Kareem Abdelsalam
- 📻 [إلى البيانات وما بعدها](https://www.youtube.com/watch?v=3znPvz6P2oM&list=PL9yAM5pvSfU5EdppOCf-YvttRsabeAmbN) by Eng. Youssef Hosni
- 📻 [Garage Education](https://www.youtube.com/@GarageEducation/playlists) by Eng. Mostafa Alaa
- 📻 [Data Science بالعربي](https://www.boomplay.com/podcasts/29169)

</details>

<p align="center"><img src=".github/images/divider.svg" height="20" width="100%" alt=""></p>

## 📌 Data Analysis Recommendations
<img align="right" width="150" height="150" src="https://github.com/Moataz-Elmesmary/Data-Science-Roadmap/assets/92026137/653458d5-74a4-4f75-a676-6cb714395656">

- Books (📕 [The Data Analysis Workshop](https://drive.google.com/file/d/1BjKsffA2SCY0jY8OIIzgQgM0ZS7E9v_v/view) & 📕 [Head First Data Analysis](https://www.oreilly.com/library/view/head-first-data/9780596806224/))
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)
- [IBM Data Analyst Professional Certificate](https://www.coursera.org/professional-certificates/ibm-data-analyst)
- [Google Advanced Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-advanced-data-analytics)
- [Alex The Analyst - YouTube 📺](https://www.youtube.com/@AlexTheAnalyst/playlists)
- [FWD - (the 3 levels)](https://egfwd.com/)
- [Arabic - ITI - BI Development Track](https://github.com/Moataz-Elmesmary/ITI-Business-Intelligence-Development)

*Note: good knowledge & projects in just [Excel](https://www.coursera.org/learn/excel-basics-data-analysis-ibm), SQL & Power BI / Tableau can bring you great opportunities.*<br>

- <img src="https://raw.githubusercontent.com/mrankitgupta/66DaysOfData/60139fb461ef56a19afd68ea4094f6069f27ce49/icons8-microsoft-excel%20(1).svg" alt="excel" width="25" height="25"/> Excel, more resources: ([Arabic 1 📹](https://www.youtube.com/watch?v=9Z5MPeyuLhg) - [Arabic 2 📹](https://www.youtube.com/watch?v=uRs8_EJqTFo&list=PLXlHqMRg9lAYiiutr-Ou0J1uU20T-5a4-) - [Books :page_facing_up: and cheat sheets for revision](https://drive.google.com/drive/folders/1CAUKDb5jv1pMez1WO74ogkpX44UMW_ky))

<p align="center"><img src=".github/images/divider.svg" height="20" width="100%" alt=""></p>

## 📌 BI Developer Recommendations
<i>A BI developer builds the whole chain: load the data (ETL), model it, and serve trusted reports.</i><br>

### 1. SQL Server & T-SQL

Window functions, CTEs, stored procedures, indexing.<br>
### 2. Data modelling

Star schema, facts & dimensions, slowly changing dimensions ([Kimball techniques](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/)).<br>
### 3. Power BI in depth

- 📕 [SQLBI](https://www.sqlbi.com/) <i>the reference for DAX and data modelling.</i> | 📕 [DAX Guide](https://dax.guide/)
- 📕 [Power Query M language](https://learn.microsoft.com/en-us/powerquery-m/)
- 📹 [Guy in a Cube](https://www.youtube.com/@GuyInACube/featured)

### 4. The rest of the Microsoft BI stack

- 📕 [SSIS: Integration Services](https://learn.microsoft.com/en-us/sql/integration-services/sql-server-integration-services) | (Ar) 📹 [SSIS playlist](https://www.youtube.com/playlist?list=PLgOQg5m1pmp84jmXHGNWWYuU3m4bNCmfs)
- 📕 [SSAS Tabular: Analysis Services](https://learn.microsoft.com/en-us/analysis-services/) | 📕 [SSRS: paginated reports](https://learn.microsoft.com/en-us/sql/reporting-services/create-deploy-and-manage-mobile-and-paginated-reports)
- (Ar) 📕 [ITI Business Intelligence track materials](https://github.com/Moataz-Elmesmary/ITI-Business-Intelligence-Development)

### 5. Cloud BI

[Azure Data Factory](https://learn.microsoft.com/en-us/azure/data-factory/) and [Microsoft Fabric](https://learn.microsoft.com/en-us/fabric/) (lakehouse, pipelines and Power BI in one product).<br>
### 6. Certificates

[PL-300 Power BI Data Analyst](https://learn.microsoft.com/en-us/credentials/certifications/data-analyst-associate/) → [DP-600 Fabric Analytics Engineer](https://learn.microsoft.com/en-us/credentials/certifications/fabric-analytics-engineer-associate/) | [Tableau certifications](https://www.tableau.com/learn/certification)

🛠️ <b>Build:</b> an end-to-end project: SSIS (or ADF) loads a SQL Server warehouse, a Tabular model on top, and a Power BI report with row-level security.<br>

<p align="center"><img src=".github/images/divider.svg" height="20" width="100%" alt=""></p>

## 📌 [Data Engineering](https://youtu.be/qWru-b6m030) Recommendations
<img align="right" width="150" height="150" src="https://github.com/Moataz-Elmesmary/Data-Science-Roadmap/assets/92026137/aafc7a10-a8a1-4204-a9f4-9b8cefccf718">

<i>The core ideas and tools, in the order to learn them.</i><br>

### 1. Linux, Bash & Docker

You will live in a terminal and ship everything in containers.<br>

- 📕 [Linux Journey](https://linuxjourney.com/) | 📕 [The Missing Semester (MIT)](https://missing.csail.mit.edu/)
- 📹 [Docker for beginners - TechWorld with Nana](https://www.youtube.com/watch?v=3c-iBn73dDE) | 📕 [Docker get started](https://docs.docker.com/get-started/) | 📕 [Docker Compose](https://docs.docker.com/compose/)
- 📹 [Kubernetes for beginners - TechWorld with Nana](https://www.youtube.com/watch?v=X48VuDVv0do) <i>(later)</i>

### 2. SQL, data modelling & warehousing

Star schema, SCDs, partitioning ([Data Warehouse Concepts](https://www.coursera.org/learn/dwdesign)).<br>
### 3. One cloud: Azure, AWS or Google Cloud

Learn one deeply.

- 📕 [Azure Data Fundamentals DP-900](https://learn.microsoft.com/en-us/credentials/certifications/azure-data-fundamentals/) → [Azure Data Factory](https://learn.microsoft.com/en-us/azure/data-factory/) → [Fabric Data Engineer DP-700](https://learn.microsoft.com/en-us/credentials/certifications/fabric-data-engineer-associate/)
- 📕 AWS: [Skill Builder](https://skillbuilder.aws/) · [Data Engineer Associate](https://aws.amazon.com/certification/certified-data-engineer-associate/) &emsp; GCP: [Cloud Skills Boost](https://www.cloudskillsboost.google/) · [BigQuery](https://cloud.google.com/bigquery/docs)
- 📕 [Terraform tutorials](https://developer.hashicorp.com/terraform/tutorials) <i>infrastructure as code.</i>

### 4. Spark, Databricks & the lakehouse

- 📕 [PySpark getting started](https://spark.apache.org/docs/latest/api/python/getting_started/index.html) | 📕 [Spark docs](https://spark.apache.org/docs/latest/) | 📹 [Learn Spark - Udacity](https://www.udacity.com/course/learn-spark-at-udacity--ud2002)
- 🛠️ [Databricks Free Edition](https://www.databricks.com/learn/free-edition) + [Databricks Academy](https://www.databricks.com/learn/training/home) → [Data Engineer Associate certificate](https://www.databricks.com/learn/certification/data-engineer-associate)
- 📕 Table formats: [Delta Lake](https://delta.io/) · [Apache Iceberg](https://iceberg.apache.org/) &emsp; Warehouse: [Snowflake free learning](https://learn.snowflake.com/)
- (Ar) 📹 [Big Data بالعربي](https://www.youtube.com/playlist?list=PLrooD4hY1QqAK5pbBpcthLuMa-cXnXJLE)

### 5. Pipelines, orchestration & data quality

- 📹 [Data Engineering Zoomcamp - DataTalks.Club](https://github.com/DataTalksClub/data-engineering-zoomcamp) <i>free and project-based: Docker, Terraform, orchestration, warehouses, dbt, Spark and Kafka.</i>
- 📕 [Apache Airflow](https://airflow.apache.org/docs/) + [Astronomer Academy](https://academy.astronomer.io/) | 📕 [dbt Learn](https://learn.getdbt.com/) | 📕 [Great Expectations](https://docs.greatexpectations.io/)
- 📕 [Data Engineer Handbook - DataExpert.io](https://github.com/DataExpert-io/data-engineer-handbook)

### 6. Streaming

📹 [Confluent Developer: Kafka courses](https://developer.confluent.io/) · 📕 [Kafka docs](https://kafka.apache.org/documentation/) · 📕 [Spark Structured Streaming](https://spark.apache.org/docs/latest/structured-streaming-programming-guide.html) · 📕 [Apache Flink](https://flink.apache.org/)<br>

### 7. Books, roadmaps & Arabic content

- Books: 📕 [Fundamentals of Data Engineering](https://drive.google.com/file/d/1CbQFN0Lw8o6v4KlF64LsCyaooMccT45T/view?usp=sharing) & 📕 [Designing Data-Intensive Applications](https://drive.google.com/file/d/1CrzA--WWNcxxQwLqzg1yPfiI3FaEo49z/view?usp=sharing)
- Roadmaps: [Omar Ehab's mentorship](https://github.com/OmarEhab007/Data_Engineering_Mentorship) *(recommended)* · [EDUCBA](https://www.educba.com/data-engineer-roadmap/) · [datastack.tv](https://github.com/datastacktv/data-engineer-roadmap) · [IBM Data Engineering Professional Certificate](https://www.coursera.org/professional-certificates/ibm-data-engineer)
- Arabic: [Garage Education](https://www.youtube.com/@GarageEducation) · [Podcast: starting a career in data engineering](https://www.youtube.com/watch?v=OtaBhXjrbX4)

*Note: good knowledge & projects in SQL, Python, Apache Spark / Hadoop, data modeling and data warehousing (Arabic: [starting from the 7th video](https://www.youtube.com/playlist?list=PLxNoJq6k39G_m6DYjpz-V92DkaQEiXxkF)) can bring you great opportunities. Start with them, then go for the other tools, concepts and cloud platforms.*

🛠️ <b>Build:</b> ingest a public API daily with Airflow into a data lake, transform it with PySpark on Databricks into bronze / silver / gold Delta tables, model it with dbt, test it, and put a dashboard on top. Run it all in Docker.<br>

<p align="center"><img src=".github/images/divider.svg" height="20" width="100%" alt=""></p>

## 📝 CV / Resumes

<details><summary>:file_folder: <b>Tips, examples and guides</b> &emsp;
<img src="https://media.giphy.com/media/WUlplcMpOCEmTGBtBW/giphy.gif" width="75">
<a href="https://git.io/typing-svg"><img alt="فاكرني هسيبك تهبده ؟؟" src="https://readme-typing-svg.herokuapp.com/?lines=فاكرني+هسيبك+تهبده+؟؟&size=17"></a>
</summary>

- [Common mistakes by Yehia Arafa Mostafa](https://www.facebook.com/yehia.arafa.mostafa/posts/110086229517000)<br>
- [CV Tips by Omar Yasser](https://medium.com/@oyaraouf/cv-tips-5faaec55ec07)<br>
- [This Is What A GOOD Resume Should Look Like by CareerCup](https://www.careercup.com/resume)<br>
- After you have made your beta-version resume, check these [reviews from Mostafa Nageeb](https://www.facebook.com/story.php?story_fbid=2928705840553931&id=445112032246670)<br>
- [After Graduation by Yasser Alaa](https://www.linkedin.com/feed/update/urn:li:activity:6964595411839799296/)<br>
- [How to make a Data Science resume](https://enhancv.com/resume-examples/data-scientist/)<br>
- [Data Science Resume Guide](https://www.beamjobs.com/resumes/data-science-resume-example-guide)<br>
- Resume / CV building for data jobs (Arabic)<br>
- 📹 [Video 1](https://www.youtube.com/watch?v=R0hsJiNxdDE)
- 📹 [Video 2](https://www.youtube.com/watch?v=CrTO0hrC-zQ)

</details>

<p align="center"><img src=".github/images/divider.svg" height="20" width="100%" alt=""></p>

:pushpin: [<b><i>Data & AI Companies in Egypt</i></b>](https://trello.com/b/u4HH9Anu/data-ai-jobs-in-egypt) &emsp; - &emsp; [<i>AI/ML-Driven Companies in Egypt</i>](https://github.com/harryadel/AI-ML-Driven-Companies-In-Egypt)

<p align="center"><img src=".github/images/divider.svg" height="20" width="100%" alt=""></p>

Found a better resource or a broken link? [Open an issue](https://github.com/Moataz-Elmesmary/Data-Science-Roadmap/issues/new) 🤝

## Contact Me :iphone:

<a href="https://www.facebook.com/MoatazElmesmary/" title="Facebook"><img src="https://img.shields.io/badge/Facebook-%234267B2?style=flat&logo=Facebook&logoColor=white"/></a>
<a href="https://twitter.com/MoatazElmesmary" title="X / Twitter"><img src="https://img.shields.io/badge/X-%23000000?style=flat&logo=x&logoColor=white"/></a>
<a href="https://www.linkedin.com/in/MoatazElmesmary/" title="LinkedIn"><img src="https://img.shields.io/badge/LinkedIn-%230177B5?style=flat&logo=linkedin&logoColor=white"/></a>

<h1 align="center">

[![Typing SVG](https://readme-typing-svg.herokuapp.com?font=Architects+Daughter&size=26&color=%23DFC6B4&center=true&vCenter=true&lines=Show+Some+❤️;By+Starring+This+Repo⭐️;I+Keep+It+Up-To-Date;لاڤ+يو+أول)](https://git.io/typing-svg)

</h1>
