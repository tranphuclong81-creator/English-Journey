# Vẽ bản đồ Hillside Community Park (SVG 1200 × 900), tự vẽ hoàn toàn.
import math, random, sys
random.seed(7)
W, H = 1200, 900
o = []
def add(s): o.append(s)
add('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="%d" height="%d" font-family="Georgia, \'Times New Roman\', serif">' % (W, H, W, H))
add('<rect width="1200" height="900" fill="#eef3df"/>')
# đường Mill Road
add('<rect x="0" y="852" width="1200" height="48" fill="#cfcac0"/><line x1="0" y1="876" x2="1200" y2="876" stroke="#fff" stroke-width="3" stroke-dasharray="26 18"/>')
add('<text x="1000" y="884" font-size="24" font-style="italic" fill="#4a4a4a">Mill Road</text>')
# hàng rào công viên
add('<rect x="22" y="22" width="1156" height="822" fill="none" stroke="#7a8a5a" stroke-width="4" stroke-dasharray="14 8" rx="10"/>')
# đồi Beacon (đường đồng mức)
for k, (rx, ry) in enumerate([(200, 110), (150, 80), (100, 52), (52, 26)]):
    add('<ellipse cx="600" cy="150" rx="%d" ry="%d" fill="%s" stroke="#b9a77a" stroke-width="2"/>' % (rx, ry, ['#e3e6c4', '#dbdcb6', '#d2d0a6', '#c9c497'][k]))
add('<text x="335" y="98" font-size="25" font-style="italic" fill="#6b5b33">Beacon Hill</text>')
# đồi nhỏ của trang trại (góc đông bắc)
for k, (rx, ry) in enumerate([(120, 74), (80, 48), (40, 22)]):
    add('<ellipse cx="1040" cy="165" rx="%d" ry="%d" fill="%s" stroke="#b9a77a" stroke-width="2"/>' % (rx, ry, ['#e3e6c4', '#dbdcb6', '#d2d0a6'][k]))
add('<text x="968" y="272" font-size="22" font-style="italic" fill="#6b5b33">Ashby Farm</text>')
# hồ
add('<ellipse cx="220" cy="400" rx="150" ry="132" fill="#a9d3ee" stroke="#6aa6cf" stroke-width="4"/>')
add('<path d="M140 380 q20 -8 40 0 M220 430 q20 -8 40 0 M170 470 q20 -8 40 0" stroke="#7fb6dd" stroke-width="3" fill="none"/>')
add('<text x="190" y="412" font-size="30" font-style="italic" fill="#2f5f86">Lake</text>')
# sân thể thao
add('<rect x="880" y="330" width="250" height="205" fill="#bfe0a6" stroke="#fff" stroke-width="5"/>')
add('<rect x="880" y="330" width="250" height="205" fill="none" stroke="#7aa35b" stroke-width="2"/>')
add('<line x1="1005" y1="330" x2="1005" y2="535" stroke="#fff" stroke-width="4"/><circle cx="1005" cy="432" r="34" fill="none" stroke="#fff" stroke-width="4"/>')
add('<text x="930" y="372" font-size="24" font-style="italic" fill="#3d6b28">Sports Field</text>')
# lối đi
PATHC = '#e9dcbc'
def path(d, w=26):
    add('<path d="%s" fill="none" stroke="#c7b88f" stroke-width="%d" stroke-linecap="round" stroke-linejoin="round"/>' % (d, w + 6))
    add('<path d="%s" fill="none" stroke="%s" stroke-width="%d" stroke-linecap="round" stroke-linejoin="round"/>' % (d, PATHC, w))
# vòng quanh hồ
pts = []
for i in range(73):
    u = i / 72 * 2 * math.pi
    pts.append((220 + 182 * math.cos(u), 400 + 164 * math.sin(u)))
path('M' + ' L'.join('%.1f %.1f' % p for p in pts) + 'Z', 20)
path('M600 852 L600 478')                       # lối chính
path('M562 440 L402 440')                       # lối tây
path('M638 440 L880 440')                       # lối đông
path('M860 440 L860 600 Q860 612 872 612 L1040 612', 22)  # vòng xuống dưới sân thể thao
path('M600 402 L600 300 Q600 250 615 215 L640 165')         # lối bắc lên đồi Beacon
# đài phun nước
add('<circle cx="600" cy="440" r="44" fill="%s" stroke="#c7b88f" stroke-width="4"/>' % PATHC)
add('<circle cx="600" cy="440" r="26" fill="#a9d3ee" stroke="#6aa6cf" stroke-width="3"/><circle cx="600" cy="440" r="7" fill="#fff"/>')
add('<text x="532" y="512" font-size="22" font-style="italic" fill="#4a4a4a">Fountain</text>')
# vườn hồng (không ghi chữ)
for i in range(34):
    x = 690 + random.random() * 110; y = 365 + random.random() * 45
    add('<circle cx="%.0f" cy="%.0f" r="6" fill="%s"/>' % (x, y, random.choice(['#e85d8a', '#f28fb0', '#d9467a'])))
# cây
def tree(x, y, r):
    add('<circle cx="%.0f" cy="%.0f" r="%.0f" fill="#7fae5c" stroke="#5c8a3f" stroke-width="2"/><circle cx="%.0f" cy="%.0f" r="%.0f" fill="#93c06d"/>' % (x, y, r, x - r * .25, y - r * .25, r * .5))
for (x, y) in [(70, 120), (120, 95), (175, 115), (230, 90), (285, 120), (60, 190), (110, 175), (330, 175), (55, 260), (360, 240), (90, 640), (360, 650), (420, 610), (800, 230), (850, 270), (760, 600), (700, 680), (1150, 760), (1090, 790), (60, 780), (140, 810), (300, 800), (420, 730), (1140, 300), (1150, 560), (820, 760), (920, 790)]:
    tree(x, y, 22 + random.random() * 10)
add('<text x="92" y="60" font-size="22" font-style="italic" fill="#3d6b28">Woods</text>')
# cổng chính
add('<rect x="566" y="836" width="10" height="22" fill="#5a4a32"/><rect x="624" y="836" width="10" height="22" fill="#5a4a32"/>')
add('<text x="600" y="830" font-size="21" text-anchor="middle" fill="#4a4a4a" font-weight="bold">Main Gate</text>')
# hai tòa nhà hai bên cổng
add('<rect x="488" y="752" width="62" height="54" fill="#d8c3a2" stroke="#7a6446" stroke-width="3"/>')
add('<rect x="650" y="752" width="62" height="54" fill="#d8c3a2" stroke="#7a6446" stroke-width="3"/>')
# vài công trình nhỏ ở các vị trí chữ cái
for (x, y) in [(455, 380), (205, 600), (1005, 640), (80, 296), (1010, 152)]:
    add('<rect x="%d" y="%d" width="40" height="30" fill="#d8c3a2" stroke="#7a6446" stroke-width="2.5"/>' % (x - 20, y - 15))
# la bàn
add('<g transform="translate(1110,70)"><circle r="34" fill="#fff" stroke="#555" stroke-width="2"/><polygon points="0,-28 9,4 0,-2 -9,4" fill="#333"/><polygon points="0,28 9,-4 0,2 -9,-4" fill="#bbb"/><text y="-38" text-anchor="middle" font-size="20" font-weight="bold" fill="#333">N</text></g>')
# tiêu đề
add('<rect x="770" y="40" width="270" height="44" rx="8" fill="#fff" stroke="#7a8a5a" stroke-width="2"/><text x="905" y="70" text-anchor="middle" font-size="22" font-weight="bold" fill="#333">Hillside Community Park</text>')
# chữ cái A–I
LET = {'A': (110, 268), 'B': (650, 128), 'C': (1050, 128), 'D': (455, 352), 'E': (745, 335), 'F': (519, 779), 'G': (681, 779), 'H': (1005, 680), 'I': (205, 645)}
for k, (x, y) in LET.items():
    add('<circle cx="%d" cy="%d" r="21" fill="#fff" stroke="#222" stroke-width="3"/><text x="%d" y="%d" text-anchor="middle" font-size="25" font-weight="bold" fill="#111" font-family="Arial, Helvetica, sans-serif">%s</text>' % (x, y, x, y + 9, k))
add('</svg>')
open(sys.argv[1], 'w').write('\n'.join(o))
