// Les extrémités de chaque silhouette coïncident avec les bords du viewBox.
const sizeReferences = (() => {
 const wheel=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#071d2b" stroke="currentColor" stroke-width="1"/><circle cx="${x}" cy="${y}" r="${r*.51}" fill="currentColor"/>`;
 const items=[
  ['Poids lourd',18.75,'375 80',`
   <path fill="#799abb" d="M25 57H195V69H25ZM190 59H233V64H190ZM213 54H374V68H213Z"/>
   <path d="M0 68V42L7 17Q9 11 18 11L33 2H48V62H38L32 54H13L8 68Z"/>
   <path fill="#103047" d="M4 40 10 19H15V40ZM18 19H39V35L24 40H18Z M0 46H10V57H0Z"/>
   <path fill="#ffefb6" d="M0 60H8V65H0Z"/>
   <rect x="53" width="142" height="55" rx="3"/><rect x="213" width="162" height="55" rx="3"/>
   <path stroke="#446790" stroke-width="3" d="M53 49H195M213 49H375M67 6V43M181 6V43M227 6V43M361 6V43"/>
   <path stroke="#e4f6ff" stroke-width="3" d="M58 5H190M218 5H370"/>
   ${[22,141,166,268,293].map(x=>wheel(x,69,10.5)).join('')}`],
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

 ];
 return items;
})();
