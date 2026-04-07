#!/bin/bash

# Quick Setup Script for Pantai Indonesia Payment Gateway
# Run: bash setup.sh

echo "🏖️  Pantai Indonesia - Payment Gateway Setup"
echo "=============================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed!"
    echo "📥 Please install Node.js from: https://nodejs.org"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"
echo "✅ npm version: $(npm -v)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully!"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo ""

# Create .env file if not exists
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cp .env.example .env
    echo "✅ .env file created!"
    echo ""
    echo "⚠️  IMPORTANT: Edit .env file and add your Midtrans API keys!"
    echo "   1. Get keys from: https://dashboard.sandbox.midtrans.com"
    echo "   2. Edit .env file: nano .env"
    echo "   3. Paste your Server Key and Client Key"
else
    echo "✅ .env file already exists"
fi

echo ""
echo "🎯 Next Steps:"
echo "=============================================="
echo "1. Get Midtrans API keys:"
echo "   → Visit: https://dashboard.sandbox.midtrans.com/register"
echo "   → Copy Server Key and Client Key"
echo ""
echo "2. Update configuration:"
echo "   → Edit .env file: nano .env"
echo "   → Edit config.js: nano config.js"
echo "   → Paste your API keys"
echo ""
echo "3. Start backend server:"
echo "   → Run: npm start"
echo "   → Or dev mode: npm run dev"
echo ""
echo "4. Open website:"
echo "   → Open index.html with Live Server"
echo "   → Or use: python -m http.server 8000"
echo ""
echo "5. Test payment:"
echo "   → Create booking"
echo "   → Select payment method"
echo "   → Complete test payment"
echo ""
echo "📚 Full guide: Read SETUP-PAYMENT-GATEWAY.md"
echo ""
echo "✅ Setup complete! Happy coding! 🚀"
