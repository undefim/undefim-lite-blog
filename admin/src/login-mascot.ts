// The mascot on the login page, drawn on a 44x33 grid at the campfire's pixel size. The shared 22x16 sprite
// (src/lib/kiln-art.mjs) has too few pixels for hands that read as hands, and covering its eyes is this page's one big
// gesture. Class names match the shared sprite so its poses (blink, gaze, cheer, startled, hop) keep working;
// login-mascot.css adds the shy pose.
const rect=(cls:string,x:number,y:number,w=1,h=1)=>`<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
const GRID=44;

// Text sprites: one character per pixel, horizontal runs merged into one rect. `mirror` flips across the body axis.
const inks:Record<string,string>={X:'lm-skin',L:'lm-light',H:'lm-shine',S:'lm-shade',o:'lm-line',E:'lm-eye',W:'lm-glint',w:'lm-glint-soft',C:'lm-cheek',M:'lm-mouth'};
function sprite(rows:string[],x:number,y:number,mirror=false){
 let out='';
 rows.forEach((row,dy)=>{for(const run of row.matchAll(/([^.])\1*/g)){
  const width=run[0].length,left=x+run.index;
  out+=rect(inks[run[1]],mirror?GRID-left-width:left,y+dy,width);
 }});
 return out;
}
const pair=(rows:string[],x:number,y:number)=>sprite(rows,x,y)+sprite(rows,x,y,true);

const body=[
 '....LLLLLLLLLLLLLLLLLLLLLL....',
 '..LLLLLLLLLLLLLLLLLLLLLLLLLL..',
 '.LLHHHHHLLXXXXXXXXXXXXXXXXXXX.',
 '.LHHHHLLXXXXXXXXXXXXXXXXXXXXX.',
 ...Array(15).fill('XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'),
 'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX',
 '.SSSSSSSSSSSSSSSSSSSSSSSSSSSS.',
 '...SSSSSSSSSSSSSSSSSSSSSSSS...'
];
const eye=['.EE.','WWEE','WWEE','EEEE','EEwE','.EE.'];
const eyeHappy=['.EEEE.','EE..EE','E....E'];
const sideArm=['.XXXX','XXXXX','XXXXX','XXXXX','.SSSS'];
// Elbow out to the side, hand up over the eye. A dark contour, not a lighter colour, separates it from the face.
const coverArm=[
 '........ooooooo...',
 '.......oLLoLLoLo..',
 '......oLLLoLLoLLo.',
 '......oXXXoXXoXXXo',
 '......oXXXXXXXXXXo',
 '......oXXXXXXXXXXo',
 '....ooXXXXXXXXXXXo',
 '..ooXXXXXXXXXXXXXo',
 '.oXXXXXXXXXXXXXSo.',
 '.oXXXXXXXXSSSSoo..',
 '..oXXXSSoooooo....',
 '...ooooo..........'
];

export function loginMascotMarkup({size=3,label='像素吉祥物，点击查看小提示'}={}){
 // Legs reach up behind the body so a jump never opens a gap between them.
 const legs=(...xs:number[])=>xs.map(x=>rect('lm-skin',x,22,4,8)+rect('lm-shade',x,30,4,1)).join('');
 return `<button type="button" class="mascot login-mascot" aria-label="${label}"><svg width="${GRID*size}" height="${33*size}" viewBox="0 0 ${GRID} 33" shape-rendering="crispEdges" aria-hidden="true">`+
  `<g class="mascot-shadow lm-shadow">${rect('',9,31,26)}${rect('',12,32,20)}</g>`+
  `<g class="lm-figure"><g class="mascot-legs-a">${legs(10,24)}</g><g class="mascot-legs-b">${legs(16,30)}</g>`+
  `<g class="mascot-body"><g class="lm-sway">`+
   `<g class="mascot-arm mascot-arm-l">${sprite(sideArm,3,15)}</g><g class="mascot-arm mascot-arm-r">${sprite(sideArm,3,15,true)}</g>`+
   sprite(body,7,5)+
   `<g class="lm-cheeks">${pair(['CCC','CCC'],9,20)}</g>`+
   `<g class="lm-cheeks-shy">${pair(['CCCCC','CCCCC'],12,22)}</g>`+
   `<g class="mascot-look">`+
    `<g class="mascot-eyes eyes-open"><g class="lm-eye-l">${sprite(eye,13,13)}</g><g class="lm-eye-r">${sprite(eye,27,13)}</g></g>`+
    `<g class="mascot-eyes eyes-closed">${pair(['EEEEEE'],12,17)}</g>`+
    `<g class="mascot-eyes eyes-happy">${pair(eyeHappy,12,14)}</g>`+
   `</g>`+
   `<g class="lm-mouth-smile">${sprite(['M..M','.MM.'],20,20)}</g>`+
   `<g class="lm-mouth-shy">${sprite(['M..M','.MM.'],20,22)}</g>`+
   // Outer groups play the entrance, inner ones the peeks, so stopping the peeks never replays the entrance.
   `<g class="lm-cover"><g class="lm-arm-l"><g class="lm-paw-l">${sprite(coverArm,3,11)}</g></g><g class="lm-arm-r"><g class="lm-paw-r">${sprite(coverArm,3,11,true)}</g></g></g>`+
  `</g></g></g></svg></button>`+
  `<span class="mascot-bubble" role="status" aria-live="polite"></span>`;
}
