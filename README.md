# Aurora CS Course Scheduler
Author: Sean Dziatkowiec

Project for: Advance Web-Application (CSC3700)

Purpose: Create a fully functional web-application using the React framework for front-end and Node.js for the back-end.

## Download Requirements

 - Node.js
 - WebStorm - JetBrains IDE (or an IDE you know how to use)

## Download Instructions
 - Either:
   * Create a new JavaScript project in WebStorm.
     * Download this project as a zip file and copy all contents into the root folder of your project.
   * Clone this project.
     * Open this project with WebStorm.
 - In your project open the terminal using the WebStorm GUI.
   1. Path inside the courseScheduler folder.
   2. Type: 'npm install' and [enter]
 - Open a new terminal window.
   1. Path inside the server folder.
   2. Type: 'npm install' and [enter].
 - Open a new terminal window.
    1. Path inside the auth-server folder.
    2. Type: 'npm install' and [enter]. 
 - Use the sql files within the server's sql folder to create a database.
    * Use a DBMS to run the schema.sql first, then run seed.sql.
 - Use the .env.example files located in each sub-folder to create your own .env files.
    * courseScheduler/.env - 
      * BASE_URL refers to the server's URL. 
      * AUTH_SERVER refers to the auth-server's URL.
    * server/.env -
      * Use your database information for fields beginning with "DB_".
      * CLIENT_ORIGIN refers to the courseScheduler's URL
    * auth-server/.env - 
      * All information should match server/.env except PORT.
    * ACCESS_TOKEN_SECRET - 
      * Use the same token secret value for both server/.env and auth-server/.env
      * Type the line below in the terminal to generate a token secret - 
        * node -e "console.log(require('crypto').randomBytes(32).toString('hex'))" [enter]
 - Run seed.js in the auth-server to add users to your database.
   * Within the auth-server terminal, type: 'node util/seed.js' [enter]
 - Within the courseScheduler terminal, type: 'npm run dev' and [enter]
 - Within the server terminal, type: 'npm run start' and [enter]
 - Within the auth-server terminal, type: 'npm run start' and [enter]
 - Each terminal should then display a clickable link to open in your browser.
---
