// Schematic industrial probes, drawn separately so tips and finishes read at mobile scale.
export function probe(index, sensor) {
  const id='probe'+index
  const gradient=(name,colors)=>`<linearGradient id="${id+name}">${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`
  const tube=(w,y,h,m='metal',r=1)=>`<rect width="${w}" x="${30-w/2}" y="${y}" height="${h}" rx="${r}" fill="url(#${id+m})"/>`
  const ridges=(n,w,y,h)=>Array.from({length:n},(_,i)=>tube(w,y+h*i,1.5,'rim')).join('')
  const lens=(color,r=7)=>`<circle cx="30" cy="125" r="${r+2}" fill="#000c15"/><circle cx="30" cy="125" r="${r}" stroke="${color}" stroke-width="1.4" fill="#13304d"/><circle cx="28" cy="123" r="1.6" fill="white"/>`
  const prongs=(n,h=29)=>Array.from({length:n},(_,i)=>`<g transform="translate(${(i-(n-1)/2)*10})">${tube(5,111,h,'metal',2)}</g>`).join('')
  const tips=[
    tube(29,108,29,'black',5)+ridges(3,30,110,3)+tube(21,136,5,'rim')+tube(14,140,3,'black'),
    tube(17,99,9,'black')+tube(8,105,43,'metal',4),
    tube(22,103,12,'black')+tube(11,112,25,'glass',3)+`<ellipse cx="30" cy="137" rx="6" ry="9" fill="url(#${id}glass)"/>`+prongs(2,15),
    prongs(2)+tube(25,105,12,'black',3),
    tube(33,101,40,'black',4)+lens(sensor.color)+tube(32,138,3),
    tube(32,106,35,'black',6)+lens(sensor.color,6)+ridges(2,32,110,3),
    prongs(3)+tube(32,105,13,'black',3),
    tube(15,110,26,'glass',5)+tube(9,128,15,'metal',4)+tube(23,105,9,'black')
  ]
  const width=[28,17,22,24,33,32,29,21][index]
  return `<svg viewBox="0 0 60 154" aria-hidden="true">
    <defs>
    ${gradient('metal',['#526e82','#aac0cf','#fff','#c0d1db','#879ca9','#415567','#a8c8d7'])}
    ${gradient('rim',['#284356','#90a8b8','#546f83','#264156','#1b2931'])}
    ${gradient('black',['#09131c','#314860','#4f6371','#182935','#09131c','#2b4050'])}
    ${gradient('glass',['#095481','#99ffff','#2199cb','#062c43'])}
    ${gradient('band',['#174052',sensor.color,'white',sensor.color,'#21576f'])}
    </defs>
    ${tube(7,4,23,'black',2)}${tube(13,14,16,'black',2)}${ridges(4,14,15,3)}
    ${tube(17,26,12)}${ridges(3,18,28,3)}${tube(width,35,78,index===2||index===3||index===7?'black':'metal',4)}
    ${tube(width+1,39,9,'black')}${tube(width+2,43,4,'band')}${tube(width,97,2,'rim')}
    ${tube(width,100,3,'band')}${tips[index]}
    <text x="30" y="73" text-anchor="middle" transform="rotate(-90 30 73)" font-size="6" font-family="Arial" font-weight="700" fill="${[2,3,7].includes(index)?'#daeffb':'#193443'}">PS · ${sensor.code}</text>
  </svg>`
}