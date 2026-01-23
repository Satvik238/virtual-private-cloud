# Virtual Private Cloud (VPC) File Upload API

A backend API project built using Node.js, Express, MongoDB, and AWS S3.  
This project demonstrates basic backend development skills and cloud storage integration.

# Virtual Private Cloud - Todo App

A full-stack Todo application deployed on **AWS EC2** with **Node.js**, **Express**, **MongoDB**, **Docker**, and **AWS S3** for file storage.  

---

##  Live Demo
[Click here to view the live app](http://18.196.32.141:3000/home)


 Tech Stack

- Node.js
- Express.js
- MongoDB
- AWS S3
- dotenv (environment variables)


 Features

- Secure file upload using AWS S3
- File metadata stored in MongoDB
- REST API endpoints for uploading and managing files
- Basic error handling

 Project Purpose

This project is created to demonstrate backend development skills and cloud integration.  
It is useful for showcasing your ability to build server-side applications and handle file storage securely.



 How to Run Locally

### 1. Clone the repository

git clone https://github.com/satvik2382002/virtual-private-cloud.git
2. Install dependencies
bash
Copy code
cd virtual-private-cloud
npm install

-  also install: npm install express mongoose cookie-parser ejs dotenv express-validator bcrypt jsonwebtoken aws-sdk multer

3. Create .env file
Create a file named .env in the project root and add the following:

ini
Copy code
MONGO_URI=mongodb://mongo:27017/project1
PORT=3000
JWT_SECRET=your_secret
AWS_ACCESS_KEY=YOUR_ACCESS_KEY
AWS_SECRET_KEY=YOUR_SECRET_KEY
AWS_BUCKET_NAME=your_bucket
AWS_REGION=your_region
4. Start the server
bash
Copy code
npm start

docker network create todo-net
docker run -d --name mongo --network todo-net -p 27017:27017 mongo:6
docker run -d --name todo-app --network todo-net -p 3000:3000 --env-file .env todo-app

        -  API Endpoints (Example)
You can use Postman to test these endpoints:

Upload File
bash
Copy code
POST /upload
Get All Files
bash
Copy code
GET /files
Delete File
bash
Copy code
DELETE /files/:id


✅ Future Improvements
Add JWT Authentication for secure access

Add file download endpoint

Add API documentation using Swagger

Add unit testing using Jest

Deploy on AWS or Heroku

Architecture:
Browser → EC2 → Docker (Node) → Docker Network → Mongo



📄 License
This project is open source and free to use.
