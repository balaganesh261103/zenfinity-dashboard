Zenfinity Dashboard

A professional React-based dashboard for visualizing battery performance, cycle history, alerts, safety events, temperature distribution, and long-term trends.


---

📚 Table of Contents

1. Overview


2. Features


3. Screenshots


4. Tech Stack


5. API Setup


6. Run Locally


7. Folder Structure


8. License




---

🔎 Overview

The Zenfinity Dashboard is a web-based analytics interface built using React + Vite.
It visualizes key battery insights such as cycle data, SOC/SOH trends, speed, distance, voltage analysis, temperature distribution, warnings, protections, and long-term performance.

This dashboard is part of the Zenfinity internship assignment.


---

🚀 Features

🔁 1. Cycle Navigation

Navigate between cycles

View start/end timestamps

Duration insights


📊 2. Cycle Statistics

Cycle number

Distance

Speed

Voltage


⚡ 3. Performance Metrics

Speed trend chart

Distance trend

Voltage trend


🌡 4. Temperature Distribution

Histogram

Sampling toggle: 5°C, 10°C, 15°C, 20°C


🔋 5. Battery Health

SOC Trend across cycles

SOH Trend across cycles


🚨 6. Alerts & Safety

Protections triggered

Warning messages


🔌 7. Charging Insights

Charging events

Average SOC at charge start


📈 8. Long-Term Trends (Across All Cycles)

Speed long-term trend

SOC long-term trend

SOH degradation curve



---

🖼 Screenshots

> Add your screenshots here after uploading in GitHub:
Use this format:



![Dashboard Screenshot](./screenshots/dashboard.png)
![Cycle Stats](./screenshots/cycle_stats.png)
![Long-term Trends](./screenshots/long_term.png)


---

🛠 Tech Stack

Technology	Purpose

React (Vite)	Frontend framework
Recharts	Charts & visualizations
Tailwind / CSS	Styling
Zenfinity API	Fetch battery data
Node.js	Required to run project



---

🌐 API Setup

The dashboard fetches real battery data from:

https://zenfinity-intern-api-104290304048.europe-west1.run.app

You must configure API functions in:

/src/services/api.js

Example:

export async function getCycles() {
  const response = await fetch(`${BASE_URL}/cycles`);
  return response.json();
}


---

💻 Run Locally

Follow these steps:


---

1️⃣ Clone the repository

git clone https://github.com/balaganesh261103/zenfinity-dashboard.git


---

2️⃣ Navigate into the project folder

cd zenfinity-dashboard


---

3️⃣ Install dependencies

npm install


---

4️⃣ Run the development server

npm run dev


---

5️⃣ Open in Browser

Vite will show something like:

Local: http://localhost:5173/

Click the link to open the dashboard.
