#!/bin/bash

set -e  # 脚本出错时立即退出

# 配置路径
BASE_DIR="lang"
SOURCE_LANG="lang.yml"
ZH_LANG="$BASE_DIR/zh.yml"
TARGET_LANGS=("$BASE_DIR/en.yml" "$BASE_DIR/th.yml")

# 检查源文件是否存在
if [ ! -f "$SOURCE_LANG" ]; then
  echo "❌ 文件 $SOURCE_LANG 不存在。"
  exit 1
fi

# 读取 lang.yml 每一行（格式：key: value）
lines=()
while IFS= read -r line || [ -n "$line" ]; do
  trimmed=$(echo "$line" | sed 's/^[[:space:]]*#.*//;s/^[[:space:]]*//;s/[[:space:]]*$//')
  [ -z "$trimmed" ] && continue
  lines+=("$trimmed")
done < "$SOURCE_LANG"

# 如果 lang.yml 是空的
if [ ${#lines[@]} -eq 0 ]; then
  echo "✅ $SOURCE_LANG 是空的，无需同步。"
  exit 0
fi

echo "🚀 开始同步语言文件..."

# 处理 zh.yml
[ -f "$ZH_LANG" ] || touch "$ZH_LANG"

for line in "${lines[@]}"; do
# cut相当于js的spilt，在这里的意思是从：分割，-f1是：前面的值，-f2-是：后面的全部值
# xargs 在这里的作用是清除字符串空格
  key=$(echo "$line" | cut -d ':' -f1 | xargs)
  value=$(echo "$line" | cut -d ':' -f2- | xargs)

  if ! grep -q "^$key:" "$ZH_LANG"; then
    echo "$key: $value" >> "$ZH_LANG"
    echo "✔️ 添加到 zh.yml：$key: $value"
  else
    echo "⚠️ 已存在 zh.yml，跳过：$key"
  fi
done

# 处理 en.yml、th.yml（只加 key，值为空）
for lang_file in "${TARGET_LANGS[@]}"; do
  [ -f "$lang_file" ] || touch "$lang_file"

  for line in "${lines[@]}"; do
    key=$(echo "$line" | cut -d ':' -f1 | xargs)

    if ! grep -q "^$key:" "$lang_file"; then
      echo "$key: \"\"" >> "$lang_file"
      echo "🔤 添加到 $lang_file：$key: \"\""
    fi
  done
done

# 清空 lang.yml
> "$SOURCE_LANG"
echo "🧹 已清空 $SOURCE_LANG"

echo "✅ 所有语言同步完成。"
