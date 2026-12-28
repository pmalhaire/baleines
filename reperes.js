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
  ['Personne',1.75,'175 38',`
   <circle cx="11" cy="19" r="11"/>
   <path d="M18 14H24L29 5 78 1Q84 2 81 7L42 11 76 10 119 12 168 14 170 6Q175 4 175 11V18H85V20H175V28Q174 35 170 32L168 25 119 26 76 28 42 27 81 31Q84 36 78 37L29 33 24 24H18Z"/>`]
 ];
 return (id,end)=>{
  const track=document.getElementById(id);
  track.innerHTML=items.map(([name,length,box,shape])=>`
    <div><svg aria-hidden="true" viewBox="0 0 ${box}" fill="currentColor" style="width:${100*length/end}%">${shape}</svg>
    <span>${name} <b>${meters(length)}</b></span></div>`).join('');
 };
})();
