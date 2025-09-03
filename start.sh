#!/bin/bash

# GitHub Project Showcase 启动脚本

echo "🚀 Starting GitHub Project Showcase..."
echo "=================================="

# 检查Node.js是否安装
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# 检查依赖是否安装
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ Failed to install dependencies."
        exit 1
    fi
fi

# 检查环境变量文件
if [ ! -f ".env" ] && [ -f ".env.example" ]; then
    echo "⚙️  Creating .env file from template..."
    cp .env.example .env
    echo "✅ Created .env file. Please edit it with your GitHub token if needed."
fi

echo "🎯 Starting server..."
echo "📍 Application will be available at: http://localhost:3001"
echo "⏹️  Press Ctrl+C to stop the server"
echo ""

# 启动应用
npm start