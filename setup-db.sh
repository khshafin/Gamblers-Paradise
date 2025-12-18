#!/bin/bash

# Database Setup Script for Gamblers Paradise
# This script will help you set up the local MySQL database

set -e

DB_NAME="gamblers_paradise_local_db"
DB_USER="localuser"
DB_PASS="localpass"

echo "=================================="
echo "Gamblers Paradise Database Setup"
echo "=================================="
echo ""

# Check if MySQL is running
if ! pgrep -x "mysqld" > /dev/null; then
    echo "MySQL is not running. Starting MySQL..."
    brew services start mysql
    sleep 3
fi

echo "Please enter your MySQL root password (press Enter if no password):"
read -s MYSQL_ROOT_PASS

if [ -z "$MYSQL_ROOT_PASS" ]; then
    MYSQL_CMD="mysql -u root"
else
    MYSQL_CMD="mysql -u root -p${MYSQL_ROOT_PASS}"
fi

echo ""
echo "Step 1: Creating database user '${DB_USER}'..."

# Create user and database
$MYSQL_CMD << EOF 2>/dev/null || echo "User might already exist, continuing..."
CREATE USER IF NOT EXISTS '${DB_USER}'@'localhost' IDENTIFIED BY '${DB_PASS}';
GRANT ALL PRIVILEGES ON ${DB_NAME}.* TO '${DB_USER}'@'localhost';
FLUSH PRIVILEGES;
EOF

echo "Step 2: Creating database and tables..."

# Run the database setup script
if [ -z "$MYSQL_ROOT_PASS" ]; then
    mysql -u root < database-setup.sql
else
    mysql -u root -p${MYSQL_ROOT_PASS} < database-setup.sql
fi

echo ""
echo "✅ Database setup complete!"
echo ""
echo "Database Configuration:"
echo "  - Database Name: ${DB_NAME}"
echo "  - Username: ${DB_USER}"
echo "  - Password: ${DB_PASS}"
echo "  - Host: localhost"
echo ""
echo "Test Users Created:"
echo "  - Username: testuser1, Email: test1@buffalo.edu, Password: Test123!"
echo "  - Username: testuser2, Email: test2@buffalo.edu, Password: Test123!"
echo ""
echo "Next steps:"
echo "  1. Update backend/api/db-secure.php with the above credentials"
echo "  2. Start the backend: cd backend && php -S localhost:8000"
echo "  3. Start the frontend: cd frontend && npm run dev"
echo ""
