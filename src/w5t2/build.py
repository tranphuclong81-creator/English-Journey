#!/usr/bin/env python3
"""Dựng js/exam-w5-test2.js (Reading Test 2, Tuần 5) từ 3 passage p1-p3.txt và bộ câu hỏi dưới đây.
Chạy: python3 src/w5t2/build.py  (từ thư mục gốc repo)."""
import json, html, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
E = lambda s: html.escape(s, quote=False)

def read(n):
    return [l.rstrip('\n') for l in open(os.path.join(HERE, n), encoding='utf-8')]

def passage(fn, num, qs, lettered, subtitle=False):
    L = [l for l in read(fn)]
    title = L[0].strip()
    body = [l.strip() for l in L[1:] if l.strip()]
    out = ['<div class="passage"><div class="rp-h">READING PASSAGE %d</div>' % num,
           '<div class="rp-i">You should spend about 20 minutes on <b>Questions %s</b>, which are based on Reading Passage %d below.</div>' % (qs, num),
           '<div class="passage-title">%s</div>' % E(title)]
    i = 0
    if subtitle and body:
        out.append('<p><i>%s</i></p>' % E(body[0])); i = 1
    while i < len(body):
        t = body[i]
        if lettered and re.fullmatch(r'[A-G]', t):
            out.append('<p class="plet"><b>%s</b></p>' % t)
        else:
            out.append('<p>%s</p>' % E(t))
        i += 1
    out.append('</div>')
    return ''.join(out)

def box(n, ans):
    return '<span class="qbox">%d</span> <input data-q="Câu %d" data-ans="%s" aria-label="Câu %d" autocomplete="off" spellcheck="false">' % (n, n, ans, n)

def letter(n, ans, text):
    return ('<div class="mt"><span class="qbox">%d</span> <input class="letter" data-q="Câu %d" data-ans="%s" aria-label="Câu %d" '
            'autocomplete="off" spellcheck="false" maxlength="1"> <span class="mt-t">%s</span></div>') % (n, n, ans, n, E(text))

def mcq(n, ans, q, opts, vals=None, name='t2q'):
    vals = vals or ['A', 'B', 'C', 'D']
    h = '<div class="mcq" data-q="Câu %d" data-ans="%s"><div class="q"><span class="qbox">%d</span> %s</div>' % (n, ans, n, E(q))
    for k, (v, o) in enumerate(zip(vals, opts)):
        h += '<label class="opt"><input type="radio" name="%s%d" value="%s"><span class="optl">%s</span> %s</label>' % (name, n, v, 'ABCD'[k], E(o))
    return h + '</div>'

def tf(n, ans, q):
    return mcq(n, ans, q, ['TRUE', 'FALSE', 'NOT GIVEN'], ['TRUE', 'FALSE', 'NOT GIVEN'])

def lst(title, items):
    return '<div class="exl"><div class="exl-h">%s</div>%s</div>' % (E(title), ''.join('<div><b>%s</b> %s</div>' % (a, E(b)) for a, b in items))

# ---------------- Passage 1: Questions 1-13 ----------------
q1 = ['<div class="qnum">Questions 1–6</div>',
      '<div class="instr">Reading Passage 1 has seven paragraphs, <b>A–G</b>.<br>Which paragraph contains the following information?<br>Write the correct letter, <b>A–G</b>, in boxes 1–6 on your answer sheet.</div>',
      letter(1, 'B', 'reference to an appealing way of using dance that the writer is not proposing'),
      letter(2, 'C', 'an example of a contrast between past and present approaches to building'),
      letter(3, 'F', 'mention of an objective of both dance and engineering'),
      letter(4, 'D', 'reference to an unforeseen problem arising from ignoring the climate'),
      letter(5, 'E', 'why some measures intended to help people are being reversed'),
      letter(6, 'A', 'reference to how transport has an impact on human lives'),
      '<div class="qnum q2">Questions 7–13</div>',
      '<div class="instr">Complete the summary below.<br>Choose <b>ONE WORD ONLY</b> from the passage for each answer.<br>Write your answers in boxes 7–13 on your answer sheet.</div>',
      '<div class="summary"><div class="sum-title">Guard rails</div>',
      '<p>Guard rails were introduced on British roads to improve the %s of pedestrians, while ensuring that the movement of %s is not disrupted. Pedestrians are led to access points, and encouraged to cross one %s at a time.</p>' % (box(7, 'safety'), box(8, 'traffic'), box(9, 'carriageway')),
      '<p>An unintended effect is to create psychological difficulties in crossing the road, particularly for less %s people. Another result is that some people cross the road in a %s way. The guard rails separate %s, and make it more difficult to introduce forms of transport that are %s.</p>' % (box(10, 'mobile'), box(11, 'dangerous'), box(12, 'communities|community'), box(13, 'healthy')),
      '</div>']

# ---------------- Passage 2: Questions 14-26 ----------------
q2 = ['<div class="qnum">Questions 14–17</div>',
      '<div class="instr">Reading Passage 2 has six paragraphs, <b>A–F</b>.<br>Which paragraph contains the following information?<br>Write the correct letter, <b>A–F</b>, in boxes 14–17 on your answer sheet.<br><i>NB&nbsp; You may use any letter more than once.</i></div>',
      letter(14, 'F', 'a reference to how further disappearance of multiple species could be avoided'),
      letter(15, 'A', 'explanation of a way of reproducing an extinct animal using the DNA of only that species'),
      letter(16, 'D', 'reference to a habitat which has suffered following the extinction of a species'),
      letter(17, 'A', 'mention of the exact point at which a particular species became extinct'),
      '<div class="qnum q2">Questions 18–22</div>',
      '<div class="instr">Complete the summary below.<br>Choose <b>NO MORE THAN TWO WORDS</b> from the passage for each answer.<br>Write your answers in boxes 18–22 on your answer sheet.</div>',
      '<div class="summary"><div class="sum-title">The woolly mammoth revival project</div>',
      '<p>Professor George Church and his team are trying to identify the %s which enabled mammoths to live in the tundra. The findings could help preserve the mammoth’s close relative, the endangered Asian elephant.</p>' % box(18, 'genetic traits|traits'),
      '<p>According to Church, introducing Asian elephants to the tundra would involve certain physical adaptations to minimise %s. To survive in the tundra, the species would need to have the mammoth-like features of thicker hair, %s of a reduced size and more %s.</p>' % (box(19, 'heat loss'), box(20, 'ears'), box(21, 'insulating fat|fat')),
      '<p>Repopulating the tundra with mammoths or Asian elephant/mammoth hybrids would also have an impact on the environment, which could help to reduce temperatures and decrease %s.</p>' % box(22, 'emissions|carbon emissions'),
      '</div>',
      '<div class="qnum q2">Questions 23–26</div>',
      '<div class="instr">Look at the following statements (Questions 23–26) and the list of people below.<br>Match each statement with the correct person, <b>A</b>, <b>B</b> or <b>C</b>.<br>Write the correct letter, <b>A</b>, <b>B</b> or <b>C</b>, in boxes 23–26 on your answer sheet.<br><i>NB&nbsp; You may use any letter more than once.</i></div>',
      lst('List of People', [('A', 'Ben Novak'), ('B', 'Michael Archer'), ('C', 'Beth Shapiro')]),
      letter(23, 'B', 'Reintroducing an extinct species to its original habitat could improve the health of a particular species living there.'),
      letter(24, 'C', 'It is important to concentrate on the causes of an animal’s extinction.'),
      letter(25, 'A', 'A species brought back from extinction could have an important beneficial impact on the vegetation of its habitat.'),
      letter(26, 'C', 'Our current efforts at preserving biodiversity are insufficient.')]

# ---------------- Passage 3: Questions 27-40 ----------------
q3 = ['<div class="qnum">Questions 27–31</div>',
      '<div class="instr">Choose the correct letter, <b>A</b>, <b>B</b>, <b>C</b> or <b>D</b>.<br>Write the correct letter in boxes 27–31 on your answer sheet.</div>',
      mcq(27, 'C', 'When referring to laughter in the first paragraphs, the writer emphasises', ['its impact on language.', 'its function in human culture.', 'its value to scientific research.', 'its universality in animal societies.']),
      mcq(28, 'A', 'What does the writer suggest about Charley Douglass?', ['He understood the importance of enjoying humour in a group setting.', 'He believed that TV viewers at home needed to be told when to laugh.', 'He wanted his shows to appeal to audiences across the social spectrum.', 'He preferred shows where audiences were present in the recording studio.']),
      mcq(29, 'B', 'What makes the Santa Cruz study particularly significant?', ['the various different types of laughter that were studied', 'the similar results produced by a wide range of cultures', 'the number of different academic disciplines involved', 'the many kinds of people whose laughter was recorded']),
      mcq(30, 'B', 'Which of the following happened in the San Diego study?', ['Some participants became very upset.', 'Participants exchanged roles.', 'Participants who had not met before became friends.', 'Some participants were unable to laugh.']),
      mcq(31, 'D', 'In the fifth paragraph, what did the results of the San Diego study suggest?', ['It is clear whether a dominant laugh is produced by a high- or low-status person.', 'Low-status individuals in a position of power will still produce submissive laughs.', 'The submissive laughs of low- and high-status individuals are surprisingly similar.', 'High-status individuals can always be identified by their way of laughing.']),
      '<div class="qnum q2">Questions 32–36</div>',
      '<div class="instr">Complete the summary using the list of words, <b>A–H</b>, below.<br>Write the correct letter, <b>A–H</b>, in boxes 32–36 on your answer sheet.</div>',
      '<div class="summary"><div class="sum-title">The benefits of humour</div>',
      '<p>In one study at Australian National University, randomly chosen groups of participants were shown one of three videos, each designed to generate a different kind of %s. When all participants were then given a deliberately frustrating task to do, it was found that those who had watched the %s video persisted with the task for longer and tried harder to accomplish the task than either of the other groups.</p>' % (
          '<span class="qbox">32</span> <input class="letter" data-q="Câu 32" data-ans="F" aria-label="Câu 32" autocomplete="off" spellcheck="false" maxlength="1">',
          '<span class="qbox">33</span> <input class="letter" data-q="Câu 33" data-ans="H" aria-label="Câu 33" autocomplete="off" spellcheck="false" maxlength="1">'),
      '<p>A second study in which participants were asked to perform a particularly %s task produced similar results. According to researchers David Cheng and Lu Wang, these findings suggest that humour not only reduces %s and helps build social connections but it may also have a %s effect on the body and mind.</p>' % (
          '<span class="qbox">34</span> <input class="letter" data-q="Câu 34" data-ans="C" aria-label="Câu 34" autocomplete="off" spellcheck="false" maxlength="1">',
          '<span class="qbox">35</span> <input class="letter" data-q="Câu 35" data-ans="D" aria-label="Câu 35" autocomplete="off" spellcheck="false" maxlength="1">',
          '<span class="qbox">36</span> <input class="letter" data-q="Câu 36" data-ans="E" aria-label="Câu 36" autocomplete="off" spellcheck="false" maxlength="1">'),
      '</div>',
      lst('List of Words', [('A', 'laughter'), ('B', 'relaxing'), ('C', 'boring'), ('D', 'anxiety'), ('E', 'stimulating'), ('F', 'emotion'), ('G', 'enjoyment'), ('H', 'amusing')]),
      '<div class="qnum q2">Questions 37–40</div>',
      '<div class="instr">Do the following statements agree with the claims of the writer in Reading Passage 3?<br>In boxes 37–40 on your answer sheet, write</div>',
      '<div class="tf-key"><div><b>TRUE</b><span>if the statement agrees with the claims of the writer</span></div><div><b>FALSE</b><span>if the statement contradicts the claims of the writer</span></div><div><b>NOT GIVEN</b><span>if it is impossible to say what the writer thinks about this</span></div></div>',
      tf(37, 'NOT GIVEN', 'Participants in the Santa Cruz study were more accurate at identifying the laughs of friends than those of strangers.'),
      tf(38, 'TRUE', 'The researchers in the San Diego study were correct in their predictions regarding the behaviour of the high-status individuals.'),
      tf(39, 'FALSE', 'The participants in the Australian National University study were given a fixed amount of time to complete the task focusing on employee profiles.'),
      tf(40, 'FALSE', 'Cheng and Wang’s conclusions were in line with established notions regarding task performance.')]

parts = [
    {'label': 'Passage 1', 'passHtml': passage('p1.txt', 1, '1–13', True), 'qHtml': ''.join(q1)},
    {'label': 'Passage 2', 'passHtml': passage('p2.txt', 2, '14–26', True), 'qHtml': ''.join(q2)},
    {'label': 'Passage 3', 'passHtml': passage('p3.txt', 3, '27–40', False, subtitle=True), 'qHtml': ''.join(q3)},
]

# kiểm: đủ 40 câu, mỗi câu đúng một lần
nums = []
for p in parts:
    nums += [int(x) for x in re.findall(r'data-q="Câu (\d+)"', p['qHtml'])]
assert sorted(nums) == list(range(1, 41)), sorted(nums)

tpl = open(os.path.join(HERE, 'exam.tpl.js'), encoding='utf-8').read()
out = tpl.replace('/*PARTS*/[]', json.dumps(parts, ensure_ascii=False))
open(os.path.join(ROOT, 'js', 'exam-w5-test2.js'), 'w', encoding='utf-8').write(out)
print('ok', len(out), 'bytes,', len(nums), 'câu')
