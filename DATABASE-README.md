# 🎰 Gamblers Paradise - Local Database Setup

This guide will help you set up a local MySQL database for development.

## Quick Start (Recommended)

Run the interactive setup script:

```bash
./setup-interactive.sh
```

This script will:
- ✅ Check if MySQL is running
- ✅ Prompt for your MySQL root password
- ✅ Create a local database user
- ✅ Create all necessary tables
- ✅ Add test data

---

## What Gets Created

### Database Structure

The setup creates the following tables:

1. **users** - User authentication and profile data
2. **auth** - Authentication tokens
3. **balance** - User account balances
4. **stats_table** - Game statistics and records
5. **blackjack_data** - Blackjack game state
6. **shop_data** - Shop items and purchases
7. **test_password_resets** - Password reset tokens

### Test Users

Two test accounts are created automatically:

| Username | Email | Password | Balance |
|----------|-------|----------|---------|
| testuser1 | test1@buffalo.edu | Test123! | $1,000 |
| testuser2 | test2@buffalo.edu | Test123! | $1,500 |

### Database Credentials

```
Host:     localhost
Database: gamblers_paradise_local_db
Username: localuser
Password: localpass
```

---

## Alternative Setup Methods

### Method 1: Manual MySQL Commands

If the script doesn't work, you can set up manually:

```bash
# 1. Connect to MySQL
mysql -u root -p

# 2. Create user and grant permissions
CREATE USER IF NOT EXISTS 'localuser'@'localhost' IDENTIFIED BY 'localpass';
GRANT ALL PRIVILEGES ON gamblers_paradise_local_db.* TO 'localuser'@'localhost';
FLUSH PRIVILEGES;
EXIT;

# 3. Import the database schema
mysql -u root -p < database-setup.sql
```

### Method 2: Using the setup-db.sh script

```bash
./setup-db.sh
```

This version prompts for the MySQL root password and handles the setup.

---

## Troubleshooting

### MySQL Not Running

```bash
# Check if MySQL is running
brew services list

# Start MySQL
brew services start mysql

# Restart MySQL
brew services restart mysql
```

### Can't Connect to MySQL

If you get "Access denied" errors:

1. **Check if you have a root password:**
   ```bash
   mysql -u root
   ```

2. **If that doesn't work, try with password:**
   ```bash
   mysql -u root -p
   ```

3. **Reset MySQL root password (if needed):**
   ```bash
   mysql_secure_installation
   ```

### Database Already Exists

To start fresh:

```bash
mysql -u root -p -e "DROP DATABASE IF EXISTS gamblers_paradise_local_db;"
./setup-interactive.sh
```

### Permission Errors

If you get permission errors when creating the user:

```bash
mysql -u root -p << 'EOF'
DROP USER IF EXISTS 'localuser'@'localhost';
CREATE USER 'localuser'@'localhost' IDENTIFIED BY 'localpass';
GRANT ALL PRIVILEGES ON *.* TO 'localuser'@'localhost';
FLUSH PRIVILEGES;
EOF
```

### Test the Connection

Verify the database was created successfully:

```bash
mysql -u localuser -plocalpass -e "USE gamblers_paradise_local_db; SHOW TABLES;"
```

You should see output like:
```
+--------------------------------------------+
| Tables_in_gamblers_paradise_local_db       |
+--------------------------------------------+
| auth                                        |
| balance                                     |
| blackjack_data                              |
| shop_data                                   |
| stats_table                                 |
| test_password_resets                        |
| users                                       |
+--------------------------------------------+
```

---

## Backend Configuration

The database credentials are already configured in [backend/api/db-secure.php](backend/api/db-secure.php):

```php
private const DB_HOST = 'localhost';
private const DB_NAME = 'gamblers_paradise_local_db';
private const DB_USER = 'localuser';
private const DB_PASS = 'localpass';
```

If you use different credentials, update this file accordingly.

---

## Running the Application

After setting up the database:

### 1. Start the Backend

```bash
cd backend
php -S localhost:8000
```

The backend will be available at `http://localhost:8000`

### 2. Start the Frontend

In a new terminal:

```bash
cd frontend
npm install  # if you haven't already
npm run dev
```

The frontend will be available at `http://localhost:5173` (or another port if 5173 is busy)

### 3. Test the Application

Open your browser to the frontend URL and try logging in with one of the test users:
- Username: `testuser1`
- Password: `Test123!`

---

## Files Created

- `database-setup.sql` - Complete database schema with test data
- `setup-interactive.sh` - Interactive setup script (recommended)
- `setup-db.sh` - Alternative setup script
- `quick-setup.sh` - Attempts automatic setup
- `SETUP-DATABASE.md` - Detailed setup documentation
- `DATABASE-README.md` - This file

---

## Need Help?

If you encounter issues:

1. Check that MySQL is installed: `mysql --version`
2. Check that MySQL is running: `brew services list | grep mysql`
3. Try the manual setup method above
4. Check the error logs in your terminal

For MySQL installation:
```bash
brew install mysql
brew services start mysql
mysql_secure_installation
```
