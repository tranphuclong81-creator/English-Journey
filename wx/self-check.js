/* Tự chấm bài Writing Task 1 (process) — chạy hoàn toàn trên máy, không cần mạng.
   1) Nội dung so với hình: bài có nhắc đủ các bước trong hình, đúng thứ tự, có mở bài / overview / từ nối / bị động không.
   2) Ngữ pháp: dùng chung bộ chấm của Grammar Practice (window.GPG.generic) + vài lỗi hay gặp ở bài process.
   Dùng: WXCHK.mount(hostEl, {lesson:'weather'|'rain'|'bamboo'|'brick', getText:function(){return '...';}}) */
(function(root){
'use strict';
var LES={
 weather:{min:3,steps:'four stages',ideas:[
  {k:'satellite',g:1,l:'🛰️ satellite (vệ tinh) chụp ảnh',a:[/satellite/],h:'First, a satellite takes pictures of the weather…'},
  {k:'radar',g:1,l:'📡 radar phát hiện mưa',a:[/radar/],h:'At the same time, a radar station detects rain…'},
  {k:'buoy',g:1,l:'🛟 buoy (phao) ghi điều kiện trên biển',a:[/buoy/],h:'Meanwhile, a drifting buoy records the conditions at sea…'},
  {k:'chart',g:1,l:'🗺️ synoptic chart (bản đồ khí tượng)',a:[/synoptic|weather chart|chart/],h:'…the data is used to produce a synoptic chart.'},
  {k:'analysis',g:2,l:'🔍 thông tin được phân tích',a:[/analy[sz]|forecasters?|examin|studied|study/],h:'Next, the information is analysed by forecasters…'},
  {k:'computer',g:3,l:'💻 kết quả gửi vào máy tính',a:[/computer/],h:'Then, all the results are sent to a computer.'},
  {k:'prepare',g:3,l:'📝 bản tin được chuẩn bị',a:[/prepar|bulletin|compil/],h:'After that, the broadcast is prepared…'},
  {k:'tv',g:4,l:'📺 phát trên TV (newsreader)',a:[/\btv\b|television|newsreader|presenter/],h:'…by a TV newsreader'},
  {k:'radio',g:4,l:'📻 phát trên radio',a:[/radio/],h:'…on the radio'},
  {k:'phone',g:4,l:'☎️ thông báo ghi âm qua điện thoại',a:[/phone|telephone|recorded (announcement|message)/],h:'…and as a recorded announcement by telephone.'}]},
 rain:{min:3,steps:'seven stages',ideas:[
  {k:'moist',g:1,l:'🌬️ gió ẩm (moist winds) từ biển',a:[/moist|humid|damp|wet wind/],h:'First, moist winds blow from the sea…'},
  {k:'coast',g:1,l:'🏖️ gió đến gần bờ biển (the coast)',a:[/coast/],h:'…and approach the coast.'},
  {k:'push',g:2,l:'⛰️ gió bị đẩy lên cao',a:[/(push|forc|driv|lift)\w* (up|upward)|upward|rise|rises|rising/],h:'Then, the winds are pushed upwards by the mountains.'},
  {k:'cool',g:3,l:'🌡️ không khí lạnh đi',a:[/cool|colder|temperature (drops|falls|decreases)/],h:'As the air rises, it cools down.'},
  {k:'cloud',g:4,l:'☁️ mây hình thành (clouds form)',a:[/cloud/],h:'As a result, clouds form near the top.'},
  {k:'rain',g:5,l:'🌧️ mưa rơi (rain falls)',a:[/rain(s|fall)? (falls?|fell)|\brain\b.*\bfall|precipitation|rain is|it rains|rainfall/],h:'Next, rain falls on the windward side.'},
  {k:'windward',g:5,l:'🌲 sườn đón gió (windward side)',a:[/windward|sea side|side (facing|near) the (sea|coast)/],h:'…on the windward side of the mountains.'},
  {k:'dry',g:6,l:'🏔️ không khí khô đi qua núi',a:[/\bdry\b/],h:'After that, the dry air continues over the mountains…'},
  {k:'leeward',g:6,l:'⬇️ xuống sườn khuất gió (leeward side)',a:[/leeward|other side|far side|opposite side|down the/],h:'…and down the leeward side.'},
  {k:'inland',g:7,l:'🏜️ gió khô đến vùng trong đất liền',a:[/inland/],h:'Finally, the dry winds reach inland areas…'},
  {k:'desert',g:7,l:'🌵 sa mạc bóng mưa hình thành',a:[/desert/],h:'…where a rain-shadow desert forms.'}]},
 bamboo:{min:5,steps:'nine stages',ideas:[
  {k:'plant',g:1,l:'🌱 trồng tre vào mùa xuân',a:[/plant/,/spring/],h:'First, bamboo is planted in spring.'},
  {k:'harvest',g:2,l:'🍂 thu hoạch vào mùa thu',a:[/harvest|gather|collect|cut down/,/autumn|fall\b/],h:'Then, in autumn, it is harvested.'},
  {k:'strips',g:3,l:'🔪 thân tre cắt thành dải',a:[/strip|slice|split|cut/],h:'Next, the stems are cut into strips.'},
  {k:'crush',g:4,l:'⚙️ nghiền thành bột lỏng (pulp)',a:[/crush|grind|mill|pulp/],h:'After that, the strips are crushed to produce liquid pulp.'},
  {k:'filter',g:5,l:'🧪 lọc lấy sợi dài (filtered)',a:[/filter|separat|sieve|strain/],h:'The pulp is then filtered to separate the long fibres.'},
  {k:'soften',g:6,l:'💧 làm mềm bằng nước và amine oxide',a:[/soften|amine|chemical/],h:'Next, the fibres are softened by adding water and amine oxide.'},
  {k:'spin',g:7,l:'🧵 kéo thành sợi chỉ (yarn)',a:[/spun|spin|yarn|thread/],h:'The softened fibres are then spun into yarn.'},
  {k:'weave',g:8,l:'🧶 dệt thành vải',a:[/weav|woven|loom|(made|turned|made up) into (a )?(fabric|cloth)/],h:'Subsequently, the yarn is woven into fabric.'},
  {k:'clothes',g:9,l:'👕 may thành quần áo',a:[/clothes|clothing|garment|t-?shirt|dress|trousers/],h:'Finally, the fabric is made into clothes.'}]},
 ketchup:{min:6,steps:'fifteen stages',ideas:[
  {k:'pick',g:1,l:'🧺 hái cà chua (picked)',a:[/pick|harvest|gather|collect/],h:'First, the tomatoes are picked.'},
  {k:'sort',g:2,l:'🔍 chọn lọc / phân loại',a:[/sort|select|separat|choose|grade/],h:'Next, they are sorted.'},
  {k:'factory',g:3,l:'🚚 chở đến nhà máy (factory)',a:[/factory/],h:'They are sent to the factory.'},
  {k:'remove',g:4,l:'🔪 bỏ cuống, hạt, vỏ',a:[/remov|stem|seed|skin|peel/],h:'The stems, seeds and skins are removed.'},
  {k:'container',g:5,l:'🪣 cho vào thùng chứa lớn',a:[/container|bucket|vat|tub|drum/],h:'The tomatoes are put in a large container.'},
  {k:'crush',g:6,l:'⚙️ nghiền nát',a:[/crush|mash|grind|blend|squash|pulp/],h:'They are crushed.'},
  {k:'add',g:7,l:'🧂 thêm đường, giấm, muối',a:[/sugar/,/vinegar/,/salt/],h:'Sugar, vinegar and salt are added.'},
  {k:'boil',g:8,l:'🔥 đun sôi',a:[/boil|cook|heat/],h:'The mixture is boiled.'},
  {k:'leave',g:9,l:'⏳ để yên 2 giờ',a:[/left|leave|rest|stand|(two|2) hours/],h:'It is left for two hours.'},
  {k:'bottle',g:10,l:'🍾 rót vào chai',a:[/bottle|pour/],h:'The sauce is poured into bottles.'},
  {k:'label',g:11,l:'🏷️ dán nhãn',a:[/label/],h:'The bottles are labelled.'},
  {k:'quality',g:12,l:'✅ kiểm tra chất lượng',a:[/quality|check|inspect|test/],h:'Quality is checked.'},
  {k:'pack',g:13,l:'📦 đóng thùng',a:[/pack|box|carton|crate/],h:'They are packed into boxes.'},
  {k:'supermarket',g:14,l:'🏪 giao đến siêu thị',a:[/supermarket|shop|store|retail/],h:'They are delivered to supermarkets.'},
  {k:'eat',g:15,l:'🍔 ăn cùng hamburger, khoai tây chiên',a:[/eat|eaten|hamburger|burger|fries|consum/],h:'Finally, it is eaten with hamburgers and fries.'}]},
 hydro:{min:4,steps:'nine stages',first:true,ideas:[
  {k:'river',g:1,l:'🏞️ nước sông chảy vào hồ chứa cao (reservoir)',a:[/river|reservoir/],h:'First, water from a river flows into a high-level reservoir.'},
  {k:'intake',g:2,l:'🚪 ban ngày cửa lấy nước (intake) được mở',a:[/intake|gate/],h:'During the day, the intake is opened.'},
  {k:'pipe',g:3,l:'⬇️ nước chảy xuống ống đến trạm',a:[/pipe|flows? down|downhill|power station/],h:'The water flows down a pipe to the power station.'},
  {k:'turbine',g:4,l:'🌀 nước làm tua-bin quay',a:[/turbine/],h:'The flowing water spins a turbine.'},
  {k:'generator',g:5,l:'⚡ máy phát tạo ra điện',a:[/generator|electricity|generate/],h:'The turbine drives a generator, and electricity is produced.'},
  {k:'grid',g:6,l:'🔌 điện truyền qua đường dây đến lưới quốc gia',a:[/grid|power lines?|transmit/],h:'The electricity is transmitted through power lines to the national grid.'},
  {k:'night',g:7,l:'🌙 ban đêm cửa lấy nước được đóng',a:[/night/],h:'At night, the intake is closed.'},
  {k:'reverse',g:8,l:'🔄 tua-bin đảo chiều (reversible)',a:[/revers|switch|backwards|opposite/],h:'The reversible turbines are then used to pump water.'},
  {k:'pump',g:9,l:'⬆️ nước được bơm trở lại hồ cao',a:[/pump/],h:'Water is pumped back into the high-level reservoir.'}]},
 sand:{min:5,steps:'nine stages',ideas:[
  {k:'pour',g:1,l:'💧 nước chưa xử lý được đổ vào thùng (untreated water, poured)',a:[/untreated|poured|pour/],h:'First, untreated water is poured into a container at the top.'},
  {k:'tap',g:2,l:'🚰 nước chảy qua vòi vào bộ lọc cát (tap)',a:[/\btap\b/],h:'The water then flows through a tap into the sand filter.'},
  {k:'inlet',g:3,l:'📥 nước vào bộ lọc qua miệng inlet',a:[/inlet|enters?|entering/],h:'It enters the filter through an inlet at the top.'},
  {k:'sand',g:4,l:'🏖️ đi qua lớp cát, giữ lại bụi bẩn (layer of sand, traps dirt)',a:[/\bsand\b/],h:'Next, the water passes down through a layer of sand, which traps dirt.'},
  {k:'stones',g:5,l:'🪨 đi qua lớp sỏi nhỏ (tiny stones)',a:[/stones?|gravel|pebbles?/],h:'After that, it moves through a layer of tiny stones.'},
  {k:'holes',g:6,l:'🕳️ được gom bởi ống có lỗ (pipe with holes, collected)',a:[/holes?|collected|perforated/],h:'The water is then collected by a pipe with holes at the bottom.'},
  {k:'outlet',g:7,l:'➡️ rời bộ lọc qua ống xả (outlet pipe)',a:[/outlet pipe|leaves|exits?|flows out/],h:'It leaves the filter through an outlet pipe.'},
  {k:'storage',g:8,l:'🛢️ ống dẫn nước đã lọc đến thùng chứa (storage container)',a:[/storage|stored|carries|carried/],h:'A pipe carries the filtered water to a storage container.'},
  {k:'bucket',g:9,l:'🪣 lấy nước qua vòi vào xô (outlet tap, bucket)',a:[/bucket|outlet tap/],h:'Finally, the water is taken through an outlet tap into a bucket.'}]},
 plastic:{min:5,steps:'nine stages',ideas:[
  {k:'shop',g:1,l:'🏪 sản phẩm nhựa được bán ở cửa hàng (sold in shops)',a:[/\bshops?\b|\bsold\b|\bstores?\b/],h:'First, plastic products are sold in shops.'},
  {k:'buy',g:2,l:'🛒 người tiêu dùng mua và dùng (bought and used)',a:[/bought|\bbuy|purchas/,/\bused?\b|consum/],h:'These products are then bought and used by consumers.'},
  {k:'rubbish',g:3,l:'🗑️ túi nilon và rác bị vứt đi (bags and rubbish, thrown away)',a:[/rubbish|\bbags?\b|thrown|discard|waste/],h:'After use, plastic bags and other rubbish are thrown away.'},
  {k:'landfill',g:4,l:'🏔️ rác nằm ở bãi chôn rác (landfill)',a:[/landfill|buried|dump/],h:'This waste ends up in landfill, where it is buried.'},
  {k:'collect',g:5,l:'♻️ chai nhựa được thu gom (bottles, collected)',a:[/collect|gathered/],h:'Meanwhile, the used plastic bottles are collected.'},
  {k:'sort',g:6,l:'🏭 được phân loại ở nhà phân loại (sorting house, sorted)',a:[/sort/],h:'Next, they are taken to a sorting house, where they are sorted.'},
  {k:'transport',g:7,l:'🚚 chở bằng xe tải đến nhà máy (transported by lorry)',a:[/transport|lorr|truck|driven|deliver|carried/],h:'After that, the sorted plastic is transported by lorry to a processing plant.'},
  {k:'process',g:8,l:'⚙️ được xử lý, nung chảy thành sản phẩm mới (processed, melted)',a:[/process|melt|made into|turned into|recycled into/],h:'At the plant, the plastic is processed: it is melted and made into new products.'},
  {k:'back',g:9,l:'📦 sản phẩm mới quay lại cửa hàng, vòng tuần hoàn bắt đầu lại (back to shops, cycle)',a:[/back to|return|cycle|again/],h:'Finally, the new products are delivered back to shops, and the cycle begins again.'}]},
 ethanol:{min:5,steps:'nine stages',ideas:[
  {k:'grow',g:1,l:'🌳 cây lớn lên nhờ ánh nắng và CO₂ (grow, sunlight, carbon dioxide)',a:[/\bgrow|\bgrew/,/sun|carbon|co[2₂]|energy/],h:'First, plants and trees grow using energy from sunlight and carbon dioxide.'},
  {k:'harvest',g:2,l:'🚜 cây được thu hoạch (harvested)',a:[/harvest/],h:'Once they are fully grown, the plants are harvested.'},
  {k:'pre',g:3,l:'⚙️ cây được sơ chế (pre-processed)',a:[/pre-?process/],h:'Next, the harvested plants are pre-processed, where they are cut into small pieces.'},
  {k:'cellulose',g:4,l:'🪵 tạo ra cellulose (cellulose)',a:[/cellulose/],h:'This produces cellulose, the fibrous material in plants.'},
  {k:'process',g:5,l:'🏭 cellulose được xử lý (processed)',a:[/(?:^|[^a-z-])process(ed|ing)?\b/],h:'After that, the cellulose is processed in a factory.'},
  {k:'sugar',g:6,l:'🍬 biến thành đường (converted into sugar)',a:[/sugar/],h:'During this stage, it is converted into sugar.'},
  {k:'microbes',g:7,l:'🦠 thêm vi khuẩn để lên men (microbes added, ferment)',a:[/microbe|bacteria|yeast|ferment/],h:'Microbes are then added to the sugar in order to ferment it.'},
  {k:'ethanol',g:8,l:'⛽ tạo ra ethanol (ethanol is produced)',a:[/ethanol|biofuel/],h:'As a result, ethanol, a type of biofuel, is produced.'},
  {k:'fuel',g:9,l:'🚗 làm nhiên liệu cho xe, thải CO₂, vòng lặp lại (fuel, release CO₂, cycle)',a:[/fuel|\bcars?\b|vehicle|plane|lorr|truck/,/carbon|co[2₂]|releas|emit|cycle|again/],h:'Finally, ethanol is used as fuel for cars, lorries and planes, which release carbon dioxide, and the cycle begins again.'}]},
 coconut:{min:6,steps:'eleven stages',ideas:[
  {k:'harvest',g:1,l:'🌴 dừa chín được thu hoạch (harvested)',a:[/harvest|picked|gather/],h:'First, ripe coconuts are harvested from palm trees.'},
  {k:'dehusk',g:2,l:'🥥 bóc vỏ xơ (dehusked / husks removed)',a:[/husk/],h:'Next, the coconuts are dehusked to remove the outer layer.'},
  {k:'grate',g:3,l:'⚙️ cơm dừa được nạo (grated)',a:[/grat(ed|ing|er)|shred/],h:'The coconut flesh is then grated by a machine.'},
  {k:'weigh',g:4,l:'⚖️ dừa nạo được cân (weighed)',a:[/weigh/],h:'The grated coconut is then weighed.'},
  {k:'dry',g:5,l:'☀️ phơi khô dưới nắng (dried in the sun)',a:[/dried|drying|\bdry\b|in the sun|sunlight/],h:'After that, it is dried in the sun.'},
  {k:'press',g:6,l:'🔨 ép bằng máy ép thủy lực (hydraulic press)',a:[/pressed|pressing|hydraulic|\bpress\b/],h:'Next, it is pressed in a hydraulic press.'},
  {k:'extract',g:7,l:'🧪 dầu được chiết xuất, hứng vào bình (extracted, collected)',a:[/extract|collected|container|beaker/],h:'The oil is then extracted and collected in a container.'},
  {k:'clarify',g:8,l:'🍲 đun để làm trong, loại tạp chất (clarified, impurities)',a:[/clarif|impurit|heated|boiled|\bpot\b/],h:'The oil is clarified in a pot, which removes impurities.'},
  {k:'filter',g:9,l:'🧴 dầu được lọc dưới áp suất (filtered)',a:[/filter|funnel/],h:'Then, the oil is filtered under pressure.'},
  {k:'package',g:10,l:'🍶 đóng gói vào chai và hũ (packaged)',a:[/packag|bottl|\bjars?\b/],h:'After that, the oil is packaged in bottles and jars.'},
  {k:'ship',g:11,l:'🚚 vận chuyển trong thùng gỗ (shipped in crates)',a:[/ship|crate|transport|deliver/],h:'Finally, the packaged oil is shipped in wooden crates.'}]},
 brick:{min:5,steps:'ten stages',nums:true,ideas:[
  {k:'dig',g:1,l:'🚜 đào đất sét (clay)',a:[/dig|dug|excavat|extract/,/clay/],h:'First, clay is dug up from the ground.'},
  {k:'grid',g:2,l:'⚙️ lọc qua lưới kim loại / cán (roller)',a:[/grid|roller|crush|ground|rolled|screen/],h:'Next, it is passed through a metal grid and rollers.'},
  {k:'sand',g:3,l:'💧 trộn cát (sand) và nước (water)',a:[/sand/,/water/],h:'Then, sand and water are added.'},
  {k:'cut',g:4,l:'✂️ cắt / đúc thành viên gạch',a:[/cut|mould|mold|wire|shaped|shape/],h:'After that, the clay is cut or moulded into bricks.'},
  {k:'dry',g:5,l:'☀️ sấy khô trong lò sấy',a:[/\bdr(y|ied|yed|ying)\b|drying oven/],h:'The bricks are then dried in a drying oven for 24 to 48 hours.'},
  {k:'kiln1',g:6,l:'🔥 nung ở lò thứ nhất (khoảng 200–980°C)',a:[/kiln|fired|heated|oven/],h:'Next, they are heated in a kiln…'},
  {k:'kiln2',g:7,l:'🌡️ nung ở lò thứ hai, nhiệt độ cao hơn (đến 1300°C)',a:[/second|another|higher|1,?300|870|hotter/],h:'…and then fired in a second, hotter kiln.'},
  {k:'cool',g:8,l:'❄️ làm nguội (cooling chamber)',a:[/cool/],h:'After that, the bricks are cooled in a chamber for 2 to 3 days.'},
  {k:'pack',g:9,l:'📦 xếp và đóng gói',a:[/pack|stack|wrap|pallet/],h:'Next, they are stacked and packaged.'},
  {k:'deliver',g:10,l:'🚚 giao hàng bằng xe tải',a:[/deliver|truck|lorry|transport/],h:'Finally, the bricks are delivered by truck.'}]}
};
var CONN=['first','firstly','then','next','after that','finally','subsequently','meanwhile','at the same time','as a result','once','following this','lastly','eventually','before','after','later','at the end'];
var PASS=/\b(?:is|are|was|were|be|been)\s+(?:then\s+|also\s+|first\s+|later\s+|finally\s+|next\s+)?(?:[a-z]+ed|made|taken|sent|shown|put|kept|built|dug|spun|woven|broadcast|given|set|done|held|cut|used|passed|drawn|known|fed|laid|left|found|run|ground|sold|brought)\b/gi;
var BASEV='plant|harvest|crush|filter|soften|make|send|dig|weave|spin|pack|stack|deliver|prepare|analyse|analyze|collect|record|use|produce|add|heat|fire|pass|push|take|show|give|build|transport|form|process|turn';
var BADPART='maked|sended|digged|weaved|spinned|builded|taked|gived|showed? up|putted|cutted';

var IRR={make:'made',send:'sent',dig:'dug',weave:'woven',spin:'spun',take:'taken',show:'shown',give:'given',build:'built',dry:'dried'};
function pp(v){return IRR[v]||(/e$/.test(v)?v+'d':v+'ed');}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function words(t){return (t.trim().match(/[A-Za-z0-9'’-]+/g)||[]);}
var ABBR=/\b(?:e\.g|i\.e|approx|vs|fig|figs|cf|mr|mrs|ms|dr|prof|st|u\.s|u\.k|u\.s\.a)\./gi;
var JOINW=/\b(?:a|an|the|of|in|at|to|and|or|with|by|for|from|is|are|was|were|then|that|which|between)$/i;
function sentences(t){var out=[],paras=[],prev=null;
 String(t).replace(/\r/g,'').split('\n').forEach(function(L){
  L=L.replace(/\s+/g,' ').trim();
  if(!L){prev=null;return;}
  /* xuống dòng giữa câu (dán từ nơi khác / bàn phím tự ngắt dòng): nối lại, không coi là hết câu */
  if(prev!==null&&(/^[a-z\d]/.test(L)||/[,;:]$/.test(paras[prev])||JOINW.test(paras[prev])))paras[prev]+=' '+L;
  else{paras.push(L);prev=paras.length-1;}
 });
 paras.forEach(function(p){
  p=p.replace(ABBR,function(m){return m.replace(/\./g,'\u0002');});
  /* không dùng regex nhìn lui: iPhone dưới iOS 16.4 coi đó là lỗi cú pháp và bỏ cả tệp */
  p.replace(/([a-z]{2}[.!?]["')”’]*)\s+(?=[A-Za-z"(\[“‘'])/g,'$1\u0001').replace(/([.!?]["')”’]*)\s+(?=[A-Z"(\[“‘'])/g,'$1\u0001').split('\u0001').forEach(function(s){
   s=s.replace(/\u0002/g,'.').replace(/^[-•*–—]+\s+/,'').trim();
   if(s&&!(paras.length>1&&s===p&&s.split(' ').length<=6&&!/[.!?:)"\u201d]$/.test(s)))out.push(s);});
 });
 return out;}

/* lỗi riêng của bài process (ngoài bộ lỏi chung của Grammar Practice) */
function extra(raw,n){
 var E=[],m;function add(t,msg,p,f){E.push({t:[t],m:msg,p:p,f:f||''});}
 if((m=n.match(/\b(\w+) \1\b/))&&!/^(had|that|is|very)$/.test(m[1]))add(9,'Lặp từ: "'+m[0]+'" — xoá một từ.',1,m[0]);
 if((m=n.match(new RegExp('\\b(is|are|was|were) ('+BASEV+')\\b'))))add(12,'Câu bị động = be + V3 (quá khứ phân từ): "'+m[1]+' '+m[2]+'" → "'+m[1]+' '+pp(m[2])+'".',2,m[0]);
 if((m=raw.toLowerCase().match(new RegExp('\\b(is|are|was|were) ('+BADPART+')\\b'))))add(12,'Dạng quá khứ phân từ chưa đúng: "'+m[2]+'" (make → made, send → sent, dig → dug, weave → woven, spin → spun).',2,m[0]);
 if((m=n.match(/\bthe (diagram|process|figure|picture|chart) (show|illustrate|describe|explain|present|give)\b/)))add(5,'"The '+m[1]+'" là số ít → động từ thêm -s: "'+m[2]+'s".',2,m[0]);
 if((m=n.match(/\b(the (?:process|diagram|bamboo|clay|pulp|yarn|fabric|air|rain|forecast|information|radar|satellite|buoy|computer|brick)) (are|were|have)\b/)))add(5,'"'+m[1]+'" là số ít → dùng is/was/has.',2,m[0]);
 if((m=n.match(/\b((?:the )?(?:strips|stems|fibres|fibers|winds|clouds|bricks|stages|steps|photos|pictures|results|clothes|bricks)) (is|was|has)\b/))&&!/(?:\b(?:of|each|every|either|neither|one)\s+(?:\w+\s+){0,3}|\b\w+ing\s+(?:\w+\s+){0,2})$/.test(n.slice(0,m.index)))add(5,'"'+m[1]+'" là số nhiều → dùng are/were/have.',2,m[0]);
 if(!/^(after|when|once|if|as|before|while|since|because|although|though|until|whenever|whether)\b/i.test(raw)&&/\w, (then|next|after that|finally|subsequently)\s+(the|a|an|it|they|all)\b/i.test(raw))add(20,'Không nối hai câu đầy đủ chỉ bằng dấu phẩy + "then/next…": hãy tách thành 2 câu, hoặc dùng ", and then …".',1,(raw.match(/\w, (then|next|after that|finally|subsequently)/i)||[''])[0]);
 if((m=raw.match(/^(first|next|finally|overall|meanwhile|subsequently|after that|as a result|at the same time|lastly)\s+(?!,)(?!(?:of|to|as|and)\b)([a-z]+)/i)))add(20,'Sau từ nối "'+m[1]+'" ở đầu câu cần có dấu phẩy: "'+m[1]+', …".',1,m[1]);
 if((m=raw.match(/[a-z0-9\u00b0%] (The|Then|Next|After|Finally|First|Firstly|Secondly|Thirdly|Subsequently|Meanwhile|Overall|Lastly|This|These|There|They|It|Once|When|If|Before|While|Because|However|Also|Afterwards|Eventually|Initially|At|In|On) (?=[a-z])/))&&!/[“"'‘(][^”"’)]*$/.test(raw.slice(0,m.index)))add(20,'Có vẻ thiếu dấu chấm: "'+m[1]+'" viết hoa ở giữa câu — nếu đó là câu mới thì phải kết thúc câu trước bằng dấu chấm.',1,m[1]);
 return E;}

function grammar(text,o){o=o||{};
 var G=root.GPG,S=sentences(text),res=[],pen=0,seen={};
 S.forEach(function(raw){
  var n=G.normEn(raw),E=G.generic?G.generic(raw,n,{punct:true}):[];
  var X=[];E.forEach(function(e){X.push({t:[e.t],m:e.m,p:e.p,f:e.f});});
  extra(raw,n).forEach(function(e){X.push(e);});
  /* bộ bắt lỗi mở rộng (js/gram-plus.js): quét mọi vị trí trong câu, bỏ lỗi trùng với lỗi đã có */
  if(root.GRAM_PLUS){var GP=[];try{GP=root.GRAM_PLUS.check(raw,{process:!!o.process})||[];}catch(_){GP=[];}
   var X0=X.slice();GP.forEach(function(e){var f=(e.f||'').toLowerCase().trim();
    var dup=X0.some(function(o){var g=(o.f||'').toLowerCase().trim();return o.m===e.m||(f&&g&&(f.indexOf(g)>=0||g.indexOf(f)>=0)&&o.t[0]===e.t[0]);});
    if(!dup)X.push({t:e.t,m:e.m,p:e.p,f:e.f,x:e.x||''});});}
  var mine=[];
  var ss={};X.forEach(function(e){var key=e.t.join(',')+'|'+e.m+'|'+(e.f||'');if(ss[key])return;ss[key]=1;mine.push(e);pen+=e.p;});
  if(mine.length)res.push({s:raw,e:mine});
 });
 return {list:res,pen:pen,count:S.length};}


/* gợi ý câu đã sửa: áp dụng các chỗ sửa chắc chắn (x của GRAM_PLUS hoặc "A" → "B" trong lời giải thích) */
var PPFIX={weaved:'woven',maked:'made',sended:'sent',digged:'dug',spinned:'spun',cutted:'cut',putted:'put',builded:'built',catched:'caught',teached:'taught',buyed:'bought',writed:'written',taked:'taken',gived:'given',eated:'eaten',growed:'grown',knowed:'known',thinked:'thought',goed:'gone',drived:'driven',drawed:'drawn',breaked:'broken',choosed:'chosen',holded:'held',keeped:'kept',leaved:'left',losed:'lost',payed:'paid',selled:'sold',throwed:'thrown'};
var PLFIX={childs:'children',mans:'men',womans:'women',mens:'men',womens:'women',childrens:'children',foots:'feet',tooths:'teeth',mouses:'mice'};
function autoX(e,f){
 var m=e.m||'',w=f.split(/\s+/),last=w[w.length-1],h=w.slice(0,-1).join(' ');function j(x){return (h?h+' ':'')+x;}
 if(/dùng are\/were\/have/.test(m)){var d={is:'are',was:'were',has:'have'}[last.toLowerCase()];return d?j(d):'';}
 if(/dùng is\/was\/has/.test(m)){var d2={are:'is',were:'was',have:'has'}[last.toLowerCase()];return d2?j(d2):'';}
 var q=m.match(/động từ thêm -s: "(\w+)"/);if(q&&q[1].toLowerCase().indexOf(last.toLowerCase())===0)return j(q[1]);
 if(/phải dùng "a", không dùng "an"/.test(m)&&/^an$/i.test(w[0]))return w[0].replace(/n$/i,'')+' '+w.slice(1).join(' ');
 if(/phải dùng "an", không dùng "a"/.test(m)&&/^a$/i.test(w[0])&&w.length>1)return w[0]+'n '+w.slice(1).join(' ');
 if(/viết hoa/.test(m)&&w.length===1&&/^[a-z]/.test(f))return f.charAt(0).toUpperCase()+f.slice(1);
 if(/Lặp từ/.test(m)&&w.length===2&&w[0].toLowerCase()===w[1].toLowerCase())return w[0];
 if(/Sau từ nối "[^"]+" ở đầu câu cần có dấu phẩy/.test(m)&&w.length===1)return f+',';
 if(/phân từ chưa đúng/.test(m)&&PPFIX[last.toLowerCase()])return j(PPFIX[last.toLowerCase()]);
 if(/Dạng số nhiều không đúng/.test(m)&&PLFIX[f.toLowerCase()])return PLFIX[f.toLowerCase()];
 if(/không thêm -s/.test(m)&&w.length===1&&/s$/.test(f)&&!/ss$/.test(f))return f.replace(/s$/,'');
 var v=m.match(/Trước từ bắt đầu bằng nguyên âm \((\w+)\) phải dùng "an"/);
 if(v&&/^a$/i.test(w[0])){var nn=v[1];if(/^(informations|advices|equipments|knowledges|furnitures|researches)$/i.test(nn))nn=nn.replace(/s$/,'');return 'an '+nn;}
 return '';}
function suggest(raw,errs){
 var orig=String(raw),cur=orig,n=0,endDot=false;
 errs.forEach(function(e){
  if(!(e.f||'').trim()&&/Cuối câu cần có dấu chấm/.test(e.m||'')){endDot=true;return;}
  var f=(e.f||'').trim();if(!f)return;var r=e.x||autoX(e,f);
  if(!r&&e.m){var re=/"([^"]+)"\s*→\s*"([^"]+)"/g,mm,fl=f.toLowerCase();
   while((mm=re.exec(e.m))){var l=mm[1].toLowerCase();if(l===fl){r=mm[2];break;}if(fl.indexOf(l)>=0&&l.length>2){f=mm[1];r=mm[2];break;}}}
  if(!r||/ \/ |…|\(/.test(r)||r===f)return;
  try{var rx=new RegExp('(^|[^A-Za-z])('+f.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/\s+/g,'\\s+')+')(?![A-Za-z])','i');
   if(!rx.test(cur))return;
   var before=cur;cur=cur.replace(rx,function(a,b,c){var rr=r;if(/^[A-Z]/.test(c)&&/^[a-z]/.test(rr))rr=rr.charAt(0).toUpperCase()+rr.slice(1);return b+rr;});if(cur!==before)n++;}catch(_){}
 });
 if(endDot&&!/[.!?]["')”’]*$/.test(cur.trim())){cur=cur.replace(/\s+$/,'')+'.';n++;}
 if(!n||cur===orig)return '';
 var A=orig.split(/\s+/).filter(Boolean),B=cur.split(/\s+/).filter(Boolean),L=[],i,j;
 for(i=0;i<=A.length;i++){L.push(new Array(B.length+1).fill(0));}
 for(i=A.length-1;i>=0;i--)for(j=B.length-1;j>=0;j--)L[i][j]=A[i]===B[j]?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
 var out=[];i=0;j=0;
 while(j<B.length){if(i<A.length&&A[i]===B[j]){out.push(esc(B[j]));i++;j++;}else if(i<A.length&&L[i+1][j]>=L[i][j+1]){i++;}else{out.push('<b>'+esc(B[j])+'</b>');j++;}}
 return out.join(' ').replace(/<\/b> <b>/g,' ');}

function content(text,L){
 var low=text.toLowerCase(),S=sentences(text),found=[],miss=[],pos=[];
 L.ideas.forEach(function(it){
  var ok=true,p0=-1;
  it.a.forEach(function(re,i){var m=re.exec(low);if(!m)ok=false;else if(i===0&&(L.first||it.f)){p0=m.index;}else if(i===0){var g=new RegExp(re.source,'g'),x,last=m.index;while((x=g.exec(low))){last=x.index;if(x[0]==='')g.lastIndex++;}p0=last;}});
  if(ok){found.push(it);pos.push({g:it.g,p:p0,it:it});}else miss.push(it);
 });
 var inv=0,pairs=0;
 for(var i=0;i<pos.length;i++)for(var j=0;j<pos.length;j++){if(pos[i].g<pos[j].g){pairs++;if(pos[i].p>pos[j].p)inv++;}}
 var ordOk=pairs===0?true:(inv/pairs<=0.15);
 var first=(S[0]||'').toLowerCase();
 var intro=/diagram|figure|picture|chart|illustrat|process|show/.test(first);
 var over=/\boverall\b|in general|as can be seen|it is clear|in summary|to summari[sz]e|to sum up/.test(low);
 var cs=0;CONN.forEach(function(c){if(new RegExp('(^|[^a-z])'+c+'([^a-z]|$)').test(low))cs++;});
 var pm=text.match(PASS)||[];
 var opinion=/\bi (think|believe|feel|agree|disagree)\b|in my opinion|personally|i would like/.test(low);
 var paras=text.split(/\n\s*\n|\n/).filter(function(x){return x.trim();}).length;
 var nums=/\d/.test(text);
 return {found:found,miss:miss,ordOk:ordOk,intro:intro,over:over,conn:cs,pass:pm.length,opinion:opinion,paras:paras,nums:nums,ncov:found.length,ntot:L.ideas.length};}

function css(){if(document.getElementById('wx-sc-css'))return;var s=document.createElement('style');s.id='wx-sc-css';
 s.textContent='.sc-wrap{width:100%}.sc-btn{font:inherit;font-weight:800;font-size:15px;border:3px solid #2b2118;background:#f2b705;color:#2b2118;border-radius:10px;padding:10px 16px;cursor:pointer;box-shadow:0 3px 0 #2b2118;min-height:46px}'+
 '.sc-out{margin-top:12px;color:#2b2118;text-align:left}.sc-scores{display:flex;gap:10px;flex-wrap:wrap}.sc-sc{flex:1 1 140px;border:3px solid #2b2118;border-radius:12px;background:#fffdf6;padding:10px 12px;text-align:center}'+
 '.sc-sc b{display:block;font-size:32px;line-height:1.1}.sc-sc span{font-size:13px;font-weight:800}.sc-sc.g b{color:#1f8a43}.sc-sc.m b{color:#c77700}.sc-sc.b b{color:#c0392b}'+
 '.sc-h{font-weight:900;font-size:16px;margin:16px 0 6px}.sc-ul{list-style:none;margin:0;padding:0}.sc-ul li{display:flex;gap:8px;align-items:flex-start;padding:7px 10px;margin:5px 0;border-radius:10px;border:2px solid #e1cfa6;background:#fff;line-height:1.45;font-size:14.5px}'+
 '.sc-ul li.ok{border-color:#9ad3a8;background:#eefaf1}.sc-ul li.no{border-color:#f0b4ab;background:#fff3f1}.sc-ul li i{font-style:normal;flex:0 0 auto;font-weight:900}.sc-ul li small{display:block;color:#6b5a45;font-size:13px}'+
 '.sc-err{border:2px solid #f0b4ab;background:#fff8f6;border-radius:10px;padding:9px 11px;margin:7px 0;font-size:14.5px;line-height:1.5}.sc-err .s{font-style:italic;margin-bottom:4px}.sc-err mark{background:#ffe08a;padding:0 2px;border-radius:3px}'+
 '.sc-jumps{display:flex;flex-direction:column;gap:8px;align-items:flex-start}.sc-jump{background:#fff;font-size:14.5px;padding:8px 14px;min-height:40px;text-align:left}.sc-err button.t{border:0;cursor:pointer;font-family:inherit}.sc-err .t{display:inline-block;font-size:11.5px;font-weight:800;background:#2b2118;color:#fff;border-radius:99px;padding:1px 8px;margin-right:6px}.sc-fix{background:#eefaf1;border:2px solid #9ad3a8;border-radius:8px;padding:6px 9px;margin:4px 0 6px;font-size:14.5px}.sc-fix b,.sc-err b{display:inline;margin:0;background:#c9f0d3;padding:0 2px;border-radius:3px}.sc-note{font-size:13.5px;color:#6b5a45;margin:10px 0 0}.sc-good{border:2px solid #9ad3a8;background:#eefaf1;border-radius:10px;padding:10px 12px;font-weight:700}';
 document.head.appendChild(s);}

function cls(v){return v>=7.5?'g':v>=5?'m':'b';}
var rseq=0;
function render(out,text,lesson,ai){
 var L=LES[lesson];if(!L){out.textContent='';return;}
 var W=words(text).length;
 if(W<30){out.innerHTML='<div class="sc-err">Bài mới có <b>'+W+'</b> từ. Em viết thêm (ít nhất khoảng 100–150 từ) rồi bấm chấm lại nhé.</div>';return;}
 var C=content(text,L),Gm=root.GPG?grammar(text,{process:true}):{list:[],pen:0,count:0};
 var cov=C.ncov/C.ntot;
 var st=[C.intro,C.over,C.conn>=4,C.pass>=L.min,C.ordOk,!C.opinion],stn=st.filter(Boolean).length;
 var cScore=Math.round((cov*7+stn/st.length*3)*10)/10;if(W<150)cScore=Math.max(0,cScore-1);
 try{window.dispatchEvent(new CustomEvent('i8:sysact',{detail:{k:'wself',id:lesson,ok:W>=100&&cov>=0.5}}));}catch(e){}
 var dens=Gm.pen/Math.max(1,W/100),gScore=Math.max(0,Math.min(10,Math.round((10-dens*1.2)*10)/10));
 var h='<div class="sc-scores"><div class="sc-sc '+cls(cScore)+'"><b>'+cScore.toFixed(1)+'</b><span>Giống hình · nội dung /10</span></div><div class="sc-sc sc-gsc '+cls(gScore)+'"><b>'+gScore.toFixed(1)+'</b><span>Ngữ pháp /10</span></div></div>';
 h+='<p class="sc-note">'+W+' từ'+(W<150?' · <b>chưa đủ 150 từ</b> (bị trừ 1 điểm nội dung)':' ✔')+'. Điểm chỉ để tham khảo — máy không thay được cô/thầy chấm.</p>';
 h+='<div class="sc-h">🖼️ 1. Bài có đúng với hình không? ('+C.ncov+'/'+C.ntot+' ý trong hình đã được nhắc)</div><ul class="sc-ul">';
 L.ideas.forEach(function(it){var ok=C.found.indexOf(it)>=0;h+='<li class="'+(ok?'ok':'no')+'"><i>'+(ok?'✔':'✘')+'</i><div>'+esc(it.l)+(ok?'':'<small>Chưa thấy trong bài. Gợi ý: <i>'+esc(it.h)+'</i></small>')+'</div></li>';});
 h+='</ul>';
 var chk=[
  [C.intro,'Mở bài: viết lại đề (The diagram illustrates how …)','Câu đầu nên nói hình minh hoạ điều gì, bằng từ của em.'],
  [C.over,'Có câu Overview (Overall, the process has '+L.steps+'…)','Thêm 1 câu tổng quát: Overall, the process has '+L.steps+', beginning with … and ending with …'],
  [C.conn>=4,'Dùng từ nối chỉ thứ tự ('+C.conn+' từ nối: First, Next, Then, After that, Finally…)','Cần ít nhất 4 từ nối khác nhau để người đọc theo kịp các bước.'],
  [C.pass>=L.min,'Dùng thể bị động ('+C.pass+' câu; cần ≥ '+L.min+')','Quy trình thường viết bằng bị động: is/are + V3 (e.g. is planted, are cut).'],
  [C.ordOk,'Thứ tự các bước giống hình','Có bước viết sai thứ tự so với hình. Hãy xem lại hình và sắp lại các câu.'],
  [!C.opinion,'Không nêu ý kiến cá nhân (Task 1 chỉ mô tả)','Bỏ "I think / in my opinion…" — Task 1 chỉ mô tả hình.']];
 if(L.nums)chk.push([C.nums,'Có số liệu (nhiệt độ / thời gian) từ hình','Thêm số liệu: for 24 to 48 hours, from 200°C to 980°C…']);
 chk.push([C.paras>=3,'Chia đoạn rõ ràng (mở bài · thân bài · …)','Xuống dòng để tách mở bài, overview và các đoạn thân bài.']);
 h+='<div class="sc-h">📐 Cấu trúc bài process</div><ul class="sc-ul">';
 chk.forEach(function(c){h+='<li class="'+(c[0]?'ok':'no')+'"><i>'+(c[0]?'✔':'✘')+'</i><div>'+esc(c[1])+(c[0]?'':'<small>'+esc(c[2])+'</small>')+'</div></li>';});
 h+='</ul>';
 h+='<div class="sc-gram"><div class="sc-h">🧩 2. Ngữ pháp ('+Gm.list.reduce(function(a,x){return a+x.e.length;},0)+' lỗi trong '+Gm.count+' câu)</div>';
 if(!Gm.list.length)h+='<div class="sc-good">Không phát hiện lỗi ngữ pháp thường gặp. Rất tốt! 🎉</div>';
 else{var shown=0;Gm.list.forEach(function(x){if(shown>=60)return;var sh=esc(x.s);x.e.forEach(function(e){if(e.f){try{var rx=new RegExp('(^|[^A-Za-z])('+esc(e.f).trim().replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/\s+/g,'\\s+')+')(?![A-Za-z])','i');if(!/<mark>/.test(sh)||true)sh=sh.replace(rx,function(a,b,c){return b+'<mark>'+c+'</mark>';});}catch(er){}}});
   h+='<div class="sc-err"><div class="s">'+sh+'</div>';var fx=suggest(x.s,x.e);if(fx)h+='<div class="sc-fix">✏️ Gợi ý sửa: '+fx+'</div>';x.e.forEach(function(e){shown++;h+='<div>'+(e.t[0]?'<button type="button" class="t" data-jump="'+e.t[0]+'" title="Luyện chủ điểm này">'+esc(root.GPG.TAGNAME[e.t[0]]||'Grammar')+' ➜</button>':'')+esc(e.m)+'</div>';});h+='</div>';});
   if(shown>=60)h+='<p class="sc-note">… còn thêm lỗi ở các câu sau, em sửa các câu trên rồi chấm lại nhé.</p>';}
 var tc={};Gm.list.forEach(function(x){x.e.forEach(function(e){var t=e.t[0];if(t)tc[t]=(tc[t]||0)+1;});});
 var tk=Object.keys(tc).sort(function(a,b){return tc[b]-tc[a];});
 if(tk.length){h+='<div class="sc-h">🎯 Luyện ngay điểm yếu của em</div><p class="sc-note" style="margin:0 0 6px">Bấm để mở Grammar Practice và luyện đúng chủ điểm em vừa sai:</p><div class="sc-jumps">';
  tk.slice(0,5).forEach(function(t){h+='<button type="button" class="sc-btn sc-jump" data-jump="'+t+'">'+esc(root.GPG.TAGNAME[t]||'Grammar')+' · '+tc[t]+' lỗi ➜</button>';});h+='</div>';}
 h+='</div><p class="sc-note">Máy chỉ bắt được các lỗi phổ biến (mạo từ, hoà hợp chủ–vị, bị động, dạng động từ, dấu câu…). Em sửa bài rồi bấm <b>Tự chấm</b> lần nữa để xem điểm tăng.</p>';
 out.innerHTML=h;
 var WL=root.WLEDGER||(root.parent&&root.parent.WLEDGER);
 if(WL){WL.record('task1',text,Gm);var pd=document.createElement('div');pd.className='sc-wl';pd.innerHTML=WL.panelHtml();out.appendChild(pd);}
 if(ai&&root.AICORR){var A=root.AICORR,my=++rseq,g=out.querySelector('.sc-gram');A.css();
  var ld=document.createElement('div');ld.innerHTML=A.LOADING;g.insertBefore(ld.firstChild,g.firstChild);
  var hints=[];Gm.list.forEach(function(x){x.e.forEach(function(e){if(e.f)hints.push({f:e.f,m:e.m});});});
  A.run({text:text,kind:'task1',hints:hints}).then(function(r){if(my!==rseq||!g.isConnected)return;var l=g.querySelector('.ac-load');if(l)l.remove();
   if(!A.ok(r)){var nb=document.createElement('div');nb.innerHTML=A.html(r);g.insertBefore(nb.firstChild,g.firstChild);return;}
   A.log(r,'task1');var pw=out.querySelector('.sc-wl');if(pw&&WL)pw.innerHTML=WL.panelHtml();var n=A.count(r),tc2={};r.sentences.forEach(function(x){x.errors.forEach(function(e){if(e.t<=20)tc2[e.t]=(tc2[e.t]||0)+1;});});
   var gh='<div class="sc-h">🧩 2. Ngữ pháp ('+n+' lỗi trong '+r.sentences.length+' câu)</div>'+A.html(r);
   var k2=Object.keys(tc2).sort(function(a,b){return tc2[b]-tc2[a];});
   if(k2.length){gh+='<div class="sc-h">🎯 Luyện ngay điểm yếu của em</div><p class="sc-note" style="margin:0 0 6px">Bấm để mở Grammar Practice và luyện đúng chủ điểm em vừa sai:</p><div class="sc-jumps">';k2.slice(0,5).forEach(function(t){gh+='<button type="button" class="sc-btn sc-jump" data-jump="'+t+'">'+esc(root.GPG.TAGNAME[t]||'Grammar')+' · '+tc2[t]+' lỗi ➜</button>';});gh+='</div>';}
   g.innerHTML=gh;
   var gs=Math.max(0,Math.min(10,Math.round((10-(n*2)/Math.max(1,W/100)*1.2)*10)/10)),box=out.querySelector('.sc-gsc');
   if(box){box.className='sc-sc sc-gsc '+cls(gs);box.querySelector('b').textContent=gs.toFixed(1);}});}
}

function mount(host,o){
 css();var w=document.createElement('div');w.className='sc-wrap';
 w.innerHTML='<button type="button" class="sc-btn sc-cp">📋 Bước 1: Copy lời nhờ chấm + đề + bài</button> <a class="sc-btn sc-gpt" href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer" style="display:inline-block;text-decoration:none">🤖 Bước 2: Mở ChatGPT</a><p class="sc-note sc-gpt-note">Bấm <b>Bước 1</b> để copy, rồi bấm <b>Bước 2</b> để mở ChatGPT. Dán vào ô chat và <b>đính kèm thêm hình đề bài</b> (lưu hình đề bên dưới hoặc chụp màn hình), rồi gửi. Nếu link không mở được, em tự vào <b>chatgpt.com</b> bằng trình duyệt.</p><div class="sc-out" aria-live="polite"></div>';
 host.appendChild(w);var out=w.querySelector('.sc-out');
 function build(){var essay=String(o.getText()||'').trim();if(!essay)return '';
  var task=String(o.task||'').replace(/<br\s*\/?>/gi,'\n').replace(/<[^>]+>/g,'').replace(/\n{3,}/g,'\n\n').trim();
  return 'Hãy chấm bài này cho tôi theo 4 tiêu chí IELTS Writing Task 1, và chỉ chấm lỗi ngữ pháp + trình tự (hay số liệu) có đúng không.\n\n'+(task?'ĐỀ BÀI:\n'+task+'\n\n':'')+'(Hình đề bài: tôi đính kèm ở tin nhắn này.)\n\nBÀI LÀM CỦA TÔI:\n'+essay;}
 function manual(txt){out.innerHTML='<div class="sc-err"><div class="s">Máy không tự copy được. Em bấm vào ô dưới, chọn hết (Ctrl+A) rồi copy tay:</div><textarea readonly style="width:100%;height:140px;font:13px/1.4 inherit;margin-top:6px"></textarea></div>';var ta=out.querySelector('textarea');ta.value=txt;ta.onfocus=function(){ta.select();};}
 w.querySelector('.sc-cp').onclick=function(){var txt=build();
  if(!txt){out.innerHTML='<div class="sc-err"><div class="s">Em chưa viết bài. Viết bài vào ô trên rồi bấm lại nhé.</div></div>';return;}
  try{var K=root.I8_KHO||(root.parent&&root.parent.I8_KHO);if(K&&K.cham)K.cham('proc');}catch(e){}
  var ok=function(){out.innerHTML='<div class="sc-good">✅ Đã copy lời nhờ chấm + đề + bài của em. Giờ bấm Bước 2 để mở ChatGPT, dán vào và đính kèm hình đề.</div>';};
  try{navigator.clipboard.writeText(txt).then(ok,function(){manual(txt);});}catch(e){manual(txt);}};
 return {render:function(){}};}

root.WXCHK={css:css,mount:mount,render:render,_grammar:grammar,_suggest:suggest,_content:content,LES:LES};
})(typeof window!=='undefined'?window:globalThis);
