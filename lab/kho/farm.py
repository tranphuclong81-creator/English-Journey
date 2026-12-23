# bản đồ nông trại Greenbank cho bài L11 (vẽ riêng, dùng chung cho PDF và web)
def tree(x,y,r,c='#6fa35a',d='#557f44',fruit=None):
    s=f'<rect x="{x-r*.13:.0f}" y="{y+r*.45:.0f}" width="{r*.26:.0f}" height="{r*.75:.0f}" rx="3" fill="#8a6547"/><circle cx="{x-r*.42:.0f}" cy="{y+r*.12:.0f}" r="{r*.55:.0f}" fill="{d}"/><circle cx="{x+r*.42:.0f}" cy="{y+r*.12:.0f}" r="{r*.55:.0f}" fill="{d}"/><circle cx="{x}" cy="{y-r*.1:.0f}" r="{r*.72:.0f}" fill="{c}"/>'
    if fruit: s+=''.join(f'<circle cx="{x+a*r:.0f}" cy="{y+b*r:.0f}" r="{r*.1:.0f}" fill="{fruit}"/>' for a,b in((-.35,-.2),(.2,-.38),(.38,.05),(-.05,.12),(-.5,.2)))
    return s
def house(x,y,w,h,roof='#b9573f',wall='#fbf3e2'):
    return f'<path d="M{x-w/2-8} {y-h*.1:.0f} L{x} {y-h*.62:.0f} L{x+w/2+8} {y-h*.1:.0f}Z" fill="{roof}"/><rect x="{x-w/2}" y="{y-h*.1:.0f}" width="{w}" height="{h*.6:.0f}" fill="{wall}" stroke="#d8c8a6" stroke-width="2"/>'
def pin(x,y,l): return f'<circle cx="{x}" cy="{y}" r="27" fill="#fff" stroke="#22303a" stroke-width="4"/><text x="{x}" y="{y+11}" text-anchor="middle" font-size="31" font-weight="700" fill="#22303a">{l}</text>'
def lab(x,y,t,a='middle',s=24): return f'<text x="{x}" y="{y}" text-anchor="{a}" font-size="{s}" font-weight="600" fill="#33424c">{t}</text>'
def farm():
    P='#efe0bd'; s='<svg class="farm" viewBox="0 0 1000 760" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Map of Greenbank City Farm" font-family="inherit"><rect width="1000" height="760" rx="18" fill="#e4efd6"/>'
    s+=f'<g fill="none" stroke="{P}" stroke-width="40"><path d="M500 760V470M500 290V128"/><path d="M395 380H208M605 380H792"/></g><ellipse cx="500" cy="380" rx="118" ry="98" fill="none" stroke="{P}" stroke-width="38"/><ellipse cx="500" cy="380" rx="86" ry="66" fill="#8fc3dc"/><path d="M455 372q14-9 28 0t28 0M480 396q14-9 28 0t28 0" stroke="#fff" stroke-width="4" fill="none" opacity=".8"/>'
    # nông trại trên cùng
    s+=house(500,84,150,92,'#8c5a45','#fff7e6')+lab(500,112,'FARMHOUSE',s=20)
    # hàng táo
    for x,y in((235,120),(300,165),(235,215),(305,255)): s+=tree(x,y,32,fruit='#d6453d')
    s+=lab(270,312,'APPLE TREES',s=22)
    # cây sồi
    s+=tree(655,190,62,'#5f9350','#497440')+lab(655,292,'OAK TREE',s=22)
    # bãi xe
    s+='<rect x="808" y="560" width="168" height="150" rx="10" fill="#cfd5d8"/>'+''.join(f'<path d="M{x} 575v52" stroke="#fff" stroke-width="4"/>' for x in(842,876,910,944))+'<rect x="849" y="582" width="21" height="38" rx="6" fill="#4b7fa3"/><rect x="917" y="582" width="21" height="38" rx="6" fill="#c25b45"/>'+lab(892,672,'CAR PARK',s=22)
    # các nơi cần tìm
    s+=house(350,612,104,92,'#c98a3d')+house(650,612,104,92,'#5d88a6')
    s+='<g stroke="#b99a6b" stroke-width="5" fill="#d8e6bd"><rect x="82" y="318" width="126" height="124" rx="6"/></g>'
    s+='<g><rect x="792" y="318" width="136" height="124" rx="6" fill="#c9a77e"/>'+''.join(f'<path d="M806 {y}h108" stroke="#5f9350" stroke-width="9" stroke-dasharray="9 9" stroke-linecap="round"/>' for y in(338,362,398,424))+'</g>'
    s+=house(92,122,96,84,'#a94f3c')+house(800,196,96,84,'#7a6a58')+house(388,92,64,60,'#9a8d7a')+house(942,236,70,66,'#9a8d7a')
    s+=pin(350,622,'A')+pin(650,622,'B')+pin(145,380,'C')+pin(860,380,'D')+pin(92,132,'E')+pin(800,206,'F')+pin(388,98,'G')+pin(942,242,'H')
    s+='<path d="M500 716l-20 28h40z" fill="#22303a"/>'+lab(532,742,'MAIN ENTRANCE','start',22)+lab(500,386,'',s=22)+'<text x="500" y="386" text-anchor="middle" font-size="22" font-weight="700" fill="#1d4d66">POND</text>'
    return s+'</svg>'
if __name__=='__main__': open('/tmp/kho/farm.svg','w').write(farm())
