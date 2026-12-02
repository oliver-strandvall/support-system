About:

A simple support system made for easy control of support tickets

Made with Nextjs 
Built using shadcn ui components with tailwindcss styling
Uses drizzle for database connection to postgresSQL with docker


Using the website:

Create support tickets by pressing create new on the /tickets page and filling in title, description, user and category into the form. Note that all fields are mandatory and that the user and category options are dropdown menus

Edit a support ticket by pressing any ticket. From there you can see all relevant information on the ticket and user, change status of the ticket by selecting a option from the dropdown and pressing the update button (Default ticket status is open) and write a comment related to that ticket that anyone can see


Getting started:

Before starting please note that a compatible version of Node.js and docker desktop is required

1. Clone the project from github with: git clone https://github.com/oliver-strandvall/support-system

2. Run npm install in the projects root folder

3. Create a .env file in the project root folder (see .env.example)

4. Create the tables from the drizzle schema with: npx drizzle-kit push and then npx drizzle-kit migrate
Note: To check that the tables actually got created you can try running: npx drizzle-kit studio

5. Start postgrSQL with: docker compose up -d

6. Then do: npm run build followed by: npm run start and the app should be upp and working