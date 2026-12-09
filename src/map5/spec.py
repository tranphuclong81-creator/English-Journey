# Dữ liệu hoạt hình cho Practice 5 (toạ độ bản đồ 1200 x 900).
B = {'A': [150, 300, 90, 90], 'B': [255, 300, 90, 90], 'C': [360, 300, 90, 90], 'D': [465, 300, 90, 90],
     'E': [150, 480, 90, 90], 'F': [360, 480, 90, 90], 'G': [465, 480, 90, 90], 'H': [685, 580, 80, 80], 'I': [880, 300, 90, 90],
     'GIFT': [545, 580, 70, 80], 'SQ': [560, 360, 180, 150], 'STN': [22, 360, 108, 150], 'BRG': [982, 130, 56, 95], 'PARK': [22, 22, 1156, 822]}
P = {'st': [[130, 435], [1030, 435]], 'sq': [[130, 435], [650, 435]], 'br': [[650, 435], [1010, 435]], 'lane': [[650, 520], [650, 640]], 'lanef': [[650, 435], [650, 800]]}
SM = {}
FX = {
 0: {'o': [['pt', 'PARK', 'BLUE', 8]]},
 1: {'o': [['pb', 'PARK', 'BLUE', 5], ['bd', 600, 450, 'Questions 1–6', 'PUR', .3, .7, 34]]},
 2: {'o': [['bd', 640, 90, 'Riverside Walk', 'GREEN', .4, .8, 24]]},
 3: {'o': [['q', 650, 300]]},
 4: {'o': [['pin', 130, 435, 0, .5], ['bd', 190, 560, 'You are here', 'RED', .3, .6, 26], ['bd', 76, 345, 'Train Station', 'BROWN', .6, .9, 20], ['bd', 300, 400, 'west end of Market Street', 'BROWN', .7, .95, 18]], 'kpin': [130, 435, 9]},
 5: {'o': [['wk', 'st', 0, .72, .05, .85, 0], ['rg', 650, 435, 'BLUE', 60, .55], ['bd', 650, 560, 'fountain square', 'BLUE', .5, .75, 22], ['bd', 1010, 275, 'footbridge', 'BROWN', .75, .95, 22]]},
 6: {'card': ['Pharmacy ?', 'GREEN', 9]},
 7: {'o': [['ws', 'st', .02], ['sq', 'A', 'ORG', .3, .6], ['sq', 'E', 'ORG', .5, .8], ['bd', 190, 435, 'one on each side', 'ORG', .55, .85, 22]]},
 8: {'o': [['ws', 'st', .02], ['sq', 'A', 'RED', .2, .5], ['bd', 195, 265, 'phone shop (north side)', 'RED', .2, .5, 20], ['ex', 195, 345, .6, .85]]},
 9: {'o': [['ws', 'st', .02], ['ex', 195, 345, 0, .01], ['sq', 'E', 'GREEN', .1, .45], ['bd', 195, 610, 'opposite, south side', 'GREEN', .15, .45, 20], ['tk', 195, 525, .55, .8]]},
 10: {'card': ['Bakery ?', 'BROWN', 12]},
 11: {'o': [['wk', 'st', .05, .48, .05, .85, 0], ['bd', 520, 400, 'just before the square', 'ORG', .6, .95, 20]]},
 12: {'o': [['dr', 'st', .3, .47, 'BLUE', .02, .35], ['sq', 'D', 'BROWN', .4, .7], ['bd', 510, 265, 'north side, last before the square', 'BROWN', .2, .6, 18], ['tk', 510, 345, .75, .95]]},
 13: {'card': ['Bookshop ?', 'BLUE', 15]},
 14: {'o': [['sq', 'C', 'RED', .05, .3], ['bd', 405, 265, 'until last year', 'RED', .1, .35, 20], ['ex', 405, 345, .4, .6], ['bd', 450, 440, 'moved across the street', 'ORG', .65, .95, 18]]},
 15: {'o': [['ex', 405, 345, 0, .01], ['sq', 'G', 'GREEN', .1, .45], ['sq', 'D', 'BROWN', .05, .3], ['bd', 510, 610, 'south side, opposite the bakery', 'GREEN', .2, .55, 18], ['tk', 510, 525, .6, .85]]},
 16: {'card': ['Shoe shop ?', 'ORG', 19]},
 17: {'o': [['rg', 650, 435, 'BLUE', 60, .0], ['dr', 'lanef', .0, 1, 'BLUE', .15, .85], ['bd', 740, 700, 'Mill Lane', 'BROWN', .2, .5, 24]]},
 18: {'o': [['sq', 'GIFT', 'ORG', .25, .55], ['sq', 'H', 'ORG', .45, .75], ['bd', 650, 560, 'one on each side', 'ORG', .5, .8, 20]]},
 19: {'o': [['sq', 'GIFT', 'RED', .05, .3], ['bd', 480, 690, 'west: gift shop', 'RED', .1, .35, 20], ['ex', 580, 620, .4, .6], ['sq', 'H', 'GREEN', .55, .8], ['bd', 800, 580, 'east side', 'GREEN', .55, .85, 22], ['tk', 725, 620, .8, 1]]},
 20: {'card': ['Toy shop ?', 'PUR', 22]},
 21: {'o': [['wk', 'br', 0, 1, .05, .85, 0], ['bd', 800, 400, 'east', 'PUR', .1, .35, 26], ['bd', 1010, 275, 'footbridge', 'BROWN', .6, .9, 22]]},
 22: {'o': [['ex', 1010, 175, .1, .3], ['bd', 1090, 240, 'not on the bridge', 'RED', .1, .4, 18], ['sq', 'I', 'GREEN', .5, .75], ['bd', 925, 265, 'north side, just before the bridge', 'GREEN', .5, .8, 18], ['tk', 925, 345, .8, 1]]},
 23: {'card': ['Information desk ?', 'GREEN', 25]},
 24: {'o': [['sq', 'A', 'RED', .05, .3], ['bd', 195, 265, 'phone shop', 'RED', .1, .35, 20], ['ex', 195, 345, .35, .55], ['dr', 'st', .02, .16, 'ORG', .5, .8], ['sq', 'B', 'GREEN', .6, .85], ['bd', 300, 265, 'further from the station', 'GREEN', .6, .9, 18], ['tk', 300, 345, .85, 1]]},
}
FOC = {4: [['p', 'STN', 40]], 5: [['l', 'st', 0, 1, 120], ['p', 'SQ', 10]],
 7: [['p', 'A', 40], ['p', 'E', 40]], 8: [['p', 'A', 50]], 9: [['p', 'E', 50], ['p', 'A', 20]],
 11: [['l', 'st', 0, .5, 120]], 12: [['p', 'D', 50]],
 14: [['p', 'C', 50]], 15: [['p', 'G', 50], ['p', 'D', 20]],
 17: [['l', 'lanef', 0, 1, 110]], 18: [['p', 'GIFT', 30], ['p', 'H', 30]], 19: [['p', 'H', 50], ['p', 'GIFT', 20]],
 21: [['l', 'br', 0, 1, 120]], 22: [['p', 'I', 50], ['p', 'BRG', 30]], 24: [['p', 'A', 30], ['p', 'B', 50]]}
D0 = [600, 450, 1]
ZOOM = [D0, D0, D0, D0, [200, 440, 1.6], [500, 440, 1.3], D0, [190, 430, 1.8], [195, 390, 1.9], [195, 480, 1.9],
        D0, [350, 430, 1.5], [510, 340, 1.9], D0, [405, 390, 1.8], [510, 480, 1.9], D0, [650, 650, 1.5], [650, 620, 2], [650, 620, 2],
        D0, [840, 420, 1.5], [960, 290, 1.8], D0, [250, 390, 1.8], D0]
HOT = [['A', 'A', 24], ['B', 'B', 24], ['C', 'C', 14], ['D', 'D', 12], ['E', 'E', 9], ['F', 'F', 15], ['G', 'G', 15], ['H', 'H', 19], ['I', 'I', 22],
       ['STN', 'STN', 4], ['SQ', 'SQ', 5]]
REL = [
 [9, .4, 'Pharmacy: south side, right at the corner, opposite the phone shop', 'Hiệu thuốc ở phía nam, ngay góc phố, đối diện cửa hàng điện thoại', 'GREEN'],
 [12, .5, 'Bakery: north side, the last building before the fountain square', 'Tiệm bánh ở phía bắc, toà cuối cùng trước quảng trường đài phun nước', 'BROWN'],
 [15, .5, 'Bookshop: south side, directly opposite the bakery (it moved)', 'Hiệu sách ở phía nam, đối diện tiệm bánh (đã chuyển đi)', 'BLUE'],
 [19, .5, 'Shoe shop: east side of Mill Lane (west side is the gift shop)', 'Tiệm giày ở phía đông ngõ Mill (phía tây là cửa hàng quà tặng)', 'ORG'],
 [22, .5, 'Toy shop: north side of Market Street, just before the footbridge', 'Cửa hàng đồ chơi ở phía bắc phố Market, ngay trước cầu đi bộ', 'PUR'],
 [24, .5, 'Information desk: next to the phone shop, further from the station', 'Quầy thông tin ngay cạnh cửa hàng điện thoại, xa ga hơn', 'GREEN'],
]
META = dict(N=5, SUB='Riverside Walk', IMG='lmap/riverside-map.png', AUD='lmap/riverside.mp3', cardX=330, cardY=745, cardS=.8, dimC='#f4eee3', W=1200, H=900)
