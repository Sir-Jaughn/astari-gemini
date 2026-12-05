// Original vector schematics. Run with node scripts/draw-equipment.mjs.
import {writeFileSync} from 'node:fs';

const defs=`<defs>
  <linearGradient id="shell" x1="0" x2="1"><stop stop-color="#182d40" stop-opacity=".5"/><stop offset=".45" stop-color="#86bac9" stop-opacity=".3"/><stop offset=".6" stop-color="#c4e9ea" stop-opacity=".45"/><stop offset="1" stop-color="#243d52" stop-opacity=".5"/></linearGradient>
  <radialGradient id="core"><stop stop-color="#e2fff8"/><stop offset=".18" stop-color="#8ae3df"/><stop offset=".5" stop-color="#42778c" stop-opacity=".45"/><stop offset="1" stop-color="#31546e" stop-opacity="0"/></radialGradient>
  <pattern id="mesh" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 8L8 0M0 0L8 8" stroke="#83c6d2" stroke-width=".3" opacity=".3"/></pattern>
</defs>`;
const path=d=>`<path d="${d}"/>`;
const ribs=Array.from({length:9},(_,i)=>{
  const y=143+i*8,w=40-i*2;
  return path(`M178 ${y}Q${180-w} ${y-15} ${180-w} ${y+2}Q${180-w+5} ${y+14} 176 ${y+10}M182 ${y}Q${180+w} ${y-15} ${180+w} ${y+2}Q${180+w-5} ${y+14} 184 ${y+10}`);
}).join('');
const spine=Array.from({length:18},(_,i)=>`<rect x="176" y="${123+i*8}" width="8" height="5" rx="2"/>`).join('');
const head=`<path fill="url(#shell)" d="M159 74C155 32 205 32 201 74L199 94 191 110 180 116 169 110 161 94Z"/><path d="M164 66Q180 54 196 66M161 75Q180 63 199 75M163 86Q180 76 197 86M168 101Q180 94 192 101M172 49Q164 78 176 110M188 49Q196 78 184 110M170 114L169 128M190 114L191 128"/>`;
const torso=`<path fill="url(#shell)" d="M169 123L147 130Q133 135 138 158L149 193Q155 216 148 238L145 255Q151 278 165 282L180 276 195 282Q209 278 215 255L212 238Q205 216 211 193L222 158Q227 135 213 130L191 123Z"/>${ribs}${spine}<path d="M147 135L177 142M213 135L183 142M155 221Q165 229 173 223M205 221Q195 229 187 223M152 235Q164 244 174 235M208 235Q196 244 186 235M148 254L172 267 180 276 188 267 212 254M163 282L172 267M197 282L188 267"/>`;
const arm=`<path fill="url(#shell)" d="M-12 0Q-25 8-20 32L-12 74Q-7 84-11 94C-18 114-14 135-9 157L-10 165-17 180Q-19 187-15 187L-8 176-10 194Q-9 199-6 194L-2 179-2 199Q1 203 2 197L4 180 7 197Q10 200 10 193L10 178 14 190Q18 191 16 185L11 164 9 155C17 126 20 109 12 94Q7 84 13 74L21 32Q25 9 12 0Z"/><path d="M-14 14Q0 1 15 14M-17 25Q0 12 17 25M-14 35L-5 70M14 35L5 70M-9 79Q0 85 10 79M-9 94L-3 151M10 94L4 151M-8 159L9 159M-7 166L8 166M-3 169L-2 179M3 169L4 180"/><ellipse cy="85" rx="9" ry="6"/>`;
const leg=`<path fill="url(#shell)" d="M-20 0Q-25 30-15 69L-11 84Q-10 91-13 101C-20 122-14 147-8 171L-8 184Q-17 193-17 202L-10 207H13Q21 205 17 195L9 182 10 169C19 136 19 120 13 101Q9 90 12 81C23 46 25 19 20 0Z"/><path d="M-16 14Q0 24 17 14M-14 24L-4 72M14 24L4 72M-10 83Q0 90 11 83M-9 103L-2 168M10 103L4 168M-8 181L9 181M-12 195Q0 188 14 196M-8 198L-8 205M-3 197V205M2 196V205M7 196V205"/><ellipse cy="93" rx="10" ry="7"/>`;
const body=`${torso}${[-1,1].map(d=>`<g transform="translate(${180+d*55} 135) rotate(${-d*9})">${arm}</g><g transform="translate(${180+d*23} 278) rotate(${-d*2})">${leg}</g>`).join('')}${head}`;
const orb=`<circle cx="180" cy="180" r="145" fill="url(#core)" stroke="none"/>${[45,73,112,138].map(r=>`<circle cx="180" cy="180" r="${r}" stroke-dasharray="${r===112?'3 7':'180 12'}"/>`).join('')}<ellipse cx="180" cy="180" rx="138" ry="42"/><ellipse cx="180" cy="180" rx="45" ry="138" transform="rotate(30 180 180)"/>${Array.from({length:16},(_,i)=>`<g transform="rotate(${i*22.5} 180 180)"><path d="M180 29V48M180 67V93"/><circle cx="180" cy="29" r="2"/></g>`).join('')}<path d="M164 170L180 160 196 170V190L180 200 164 190Z" fill="url(#shell)"/>`;
function svg(viewBox,content){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">${defs}<g fill="none" stroke="#8cbccf" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round">${content}</g></svg>\n`;}
const save=(name,box,content)=>writeFileSync(new URL(`../assets/images/${name}.svg`,import.meta.url),svg(box,content));
save('equipment-anatomy','0 30 360 470',body);
save('equipment-ai-orb','0 0 360 360',orb);
const crop=(content,box,x,y)=>`<svg x="${x}" y="${y}" width="100" height="100" viewBox="${box}">${content}</svg>`;
save('equipment-components','0 0 300 200',[
  crop(head,'145 35 70 95',0,0),crop(torso,'125 118 110 172',100,0),
  crop(arm,'-40 -5 80 215',200,0),crop(leg,'-40 -5 80 220',0,100),
  crop(spine,'160 120 40 150',100,100),crop(orb,'20 20 320 320',200,100)
].join(''));
const circuits=Array.from({length:6},(_,i)=>`<svg x="${i%3*100}" y="${Math.floor(i/3)*100}" width="100" height="100" viewBox="0 0 100 100"><circle cx="50" cy="50" r="32" stroke-dasharray="${i+2} 6"/><path d="M10 50H30M70 50H90M50 10V30M50 70V90"/>${[
  '<path d="M35 35H65V65H35ZM42 42H58V58H42Z"/>',
  '<path d="M25 50Q50 20 75 50Q50 80 25 50Z"/><circle cx="50" cy="50" r="9"/>',
  '<path d="M35 65L45 50 35 35M65 35L55 50 65 65M45 50H55"/>',
  '<path d="M35 35H65L60 60 50 70 40 60Z"/>',
  '<path d="M35 35H65V65H35M42 43H58M42 50H58M42 57H53"/>',
  '<path d="M43 58L36 65Q25 68 29 57L40 46Q48 42 53 47M57 42L64 35Q75 32 71 43L60 54Q52 58 47 53M41 59L59 41"/>'
][i]}</svg>`).join('');
save('equipment-ai-components','0 0 300 200',circuits);
