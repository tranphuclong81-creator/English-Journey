# Bản đồ Ashford University (SVG 1200 x 900), tự vẽ hoàn toàn.
import random, sys
random.seed(11)
o = []; add = o.append
add('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" width="1200" height="900" font-family="Georgia, \'Times New Roman\', serif">')
add('<rect width="1200" height="900" fill="#f1efe6"/>')
add('<rect x="0" y="852" width="1200" height="48" fill="#bdbdc4"/><line x1="0" y1="876" x2="1200" y2="876" stroke="#fff" stroke-width="3" stroke-dasharray="26 18"/>')
add('<text x="1000" y="884" font-size="24" font-style="italic" fill="#3d3d45">College Road</text>')
add('<rect x="22" y="22" width="1156" height="822" fill="none" stroke="#8a7f6a" stroke-width="4" stroke-dasharray="14 8" rx="10"/>')
# bãi cỏ Quad
add('<rect x="340" y="380" width="520" height="310" rx="16" fill="#cfe6b8" stroke="#9cc07a" stroke-width="3"/>')
add('<text x="400" y="420" font-size="28" font-style="italic" fill="#3d6b28">The Quad</text>')
# hồ
add('<ellipse cx="300" cy="150" rx="95" ry="55" fill="#a9d3ee" stroke="#6aa6cf" stroke-width="4"/><path d="M240 140 q16 -7 32 0 M300 165 q16 -7 32 0" stroke="#7fb6dd" stroke-width="3" fill="none"/>')
add('<text x="270" y="152" font-size="26" font-style="italic" fill="#2f5f86">Lake</text>')
# sân tennis
add('<rect x="900" y="250" width="120" height="100" fill="#8fc4a6" stroke="#fff" stroke-width="4"/><line x1="960" y1="250" x2="960" y2="350" stroke="#fff" stroke-width="3"/><line x1="900" y1="300" x2="1020" y2="300" stroke="#fff" stroke-width="3"/>')
add('<text x="905" y="242" font-size="20" font-style="italic" fill="#2f5f48">Tennis Courts</text>')
# bãi đỗ xe
add('<rect x="1065" y="450" width="105" height="200" fill="#c9c9cf" stroke="#8b8b93" stroke-width="3"/>')
for k in range(6): add('<line x1="1075" y1="%d" x2="1160" y2="%d" stroke="#fff" stroke-width="3"/>' % (470 + k * 28, 470 + k * 28))
add('<text x="1117" y="436" font-size="21" font-style="italic" text-anchor="middle" fill="#3d3d45">Car Park</text>')
def path(d, w=26):
    add('<path d="%s" fill="none" stroke="#b9ae93" stroke-width="%d" stroke-linecap="round" stroke-linejoin="round"/>' % (d, w + 6))
    add('<path d="%s" fill="none" stroke="#fbf7ea" stroke-width="%d" stroke-linecap="round" stroke-linejoin="round"/>' % (d, w))
path('M600 852 L600 215', 44)                       # đại lộ
path('M340 510 L1000 510')                          # lối ngang qua Quad
path('M1000 520 L1040 520 L1040 705', 22)           # lối đông rồi rẽ nam
path('M960 445 L975 410 Q1050 385 1070 330 L1085 200', 22)  # lối đông bắc
path('M600 260 L110 260 L110 195', 20)              # lối tới ký túc xá
path('M340 600 L220 600 L220 640', 20)
# tháp đồng hồ
add('<circle cx="600" cy="535" r="40" fill="#fbf7ea" stroke="#b9ae93" stroke-width="4"/><rect x="588" y="512" width="24" height="46" fill="#a98f78" stroke="#6b5642" stroke-width="3"/><circle cx="600" cy="523" r="8" fill="#fff" stroke="#6b5642" stroke-width="2"/>')
add('<text x="600" y="596" font-size="20" font-style="italic" text-anchor="middle" fill="#4a4a4a">Clock Tower</text>')
def tree(x, y, r):
    add('<circle cx="%.0f" cy="%.0f" r="%.0f" fill="#7fae5c" stroke="#5c8a3f" stroke-width="2"/><circle cx="%.0f" cy="%.0f" r="%.0f" fill="#93c06d"/>' % (x, y, r, x - r * .25, y - r * .25, r * .5))
for (x, y) in [(370, 300), (850, 330), (60, 330), (150, 360), (60, 560), (80, 760), (380, 760), (430, 700), (790, 740), (900, 640), (900, 760), (1140, 330), (1140, 230), (320, 760), (1150, 840)]:
    tree(x, y, 20 + random.random() * 10)
def bld(x, y, w, h, col='#c99a82', stroke='#7a5846'):
    add('<rect x="%d" y="%d" width="%d" height="%d" fill="%s" stroke="%s" stroke-width="3"/><rect x="%d" y="%d" width="%d" height="8" fill="#a9755f"/>' % (x, y, w, h, col, stroke, x, y, w))
bld(470, 765, 70, 50); bld(660, 765, 70, 50)             # A, B
bld(470, 110, 260, 100)                                    # E thư viện
bld(150, 445, 140, 130); bld(880, 445, 120, 130)           # C, D
bld(150, 640, 140, 95)                                     # H
bld(50, 95, 120, 90); bld(1020, 95, 130, 100)              # F, G
bld(1000, 715, 150, 95)                                    # I
# cổng chính
add('<rect x="566" y="836" width="10" height="22" fill="#5a4a32"/><rect x="624" y="836" width="10" height="22" fill="#5a4a32"/>')
add('<text x="600" y="830" font-size="21" text-anchor="middle" fill="#4a4a4a" font-weight="bold">Main Gate</text>')
add('<g transform="translate(1110,70)"><circle r="34" fill="#fff" stroke="#555" stroke-width="2"/><polygon points="0,-28 9,4 0,-2 -9,4" fill="#333"/><polygon points="0,28 9,-4 0,2 -9,-4" fill="#bbb"/><text y="-38" text-anchor="middle" font-size="16" font-weight="bold" fill="#333">N</text></g>')
add('<rect x="400" y="30" width="270" height="44" rx="8" fill="#fff" stroke="#8a7f6a" stroke-width="2"/><text x="535" y="60" text-anchor="middle" font-size="22" font-weight="bold" fill="#333">Ashford University</text>')
LET = {'A': (505, 790), 'B': (695, 790), 'C': (220, 510), 'D': (940, 510), 'E': (600, 160), 'F': (110, 140), 'G': (1085, 145), 'H': (220, 688), 'I': (1075, 762)}
for k, (x, y) in LET.items():
    add('<circle cx="%d" cy="%d" r="21" fill="#fff" stroke="#222" stroke-width="3"/><text x="%d" y="%d" text-anchor="middle" font-size="25" font-weight="bold" fill="#111" font-family="Arial, Helvetica, sans-serif">%s</text>' % (x, y, x, y + 9, k))
add('</svg>')
open(sys.argv[1], 'w').write('\n'.join(o))
