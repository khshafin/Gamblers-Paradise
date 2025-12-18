#!/bin/bash

# Interactive Database Setup for Gamblers Paradise

echo "🎰 Gamblers Paradise - Database Setup"
echo "======================================"
echo ""
echo "This script will set up the MySQL database for local development."
echo ""

# Check if MySQL is running
if ! pgrep -x "mysqld" > /dev/null; then
    echo "⚠️  MySQL is not running."
    echo "Starting MySQL..."
    brew services start mysql
    sleep 3
    echo "✅ MySQL started"
    echo ""
fi

echo "Please enter your MySQL root password:"
echo "(If you just installed MySQL, try pressing Enter for no password)"
read -sp "Password: " MYSQL_ROOT_PASS
echo ""
echo ""

# Test connection
if [ -z "$MYSQL_ROOT_PASS" ]; then
    if ! mysql -u root -e "SELECT 1" &> /dev/null; then
        echo "❌ Could not connect to MySQL"
        echo ""
        echo "Try running: mysql_secure_installation"
        echo "Or check your MySQL installation: brew services list"
        exit 1
    fi
    MYSQL_CMD="mysql -u root"
else
    if ! mysql -u root -p"$MYSQL_ROOT_PASS" -e "SELECT 1" &> /dev/null; then
        echo "❌ Incorrect password or could not connect to MySQL"
        exit 1
    fi
    MYSQL_CMD="mysql -u root -p$MYSQL_ROOT_PASS"
fi

echo "✅ Connected to MySQL successfully"
echo ""

# Create user
echo "Creating database user 'localuser'..."
$MYSQL_CMD << 'EOF' 2>&1 | grep -v "ERROR 1396"
CREATE USER IF NOT EXISTS 'localuser'@'localhost' IDENTIFIED BY 'localpass';
GRANT ALL PRIVILEGES ON gamblers_paradise_local_db.* TO 'localuser'@'localhost';
GRANT ALL PRIVILEGES ON *.* TO 'localuser'@'localhost';
FLUSH PRIVILEGES;
EOF

echo "✅ User created"
echo ""

# Import database
echo "Creating database and tables..."
if [ -z "$MYSQL_ROOT_PASS" ]; then
    mysql -u root < database-setup.sql 2>&1
else
    mysql -u root -p"$MYSQL_ROOT_PASS" < database-setup.sql 2>&1
fi

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Database setup complete!"
    echo ""
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo "📊 Database Configuration:"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo "  Host:     localhost"
    echo "  Database: gamblers_paradise_local_db"
    echo "  Username: localuser"
    echo "  Password: localpass"
    echo ""
    echo "👥 Test Users:"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo "  testuser1"
    echo "    Email: test1@buffalo.edu"
    echo "    Password: Test123!"
    echo "    Balance: \$1000"
    echo ""
    echo "  testuser2"
    echo "    Email: test2@buffalo.edu"
    echo "    Password: Test123!"
    echo "    Balance: \$1500"
    echo ""
    echo "🚀 Next Steps:"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo "  1. Start the backend server:"
    echo "     cd backend && php -S localhost:8000"
    echo ""
    echo "  2. Start the frontend (in a new terminal):"
    echo "     cd frontend && npm run dev"
    echo ""
    echo "  3. Open your browser to the frontend URL"
    echo ""
else
    echo "❌ Failed to import database"
    exit 1
fi
