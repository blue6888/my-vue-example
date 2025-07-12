#!/bin/bash


a=100
b=20

if [ $a == $b ]; then
    echo "a等于b"
elif [ $a -gt $b ]; then
    echo "a大于b"
elif [ $a -lt $b ]; then
    echo "a小于b"
else
    echo "没有符合的条件"
fi

int=1
while(( $int<=5 ))
do
    echo $int
    let "int++"
done

read -p "输入用户名: " username

if [ -z "$username" ]; then
    echo "不能为空"
    exit 1
else
    echo "$username"
fi

# echo '按下 <CTRL-D> 退出'
# echo -n '输入你最喜欢的网站名: '
# while read FILM
# do
#     echo "是的！$FILM 是一个好网站"
# done

read -p "选择site: " site

case "$site" in
   "runoob") echo "菜鸟教程"
   ;;
   "google") echo "Google 搜索"
   ;;
   "taobao") echo "淘宝网"
   ;;
esac

#!/bin/bash
while :
do
    echo -n "输入 1 到 5 之间的数字:"
    read aNum
    case $aNum in
        1|2|3|4|5) echo "你输入的数字为 $aNum!"
        ;;
        *) echo "你输入的数字不是 1 到 5 之间的! 游戏结束"
            break
        ;;
    esac
done