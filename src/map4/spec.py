# Dữ liệu hoạt hình cho Practice 4 (toạ độ bản đồ 1200 x 900). Tên màu: BLUE GREEN RED ORG YEL PUR BROWN PINK
B = {'A': [470, 765, 70, 50], 'B': [660, 765, 70, 50], 'E': [470, 110, 260, 100], 'C': [150, 445, 140, 130], 'D': [880, 445, 120, 130],
     'H': [150, 640, 140, 95], 'F': [50, 95, 120, 90], 'G': [1020, 95, 130, 100], 'I': [1000, 715, 150, 95],
     'PARK': [22, 22, 1156, 822], 'CT': [900, 250, 120, 100], 'CAR': [1065, 450, 105, 200], 'LAKE': [205, 95, 190, 110], 'GATE': [560, 820, 80, 40]}
P = {'ave': [[600, 845], [600, 215]], 'east': [[1000, 520], [1040, 520], [1040, 705]], 'ne': [[960, 445], [975, 410], [1050, 370], [1075, 300], [1085, 200]]}
SM = {'ne': True, 'east': False}
FX = {
 0: {'o': [['pt', 'PARK', 'BLUE', 8]]},
 1: {'o': [['pb', 'PARK', 'BLUE', 5], ['bd', 600, 450, 'Questions 1–6', 'PUR', .3, .7, 34]]},
 2: {'o': [['bd', 840, 90, 'Ashford University', 'GREEN', .4, .8, 24]]},
 3: {'o': [['q', 600, 330]]},
 4: {'o': [['pin', 600, 843, 0, .5], ['bd', 770, 800, 'You are here', 'RED', .3, .6, 26], ['bd', 1000, 820, 'College Road', 'BROWN', .7, .95, 22]], 'kpin': [600, 843, 9]},
 5: {'o': [['wk', 'ave', 0, .5, .05, .85, 0], ['rg', 600, 535, 'BLUE', 55, .8], ['bd', 740, 590, 'clock tower', 'BLUE', .75, .95, 22], ['bd', 470, 420, 'the Quad', 'GREEN', .5, .8, 24]]},
 6: {'card': ['Health Centre ?', 'GREEN', 9]},
 7: {'o': [['ws', 'ave', .08], ['sq', 'A', 'ORG', .3, .6], ['sq', 'B', 'ORG', .5, .8], ['bd', 600, 700, 'one on each side', 'ORG', .55, .85, 22]]},
 8: {'o': [['ws', 'ave', .08], ['sq', 'B', 'RED', .2, .5], ['bd', 850, 745, 'on your right: bookshop', 'RED', .2, .5, 20], ['ex', 695, 790, .6, .85]]},
 9: {'o': [['ws', 'ave', .08], ['ex', 695, 790, 0, .01], ['sq', 'A', 'GREEN', .1, .45], ['bd', 330, 740, 'on your left', 'GREEN', .1, .4, 22], ['bd', 390, 850, 'Health Centre', 'GREEN', .4, .7, 22], ['tk', 505, 740, .5, .75]]},
 10: {'card': ['Library ?', 'BROWN', 12]},
 11: {'o': [['wk', 'ave', .05, .78, .05, .85, 0], ['bd', 790, 540, 'past the clock tower', 'BROWN', .25, .5, 20], ['bd', 770, 380, 'far end of the Quad', 'GREEN', .55, .85, 20]]},
 12: {'o': [['dr', 'ave', .6, .99, 'BLUE', .05, .6], ['sq', 'E', 'BROWN', .5, .8], ['bd', 880, 160, 'top of the map', 'BROWN', .2, .5, 22], ['tk', 600, 235, .75, .95]]},
 13: {'card': ["Students' Union ?", 'BLUE', 15]},
 14: {'o': [['sq', 'C', 'RED', .05, .3], ['bd', 220, 420, 'it used to be here', 'RED', .1, .35, 20], ['ex', 220, 510, .4, .6]]},
 15: {'o': [['ex', 220, 510, 0, .01], ['bd', 220, 420, 'Arts Building', 'RED', .1, .3, 20], ['sq', 'D', 'GREEN', .5, .8], ['bd', 940, 420, 'east of the Quad', 'GREEN', .55, .85, 20], ['tk', 940, 600, .8, 1]]},
 16: {'card': ['Science Building ?', 'ORG', 18]},
 17: {'o': [['sq', 'D', 'BLUE', .02, .25], ['wk', 'ne', 0, .6, .1, .9, 0], ['bd', 760, 330, 'north-east', 'ORG', .1, .35, 26], ['sq', 'CT', 'PINK', .5, .8], ['bd', 960, 220, 'tennis courts', 'PINK', .55, .85, 20]]},
 18: {'o': [['wk', 'ne', .6, 1, .05, .55, .6], ['sq', 'G', 'GREEN', .3, .6], ['bd', 880, 70, 'north-east corner', 'GREEN', .3, .6, 20], ['tk', 1085, 215, .8, 1]]},
 19: {'card': ['Sports Hall ?', 'PUR', 21]},
 20: {'o': [['wk', 'east', 0, .18, .05, .5, 0], ['bd', 980, 590, 'east', 'PUR', .1, .4, 26], ['sq', 'CAR', 'ORG', .45, .75], ['bd', 1117, 700, 'car park', 'ORG', .5, .8, 20], ['bd', 930, 670, 'turn right', 'ORG', .6, .9, 24]]},
 21: {'o': [['wk', 'east', .18, 1, .05, .55, .18], ['ex', 1117, 550, .15, .35], ['bd', 930, 640, 'not next to the car park', 'RED', .15, .45, 18], ['sq', 'I', 'GREEN', .5, .75], ['bd', 870, 790, 'south-east corner', 'GREEN', .6, .85, 20], ['tk', 1075, 700, .8, 1]]},
 22: {'card': ['Halls of residence ?', 'GREEN', 25]},
 23: {'o': [['sq', 'F', 'GREEN', .1, .4], ['bd', 240, 60, 'north-west corner', 'GREEN', .1, .4, 20], ['sq', 'LAKE', 'BLUE', .45, .75], ['bd', 300, 235, 'beside the lake', 'BLUE', .5, .8, 20], ['tk', 110, 205, .8, 1]]},
 24: {'o': [['bd', 230, 300, 'shh… quiet after 10 pm', 'GREEN', .2, .5, 20]]},
}
FOC = {4: [['c', 600, 815, 150]], 5: [['l', 'ave', 0, 1, 130], ['c', 600, 535, 90]],
 7: [['c', 600, 780, 170]], 8: [['p', 'B', 50], ['c', 600, 800, 60]], 9: [['p', 'A', 50], ['p', 'B', 30], ['c', 600, 800, 60]],
 11: [['l', 'ave', 0, 1, 120]], 12: [['l', 'ave', .6, 1, 120], ['p', 'E', 40]],
 14: [['p', 'C', 40]], 15: [['p', 'C', 30], ['p', 'D', 40]],
 17: [['l', 'ne', 0, 1, 120], ['p', 'CT', 20]], 18: [['l', 'ne', .5, 1, 120], ['p', 'G', 40]],
 20: [['l', 'east', 0, 1, 120], ['p', 'CAR', 20]], 21: [['l', 'east', 0, 1, 120], ['p', 'I', 50], ['p', 'CAR', 10]],
 23: [['p', 'F', 50], ['p', 'LAKE', 20]]}
D0 = [600, 450, 1]
ZOOM = [D0, D0, D0, D0, [600, 790, 1.8], [600, 640, 1.4], D0, [600, 760, 1.7], [620, 760, 1.7], [560, 760, 1.7],
        D0, [600, 520, 1.4], [700, 230, 1.5], D0, [220, 480, 1.7], [620, 500, 1.4], D0, [900, 330, 1.5], [1050, 200, 1.9],
        D0, [1000, 560, 1.6], [1060, 640, 1.7], D0, [200, 200, 1.7], D0, D0]
HOT = [['A', 'A', 9], ['B', 'B', 8], ['C', 'C', 15], ['D', 'D', 15], ['E', 'E', 12], ['F', 'F', 23], ['G', 'G', 18], ['H', 'H', 11], ['I', 'I', 21], ['GATE', 'GATE', 4]]
REL = [
 [9, .4, 'Health Centre: the building on your left, next to the gate', 'Trạm y tế là toà nhà bên tay trái, ngay cạnh cổng', 'GREEN'],
 [12, .5, 'Library: the large building at the top, facing the avenue', 'Thư viện là toà nhà lớn ở trên cùng, nhìn thẳng ra đại lộ', 'BROWN'],
 [15, .6, "Students' Union: east side of the Quad (not the west)", 'Hội sinh viên ở phía đông Quad (không phải phía tây)', 'BLUE'],
 [18, .5, 'Science Building: last building on the path, north-east corner', 'Toà nhà Khoa học là toà cuối trên lối đi, góc đông bắc', 'ORG'],
 [21, .5, 'Sports Hall: just behind the car park, south-east corner', 'Nhà thi đấu ngay phía sau bãi đỗ xe, góc đông nam', 'PUR'],
 [23, .4, 'Halls of residence: north-west corner, beside the lake', 'Ký túc xá ở góc tây bắc, cạnh hồ', 'GREEN'],
]
META = dict(N=4, SUB='Ashford University', IMG='lmap/campus-map.png', AUD='lmap/campus.mp3', cardX=330, cardY=745, cardS=.8, dimC='#f1efe6', W=1200, H=900)
