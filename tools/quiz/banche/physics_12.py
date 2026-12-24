# Banca di physics-12 «Gravitazione» (2.2.0).
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, v, vs, carta, cerca, controlla

C = carta('physics-12')
k = lambda *p: cerca(C, *p)

B = Banca('physics-12', 36, 'Fisica', 'base', 'Gravitazione · modelli parametrici')
m = B.modello

m('pf12-legge-distanza', 'legge di gravitazione universale', [k('legge di gravitazione'), k('costante di gravitazione')],
  'media', 90,
  [vs('f0', [4, 8, 9, 12, 16, 18, 20, 24, 25, 32, 36, 40, 48, 50, 64, 72, 80, 100, 144, 180, 200]), vs('fat', [2, 3, 4, 5])],
  ['abs(f0)', 'abs(fat)', 'abs(fat-1)', 'max(0,1-abs(f0-round(f0/(fat*fat))*fat*fat))',
   'abs(f0/(fat*fat)-f0/fat)', 'abs(f0/(fat*fat)-f0)', 'abs(f0/(fat*fat)-fat)', 'abs(f0/(fat*fat)-f0*fat)'],
  'f0/(fat*fat)', 'risposta*fat*fat-f0',
  'Due corpi si attraggono con \\({{f0}}\\) newton. Quanto vale la forza se la distanza diventa \\({{fat}}\\) volte maggiore, con le masse immutate?',
  'La forza va come l’inverso del quadrato della distanza: \\({{f0}}/{{fat}}^2={{risposta}}\\) newton.',
  format='\\({{valore}}\\ \\mathrm{N}\\)',
  distractors=[('f0/fat', 'La distanza entra al quadrato.'),
               ('f0*fat', 'Una distanza maggiore indebolisce l’attrazione.'),
               ('f0*fat*fat', 'Una distanza maggiore indebolisce l’attrazione.'),
               ('f0', 'La forza cambia quando cambia la distanza.')])

m('pf12-legge-masse', 'dipendenza dalle masse', [k('legge di gravitazione')],
  'media', 90,
  [vs('f0', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50]), vs('a', [2, 3, 4, 5]), vs('b', [2, 3, 4, 5])],
  ['abs(f0)', 'abs(a)', 'abs(b)', 'abs(a-1)', 'abs(b-1)', 'abs(f0*a*b-f0*a)', 'abs(f0*a*b-f0*(a+b))'],
  'f0*a*b', 'risposta-f0*a*b',
  'Due corpi si attraggono con \\({{f0}}\\) newton. Quanto vale la forza se la prima massa diventa \\({{a}}\\) volte maggiore e la seconda \\({{b}}\\) volte, alla stessa distanza?',
  'La forza è proporzionale al prodotto delle masse: \\({{f0}}\\cdot{{a}}\\cdot{{b}}={{risposta}}\\) newton.',
  format='\\({{valore}}\\ \\mathrm{N}\\)',
  distractors=[('f0*(a+b)', 'Le due masse si moltiplicano fra loro nella legge di gravitazione.'),
               ('f0*a', 'Anche la seconda massa è cambiata.'),
               ('f0*b', 'Anche la prima massa è cambiata.'),
               ('f0', 'La forza cambia quando cambiano le masse.')])

m('pf12-sovrapposizione', 'sovrapposizione dei campi', [k('sovrapposizione')],
  'media', 100,
  [v('g1', -20, 20, 2), v('g2', -20, 20, 2)],
  ['abs(g1)', 'abs(g2)', 'abs(g1+g2)', 'abs(g1-g2)', 'abs(g1+g2-g1)', 'abs(g1+g2-g2)'],
  'g1+g2', 'risposta-g1-g2',
  'In un punto dello spazio due pianeti producono campi gravitazionali lungo la stessa retta, di \\({{g1}}\\) e \\({{g2}}\\) newton al chilogrammo contando positivo un verso. Quanto vale il campo risultante?',
  'I campi si sommano come vettori: \\({{g1}}{{sign(g2)}}={{risposta}}\\) newton al chilogrammo.',
  format='\\({{valore}}\\ \\mathrm{N/kg}\\)',
  distractors=[('g1-g2', 'I due campi vanno sommati con il loro segno.'),
               ('g1', 'Anche il secondo pianeta contribuisce.'),
               ('g2', 'Anche il primo pianeta contribuisce.'),
               ('g1*g2', 'I campi si sommano, perché il campo è una grandezza vettoriale.')])

m('pf12-campo-gravitazionale', 'campo gravitazionale', [k('campo gravitazionale'), k('massa e peso')],
  'base', 70,
  [vs('f', [12, 18, 24, 30, 36, 48, 60, 72, 90, 120, 150, 180, 240, 300]), vs('mas', [2, 3, 4, 5, 6, 8, 10, 12, 15])],
  ['abs(f)', 'abs(mas)', 'abs(f-mas)', 'max(0,1-abs(f-round(f/mas)*mas))',
   'abs(f/mas-f)', 'abs(f/mas-mas)', 'abs(f/mas-f*mas)', 'abs(f/mas-1)'],
  'f/mas', 'risposta*mas-f',
  'Una massa di prova di \\({{mas}}\\) chilogrammi subisce una forza gravitazionale di \\({{f}}\\) newton. Quanto vale il campo gravitazionale in quel punto?',
  'Il campo è la forza per unità di massa: \\({{f}}/{{mas}}={{risposta}}\\) newton al chilogrammo, indipendente dalla massa di prova.',
  format='\\({{valore}}\\ \\mathrm{N/kg}\\)',
  distractors=[('f*mas', 'Il campo si ottiene dividendo la forza per la massa di prova.'),
               ('f', 'Quella è la forza, in newton.'),
               ('mas', 'Quella è la massa di prova, in chilogrammi.'),
               ('f/mas*2', 'Il rapporto si legge direttamente, senza fattori.')])

m('pf12-massa-peso', 'massa e peso', [k('massa e peso')],
  'base', 70,
  [vs('mas', [2, 4, 5, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60, 75, 80]), vs('g', [2, 3, 4, 5, 6, 8, 10, 11, 16, 24, 25])],
  ['abs(mas)', 'abs(g)', 'abs(mas-g)', 'abs(mas*g-mas-g)', 'abs(g-2)', 'abs(mas-2)'],
  'mas*g', 'risposta-mas*g',
  'Un rover di \\({{mas}}\\) chilogrammi sta su un pianeta dove il campo gravitazionale vale \\({{g}}\\) newton al chilogrammo. Quanto pesa?',
  'Il peso vale \\(P=mg={{mas}}\\cdot{{g}}={{risposta}}\\) newton, mentre la massa resta \\({{mas}}\\) chilogrammi ovunque.',
  format='\\({{valore}}\\ \\mathrm{N}\\)',
  distractors=[('mas+g', 'Massa e campo si moltiplicano, perché il peso è una forza.'),
               ('mas', 'Quella è la massa, che non cambia da un pianeta all’altro.'),
               ('g', 'Quello è il campo, in newton al chilogrammo.'),
               ('mas*g*2', 'Il peso vale il prodotto, senza fattori.')])

m('pf12-masse-uguali', 'massa inerziale e massa gravitazionale', [k('massa inerziale')],
  'media', 90,
  [vs('g', [2, 3, 4, 5, 6, 8, 10, 12, 15, 16, 20, 25]), vs('mas', [2, 3, 4, 5, 6, 8, 10, 12, 20, 50])],
  ['abs(g)', 'abs(mas)', 'abs(g-mas)', 'abs(g*mas-g-mas)', 'abs(mas-1)', 'abs(g-1)'],
  'g', 'risposta-g',
  'Su un pianeta con campo gravitazionale \\({{g}}\\) newton al chilogrammo si lascia cadere un corpo di \\({{mas}}\\) chilogrammi. Quanto vale la sua accelerazione di caduta?',
  'La seconda legge dà \\(a=mg/m={{g}}\\) metri al secondo quadrato: massa inerziale e massa gravitazionale si semplificano, quindi tutti i corpi cadono insieme.',
  format='\\({{valore}}\\ \\mathrm{m/s^2}\\)',
  distractors=[('g*mas', 'La massa compare nella forza e nell’inerzia, quindi si semplifica.'),
               ('mas', 'Quella è la massa, in chilogrammi.'),
               ('g*mas*mas', 'La massa si semplifica nel rapporto fra forza e inerzia.'),
               ('g+mas', 'La caduta non dipende dalla massa del corpo.')])

m('pf12-teorema-gusci', 'teorema dei gusci', [k('gusci'), k('sovrapposizione')],
  'alta', 110,
  [vs('gin', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), vs('gguscio', [2, 3, 4, 5, 6, 8, 10, 12])],
  ['abs(gin)', 'abs(gguscio)', 'abs(gin-gguscio)', 'abs(gin+gguscio-gin)', 'abs(gin-2)'],
  'gin', 'risposta-gin',
  'Dentro un guscio sferico omogeneo, che da solo produrrebbe un campo di \\({{gguscio}}\\) newton al chilogrammo sulla propria superficie, sta un nucleo che produce \\({{gin}}\\) newton al chilogrammo nel punto considerato. Quanto vale il campo in quel punto?',
  'Il teorema dei gusci annulla il contributo della buccia all’interno, quindi resta il solo nucleo: \\({{risposta}}\\) newton al chilogrammo.',
  format='\\({{valore}}\\ \\mathrm{N/kg}\\)',
  distractors=[('gin+gguscio', 'Dentro un guscio omogeneo il campo del guscio si annulla.'),
               ('gguscio', 'Dentro un guscio omogeneo il campo del guscio si annulla.'),
               ('gin-gguscio', 'Dentro un guscio omogeneo il campo del guscio si annulla.'),
               ('gin*gguscio', 'I campi si sommerebbero come vettori, se il guscio contribuisse.')])

m('pf12-gravita-superficiale', 'gravità superficiale', [k('gravità superficiale'), k('campo gravitazionale')],
  'alta', 110,
  [vs('g0', [2, 4, 5, 8, 10, 16, 20, 25, 40, 50, 80, 100]), vs('mfat', [2, 3, 4, 5, 6, 8, 9, 10, 12, 16, 18, 20, 25, 36]), vs('rfat', [2, 3, 4, 5, 6])],
  ['abs(g0)', 'abs(mfat)', 'abs(rfat)', 'abs(mfat-1)', 'abs(rfat-1)',
   'max(0,1-abs(g0*mfat-round(g0*mfat/(rfat*rfat))*rfat*rfat))',
   'abs(g0*mfat/(rfat*rfat)-g0)', 'abs(g0*mfat/(rfat*rfat)-g0*mfat/rfat)', 'abs(g0*mfat/(rfat*rfat)-g0*mfat)'],
  'g0*mfat/(rfat*rfat)', 'risposta*rfat*rfat-g0*mfat',
  'Un pianeta ha campo superficiale \\({{g0}}\\) newton al chilogrammo. Un secondo pianeta ha massa \\({{mfat}}\\) volte maggiore e raggio \\({{rfat}}\\) volte maggiore. Quanto vale il suo campo superficiale?',
  'La gravità superficiale va come \\(M/R^2\\): \\({{g0}}\\cdot{{mfat}}/{{rfat}}^2={{risposta}}\\) newton al chilogrammo.',
  format='\\({{valore}}\\ \\mathrm{N/kg}\\)',
  distractors=[('g0*mfat/rfat', 'Il raggio entra al quadrato.'),
               ('g0*mfat', 'Anche il raggio maggiore conta, e indebolisce il campo.'),
               ('g0*mfat*rfat*rfat', 'Il raggio sta al denominatore.'),
               ('g0', 'Massa e raggio diversi cambiano il campo superficiale.')])

m('pf12-campo-quota', 'variazione del campo con la quota', [k('quota'), k('gravità superficiale')],
  'alta', 120,
  [vs('g0', [4, 9, 16, 18, 25, 36, 40, 49, 50, 64, 72, 80, 90, 100, 144, 180, 200]), vs('fat', [2, 3, 4, 5])],
  ['abs(g0)', 'abs(fat)', 'abs(fat-1)', 'max(0,1-abs(g0-round(g0/(fat*fat))*fat*fat))',
   'abs(g0/(fat*fat)-g0/fat)', 'abs(g0/(fat*fat)-g0)', 'abs(g0/(fat*fat)-fat)'],
  'g0/(fat*fat)', 'risposta*fat*fat-g0',
  'Alla superficie di un pianeta il campo vale \\({{g0}}\\) newton al chilogrammo. Quanto vale a una quota tale che la distanza dal centro diventa \\({{fat}}\\) volte il raggio?',
  'Fuori dal pianeta il campo va come l’inverso del quadrato della distanza dal centro: \\({{g0}}/{{fat}}^2={{risposta}}\\) newton al chilogrammo.',
  format='\\({{valore}}\\ \\mathrm{N/kg}\\)',
  distractors=[('g0/fat', 'La distanza entra al quadrato.'),
               ('g0', 'Il campo cala con la quota.'),
               ('g0*fat', 'Il campo cala con la quota.'),
               ('g0*fat*fat', 'Il campo cala con la quota.')])

m('pf12-campo-interno', 'campo all’interno di un pianeta', [k('interno di un pianeta'), k('gusci')],
  'alta', 120,
  [vs('g0', [4, 6, 8, 10, 12, 16, 18, 20, 24, 30, 32, 36, 40, 45, 48, 50, 60, 72, 80, 90, 96, 100, 120, 144, 180, 200, 240, 360]),
   vs('parte', [2, 3, 4, 5, 6, 8, 9, 10, 12])],
  ['abs(g0)', 'abs(parte)', 'abs(parte-1)', 'max(0,1-abs(g0-round(g0/parte)*parte))',
   'abs(g0/parte-g0/(parte*parte))', 'abs(g0/parte-g0)', 'abs(g0/parte-parte)'],
  'g0/parte', 'risposta*parte-g0',
  'Dentro un pianeta omogeneo il campo alla superficie vale \\({{g0}}\\) newton al chilogrammo. Quanto vale a una distanza dal centro pari a un \\({{parte}}\\)esimo del raggio?',
  'Dentro una sfera omogenea conta la sola massa interna, e il campo cresce in proporzione alla distanza dal centro: \\({{g0}}/{{parte}}={{risposta}}\\) newton al chilogrammo.',
  format='\\({{valore}}\\ \\mathrm{N/kg}\\)',
  distractors=[('g0/(parte*parte)', 'La legge dell’inverso del quadrato vale fuori dal pianeta.'),
               ('g0', 'Verso il centro il campo cala fino ad annullarsi.'),
               ('g0*parte', 'Verso il centro il campo cala.'),
               ('g0*parte*parte', 'Verso il centro il campo cala.')])

m('pf12-potenziale', 'potenziale gravitazionale', [k('potenziale gravitazionale'), k('energia potenziale gravitazionale')],
  'alta', 110,
  [vs('pot', [12, 18, 24, 30, 36, 48, 60, 72, 90, 120, 144, 180, 240, 300]), vs('fat', [2, 3, 4, 5, 6])],
  ['abs(pot)', 'abs(fat)', 'abs(fat-1)', 'max(0,1-abs(pot-round(pot/fat)*fat))',
   'abs(pot/fat-pot/(fat*fat))', 'abs(pot/fat-pot)', 'abs(pot/fat-fat)'],
  '0-pot/fat', 'risposta+pot/fat',
  'A una certa distanza da un pianeta il potenziale gravitazionale vale \\(-{{pot}}\\) joule al chilogrammo. Quanto vale a una distanza \\({{fat}}\\) volte maggiore?',
  'Il potenziale va come l’inverso della distanza: \\(-{{pot}}/{{fat}}={{risposta}}\\) joule al chilogrammo, più vicino a zero quando ci si allontana.',
  format='\\({{valore}}\\ \\mathrm{J/kg}\\)',
  distractors=[('0-pot/(fat*fat)', 'La legge dell’inverso del quadrato vale per il campo, mentre il potenziale va come l’inverso della distanza.'),
               ('0-pot', 'Allontanandosi il potenziale si avvicina a zero.'),
               ('pot/fat', 'Il potenziale gravitazionale resta negativo.'),
               ('0-pot*fat', 'Allontanandosi il potenziale si avvicina a zero.')])

m('pf12-energia-potenziale', 'energia potenziale gravitazionale', [k('energia potenziale gravitazionale'), k('potenziale gravitazionale')],
  'media', 100,
  [vs('pot', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50]), vs('mas', [2, 3, 4, 5, 6, 8, 10, 12, 20])],
  ['abs(pot)', 'abs(mas)', 'abs(pot-mas)', 'abs(pot*mas-pot-mas)', 'abs(mas-2)', 'abs(pot-2)'],
  '0-pot*mas', 'risposta+pot*mas',
  'In un punto il potenziale gravitazionale vale \\(-{{pot}}\\) joule al chilogrammo. Quanto vale l’energia potenziale di un corpo di \\({{mas}}\\) chilogrammi posto lì?',
  'L’energia potenziale vale il potenziale per la massa: \\(-{{pot}}\\cdot{{mas}}={{risposta}}\\) joule.',
  format='\\({{valore}}\\ \\mathrm{J}\\)',
  distractors=[('pot*mas', 'L’energia potenziale gravitazionale resta negativa.'),
               ('0-pot', 'Anche la massa del corpo entra nel conto.'),
               ('0-mas', 'Anche il potenziale entra nel conto.'),
               ('0-pot-mas', 'Potenziale e massa si moltiplicano.')])

m('pf12-velocita-fuga', 'velocità di fuga', [k('velocità di fuga'), k('gravità superficiale')],
  'alta', 130,
  [vs('g', [2, 4, 5, 8, 9, 10, 16, 18, 20, 25, 32, 40, 45, 50]),
   vs('rag', [1, 2, 4, 5, 8, 9, 10, 16, 18, 20, 25, 32, 36, 40, 45, 49, 50, 64, 72, 80, 98, 100, 125, 128, 160, 180, 200])],
  ['abs(g)', 'abs(rag)', 'max(0,1-abs(2*g*rag-round(sqrt(2*g*rag))*round(sqrt(2*g*rag))))',
   'abs(sqrt(2*g*rag)-1)', 'abs(sqrt(2*g*rag)-g)', 'abs(sqrt(2*g*rag)-rag)',
   'abs(sqrt(2*g*rag)-2*g*rag)', 'abs(sqrt(2*g*rag)-g*rag)'],
  'sqrt(2*g*rag)', 'risposta*risposta-2*g*rag',
  'Un planetoide ha raggio \\({{rag}}\\) metri e campo superficiale \\({{g}}\\) newton al chilogrammo. Quanto vale la velocità di fuga dalla sua superficie?',
  'La velocità di fuga vale \\(v=\\sqrt{2gR}=\\sqrt{{{2*g*rag}}}={{risposta}}\\) metri al secondo, indipendente dalla massa che parte.',
  format='\\({{valore}}\\ \\mathrm{m/s}\\)',
  distractors=[('2*g*rag', 'Il prodotto va estratto sotto radice.'),
               ('g*rag', 'Il prodotto va raddoppiato e poi estratto sotto radice.'),
               ('rag', 'Quello è il raggio, in metri.'),
               ('g', 'Quello è il campo superficiale, in newton al chilogrammo.')])

m('pf12-maree', 'maree', [k('maree'), k('legge di gravitazione')],
  'alta', 130,
  [vs('m0', [8, 16, 24, 27, 32, 40, 48, 54, 64, 80, 96, 108, 125, 128, 160, 200, 216, 250]), vs('fat', [2, 3, 4, 5])],
  ['abs(m0)', 'abs(fat)', 'abs(fat-1)', 'max(0,1-abs(m0-round(m0/(fat*fat*fat))*fat*fat*fat))',
   'abs(m0/(fat*fat*fat)-m0/(fat*fat))', 'abs(m0/(fat*fat*fat)-m0/fat)', 'abs(m0/(fat*fat*fat)-m0)'],
  'm0/(fat*fat*fat)', 'risposta*fat*fat*fat-m0',
  'Una luna provoca sul pianeta una forza di marea di \\({{m0}}\\) unità. Quanto varrebbe se la stessa luna stesse \\({{fat}}\\) volte più lontana?',
  'La forza di marea nasce dalla differenza del campo lungo il diametro e va come l’inverso del cubo della distanza: \\({{m0}}/{{fat}}^3={{risposta}}\\) unità.',
  format='\\({{valore}}\\ \\mathrm{unit}\\mathrm{à}\\)',
  distractors=[('m0/(fat*fat)', 'La legge dell’inverso del quadrato vale per la forza, mentre la marea segue la sua differenza.'),
               ('m0/fat', 'La marea cala assai più in fretta della distanza.'),
               ('m0', 'La marea dipende dalla distanza della luna.'),
               ('m0*fat', 'Una luna più lontana produce maree più deboli.')])

m('pf12-equivalenza', 'principio di equivalenza', [k('equivalenza'), k('massa inerziale')],
  'media', 100,
  [vs('g', [2, 3, 4, 5, 6, 8, 10, 12, 15, 16, 20]), vs('a', [1, 2, 3, 4, 5, 6, 8, 10]), vs('mas', [2, 4, 5, 8, 10, 20, 50])],
  ['abs(g)', 'abs(a)', 'abs(mas)', 'abs(g-a)', 'abs(mas*(g+a)-mas*g)', 'abs(mas*(g+a)-mas*a)', 'abs(a-1)'],
  'g+a', 'risposta-g-a',
  'Una cabina sigillata accelera verso l’alto a \\({{a}}\\) metri al secondo quadrato su un pianeta con campo \\({{g}}\\) newton al chilogrammo. Quale campo gravitazionale misurerebbe chi sta dentro, senza guardare fuori?',
  'Il principio di equivalenza rende indistinguibili gravità e accelerazione, quindi dentro si misura \\({{g}}+{{a}}={{risposta}}\\) newton al chilogrammo.',
  format='\\({{valore}}\\ \\mathrm{N/kg}\\)',
  distractors=[('g-a', 'L’accelerazione verso l’alto si somma al campo.'),
               ('g', 'L’accelerazione della cabina altera la misura.'),
               ('a', 'Anche il campo del pianeta entra nella misura.'),
               ('g*a', 'Campo e accelerazione si sommano.')])

m('pf12-limiti-newton', 'limiti della gravitazione newtoniana', [k('limiti della gravitazione')],
  'media', 110,
  [vs('arco', [10, 20, 25, 40, 50, 80, 100, 125, 200, 250, 400, 500]), vs('secoli', [1, 2, 4, 5, 8, 10, 20, 25])],
  ['abs(arco)', 'abs(secoli)', 'abs(arco-secoli)', 'abs(arco*secoli-arco-secoli)', 'abs(secoli-1)', 'abs(arco*secoli-2*arco)'],
  'arco*secoli', 'risposta-arco*secoli',
  'La precessione del perielio di un pianeta che la gravitazione newtoniana lascia inspiegata vale \\({{arco}}\\) secondi d’arco al secolo. Quanto si accumula in \\({{secoli}}\\) secoli?',
  'Lo scarto cresce in proporzione al tempo: \\({{arco}}\\cdot{{secoli}}={{risposta}}\\) secondi d’arco, e la relatività generale lo spiega per intero.',
  format='\\({{valore}}\\) secondi d’arco',
  distractors=[('arco+secoli', 'Lo scarto per secolo va moltiplicato per il numero dei secoli.'),
               ('arco', 'Quello è lo scarto di un solo secolo.'),
               ('secoli', 'Quello è il numero dei secoli.'),
               ('arco*secoli*2', 'Lo scarto cresce in proporzione, senza fattori.')])

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('physics-12')
