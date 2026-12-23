# dựng thư mục cho bản xem thử riêng
R=/home/claude/english-journey; D=/tmp/p3d/site; mkdir -p $D/{js,css,audio,img}
cp $R/lab/3d/index.html $D/; cp $R/css/{kho,play}.css $D/css/; cp $R/js/{class3d,class3d-food,class3d-shop,class3d-film,kho-index,kho-app,kho-quests,kho-data,play-data,play-phone,class3d-pk,pk-data,class3d-writing}.js $D/js/; rm -rf $D/js/w3d; cp -r $R/js/w3d $D/js/
for f in c3d play kho; do rm -rf $D/audio/$f; cp -r $R/audio/$f $D/audio/; done; for f in pets play; do rm -rf $D/img/$f; cp -r $R/img/$f $D/img/; done
find $D -type f | wc -l; du -sh $D
