#!/bin/bash

# JasonRobert React Portfolio Setup Script

echo "🚀 Setting up JasonRobert React Portfolio..."
echo "========================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    echo "Visit: https://nodejs.org/"
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node --version | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18+ is required. Current version: $(node --version)"
    exit 1
fi

echo "✅ Node.js $(node --version) detected"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ npm $(npm --version) detected"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies."
    exit 1
fi

echo "✅ Dependencies installed successfully"

# Create environment file if it doesn't exist
if [ ! -f ".env" ]; then
    echo "⚙️  Creating environment file..."
    cp .env.example .env
    echo "✅ Environment file created at .env"
    echo "💡 You can add your GitHub token to .env for better API rate limits"
else
    echo "ℹ️  Environment file already exists"
fi

# Build the project to verify everything works
echo "🔨 Building project..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed. Please check the error messages above."
    exit 1
fi

echo "✅ Build successful!"

# Instructions
echo ""
echo "🎉 Setup complete! Here's how to get started:"
echo ""
echo "🚀 Development server:"
echo "   npm run dev"
echo ""
echo "🏗️  Build for production:"
echo "   npm run build"
echo ""
echo "👀 Preview production build:"
echo "   npm run preview"
echo ""
echo "📝 Edit .env to add your GitHub token for better rate limits"
echo ""
echo "🌐 Development server will be available at: http://localhost:3000"
echo ""
echo "Happy coding! 🎨"