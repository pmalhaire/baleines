// Les extrémités de chaque silhouette coïncident avec les bords du viewBox.
const drawReferences = (() => {
 const wheel=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#071d2b" stroke="currentColor" stroke-width="1"/><circle cx="${x}" cy="${y}" r="${r*.51}" fill="currentColor"/>`;
 const items=[
  ['Bus',12,'240 62',`
   <path d="M0 49 2 14Q3 5 13 5H222Q240 5 240 14V54H0Z M62 5 69 0H165L173 5" />
   <path fill="#123548" d="M4 35 6 14Q7 9 14 9H23V35Z M27 9H48V51H27Z M52 9H135V35H52Z M139 9H161V51H139Z M165 9H235V35H165Z"/>
   <path stroke="currentColor" stroke-width="2" d="M37 9V51M79 9V35M107 9V35M150 9V51M188 9V35M212 9V35"/>
   <path stroke="#248c91" stroke-width="4" d="M0 43H25M50 43H137M163 43H240"/>
   <path fill="#fff5c3" d="M0 46H8V50H0Z"/>${wheel(61,51,10)}${wheel(194,51,10)}`],
  ['Voiture',4,'120 45',`
   <path d="M0 36V26Q0 21 9 19L29 15 46 3Q51 0 61 0H86Q92 0 99 5L114 16Q119 19 119 26L120 36Q59 40 0 36Z"/>
   <path fill="#123548" d="M38 15 50 5Q52 4 57 4H68V15ZM72 4H87L104 15H72Z"/>
   <path stroke="#fff" stroke-width="3" d="M2 25H13"/>${wheel(24,34,10)}${wheel(96,34,10)}`],
  ['Personne',1.75,'175 64',`
   <g transform="translate(0 64) rotate(-90)">
    <path fill="#8bb2c6" d="M37 29Q44 28 47 40L52 58 61 74Q65 82 59 83L54 77 44 61 36 45Z"/>
    <path fill="#8bb2c6" d="M32 81L44 83 48 121 56 164 64 169V173H49L37 132 28 101Z"/>
    <path d="M25 19Q19 16 21 7Q23 0 32 0Q41 0 41 10L44 14 41 15Q42 22 36 22L37 27 43 31Q47 41 42 57L40 71Q45 80 40 95L30 126Q30 141 17 166L25 171V175H8L9 166 17 130 18 118 21 93Q16 85 21 71L18 48 15 61 7 80Q6 87 2 87L0 80 6 59 13 34Q14 29 26 26Z"/>
    <path fill="#388ba3" d="M14 34Q16 29 25 26Q33 32 37 26L43 31Q47 41 42 57L41 72H20L18 48 10 46Z"/>
    <path fill="#75d9d4" d="M14 34Q19 28 23 37L21 48 10 46Z"/>
    <path fill="#86acbf" d="M21 13Q18 0 32 0Q40 0 41 6L32 7 29 14 26 18Z"/>
   </g>`]
 ];
 const draw=(track,end,index)=>{
  track.innerHTML=items.map(([name,length,box,shape],i)=>index!=null && index!==i ? '' : `
    <div class="ref-${i}"><svg aria-hidden="true" viewBox="0 0 ${box}" fill="currentColor" style="width:${100*length/end}%">${shape}</svg>
    <span>${name} <b>${meters(length)}</b></span></div>`).join('');
 };
 draw.lengths=items.map(item=>item[1]);
 return draw;
})();
