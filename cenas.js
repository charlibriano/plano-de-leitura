// ═══════════════════════════════════════════════════════════════
// CENAS — a paisagem da leitura do dia
//
// Cada parte da Bíblia tem um lugar (jardim, arca, mar aberto, templo…).
// A cena começa de noite e amanhece conforme as leituras são marcadas:
//   t = 0 noite · 1 e 2 madrugada clareando · 3 dia claro
//
// Uso (window.Cena):
//   Cena.mostrar(livro, capitulo, t)   → pinta a cena grande, animando até t
//   Cena.miniatura(livro, capitulo, t) → <svg> pequeno e parado
//   Cena.porNome(nome, t)              → miniatura de um lugar pelo nome
//   Cena.imagem(livro, capitulo, t, S) → <svg> quadrado para gerar imagem
//
// Para criar um lugar novo: cores em LUGAR, desenho em DESENHO e a regra em lugarDe().
// Carregado antes do script principal do index.html.
// ═══════════════════════════════════════════════════════════════
(function(){
  // cores em pleno dia; a noite sai da mistura delas com o índigo
  const LUGAR = {
    jardim:    { longe:"#8CC5C9", meio:"#4DB07A", perto:"#2C9560", chao:"#17734A", trilha:"#FBE3A4", a:"#1E7D4F", b:"#F4553D", c:"#6B4226" },
    arca:      { longe:"#7DB9DE", meio:"#2E93CC", perto:"#1B78B5", chao:"#0E5A92", trilha:"#FFF0B8", a:"#A8602F", b:"#7C4220", c:"#F3C98B" },
    tenda:     { longe:"#E9B07E", meio:"#E08F4F", perto:"#C96F3B", chao:"#9C4B2C", trilha:"#FFE3AE", a:"#F7E9D0", b:"#D9BE95", c:"#7A2E3A", palma:"#3C8A55" },
    egito:     { longe:"#F0C27B", meio:"#E5A754", perto:"#2F9AA8", chao:"#B97A35", trilha:"#FFE9B5", a:"#F6CF86", b:"#CC8A3E", c:"#6B4226", palma:"#3C8A55" },
    mar:       { longe:"#9FD8E8", meio:"#22A6BD", perto:"#0F86A3", chao:"#B5834C", trilha:"#F8DDA0", a:"#0C6F8E", b:"#6FD6E0", c:"#E8FBFF" },
    sinai:     { longe:"#D99A84", meio:"#C46F5C", perto:"#A9553F", chao:"#7E3B2E", trilha:"#FFDCA8", a:"#B4604E", b:"#8C4238", c:"#FFF4E0" },
    deserto:   { longe:"#F0C08C", meio:"#E3A05E", perto:"#D08343", chao:"#A65F2F", trilha:"#FFE8BE", a:"#F4E7D3", b:"#A5283F", c:"#6B3A22", palma:"#4B8F5A" },
    muralha:   { longe:"#B7CFA2", meio:"#8DB06B", perto:"#6C9150", chao:"#4C6E3A", trilha:"#F7E2AE", a:"#E2BE8C", b:"#BF935D", c:"#7A5634" },
    campo:     { longe:"#A9CBB0", meio:"#E8BF55", perto:"#DDA23A", chao:"#B0772A", trilha:"#FFEDBE", a:"#F6D676", b:"#C98A2B", c:"#F3E4CB" },
    trono:     { longe:"#C5B7D8", meio:"#9CB27C", perto:"#7A9560", chao:"#4F6E47", trilha:"#FBE6B8", a:"#F2D9AC", b:"#D0A46A", c:"#A5283F" },
    templo:    { longe:"#B9C9DE", meio:"#A9B98C", perto:"#8C9F6E", chao:"#5E7550", trilha:"#FFF0CC", a:"#FFF3DC", b:"#E0B25C", c:"#B4823A" },
    babilonia: { longe:"#D7A7A0", meio:"#C08A62", perto:"#3E8E9E", chao:"#8A5A3C", trilha:"#FBDDAE", a:"#D79A5C", b:"#A9683A", c:"#3F8A58", palma:"#3C8A55" },
    rebanho:   { longe:"#9ACBC0", meio:"#7CC079", perto:"#57A65C", chao:"#2F8048", trilha:"#8FD8EE", a:"#FFFDF5", b:"#4A3A33", c:"#2C6E45" },
    galileia:  { longe:"#94BFA0", meio:"#5CA6CF", perto:"#2F86BC", chao:"#1C6699", trilha:"#FFF2C6", a:"#A3582D", b:"#FFF7E6", c:"#6F3A1F" },
    belem:     { longe:"#B9AFCF", meio:"#CDA878", perto:"#B38B5B", chao:"#7E6240", trilha:"#FFE9BC", a:"#F0DAB4", b:"#CBA674", c:"#7A5634", palma:"#3C8A55" },
    calvario:  { longe:"#D8A9A0", meio:"#A98A78", perto:"#7E6A5E", chao:"#574A48", trilha:"#FBE1B6", a:"#4A2E22", b:"#6A4636", c:"#A5283F" },
    tumulo:    { longe:"#A7D0C0", meio:"#74B37C", perto:"#55995F", chao:"#357546", trilha:"#FFF0C2", a:"#C9BBA6", b:"#A3937D", c:"#F27C9B" },
    estrada:   { longe:"#B8C7A8", meio:"#A6B56C", perto:"#87994F", chao:"#5F7339", trilha:"#EBDDC4", a:"#F6EBD6", b:"#D3BF9C", c:"#4F7A46" },
    navio:     { longe:"#8AAFD0", meio:"#3C7FB5", perto:"#27659B", chao:"#174B7B", trilha:"#FFF0B8", a:"#9A5429", b:"#FFF3DD", c:"#6B3418" },
    cidade:    { longe:"#C7D9F5", meio:"#A8D8B9", perto:"#6FBF93", chao:"#3C9A74", trilha:"#A6EAF7", a:"#FFF2C4", b:"#F6C453", c:"#FFFFFF" }
  };
  // três céus que se revezam, para dias seguidos não ficarem iguais
  const CEUS = [
    [["#0F0E38","#2A2268","#6A3F98"],["#231A66","#7A3D9E","#F0708C"],["#4338A8","#DB5F9A","#FFB45E"],["#1767CC","#49A9F2","#FFE79C"]],
    [["#0B1440","#1B2F6E","#3E5CA0"],["#1C2A78","#5A4FA8","#E9839A"],["#2F4DB0","#B879B8","#FFC27A"],["#0F74C4","#4FC0E8","#FFF0B4"]],
    [["#160C3C","#43205F","#8A3F7C"],["#32175F","#9A3A78","#FF8A6A"],["#5A35A0","#EE6A78","#FFC35A"],["#2A62C9","#7FA8F0","#FFDCA6"]]
  ];
  const INDIGO = "#17144A";
  const rgb = h => [1,3,5].map(i => parseInt(h.slice(i, i+2), 16));
  const mix = (x, y, k) => { x = rgb(x); y = rgb(y); return "#" + x.map((v,i) => Math.round(v + (y[i]-v)*k).toString(16).padStart(2,"0")).join(""); };
  const FOGO = "M11 1c2 6 9 9 9 16a9 9 0 0 1-18 0c0-4 2-6 4-8 0 3 1 5 3 5-1-5 0-9 2-13z";

  // ── peças ──
  const morros = `<path d="M-60 270C20 226 96 250 140 232C190 210 236 252 290 226C340 206 400 240 460 222V980H-60Z" fill="var(--longe)"/><path d="M-60 312C50 268 130 300 200 288C270 276 340 262 460 296V980H-60Z" fill="var(--meio)"/>`;
  const frente = `<path d="M-60 384C50 338 110 352 150 380C210 420 300 350 460 372V980H-60Z" fill="var(--perto)"/><path d="M-60 506C70 460 160 500 230 520C300 536 360 496 460 490V980H-60Z" fill="var(--chao)"/>`;
  const trilha = `<path d="M96 980L96 780C120 640 292 560 262 474C240 410 120 410 150 352C166 322 214 318 206 292L198 292C196 314 132 322 112 356C74 424 178 440 176 490C172 560 -40 640 -90 780V980Z" fill="var(--trilha)"/>`;
  const palmeira = (x,y,s,cor) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="cnBrisa"><path d="M-3 0C-5 -40 5 -70 2 -104H8C12 -70 4 -40 7 0Z" fill="var(--c)"/><g fill="${cor || "var(--palma)"}"><path d="M5 -104C-16 -124 -44 -112 -52 -88C-34 -100 -16 -100 5 -104Z"/><path d="M5 -104C26 -126 52 -112 60 -88C42 -100 24 -100 5 -104Z"/><path d="M5 -104C-8 -138 -36 -138 -44 -124C-24 -124 -10 -116 5 -104Z"/><path d="M5 -104C16 -138 46 -138 52 -122C34 -124 18 -116 5 -104Z"/><path d="M5 -104C-6 -90 -22 -76 -24 -58C-10 -72 2 -86 5 -104Z"/><path d="M5 -104C18 -90 32 -76 32 -58C20 -72 8 -86 5 -104Z"/></g></g></g>`;
  const onda = (y, h, cor) => `<path d="M-65 ${y}q32 ${-h} 65 0${"t65 0".repeat(10)}V980H-65Z" fill="var(--${cor})"/>`;
  const brilho = `<g fill="var(--trilha)" opacity=".7"><rect x="150" y="372" width="70" height="6" rx="3"/><rect x="120" y="394" width="110" height="7" rx="3"/><rect x="160" y="418" width="60" height="7" rx="3"/><rect x="90" y="452" width="150" height="8" rx="4"/><rect x="130" y="484" width="80" height="8" rx="4"/></g>`;
  const pedra = `<path d="M150 446C154 420 180 424 196 418C226 412 254 416 268 432C274 438 278 444 280 448L300 470H130Z" fill="var(--c)"/>`;
  const casa = (x,y,w,h,k) => `<path d="M${x} ${y}h${w}v${-h}h${-w}z" fill="var(--${k||"a"})"/><path d="M${x+w} ${y}h${w*.3}v${-h}h${-w*.3}z" fill="var(--b)"/><rect x="${x-3}" y="${y-h-4}" width="${w*1.3+6}" height="5" fill="var(--b)"/><rect x="${x+w*.2}" y="${y-h*.72}" width="${w*.22}" height="${h*.28}" fill="var(--janela)"/>`;
  const ameia = (x,y,w,h,n) => { const d = w/(2*n-1); let p = `M${x} ${y}V${y-h}`; for (let i=0;i<2*n-1;i++) p += `h${d}` + (i<2*n-2 ? (i%2 ? "v-8" : "v8") : ""); return p + `V${y}Z`; };
  const cruz = (x,y,s,cor) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-4 0V-66H-26V-75H-4V-96H5V-75H27V-66H5V0Z" fill="var(--${cor})"/>`;
  const ovelha = (x,y,s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9 8V18M-3 9V19M6 9V19M12 8V18" stroke="var(--b)" stroke-width="3"/><g fill="var(--a)"><circle cx="-9" r="9"/><circle cx="1" cy="-4" r="11"/><circle cx="11" cy="0" r="9"/><circle cx="1" cy="5" r="9"/></g><ellipse cx="21" cy="-3" rx="6.5" ry="5" fill="var(--b)"/></g>`;
  const peixe = (x,y,s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0C10 -10 26 -8 34 0C26 8 10 10 0 0L-10 -7V7Z" fill="var(--b)"/>`;

  // ── lugares ──
  const DESENHO = {
    jardim: `${morros}${palmeira(38,330,.72,"var(--a)")}${palmeira(70,342,.5,"var(--a)")}${frente}
      <g transform="translate(312 408)"><g class="cnBrisa"><path d="M-12 0C-6 -40 -12 -62 -30 -88L-20 -92C-10 -76 -4 -74 0 -96H9C9 -74 16 -80 30 -98L38 -92C18 -66 10 -40 16 0Z" fill="var(--c)"/><g fill="var(--a)"><circle cx="-36" cy="-104" r="34"/><circle cx="4" cy="-128" r="44"/><circle cx="46" cy="-106" r="36"/><circle cx="10" cy="-92" r="30"/></g><g fill="var(--meio)" opacity=".8"><circle cx="-42" cy="-114" r="18"/><circle cx="-6" cy="-146" r="22"/><circle cx="46" cy="-120" r="18"/></g><g fill="var(--b)"><circle cx="-24" cy="-92" r="6"/><circle cx="22" cy="-116" r="6"/><circle cx="56" cy="-92" r="6"/><circle cx="-4" cy="-150" r="6"/><circle cx="0" cy="-98" r="6"/><circle cx="-52" cy="-104" r="6"/></g></g></g>${trilha}`,
    arca: `<rect x="-60" y="276" width="700" height="700" fill="var(--longe)"/>${onda(292,16,"meio")}
      <g class="cnBoia"><g transform="translate(246 316)"><path d="M-104 -26H104C98 8 78 30 56 34H-60C-82 28 -98 6 -104 -26Z" fill="var(--a)"/><path d="M-99 -10H99M-88 8H88" stroke="var(--b)" stroke-width="4"/><path d="M-72 -62H70V-26H-72Z" fill="var(--c)"/><path d="M-86 -60L-56 -88H54L84 -60Z" fill="var(--b)"/><g fill="var(--janela)"><rect x="-54" y="-52" width="16" height="16" rx="8"/><rect x="-20" y="-52" width="16" height="16" rx="8"/><rect x="14" y="-52" width="16" height="16" rx="8"/><rect x="46" y="-52" width="14" height="26" rx="3"/></g></g></g>
      ${onda(350,20,"perto")}${onda(432,24,"chao")}${brilho}<path d="M150 446C154 420 180 424 196 418C226 412 254 416 268 432C274 438 278 444 280 448Z" fill="var(--b)"/>`,
    tenda: `${morros}${frente}${trilha}
      <g transform="translate(304 396)"><path d="M-92 0L-44 -76L8 -92L60 -74L92 0Z" fill="var(--a)"/><path d="M8 -92L60 -74L92 0H40Z" fill="var(--b)"/><path d="M-24 0L-2 -62L24 0Z" fill="var(--janela)"/><path d="M-62 -48L-74 0M-33 -80L-48 0" stroke="var(--c)" stroke-width="7"/><path d="M-44 -76V-90M8 -92V-108M60 -74V-88" stroke="var(--c)" stroke-width="4"/></g>${palmeira(46,372,.62)}`,
    egito: `<path d="M-60 290H460V980H-60Z" fill="var(--longe)"/><path d="M40 310L148 176L240 310Z" fill="var(--a)"/><path d="M148 176L240 310H176Z" fill="var(--b)"/><path d="M196 316L286 208L372 316Z" fill="var(--a)"/><path d="M286 208L372 316H312Z" fill="var(--b)"/><path d="M330 318L380 254L430 318Z" fill="var(--a)"/>
      <path d="M-60 312C60 300 160 322 460 306V980H-60Z" fill="var(--meio)"/><path d="M-60 366C60 346 150 372 250 356C330 344 400 356 460 350V420C360 410 300 430 200 420C100 410 20 430 -60 420Z" fill="var(--perto)"/><path d="M-60 414C60 398 160 424 250 408C330 396 400 408 460 402V980H-60Z" fill="var(--chao)"/>
      <path d="M40 386H100M250 378H320M150 396H190" stroke="var(--trilha)" stroke-width="4" stroke-linecap="round" opacity=".6"/><g transform="translate(318 384)"><path d="M-34 -6C-20 8 20 8 38 -10C26 0 -16 2 -34 -6Z" fill="var(--c)"/><path d="M2 -4V-52L30 -12Z" fill="var(--a)"/></g>${palmeira(44,424,.85)}${palmeira(78,432,.56)}`,
    mar: `<path d="M-60 290H460V980H-60Z" fill="var(--chao)"/>
      <g transform="translate(0 163) scale(1 .45)"><g class="cnFogo"><path d="M190 296C176 240 196 200 188 150C184 116 196 90 202 70C206 96 222 122 216 156C208 204 226 246 214 296Z" fill="#FF9A2E" opacity=".95"/><path d="M197 296C190 250 202 214 198 170C197 150 200 132 203 118C206 140 211 154 208 178C203 220 212 256 207 296Z" fill="#FFF3C2"/></g></g><circle cx="202" cy="250" r="130" fill="url(#HALO)" opacity=".7"/>
      <g opacity=".55">${trilha}</g>
      <path d="M-60 116C46 124 60 170 96 196C128 220 166 262 184 292C150 330 110 400 96 470C70 560 30 640 -60 760Z" fill="var(--perto)"/><path d="M460 116C344 124 330 170 296 196C264 220 236 262 220 292C250 330 290 400 306 470C326 560 360 640 460 760Z" fill="var(--perto)"/>
      <path d="M-60 184C40 206 90 260 130 300C90 360 70 420 50 500C36 560 16 600 -60 690Z" fill="var(--a)"/><path d="M460 184C350 206 306 260 270 300C306 360 326 420 344 500C358 560 374 600 460 690Z" fill="var(--a)"/>
      <g fill="none" stroke="var(--c)" stroke-width="7" stroke-linecap="round"><path d="M-60 116C46 124 60 170 96 196C128 220 166 262 184 292"/><path d="M460 116C344 124 330 170 296 196C264 220 236 262 220 292"/></g>
      <g fill="none" stroke="var(--b)" stroke-width="4" stroke-linecap="round" opacity=".6"><path d="M12 250C40 280 60 300 84 312M8 330C26 350 40 366 56 374M378 250C350 280 332 300 310 312M382 330C364 350 350 366 336 374"/></g>${peixe(28,420,1)}${peixe(338,300,.8)}`,
    sinai: `<path d="M-60 300C40 262 100 290 170 270C260 250 340 280 460 256V980H-60Z" fill="var(--longe)"/>
      <circle cx="216" cy="186" r="110" fill="url(#HALO)"/><path d="M10 350L92 262L126 280L186 190L214 176L244 196L280 262L312 250L400 350Z" fill="var(--a)"/><path d="M214 176L244 196L280 262L312 250L400 350H250L228 270Z" fill="var(--b)"/><g fill="var(--c)" opacity=".9"><ellipse cx="176" cy="196" rx="44" ry="13"/><ellipse cx="226" cy="184" rx="50" ry="15"/><ellipse cx="268" cy="200" rx="38" ry="12"/></g>
      <path d="M-60 348C50 318 130 340 210 330C290 322 360 326 460 340V980H-60Z" fill="var(--meio)"/>${frente}${trilha}`,
    deserto: `${morros}<g transform="translate(284 352)"><g fill="var(--c)" opacity=".001"></g><path d="M12 -56C2 -90 22 -120 8 -160C30 -176 44 -150 34 -124C28 -100 44 -80 32 -56Z" fill="#fff" opacity=".75"/><path d="M-26 0V-44L-14 -56H62L74 -44V0Z" fill="var(--b)"/><path d="M-26 0V-44H8V0Z" fill="var(--a)"/><path d="M-14 0V-32H-4V0Z" fill="var(--janela)"/><path d="M-96 8H100" stroke="var(--c)" stroke-width="3"/><g fill="var(--a)"><path d="M-96 8V-18H-62V8ZM-56 8V-18H-34V8Z"/></g><path d="M-98 10V-24M-60 10V-24M-32 10V-24" stroke="var(--c)" stroke-width="4"/></g>${frente}${trilha}<g transform="translate(48 372)" fill="var(--palma)"><path d="M-6 0V-46a6 6 0 0 1 12 0V-26h8v-12a5 5 0 0 1 10 0v14a8 8 0 0 1 -8 8H6V0ZM-6 -14h-8a8 8 0 0 1 -8 -8v-10a5 5 0 0 1 10 0v8h6z"/></g>`,
    muralha: `${morros}<path d="M100 344C160 300 330 296 460 330V980H100Z" fill="var(--perto)"/><path d="${ameia(158,334,250,62,12)}" fill="var(--a)"/><path d="${ameia(160,340,48,100,4)}" fill="var(--b)"/><path d="${ameia(330,336,52,112,4)}" fill="var(--b)"/><path d="${ameia(246,336,54,84,4)}" fill="var(--a)"/><path d="M258 336V304a15 15 0 0 1 30 0V336Z" fill="var(--c)"/><g fill="var(--janela)"><rect x="178" y="262" width="9" height="16" rx="4"/><rect x="350" y="250" width="10" height="17" rx="4"/><rect x="268" y="268" width="9" height="14" rx="4"/></g>${frente}${trilha}`,
    campo: `${morros}<g transform="translate(286 318)">${casa(-20,0,38,30,"c")}${casa(40,4,30,24,"c")}</g>${frente}<g stroke="var(--b)" stroke-width="3" opacity=".55" fill="none"><path d="M240 400Q330 372 460 384M250 430Q340 402 460 412M264 462Q350 436 460 444"/></g>${trilha}
      ${[[306,420,1],[350,404,.8],[52,404,.8],[340,470,1.15]].map(([x,y,s]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-16 0C-8 -18 -8 -24 -22 -50C-10 -44 -8 -52 0 -58C8 -52 10 -44 22 -50C8 -24 8 -18 16 0Z" fill="var(--a)"/><path d="M-10 -22H10" stroke="var(--b)" stroke-width="5"/></g>`).join("")}`,
    trono: `${morros}<path d="M110 352C170 296 330 286 460 330V980H110Z" fill="var(--perto)"/>${casa(168,328,30,28)}${casa(206,318,34,36)}${casa(338,324,32,34)}<path d="${ameia(246,312,76,84,5)}" fill="var(--a)"/><path d="M322 312V228h18V312Z" fill="var(--b)"/><path d="${ameia(268,232,34,44,3)}" fill="var(--b)"/><path d="M285 180V140L318 151L285 162" fill="var(--c)" stroke="var(--c)" stroke-width="3"/><path d="M272 312V284a12 12 0 0 1 24 0V312Z" fill="var(--janela)"/>${casa(180,346,26,24)}${casa(300,338,30,26)}${frente}${trilha}`,
    templo: `${morros}<path d="M96 350C170 304 340 300 460 334V980H96Z" fill="var(--perto)"/><g transform="translate(276 330)"><path d="M-104 0H104V-12H-104ZM-92 -12H92V-24H-92Z" fill="var(--b)"/><path d="M-74 -24V-96H74V-24Z" fill="var(--a)"/><path d="M-86 -96H86V-110H-86Z" fill="var(--b)"/><path d="M-50 -110V-140H50V-110Z" fill="var(--a)"/><path d="M-56 -140H56V-150H-56Z" fill="var(--b)"/><path d="M-18 -24V-78H18V-24Z" fill="var(--janela)"/><g fill="var(--c)"><path d="M-46 -24V-88H-34V-24ZM34 -24V-88H46V-24Z"/><rect x="-50" y="-94" width="20" height="8"/><rect x="30" y="-94" width="20" height="8"/></g><path d="M118 -20C108 -50 136 -66 120 -96C114 -116 132 -130 126 -150" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none" opacity=".45"/></g>${frente}${trilha}`,
    babilonia: `${morros}<g transform="translate(262 330)"><path d="M-116 0H116V-34H-116Z" fill="var(--b)"/><path d="M-88 -34H88V-68H-88Z" fill="var(--a)"/><path d="M-60 -68H60V-100H-60Z" fill="var(--b)"/><path d="M-32 -100H32V-132H-32Z" fill="var(--a)"/><path d="M-14 0L-7 -132H7L14 0Z" fill="var(--trilha)"/><g fill="var(--c)"><path d="M-116 -34q10 26 20 0q8 32 18 0q8 20 16 0z"/><path d="M62 -34q10 26 20 0q8 32 18 0q8 20 16 0z"/><path d="M-88 -68q8 22 16 0q8 26 14 0z"/><path d="M56 -68q8 22 16 0q8 26 16 0z"/><path d="M-60 -100q8 20 14 0q6 18 12 0zM34 -100q8 20 14 0q6 18 12 0z"/></g><rect x="-7" y="-122" width="14" height="20" rx="6" fill="var(--janela)"/></g>
      <path d="M-60 344C60 330 200 352 460 332V980H-60Z" fill="var(--meio)"/><path d="M-60 384C80 362 180 392 300 372C370 362 420 370 460 366V424C340 420 260 438 160 426C80 418 0 436 -60 430Z" fill="var(--perto)"/><path d="M-60 424C60 408 160 432 250 418C330 406 400 418 460 412V980H-60Z" fill="var(--chao)"/>${palmeira(48,430,.95)}`,
    rebanho: `${morros}<path d="M-60 384C50 338 110 352 150 380C210 420 300 350 460 372V980H-60Z" fill="var(--perto)"/><path d="M206 292C196 320 120 330 104 362C70 430 160 430 150 480C130 560 -40 640 -90 780H60C110 640 290 560 246 474C220 420 140 410 162 358C176 326 216 320 214 292Z" fill="var(--trilha)"/>${ovelha(300,372,1.1)}${ovelha(346,392,.9)}${ovelha(262,350,.75)}${ovelha(330,346,.65)}${ovelha(40,392,.95)}<g class="cnBrisa"><path d="M368 352C366 320 370 300 368 280" stroke="var(--b)" stroke-width="5"/><circle cx="368" cy="270" r="26" fill="var(--c)"/><circle cx="350" cy="284" r="18" fill="var(--c)"/><circle cx="386" cy="284" r="18" fill="var(--c)"/></g>`,
    galileia: `<path d="M-60 282C20 236 90 264 150 246C210 230 260 262 330 238C380 224 420 240 460 232V980H-60Z" fill="var(--longe)"/><rect x="-60" y="290" width="700" height="700" fill="var(--meio)"/>${onda(312,8,"meio")}
      <g class="cnBoia"><g transform="translate(278 336)"><path d="M-66 -14C-40 -4 44 -4 72 -20C64 12 40 22 0 22C-36 22 -58 10 -66 -14Z" fill="var(--a)"/><path d="M-58 0C-30 8 40 8 62 -4" stroke="var(--c)" stroke-width="4" fill="none"/><path d="M2 -10V-112" stroke="var(--c)" stroke-width="5"/><path d="M6 -108C48 -84 56 -48 50 -22H6Z" fill="var(--b)"/><path d="M-2 -96C-26 -70 -34 -44 -34 -22H-2Z" fill="var(--b)" opacity=".8"/></g></g>${onda(364,14,"perto")}${onda(436,20,"chao")}${brilho}${pedra}`,
    belem: `${morros}<path d="M80 356C160 312 330 304 460 336V980H80Z" fill="var(--perto)"/><g class="cnEstrela"><circle cx="300" cy="196" r="70" fill="url(#HALO)"/><path d="M300 156L306 188L338 196L306 204L300 262L294 204L262 196L294 188Z" fill="#FFF6D0"/></g>${casa(150,334,32,30)}${casa(196,326,36,38)}${casa(344,332,36,34)}<g transform="translate(296 338)"><path d="M-40 0V-34L0 -58L40 -34V0Z" fill="var(--c)"/><path d="M-50 -30L0 -64L50 -30" stroke="var(--b)" stroke-width="8" fill="none"/><path d="M-26 0V-24L0 -40L26 -24V0Z" fill="var(--janela)"/><path d="M-14 0L-9 -10H9L14 0Z" fill="var(--c)"/></g>${frente}${trilha}${palmeira(52,372,.7)}`,
    calvario: `<path d="M-60 290C40 250 100 280 170 262C250 244 340 276 460 250V980H-60Z" fill="var(--longe)"/><circle cx="246" cy="250" r="120" fill="url(#HALO)" opacity=".8"/><path d="M60 372C120 340 160 296 214 288C262 282 300 290 330 316C360 340 400 356 460 360V980H60Z" fill="var(--meio)"/>${cruz(196,296,.72,"b")}${cruz(248,290,1.05,"a")}${cruz(300,300,.72,"b")}${frente}${trilha}`,
    tumulo: `${morros}<path d="M150 372C160 282 220 240 300 240C370 240 420 280 460 300V400H150Z" fill="var(--a)"/><path d="M300 240C370 240 420 280 460 300V400H330C350 340 340 280 300 240Z" fill="var(--b)"/><circle cx="262" cy="344" r="86" fill="url(#HALO)"/><path d="M228 376V336a34 34 0 0 1 68 0V376Z" fill="#FFF3C2"/><circle cx="332" cy="344" r="36" fill="var(--b)"/><circle cx="332" cy="344" r="36" fill="none" stroke="var(--a)" stroke-width="5"/>${frente}${trilha}${[[330,430],[352,446],[366,422],[34,412],[56,424],[316,452]].map(([x,y]) => `<g transform="translate(${x} ${y})"><path d="M0 0V16" stroke="var(--meio)" stroke-width="3"/><circle r="6" fill="var(--c)"/><circle r="2.4" fill="#FFF3C2"/></g>`).join("")}`,
    estrada: `${morros}${casa(296,300,26,22)}${casa(330,304,30,28)}${casa(262,304,22,18)}${frente}${trilha}<g stroke="var(--b)" stroke-width="2.5" fill="none" opacity=".8"><path d="M122 352L150 356M100 392L140 398M120 424L200 420M172 456L250 450M176 492L262 484"/></g>
      ${[[318,404,1],[366,424,1.25],[52,398,.95]].map(([x,y,s]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9 0V-96H9V0Z" fill="var(--a)"/><path d="M3 0V-96H9V0Z" fill="var(--b)"/><path d="M-15 -96H15V-106H-15ZM-14 0H14V8H-14Z" fill="var(--a)"/></g>`).join("")}<g class="cnBrisa"><path d="M282 380C270 340 272 300 282 270C292 300 294 340 282 380Z" fill="var(--c)"/></g>`,
    navio: `<rect x="-60" y="280" width="700" height="700" fill="var(--longe)"/>${onda(296,18,"meio")}<g class="cnBoia"><g transform="translate(256 326)"><path d="M-104 -34C-70 -18 70 -18 112 -48C106 6 74 28 40 30H-40C-74 26 -98 0 -104 -34Z" fill="var(--a)"/><path d="M-94 -10C-50 4 60 4 100 -20" stroke="var(--c)" stroke-width="5" fill="none"/><path d="M0 -24V-164" stroke="var(--c)" stroke-width="6"/><path d="M-58 -146H62" stroke="var(--c)" stroke-width="5"/><path d="M-54 -144H58C76 -108 70 -70 54 -44H-50C-40 -76 -38 -110 -54 -144Z" fill="var(--b)"/><path d="M0 -164L30 -156L0 -148Z" fill="var(--trilha)"/><path d="M-74 -30l-12 34M-44 -22l-12 34M46 -24l-8 36M76 -34l-8 36" stroke="var(--c)" stroke-width="3"/></g></g>${onda(356,26,"perto")}${onda(438,28,"chao")}${brilho}${pedra}`,
    cidade: `<circle cx="216" cy="230" r="200" fill="url(#HALO)"/>${morros}<g transform="translate(216 318)"><path d="${ameia(-140,0,280,54,14)}" fill="var(--a)"/><g fill="var(--b)"><path d="${ameia(-150,4,40,86,3)}"/><path d="${ameia(110,4,40,86,3)}"/></g><path d="M-86 -46V-104H-62V-46ZM62 -46V-104H86V-46ZM-50 -46V-130H-24V-46ZM24 -46V-130H50V-46Z" fill="var(--a)"/><path d="M-20 -46V-150H20V-46Z" fill="var(--c)"/><path d="${ameia(-92,-104,36,8,3)}${ameia(56,-104,36,8,3)}${ameia(-56,-130,38,8,3)}${ameia(18,-130,38,8,3)}${ameia(-26,-150,52,9,4)}" fill="var(--b)"/><path d="M-24 0V-34a24 24 0 0 1 48 0V0ZM-104 0V-20a12 12 0 0 1 24 0V0ZM80 0V-20a12 12 0 0 1 24 0V0Z" fill="#FFF8DC"/><g fill="var(--janela)"><rect x="-78" y="-92" width="8" height="14" rx="4"/><rect x="70" y="-92" width="8" height="14" rx="4"/><rect x="-41" y="-116" width="8" height="14" rx="4"/><rect x="33" y="-116" width="8" height="14" rx="4"/><rect x="-5" y="-130" width="10" height="18" rx="5"/></g></g>${frente}<path d="M200 318H232C250 350 150 380 200 420C250 460 290 500 250 560C200 640 120 700 100 980H-90C-80 760 170 600 180 520C186 470 90 440 110 390C124 352 204 350 200 318Z" fill="var(--trilha)"/>`
  };
  const SEM_SOL = { mar:1, belem:1 };                  // têm luz própria no horizonte
  const NA_AGUA = { arca:1, galileia:1, navio:1 };

  // ── que lugar combina com cada capítulo ──
  const FIXO = { "Levítico":"deserto","Números":"deserto","Josué":"muralha","Juízes":"campo","Rute":"campo","1 Samuel":"campo","2 Samuel":"trono","Neemias":"muralha","Esdras":"templo","Ester":"trono","Jó":"tenda","Salmos":"rebanho","Provérbios":"estrada","Eclesiastes":"campo","Cantares":"jardim","Isaías":"trono","Jeremias":"babilonia","Lamentações":"babilonia","Ezequiel":"babilonia","Daniel":"babilonia","Oséias":"campo","Joel":"campo","Amós":"rebanho","Obadias":"sinai","Miquéias":"belem","Naum":"babilonia","Habacuque":"muralha","Sofonias":"trono","Ageu":"templo","Zacarias":"templo","Malaquias":"templo","Romanos":"estrada","Hebreus":"templo","1 João":"galileia","Apocalipse":"cidade" };
  function lugarDe(livro, cap){
    const c = Number(cap) || 1, entre = (a,b) => c >= a && c <= b;
    switch (livro){
      case "Gênesis": return c <= 5 ? "jardim" : c <= 9 ? "arca" : c <= 38 ? "tenda" : "egito";
      case "Êxodo": return c <= 12 ? "egito" : c <= 15 ? "mar" : entre(19,24) || entre(32,34) ? "sinai" : "deserto";
      case "Deuteronômio": return c === 5 || c === 34 ? "sinai" : "deserto";
      case "1 Reis": return entre(5,8) ? "templo" : c >= 17 && c <= 19 ? "sinai" : "trono";
      case "2 Reis": return c >= 24 ? "babilonia" : "trono";
      case "1 Crônicas": return c >= 22 ? "templo" : "trono";
      case "2 Crônicas": return c <= 7 || entre(29,31) ? "templo" : c === 36 ? "babilonia" : "trono";
      case "Jonas": return c <= 2 ? "navio" : "babilonia";
      case "Mateus": return c <= 2 ? "belem" : c === 28 ? "tumulo" : c >= 26 ? "calvario" : c >= 21 ? "trono" : c === 4 ? "deserto" : c >= 5 && c <= 7 ? "rebanho" : "galileia";
      case "Marcos": return c === 16 ? "tumulo" : c >= 14 ? "calvario" : c >= 11 ? "trono" : "galileia";
      case "Lucas": return c <= 2 ? "belem" : c === 24 ? "tumulo" : c >= 22 ? "calvario" : c >= 19 ? "trono" : c === 15 ? "rebanho" : c >= 10 ? "estrada" : "galileia";
      case "João": return c === 1 ? "jardim" : c === 21 ? "galileia" : c === 20 ? "tumulo" : c >= 18 ? "calvario" : c === 10 ? "rebanho" : c >= 12 ? "trono" : "galileia";
      case "Atos": return c === 27 || c === 28 || c === 13 ? "navio" : c <= 7 ? "templo" : "estrada";
    }
    return FIXO[livro] || "estrada";
  }
  // espelho e céu mudam de um capítulo para o outro
  function variante(cap){ const n = Number(cap) || 1; return { espelho: Math.floor(n / 2) % 2 === 1, ceu: Math.floor((n + 1) / 2) % 3 }; }

  const estrelas = Array.from({ length: 80 }, (_, i) => {
    const a = Math.sin(i*127.1)*43758.5, b = Math.sin(i*311.7)*24634.6;
    return `<circle cx="${((a-Math.floor(a))*430-20).toFixed(0)}" cy="${((b-Math.floor(b))*340-90).toFixed(0)}" r="${(.6+(i%5)*.32).toFixed(1)}"/>`;
  }).join("");

  function valores(nome, ceu, t){
    const v = {}, C = CEUS[ceu], i = Math.min(2, Math.floor(t)), k = t - i, luz = t/3;
    C[i].forEach((a, j) => { v["--c" + (j+1)] = mix(a, C[i+1][j], k); });
    for (const [n, cor] of Object.entries(LUGAR[nome])) v["--" + n] = mix(mix(cor, INDIGO, n === "trilha" ? .6 : .74), cor, luz);
    v["--janela"] = mix("#FFC24A", "#6B3A22", luz);
    v["--est"] = Math.max(0, 1 - t/2.2).toFixed(2);
    v["--lua"] = Math.max(0, 1 - t/1.8).toFixed(2);
    v["--sol"] = SEM_SOL[nome] ? 0 : Math.min(1, t).toFixed(2);
    return v;
  }
  let serie = 0;
  function miolo(nome, esp, t){
    const id = "cn" + (++serie);
    return `<defs><linearGradient id="${id}c" x2="0" y2="1"><stop stop-color="var(--c1)"/><stop offset=".6" stop-color="var(--c2)"/><stop offset="1" stop-color="var(--c3)"/></linearGradient><radialGradient id="${id}h"><stop stop-color="#FFE08A" stop-opacity=".9"/><stop offset=".4" stop-color="#FFB13D" stop-opacity=".38"/><stop offset="1" stop-color="#FF8A2B" stop-opacity="0"/></radialGradient></defs>
      <rect x="-60" y="-200" width="520" height="560" fill="url(#${id}c)"/><g fill="#FFF6DC" style="opacity:var(--est)">${estrelas}</g>
      <g style="opacity:var(--lua)"><circle cx="334" cy="200" r="20" fill="#FFF1C9"/><circle cx="343" cy="193" r="17" fill="var(--c1)"/></g>
      <g class="cnSol" transform="translate(${esp ? 300 : 90} ${350 - t*38})" style="opacity:var(--sol)"><circle r="120" fill="url(#${id}h)"/><circle r="34" fill="#FFF3B8"/></g>
      <g${esp ? ' transform="translate(390 0) scale(-1 1)"' : ""}>${DESENHO[nome].replaceAll("#HALO", `#${id}h`)}</g>`;
  }
  const estilo = v => Object.entries(v).map(([k, x]) => `${k}:${x}`).join(";");
  function lampada(x, y, s, f){
    return `<g transform="translate(${x} ${y}) scale(${s})">${f > 0 ? `<circle r="${46+44*f}" cy="-14" fill="url(#lampHalo2)" opacity="${.55+.45*f}"/>` : ""}
      <ellipse cy="13" rx="26" ry="5" fill="#0B0928" opacity=".35"/><path d="M-25 -1C-17 -8 9 -8 16 -4C22 -5 28 -8 31 -7C30 1 21 12 6 13H-9C-19 12 -25 6 -25 -1Z" fill="${f > 0 ? "#E48A4A" : "#5D4D86"}"/><ellipse cx="-4" cy="-4" rx="13" ry="3" fill="${f > 0 ? "#8C4420" : "#352B60"}"/>
      ${f > 0 ? `<g transform="translate(29 -7) scale(${.55+.75*f})"><g class="cnFogo"><path transform="translate(-11 -26)" d="${FOGO}" fill="#FF9A2E"/><path transform="translate(-6 -15) scale(.55)" d="${FOGO}" fill="#FFF3C2"/></g></g>`
              : `<path class="cnChama" transform="translate(18 -34)" d="${FOGO}" fill="none" stroke="#FFCB3D" stroke-width="2" stroke-dasharray="3 3"/>`}</g>`;
  }

  // ── cena grande ──
  const LARGO = window.matchMedia("(min-width:521px)");
  const CALMO = window.matchMedia("(prefers-reduced-motion:reduce)");
  let svg = null, atual = null, t = 0, alvo = 0, quadro = 0, espera = 0;
  // enquanto o leitor, o diário ou outra tela cheia estiver aberta, o amanhecer espera: a pessoa precisa ver
  const coberta = () => !!document.querySelector(".readerModal.open,.diaryModal.open,.momento.show,.versModal.open,.unlockModal.open,.unlockModal.show");

  function lugarNaTela(){
    const casa = document.getElementById(LARGO.matches ? "hojeHero" : "cenaFundo");
    if (casa && svg.parentNode !== casa) casa.prepend(svg);
    svg.setAttribute("viewBox", LARGO.matches ? "-54 74 498 369" : "0 0 390 780");
    svg.setAttribute("preserveAspectRatio", LARGO.matches ? "xMidYMax slice" : "xMidYMin slice");
    ajustar();
  }
  // no celular, sobe ou desce a paisagem para a lâmpada ficar logo acima do painel de leitura
  function ajustar(){
    if (!svg) return;
    if (LARGO.matches){ svg.style.transform = ""; return; }
    const painel = document.querySelector(".hojeCard"), casa = svg.parentNode;
    if (!painel || !casa || !painel.offsetHeight) return;
    const topo = painel.getBoundingClientRect().top;
    const esc = Math.max(casa.clientWidth / 390, casa.clientHeight / 780);
    svg.style.transform = `translateY(${Math.round(Math.max(-96, Math.min(120, topo - 2 - 432 * esc)))}px)`;
  }
  function pintar(){
    const v = valores(atual.nome, atual.ceu, t);
    for (const k in v) svg.style.setProperty(k, v[k]);
    svg.querySelector(".cnSol").setAttribute("transform", `translate(${atual.espelho ? 300 : 90} ${350 - t*38})`);
    const f = Math.min(1, t/3);
    svg.querySelector(".cnLamp").innerHTML = lampada(atual.espelho ? 176 : (NA_AGUA[atual.nome] ? 208 : 212), 412, .98, f);
    const chao = LUGAR[atual.nome].chao;
    document.documentElement.style.setProperty("--painel", mix(mix(chao, INDIGO, .8), mix(chao, "#0B0A2A", .52), t/3));
  }
  function caminhar(){
    cancelAnimationFrame(quadro);
    if (CALMO.matches){ t = alvo; pintar(); return; }
    const de = t, ini = performance.now();
    const passo = agora => {
      const k = Math.max(0, Math.min(1, (agora - ini) / 1900));
      t = de + (alvo - de) * (1 - Math.pow(1 - k, 3));
      pintar();
      if (k < 1) quadro = requestAnimationFrame(passo);
    };
    quadro = requestAnimationFrame(passo);
  }
  function mostrar(livro, cap, novoT){
    novoT = Math.max(0, Math.min(3, novoT));
    if (!svg){
      svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.id = "cena"; svg.setAttribute("aria-hidden", "true");
      LARGO.addEventListener("change", lugarNaTela);
      window.addEventListener("resize", ajustar);
    }
    const nome = lugarDe(livro, cap), va = variante(cap), chave = nome + va.espelho + va.ceu;
    if (!atual || atual.chave !== chave){
      atual = { chave, nome, ...va };
      t = alvo = novoT;
      cancelAnimationFrame(quadro);
      svg.innerHTML = miolo(nome, va.espelho, t) + `<defs><radialGradient id="lampHalo2"><stop stop-color="#FFE08A" stop-opacity=".9"/><stop offset=".4" stop-color="#FFB13D" stop-opacity=".38"/><stop offset="1" stop-color="#FF8A2B" stop-opacity="0"/></radialGradient></defs><g class="cnLamp"></g>`;
      pintar();
    } else if (novoT !== alvo){
      alvo = novoT;
      clearInterval(espera);
      if (coberta()) espera = setInterval(() => { if (!coberta()){ clearInterval(espera); setTimeout(caminhar, 250); } }, 200);
      else caminhar();
    }
    lugarNaTela();
    requestAnimationFrame(ajustar);
  }

  // ── versões paradas ──
  function parada(nome, va, tt, caixa, extra){
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${caixa}" preserveAspectRatio="xMidYMid slice" ${extra} style="${estilo(valores(nome, va.ceu, tt))}">${miolo(nome, va.espelho, tt).replace(/class="cn[A-Z]\w+"/g, "")}</svg>`;
  }
  window.Cena = {
    mostrar, ajustar, lugarDe,
    miniatura: (livro, cap, tt) => parada(lugarDe(livro, cap), variante(cap), tt, "110 170 250 250", 'aria-hidden="true"'),
    porNome: (nome, tt, ceu) => parada(nome, { espelho: false, ceu: ceu || 0 }, tt, "110 170 270 230", 'aria-hidden="true"'),
    imagem: (livro, cap, tt, S) => parada(lugarDe(livro, cap), variante(cap), tt, "0 80 390 390", `width="${S}" height="${S}"`),
    cheia: (livro, cap, tt) => parada(lugarDe(livro, cap), variante(cap), tt, "0 0 390 780", 'aria-hidden="true"'),
    larga: (livro, cap, tt) => parada(lugarDe(livro, cap), variante(cap), tt, "-54 74 498 369", 'aria-hidden="true"'),
    nomes: Object.keys(DESENHO)
  };
})();
