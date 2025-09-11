# Dream Tracker

A simple web application that helps users log and track their dreams and goals over time. Built using Node.js, Express.js, and MongoDB.

🚀 **Features**
- Add, view, and manage personal dreams and goals
- Simple UI to visualize progress
- Data stored in MongoDB (cloud-based)
- Built with beginner-friendly and scalable code structure
- Inspirational daily quotes from ZenQuotes API

🛠️ **Tech Stack**
- Node.js
- Express.js
- MongoDB (via Mongoose)
- EJS
- HTML/CSS
- Bootstrap

📁 **Project Structure**
dream_tracker/
├── node_modules/
├── views/
│ └── ...
├── models/
│ └── dreamModel.js
├── dream.js
├── package.json
├── package-lock.json
├── .env
└── .gitignore

🌐 **Live Demo**
[Check out the live app here](https://goals-tracker-1utk.onrender.com)

🚧 **How to Run Locally**
1. Clone the repo:  
```bash
git clone https://github.com/codingwithgitau/dream-tracker.git

Navigate to the project directory:

cd dream-tracker


Install dependencies:

npm install


Create a .env file in the root directory with your MongoDB connection URL:

MONGO_URL=your_mongodb_connection_string
PORT=3000


Run the app:

node dream.js


Visit http://localhost:3000
 in your browser.

🙌 Contributing
Feel free to fork, clone, and suggest improvements. Pull requests are welcome!

📜 License
This project is open-source under the MIT License.