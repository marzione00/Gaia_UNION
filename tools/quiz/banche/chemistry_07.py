# Banca di chemistry-07 «Legame covalente ed energia di legame» (2.4.0).
# La funzione di Morse e l'effetto della massa sull'energia di punto zero stanno nell'approfondimento: quei modelli sono avanzati.
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('chemistry-07')
k = lambda *p: cerca(C, *p)

B = Banca('chemistry-07', 56, 'Chimica', 'base', 'Legame covalente ed energia di legame · modelli parametrici')
m = B.modello


def sopra(e):
    return f'min(1,max(0,{e}))'


m(
    'pc07-condivisione',
    'elettroni condivisi',
    [k('condivisione di elettroni')],
    'base',
    80,
    [v('s', 1, 6), v('d', 0, 3), v('t', 0, 2)],
    ['d+t'],
    '2*(s+2*d+3*t)',
    'risposta-2*(s+2*d+3*t)',
    'Questi sono i legami di una molecola: semplici \\({{s}}\\), doppi \\({{d}}\\), tripli \\({{t}}\\). Quanti elettroni sono condivisi in tutto nei suoi legami?',
    'Ogni legame semplice condivide una coppia, un doppio due, un triplo tre: le coppie sono \\({{s+2*d+3*t}}\\) e gli elettroni \\({{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('s+2*d+3*t', 'Quelle sono le coppie condivise; ogni coppia porta due elettroni.'),
        ('2*(s+d+t)', 'Un legame doppio o triplo condivide più di una coppia.'),
        ('s+d+t', 'Quello è il numero dei legami fra coppie di atomi.'),
        ('2*s+2*d+2*t+d+2*t', 'I legami multipli condividono due elettroni per ogni coppia in più.'),
    ],
)

m(
    'pc07-lunghezza',
    'lunghezza di legame',
    [k('lunghezza di legame')],
    'base',
    80,
    [v('ra', 30, 140, 5), v('rb', 30, 140, 5)],
    ['abs(ra-rb)'],
    'ra+rb',
    'risposta-ra-rb',
    'Il raggio covalente di un atomo A vale \\({{ra}}\\) picometri, quello di un atomo B \\({{rb}}\\). Quale lunghezza ha, in prima approssimazione, il legame semplice A-B, cioè la distanza fra i nuclei nel minimo della curva di energia?',
    'Nel minimo della curva i nuclei distano circa la somma dei raggi covalenti: \\({{ra}}+{{rb}}={{risposta}}\\) picometri.',
    format='\\({{valore}}\\ \\mathrm{pm}\\)',
    distractors=[
        ('abs(ra-rb)', 'I raggi si sommano: ciascuno va dal nucleo a metà del legame.'),
        ('(ra+rb)/2', 'La media dei raggi è metà della distanza fra i nuclei.'),
        ('2*ra', 'Quella è la lunghezza del legame A-A.'),
        ('2*rb', 'Quella è la lunghezza del legame B-B.'),
    ],
)

m(
    'pc07-punto-zero',
    'energia di punto zero',
    [k('energia di punto zero'), k('curva di energia potenziale')],
    'media',
    90,
    [v('De', 150, 960, 10), v('zp', 4, 30, 1)],
    ['abs(De-4*zp)'],
    'De-zp',
    'risposta-De+zp',
    'La buca di energia di una molecola biatomica è profonda \\(D_e={{De}}\\ \\mathrm{kJ/mol}\\) e l’energia di punto zero della vibrazione vale \\({{zp}}\\ \\mathrm{kJ/mol}\\). Quanto vale l’energia di dissociazione \\(D_0\\), misurata dal livello più basso?',
    'Anche allo zero assoluto la molecola vibra e sta \\({{zp}}\\) kilojoule alla mole sopra il minimo: \\(D_0={{De}}-{{zp}}={{risposta}}\\ \\mathrm{kJ/mol}\\).',
    format='\\({{valore}}\\ \\mathrm{kJ/mol}\\)',
    distractors=[
        ('De+zp', 'Il livello più basso sta sopra il minimo della buca, quindi serve meno energia.'),
        ('De', 'Quella è la profondità della buca, misurata dal minimo.'),
        ('De-2*zp', 'L’energia di punto zero si toglie una volta.'),
        ('zp', 'Quella è l’energia di punto zero.'),
    ],
)

VA = '(ga-10)'
VX = '(gx-10)'
m(
    'pc07-elettroni-lewis',
    'elettroni di valenza di una struttura di Lewis',
    [k('strutture di Lewis')],
    'base',
    90,
    [vs('ga', [13, 14, 15, 16, 17]), vs('gx', [16, 17]), v('n', 2, 4), v('q', -2, 1)],
    ['abs(q)'],
    f'{VA}+n*{VX}-q',
    f'risposta-{VA}-n*{VX}+q',
    'Uno ione \\(\\mathrm{AX_{{{n}}}}\\) ha carica \\({{sign(q)}}\\); l’atomo A sta nel gruppo \\({{ga}}\\) e ogni atomo X nel gruppo \\({{gx}}\\). Quanti elettroni di valenza vanno distribuiti nella sua struttura di Lewis?',
    'Si sommano gli elettroni di valenza degli atomi e si toglie la carica dello ione, cioè si aggiunge un elettrone per ogni carica negativa: \\('
    + '{{'
    + VA
    + '}}'
    + '+{{n}}\\cdot'
    + '{{'
    + VX
    + '}}'
    + '-({{q}})={{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        (f'{VA}+n*{VX}', 'Anche la carica dello ione conta: una carica negativa è un elettrone in più.'),
        (f'{VA}+n*{VX}+q', 'Il segno è invertito: uno ione negativo ha elettroni in più.'),
        (f'{VA}+{VX}-q', 'Gli atomi X sono più di uno.'),
        ('ga+n*gx-q', 'Dal gruppo 13 in poi gli elettroni di valenza sono il numero del gruppo meno dieci.'),
    ],
)

m(
    'pc07-coppie-solitarie',
    'coppie solitarie',
    [k('strutture di Lewis'), k('legami multipli')],
    'media',
    100,
    [v('T', 8, 32, 2), v('s', 1, 6), v('d', 1, 3)],
    ['max(0,T-2*s-4*d)'],
    '(T-2*s-4*d)/2',
    'risposta-(T-2*s-4*d)/2',
    'La struttura di Lewis di una molecola distribuisce \\({{T}}\\) elettroni di valenza e contiene questi legami: semplici \\({{s}}\\), doppi \\({{d}}\\). Quante coppie solitarie contiene?',
    'I legami usano \\(2\\cdot{{s}}+4\\cdot{{d}}={{2*s+4*d}}\\) elettroni; i \\({{T-2*s-4*d}}\\) restanti formano \\({{risposta}}\\) coppie solitarie.',
    format='\\({{valore}}\\)',
    distractors=[
        ('T-2*s-4*d', 'Quelli sono gli elettroni non condivisi; una coppia ne contiene due.'),
        ('(T-2*s-2*d)/2', 'Un legame doppio usa quattro elettroni.'),
        ('(T-2*s)/2', 'Anche i legami doppi usano elettroni: quattro ciascuno.'),
        ('T/2', 'Quelle sono tutte le coppie, comprese quelle di legame.'),
    ],
)

m(
    'pc07-pi-greco',
    'energia del legame π',
    [k('legami multipli'), k('legami sigma')],
    'media',
    100,
    [v('E1', 140, 420, 10), v('f', 15, 19, 1)],
    ['abs(E1)'],
    'E1*f/10-E1',
    'risposta-E1*f/10+E1',
    'Fra due stessi atomi il legame semplice vale \\({{E1}}\\ \\mathrm{kJ/mol}\\) e il doppio \\({{E1*f/10}}\\ \\mathrm{kJ/mol}\\). Quanta energia si attribuisce al legame \\(\\pi\\) del doppio legame?',
    'Il doppio legame contiene un legame \\(\\sigma\\), simile al semplice, e un legame \\(\\pi\\): la differenza \\({{E1*f/10}}-{{E1}}={{risposta}}\\ \\mathrm{kJ/mol}\\) misura il secondo, più debole del primo.',
    format='\\({{valore}}\\ \\mathrm{kJ/mol}\\)',
    distractors=[
        ('E1*f/20', 'Le due parti del doppio legame sono diverse: il legame π è più debole.'),
        ('E1', 'Quello è il legame σ; il π vale meno.'),
        ('E1*f/10', 'Quello è l’intero doppio legame.'),
        ('E1*f/10+E1', 'Il legame π è la differenza fra doppio e semplice.'),
    ],
)

m(
    'pc07-carica-formale',
    'carica formale',
    [k('carica formale')],
    'media',
    110,
    [vs('V', [3, 4, 5, 6, 7]), v('s', 0, 4), v('d', 0, 2), v('l', 0, 3)],
    ['s+d', f'{sopra("9-2*s-4*d-2*l")}', f'{sopra("3-abs(V-2*l-s-2*d)")}'],
    'V-2*l-s-2*d',
    'risposta-V+2*l+s+2*d',
    'In una struttura di Lewis un atomo con \\({{V}}\\) elettroni di valenza ha legami semplici \\({{s}}\\), legami doppi \\({{d}}\\) e coppie solitarie \\({{l}}\\). Qual è la sua carica formale?',
    'Alla carica formale si arriva togliendo dagli elettroni di valenza i due elettroni di ogni coppia solitaria e metà degli elettroni condivisi: \\({{V}}-{{2*l}}-{{s+2*d}}={{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('V-2*l-2*s-4*d', 'Degli elettroni condivisi se ne conta la metà.'),
        ('V-l-s-2*d', 'Ogni coppia solitaria porta due elettroni.'),
        ('V-s-2*d', 'Anche gli elettroni delle coppie solitarie appartengono all’atomo.'),
        ('2*l+s+2*d', 'Quelli sono gli elettroni attribuiti all’atomo; vanno sottratti dagli elettroni di valenza.'),
    ],
)

m(
    'pc07-risonanza',
    'risonanza e ordine medio',
    [k('risonanza')],
    'media',
    100,
    [v('n', 2, 4), v('dd', 1, 3), v('ctx', 1, 6)],
    ['max(0,n-dd)'],
    '(n+dd)/n',
    'risposta*n-n-dd',
    'Uno ione ha \\({{n}}\\) atomi di ossigeno equivalenti legati all’atomo centrale (esempio \\({{ctx}}\\)). Ogni struttura di Lewis ha \\({{dd}}\\) legami doppi e gli altri semplici, e le strutture di risonanza scambiano le posizioni dei doppi. Qual è l’ordine medio di ciascun legame con l’ossigeno?',
    'Le coppie di legame fra l’atomo centrale e gli ossigeni sono \\({{n+dd}}\\), ripartite su \\({{n}}\\) legami: l’ordine medio vale \\({{frac(n+dd,n)}}\\).',
    format='\\({{frac(round(valore*420),420)}}\\)',
    distractors=[
        ('1', 'La risonanza distribuisce i legami doppi su tutti gli ossigeni.'),
        ('2', 'Ogni legame ha il doppio legame soltanto in una parte delle strutture.'),
        ('n/(n+dd)', 'Il rapporto è rovesciato: le coppie si dividono per i legami.'),
        ('dd/n', 'Quella è la sola parte π; ogni legame ha anche il suo legame σ.'),
    ],
)

VC = '(g-10*min(1,max(0,g-12)))'
m(
    'pc07-eccezioni',
    'eccezioni alla regola dell’ottetto',
    [k("eccezioni alla regola dell'ottetto")],
    'media',
    100,
    [vs('g', [2, 13, 15, 16, 17, 18]), v('b', 2, 7), v('ctx', 1, 3)],
    [f'abs({VC}+b-8)', f'{sopra(VC + "-b+1")}', f'1-abs({VC}-b-2*round(({VC}-b)/2))'],
    f'{VC}+b',
    f'risposta-{VC}-b',
    'Un atomo centrale del gruppo \\({{g}}\\) forma \\({{b}}\\) legami semplici con atomi di fluoro e porta come coppie solitarie gli elettroni di valenza che restano (esempio \\({{ctx}}\\)). Quanti elettroni ha attorno?',
    'Le coppie di legame danno \\({{2*b}}\\) elettroni e le solitarie \\('
    + '{{'
    + VC
    + '-b}}'
    + '\\): in tutto \\({{risposta}}\\). Il numero è diverso da otto, quindi la molecola è un’eccezione alla regola dell’ottetto.',
    format='\\({{valore}}\\)',
    distractors=[
        ('8', 'Questa molecola è un’eccezione alla regola dell’ottetto, e si contano gli elettroni davvero presenti.'),
        (f'{VC}-b', 'Quelli sono gli elettroni delle sole coppie solitarie; vanno aggiunti quelli di legame.'),
        ('b', 'Quello è il numero dei legami; ognuno porta due elettroni attorno all’atomo centrale.'),
        (f'{VC}+2*b', 'Di ogni legame l’atomo centrale mette un elettrone, e il fluoro l’altro.'),
    ],
)

m(
    'pc07-carica-parziale',
    'carica parziale dal momento dipolare',
    [k('momento dipolare')],
    'alta',
    120,
    [vs('delta', [0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45]), vs('d', [120, 150, 200, 250, 300])],
    ['abs(delta)'],
    'delta',
    'risposta-delta',
    'Una molecola biatomica ha momento dipolare di \\({{delta*0.048*d}}\\ \\mathrm{D}\\) e lunghezza di legame di \\({{d}}\\ \\mathrm{pm}\\). Un elettrone e un protone a \\(100\\ \\mathrm{pm}\\) formerebbero un dipolo di \\(4{,}80\\ \\mathrm{D}\\). Quale carica parziale, in unità della carica elementare, porta ciascun atomo?',
    'Una carica intera alla distanza di \\({{d}}\\ \\mathrm{pm}\\) darebbe \\(4{,}80\\cdot{{d}}/100={{0.048*d}}\\ \\mathrm{D}\\); il rapporto con il momento misurato dà \\(\\delta={{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        (
            'delta*d/100',
            'Il dipolo di riferimento cresce con la distanza: \\(4{,}80\\ \\mathrm{D}\\) vale per \\(100\\ \\mathrm{pm}\\).',
        ),
        ('1-delta', 'Quella è la parte che manca alla carica intera.'),
        ('2*delta', 'Ciascun atomo porta la carica \\(\\delta\\), senza raddoppiarla.'),
        ('delta/2', 'Il momento dipolare è carica per distanza, senza dividere fra i due atomi.'),
    ],
)

m(
    'pc07-momento',
    'momento dipolare',
    [k('legame covalente polare')],
    'media',
    100,
    [vs('delta', [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7]), vs('d', [90, 110, 125, 140, 150, 160, 175, 200, 225, 250])],
    ['abs(delta)'],
    'delta*4.8*d/100',
    'risposta-delta*4.8*d/100',
    'In un legame lungo \\({{d}}\\ \\mathrm{pm}\\) gli atomi portano cariche parziali \\(\\pm{{delta}}\\,e\\). Quanto vale il momento dipolare, sapendo che una carica elementare a \\(100\\ \\mathrm{pm}\\) dà \\(4{,}80\\ \\mathrm{D}\\)?',
    'Il momento è carica per distanza: \\({{delta}}\\cdot4{,}80\\cdot{{d}}/100={{risposta}}\\ \\mathrm{D}\\).',
    format='\\({{valore}}\\ \\mathrm{D}\\)',
    distractors=[
        ('delta*4.8', 'Il riferimento vale per \\(100\\ \\mathrm{pm}\\); qui la distanza è diversa.'),
        ('4.8*d/100', 'Quello sarebbe il momento di una carica intera.'),
        ('2*delta*4.8*d/100', 'Le due cariche formano un solo dipolo: \\(\\mu=q\\,d\\).'),
        ('4.8*d/100*(1-delta)', 'Il momento è proporzionale alla carica parziale.'),
    ],
)

m(
    'pc07-morse',
    'funzione di Morse',
    [k('funzione di Morse')],
    'alta',
    130,
    [v('De', 300, 600, 20), vs('y', [0.1, 0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8, 1.2, 1.5])],
    ['abs(y-1)'],
    'De*((1-y)*(1-y)-1)',
    'risposta-De*((1-y)*(1-y)-1)',
    'Nella funzione di Morse \\(V(r)=D_e[1-e^{-a(r-r_e)}]^2-D_e\\) la profondità della buca vale \\(D_e={{De}}\\ \\mathrm{kJ/mol}\\). A una certa distanza l’esponenziale vale \\(e^{-a(r-r_e)}={{y}}\\). Quanto vale l’energia \\(V\\)?',
    'Si sostituisce: \\({{De}}\\cdot(1-{{y}})^2-{{De}}={{risposta}}\\ \\mathrm{kJ/mol}\\). La funzione vale \\(-D_e\\) nel minimo, dove l’esponenziale vale uno, e tende a zero a grande distanza.',
    format='\\({{valore}}\\ \\mathrm{kJ/mol}\\)',
    distractors=[
        ('De*(1-y)*(1-y)', 'Manca il termine \\(-D_e\\), che porta a zero l’energia degli atomi separati.'),
        ('-De', 'Quello è il valore nel minimo, dove l’esponenziale vale uno.'),
        ('De*((1-y)-1)', 'La parentesi va elevata al quadrato.'),
        ('-De*(1-y)*(1-y)', 'La funzione è \\(D_e[\\dots]^2-D_e\\): il quadrato ha segno positivo.'),
    ],
    avanzato=True,
)

m(
    'pc07-isotopi',
    'massa ridotta ed energia di punto zero',
    [k('funzione di Morse'), k('energia di punto zero')],
    'alta',
    120,
    [v('E', 8, 40, 4), vs('f', [4, 16, 25, 100]), v('ctx', 1, 2)],
    ['abs(E)'],
    'E/sqrt(f)',
    'risposta-E/sqrt(f)',
    'L’energia di punto zero di una molecola biatomica vale \\({{E}}\\ \\mathrm{kJ/mol}\\). In un’altra molecola (esempio \\({{ctx}}\\)) la curva di energia è la stessa e la massa ridotta è \\({{f}}\\) volte più grande. Quanto vale la sua energia di punto zero, \\(\\tfrac12\\hbar\\sqrt{k/m_\\mathrm{r}}\\)?',
    'La costante elastica resta la stessa e la pulsazione va come \\(1/\\sqrt{m_\\mathrm{r}}\\): \\({{E}}/\\sqrt{{{f}}}={{risposta}}\\ \\mathrm{kJ/mol}\\).',
    format='\\({{valore}}\\ \\mathrm{kJ/mol}\\)',
    distractors=[
        ('E/f', 'La pulsazione va come la radice dell’inverso della massa.'),
        ('E*sqrt(f)', 'Una massa più grande vibra più lentamente.'),
        ('E', 'La curva è la stessa, ma la massa cambia la vibrazione.'),
        ('E/(2*sqrt(f))', 'Il fattore un mezzo è già nell’energia di partenza.'),
    ],
    avanzato=True,
)

m(
    'pc07-entalpia',
    'entalpie di legame',
    [k('entalpie di legame')],
    'media',
    110,
    [v('Daa', 150, 500, 10), v('Dbb', 150, 500, 10), v('Dab', 200, 570, 10)],
    ['abs(Daa+Dbb-2*Dab)'],
    'Daa+Dbb-2*Dab',
    'risposta-Daa-Dbb+2*Dab',
    'Per la reazione in fase gassosa \\(\\mathrm{A_2}+\\mathrm{B_2}\\to2\\,\\mathrm{AB}\\) le energie di legame valgono \\(D(\\mathrm{A{-}A})={{Daa}}\\), \\(D(\\mathrm{B{-}B})={{Dbb}}\\) e \\(D(\\mathrm{A{-}B})={{Dab}}\\ \\mathrm{kJ/mol}\\). Quanto vale l’entalpia di reazione?',
    'Si spende l’energia dei legami rotti e si recupera quella dei legami formati: \\({{Daa}}+{{Dbb}}-2\\cdot{{Dab}}={{risposta}}\\ \\mathrm{kJ}\\).',
    format='\\({{valore}}\\ \\mathrm{kJ}\\)',
    distractors=[
        ('2*Dab-Daa-Dbb', 'Il segno è invertito: i legami rotti costano energia.'),
        ('Daa+Dbb-Dab', 'Si formano due legami A-B.'),
        ('Daa-2*Dab', 'Si rompe anche il legame B-B.'),
        ('Daa+Dbb+2*Dab', 'La formazione di un legame libera energia.'),
    ],
)

m(
    'pc07-idrogenazione',
    'entalpia di idrogenazione',
    [k('entalpie di legame'), k('legami multipli')],
    'alta',
    130,
    [v('Ccd', 600, 630, 2), v('Hh', 430, 440, 2), v('Cc', 340, 356, 2), v('Ch', 405, 420, 5)],
    ['abs(Ccd)'],
    'Ccd+Hh-Cc-2*Ch',
    'risposta-Ccd-Hh+Cc+2*Ch',
    'Nell’idrogenazione dell’etilene, \\(\\mathrm{C_2H_4}+\\mathrm{H_2}\\to\\mathrm{C_2H_6}\\), si rompono un legame \\(\\mathrm{C{=}C}\\) da \\({{Ccd}}\\) e un legame \\(\\mathrm{H{-}H}\\) da \\({{Hh}}\\), e si formano un legame \\(\\mathrm{C{-}C}\\) da \\({{Cc}}\\) e due legami \\(\\mathrm{C{-}H}\\) da \\({{Ch}}\\ \\mathrm{kJ/mol}\\). Quanto vale l’entalpia di reazione?',
    'Il bilancio è \\({{Ccd}}+{{Hh}}-{{Cc}}-2\\cdot{{Ch}}={{risposta}}\\ \\mathrm{kJ/mol}\\): la reazione libera energia perché il legame \\(\\pi\\) rotto vale meno dei due legami \\(\\mathrm{C{-}H}\\) formati.',
    format='\\({{valore}}\\ \\mathrm{kJ/mol}\\)',
    distractors=[
        ('Ccd+Hh-Cc-Ch', 'Si formano due legami C-H.'),
        ('Cc+2*Ch-Ccd-Hh', 'Il segno è invertito: i legami rotti costano energia.'),
        ('Ccd-Cc', 'Anche il legame H-H e i due C-H entrano nel bilancio.'),
        ('Ccd+Hh-2*Ch', 'Si forma anche il legame semplice C-C.'),
    ],
)

m(
    'pc07-valenza',
    'teoria del legame di valenza',
    [k('teoria del legame di valenza')],
    'media',
    90,
    [v('u', 1, 4), v('c', 0, 3), v('ctx', 1, 5)],
    [f'{sopra("5-u-c")}', 'abs(c)'],
    'u',
    'risposta-u',
    'Nel guscio di valenza di un atomo (esempio \\({{ctx}}\\)) gli orbitali con un elettrone sono \\({{u}}\\) su \\({{u+c}}\\); gli altri contengono una coppia. Secondo la teoria del legame di valenza, senza promozione di elettroni, quanti legami covalenti semplici può formare?',
    'Un legame nasce dalla sovrapposizione di due orbitali occupati da un elettrone ciascuno, con spin opposti: si legano soltanto gli orbitali semioccupati, \\({{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('u+c', 'Un orbitale già pieno ha la coppia completa e non forma un legame per sovrapposizione.'),
        ('u+2*c', 'Quelli sono tutti gli elettroni di valenza.'),
        ('2*(u+c)', 'Quella è la capienza degli orbitali occupati, in elettroni.'),
        ('0', 'Gli orbitali semioccupati formano legami anche senza promozione.'),
    ],
)

m(
    'pc07-sigma-pi',
    'legami sigma e pi greco',
    [k('legami sigma')],
    'base',
    80,
    [v('s', 1, 8), v('d', 0, 3), v('t', 0, 2)],
    ['d+t'],
    'd+2*t',
    'risposta-d-2*t',
    'Questi sono i legami di una molecola: semplici \\({{s}}\\), doppi \\({{d}}\\), tripli \\({{t}}\\). Quanti legami \\(\\pi\\) contiene?',
    'Ogni legame multiplo ha un solo legame \\(\\sigma\\): il doppio aggiunge un legame \\(\\pi\\), il triplo due. In tutto \\({{d}}+2\\cdot{{t}}={{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('s+d+t', 'Quelli sono i legami σ, uno per ogni coppia di atomi legati.'),
        ('d+t', 'Il triplo legame contiene due legami π.'),
        ('2*d+3*t', 'Il primo legame fra due atomi è sempre σ.'),
        ('s+2*d+3*t', 'Quelle sono tutte le coppie di legame.'),
    ],
)

NV = '(2*(g-10*min(1,max(0,g-12)))-q)'
NL = f'(min({NV},2)+min(max(0,{NV}-4),6))'
OL = f'(({NL})-({NV}-{NL}))/2'
m(
    'pc07-orbitali',
    'ordine di legame dagli orbitali molecolari',
    [k('orbitali molecolari')],
    'alta',
    120,
    [vs('g', [1, 2, 13, 14, 15, 16, 17]), v('q', -1, 1), v('ctx', 1, 2)],
    [f'max(0,{OL})'],
    OL,
    f'risposta-{OL}',
    'La specie biatomica \\(\\mathrm{X_2}\\), con X elemento del periodo 2 e del gruppo \\({{g}}\\), ha carica \\({{q}}\\) (esempio \\({{ctx}}\\)). Quale ordine di legame prevede la teoria degli orbitali molecolari formati dagli orbitali 2s e 2p?',
    'Gli elettroni di valenza sono \\('
    + '{{'
    + NV
    + '}}'
    + '\\): \\('
    + '{{'
    + NL
    + '}}'
    + '\\) negli orbitali di legame e \\('
    + '{{'
    + NV
    + '-'
    + NL
    + '}}'
    + '\\) in quelli di antilegame. L’ordine di legame è la metà della differenza, \\({{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        (f'{NL}/2', 'Gli elettroni di antilegame tolgono legame e vanno sottratti.'),
        (f'2*{OL}', 'L’ordine di legame è la metà della differenza.'),
        (f'{NV}/2', 'Quelle sono tutte le coppie di valenza, comprese quelle di antilegame.'),
        (f'({NV}-{NL})/2', 'Quella è la metà degli elettroni di antilegame.'),
    ],
)

U = '(2-abs(12-q2))'
m(
    'pc07-ossigeno',
    'paramagnetismo dell’ossigeno',
    [k("paramagnetismo dell'ossigeno"), k('orbitali molecolari')],
    'alta',
    110,
    [v('q2', 11, 14), v('ctx', 1, 6)],
    ['abs(ctx)'],
    U,
    f'risposta-{U}',
    'Una specie biatomica dell’ossigeno (esempio \\({{ctx}}\\)) ha \\({{q2}}\\) elettroni di valenza: dopo \\(\\sigma_{2s}\\), \\(\\sigma^*_{2s}\\), \\(\\sigma_{2p}\\) e i due \\(\\pi_{2p}\\), pieni, i restanti occupano i due orbitali \\(\\pi^*_{2p}\\), di uguale energia. Quanti elettroni spaiati ha?',
    'Nei \\(\\pi^*\\) vanno gli ultimi \\({{q2-10}}\\) elettroni, che per la regola di Hund occupano prima orbitali diversi con spin paralleli. Gli spaiati sono \\({{risposta}}\\), e la specie è paramagnetica quando il numero è diverso da zero, come nella molecola \\(\\mathrm{O_2}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        (
            f'{U}+1-5*floor(({U}+1)/5)',
            'Nei due orbitali π* vanno {{q2-10}} elettroni; per la regola di Hund occupano prima orbitali diversi, con spin paralleli.',
        ),
        (
            f'{U}+2-5*floor(({U}+2)/5)',
            'Nei due orbitali π* vanno {{q2-10}} elettroni; per la regola di Hund occupano prima orbitali diversi, con spin paralleli.',
        ),
        (
            f'{U}+3-5*floor(({U}+3)/5)',
            'Nei due orbitali π* vanno {{q2-10}} elettroni; per la regola di Hund occupano prima orbitali diversi, con spin paralleli.',
        ),
        (
            f'{U}+4-5*floor(({U}+4)/5)',
            'Nei due orbitali π* vanno {{q2-10}} elettroni; per la regola di Hund occupano prima orbitali diversi, con spin paralleli.',
        ),
    ],
)

m(
    'pc07-ordini',
    'ordini di grandezza',
    [k('ordini di grandezza')],
    'media',
    90,
    [v('E', 150, 1000, 10)],
    ['abs(E)'],
    'floor(log10(E*1000/6.02e23))',
    'risposta-floor(log10(E*1000/6.02e23))',
    'Un legame ha energia di \\({{E}}\\ \\mathrm{kJ/mol}\\). Qual è l’ordine di grandezza, in joule, dell’energia necessaria a spezzarlo in una sola molecola?',
    'Si porta in joule e si divide per la costante di Avogadro: \\({{E}}\\cdot10^3/6{,}02\\cdot10^{23}\\) è dell’ordine di \\(10^{{{risposta}}}\\ \\mathrm{J}\\), qualche elettronvolt.',
    format='\\(10^{{{valore}}}\\ \\mathrm{J}\\)',
    distractors=[
        (
            'floor(log10(E*1000/6.02e23))+1',
            'Il conto va rifatto: la divisione per la costante di Avogadro dà un ordine più piccolo.',
        ),
        ('floor(log10(E*1000/6.02e23))-1', 'Il conto va rifatto con l’energia data.'),
        ('floor(log10(E/6.02e23))', 'I kilojoule vanno portati in joule.'),
        ('floor(log10(E*1000))', 'Quella è l’energia di una mole di legami.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('chemistry-07')
