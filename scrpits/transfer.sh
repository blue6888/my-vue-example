#!/bin/bash

# 设置目标文件夹路径，默认为当前目录
TARGET_DIR="public/ph-h5"

# 检查是否安装了 cwebp 工具
if ! command -v cwebp &> /dev/null; then
  echo "请先安装 'cwebp' 工具，例如在 macOS 上使用：brew install webp"
  exit 1
fi

# 遍历文件夹中的 .png 文件
find "$TARGET_DIR" -type f -name "*.png" | while read -r file; do
  # 构建输出文件名（替换扩展名为 .webp）
  output="${file%.png}.webp"
  echo "${output}"

  # 执行转换命令
  echo "转换：$file -> $output"
  cwebp "$file" -o "$output"
done

echo "转换完成！"

find "$TARGET_DIR" -type f -name "*.png" -delete
echo "删除成功"
