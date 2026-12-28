#!/bin/sh
# ghép lab/shop/src thành js/class3d-shop.js
cd "$(dirname "$0")/src" && { cat 0-dulieu.js 1-mat-bang.js 2-nha.js 3-skin.js 4-chieu.js 5-thu.js 6-mua.js; } > ../../../js/class3d-shop.js
