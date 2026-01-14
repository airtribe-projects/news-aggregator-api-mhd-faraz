[![Open in Visual Studio Code](https://classroom.github.com/assets/open-in-vscode-2e0aaae1b6195c2367325f4f02e2d04e9abb55f0b24a779b69b11b9e10269abc.svg)](https://classroom.github.com/online_ide?assignment_repo_id=22220636&assignment_repo_type=AssignmentRepo)
# News Aggregator API

A RESTful backend for a news aggregator service where users can register, log in, manage their news preferences, and fetch personalized news articles.

## Features
- **Authentication**: Secure registration and login using JWT and Bcrypt.
- **Preferences**: Users can save and update their news categories/interests.
- **News Integration**: Fetches real-time news articles from the NewsAPI.
- **Testing**: Comprehensive test suite using `tap` and `supertest`.

## Setup Instructions
1. **Clone the repository**
2. **Install dependencies**:
   ```bash
   npm install

   Set up Environment Variables: Create a .env file and add:

Code snippet

PORT=3000
JWT_SECRET=your_jwt_secret
NEWS_API_KEY=your_news_api_key
Run the server:

Bash

node app.js
Run tests:

Bash

npm test
API Endpoints
POST /users/signup - Register a new user

POST /users/login - Login and receive a JWT

GET /users/preferences - Retrieve saved interests

PUT /users/preferences - Update interests

GET /news - Fetch personalized news based on preferences


---

