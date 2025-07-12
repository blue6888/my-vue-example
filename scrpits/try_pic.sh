#!/bin/bash

TARGETDIR='./public'

if command -v cwebp &> /dev/null ;then
  echo "安装webp了"
fi
find "${TARGETDIR}" -type f -name "*.png" | while read -r file;do
  echo "${file}"
done