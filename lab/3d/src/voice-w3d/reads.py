# Cách đọc có hồn cho phòng Writing: chỉ thêm dấu câu để nhấn và ngắt, và phiên âm cho chữ dễ đọc sai. Không đổi chữ.
import re
# bộ phiên âm misaki đọc sai mấy chữ này ("transported" thành "transporting"), nên ghi rõ
PH = {r'\bCO2\b': '[CO2](/sˌiː ˌQ tˈuː/)', r'\btransported\b': '[transported](/tɹanspˈɔːtɪd/)', r'\bpollution\b': '[pollution](/pəlˈuːʃᵊn/)'}
RD = {
    'You take a fifteen-minute shower. How much water do you use?': 'You take a fifteen-minute shower... How much water do you use?',
    'The longer, the more': 'The longer... the more.',
    'be transported from A to B': 'Be transported from [A](/ˈA/) to [B](/bˈiː/).',
    'The longer you shower, the more water you use.': 'The longer you shower... the more water you use.',
    'Poor fish. They can hardly breathe.': 'Poor fish... They can hardly breathe.',
    'And the dirty water keeps moving, all the way out to sea.': 'And the dirty water keeps moving... all the way out to sea.',
    'And look what it leaves behind. A giant carbon footprint!': 'And look what it leaves behind... A giant carbon footprint!',
    'Look at that! More water, more bubbles, and hardly any shampoo left!': 'Look at that! More water, more bubbles... and hardly any shampoo left!',
    'curb': 'Curb.'
}


def read(t):
    x = RD.get(t, t)
    if x == t and x[0].islower(): x = x[0].upper() + x[1:]
    if x[-1] not in '.!?': x += '.'
    for a, b in PH.items(): x = re.sub(a, b, x)
    return x
