# cách đọc có cảm xúc: chỉ thêm dấu câu để nhấn, ngắt, không đổi chữ
PH={r'\b[Ww]eekend get-together\b':'[weekend](/wˈiːkˌɛnd/) get-together',r'\b[Rr]ambutans\b':'[Rambutans](/ɹambˈuːtᵊnz/)',r'\brambutan\b':'[rambutan](/ɹambˈuːtᵊn/)',r'\bDurian\b':'[Durian](/dˈʊəɹɪən/)',r'\bdurian\b':'[durian](/dˈʊəɹɪən/)',r'\b[Pp]ho\b':'[pho](/fˈɜː/)',r'\b[Bb]anh mi\b':'[banh mi](/bˌan mˈiː/)',r'\bTet\b':'[Tet](/tˈɛt/)',r'\bDa Lat\b':'[Da Lat](/dˌɑː lˈɑːt/)',r'\bVung Tau\b':'[Vung Tau](/vˌʊŋ tˈW/)',r'\bdong\b':'[dong](/dˈɒŋ/)',r'\bMekong\b':'[Mekong](/mˌiːkˈɒŋ/)',r'\b[Ss]aola\b':'[saola](/sˈWlə/)',r'\b[Dd]ouc\b':'[douc](/dˈuːk/)',r'\b[Cc]apybaras\b':'[Capybaras](/kˌapɪbˈɑːɹəz/)',r'\b[Cc]apybara\b':'[capybara](/kˌapɪbˈɑːɹə/)',r'\b[Mm]acaw\b':'[macaw](/məkˈɔː/)',r'\bSon Tra\b':'[Son Tra](/sˌʌn tɹˈɑː/)'}
RD='''Nothing beats a ripe mango on a hot day!
I grab a banana when I'm in a rush!
I snack on apples, instead of crisps.
A slice of watermelon really quenches my thirst!
Tangy pineapple goes well with grilled pork!
My sister is addicted to seedless grapes!
We tried freshly picked strawberries in Da Lat!
Dragon fruit is mildly sweet, and refreshing.
Rambutans are dirt cheap when they're in season!
I sip coconut water, after playing football.
A squeeze of lime brings out the flavour!
Avocados are packed with nutrients!
Mangosteen is my favourite tropical treat!
I love dipping guava in chilli salt!
Bitter melon soup leaves a bitter aftertaste... but it cools you down!
I add root vegetables, like carrots, to my soup.
Sun-ripened tomatoes make the sauce sweeter!
Grilled aubergine with spring onion oil is mouth-watering!
Corn on the cob is a popular street food!
My mum makes me eat leafy greens, like cabbage!
I have a high tolerance for spicy food, so I add extra chilli!
Fry a clove of garlic, until it smells good.
Chopping onions always makes my eyes water!
Vegetarians often use mushrooms, as a meat substitute.
Bell peppers add a splash of colour to any dish!
Morning glory, stir-fried with garlic, goes well with rice.
The beef was so tender... that it melted in my mouth!
Braised pork belly is a must-have at Tet!
I can't eat prawns, because I'm allergic to seafood.
People go to Vung Tau for fresh seafood, like crab!
Eggs are a cheap, and good source of protein.
Tofu is perfect for a plant-based diet!
I try to cut down on dairy products, like milk.
I can't resist melted cheese!
The smell of a freshly baked loaf of bread is heavenly!
No family dinner is complete, without a bowl of steamed rice!
Pho comes in a rich, savoury broth!
When I'm late, I grab a quick bite... usually a banh mi!
Fresh spring rolls are light, yet filling.
Fried rice is a great way to use up leftovers!
A steaming bowl of noodle soup warms me up!
Soup is my go-to comfort food, on rainy days.
I have salad daily, to maintain a balanced diet.
My family bonds over a hotpot at weekends!
We order a takeaway pizza on Friday nights!
I'm trying to cut down on junk food... like burgers.
If you want to try exotic food, start with sushi!
I have a sweet tooth, so I never say no to cake!
I treat myself to ice cream after exams!
I need a caffeine boost, before my morning class.
Bubble tea is high in sugar, so I only have it once a week.
Finally, I season it with fish sauce, to taste!
Finally, I pour the hot broth over the beef!
Finally, I wrap everything in rice paper!
Finally, I slice it, and serve it with rice!
Finally, I slice the strawberries, and decorate it!
I have a sweet tooth, so I always save room for dessert!
The smell from the kitchen was mouth-watering!
My brother is a picky eater, who refuses vegetables!
The soup was bursting with flavour!
I have a big appetite after swimming!
My mum can whip up a meal in twenty minutes!
We cook from scratch, instead of using ready meals.
Fried rice is my signature dish!
I miss home-cooked meals when I travel!
Let's grab a bite to eat before class!
Street food is good value for money!
Dinner there costs an arm and a leg!
Trying the local cuisine is the best part of travelling!
A shared meal brings people together!
Ho Chi Minh City is famous for its street food!
She came in... as quiet as a mouse.
My rabbit hops around the garden, every morning!
Our cat loves to curl up, on the sofa.
My dog wags its tail, whenever I come home!
Be careful! He is as sly as a fox.
The tiger is an endangered species, so we must protect it!
I went horse riding in Da Lat last summer!
Woolly mammoths died out, thousands of years ago.
The T-rex was a huge prehistoric animal... with tiny arms!
In fairy tales, dragons breathe fire, and guard treasure!
The ducklings waddled along, behind their mother.
Piglets love to roll in the mud, on hot days!
Don't rush. Slow and steady wins the race!
The little frog leapt, from leaf to leaf!
A hedgehog curls into a ball, when it is scared.
Penguins huddle together, to keep warm.
I'm a night owl, so I study best after ten p.m.
Don't learn answers parrot-fashion. Use your own ideas!
Giant pandas feed on bamboo, almost all day!
I was so tired... that I slept like a log.
Capybaras get on well with almost every animal!
The monkeys were swinging, from branch to branch!
My grandfather used a buffalo, to plough the rice fields.
We saw some deer, grazing in the forest.
The lion is often called, the king of the jungle!
With its long neck, a giraffe stands out from the crowd!
The unicorn is a mythical creature, with a magic horn!
The saola of Vietnam is on the brink of extinction.
The douc is a rare primate, living on Son Tra Peninsula.'''.split('\n')
import re
_n=lambda s:re.sub(r'[^a-z0-9 ]','',s.lower())
M={_n(x):x for x in RD}
SP={'A reindeer':'A reindeer!','A star':'A star!','Wow, your listening must be good!':'Wow! Your listening must be good!','First, I wash the herbs and lettuce carefully.':'First, I wash the herbs, and lettuce, carefully.','Ho ho ho! "I\'m going to ___ presents." Which word fits?':"Ho ho ho! I'm going to, blank, presents. Which word fits?",'Which word means "the story of a movie"?':'Which word means, the story of a movie?','Ho ho ho! What do you say on December 25th?':'Ho ho ho! What do you say on December twenty-fifth?'}
def read(t):
    t=SP.get(t) or M.get(_n(t),t)
    for a,b in PH.items(): t=re.sub(a,b,t)
    return t.replace('Ho ho ho!','Ho! Ho! Ho!') if t.startswith('Ho ho ho') else t
