\# Day 19 – Deployment Guide



\## 1. Prerequisites



Install the following software:



\- Node.js and npm

\- PostgreSQL

\- Git



\## 2. Backend Deployment Preparation



1\. Open the `server` folder.

2\. Install dependencies using `npm install`.

3\. Configure environment variables in `.env`.

4\. Set the production database credentials.

5\. Set the allowed frontend URL in `CLIENT\_URL`.

6\. Start the backend using `npm start`.



\## 3. Frontend Deployment Preparation



1\. Open the `client` folder.

2\. Install dependencies using `npm install`.

3\. Update the API URL to point to the deployed backend.

4\. Generate the production build:



&#x20;  `npm run build`



5\. Deploy the generated `dist` folder to a static hosting provider.



\## 4. Environment Variables



Configure these variables on the hosting platform:



\- PORT

\- DB\_HOST

\- DB\_PORT

\- DB\_NAME

\- DB\_USER

\- DB\_PASSWORD

\- CLIENT\_URL



Never upload actual passwords or secret credentials to GitHub.



\## 5. Deployment Checklist



\- \[ ] Backend dependencies installed

\- \[ ] Frontend dependencies installed

\- \[ ] Production database configured

\- \[ ] Environment variables configured

\- \[ ] CORS configured for frontend domain

\- \[ ] Frontend production build successful

\- \[ ] API endpoints tested

\- \[ ] `.env` excluded from Git



\## 6. Important Notes



The application has been tested locally. Before production deployment, configure the hosting provider, database connection, frontend API URL and production environment variables.

