# Bản đồ Riverside Walk (SVG 1200 x 900), tự vẽ hoàn toàn.
import random, sys
random.seed(23)
o = []; add = o.append
add('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" width="1200" height="900" font-family="Georgia, \'Times New Roman\', serif">')
add('<rect width="1200" height="900" fill="#f4eee3"/>')
# sông ở phía bắc
add('<rect x="0" y="130" width="1200" height="95" fill="#a9d3ee"/><path d="M0 130 H1200 M0 225 H1200" stroke="#6aa6cf" stroke-width="5"/>')
add('<path d="M120 170 q20 -8 40 0 M420 190 q20 -8 40 0 M760 165 q20 -8 40 0 M1100 185 q20 -8 40 0" stroke="#7fb6dd" stroke-width="3" fill="none"/>')
add('<text x="250" y="188" font-size="30" font-style="italic" fill="#2f5f86">River</text>')
# phố Market (đi bộ)
add('<rect x="130" y="400" width="900" height="70" fill="#e4dccb" stroke="#b9ae93" stroke-width="4"/>')
for x in range(150, 1020, 40): add('<line x1="%d" y1="435" x2="%d" y2="435" stroke="#fff" stroke-width="3" stroke-dasharray="14 26"/>' % (x, x + 14))
add('<text x="300" y="443" font-size="24" font-style="italic" fill="#6b5b33">Market Street</text>')
# quảng trường đài phun nước
add('<rect x="560" y="360" width="180" height="150" fill="#ddd3bd" stroke="#b9ae93" stroke-width="4"/>')
add('<circle cx="650" cy="435" r="42" fill="#fff" stroke="#b9ae93" stroke-width="4"/><circle cx="650" cy="435" r="26" fill="#a9d3ee" stroke="#6aa6cf" stroke-width="3"/><circle cx="650" cy="435" r="7" fill="#fff"/>')
add('<text x="650" y="500" font-size="18" font-style="italic" text-anchor="middle" fill="#4a4a4a">Fountain Square</text>')
# ngõ Mill (xuống phía nam)
add('<rect x="625" y="510" width="50" height="320" fill="#e4dccb" stroke="#b9ae93" stroke-width="4"/>')
add('<text x="700" y="780" font-size="22" font-style="italic" fill="#6b5b33">Mill Lane</text>')
# lối đi lên cầu đi bộ
add('<rect x="995" y="225" width="30" height="175" fill="#e4dccb" stroke="#b9ae93" stroke-width="4"/>')
add('<rect x="982" y="130" width="56" height="95" fill="#c7a77d" stroke="#6b5642" stroke-width="4"/>')
for y in range(138, 225, 12): add('<line x1="982" y1="%d" x2="1038" y2="%d" stroke="#6b5642" stroke-width="2"/>' % (y, y))
add('<text x="1055" y="185" font-size="21" font-style="italic" fill="#4a3a28">Footbridge</text>')
# nhà ga
add('<rect x="22" y="360" width="108" height="150" fill="#9fb2c8" stroke="#4d6280" stroke-width="3"/><rect x="22" y="360" width="108" height="14" fill="#4d6280"/>')
add('<text x="76" y="440" font-size="21" font-weight="bold" text-anchor="middle" fill="#1f2c40">Train</text><text x="76" y="465" font-size="21" font-weight="bold" text-anchor="middle" fill="#1f2c40">Station</text>')
add('<line x1="40" y1="520" x2="40" y2="840" stroke="#8b8b93" stroke-width="5"/><line x1="64" y1="520" x2="64" y2="840" stroke="#8b8b93" stroke-width="5"/>')
for y in range(528, 840, 22): add('<line x1="34" y1="%d" x2="70" y2="%d" stroke="#8b6b4b" stroke-width="4"/>' % (y, y))
# bãi đỗ xe
add('<rect x="850" y="600" width="300" height="200" fill="#c9c9cf" stroke="#8b8b93" stroke-width="3"/>')
for k in range(1, 8): add('<line x1="%d" y1="615" x2="%d" y2="680" stroke="#fff" stroke-width="3"/><line x1="%d" y1="720" x2="%d" y2="785" stroke="#fff" stroke-width="3"/>' % (850 + k * 37, 850 + k * 37, 850 + k * 37, 850 + k * 37))
add('<text x="1000" y="705" font-size="22" font-style="italic" text-anchor="middle" fill="#3d3d45">Car Park</text>')
def shop(x, y, w=90, h=90, col='#e6a98f', stroke='#8a5a46'):
    add('<rect x="%d" y="%d" width="%d" height="%d" fill="%s" stroke="%s" stroke-width="3"/><rect x="%d" y="%d" width="%d" height="12" fill="%s"/>' % (x, y, w, h, col, stroke, x, y, w, '#c4775c'))
cols = ['#e6a98f', '#e9c27a', '#9fc5a8', '#b4b9e0']
for i, x in enumerate([150, 255, 360, 465]): shop(x, 300, col=cols[i % 4])            # phía bắc: A B C D
for i, x in enumerate([150, 255, 360, 465]): shop(x, 480, col=cols[(i + 1) % 4])      # phía nam: E - F G
shop(780, 300, col=cols[1]); shop(880, 300, col=cols[2])                              # đông quảng trường (bắc): _, I
shop(780, 480, col=cols[3])                                                            # đông quảng trường (nam)
shop(545, 580, w=70, h=80, col=cols[0]); shop(685, 580, w=80, h=80, col=cols[2])      # đầu ngõ Mill: tây (quà tặng) và H
shop(545, 690, w=70, h=80, col=cols[3]); shop(685, 690, w=80, h=70, col=cols[1])
# cây
def tree(x, y, r):
    add('<circle cx="%.0f" cy="%.0f" r="%.0f" fill="#7fae5c" stroke="#5c8a3f" stroke-width="2"/><circle cx="%.0f" cy="%.0f" r="%.0f" fill="#93c06d"/>' % (x, y, r, x - r * .25, y - r * .25, r * .5))
for (x, y) in [(190, 262), (420, 262), (540, 262), (700, 270), (840, 262), (1100, 270), (180, 600), (300, 640), (420, 700), (240, 760), (380, 790), (520, 820), (200, 850), (1100, 560), (1140, 850), (850, 840), (770, 840), (1100, 330)]:
    tree(x, y, 18 + random.random() * 8)
add('<rect x="22" y="22" width="1156" height="822" fill="none" stroke="#8a7f6a" stroke-width="4" stroke-dasharray="14 8" rx="10"/>')
add('<g transform="translate(1110,70)"><circle r="34" fill="#fff" stroke="#555" stroke-width="2"/><polygon points="0,-28 9,4 0,-2 -9,4" fill="#333"/><polygon points="0,28 9,-4 0,2 -9,-4" fill="#bbb"/><text y="-38" text-anchor="middle" font-size="16" font-weight="bold" fill="#333">N</text></g>')
add('<rect x="380" y="45" width="260" height="44" rx="8" fill="#fff" stroke="#8a7f6a" stroke-width="2"/><text x="510" y="75" text-anchor="middle" font-size="22" font-weight="bold" fill="#333">Riverside Walk</text>')
LET = {'A': (195, 345), 'B': (300, 345), 'C': (405, 345), 'D': (510, 345), 'E': (195, 525), 'F': (405, 525), 'G': (510, 525), 'H': (725, 620), 'I': (925, 345)}
for k, (x, y) in LET.items():
    add('<circle cx="%d" cy="%d" r="21" fill="#fff" stroke="#222" stroke-width="3"/><text x="%d" y="%d" text-anchor="middle" font-size="25" font-weight="bold" fill="#111" font-family="Arial, Helvetica, sans-serif">%s</text>' % (x, y, x, y + 9, k))
add('</svg>')
open(sys.argv[1], 'w').write('\n'.join(o))
