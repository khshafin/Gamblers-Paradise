#!/bin/bash

# Quick Database Setup for Gamblers Paradise
# This tries common MySQL configurations

echo "🎰 Gamblers Paradise - Quick Database Setup"
echo "============================================="
echo ""

DB_NAME="gamblers_paradise_local_db"
SQL_FILE="database-setup.sql"

# Try connecting without password (common on Mac)
echo "Attempting to connect to MySQL..."

if mysql -u root -e "SELECT 1" &> /dev/null; then
    echo "✅ Connected to MySQL as root (no password)"
    
    echo "Creating user and importing database..."
    mysql -u root << 'EOF'
CREATE USER IF NOT EXISTS 'localuser'@'localhost' IDENTIFIED BY 'localpass';
GRANT ALL PRIVILEGES ON gamblers_paradise_local_db.* TO 'localuser'@'localhost';
FLUSH PRIVILEGES;
EOF
    
    mysql -u root < database-setup.sql
    
    echo ""
    echo "✅ Database setup complete!"
    echo ""
    echo "Credentials:"
    echo "  Username: localuser"
    echo "  Password: localpass"
    echo "  Database: ${DB_NAME}"
    echo ""
    
elif mysql -u root --password=root -e "SELECT 1" &> /dev/null; then
    echo "✅ Connected to MySQL as root (password: root)"
    
    echo "Creating user and importing database..."
    mysql -u root --password=root << 'EOF'
CREATE USER IF NOT EXISTS 'localuser'@'localhost' IDENTIFIED BY 'localpass';
GRANT ALL PRIVILEGES ON gamblers_paradise_local_db.* TO 'localuser'@'localhost';
FLUSH PRIVILEGES;
EOF
    
    mysql -u root --password=root < database-setup.sql
    
    echo ""
    echo "✅ Database setup complete!"
    echo ""
    
else
    echo "⚠️  Could not connect to MySQL automatically."
    echo ""
    echo "Please run the setup manually:"
    echo "  1. Connect to MySQL: mysql -u root -p"
    echo "  2. Run these commands:"
    echo ""
    cat << 'EOF'
CREATE USER IF NOT EXISTS 'localuser'@'localhost' IDENTIFIED BY 'localpass';
GRANT ALL PRIVILEGES ON gamblers_paradise_local_db.* TO 'localuser'@'localhost';
FLUSH PRIVILEGES;
EXIT;
EOF
    echo ""
    echo "  3. Then import the database:"
    echo "     mysql -u root -p < database-setup.sql"
    echo ""
    exit 1
fi

echo "Test users created:"
echo "  • testuser1 / Test123! (test1@buffalo.edu)"
echo "  • testuser2 / Test123! (test2@buffalo.edu)"
echo ""
echo "Next steps:"
echo "  1. Start backend: cd backend && php -S localhost:8000"
echo "  2. Start frontend: cd frontend && npm run dev"
echo ""
