// Autor: J.JEYSON
// Los datos del sitio (plantel, tablas, textos animados) estan en data.json.
// Si el navegador no puede leer data.json (por ejemplo al abrir index.html con doble clic),
// se usa la copia de DEFAULT que esta al final de este archivo.
var IMGS={tuchoantelo:'img/tuchoantelo.jpg',abrigomiguel:'img/abrigomiguel.jpg',ronaldarana:'img/ronaldarana.jpg',gimenezfabio:'img/gimenezfabio.jpg',murilhocazagrande:'img/murilhocazagrande.jpg',jcarce:'img/jcarce.jpg',astudillofederico:'img/astudillofederico.jpg'};
var L=['Nombre','Nacionalidad','Fecha de Nacimiento','Estatura','Peso','Club de Origen','Positivo','Negativo'];
var M=document.getElementById('mqt'),M1='',M2='';
function S(a){return a.map(function(r){return r.split('|')})}
function tb(h,r,hl){return '<table class="lt"><tr>'+h.map(function(x,i){return '<th'+(i?'':' class="l"')+'>'+x+'</th>'}).join('')+'</tr>'+S(r).map(function(x,i){return '<tr'+(hl&&i>=hl?' class="hl"':'')+'>'+x.map(function(c,j){return '<td'+(j?'':' class="l"')+'>'+c+'</td>'}).join('')+'</tr>'}).join('')+'</table>'}
function route(){var h=location.hash.slice(1),v=['historia','dirigencia','equipo','hinchada','estadisticas','chat','foro-albiverde','contacto'],a=v.indexOf(h)>-1;document.getElementById('home').hidden=a;v.forEach(function(n){document.getElementById(n).hidden=n!==h});if(M1){M.textContent=(a&&h!=='foro-albiverde'&&h!=='contacto')?M2:M1}if(a){window.scrollTo(0,0)}}
function render(D){
  M1=D.marquee.inicio;M2=D.marquee.paginas;
  document.getElementById('equipoTablas').innerHTML=D.equipo.map(function(g){return '<h4>'+g[0]+'</h4><table class="dt">'+g[1].map(function(p){return '<tr><td>'+(p[3]?'<img class="pf" src="'+IMGS[p[3]]+'" alt="'+p[0]+'">':'')+'</td><td>'+L.map(function(k,i){return '<span>'+k+':</span> '+(p[[0,1,2,9,9,4,9,9][i]]||'')}).join('<br>')+'</td></tr>'}).join('')+'</table>'}).join('');
  var H=['EQUIPO','PJ','PG','PE','PP','GF','GC','PTS','DIF'];
  document.getElementById('stPan').innerHTML='<h6>SERIE A</h6>'+tb(H,D.serieA)+'<h6>SERIE B</h6>'+tb(H,D.serieB)+'<div class="dd"><div><h6>TABLA DEL DESCENSO</h6>'+tb(['EQUIPO','PJ','PTOS','PROM.'],D.descenso,10)+'</div><div><h6 style="font-size:15px">RESULTADOS S\u00c9PTIMA FECHA</h6>'+D.resultados.map(function(r){return '<div class="rs"><i>Estadio: '+r[0]+'</i><span><em>'+r[1]+'</em><b>'+r[2]+'</b><em>'+r[3]+'</em></span></div>'}).join('')+'</div></div><h6>PARTIDOS DE LA PR\u00d3XIMA JORNADA</h6>'+D.proxima.map(function(p){return '<div class="pj"><b>'+p[0]+'</b><span>'+p[1]+'</span><span>\u00b7 Estadio: '+p[2]+'</span></div>'}).join('');
  route();
}
addEventListener('hashchange',route);
route();
fetch('data.json').then(function(r){return r.json()}).then(render).catch(function(){render(DEFAULT)});
var DEFAULT={
 "equipo": [
  [
   "ARQUEROS",
   [
    [
     "Pedro Higa",
     "Boliviano"
    ],
    [
     "Leonardo Fernández",
     "",
     "13/01/1974"
    ]
   ]
  ],
  [
   "DEFENSAS",
   [
    [
     "Miguel Abrigo",
     "Argentino",
     "",
     "abrigomiguel"
    ],
    [
     "Miguel Hoyos",
     "Boliviano",
     "11/03/1981"
    ],
    [
     "Lorgio Álvarez",
     "Boliviano",
     "29/06/1978"
    ],
    [
     "Ronald Arana",
     "Boliviano",
     "18/01/1977",
     "ronaldarana"
    ],
    [
     "Luis Alberto Gutiérrez",
     "",
     "15/01/1985"
    ],
    [
     "Wilson Escalante",
     "Boliviano",
     "06/05/1977"
    ]
   ]
  ],
  [
   "MEDIOCAMPISTAS",
   [
    [
     "Darwin Peña",
     "",
     "08/08/1977"
    ],
    [
     "Erwin Sánchez",
     "Boliviano",
     "19/10/1969"
    ],
    [
     "Richard Uriona",
     "Boliviano",
     "28/03/1973"
    ],
    [
     "Raúl Medeiros",
     "",
     "02/02/1975"
    ],
    [
     "Murilho Cazagrande",
     "Brasileño",
     "30/12/1975",
     "murilhocazagrande"
    ]
   ]
  ],
  [
   "DELANTEROS",
   [
    [
     "Augusto Andaveris",
     "",
     "05/05/1979"
    ],
    [
     "Roberto Torrez",
     "",
     "17/08/1980"
    ],
    [
     "Juan Carlos Arce",
     "Boliviano",
     "10/04/1985",
     "jcarce",
     "Academia \"Tahuichi\""
    ],
    [
     "Federico Astudillo",
     "Argentino",
     "",
     "astudillofederico"
    ],
    [
     "Fabio Giménez",
     "",
     "",
     "gimenezfabio"
    ],
    [
     "Gil Bala",
     "Brasileño"
    ]
   ]
  ]
 ],
 "serieA": [
  "1. San José|7|3|2|2|13|7|11|6",
  "2. The Strongest|7|3|2|2|9|9|11|0",
  "3. Bolívar|6|2|4|0|6|4|10|2",
  "6. Iberoamericana|6|2|2|2|6|9|8|-3",
  "4. Real Potosí|7|2|1|4|13|14|7|-1",
  "5. La Paz F.C.|7|1|3|3|9|13|6|-4"
 ],
 "serieB": [
  "1. Wilstermann|7|4|1|2|10|6|13|4",
  "2. Blooming|7|3|3|1|12|9|12|3",
  "3. Unión Central|7|4|0|3|10|9|12|1",
  "4. Oriente Petrolero|7|2|3|2|10|7|9|3",
  "5. Aurora|7|2|1|4|6|13|7|-7",
  "6. Real Santa Cruz|7|1|2|4|9|13|5|-4"
 ],
 "descenso": [
  "1. Bolívar|62|126|2.0323",
  "2. The Strongest|63|106|1.6825",
  "3. Wilstermann|63|105|1.6667",
  "4. Oriente Petrolero|63|93|1.4762",
  "5. Real Potosí|63|90|1.4286",
  "6. Aurora|63|86|1.3651",
  "7. San José|63|81|1.2857",
  "8. La Paz F.C.|29|37|1.2759",
  "9. Unión Central|63|76|1.2063",
  "10. Blooming|63|75|1.1905",
  "11. Iberoamericana|62|73|1.1774",
  "12. Real Santa Cruz|29|31|1.0690"
 ],
 "resultados": [
  [
   "Hernando Siles (La Paz)",
   "The Strongest",
   "2-6",
   "Real Potosi"
  ],
  [
   "Hernando Siles (La Paz)",
   "La Paz F.C.",
   "1-1",
   "Bolívar"
  ],
  [
   "Jesús Bermúdez (Oruro)",
   "San José",
   "1-2",
   "Iberoamericana"
  ],
  [
   "Félix Capriles (Cbba)",
   "Wilstermann",
   "2-3",
   "Blooming"
  ],
  [
   "Juan C. Durán (Santa Cruz)",
   "Real Sta. Cruz",
   "1-2",
   "Aurora"
  ],
  [
   "Juan C. Durán (Santa Cruz)",
   "Oriente Petrolero",
   "3-2",
   "Unión Central"
  ]
 ],
 "proxima": [
  [
   "Iberoamericana vs The Strongest",
   "Sábado 11 de septiembre",
   "Hernando Siles (15:30)"
  ],
  [
   "Real Potosí vs La Paz F.C.",
   "Domingo 12 de septiembre",
   "Mario Mercado (15:30)"
  ],
  [
   "Bolívar vs San José",
   "Domingo 12 de septiembre",
   "Hernando Siles (15:30)"
  ],
  [
   "Unión Central vs Wilstermann",
   "Domingo 12 de septiembre",
   "IV Centenario (16:00)"
  ],
  [
   "Aurora vs Oriente Petrolero",
   "Domingo 12 de septiembre",
   "Félix Capriles (15:30)"
  ],
  [
   "Blooming vs Real Santa Cruz",
   "Domingo 12 de septiembre",
   "Tahuichi Aguilera (18:00)"
  ]
 ],
 "marquee": {
  "inicio": "30 de Agosto- Oriente rompe el maleficio y derrota a Union Central por 3 a 2 --- Sección de Noticias --- Puedes visitar esta página desde su dirección alternativa: www.cluborientep.webcindario.com",
  "paginas": "14/05/2004 - Oriente empata ante Real 2 a 2 y posterga la levanta hasta la siguiente fecha --- Toda la actualidad del Club encuéntrala en la sección de Noticias --- Puedes visitar esta página desde su dirección alternativa: www.ClubOrientePetrolero.tk"
 }
};
