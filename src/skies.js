// The same cottage across the bay, from first light to moonrise.
// Each row gives the sky, clouds, distant ridge, water, pasture, trees,
// walls, roof, windows, then the position and light of the sun or moon.
const moments = [
  ['514aa4 a184da ffa8b8 ffe5a9','e9b1ef ffdac8','a77ca7 705f9b','ffbeab 8777c0','8480a0 49527d','644e85 3e3865','fac6a8 bd8296','a8496d','ffe978',61,67,11,'fff0bf'],
  ['789cde ffb89d ffd472 fff6b4','fff1ca ffa891','df987c 998596','ffe392 f88165','f4ce51 9a913b','a89539 745140','fff3ad eba253','de5430','fffba4',70,50,15,'ffffde'],
  ['2eaaea 61d5fc 93ecff fbf7be','ffffff d5f6ff','87d4bf 4eaea2','c3ffef 40bbec','cef359 7abb31','8ccb3b 2d8d4a','fffbd9 f6c988','ed5032','3372ab',66,28,13,'ffec64'],
  ['1668d5 289beb 5acffa c1f8ff','ffffff cceaff','6cced2 39a2b2','98f8fa 0da9ef','bde94d 51b535','6bce3a 18834d','fffce1 e9b06b','fa4a26','2267a0',83,20,12,'ffffbd'],
  ['479ee9 80cef3 ffdc9a fff299','fff9d5 ffc997','abc6a9 6ca39c','ffe6b3 42b4df','f9ea55 80b236','b0c339 447f42','fff6bf f4ac6c','ed4521','4e7793',101,32,15,'ffdf55'],
  ['b342a4 fa6173 ff9838 ffe775','ffc486 ff7b65','d56769 8f4466','ffbe47 f4534c','f18836 8c3e4b','a34347 552944','ffbf6f dd7254','912846','ffed74',101,54,16,'fff6a2'],
  ['252576 6642c2 ba64d1 ffa68b','9e73df f6a1d4','8653ad 533689','fb99cb 514acc','7353a3 3f337a','562d82 292151','c594d7 735597','57234d','ffdd66',119,25,8,'fff6c1'],
  ['07133e 122775 2543ab 416bd0','294998 4962ae','3051a7 172e72','4e7fe3 233fa0','204587 112760','1b316c 101641','8185b2 495089','361e4f','ffd764',101,28,16,'fff7c1']
]
let uid = 0
export function skyArt(index) {
  const [sky,cloud,hills,water,grass,trees,wall,roof,window,x,y,r,light] = moments[index]
  const id = 'sunbay-sky-'+(++uid)+'-'
  const url = k => 'url(#'+id+k+')'
  const defs = Object.entries({sky,cloud,hills,water,grass,trees,wall}).map(([name,palette]) => {
    const colors = palette.split(' ')
    return '<linearGradient id="'+id+name+'" x2="0%" y2="100%">'+colors.map((c,i) =>
      '<stop offset="'+i/(colors.length-1)+'" stop-color="#'+c+'"/>').join('')+'</linearGradient>'
  }).join('')+'<radialGradient id="'+id+'glow"><stop stop-color="#'+light+'"/><stop offset="1" stop-color="#'+light+'" stop-opacity="0"/></radialGradient>'
  const p = (d,fill,opacity=1) => '<path d="'+d+'" fill="'+fill+'" opacity="'+opacity+'"/>'
  const dot = (a,b,size,fill,opacity=1) => '<circle cx="'+a+'" cy="'+b+'" r="'+size+'" fill="'+fill+'" opacity="'+opacity+'"/>'
  const at = (a,b,s,body) => '<g transform="translate('+a+' '+b+') scale('+s+')">'+body+'</g>'
  const puff = (a,b,s,opacity) => at(a,b,s,
    p('M-30 0Q-30-4-20-5Q-18-13-9-11C-5-26 15-24 16-9Q26-9 27-4Q36-4 37 0Z',url('cloud'),opacity))
  const stars = [[15,12],[46,8],[72,21],[97,9],[143,18],[129,36],[35,26],[8,38],[63,6],[54,39],[84,44],[122,11],[145,46],[22,47],[81,12]]
  const sparkle = 'M0-5L1-1 4 0 1 1 0 5-1 1-4 0-1-1Z'
  const night = index>=6
  const starfield = night || index===0 ? stars.slice(0,index===7?15:index===6?8:5).map(([a,b],i) =>
    i%4===0 ? at(a,b,.8,p(sparkle,'#fffde1')) : dot(a,b,i%2?1.25:1.6,'#fff8e6',.82)).join('') : ''
  const sun = dot(x,y,night?42:51,url('glow'),night?.44:.8)+
    (night ? at(x,y,r/16,p('M-1-16A16 16 0 1 0 15 4A14 14 0 0 1-1-16Z','#'+light)) :
      dot(x,y,r+5,'#fff5b1',.24)+dot(x,y,r,'#'+light)+
      (index>=2&&index<=4 ? Array.from({length:10},(_,i)=>
        '<path transform="translate('+x+' '+y+') rotate('+(i*36)+')" d="M0 '+(r+5)+'v4" stroke="#fff9c9" stroke-width="2.5" stroke-linecap="round"/>').join('') : ''))
  const skyDetail = puff(9+index*3,36-(index%3)*6,.85,night?.42:.94)+
    puff(148+index,46-(index%4)*5,.95,night?.5:.85)+
    puff(night?72:128,16+(index%3)*6,.43,night?.29:.74)+
    puff(36,48,.4,.64)+
    (index>0&&!night ? at(index<4?111:48,index===4?39:34,.87,p('M-12 0Q-6-2-3 2Q0-2 6-2Q0 0-3 6Q-7 1-12 0M5-7Q9-8 12-5Q15-9 19-8Q15-6 12-2Q9-6 5-7','#41436b',.8)) : '')
  const bay = p('M0 44Q15 40 29 50Q46 44 61 56Q71 55 82 61Q91 55 99 58Q117 49 131 52Q148 40 160 40V76H0Z',url('hills'))+
    p('M0 54Q40 49 77 66Q96 68 126 55Q145 48 160 51V75H0Z',url('trees'),.42)+
    p('M0 65H160V100H0Z',url('water'))+
    at(x,65,1,p('M-16 0H17L6 2H-11ZM-7 4H11V6H-7ZM-14 8H4V10H-14ZM-5 12H11L7 14H-5ZM-8 16H2V18H-8Z','#'+light,index===0?.3:.88))+
    p('M21 69H47V70H21ZM56 73H64V74H56ZM116 71H130V72H116ZM81 87H99V88H81Z','#fffde1',.54)
  const pine = (a,b,s) => at(a,b,s,p('M-2 0V-5H-10L-4-15H-8L-3-23H-6L0-36 6-23H3L8-15H4L10-5H2V0Z',url('trees')))
  const land = p('M0 70Q25 62 65 78Q83 82 91 87Q127 69 160 67V100H0Z',url('grass'))+
    pine(15,75,1)+pine(59,80,.64)+pine(148,78,.89)+pine(136,80,.58)+
    p('M0 85Q40 76 81 91Q115 79 160 78V100H0Z',url('trees'),.68)
  const cottage = p('M23 65L34 54H48L54 65V79H23Z',url('wall'))+
    p('M40 65H54V79H40Z','#573047',.29)+
    p('M45 56V48H49V57Z','#'+roof)+
    p('M18 66L31 52H48L58 66H40L32 58 25 66Z','#'+roof)+
    p('M30 78V71A3 3 0 0 1 36 71V78ZM43 69H47V74H43ZM49 69H52V74H49Z','#'+window)+
    dot(32,64,2,'#'+window)+
    p('M0 81Q24 71 59 82Q88 94 108 100H0Z',url('grass'))+
    p('M160 79Q125 81 88 100H160Z',url('grass'))+
    p('M29 78Q53 80 37 85Q27 90 66 100H80Q32 87 44 85Q54 79 35 78Z',night?'#9388d4':'#fff2ac',.62)
  return '<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>'+defs+'</defs>'+
    '<rect width="160" height="69" fill="'+url('sky')+'"/>'+starfield+sun+skyDetail+bay+land+cottage+'</svg>'
}
