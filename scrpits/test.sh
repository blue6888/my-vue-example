#!/bin/bash
your_name='jose'
echo "Hello World !"
echo $HOME   
echo "Today is $(date)"

echo $your_name

# for file in $(ls /etc)
# do
#   echo "文件名：$file"
# done

# 单引号里面不能有变量，无效编译，双引号是可以的

for skill in Ada Coffe Action Java; do
    echo "I am good at ${skill} Script"
done 

myUrl="https://www.google.com"
# readonly myUrl
myUrl="https://www.runoob.com"
echo $myUrl

# 整数数字声明
# declare -i my_integer=42
# my_integer=hello

# echo ${my_integer}

# 数组
my_array=(1 2 3 4 5)
echo ${my_array[@]}
# for item in ${my_array[@]};do
#     echo $item
# done

your_name="runoob"
# 使用双引号拼接
greeting="hello, "$your_name" !"
greeting_1="hello, ${your_name} !"
echo $greeting  $greeting_1

string="abcd"
echo ${#string[0]}   # 输出 字符串长度 4
echo ${string:1:2}

string="runoob is a great site"
echo | awk -v str="$string" 'BEGIN { print match(str, /[io]/) }'

