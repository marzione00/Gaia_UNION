# Banca di physics-11 «Statica ed equilibrio del corpo rigido» (2.2.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('physics-11')
k = lambda *p: cerca(C, *p)

B = Banca('physics-11', 35, 'Fisica', 'base', 'Statica ed equilibrio del corpo rigido · modelli parametrici')
m = B.modello

m(
    'pf11-momento-forza',
    'momento di una forza',
    [k('momento di una forza'), k('braccio')],
    'base',
    70,
    [vs('f', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50]), vs('b', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20])],
    ['abs(f)', 'abs(b)', 'abs(f-b)', 'abs(f*b-f-b)', 'abs(b-2)', 'abs(f*b-2*f)'],
    'f*b',
    'risposta-f*b',
    'Una forza di \\({{f}}\\) newton agisce perpendicolarmente a una chiave con braccio \\({{b}}\\) metri. Quanto vale il momento rispetto al perno?',
    'Il momento vale \\(M=Fb={{f}}\\cdot{{b}}={{risposta}}\\) newton per metro.',
    format='\\({{valore}}\\ \\mathrm{N\\,m}\\)',
    distractors=[
        ('f+b', 'Forza e braccio si moltiplicano, perché il momento misura newton per metro.'),
        ('f', 'Quella è la forza, in newton.'),
        ('b', 'Quello è il braccio, in metri.'),
        ('f*b*2', 'Il momento vale il prodotto, senza fattori.'),
    ],
)

m(
    'pf11-braccio',
    'braccio e retta d’azione',
    [k('braccio'), k('momento di una forza')],
    'media',
    100,
    [
        vs('alt', [3, 4, 6, 8, 5, 12]),
        vs('bas', [3, 4, 6, 8, 5, 12]),
        vs('ipo', [5, 10, 13]),
        vs('dist', [5, 10, 13, 15, 20, 25, 26, 30, 39, 40, 50, 52, 65]),
        vs('f', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]),
    ],
    [
        'abs(f)',
        'abs(dist)',
        'abs(alt-bas)',
        'max(0,1-abs(alt*alt+bas*bas-ipo*ipo))',
        'max(0,1-abs(dist*alt-round(dist*alt/ipo)*ipo))',
        'abs(dist*alt/ipo-dist)',
        'abs(dist*alt/ipo-f)',
        'abs(f*dist*alt/ipo-f*dist)',
    ],
    'f*dist*alt/ipo',
    'risposta*ipo-f*dist*alt',
    'Una forza di \\({{f}}\\) newton agisce su un’asta a \\({{dist}}\\) metri dal perno, inclinata in modo che il rapporto fra il cateto opposto e l’ipotenusa valga \\({{alt}}/{{ipo}}\\). Quanto vale il momento rispetto al perno?',
    'Il braccio è la distanza fra il perno e la retta d’azione, cioè \\({{dist}}\\cdot{{alt}}/{{ipo}}={{dist*alt/ipo}}\\) metri, quindi il momento vale \\({{risposta}}\\) newton per metro.',
    format='\\({{valore}}\\ \\mathrm{N\\,m}\\)',
    distractors=[
        ('f*dist', 'Quel valore varrebbe con la forza perpendicolare all’asta.'),
        ('dist*alt/ipo', 'Quello è il braccio, in metri, ancora da moltiplicare per la forza.'),
        ('f*dist*2*alt/ipo', 'Il braccio entra nel momento una volta sola.'),
        ('f', 'Quella è la forza, in newton.'),
    ],
)

m(
    'pf11-prodotto-vettoriale',
    'momento come prodotto vettoriale',
    [k('prodotto vettoriale')],
    'media',
    100,
    [v('x', -10, 10, 1), v('y', -10, 10, 1), v('fx', -10, 10, 1), v('fy', -10, 10, 1)],
    [
        'abs(x)',
        'abs(y)',
        'abs(fx)',
        'abs(fy)',
        'abs(x*fy-y*fx)',
        'abs(x*fy+y*fx)',
        'abs(x*fy-y*fx-x*fx+y*fy)',
        'abs(x*fy-y*fx-x*fy)',
        'abs(x*fy-y*fx+y*fx)',
    ],
    'x*fy-y*fx',
    'risposta-x*fy+y*fx',
    'Una forza di componenti \\(({{fx}};{{fy}})\\) newton agisce nel punto \\(({{x}};{{y}})\\) metri rispetto al polo. Quanto vale il momento rispetto al polo?',
    'Nel piano il momento ha una sola componente: \\(({{x}})({{fy}})-({{y}})({{fx}})={{risposta}}\\) newton per metro, positiva in verso antiorario.',
    format='\\({{valore}}\\ \\mathrm{N\\,m}\\)',
    distractors=[
        ('x*fy+y*fx', 'I due prodotti si sottraggono, perché il momento nasce da un prodotto vettoriale.'),
        ('x*fx-y*fy', 'Il prodotto vettoriale incrocia le componenti.'),
        ('x*fy', 'Anche la seconda coppia di componenti contribuisce.'),
        ('y*fx', 'Anche la prima coppia di componenti contribuisce.'),
    ],
)

m(
    'pf11-coppia',
    'coppia di forze',
    [k('coppia di forze'), k('scelta del polo')],
    'media',
    90,
    [vs('f', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30]), vs('d', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20])],
    ['abs(f)', 'abs(d)', 'abs(f-d)', 'abs(f*d-f-d)', 'abs(d-2)', 'max(0,1-abs(f*d-round(f*d/2)*2))'],
    'f*d',
    'risposta-f*d',
    'Due forze opposte di \\({{f}}\\) newton agiscono su una barra lungo rette parallele distanti \\({{d}}\\) metri. Quanto vale il momento della coppia?',
    'Il momento della coppia vale \\(Fd={{f}}\\cdot{{d}}={{risposta}}\\) newton per metro, lo stesso rispetto a qualunque polo.',
    format='\\({{valore}}\\ \\mathrm{N\\,m}\\)',
    distractors=[
        ('f*d/2', 'Il momento della coppia usa la distanza intera fra le due rette.'),
        ('f*d*2', 'Le due forze danno insieme il prodotto fra forza e distanza.'),
        ('f', 'Quella è la forza, in newton.'),
        ('d', 'Quella è la distanza, in metri.'),
    ],
)

m(
    'pf11-momento-angolare-punto',
    'momento angolare di un punto',
    [k('momento angolare di un punto')],
    'media',
    100,
    [
        vs('mas', [2, 3, 4, 5, 6, 8, 10, 12]),
        vs('vel', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]),
        vs('b', [2, 3, 4, 5, 6, 8, 10]),
    ],
    ['abs(mas)', 'abs(vel)', 'abs(b)', 'abs(mas*vel*b-mas*vel)', 'abs(mas*vel*b-vel*b)', 'abs(b-1)', 'abs(vel-1)'],
    'mas*vel*b',
    'risposta-mas*vel*b',
    'Un corpo di \\({{mas}}\\) chilogrammi passa a \\({{vel}}\\) metri al secondo lungo una retta che dista \\({{b}}\\) metri dal polo. Quanto vale il suo momento angolare rispetto al polo?',
    'Il momento angolare vale \\(L=mvb={{mas}}\\cdot{{vel}}\\cdot{{b}}={{risposta}}\\) chilogrammi per metro quadrato al secondo.',
    format='\\({{valore}}\\ \\mathrm{kg\\,m^2/s}\\)',
    distractors=[
        ('mas*vel', 'Quella è la quantità di moto, ancora da moltiplicare per il braccio.'),
        ('vel*b', 'Anche la massa entra nel conto.'),
        ('mas*b', 'Anche la velocità entra nel conto.'),
        ('mas*vel*b*2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf11-equilibrio-corpo-rigido',
    'condizioni di equilibrio',
    [k('condizioni di equilibrio'), k('reazioni vincolari')],
    'alta',
    120,
    [
        vs('peso', [20, 24, 30, 36, 40, 48, 60, 72, 80, 90, 100, 120, 150, 180, 200]),
        vs('lung', [2, 3, 4, 5, 6, 8, 10, 12]),
        vs('dist', [1, 2, 3, 4, 5, 6, 8, 10]),
    ],
    [
        'abs(peso)',
        'abs(lung)',
        'abs(dist)',
        'max(0,lung-dist)',
        'max(0,1-abs(peso*(lung-dist)-round(peso*(lung-dist)/lung)*lung))',
        'max(0,1-abs(peso*dist-round(peso*dist/lung)*lung))',
        'abs(peso*(lung-dist)/lung-peso*dist/lung)',
        'abs(peso*(lung-dist)/lung-peso)',
        'abs(peso*(lung-dist)/lung-peso/2)',
    ],
    'peso*(lung-dist)/lung',
    'risposta*lung-peso*(lung-dist)',
    'Una trave appoggiata a due sostegni lunga \\({{lung}}\\) metri porta un carico di \\({{peso}}\\) newton a \\({{dist}}\\) metri dal sostegno di sinistra. Quanto vale la reazione del sostegno di sinistra?',
    'Prendendo come polo il sostegno di destra, l’equilibrio dei momenti dà \\(R_s={{peso}}({{lung}}-{{dist}})/{{lung}}={{risposta}}\\) newton.',
    format='\\({{valore}}\\ \\mathrm{N}\\)',
    distractors=[
        (
            'peso*dist/lung',
            'Quella è la reazione del sostegno di destra, più vicino al carico quando la distanza cresce.',
        ),
        ('peso/2', 'Le due reazioni si dividono il carico a metà soltanto se sta nel mezzo.'),
        ('peso', 'Il carico si ripartisce fra i due sostegni.'),
        ('peso*lung/dist', 'La reazione resta minore del carico.'),
    ],
)

m(
    'pf11-scelta-polo',
    'scelta del polo',
    [k('scelta del polo'), k('condizioni di equilibrio')],
    'media',
    110,
    [
        vs('f1', [10, 12, 15, 20, 24, 30, 36, 40, 50, 60]),
        vs('d1', [2, 3, 4, 5, 6, 8, 10]),
        vs('d2', [2, 3, 4, 5, 6, 8, 10, 12, 15]),
    ],
    [
        'abs(f1)',
        'abs(d1)',
        'abs(d2)',
        'abs(d1-d2)',
        'max(0,1-abs(f1*d1-round(f1*d1/d2)*d2))',
        'abs(f1*d1/d2-f1)',
        'abs(f1*d1/d2-d1)',
        'abs(f1*d1/d2-f1*d1)',
        'abs(f1*d1/d2-f1*d2/d1)',
    ],
    'f1*d1/d2',
    'risposta*d2-f1*d1',
    'Un’asta imperniata resta ferma con una forza di \\({{f1}}\\) newton applicata a \\({{d1}}\\) metri dal perno da una parte. Quanto vale la forza applicata a \\({{d2}}\\) metri dall’altra parte?',
    'Prendendo il perno come polo i momenti si bilanciano: \\({{f1}}\\cdot{{d1}}=F\\cdot{{d2}}\\), quindi \\(F={{risposta}}\\) newton, e qualunque altro polo darebbe lo stesso risultato.',
    format='\\({{valore}}\\ \\mathrm{N}\\)',
    distractors=[
        ('f1*d2/d1', 'I bracci vanno scambiati, perché il braccio maggiore chiede meno forza.'),
        ('f1', 'Le due forze stanno a bracci diversi.'),
        ('f1*d1', 'Quello è il momento, in newton per metro.'),
        ('f1*d1*d2', 'Il secondo braccio sta al denominatore.'),
    ],
)

m(
    'pf11-mensola',
    'travi e mensole',
    [k('travi e mensole'), k('momento di una forza')],
    'media',
    100,
    [
        vs('peso', [100, 120, 150, 200, 240, 250, 300, 400, 500, 600, 750, 800, 1000]),
        vs('lung', [2, 3, 4, 5, 6, 8, 10]),
    ],
    [
        'abs(peso)',
        'abs(lung)',
        'abs(peso-lung)',
        'max(0,1-abs(peso*lung-round(peso*lung/2)*2))',
        'abs(peso*lung-peso*lung/2)',
        'abs(peso*lung-peso)',
        'abs(peso*lung-lung)',
        'abs(peso*lung-peso*lung*2)',
    ],
    'peso*lung',
    'risposta-peso*lung',
    'Una mensola orizzontale incastrata nel muro è lunga \\({{lung}}\\) metri e porta un carico di \\({{peso}}\\) newton all’estremità libera. Quanto vale il momento che il muro deve sostenere?',
    'Il momento all’incastro vale \\({{peso}}\\cdot{{lung}}={{risposta}}\\) newton per metro: cresce con la lunghezza della mensola.',
    format='\\({{valore}}\\ \\mathrm{N\\,m}\\)',
    distractors=[
        ('peso*lung/2', 'Il carico sta all’estremità, quindi il braccio è la lunghezza intera.'),
        ('peso', 'Quello è il carico, in newton.'),
        ('lung', 'Quella è la lunghezza, in metri.'),
        ('peso*lung*2', 'Il momento vale il prodotto, senza fattori.'),
    ],
)

m(
    'pf11-leva-vantaggio',
    'leve e vantaggio meccanico',
    [k('vantaggio meccanico')],
    'media',
    90,
    [vs('bp', [20, 24, 30, 36, 40, 48, 60, 72, 80, 90, 100, 120]), vs('br', [2, 3, 4, 5, 6, 8, 10, 12])],
    [
        'abs(bp)',
        'abs(br)',
        'max(0,bp-br)',
        'max(0,1-abs(bp-round(bp/br)*br))',
        'abs(bp/br-bp)',
        'abs(bp/br-br)',
        'abs(bp/br-bp*br)',
        'abs(bp/br-1)',
    ],
    'bp/br',
    'risposta*br-bp',
    'Una leva ha braccio della potenza \\({{bp}}\\) centimetri e braccio della resistenza \\({{br}}\\) centimetri. Quanto vale il vantaggio meccanico?',
    'Il vantaggio meccanico è il rapporto fra i bracci: \\({{bp}}/{{br}}={{risposta}}\\), cioè la resistenza vinta per ogni newton di potenza.',
    format='\\({{valore}}\\)',
    distractors=[
        ('bp+br', 'Il vantaggio nasce dal rapporto fra i bracci.'),
        ('bp-br', 'Il vantaggio nasce dal rapporto fra i bracci; la differenza dipende dalle unità scelte.'),
        ('bp', 'Quello è il braccio della potenza, in centimetri.'),
        ('bp*br', 'Il braccio della resistenza sta al denominatore.'),
    ],
)

m(
    'pf11-generi-leva',
    'generi di leva',
    [k('generi di leva'), k('vantaggio meccanico')],
    'media',
    100,
    [
        vs('res', [20, 24, 30, 36, 40, 48, 60, 72, 80, 90, 100, 120, 150, 180, 200]),
        vs('br', [2, 3, 4, 5, 6, 8, 10]),
        vs('bp', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]),
    ],
    [
        'abs(res)',
        'abs(br)',
        'abs(bp)',
        'abs(bp-br)',
        'max(0,1-abs(res*br-round(res*br/bp)*bp))',
        'abs(res*br/bp-res)',
        'abs(res*br/bp-br)',
        'abs(res*br/bp-bp)',
        'abs(res*br/bp-res*bp/br)',
    ],
    'res*br/bp',
    'risposta*bp-res*br',
    'Una carriola, leva di secondo genere, porta una resistenza di \\({{res}}\\) newton a \\({{br}}\\) decimetri dalla ruota, mentre le mani stanno a \\({{bp}}\\) decimetri. Quale potenza serve per tenerla in equilibrio?',
    'L’equilibrio dei momenti rispetto alla ruota dà \\(P={{res}}\\cdot{{br}}/{{bp}}={{risposta}}\\) newton: il braccio più lungo della potenza rende la leva vantaggiosa.',
    format='\\({{valore}}\\ \\mathrm{N}\\)',
    distractors=[
        ('res*bp/br', 'I bracci vanno scambiati, perché la potenza agisce sul braccio più lungo.'),
        ('res', 'La leva di secondo genere riduce la forza da applicare.'),
        ('res*br', 'Quello è il momento della resistenza, in newton per decimetro.'),
        ('res/2', 'La ripartizione dipende dai due bracci.'),
    ],
)

m(
    'pf11-baricentro',
    'baricentro',
    [k('baricentro')],
    'media',
    110,
    [
        vs('p1', [1, 2, 3, 4, 5, 6, 8, 10]),
        vs('p2', [1, 2, 3, 4, 5, 6, 8, 10]),
        vs('d', [6, 8, 10, 12, 15, 18, 20, 24, 30, 36, 40, 60]),
    ],
    [
        'abs(p1)',
        'abs(p2)',
        'abs(d)',
        'abs(p1-p2)',
        'max(0,1-abs(p2*d-round(p2*d/(p1+p2))*(p1+p2)))',
        'abs(p2*d/(p1+p2)-d)',
        'abs(p2*d/(p1+p2)-d/2)',
        'abs(p2*d/(p1+p2)-p1)',
        'abs(p2*d/(p1+p2)-p2)',
    ],
    'p2*d/(p1+p2)',
    'risposta*(p1+p2)-p2*d',
    'Un’asta leggera lunga \\({{d}}\\) metri porta due pesi di \\({{p1}}\\) e \\({{p2}}\\) newton alle estremità. A quale distanza dal primo peso cade il baricentro?',
    'Il baricentro divide l’asta in parti inverse ai pesi: \\({{p2}}\\cdot{{d}}/({{p1}}+{{p2}})={{risposta}}\\) metri dal primo.',
    format='\\({{valore}}\\ \\mathrm{m}\\)',
    distractors=[
        ('p1*d/(p1+p2)', 'Il baricentro sta più vicino al peso maggiore.'),
        ('d/2', 'Il punto di mezzo vale per pesi uguali.'),
        ('d', 'Quella è la lunghezza dell’asta.'),
        ('p2*d/p1', 'Al denominatore sta la somma dei due pesi.'),
    ],
)

m(
    'pf11-ribaltamento',
    'stabilità e ribaltamento',
    [k('ribaltamento'), k('baricentro')],
    'alta',
    120,
    [
        vs('peso', [100, 120, 150, 200, 240, 300, 400, 500, 600, 800, 1000]),
        vs('base', [2, 3, 4, 5, 6, 8, 10]),
        vs('alt', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]),
    ],
    [
        'abs(peso)',
        'abs(base)',
        'abs(alt)',
        'max(0,alt-base)',
        'max(0,1-abs(peso*base-round(peso*base/(2*alt))*2*alt))',
        'abs(peso*base/(2*alt)-peso)',
        'abs(peso*base/(2*alt)-peso*base/alt)',
        'abs(peso*base/(2*alt)-base)',
        'abs(peso*base/(2*alt)-peso*alt/(2*base))',
    ],
    'peso*base/(2*alt)',
    'risposta*2*alt-peso*base',
    'Un armadio di \\({{peso}}\\) newton è largo \\({{base}}\\) metri e alto \\({{alt}}\\) metri, con il baricentro al centro. Quale forza orizzontale applicata in cima lo porta sul punto di ribaltare?',
    'Il ribaltamento comincia quando il momento della spinta eguaglia quello del peso rispetto allo spigolo: \\(F\\cdot{{alt}}={{peso}}\\cdot{{base}}/2\\), quindi \\(F={{risposta}}\\) newton.',
    format='\\({{valore}}\\ \\mathrm{N}\\)',
    distractors=[
        ('peso*base/alt', 'Il peso agisce al centro, quindi il suo braccio vale metà della base.'),
        ('peso', 'La spinta necessaria dipende dal rapporto fra base e altezza.'),
        ('peso*alt/(2*base)', 'Base e altezza vanno scambiate nel rapporto.'),
        ('peso*base', 'Quello è il momento, ancora da dividere per l’altezza.'),
    ],
)

m(
    'pf11-equilibrio-stabile',
    'equilibrio stabile, instabile e indifferente',
    [k('stabile, instabile')],
    'media',
    110,
    [
        vs('peso', [20, 30, 40, 50, 60, 80, 100, 120, 150, 200]),
        vs('salita', [1, 2, 3, 4, 5, 6, 8, 10]),
        vs('giro', [2, 3, 4, 5, 6, 8, 10]),
    ],
    [
        'abs(peso)',
        'abs(salita)',
        'abs(giro)',
        'abs(salita-giro)',
        'abs(peso*salita-peso*giro)',
        'abs(peso*salita-peso-salita)',
        'abs(salita-1)',
    ],
    'peso*salita',
    'risposta-peso*salita',
    'Un corpo di \\({{peso}}\\) newton in equilibrio stabile alza il proprio baricentro di \\({{salita}}\\) centimetri quando lo si inclina. Quanto lavoro serve per portarlo in quella posizione, in newton per centimetro?',
    'Il lavoro vale \\({{peso}}\\cdot{{salita}}={{risposta}}\\): un equilibrio stabile chiede lavoro per allontanarsene, e il corpo vi ritorna da sé.',
    format='\\({{valore}}\\ \\mathrm{N\\,cm}\\)',
    distractors=[
        ('peso*giro', 'Conta la salita del baricentro, che misura la stabilità.'),
        ('peso', 'Quello è il peso, in newton.'),
        ('salita', 'Quella è la salita del baricentro, in centimetri.'),
        ('peso*salita*2', 'Il lavoro vale il prodotto, senza fattori.'),
    ],
)

m(
    'pf11-attrito-equilibrio',
    'attrito nell’equilibrio',
    [k('attrito nell')],
    'media',
    110,
    [
        vs('peso', [20, 25, 40, 50, 80, 100, 120, 150, 200, 250]),
        vs('ms100', [20, 25, 40, 50, 60, 75, 80]),
        vs('spinta', [5, 10, 15, 20, 25, 30, 40, 50]),
    ],
    [
        'abs(peso)',
        'abs(ms100)',
        'abs(spinta)',
        'abs(ms100-100)',
        'max(0,1-abs(peso*ms100-round(peso*ms100/100)*100))',
        'max(0,peso*ms100/100-spinta)',
        'abs(peso*ms100/100-spinta-peso)',
        'abs(peso*ms100/100-spinta-spinta)',
        'abs(peso*ms100/100-spinta-peso*ms100/100)',
    ],
    'peso*ms100/100-spinta',
    'risposta-peso*ms100/100+spinta',
    'Una cassa che pesa \\({{peso}}\\) newton sta ferma su un piano con coefficiente di attrito statico \\({{ms100/100|2}}\\), spinta in orizzontale con \\({{spinta}}\\) newton. Quanta forza manca ancora per farla scorrere?',
    'La soglia vale \\({{ms100/100|2}}\\cdot{{peso}}={{peso*ms100/100}}\\) newton, quindi mancano \\({{peso*ms100/100}}-{{spinta}}={{risposta}}\\) newton.',
    format='\\({{valore}}\\ \\mathrm{N}\\)',
    distractors=[
        ('peso*ms100/100', 'Quella è la soglia intera, mentre una parte è già applicata.'),
        ('peso*ms100/100+spinta', 'La spinta già applicata va sottratta alla soglia.'),
        ('spinta', 'Quella è la spinta già applicata.'),
        ('peso-spinta', 'Il peso entra nel conto attraverso il coefficiente di attrito.'),
    ],
)

m(
    'pf11-muscoli',
    'muscoli e articolazioni',
    [k('muscoli'), k('generi di leva')],
    'alta',
    120,
    [
        vs('carico', [10, 12, 15, 20, 24, 30, 40, 50, 60, 80, 100]),
        vs('dc', [20, 24, 25, 30, 32, 35, 36, 40]),
        vs('dm', [2, 3, 4, 5, 6, 8, 10]),
    ],
    [
        'abs(carico)',
        'abs(dc)',
        'abs(dm)',
        'max(0,dc-dm)',
        'max(0,1-abs(carico*dc-round(carico*dc/dm)*dm))',
        'abs(carico*dc/dm-carico)',
        'abs(carico*dc/dm-dc)',
        'abs(carico*dc/dm-carico*dm/dc)',
        'abs(carico*dc/dm-carico*dc)',
    ],
    'carico*dc/dm',
    'risposta*dm-carico*dc',
    'Una mano regge un carico di \\({{carico}}\\) newton a \\({{dc}}\\) centimetri dal gomito, mentre il bicipite si attacca a \\({{dm}}\\) centimetri dallo stesso gomito. Quale forza esercita il muscolo?',
    'L’equilibrio dei momenti rispetto al gomito dà \\(F={{carico}}\\cdot{{dc}}/{{dm}}={{risposta}}\\) newton: il braccio corto del muscolo costa forza e guadagna velocità.',
    format='\\({{valore}}\\ \\mathrm{N}\\)',
    distractors=[
        ('carico', 'Il braccio del muscolo è assai più corto di quello del carico.'),
        ('carico*dm/dc', 'I bracci vanno scambiati, perché il muscolo lavora sul braccio corto.'),
        ('carico*dc', 'Quello è il momento del carico, in newton per centimetro.'),
        ('carico*dc*dm', 'Il braccio del muscolo sta al denominatore.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('physics-11')
