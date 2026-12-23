/* ---------- Writing 3D · nội dung chủ đề "The Long Shower" ----------
   Tệp này chỉ có nội dung: câu hỏi, gợi ý, cụm từ, góc máy quay, đề và bài mẫu. Sửa chữ ở đây là đủ, không cần đụng tới game.
   Hình 3D của chủ đề nằm ở js/w3d/shower-scene.js. Luật chơi, thẻ câu hỏi và trang viết nằm ở js/class3d-writing.js (dùng chung cho mọi chủ đề).

   LÀM CHỦ ĐỀ MỚI (Solar panel, Candy…)
   1. Chép tệp này thành js/w3d/solar.js, đổi W3D_TOPICS.shower thành W3D_TOPICS.solar, đổi id và scene, rồi thay nội dung.
   2. Dựng hình trong js/w3d/solar-scene.js theo đúng các hàm mà shower-scene.js đang trả về.
   3. Thêm tên 'solar' vào dòng LIST ở đầu js/class3d-writing.js.

   QUY ƯỚC
   · Chữ trong game là tiếng Anh, nhãn tối đa 3 từ. hint và vi là tiếng Việt, chỉ hiện khi bấm Hint (hoặc sau khi đoán sai).
   · Thứ tự chơi: play → bước path cho em chọn đường → ways (đi hết mọi đường, đường nào trước cũng được) → then.
     Chủ đề chỉ có một đường thì bỏ bước path, bỏ ways và then, xếp hết vào play.
       pick   đoán trước, 3 hình, số 1 đứng cuối là đáp án đúng
       drag   thanh kéo từ from tới goal
       path   chọn đường đi tiếp
       run    chạy cảnh (tên trong runs)
       get    nhận cụm từ
       order  xếp hình theo đúng thứ tự (o viết theo thứ tự đúng, game tự xáo)
       link   chuỗi bị mất một mắt xích (row, chỗ trống là null), kéo đúng hình trong o vào. relay: cảnh chạy tiếp khi nối xong
       end    xong hết, sang trang viết
   · Góc máy quay: on = điểm nhìn, at = xê dịch, yaw/pitch = góc, fit = [rộng, cao] phải lọt trong khung. flat = nhìn thẳng, vật gần không bị lệch khi có thẻ bên cạnh. tall = dùng cho màn hình dọc. solo = ẩn nhân vật cho thoáng.
   · talk, yes: lời đọc lấy từ bảng talk ở dưới. talk: đọc lúc hiện câu hỏi (hoặc theo tiến độ p của cảnh) · yes: đọc khi em làm đúng. Chỉ nghe, không hiện chữ.
   · Ô trống mức Easy: [[đáp án]] hoặc [[đáp án|cách viết khác cũng đúng]]. */
window.W3D_TOPICS = window.W3D_TOPICS || {};
window.W3D_TOPICS.shower = {
  id: 'shower', v: 3, title: 'The Long Shower', scene: 'shower-scene', voice: 'shower-voice',

  /* ---- cụm từ. re: cách nhận ra em đã dùng cụm (kể cả khi chia động từ). hl: phần được tô trong câu ---- */
  phrases: {
    longer: { t: 'The longer…, the more…', say: 'The longer, the more', vi: 'Càng… thì càng…', ex: 'The longer you shower, the more water you use.',
      re: '\\bthe longer\\b[^.!?]*\\bthe more\\b', hl: ['\\bthe longer\\b', '\\bthe more\\b'] },
    discharge: { t: 'be discharged into', vi: 'bị xả ra (sông, biển)', ex: 'Dirty water can be discharged into rivers.',
      re: '\\bdischarg(?:e|es|ed|ing)\\b(?:\\s+\\w+){0,2}\\s+into\\b' },
    algae: { t: 'excessive algae growth', vi: 'tảo mọc quá mức', ex: 'This has been linked to excessive algae growth.',
      re: '\\bexcessive\\s+alga[el]\\s+growth\\b' },
    oxygen: { t: 'deplete the oxygen', vi: 'làm cạn oxy', ex: 'Dead algae deplete the oxygen in the water.',
      re: '\\bdeplet(?:e|es|ed|ing)\\s+(?:all\\s+)?(?:of\\s+)?(?:the\\s+)?(?:water\\s+of\\s+)?oxygen\\b' },
    fish: { t: 'leaving fish struggling to survive', vi: 'khiến cá phải vật lộn để sống', ex: 'The oxygen runs out, leaving fish struggling to survive.',
      re: '\\bleav(?:e|es|ing)\\s+(?:the\\s+|many\\s+)?fish\\s+struggling\\s+to\\s+survive\\b' },
    fossil: { t: 'rely heavily on fossil fuels', vi: 'phụ thuộc nhiều vào nhiên liệu hóa thạch (xăng, dầu, than)', ex: 'Ships and lorries rely heavily on fossil fuels.',
      re: '\\brel(?:y|ies|ied|ying)\\s+heavily\\s+on\\s+fossil\\s+fuels?\\b' },
    transport: { t: 'be transported from… to…', say: 'be transported from A to B', vi: 'được vận chuyển từ… đến…', ex: 'Shampoo has to be transported from the factory to our homes.',
      re: '\\btransported\\s+(?:all\\s+the\\s+way\\s+)?from\\b[^.!?]*?\\bto\\b', hl: ['\\b(?:be\\s+)?transported\\s+from\\b[^.!?]*?\\bto\\b'] },
    footprint: { t: 'carbon footprint', vi: 'dấu chân carbon: lượng khí CO2 mà một món đồ thải ra', ex: 'Every new bottle has a carbon footprint.',
      re: '\\bcarbon\\s+footprints?\\b' },
    thereby: { t: 'thereby reducing', vi: 'nhờ đó làm giảm…', ex: 'We use less shampoo, thereby reducing deliveries.',
      re: '\\bthereby\\s+(?:also\\s+)?(?:reducing|cutting|lowering|curbing)\\b' },
    curb: { t: 'curb', vi: 'hạn chế, kiềm chế', ex: 'Shorter showers can curb pollution.',
      re: '\\bcurb(?:s|ed|ing)?\\b' }
  },

  /* ---- lời đọc: [câu, vai, cảm xúc]. Giọng thu sẵn cùng cách với phòng Food (n Emma, h Heart, m George).
     Đổi câu nào thì phải thu lại câu đó (lab/3d/src/voice-w3d). Câu chưa thu thì game im lặng, không đọc bằng giọng máy. ---- */
  talk: {
    q1: ['You take a fifteen-minute shower. How much water do you use?', 'n', 'ask'],
    y1: ['Wow! A hundred and thirty-five litres!', 'n', 'wow'],
    drag1: ['Now, drag it to fifteen minutes, and watch what happens.', 'n', 'warm'],
    full: ['Look at that! More water, more bubbles, and hardly any shampoo left!', 'n', 'wow'],
    path: ['Where shall we go next? Follow the water, or follow the bottle?', 'n', 'ask'],
    toWater: ["Nice work! Now, let's follow the water.", 'n', 'joy'],
    toBottle: ["Nice work! Now, let's follow the bottle.", 'n', 'joy'],

    w1: ['The dirty water goes down the drain. What happens next?', 'n', 'ask'],
    river1: ['Down the drain it goes!', 'n', 'joy'],
    river2: ['In many places, nobody cleans it first. It flows straight into the river.', 'n', 'worry'],
    w2: ['Now there is shampoo in the river. What happens next?', 'n', 'ask'],
    algae1: ['The algae love it! They grow, and grow, until they cover the whole river.', 'n', 'wow'],
    w3: ['The river is covered in algae. What happens next?', 'n', 'ask'],
    oxy1: ['Soon, the algae die. And as they rot, the oxygen in the water runs out.', 'n', 'worry'],
    w4: ['There is almost no oxygen left. What happens to the fish?', 'n', 'ask'],
    fish1: ['Poor fish. They can hardly breathe.', 'h', 'sad'],
    fish2: ['And the dirty water keeps moving, all the way out to sea.', 'h', 'sad'],

    b1: ['How did this bottle get here? Put the pictures in order!', 'm', 'ask'],
    b1y: ["That's it! Let's follow the bottle!", 'm', 'joy'],
    fac1: ['Our bottle starts its life here, in a factory in Europe.', 'm', 'warm'],
    fac2: ['Making it takes a lot of energy. Can you see the smoke?', 'm', 'ask'],
    ship1: ['Next, it crosses the sea on a giant ship!', 'm', 'wow'],
    ship2: ['The ship burns fuel all the way, for thousands of kilometres.', 'm', 'worry'],
    lorry1: ['Then, a lorry carries it through the city.', 'm', 'warm'],
    lorry2: ['More fuel, and even more smoke.', 'm', 'worry'],
    home1: ["And finally, it's home!", 'm', 'joy'],
    co21: ['From Europe to Vietnam. What a long way!', 'm', 'wow'],
    co22: ['And look what it leaves behind. A giant carbon footprint!', 'm', 'wow'],

    l1: ['One link is missing. Can you find it?', 'n', 'ask'],
    l1y: ['Exactly! The algae grow, the oxygen runs out, and the fish die.', 'n', 'warm'],
    l2: ['And what is missing here?', 'n', 'ask'],
    l2y: ['Exactly! More shampoo means more deliveries, more fuel, and more carbon dioxide.', 'n', 'warm'],

    drag2: ["Now, let's make it a short shower. Go back to five minutes.", 'n', 'warm'],
    less: ["Much better! It doesn't fix everything, but it really helps.", 'n', 'joy'],
    end: ["Brilliant! You have all your ideas. Now, it's your turn to write!", 'n', 'joy'],
    done: ['Well done! Now, compare it with the model answer.', 'n', 'joy'],

    yes1: ["Yes, that's right!", 'n', 'joy'], yes2: ['Well done!', 'n', 'joy'], yes3: ["You've got it!", 'n', 'joy'],
    no1: ['Oh, not quite. Try again!', 'n', 'warm'], no2: ['Nearly! Have another look.', 'n', 'warm'], no3: ['Good guess, but try another one!', 'n', 'warm']
  },

  /* ---- hai chuỗi hình: hiện trên đầu lúc chơi và bên trái lúc viết. Bấm vào hình để xem lại cảnh (run) ---- */
  chains: {
    water: [
      { id: 'shower', pic: 'tank', t: 'Shower', run: 'fill' },
      { id: 'river', pic: 'river', t: 'River', run: 'river' },
      { id: 'algae', pic: 'algae', t: 'Algae', run: 'algae' },
      { id: 'oxygen', pic: 'o2less', t: 'Less oxygen', run: 'oxygen' },
      { id: 'fish', pic: 'fishbad', t: 'Fish die', run: 'fish' }
    ],
    bottle: [
      { id: 'factory', pic: 'factory', t: 'Factory', run: 'factory' },
      { id: 'ship', pic: 'ship', t: 'Ship', run: 'ship' },
      { id: 'lorry', pic: 'lorry', t: 'Lorry', run: 'lorry' },
      { id: 'home', pic: 'home', t: 'Home', run: 'home' },
      { id: 'co2', pic: 'co2', t: 'CO2', run: 'co2' }
    ]
  },

  /* ---- số đo trong màn 1: 9 lít mỗi phút ---- */
  meter: { min: 5, max: 15, rate: 9, text: function (m) { return m + ' min = ' + m * 9 + ' L'; } },

  shots: {
    bath: { on: 'tank', at: [-.03, .2, 0], yaw: .13, pitch: .16, fit: [5.65, 3.75], tall: { at: [.52, .2, 0], pitch: .18, fit: [3.55, 3.7] } },
    drag: { on: 'tank', at: [.55, .2, 0], yaw: .1, pitch: .18, fit: [5, 3.6], tall: { at: [.52, .2, 0], fit: [3.55, 3.8] } },
    choose: { on: 'tank', at: [.17, -.34, .1], yaw: .08, pitch: .4, fit: [5.35, 3.1], tall: { at: [.6, -.42, .1], fit: [3.5, 3] } },
    plug2: { solo: 1, on: 'bottle', at: [-.1, .02, 0], yaw: -.12, pitch: .16, fit: [2.9, 1.95], tall: { fit: [2.3, 2.2] } },
    plug: { solo: 1, on: 'drain', at: [.12, .62, 0], yaw: .1, pitch: .42, fit: [3.3, 2.6], tall: { fit: [2.8, 2.85] } },
    outfall: { on: 'duck', at: [1.1, -.55, 0], yaw: 0, pitch: .19, fit: [8, 4.5], tall: { at: [.9, -.7, 0], fit: [4.7, 4.7] } },
    river: { on: 'algae', at: [-.3, -.75, 0], yaw: 0, pitch: .24, fit: [8.8, 4.7], tall: { at: [-.6, -.7, 0], fit: [4.9, 4.9] } },
    sea: { on: 'duck', at: [.6, .8, 0], yaw: -.12, pitch: .2, fit: [8.6, 4.5], tall: { at: [.75, .75, 0], fit: [4.9, 5] } },
    gasp: { on: 'fish', at: [0, -.35, 0], yaw: .02, pitch: .1, fit: [6.2, 3], tall: { fit: [3.8, 3.7] } },
    under: { on: 'fish', at: [-.2, -.6, 0], yaw: 0, pitch: .12, fit: [7.8, 3.7], tall: { at: [-.5, -.5, 0], fit: [4.5, 4.3] } },
    /* đường đi của chai */
    belt: { on: 'hero', at: [.75, .72, -.3], yaw: .1, pitch: .13, fit: [6, 3.5], tall: { at: [.45, .75, -.3], fit: [3.7, 4.1] } },
    crane: { on: 'crate', at: [1.1, 1.05, -.4], yaw: .04, pitch: .13, fit: [9.4, 5], tall: { at: [.35, 1.2, -.4], fit: [5, 5.6] } },
    ship: { on: 'ship', at: [.25, 2.1, 0], yaw: .05, pitch: .15, fit: [9.4, 6], tall: { at: [-.35, 1.75, 0], fit: [5.9, 5.7] } },
    ship2: { on: 'ship', at: [.25, 2.15, 0], yaw: .05, pitch: .15, fit: [9.4, 6.1], tall: { at: [-.35, 2.1, 0], fit: [5.9, 6.4] } },
    crane2: { on: 'crate', at: [1.7, .85, -.4], yaw: -.05, pitch: .13, fit: [9.4, 5], tall: { at: [.8, 1, -.4], fit: [5.1, 5.6] } },
    lorry: { on: 'lorry', at: [.1, 1.6, -.2], yaw: .05, pitch: .13, fit: [8.6, 5.35], tall: { at: [-.05, 1.4, -.2], fit: [4.9, 5.5] } },
    door: { on: 'door', at: [-1.15, 1.2, 0], yaw: .04, pitch: .13, fit: [8, 5.45], tall: { at: [-.65, .95, 0], fit: [5, 5.4] } },
    globe: { flat: 1, on: 'earth', at: [0, .02, 0], yaw: 0, pitch: .1, fit: [3.9, 3.7], tall: { fit: [3.7, 3.7] } },
    foot: { flat: 1, on: 'earth', at: [0, .16, .4], yaw: 0, pitch: .06, fit: [4.6, 4.45], tall: { fit: [3.7, 4] } },
    less: { flat: 1, solo: 1, on: 'tank', at: [-.3, .33, 0], yaw: 0, pitch: .12, fit: [6.9, 3.75], tall: { at: [.55, -.52, 0], pitch: .34, fit: [4.3, 6.4] } }
  },

  /* ---- cảnh động. keys: máy quay theo tiến độ p từ 0 tới 1 · tags: nhãn trong cảnh · fx: tiếng · iris: chuyển cảnh bằng vòng tròn ---- */
  runs: {
    fill: { fill: [5, 15], dur: 6, keys: [Object.assign({ p: 0 }, { shot: 'drag' })], meter: 1 },
    river: { step: 1, dur: 13, iris: [.24],
      keys: [
        { p: 0, solo: 1, on: 'drain', at: [0, .62, 0], yaw: .08, pitch: 1.02, fit: [2.5, 2.35], tall: { fit: [2.15, 2.5] } },
        { p: .24, cut: 1, on: 'duck', at: [1.1, .3, 0], yaw: .04, pitch: .09, fit: [6.6, 4], tall: { at: [.7, .2, 0], fit: [3.9, 4.6] } },
        { p: .4, on: 'duck', at: [1.5, .45, 0], yaw: .03, pitch: .1, fit: [6.4, 4], tall: { at: [.9, .4, 0], fit: [4, 4.6] } },
        { p: .6, on: 'out', at: [.8, -.3, 0], yaw: .06, pitch: .16, fit: [5.6, 3.7], tall: { at: [.5, -.3, 0], fit: [3.6, 4.1] } },
        { p: .8, shot: 'outfall' }
      ],
      tags: [{ from: .36, to: .54, on: 'plant', t: 'No treatment', bad: 1 }, { from: .78, to: 1, on: 'plume', t: 'Dirty water' }],
      talk: [[.02, 'river1'], [.35, 'river2']],
      fx: [[.01, 'glug'], [.1, 'glug'], [.2, 'gulp'], [.3, 'bub'], [.45, 'bub'], [.69, 'splash']] },
    algae: { step: 2, dur: 8,
      keys: [{ p: 0, shot: 'outfall' }, { p: .22, shot: 'river' }],
      tags: [{ from: .5, to: 1, on: 'mat', t: 'Too much algae' }], talk: [[.08, 'algae1']], fx: [[.12, 'pop'], [.24, 'pop'], [.38, 'pop'], [.52, 'pop'], [.68, 'pop']] },
    oxygen: { step: 3, dur: 9, bar: 'Oxygen',
      keys: [{ p: 0, shot: 'river' }, { p: .16, shot: 'under' }],
      tags: [{ from: .04, to: .42, on: 'mat', t: 'Algae die' }, { from: .52, to: 1, on: 'bed', t: 'Oxygen runs out', bad: 1 }], talk: [[.04, 'oxy1']], fx: [[.34, 'bub'], [.5, 'bub'], [.66, 'bub'], [.9, 'low']] },
    fish: { step: 4, dur: 12, bar: 'Oxygen', barTo: .56,
      keys: [
        { p: 0, shot: 'under' },
        { p: .1, shot: 'gasp' },
        { p: .54, on: 'duck', at: [.9, -.35, 0], yaw: -.14, pitch: .26, fit: [8, 4.4], tall: { at: [.4, -.4, 0], fit: [4.6, 4.7] } },
        { p: .8, shot: 'sea' }
      ],
      tags: [{ from: .16, to: .46, on: 'fish', t: 'No air', bad: 1 }, { from: .74, to: 1, on: 'sea', t: 'Out to sea' }], talk: [[.1, 'fish1'], [.55, 'fish2']], fx: [[.12, 'bub'], [.3, 'low'], [.62, 'wave'], [.86, 'wave']] },

    factory: { step: 11, dur: 11,
      keys: [{ p: 0, shot: 'belt' }, { p: .76, shot: 'crane' }],
      tags: [{ from: .04, to: .4, on: 'stack', t: 'Factory', up: 60 }, { from: .5, to: 1, on: 'co2', t: 'Smoke rises', up: -260 }],
      talk: [[.02, 'fac1'], [.47, 'fac2']],
      fx: [[.02, 'belt'], [.19, 'fill'], [.42, 'press'], [.6, 'press'], [.86, 'hop'], [.93, 'thud']] },
    ship: { step: 12, dur: 12,
      keys: [{ p: 0, shot: 'crane' }, { p: .3, shot: 'ship' }],
      tags: [{ from: .36, to: .62, on: 'ship', t: 'By ship', up: 330 }, { from: .66, to: 1, on: 'funnel', t: 'Burning fuel', bad: 1, up: -190 }],
      talk: [[.28, 'ship1'], [.62, 'ship2']],
      fx: [[.02, 'crane'], [.29, 'thud'], [.34, 'horn'], [.45, 'wave'], [.68, 'wave'], [.86, 'horn']] },
    lorry: { step: 13, dur: 11,
      keys: [{ p: 0, shot: 'crane2' }, { p: .26, shot: 'lorry' }],
      tags: [{ from: .34, to: .6, on: 'lorry', t: 'By lorry', up: 260 }, { from: .64, to: 1, on: 'pipe', t: 'Burning fuel', bad: 1, up: -170 }],
      talk: [[.25, 'lorry1'], [.62, 'lorry2']],
      fx: [[.01, 'crane'], [.27, 'thud'], [.31, 'engine'], [.55, 'engine'], [.78, 'beep']] },
    home: { step: 14, dur: 9,
      keys: [{ p: 0, shot: 'lorry' }, { p: .26, shot: 'door' }],
      tags: [{ from: .6, to: 1, on: 'house', t: 'Home at last', up: -60 }], talk: [[.55, 'home1']], fx: [[.04, 'engine'], [.42, 'hop'], [.59, 'thud'], [.68, 'hop'], [.83, 'bell']] },
    co2: { step: 15, dur: 11,
      keys: [{ p: 0, cut: 1, shot: 'globe' }, { p: .6, shot: 'foot' }],
      tags: [{ from: .03, to: .5, on: 'eu', t: 'Europe', up: -130 }, { from: .22, to: .6, on: 'vn', t: 'Vietnam', up: -150 }], talk: [[.03, 'co21'], [.6, 'co22']], fx: [[.05, 'horn'], [.3, 'wave'], [.5, 'horn'], [.64, 'swirl'], [.82, 'foot']] },

    less: { step: 20, fill: [15, 5], dur: 6, keys: [{ p: 0, shot: 'less' }], meter: 1, tags: [{ on: 'mriver', t: 'River', from: 0, to: 1, up: 250 }] },

    /* chạy lại thật nhanh khi nối xong mắt xích ở màn 4 */
    relay1: { dur: 7.5, hop: [[0, 2, .1, 1, 'river'], [.34, 3, .1, 1, 'under'], [.68, 4, .06, .5, 'gasp']], fx: [[.05, 'pop'], [.2, 'pop'], [.4, 'bub'], [.62, 'low'], [.74, 'bub']] },
    relay2: { dur: 7.5, hop: [[0, 12, .6, .98, 'ship2'], [.4, 13, .32, 1, 'lorry'], [.72, 15, .62, 1, 'foot']], fx: [[.03, 'horn'], [.42, 'engine'], [.76, 'swirl'], [.9, 'foot']] }
  },

  play: [
    /* ===== MÀN 1: THE SHOWER ===== */
    { k: 'pick', talk: 'q1', yes: 'y1', part: 'The Shower', shot: 'bath', q: '15 minutes: how much water?', hint: 'Vòi sen chảy 9 lít mỗi phút. Tắm 5 phút hết 45 lít. Vậy 15 phút hết bao nhiêu?',
      o: [['tank45', '45 litres'], ['tank90', '90 litres'], ['tank135', '135 litres', 1]] },
    { k: 'drag', talk: 'drag1', yes: 'full', part: 'The Shower', shot: 'drag', q: 'Drag to 15 minutes', hint: 'Kéo nút tròn sang phải. Nhìn bể nước, chai dầu gội và bọt thay đổi nhé.', goal: 15, done: 'shower' },
    { k: 'get', shot: 'bath', id: 'longer' },
    { k: 'path', talk: 'path', then: { water: 'toWater', bottle: 'toBottle' }, part: 'The Shower', shot: 'choose', step: 0, q: 'Where next?', hint: 'Chạm lỗ thoát nước để đi theo dòng nước, hoặc chạm chai dầu gội để xem chai từ đâu tới. Em sẽ đi hết cả hai đường.',
      o: [{ on: 'drain', pic: 'drain', t: 'The drain', way: 'water' }, { on: 'bottle', pic: 'bottle', t: 'The bottle', way: 'bottle' }] }
  ],

  ways: {
    /* ===== MÀN 2: FOLLOW THE WATER ===== */
    water: [
      { k: 'pick', talk: 'w1', part: 'Follow the Water', n: '1/4', shot: 'plug', q: 'What happens next?', hint: 'Nhiều nơi chưa có nhà máy xử lý nước thải. Nước từ ống cống sẽ chảy thẳng ra đâu?',
        o: [['sky', 'Into the sky'], ['river', 'Into the river', 1], ['garden', 'Into the garden']] },
      { k: 'run', run: 'river', done: 'river' },
      { k: 'get', id: 'discharge' },
      { k: 'pick', talk: 'w2', part: 'Follow the Water', n: '2/4', shot: 'outfall', q: 'What happens next?', hint: 'Xà phòng và dầu gội có chất giống như phân bón. Thứ gì màu xanh dưới nước sẽ mọc rất nhanh?',
        o: [['algae', 'Algae grow', 1], ['ice', 'Water freezes'], ['dry', 'River dries up']] },
      { k: 'run', run: 'algae', done: 'algae' },
      { k: 'get', id: 'algae' },
      { k: 'pick', talk: 'w3', part: 'Follow the Water', n: '3/4', shot: 'river', q: 'What happens next?', hint: 'Tảo mọc dày rồi chết và phân hủy. Lúc phân hủy, chúng dùng hết thứ gì trong nước?',
        o: [['o2more', 'More oxygen'], ['clean', 'Cleaner water'], ['o2less', 'Less oxygen', 1]] },
      { k: 'run', run: 'oxygen', done: 'oxygen' },
      { k: 'get', id: 'oxygen' },
      { k: 'pick', talk: 'w4', part: 'Follow the Water', n: '4/4', shot: 'under', q: 'What happens next?', hint: 'Cá cũng cần oxy để thở. Nước hết oxy thì cá sẽ ra sao?',
        o: [['fishmore', 'More fish'], ['fishbad', 'Fish die', 1], ['fishbig', 'Bigger fish']] },
      { k: 'run', run: 'fish', done: 'fish' },
      { k: 'get', shot: 'gasp', id: 'fish' }
    ],
    /* ===== MÀN 3: FOLLOW THE BOTTLE ===== */
    bottle: [
      { k: 'order', talk: 'b1', yes: 'b1y', part: 'Follow the Bottle', shot: 'plug2', q: 'How did this bottle get here?', hint: 'Chai được làm ra ở đâu? Từ châu Âu sang Việt Nam phải qua biển. Rồi xe nào chở từ cảng về tận nhà?',
        o: [['factory', 'Factory'], ['ship', 'Ship'], ['lorry', 'Lorry'], ['home', 'Home']] },
      { k: 'run', run: 'factory', done: 'factory' },
      { k: 'run', run: 'ship', done: 'ship' },
      { k: 'get', shot: 'ship', id: 'fossil' },
      { k: 'run', run: 'lorry', done: 'lorry' },
      { k: 'run', run: 'home', done: 'home' },
      { k: 'get', shot: 'door', id: 'transport' },
      { k: 'run', run: 'co2', done: 'co2' },
      { k: 'get', shot: 'foot', id: 'footprint' }
    ]
  },

  then: [
    /* ===== MÀN 4: THE MISSING LINK ===== */
    { k: 'link', talk: 'l1', yes: 'l1y', part: 'The Missing Link', n: '1/2', step: 2, p: .1, shot: 'river', q: 'What is missing?', hint: 'Dầu gội giống như phân bón cho cây dưới nước. Thứ gì mọc dày rồi lấy hết oxy?',
      row: [['bottle', 'Shampoo'], ['river', 'River'], null, ['o2less', 'Less oxygen'], ['fishbad', 'Fish die']], o: [['clean', 'Cleaner water'], ['algae', 'Algae grow', 1], ['fishmore', 'More fish']], relay: 'relay1' },
    { k: 'link', talk: 'l2', yes: 'l2y', part: 'The Missing Link', n: '2/2', step: 12, p: .6, shot: 'ship2', q: 'What is missing?', hint: 'Dùng nhiều dầu gội thì phải mua thêm chai mới. Chai mới tới tay mình bằng cách nào?',
      row: [['tank135', 'Long shower'], ['bottles', 'More shampoo'], null, ['fuel', 'More fuel'], ['co2', 'More CO2']], o: [['trees', 'More trees'], ['rain', 'More rain'], ['trucks', 'More deliveries', 1]], relay: 'relay2' },

    /* ===== MÀN 5: SHORTER SHOWER ===== */
    { k: 'drag', talk: 'drag2', yes: 'less', part: 'Shorter Shower', step: 20, shot: 'less', q: 'Drag back to 5 minutes', hint: 'Kéo nút tròn về số 5. Nhìn nước sông, tảo và đám khói CO2 xem có hết hẳn không nhé.', from: 15, goal: 5,
      tags: [{ on: 'mriver', t: 'River', up: 250 }] },
    { k: 'get', step: 20, shot: 'less', id: 'thereby' },
    { k: 'get', step: 20, shot: 'less', id: 'curb' },
    { k: 'end', talk: 'end', step: 20, shot: 'less', q: 'You have your ideas!', go: 'Write' }
  ],

  /* ===== TRANG VIẾT ===== */
  write: {
    /* hình trong trang viết không nằm trong chuỗi: bấm vào thì xem cảnh nào */
    watch: { sea: 'fish', bottle: 'factory', globe: 'co2', tank45: 'less', less: 'less' },
    task: 'The increasing amount of time people spend in the shower is putting a strain on the environment. Some people think that the best way to deal with this problem is to encourage people to take shorter showers. To what extent do you agree or disagree?',
    bodies: [
      { id: 'b1', t: 'Body 1', chain: 'water', use: ['curb', 'longer', 'discharge', 'algae', 'oxygen', 'fish'],
        parts: [
          { t: 'Topic sentence', pics: ['tank'], ask: 'Why shorter showers?', vi: 'Nêu ý chính: tắm ngắn hơn thì ít nước bẩn ra biển hơn.', use: ['curb'],
            easy: 'Shorter showers would [[curb]] the amount of dirty water that reaches the ocean.',
            model: 'The most compelling reason is that shorter showers would curb the amount of contaminated water entering the ocean.' },
          { t: 'Supporting', pics: ['bottle', 'river'], ask: 'How does it happen?', vi: 'Giải thích: tắm càng lâu thì càng tốn dầu gội, tất cả trôi xuống cống rồi ra sông.', use: ['longer', 'discharge'],
            easy: '[[The longer]] people stay in the shower, [[the more]] shampoo they use, and in places without a treatment system, this dirty water can [[be discharged into|be discharged directly into]] rivers.',
            model: 'The longer people stay in the shower, the more shampoo and shower gel they tend to use, all of which is washed down the drain and, in areas lacking proper treatment systems, discharged directly into rivers.' },
          { t: 'Example', pics: ['algae'], ask: 'Where does it happen?', vi: 'Ví dụ thật: sông Sài Gòn. Nước thải sinh hoạt chưa xử lý làm tảo mọc dày.', use: ['algae'],
            easy: 'In the Saigon River, for instance, untreated waste water has been linked to [[excessive algae growth]].',
            model: 'Perhaps the best example of this would be the Saigon River, where untreated household waste water has been linked to excessive algae growth.' },
          { t: 'Result', pics: ['o2less', 'fishbad'], ask: 'What is the result?', vi: 'Kết quả: tảo chết, nước hết oxy, cá khó sống, phần nước bẩn còn lại trôi ra biển.', use: ['oxygen', 'fish'],
            easy: 'When the algae die, they rot and [[deplete the oxygen]] in the water, [[leaving fish struggling to survive]].',
            model: 'When these algae die and decompose, they deplete the oxygen in the water, leaving fish struggling to survive, while the remaining pollution is eventually carried out to sea.' },
          { t: 'Concluding', pics: ['sea'], ask: 'So what?', vi: 'Chốt lại: một thói quen nhỏ mỗi ngày có thể gây hại cho cả hệ sinh thái.', use: [],
            easy: 'Therefore, a daily habit that looks harmless can damage a whole ecosystem.',
            model: 'Therefore, what seems to be a harmless daily habit can have far-reaching consequences for entire ecosystems.' }
        ] },
      { id: 'b2', t: 'Body 2', chain: 'bottle', use: ['footprint', 'transport', 'fossil', 'thereby'],
        parts: [
          { t: 'Topic sentence', pics: ['co2'], ask: 'What else would it reduce?', vi: 'Nêu ý chính: tắm ngắn hơn còn giúp giảm dấu chân carbon của những món đồ mình dùng khi tắm.', use: ['footprint'],
            easy: 'Shorter showers would also reduce the [[carbon footprint]] of the products we use in them.',
            model: 'Shorter showers would also help to reduce the carbon footprint of the products we use in them.' },
          { t: 'Supporting', pics: ['factory', 'ship'], ask: 'How does the bottle reach us?', vi: 'Giải thích: chai nào cũng phải chở từ nhà máy tới cửa hàng, và việc chở hàng tốn rất nhiều xăng dầu.', use: ['transport', 'fossil'],
            easy: 'Every bottle of shampoo has to [[be transported from]] the factory [[to]] the shops, a process that [[relies heavily on fossil fuels]].',
            model: 'Before reaching consumers, every bottle of shampoo has to be transported from the factory to warehouses and shops, a process that relies heavily on fossil fuels.' },
          { t: 'Example', pics: ['globe'], ask: 'Can you give an example?', vi: 'Ví dụ: một chai từ châu Âu về Việt Nam đi hàng nghìn cây số bằng tàu và xe tải, chặng nào cũng thải CO2.', use: [],
            easy: 'For instance, a bottle from Europe travels thousands of kilometres to Vietnam by ship and lorry, and carbon dioxide is released at every stage.',
            model: 'For instance, a bottle imported into Vietnam from Europe travels thousands of kilometres by ship and lorry, with carbon dioxide being emitted at every stage of the journey.' },
          { t: 'Result', pics: ['tank45', 'lorry'], ask: 'What if showers were shorter?', vi: 'Kết quả: tắm ít thời gian hơn thì tốn ít dầu gội hơn, nhờ đó bớt phải chở hàng và bớt đốt xăng dầu.', use: ['thereby'],
            easy: 'If people spent less time in the shower, they would use less shampoo, [[thereby reducing]] the demand for new deliveries.',
            model: 'Were people to spend less time in the shower, they would use less shampoo, thereby reducing the demand for new deliveries and the fuel they require.' },
          { t: 'Concluding', pics: ['less'], ask: 'So what?', vi: 'Chốt lại: tắm ngắn không chỉ tiết kiệm nước mà còn giảm khí thải.', use: [],
            easy: 'In short, a shorter shower not only saves water but also cuts carbon emissions.',
            model: 'Not only does a shorter shower save water, but it also cuts emissions generated long before the tap is turned on.' }
        ] }
    ],
    /* Lời nhờ góp ý, chỉ dùng khi máy không gọi được phần sửa bài có sẵn của web. Chỉ ngữ pháp và từ vựng, không cho band. */
    ask: 'You are an IELTS Writing teacher for a Vietnamese student. Below is one body paragraph for an IELTS Writing Task 2 question. Give feedback ONLY on grammar and vocabulary. List each mistake, explain it briefly in Vietnamese, and show the correction. Then suggest up to 3 better word choices. Do NOT give a band score and do NOT rewrite the whole paragraph.'
  }
};
