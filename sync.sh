#!/bin/bash
cd "$(dirname "$0")"

echo "📦 检查更改..."
git status --short

echo ""
echo "请输入提交信息（描述本次更改）："
read -r commit_msg

if [ -z "$commit_msg" ]; then
    echo "❌ 提交信息不能为空"
    exit 1
fi

echo ""
echo "🚀 正在提交并推送..."
git add -A
git commit -m "$commit_msg"
git push -u origin main

echo ""
echo "✅ 同步完成！"
