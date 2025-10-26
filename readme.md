# Node.js Auth & Social Post Mini-Project

A small but full-featured web application built with Node.js, Express, and MongoDB. It demonstrates a complete authentication system using JWT and a simple social media "post and like" functionality.

This project showcases core backend concepts including secure authentication, password hashing, session management, protected routes via middleware, and database associations.

## Core Features

Secure User Registration: Passwords are hashed using bcrypt.

User Login: Validates credentials and issues a JSON Web Token (JWT).

Session Management: Uses cookie-parser to store the JWT.

Protected Routes: A custom middleware function verifies the user's JWT to protect sensitive routes.

Create & View Posts: Authenticated users can create text posts.

Like / Unlike Posts: Users can like and unlike posts.

Database Modeling: Uses Mongoose for User and Post models with relationships (one-to-many & likes).

Tech Stack

Backend: Node.js, Express.js

Database: MongoDB, Mongoose

Authentication: jsonwebtoken (JWT), bcrypt, cookie-parser

Security: dotenv for managing environment variables.

View Engine: EJS with Tailwind CSS (via CDN)

