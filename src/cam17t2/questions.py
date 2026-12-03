# Cam 17 Test 2 Listening: question HTML (same markup as week 3 listening)
from html import escape as E

def gap(n, ans):
    return ('<span class="qbox">%d</span> <input data-q="Câu %d" data-ans="%s" aria-label="Câu %d" '
            'autocomplete="off" spellcheck="false">' % (n, n, E(ans), n))

def mcq(n, q, opts, ans):
    h = '<div class="mcq" data-q="Câu %d" data-ans="%s"><div class="q"><span class="qbox">%d</span> %s</div>' % (n, ans, n, q)
    for L, t in opts:
        h += '<label class="opt"><input type="radio" name="l4q%d" value="%s"><span class="optl">%s</span> %s</label>' % (n, L, L, E(t))
    return h + '</div>'

def pick2(a, b, q, opts, ans):
    h = ('<div class="pick2" data-q="Câu %d–%d" data-ans="%s"><div class="q"><span class="qbox">%d–%d</span> %s</div>'
         % (a, b, ans, a, b, q))
    for L, t in opts:
        h += '<label class="opt"><input type="checkbox" value="%s"><span class="optl">%s</span> %s</label>' % (L, L, E(t))
    return h + '<div class="pick-note">Chọn đúng 2 đáp án.</div></div>'

def letter(n, label, ans):
    return ('<div class="sq row"><span><span class="qbox">%d</span> %s</span><input class="letter" data-q="Câu %d" '
            'data-ans="%s" aria-label="Câu %d" maxlength="3" style="width:58px" autocomplete="off" spellcheck="false"></div>'
            % (n, E(label), n, ans, n))

def part_open(n, rng):
    return ('      <div class="lpart" id="w4lpart%d" data-part="%d">\n        <div class="lpart-h"><span class="lp-k">Part %d</span>'
            '<span class="lp-q">Questions %s</span></div>\n' % (n, n, n, rng))

P1 = part_open(1, '1–10') + (
    '<div class="qnum q2">Questions 1–7</div><div class="instr">Complete the notes below. Write <b>ONE WORD ONLY</b> for each answer.</div>'
    '<div class="lnotes"><div class="ltitle">Opportunities for voluntary work in Southoe village</div>'
    '<h5>Library</h5><ul>'
    '<li>Help with ' + gap(1, 'collecting|collection') + ' books (times to be arranged)</li>'
    '<li>Help needed to keep ' + gap(2, 'records') + ' of books up to date</li>'
    '<li>Library is in the ' + gap(3, 'West') + ' Room in the village hall</li></ul>'
    '<h5>Lunch club</h5><ul>'
    '<li>Help by providing ' + gap(4, 'transport') + '</li>'
    '<li>Help with hobbies such as ' + gap(5, 'art') + '</li></ul>'
    '<h5>Help for individuals needed next week</h5><ul>'
    '<li>Taking Mrs Carroll to ' + gap(6, 'hospital') + '</li>'
    '<li>Work in the ' + gap(7, 'garden') + ' at Mr Selsbury’s house</li></ul></div>'
    '<div class="qnum q2">Questions 8–10</div><div class="instr">Complete the table below. Write <b>ONE WORD ONLY</b> for each answer.</div>'
    '<div class="tbl-scroll"><table class="rtable ltable"><thead><tr><th scope="col" colspan="4">Village social events</th></tr>'
    '<tr><th scope="col">Date</th><th scope="col">Event</th><th scope="col">Location</th><th scope="col">Help needed</th></tr></thead><tbody>'
    '<tr><th scope="row">19 Oct</th><td>' + gap(8, 'quiz') + '</td><td>Village hall</td><td>providing refreshments</td></tr>'
    '<tr><th scope="row">18 Nov</th><td>dance</td><td>Village hall</td><td>checking ' + gap(9, 'tickets') + '</td></tr>'
    '<tr><th scope="row">31 Dec</th><td>New Year’s Eve party</td><td>Mountfort Hotel</td><td>designing the ' + gap(10, 'poster|posters') + '</td></tr>'
    '</tbody></table></div>\n      </div>\n')

P2 = part_open(2, '11–20') + (
    '<div class="qnum q2">Questions 11–14</div><div class="instr">Choose the correct letter, <b>A, B</b> or <b>C</b>.</div>'
    '<div class="ltitle">Oniton Hall</div>'
    + mcq(11, 'Many past owners made changes to', [('A', 'the gardens.'), ('B', 'the house.'), ('C', 'the farm.')], 'B')
    + mcq(12, 'Sir Edward Downes built Oniton Hall because he wanted', [('A', 'a place for discussing politics.'), ('B', 'a place to display his wealth.'), ('C', 'a place for artists and writers.')], 'C')
    + mcq(13, 'Visitors can learn about the work of servants in the past from', [('A', 'audio guides.'), ('B', 'photographs.'), ('C', 'people in costume.')], 'C')
    + mcq(14, 'What is new for children at Oniton Hall?', [('A', 'clothes for dressing up'), ('B', 'mini tractors'), ('C', 'the adventure playground')], 'B')
    + '<div class="qnum q2">Questions 15–20</div><div class="instr">Which activity is offered at each of the following locations on the farm? '
    'Choose <b>SIX</b> answers from the box and write the correct letter, <b>A–H</b>, next to Questions 15–20.</div>'
    '<div class="wbox"><div class="sum-title">Activities</div>'
    + ''.join('<span><b>%s</b> %s</span>' % (L, E(t)) for L, t in [
        ('A', 'shopping'), ('B', 'watching cows being milked'), ('C', 'seeing old farming equipment'), ('D', 'eating and drinking'),
        ('E', 'starting a trip'), ('F', 'seeing rare breeds of animals'), ('G', 'helping to look after animals'), ('H', 'using farming tools')])
    + '</div><div class="ltitle">Locations on the farm</div>'
    + letter(15, 'dairy', 'D') + letter(16, 'large barn', 'C') + letter(17, 'small barn', 'G')
    + letter(18, 'stables', 'A') + letter(19, 'shed', 'E') + letter(20, 'parkland', 'F')
    + '\n      </div>\n')

P3 = part_open(3, '21–30') + (
    '<div class="qnum q2">Questions 21 and 22</div><div class="instr">Choose <b>TWO</b> letters, <b>A–E</b>.</div>'
    + pick2(21, 22, 'Which TWO things do the students agree they need to include in their reviews of <i>Romeo and Juliet</i>?',
            [('A', 'analysis of the text'), ('B', 'a summary of the plot'), ('C', 'a description of the theatre'),
             ('D', 'a personal reaction'), ('E', 'a reference to particular scenes')], 'D,E')
    + '<div class="qnum q2">Questions 23–27</div><div class="instr">Which opinion do the speakers give about each of the following aspects of '
    'The Emporium’s production of <i>Romeo and Juliet</i>? Choose <b>FIVE</b> answers from the box and write the correct letter, <b>A–G</b>, next to Questions 23–27.</div>'
    '<div class="wbox"><div class="sum-title">Opinions</div>'
    + ''.join('<span><b>%s</b> %s</span>' % (L, E(t)) for L, t in [
        ('A', 'They both expected this to be more traditional.'), ('B', 'They both thought this was original.'),
        ('C', 'They agree this created the right atmosphere.'), ('D', 'They agree this was a major strength.'),
        ('E', 'They were both disappointed by this.'), ('F', 'They disagree about why this was an issue.'),
        ('G', 'They disagree about how this could be improved.')])
    + '</div><div class="ltitle">Aspects of the production</div>'
    + letter(23, 'the set', 'D') + letter(24, 'the lighting', 'C') + letter(25, 'the costume design', 'A')
    + letter(26, 'the music', 'E') + letter(27, 'the actors’ delivery', 'F')
    + '<div class="qnum q2">Questions 28–30</div><div class="instr">Choose the correct letter, <b>A, B</b> or <b>C</b>.</div>'
    + mcq(28, 'The students think the story of <i>Romeo and Juliet</i> is still relevant for young people today because',
          [('A', 'it illustrates how easily conflict can start.'), ('B', 'it deals with problems that families experience.'), ('C', 'it teaches them about relationships.')], 'B')
    + mcq(29, 'The students found watching <i>Romeo and Juliet</i> in another language',
          [('A', 'frustrating.'), ('B', 'demanding.'), ('C', 'moving.')], 'C')
    + mcq(30, 'Why do the students think Shakespeare’s plays have such international appeal?',
          [('A', 'The stories are exciting.'), ('B', 'There are recognisable characters.'), ('C', 'They can be interpreted in many ways.')], 'C')
    + '\n      </div>\n')

P4 = part_open(4, '31–40') + (
    '<div class="instr">Complete the notes below. Write <b>ONE WORD AND/OR A NUMBER</b> for each answer.</div>'
    '<div class="lnotes"><div class="ltitle">The impact of digital technology on the Icelandic language</div>'
    '<h5>The Icelandic language</h5><ul>'
    '<li>has approximately ' + gap(31, '321,000|321000|321 000') + ' speakers</li>'
    '<li>has a ' + gap(32, 'vocabulary') + ' that is still growing</li>'
    '<li>has not changed a lot over the last thousand years</li>'
    '<li>has its own words for computer-based concepts, such as web browser and ' + gap(33, 'podcast') + '</li></ul>'
    '<h5>Young speakers</h5><ul>'
    '<li>are big users of digital technology, such as ' + gap(34, 'smartphones|smartphone|smart phones') + '</li>'
    '<li>are becoming ' + gap(35, 'bilingual') + ' very quickly</li>'
    '<li>are having discussions using only English while they are in the ' + gap(36, 'playground') + ' at school</li>'
    '<li>are better able to identify the content of a ' + gap(37, 'picture') + ' in English than Icelandic</li></ul>'
    '<h5>Technology and internet companies</h5><ul>'
    '<li>write very little in Icelandic because of the small number of speakers and because of how complicated its ' + gap(38, 'grammar') + ' is</li></ul>'
    '<h5>The Icelandic government</h5><ul>'
    '<li>has set up a fund to support the production of more digital content in the language</li>'
    '<li>believes that Icelandic has a secure future</li>'
    '<li>is worried that young Icelanders may lose their ' + gap(39, 'identity') + ' as Icelanders</li>'
    '<li>is worried about the consequences of children not being ' + gap(40, 'fluent') + ' in either Icelandic or English</li></ul></div>'
    '\n      </div>\n')

QHTML = P1 + P2 + P3 + P4

# evidence: question -> phrase found in transcript (line id filled in by build)
EVQ = {
    1: "get involved in collecting them", 2: "the records that we keep", 3: "The west room",
    4: "I could help with transport", 5: "if there are any art groups", 6: "She needs a lift to the hospital",
    7: "do some weeding in his garden", 8: "we're holding a quiz", 9: "having an extra person to check them",
    10: "The one thing we haven't got yet is a poster",
    11: "Almost all of them have left their mark", 12: "hosted meetings of creative and literary people",
    13: "you'll see volunteers dressed up", 14: "Our latest addition is child-sized tractors",
    15: "It's now the place to go for lunch", 16: "our collection of agricultural tools",
    17: "where you can groom the donkeys and horses", 18: "which instead is the place to go to buy gifts",
    19: "you can climb into a horse-drawn carriage", 20: "types of cattle and sheep that are hardly ever found",
    21: "talking about the emotional impact", 22: "how well the director handled important bits of the play",
    23: "the most memorable thing about this production", 24: "It helped to change the mood",
    25: "I'd assumed it would be more conventional", 26: "the music didn't have much impact",
    27: "But I thought it was because they weren't speaking loudly enough",
    28: "disagreements and tension between teenagers and their parents",
    29: "that somehow intensified the emotion for me", 30: "they can also be understood on different levels",
    31: "around 321,000 people", 32: "the vocabulary of Icelandic is continually increasing",
    33: "an Icelandic word for podcast", 34: "Think about smartphones", 35: "it promotes their bilingual skills",
    36: "playground conversations", 37: "what is in a picture", 38: "the grammar, which is significantly more complex",
    39: "lose their sense of their own identity", 40: "neither of which they are fully fluent in",
}
