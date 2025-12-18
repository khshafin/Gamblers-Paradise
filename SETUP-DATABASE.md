# Database Setup Guide for Local Development

## Prerequisites

Make sure you have MySQL installed on your Mac:
```bash
# Check if MySQL is installed
mysql --version

# If not installed, install via Homebrew
brew install mysql

# Start MySQL service
brew services start mysql
```

## Setup Steps

### 1. Create a MySQL User (if needed)

Connect to MySQL as root:
```bash
mysql -u root -p
```

Then create a user and grant permissions:
```sql
-- Create a local user (you can use any username/password)
CREATE USER 'localuser'@'localhost' IDENTIFIED BY 'localpass';

-- Grant all privileges on the database
GRANT ALL PRIVILEGES ON gamblers_paradise_local_db.* TO 'localuser'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

### 2. Run the Database Setup Script

From your terminal, run:
```bash
mysql -u localuser -p < database-setup.sql
```

Or connect to MySQL and run it:
```bash
mysql -u localuser -p
source /Users/khshafinfarhan/Desktop/f25-gamblers-paradise-main/database-setup.sql
```

### 3. Update Backend Configuration

The database credentials are in `backend/api/db-secure.php`. Update them to match your local setup:
- DB_HOST: 'localhost'
- DB_NAME: 'gamblers_paradise_local_db'
- DB_USER: 'localuser' (or your MySQL username)
- DB_PASS: 'localpass' (or your MySQL password)

### 4. Test the Connection

You can verify the database was created:
```bash
mysql -u localuser -p -e "USE gamblers_paradise_local_db; SHOW TABLES;"
```

## Test Users

Two test users are created automatically:
- **Username**: testuser1, **Email**: test1@buffalo.edu, **Password**: Test123!
- **Username**: testuser2, **Email**: test2@buffalo.edu, **Password**: Test123!

Both users start with:
- Balance: $1000 (testuser1) / $1500 (testuser2)
- All game stats at 0

## Quick Setup (All-in-One)

If you want to set up everything quickly with default credentials:
```bash
# Start MySQL
brew services start mysql

# Create database and user (run this in terminal)
mysql -u root << 'EOF'
CREATE USER IF NOT EXISTS 'localuser'@'localhost' IDENTIFIED BY 'localpass';
GRANT ALL PRIVILEGES ON *.* TO 'localuser'@'localhost';
FLUSH PRIVILEGES;
EOF

# Import the schema
mysql -u localuser -plocalpass < database-setup.sql

echo "Database setup complete! Use localuser/localpass to connect."
```

## Troubleshooting

### Can't connect to MySQL
- Make sure MySQL is running: `brew services list`
- Start it: `brew services start mysql`

### Access denied errors
- Check your username and password
- Make sure the user has proper permissions

### Database already exists
- Drop and recreate: `mysql -u localuser -p -e "DROP DATABASE IF EXISTS gamblers_paradise_local_db;"`
- Then run the setup script again
