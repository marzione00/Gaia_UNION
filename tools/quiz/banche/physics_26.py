# Banca di physics-26 «Luce, radiazione e vele solari» (2.2.0).
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, v, vs, carta, cerca, controlla

C = carta('physics-26')
k = lambda *p: cerca(C, *p)

B = Banca('physics-26', 50, 'Fisica', 'base', 'Luce, radiazione e vele solari · modelli parametrici')
m = B.modello

m('pf26-campi-propagano', 'campi che si propagano', [k('campi che si propagano'), k('velocità della luce')],
  'media', 110,
  [vs('dist', [3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 36, 42, 45, 54, 60, 75, 90, 120, 150, 180, 210, 240, 300, 360, 450, 600, 750, 900, 1200, 1500]), vs('c', [3])],
  ['abs(dist)', 'abs(c)', 'max(0,1-abs(dist-round(dist/c)*c))',
   'abs(dist/c-dist)', 'abs(dist/c-c)', 'abs(dist/c-dist*c)', 'abs(dist/c-1)'],
  'dist/c', 'risposta*c-dist',
  'Un segnale elettromagnetico percorre \\({{dist}}\\) centinaia di migliaia di chilometri, con la luce che viaggia a \\({{c}}\\) centinaia di migliaia di chilometri al secondo. Quanti secondi impiega?',
  'Il campo si propaga a velocità finita: \\({{dist}}/{{c}}={{risposta}}\\) secondi, e nessun segnale arriva prima.',
  format='\\({{valore}}\\ \\mathrm{s}\\)',
  distractors=[('dist*c', 'Distanza e velocità si dividono.'),
               ('dist', 'Quella è la distanza percorsa.'),
               ('c', 'Quella è la velocità della luce.'),
               ('dist/c*2', 'Il rapporto si legge direttamente, senza fattori.')])

m('pf26-spettro', 'spettro elettromagnetico', [k('spettro elettromagnetico')],
  'media', 110,
  [vs('freq', [2, 3, 4, 5, 6, 10, 12, 15, 20, 25, 30, 50, 60, 75, 100, 150]), vs('c', [300]), vs('ampiezza', [2, 3, 4, 5, 6, 8, 10, 12])],
  ['abs(freq)', 'abs(c)', 'abs(ampiezza)', 'abs(c/freq-ampiezza)', 'max(0,1-abs(c-round(c/freq)*freq))',
   'abs(c/freq-c)', 'abs(c/freq-freq)', 'abs(c/freq-c*freq)', 'abs(c/freq-1)'],
  'c/freq', 'risposta*freq-c',
  'Una radiazione di ampiezza \\({{ampiezza}}\\) millivolt al metro ha frequenza \\({{freq}}\\) megahertz. Quanto vale la sua lunghezza d’onda in metri, con la luce a \\({{c}}\\) milioni di metri al secondo?',
  'Dalla relazione \\(c=\\lambda f\\) segue \\(\\lambda={{c}}/{{freq}}={{risposta}}\\) metri: le onde radio stanno dalla parte lunga dello spettro.',
  format='\\({{valore}}\\ \\mathrm{m}\\)',
  distractors=[('c*freq', 'Velocità e frequenza si dividono.'),
               ('freq', 'Quella è la frequenza, in megahertz.'),
               ('ampiezza', 'Quella è l’ampiezza del campo, in millivolt al metro.'),
               ('c/freq*2', 'Il rapporto si legge direttamente, senza fattori.')])

m('pf26-finestre', 'finestre dell’atmosfera', [k('finestre dell')],
  'media', 110,
  [vs('arrivo', [100, 120, 150, 200, 240, 300, 400, 500, 600, 800, 1000]), vs('trasm', [10, 20, 25, 40, 50, 60, 75, 80, 90])],
  ['abs(arrivo)', 'abs(trasm)', 'abs(trasm-100)', 'max(0,1-abs(arrivo*trasm-round(arrivo*trasm/100)*100))',
   'abs(arrivo*trasm/100-arrivo*(100-trasm)/100)', 'abs(arrivo*trasm/100-arrivo)', 'abs(arrivo*trasm/100-trasm)'],
  'arrivo*trasm/100', 'risposta*100-arrivo*trasm',
  'Su un pianeta arrivano \\({{arrivo}}\\) watt al metro quadrato a una certa lunghezza d’onda, e l’atmosfera ne lascia passare il \\({{trasm}}\\) per cento. Quanta radiazione raggiunge il suolo?',
  'La finestra atmosferica lascia passare \\({{trasm}}\\) per cento: \\({{arrivo}}\\cdot{{trasm}}/100={{risposta}}\\) watt al metro quadrato.',
  format='\\({{valore}}\\ \\mathrm{W/m^2}\\)',
  distractors=[('arrivo*(100-trasm)/100', 'Quella è la parte assorbita o riflessa.'),
               ('arrivo', 'L’atmosfera trattiene una parte della radiazione.'),
               ('trasm', 'Quella è la trasmissione, in percentuale.'),
               ('arrivo*100/trasm', 'La percentuale moltiplica la radiazione in arrivo.')])

m('pf26-poynting', 'intensità e vettore di Poynting', [k('intensità')],
  'media', 110,
  [vs('pot', [120, 180, 240, 300, 360, 480, 600, 720, 900, 1200, 1800, 2400]), vs('area', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20])],
  ['abs(pot)', 'abs(area)', 'abs(pot-area)', 'max(0,1-abs(pot-round(pot/area)*area))',
   'abs(pot/area-pot)', 'abs(pot/area-area)', 'abs(pot/area-pot*area)', 'abs(pot/area-1)'],
  'pot/area', 'risposta*area-pot',
  'Una sorgente irraggia \\({{pot}}\\) watt su una superficie di \\({{area}}\\) metri quadrati, perpendicolarmente. Quanto vale l’intensità?',
  'L’intensità è la potenza per unità di area, cioè il modulo medio del vettore di Poynting: \\({{pot}}/{{area}}={{risposta}}\\) watt al metro quadrato.',
  format='\\({{valore}}\\ \\mathrm{W/m^2}\\)',
  distractors=[('pot*area', 'Potenza e area si dividono.'),
               ('pot', 'Quella è la potenza, in watt.'),
               ('area', 'Quella è l’area, in metri quadrati.'),
               ('pot/area*2', 'Il rapporto si legge direttamente, senza fattori.')])

m('pf26-inverso-quadrato', 'legge dell’inverso del quadrato', [k('inverso del quadrato')],
  'media', 110,
  [vs('i0', [4, 9, 16, 25, 36, 49, 64, 81, 100, 144, 180, 200, 225, 400, 900]), vs('fat', [2, 3, 4, 5])],
  ['abs(i0)', 'abs(fat)', 'abs(fat-1)', 'max(0,1-abs(i0-round(i0/(fat*fat))*fat*fat))',
   'abs(i0/(fat*fat)-i0/fat)', 'abs(i0/(fat*fat)-i0)', 'abs(i0/(fat*fat)-fat)'],
  'i0/(fat*fat)', 'risposta*fat*fat-i0',
  'Una sorgente dà \\({{i0}}\\) watt al metro quadrato a una certa distanza. Quanto dà a una distanza \\({{fat}}\\) volte maggiore?',
  'L’intensità si sparge su una sfera di superficie \\({{fat}}^2\\) volte maggiore: \\({{i0}}/{{fat}}^2={{risposta}}\\) watt al metro quadrato.',
  format='\\({{valore}}\\ \\mathrm{W/m^2}\\)',
  distractors=[('i0/fat', 'La distanza entra al quadrato.'),
               ('i0', 'L’intensità cala allontanandosi dalla sorgente.'),
               ('i0*fat', 'L’intensità cala allontanandosi dalla sorgente.'),
               ('i0*fat*fat', 'L’intensità cala allontanandosi dalla sorgente.')])

m('pf26-costante-solare', 'costante solare e flusso dei pianeti', [k('costante solare'), k('inverso del quadrato')],
  'alta', 130,
  [vs('s0', [1600, 3200, 4800, 6400, 8000, 9600, 11200, 12800, 16000, 19200, 22400, 25600, 32000, 48000, 64000]), vs('dist', [2, 4, 5, 8, 10])],
  ['abs(s0)', 'abs(dist)', 'abs(dist-1)', 'max(0,1-abs(s0-round(s0/(dist*dist))*dist*dist))',
   'abs(s0/(dist*dist)-s0/dist)', 'abs(s0/(dist*dist)-s0)', 'abs(s0/(dist*dist)-dist)'],
  's0/(dist*dist)', 'risposta*dist*dist-s0',
  'La costante solare vale \\({{s0}}\\) watt al metro quadrato a una unità astronomica. Quanto vale il flusso su un pianeta a \\({{dist}}\\) unità astronomiche?',
  'Il flusso va come l’inverso del quadrato della distanza: \\({{s0}}/{{dist}}^2={{risposta}}\\) watt al metro quadrato.',
  format='\\({{valore}}\\ \\mathrm{W/m^2}\\)',
  distractors=[('s0/dist', 'La distanza entra al quadrato.'),
               ('s0', 'Il flusso cala allontanandosi dalla stella.'),
               ('s0*dist', 'Il flusso cala allontanandosi dalla stella.'),
               ('s0*dist*dist', 'Il flusso cala allontanandosi dalla stella.')])

m('pf26-quantita-moto-luce', 'quantità di moto della luce', [k('quantità di moto della luce')],
  'media', 120,
  [vs('ener', [3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 36, 42, 45, 54, 60, 75, 90, 120, 150, 180, 240, 300, 450, 600, 900]), vs('c', [3])],
  ['abs(ener)', 'abs(c)', 'max(0,1-abs(ener-round(ener/c)*c))',
   'abs(ener/c-ener)', 'abs(ener/c-c)', 'abs(ener/c-ener*c)', 'abs(ener/c-1)'],
  'ener/c', 'risposta*c-ener',
  'Un impulso luminoso porta \\({{ener}}\\) unità di energia, con la velocità della luce pari a \\({{c}}\\) nelle stesse unità. Quanta quantità di moto trasporta?',
  'Per la luce vale \\(p=E/c={{ener}}/{{c}}={{risposta}}\\): piccola rispetto all’energia, perché la velocità della luce è grande.',
  format='\\({{valore}}\\)',
  distractors=[('ener*c', 'Energia e velocità della luce si dividono.'),
               ('ener', 'Quella è l’energia dell’impulso.'),
               ('c', 'Quella è la velocità della luce.'),
               ('ener/c*2', 'Il rapporto si legge direttamente, senza fattori.')])

m('pf26-pressione-radiazione', 'pressione di radiazione', [k('pressione di radiazione')],
  'alta', 130,
  [vs('inten', [3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 36, 42, 45, 54, 60, 75, 90, 120, 150, 180, 240, 300, 450, 600, 900, 1200]), vs('c', [3]), vs('area', [2, 4, 5, 8, 10, 20])],
  ['abs(inten)', 'abs(c)', 'abs(area)', 'max(0,1-abs(inten-round(inten/c)*c))', 'abs(inten/c-area)',
   'abs(inten/c-inten/(2*c))', 'abs(inten/c-inten)', 'abs(inten/c-c)'],
  'inten/c', 'risposta*c-inten',
  'Una superficie perfettamente assorbente di \\({{area}}\\) metri quadrati riceve \\({{inten}}\\) unità di intensità, con la velocità della luce pari a \\({{c}}\\) nelle stesse unità. Quanto vale la pressione di radiazione?',
  'Su una superficie assorbente la pressione vale \\(I/c={{inten}}/{{c}}={{risposta}}\\); uno specchio perfetto ne riceve il doppio.',
  format='\\({{valore}}\\)',
  distractors=[('inten*c', 'Intensità e velocità della luce si dividono.'),
               ('inten', 'Quella è l’intensità.'),
               ('area', 'Quella è l’area della superficie, in metri quadrati.'),
               ('inten/c*4', 'Lo specchio perfetto raddoppia la pressione, senza quadruplicarla.')])

m('pf26-pressione-specchio', 'pressione su uno specchio', [k('pressione di radiazione'), k('vele solari')],
  'alta', 130,
  [vs('inten', [3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 36, 42, 45, 54, 60, 75, 90, 120, 150, 180, 240, 300, 450, 600, 750, 900]), vs('c', [3]), vs('lato', [2, 4, 5, 8, 10, 20])],
  ['abs(inten)', 'abs(c)', 'abs(lato)', 'max(0,1-abs(inten-round(inten/c)*c))', 'abs(2*inten/c-lato)',
   'abs(2*inten/c-inten/c)', 'abs(2*inten/c-inten)', 'abs(2*inten/c-c)'],
  '2*inten/c', 'risposta*c-2*inten',
  'Una vela quadrata perfettamente riflettente di lato \\({{lato}}\\) metri riceve \\({{inten}}\\) unità di intensità, con la velocità della luce pari a \\({{c}}\\). Quanto vale la pressione di radiazione sulla vela?',
  'Lo specchio inverte la quantità di moto dei fotoni, quindi la pressione raddoppia: \\(2I/c={{risposta}}\\) nelle unità scelte.',
  format='\\({{valore}}\\)',
  distractors=[('inten/c', 'Quella è la pressione su una superficie assorbente.'),
               ('inten*c', 'Intensità e velocità della luce si dividono.'),
               ('lato', 'Quello è il lato della vela, in metri.'),
               ('2*inten*c', 'La velocità della luce sta al denominatore.')])

m('pf26-luce-gravita', 'rapporto fra pressione della luce e gravità', [k('rapporto fra pressione')],
  'alta', 140,
  [vs('forzaluce', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30]), vs('peso', [100, 120, 150, 200, 240, 300, 400, 500, 600])],
  ['abs(forzaluce)', 'abs(peso)', 'max(0,peso-forzaluce)',
   'max(0,1-abs(forzaluce*1000-round(forzaluce*1000/peso)*peso))',
   'abs(forzaluce*1000/peso-forzaluce)', 'abs(forzaluce*1000/peso-peso)', 'abs(forzaluce*1000/peso-1000)'],
  'forzaluce*1000/peso', 'risposta*peso-forzaluce*1000',
  'Su una sonda la spinta della luce vale \\({{forzaluce}}\\) micronewton e il peso \\({{peso}}\\) millinewton. Quanto vale il rapporto fra le due, in milionesimi?',
  'Il rapporto vale \\({{forzaluce}}/{{peso}}\\) in unità mille volte diverse, cioè \\({{risposta}}\\) milionesimi: la luce spinge pochissimo accanto alla gravità.',
  format='\\({{valore}}\\) milionesimi',
  distractors=[('peso*1000/forzaluce', 'Il rapporto chiesto ha la spinta della luce al numeratore.'),
               ('forzaluce', 'Quella è la spinta della luce, in micronewton.'),
               ('peso', 'Quello è il peso, in millinewton.'),
               ('forzaluce*1000/peso*2', 'Il rapporto si legge direttamente, senza fattori.')])

m('pf26-vela-solare', 'vele solari', [k('vele solari')],
  'alta', 140,
  [vs('press', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), vs('area', [100, 200, 250, 400, 500, 800, 1000, 1250, 2000]), vs('mas', [2, 4, 5, 8, 10, 20, 25, 40, 50])],
  ['abs(press)', 'abs(area)', 'abs(mas)',
   'max(0,1-abs(press*area-round(press*area/mas)*mas))',
   'abs(press*area/mas-press*area)', 'abs(press*area/mas-press/mas)', 'abs(press*area/mas-area/mas)'],
  'press*area/mas', 'risposta*mas-press*area',
  'Una vela solare di \\({{area}}\\) metri quadrati riceve una pressione di \\({{press}}\\) micropascal e la sonda pesa \\({{mas}}\\) chilogrammi. Quanto vale la sua accelerazione, in micrometri al secondo quadrato?',
  'La spinta vale \\({{press}}\\cdot{{area}}={{press*area}}\\) micronewton, quindi l’accelerazione vale \\({{risposta}}\\) micrometri al secondo quadrato: piccola, ma costante e senza propellente.',
  format='\\({{valore}}\\ \\mathrm{\\mu m/s^2}\\)',
  distractors=[('press*area', 'Quella è la spinta, ancora da dividere per la massa.'),
               ('press/mas', 'Anche l’area della vela entra nel conto.'),
               ('area/mas', 'Anche la pressione di radiazione entra nel conto.'),
               ('press*area*mas', 'La massa sta al denominatore.')])

m('pf26-polarizzazione', 'polarizzazione', [k('polarizzazione')],
  'media', 110,
  [vs('i0', [4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60, 64, 72, 80, 88, 96, 100, 120, 160, 200, 240, 320, 400]), vs('lam', [400, 450, 500, 550, 600, 650])],
  ['abs(i0)', 'abs(lam)', 'max(0,1-abs(i0-round(i0/2)*2))', 'abs(i0/2-i0)', 'abs(i0/2-i0/4)', 'abs(i0-2)', 'abs(i0/2-lam)'],
  'i0/2', 'risposta*2-i0',
  'Luce di \\({{lam}}\\) nanometri senza direzione privilegiata, di intensità \\({{i0}}\\) unità, attraversa un polarizzatore ideale. Quanta intensità esce?',
  'Davanti a luce senza direzione privilegiata il polarizzatore ne lascia passare metà: \\({{i0}}/2={{risposta}}\\) unità, e quella che esce è polarizzata.',
  format='\\({{valore}}\\) unità',
  distractors=[('i0', 'Il polarizzatore ferma una parte della luce.'),
               ('i0/4', 'La media del quadrato del coseno vale un mezzo.'),
               ('i0*2', 'Un polarizzatore riduce l’intensità.'),
               ('i0*4', 'Un polarizzatore riduce l’intensità della luce che lo attraversa.')])

m('pf26-malus', 'legge di Malus', [k('Malus')],
  'media', 120,
  [vs('i0', [4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60, 64, 68, 72, 80, 88, 96, 100, 120, 160, 200, 240, 320, 400, 480, 600]), vs('ang', [60]), vs('lam', [400, 450, 500, 550, 600, 650])],
  ['abs(i0)', 'abs(ang)', 'abs(lam)', 'max(0,1-abs(i0-round(i0/4)*4))',
   'abs(i0/4-i0/2)', 'abs(i0/4-i0)', 'abs(i0/4-ang)', 'abs(i0/4-lam)'],
  'i0/4', 'risposta*4-i0',
  'Luce polarizzata di \\({{lam}}\\) nanometri e intensità \\({{i0}}\\) unità incontra un secondo polarizzatore ruotato di \\({{ang}}\\) gradi. Quanta intensità esce?',
  'La legge di Malus dà \\(I_0\\cos^2\\theta\\), e il coseno di sessanta gradi vale un mezzo: \\({{i0}}/4={{risposta}}\\) unità.',
  format='\\({{valore}}\\) unità',
  distractors=[('i0/2', 'Il coseno va elevato al quadrato.'),
               ('i0', 'Il polarizzatore ruotato ferma una parte della luce.'),
               ('i0*3/4', 'Il quadrato del coseno di sessanta gradi vale un quarto.'),
               ('i0*2', 'Un polarizzatore riduce l’intensità.')])

m('pf26-luminosita', 'luminosità delle stelle', [k('luminosità delle stelle'), k('inverso del quadrato')],
  'alta', 140,
  [vs('flusso', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30]), vs('dist', [2, 3, 4, 5, 6, 8, 10])],
  ['abs(flusso)', 'abs(dist)', 'abs(dist-1)', 'abs(flusso*dist*dist-flusso*dist)', 'abs(flusso*dist*dist-flusso)', 'abs(flusso-1)'],
  'flusso*dist*dist', 'risposta-flusso*dist*dist',
  'Da una stella arrivano \\({{flusso}}\\) unità di flusso e la sua distanza vale \\({{dist}}\\) unità. Quanto vale la sua luminosità, nelle stesse unità?',
  'La luminosità vale il flusso per il quadrato della distanza: \\({{flusso}}\\cdot{{dist}}^2={{risposta}}\\), perché la luce si sparge su una sfera.',
  format='\\({{valore}}\\)',
  distractors=[('flusso*dist', 'La distanza entra al quadrato.'),
               ('flusso', 'Quello è il flusso misurato qui.'),
               ('flusso+dist*dist', 'Flusso e quadrato della distanza si moltiplicano.'),
               ('dist*dist', 'Anche il flusso entra nel conto.')])

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('physics-26')
