// Hand-drawn silhouettes for the building palette. Keep each copy self-contained
// so the floating tool and the dock can display the same emblem at once.
let sequence = 0
const paints = {
  cream: ['fffdea','ffedaf','edb16c'], ivory: ['ffffff','fff9dc','f4cd9d'],
  side: ['be7c49','eaa158','ffc271'], wood: ['ffa646','b15b2e','824632'],
  brick: ['ff9e67','f95036','ca382b'], tile: ['ffb45b','ff5937','dc312b'],
  mint: ['c2fff2','65d3b8','18a397'], glass: ['27739c','55c7e3','9ff6ee'],
  ruby: ['ffadc4','ff5071','cb2850'], blush: ['ff9c85','ff6373','db3948'],
  brass: ['fff997','ffc02c','f48113'], gold: ['ffe95e','ffb81c','f77f16'],
  rubber: ['686b7e','49495c','29283c'], steel: ['e7f0ea','9fb0be','67748c'],
  shade: ['74617b','524462','3b3054'], tar:['b7c3ce','8e97a7','687286'],
  sea: ['8df1ff','409ee9','2356ab'], lake:['8df2e9','21bacb','2678b5'],
  violet: ['b4affe','8071eb','5341aa'], twilight:['9dbeff','5169e3','443299'],
  lawn: ['d5f871','9bdb40','72b936'],
  leaf: ['@effb62','8ad734','3fa32f','218353'],
  deep: ['@a9ed49','42c859','1d9355','197264'],
  sun: ['@fff98a','ffd12b','fa8713'], pearl: ['@fffde6','ffcbbc','ed6177'],
  dome: ['@a4faff','3eb8f2','296dcc','3a4d9b'],
  cone: ['@ece6ff','aeb2ff','7670e6','5138af']
}
const color = c => !c ? 'none' : Object.hasOwn(paints,c) ? 'url(#@'+c+')' : '#'+c
const style = (f,s,w=1.6) => ' fill="'+color(f)+'"'+(s?' stroke="'+color(s)+'" stroke-width="'+w+'"':'')
const p = (d,...a) => '<path d="'+d+'"'+style(...a)+'/>'
const e = (x,y,rx,ry,...a) => '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'"'+style(...a)+'/>'
const rect = (x,y,w,h,r,...a) => '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'"'+style(...a)+'/>'
const g = (t,body) => '<g transform="'+t+'">'+body+'</g>'
const line = (d,c='fffbe5',w=1.6) => p(d,null,c,w)
const repeat = (count,fn) => Array.from({length:count},(_,i)=>fn(i)).join('')
const soil = '8a502e', hedge = '437833', white='fffef1'
const shadow = '<ellipse cx="40" cy="66" rx="33" ry="8" fill="#71370f" opacity=".18"/>'
const pad = shadow+
  p('M5 57L31 49 75 55V61Q75 64 71 66L50 74Q46 76 40 75L8 67Q4 66 4 63Z','629331',hedge)+
  p('M4 59Q4 57 10 55L32 48 71 53Q79 55 72 60L50 70Q46 72 40 71L8 64Q3 63 4 59Z','lawn',hedge,1.2)+
  line('M7 60Q8 62 15 63L36 68','e6ff90')
const bush = (x,y,s=1) => g('translate('+x+' '+y+') scale('+s+')',
  p('M-8 3Q-12-2-7-5Q-5-11 1-8Q5-8 6-4Q12-1 8 4Q6 7-2 6Q-7 6-8 3Z','leaf',hedge,1.3)+
  line('M-5-4Q-4-7-1-6','eaff87',2)+e(3,-3,1.2,1,'ecff83'))
const daisy = (x,y,s=1) => g('translate('+x+' '+y+') scale('+s+')',
  p('M-4 0Q-6-3-2-3Q0-7 2-3Q6-3 4 0Q5 4 1 3Q-2 6-3 2Q-6 2-4 0Z','ruby','c64152',.9)+
  e(0,0,1.8,1.8,'fff37e'))
function road(){
  return shadow+
  p('M4 58Q9 40 29 38L17 28Q12 9 40 9L70 24Q80 30 73 44Z','lawn',hedge)+
  bush(64,27,1.18)+bush(55,28,.79)+bush(15,48,1.25)+bush(24,46,.84)+
  p('M4 57L23 50Q39 46 33 43C20 38-8 26 41 7L67 13V18C56 22 46 25 47 28C77 37 98 57 44 77L4 63Z','556077','484459',1.9)+
  p('M4 57C10 53 48 47 33 41C16 34-7 23 41 7L67 13C33 25 48 25 60 31C82 42 83 56 44 72Z','tar','464661',1.7)+
  line('M9 56C43 48 48 44 31 38C5 27 13 20 45 9M60 14C29 25 49 28 60 34C81 46 70 56 39 69','fff9e8',2)+
  '<path d="M22 63L34 60M40 58L49 54M54 50Q58 46 54 42M48 39L39 35M33 33Q28 31 26 28M27 23Q30 20 33 19M40 16L48 13" fill="none" stroke="#ffdc53" stroke-width="3.4" stroke-linecap="butt"/>'+
  line('M7 59L43 72','c8d2d8',1.4)+
  daisy(16,45,.67)+daisy(70,27,.54)
}
function home(){
  return pad+
    p('M49 22L70 28 70 56 48 66 12 58 12 33 28 17Z','side',soil)+
    p('M11 35L28 15 49 36V65L11 58Z','cream',soil)+
    p('M50 36L69 31V39L50 47Z','c27a41')+
    p('M12 38L28 18 48 41V46L28 25 12 43Z','efb565')+
    p('M29 10L49 6Q52 5 54 8L75 30 50 41Z','tile','952a29',2)+
    line('M35 16L55 11M41 23L61 18M47 31L68 25','dc4233',1.7)+
    line('M37 14L50 11M45 22L55 19M51 29L61 26','ffad66',1.6)+
    p('M52 22V8L59 7 64 9V23L60 26Z','brick','a13b28')+
    p('M60 10L64 9V23L60 25Z','b73424')+
    rect(50,6,16,6,2,'cream',soil,1.4)+
    p('M5 35L24 11Q28 6 33 12L55 37 75 29V34L54 44 28 18 8 41Z','b63328','923128',1.8)+
    p('M4 35L24 10Q28 6 33 11L55 36Q57 39 51 41L28 16 8 40Q3 40 4 35Z','brick','a72e29',1.7)+
    line('M7 34L26 12Q28 10 30 12L41 24','ffd084',2.2)+
    line('M56 37L72 31','ff9064',2)+
    e(28,32,5,5.7,'wood',soil,1.1)+e(28,32,3.5,4,'glass')+
    line('M25 32L31 32M28 29V35','fff7db',1.1)+
    g('matrix(1 .18 0 1 0 0)',
      rect(15,38,14,12,1.6,'glass','b36331',1.7)+
      line('M22 39V48M16 44H28','fffcec',1.4)+
      rect(14,49,16,2.8,.8,'wood',soil,1)+
      p('M32 56V41C32 31 46 31 46 41V56Z','wood',soil)+
      p('M35 44V41C35 35 43 35 43 41V44Z','glass','ffda77',1.1)+
      e(43,49,1.4,1.4,'sun')+
      rect(30,55,17,3,1,'ivory','a47353',1.2))+
    g('matrix(1 -.45 0 1 0 0)',rect(54,69,11,13,1,'glass',soil)+line('M59.5 70V81M55 75H64',white,1.4))+
    bush(12,59,.98)+bush(22,62,.72)+bush(65,59,1.05)+bush(57,63,.72)+
    daisy(10,57,.83)+daisy(21,61,.67)+daisy(66,57,.68)
}
function shop(){
  const border = '166a6a'
  return pad+
    p('M11 23L29 16 70 21V58L52 66 11 59Z','mint',border,2)+
    p('M51 30L70 25V58L51 66Z','1b9d93',border)+
    p('M12 29L51 32V65L12 59Z','mint',border)+
    p('M12 35L51 39L68 33V41L51 49 12 43Z','267f80')+
    g('matrix(1 .15 0 1 0 0)',
      rect(15,38,18,15,1.5,'glass','fff2bf',2.1)+
      line('M17 50L25 39M24 51L31 41','adf9ff',1.7)+
      line('M24 39V52','fff6cb',1.7)+
      rect(14,53,21,3,1,'brass',soil,1)+
      rect(37,36,11,20,1.5,'glass','fff2bf',2.1)+
      line('M39 49L46 39','adf9ff',1.8)+e(45,48,1,1,'fff485'))+
    g('matrix(1 -.41 0 1 0 0)',
      rect(55,68,11,11,1,'glass','ffe4a5',1.7)+
      line('M60 69V78','fff6cb',1.2))+
    p('M8 17L27 10 71 15 71 23 50 31 9 27Z','mint',border,2)+
    p('M10 17L28 10 71 15 52 22Z','a4fae0',border,1.5)+
    p('M50 22L71 15V24L50 35Z','339799',border)+
    g('rotate(6 32 18)',
      rect(18,6,31,22,7,'wood','934326',1.8)+
      rect(20,8,27,18,5,'cream','ffd474',1.2)+
      p('M23 18C23 10 43 8 43 17Q44 21 40 21H26Q23 21 23 18Z','gold','b45523',1.2)+
      line('M28 14L30 17M33 13L35 16M38 13L40 16','fff9d1',1.7))+
    p('M50 26L71 20 76 31V36L55 45 43 41Z','ruby','9c3740',1.8)+
    p('M57 25L63 23 69 34V38L63 41V36Z','ffdfb2')+
    line('M56 40L75 32','bf3043',1.3)+
    g('matrix(1 .125 0 1 0 0)',
      p('M4 33L10 20H51L58 33V37Q54 43 49 38Q45 43 40 38Q36 43 31 38Q27 43 22 38Q17 43 13 38Q9 43 4 37Z','blush','9a3b43',1.7)+
      repeat(3,i=>p('M'+(13+9*i*2)+' 33L'+(16.83+i*13.67)+' 20.8h6.84L'+(22+i*18)+' 33V37Q'+(17.5+18*i)+' 42 '+(13+18*i)+' 37Z','ivory'))+
      line('M6 33H56','ffdab6',1.5)+
      line('M11 22H50','ffe4c0',1.3))+
    bush(11,59,.79)+bush(66,58,.8)+daisy(11,58,.64)
}
function civic(){
  const blue = '355483', edge='925d40'
  const column = rect(-3.5,0,7,21,.5,'cream',edge,1)+
    line('M-1 2V17',white,1.6)+
    rect(-4.5,-2,9,4,1.3,'ivory',edge,1)+
    rect(-4.5,17,9,4,1,'ivory',edge,1)
  return shadow+
    p('M9 59L55 51 75 57V65L50 76 5 68V62Z','steel',blue)+
    p('M5 62L31 54 75 56 49 70Z','ivory',edge,1.3)+
    line('M8 65L49 73 72 63','fdfbf5',1.6)+
    p('M12 32L43 27 70 36V57L49 67 12 61Z','side',edge,1.7)+
    g('matrix(1 -.43 0 1 0 0)',
      repeat(2,i=>p('M'+(53+i*9)+' 81V70a3 3 0 0 1 6 0V81Z','sea','ffe6a4',1.7)))+
    p('M8 30L28 24 72 28V38L48 48 8 41Z','cream',edge)+
    p('M33 16V9H44V16Z','glass',blue)+
    e(38.5,8,6,3.3,'brass',soil,1.5)+e(38.5,4.8,1.9,2.5,'sun',soil,1)+
    p('M17 29C19 3 58 6 60 30L47 36Z','dome',blue,1.8)+
    line('M25 30Q25 16 37 12M46 31Q46 15 40 12M55 30Q53 18 44 14','2669b4',1.5)+
    line('M23 22L26 18M32 19L35 16','cbfaff',2.1)+
    p('M12 28L50 32 71 26V32L50 39 12 35Z','brass',edge,1.4)+
    g('matrix(1 .16 0 1 0 0)',
      rect(11,36,34,23,1,'wood',edge)+
      p('M25 58V47a4.1 4.1 0 0 1 8.2 0V58Z','sea',edge,1)+
      repeat(4,i=>g('translate('+(10+12*i)+' 38)',column))+
      rect(5,57,46,4,1,'ivory',edge,1.4)+
      rect(4,61,48,3,1,'cream',edge,1.3)+
      p('M4 34L27 19Q28 18 30 19L53 34V38H4Z','ivory',edge,1.8)+
      p('M11 34L28 23 46 34Z','sea',blue,1.3)+
      e(28,30,3,3,'sun','fff4b7',1)+line('M7 36H50','fffdf3',1.7))
}
function green(){
  const bark='773f2a'
  return shadow+
    e(39,65,33.7,9.8,'lawn',hedge)+
    line('M10 66Q13 69 20 70','ebff81',2)+
    bush(23,59,1.3)+
    p('M50 66Q56 56 50 45L66 43Q58 52 62 65L57 64Z','wood',bark)+
    p('M44 45C32 32 44 18 54 18C65 11 76 25 74 32C82 46 65 53 59 50C56 53 47 52 44 45Z','deep','20715a',1.7)+
    line('M59 22Q66 21 68 29','b9f874',2.8)+
    bush(65,60,1)+
    p('M18 67Q24 64 24 46L13 32 26 38 31 22 36 40 49 34 35 51Q34 58 39 66L31 65 27 69 26 65Z','wood',bark,2)+
    line('M27 56L26 62','ffb665',2.3)+
    p('M8 40C-2 36 2 21 9 19Q12 9 21 10C25 1 42 1 46 10Q57 11 57 24C67 31 58 48 49 46C41 55 29 52 25 48Q11 51 8 40Z','leaf','337336',2)+
    p('M7 34Q8 27 15 27Q17 18 28 20Q35 14 41 21Q48 20 49 28Q56 28 56 36Q53 32 48 34Q45 43 37 39Q32 45 23 41Q16 43 13 37Z','leaf')+
    line('M16 16Q18 13 24 13Q27 7 34 8M10 26L12 23','eefe87',3.2)+
    line('M23 27Q25 24 29 25M43 13L46 16','d6f970',2.5)+
    e(37,31,2.2,1.7,'eafb82')+
    bush(11,60,.92)+bush(45,62,.86)+bush(55,65,.72)+
    daisy(10,58,1.15)+daisy(18,64,.83)+daisy(47,62,1.18)+daisy(57,66,.88)+
    line('M35 71L33 68M38 71L40 67','438d3b',1.8)
}
function landmark(){
  const edge='80513b', rim='50397e'
  const tower = (x,y,s) => g('translate('+x+' '+y+') scale('+s+')',
    rect(-8,17,16,28,3,'cream',edge)+
    p('M-7 22H7V40L4 42V27L-7 25Z','dda16b')+
    p('M-4 34V29a2.5 2.5 0 0 1 5 0V34Z','sea',rim,1.3)+
    p('M-11 20Q-5 14 0 0Q5 14 11 20V23Q0 26-11 23Z','cone',rim,1.8)+
    p('M1 6Q5 15 10 20Q6 21 4 20Z','5242ae')+
    line('M-9 21Q-4 22 3 21','c6b7ff',1.9)+
    line('M-1 9L-5 17','fffaff',1.7)+
    e(0,1,2.2,2.2,'sun','a86234',1))
  return pad+
    p('M14 44L25 31 57 33 69 53 52 68 15 60Z','side',edge)+
    tower(60,14,.75)+tower(21,16,.78)+
    line('M38 16V4',soil,2)+
    p('M38 4Q46 2 52 8L47 9 49 14Q43 10 38 12Z','blush','a82c46',1.5)+
    tower(38,13,1.31)+
    tower(14,20,.96)+tower(65,22,.97)+
    p('M14 48L20 49V53L27 54V50L34 51V55L41 56V52L48 53V57L55 58V54L62 55V65L49 72 14 65Z','cream',edge,1.5)+
    p('M22 53L39 42 53 56V69L22 65Z','ivory',edge)+
    p('M18 52L35 40Q38 38 41 41L55 54 52 58 38 45 21 56Z','twilight',rim,1.5)+
    p('M29 67V59Q29 54 37 51Q45 56 45 60V69Z','wood',edge,1.6)+
    line('M34 66V59M39 67V59','ffb247',1.7)+
    line('M31 62L43 64','ffc953',1.7)+
    e(38,44,2.8,2.8,'sun',soil,.9)+
    bush(13,63,.8)+bush(61,65,.9)
}
function bulldoze(){
  const edge='8c471e', metal='484056'
  const wheel = (x,y,s) => g('translate('+x+' '+y+') scale('+s+')',
    e(0,0,6,6,'steel','333047',1.2)+e(0,0,3.1,3.1,'gold',edge,1.1)+e(-.8,-1,1,1,white))
  return shadow+
    rect(29,40,39,19,8,'rubber',metal)+
    rect(6,29,15,14,3,'gold',edge)+
    rect(8,21,4,13,1,'steel',metal)+
    p('M13 41L16 13 39 16 46 36 46 46Z','gold',edge,2)+
    p('M17 33L19 16 33 18 34 35Z','glass',metal,1.7)+
    line('M20 29L27 18M26 30L31 22','a7f4fa',2)+
    p('M38 18L51 15 57 34 42 39Z','glass',metal,2)+
    line('M43 28L49 19M47 30L52 23','9df3f9',2)+
    p('M11 10L28 6 50 9Q53 9 54 15L39 20 11 16Z','gold',edge,1.9)+
    p('M13 10L27 7 50 10 38 14Z','ffea7d')+
    line('M14 14L37 17','ffeb7f',2)+
    p('M38 15L51 11 53 15 39 19Z','f38a17')+
    p('M10 36L37 40 56 32 65 35 65 48 38 57 7 50 7 39Z','gold',edge,2)+
    p('M40 43L64 35V49L40 55Z','d96b17',edge,1)+
    rect(54,22,4,13,1,'steel',metal,1.6)+
    rect(52,20,8,4,1,'rubber',metal,1.2)+
    g('matrix(1 .16 0 1 0 0)',rect(4,42,42,19,9.4,'rubber',metal,1.7)+
      wheel(14,51.5,1.06)+wheel(25,51.5,.64)+wheel(36,51.5,1.06)+
      line('M12 44H38','a5aebb',1.5)+
      rect(3,38,38,4,1.8,'brass',edge,1.4))+
    p('M29 39H41L48 48 46 51 37 45 27 44Z','gold',edge,1.6)+
    e(31,42,1.7,1.7,'ivory',edge,.9)+
    p('M45 49L69 40 72 42Q71 53 77 60L76 65 52 75 44 68Q40 56 43 50Z','gold',edge,1.8)+
    p('M47 52L71 43Q70 54 76 61L53 70Q47 65 47 52Z','brass',edge,1.3)+
    line('M50 54L68 47','fff58d',2.1)+
    p('M52 69L77 59 78 64 53 75Z','steel',metal,1.4)+
    line('M56 69L75 61',white,1.3)
}
function crossover(){
 const spark=(x,y,size)=>g('translate('+x+' '+y+') scale('+size+')',
  p('M0 -9L2 -2 8 0 2 2 0 9 -2 2 -8 0 -2 -2Z','sun','995220',1.4))
 return shadow+
  e(39,41,28,28,'cone','4a378a',2.4)+
  line('M17 34Q20 21 34 18','fffefa',3)+
  p('M13 40C-17 80 81 42 70 24L65 23 61 18Q76 15 76 26C77 50 -13 86 6 47Z','gold','9a481f',1.8)+
  line('M11 58Q29 61 58 41','fffbd3',2)+
  g('translate(40 36) rotate(12)',p('M0 -22L6 -8 22 -7 11 4 14 19 0 12 -14 19 -11 4 -22 -7 -6 -8Z','sun','9f501f',2)+line('M-15 -5L-4 -6 0 -16',white,2.6))+
  spark(15,15,.95)+spark(60,9,.67)+spark(66,59,1)
}
const motifs = {road,home,shop,civic,green,landmark,crossover,bulldoze}
export function art(key) {
  const picture = motifs[key]()
  const id = 'town-paint-'+(++sequence)+'-'
  const defs = Object.entries(paints).map(([name,colors])=>{
    if (!picture.includes('#@'+name+')')) return ''
    const radial = colors[0].startsWith('@')
    const type = radial ? 'radialGradient' : 'linearGradient'
    const direction = radial ? 'cx="34%" cy="22%" r="80%"' : 'x1="36%" y1="0%" x2="53%" y2="100%"'
    const stops = colors.map((c,i)=>'<stop offset="'+(i/(colors.length-1))+'" stop-color="#'+c.replace('@','')+'"/>').join('')
    return '<'+type+' id="'+id+name+'" '+direction+'>'+stops+'</'+type+'>'
  }).join('')
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width="100%" height="100%" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round"><defs>'+defs+'</defs>'+picture.replaceAll('#@','#'+id)+'</svg>'
}
