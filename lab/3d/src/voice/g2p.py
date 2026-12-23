import warnings; warnings.filterwarnings('ignore')
from misaki import en, espeak
G={}
def g2p(t,br=True):
    if br not in G: G[br]=en.G2P(trf=False,british=br,fallback=espeak.EspeakFallback(british=br))
    return G[br](t)[0]
if __name__=='__main__':
    for br in (False,True):
        for t in ["Nothing beats a ripe mango on a hot day!","I love tomatoes, bananas and aubergines.","Pho comes in a rich, savoury broth.","Could you pass me the bitter melon, please?","Stir-fry the morning glory with garlic.","We tried freshly picked strawberries in Da Lat.","I grab a quick bite, usually a banh mi.","My favourite is [pho](/fˈɜː/), of course!","Season it to taste.","I season the chicken.","Ho ho ho! Merry Christmas!"]:
            print(br,g2p(t,br))
