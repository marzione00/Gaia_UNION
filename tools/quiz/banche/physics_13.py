# Banca di physics-13 «Orbite e meccanica celeste» (2.2.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, vs

C = carta('physics-13')
k = lambda *p: cerca(C, *p)

B = Banca('physics-13', 37, 'Fisica', 'base', 'Orbite e meccanica celeste · modelli parametrici')
m = B.modello

QUAD = [
    1,
    2,
    4,
    5,
    8,
    9,
    10,
    16,
    18,
    20,
    25,
    32,
    36,
    40,
    45,
    49,
    50,
    64,
    72,
    80,
    98,
    100,
    121,
    125,
    128,
    144,
    160,
    180,
    200,
]

m(
    'pf13-caduta-continua',
    'orbita come caduta continua',
    [k('caduta continua'), k('velocità orbitale')],
    'alta',
    120,
    [vs('g', [2, 4, 5, 8, 9, 10, 16, 18, 20, 25, 32, 40, 45, 50]), vs('rag', QUAD)],
    [
        'abs(g)',
        'abs(rag)',
        'max(0,1-abs(g*rag-round(sqrt(g*rag))*round(sqrt(g*rag))))',
        'abs(sqrt(g*rag)-1)',
        'abs(sqrt(g*rag)-g)',
        'abs(sqrt(g*rag)-rag)',
        'abs(sqrt(g*rag)-g*rag)',
    ],
    'sqrt(g*rag)',
    'risposta*risposta-g*rag',
    'Una sonda gira in cerchio attorno a un corpo celeste a \\({{rag}}\\) metri dal centro, dove il campo gravitazionale vale \\({{g}}\\) newton al chilogrammo. A quale velocità la caduta verso il centro si trasforma in orbita?',
    'La gravità fa da forza centripeta: \\(v^2/r=g\\), quindi \\(v=\\sqrt{{{g}}\\cdot{{rag}}}={{risposta}}\\) metri al secondo: la sonda cade senza avvicinarsi.',
    format='\\({{valore}}\\ \\mathrm{m/s}\\)',
    distractors=[
        ('g*rag', 'Il prodotto va estratto sotto radice.'),
        ('g', 'Quello è il campo, in newton al chilogrammo.'),
        ('rag', 'Quello è il raggio dell’orbita, in metri.'),
        ('sqrt(g*rag)*2', 'La condizione di orbita circolare si legge direttamente dalla radice.'),
    ],
)

m(
    'pf13-velocita-orbitale',
    'velocità orbitale circolare',
    [k('velocità orbitale')],
    'media',
    100,
    [
        vs('lung', [120, 180, 240, 300, 360, 480, 600, 720, 900, 1200, 1800, 2400, 3600]),
        vs('t', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 30]),
    ],
    [
        'abs(lung)',
        'abs(t)',
        'abs(lung-t)',
        'max(0,1-abs(lung-round(lung/t)*t))',
        'abs(lung/t-lung)',
        'abs(lung/t-t)',
        'abs(lung/t-lung*t)',
        'abs(lung/t-1)',
    ],
    'lung/t',
    'risposta*t-lung',
    'Un’orbita circolare lunga \\({{lung}}\\) chilometri viene percorsa in \\({{t}}\\) minuti. Quanto vale la velocità orbitale, in chilometri al minuto?',
    'La velocità vale il percorso diviso il tempo: \\({{lung}}/{{t}}={{risposta}}\\) chilometri al minuto.',
    format='\\({{valore}}\\ \\mathrm{km/min}\\)',
    distractors=[
        ('lung*t', 'Percorso e tempo si dividono.'),
        ('lung', 'Quella è la lunghezza dell’orbita, in chilometri.'),
        ('t', 'Quello è il periodo, in minuti.'),
        ('lung/t*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf13-periodo',
    'periodo orbitale',
    [k('periodo orbitale'), k('velocità orbitale')],
    'media',
    100,
    [
        vs('lung', [120, 180, 240, 300, 360, 480, 600, 720, 900, 1200, 1800, 2400, 3600]),
        vs('vel', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 30]),
    ],
    [
        'abs(lung)',
        'abs(vel)',
        'abs(lung-vel)',
        'max(0,1-abs(lung-round(lung/vel)*vel))',
        'abs(lung/vel-lung)',
        'abs(lung/vel-vel)',
        'abs(lung/vel-lung*vel)',
        'abs(lung/vel-1)',
    ],
    'lung/vel',
    'risposta*vel-lung',
    'Una sonda percorre a \\({{vel}}\\) chilometri al minuto un’orbita lunga \\({{lung}}\\) chilometri. Quanto dura un giro?',
    'Il periodo vale il percorso diviso la velocità: \\({{lung}}/{{vel}}={{risposta}}\\) minuti.',
    format='\\({{valore}}\\ \\mathrm{min}\\)',
    distractors=[
        ('lung*vel', 'Percorso e velocità si dividono per ottenere un tempo.'),
        ('lung', 'Quella è la lunghezza dell’orbita, in chilometri.'),
        ('vel', 'Quella è la velocità, in chilometri al minuto.'),
        ('lung/vel*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf13-seconda-keplero',
    'leggi di Keplero',
    [k('leggi di Keplero')],
    'alta',
    120,
    [
        vs('r1', [1, 2, 3, 4, 5, 6, 8, 10]),
        vs('r2', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]),
        vs('v1', [12, 18, 24, 30, 36, 48, 60, 72, 90, 120, 180, 240]),
    ],
    [
        'abs(r1)',
        'abs(r2)',
        'abs(v1)',
        'abs(r1-r2)',
        'max(0,1-abs(v1*r1-round(v1*r1/r2)*r2))',
        'abs(v1*r1/r2-v1)',
        'abs(v1*r1/r2-v1*r2/r1)',
        'abs(v1*r1/r2-v1*r1)',
        'abs(v1*r1/r2-r2)',
    ],
    'v1*r1/r2',
    'risposta*r2-v1*r1',
    'Una cometa passa al perielio a \\({{r1}}\\) unità dal Sole con velocità \\({{v1}}\\) chilometri al secondo. Quanto vale la sua velocità all’afelio, a \\({{r2}}\\) unità?',
    'La seconda legge di Keplero conserva \\(rv\\) agli apsidi: \\({{v1}}\\cdot{{r1}}/{{r2}}={{risposta}}\\) chilometri al secondo.',
    format='\\({{valore}}\\ \\mathrm{km/s}\\)',
    distractors=[
        ('v1*r2/r1', 'Lontano dal Sole la cometa rallenta.'),
        ('v1', 'La velocità cambia lungo un’orbita ellittica.'),
        ('v1*r1', 'Quello è il prodotto conservato, ancora da dividere per la nuova distanza.'),
        ('v1*r1*r2', 'La nuova distanza sta al denominatore.'),
    ],
)

m(
    'pf13-terza-keplero',
    'terza legge di Keplero',
    [k('terza legge')],
    'alta',
    130,
    [vs('t0', [1, 2, 3, 4, 5, 6, 8, 10, 12, 20]), vs('fat', [2, 3, 4, 5])],
    ['abs(t0)', 'abs(fat)', 'abs(fat-1)', 'abs(t0*fat*fat*fat-t0*fat*fat)', 'abs(t0*fat*fat*fat-t0*fat)', 'abs(t0-1)'],
    't0*fat*fat*fat',
    'risposta-t0*fat*fat*fat',
    'Il quadrato del periodo di un pianeta vale \\({{t0}}\\) in unità scelte. Quanto vale per un pianeta della stessa stella con semiasse maggiore \\({{fat}}\\) volte più grande?',
    'La terza legge di Keplero lega \\(T^2\\) ad \\(a^3\\): il semiasse \\({{fat}}\\) volte maggiore porta il quadrato del periodo a \\({{t0}}\\cdot{{fat}}^3={{risposta}}\\) nelle stesse unità.',
    format='\\({{valore}}\\)',
    distractors=[
        ('t0*fat*fat', 'Il quadrato del periodo segue il cubo del semiasse.'),
        ('t0*fat', 'Il legame fra periodo e semiasse non è lineare.'),
        ('t0', 'Un’orbita più larga chiede un periodo più lungo.'),
        ('t0*fat*fat*fat*fat', 'Il cubo del semiasse basta.'),
    ],
)

m(
    'pf13-energia-orbita',
    'energia di un’orbita circolare',
    [k('energia di un'), k('energia di legame')],
    'alta',
    120,
    [vs('pot', [4, 8, 12, 16, 20, 24, 32, 40, 48, 60, 80, 100, 120, 160, 200]), vs('mas', [1, 2, 4, 5, 10])],
    [
        'abs(pot)',
        'abs(mas)',
        'max(0,1-abs(pot-round(pot/2)*2))',
        'abs(pot/2-pot)',
        'abs(pot/2-mas)',
        'abs(pot/2-pot*2)',
        'abs(pot-mas)',
    ],
    '0-pot/2',
    'risposta+pot/2',
    'Una sonda di \\({{mas}}\\) tonnellate percorre un’orbita circolare dove la sua energia potenziale gravitazionale vale \\(-{{pot}}\\) gigajoule. Quanto vale la sua energia meccanica totale?',
    'In un’orbita circolare la cinetica vale metà del modulo della potenziale, quindi il totale vale \\(-{{pot}}/2={{risposta}}\\) gigajoule: l’orbita resta legata.',
    format='\\({{valore}}\\ \\mathrm{GJ}\\)',
    distractors=[
        ('0-pot', 'L’energia cinetica rende il totale meno negativo.'),
        ('pot/2', 'L’energia totale di un’orbita legata resta negativa.'),
        ('0-pot*2', 'L’energia totale vale metà della potenziale.'),
        ('pot', 'L’energia totale di un’orbita legata resta negativa.'),
    ],
)

m(
    'pf13-energia-legame',
    'energia di legame',
    [k('energia di legame')],
    'media',
    110,
    [vs('tot', [2, 4, 5, 8, 10, 12, 16, 20, 24, 30, 40, 50, 60, 80, 100]), vs('mas', [1, 2, 4, 5, 10, 20])],
    ['abs(tot)', 'abs(mas)', 'abs(tot-mas)', 'abs(tot*mas-tot-mas)', 'abs(mas-1)', 'abs(tot-1)'],
    'tot*mas',
    'risposta-tot*mas',
    'Per ogni tonnellata in orbita servono \\({{tot}}\\) gigajoule per sciogliere il legame gravitazionale. Quanta energia serve per liberare una sonda di \\({{mas}}\\) tonnellate?',
    'L’energia di legame cresce con la massa: \\({{tot}}\\cdot{{mas}}={{risposta}}\\) gigajoule.',
    format='\\({{valore}}\\ \\mathrm{GJ}\\)',
    distractors=[
        ('tot+mas', 'L’energia per tonnellata va moltiplicata per le tonnellate.'),
        ('tot', 'Quella è l’energia di una sola tonnellata.'),
        ('mas', 'Quella è la massa, in tonnellate.'),
        ('tot*mas*2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf13-velocita-fuga-orbita',
    'velocità di fuga',
    [k('velocità di fuga'), k('velocità orbitale')],
    'alta',
    130,
    [vs('vorb', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50]), vs('mas', [1, 2, 3, 4, 5, 8, 10, 20])],
    ['abs(vorb)', 'abs(mas)', 'abs(vorb-1)', 'abs(vorb*vorb*2-vorb*vorb)', 'abs(vorb*vorb*2-2*vorb)', 'abs(vorb-2)'],
    'vorb*vorb*2',
    'risposta-2*vorb*vorb',
    'Una sonda di \\({{mas}}\\) tonnellate in orbita circolare viaggia a \\({{vorb}}\\) chilometri al secondo. Quanto vale il quadrato della velocità di fuga da quella quota?',
    'La velocità di fuga ha quadrato doppio di quella orbitale: \\(2\\cdot{{vorb}}^2={{risposta}}\\) chilometri quadrati al secondo quadrato, qualunque sia la massa della sonda.',
    format='\\({{valore}}\\ \\mathrm{km^2/s^2}\\)',
    distractors=[
        ('vorb*vorb', 'Quello è il quadrato della velocità orbitale.'),
        ('vorb*2', 'La velocità di fuga supera quella orbitale di un fattore radice di due.'),
        ('vorb*vorb*4', 'Il rapporto fra i quadrati vale due.'),
        ('vorb', 'Quella è la velocità orbitale, in chilometri al secondo.'),
    ],
)

m(
    'pf13-tipo-orbita',
    'orbite ellittiche, paraboliche e iperboliche',
    [k('ellittiche'), k('energia di legame')],
    'alta',
    130,
    [
        vs('cin', [2, 4, 5, 8, 10, 12, 15, 16, 20, 24, 25, 30, 40, 50]),
        vs('pot', [2, 4, 5, 8, 10, 12, 15, 16, 20, 24, 25, 30, 40, 50]),
    ],
    ['abs(cin)', 'abs(pot)', 'abs(cin-pot)', 'abs(cin+pot-cin)', 'abs(cin-pot-cin)'],
    'cin-pot',
    'risposta-cin+pot',
    'Una sonda ha energia cinetica \\({{cin}}\\) gigajoule e energia potenziale gravitazionale \\(-{{pot}}\\) gigajoule. Quanto vale la sua energia meccanica totale, che decide la forma dell’orbita?',
    'Il totale vale \\({{cin}}-{{pot}}={{risposta}}\\) gigajoule: negativo dà un’ellisse, nullo una parabola, positivo un’iperbole.',
    format='\\({{valore}}\\ \\mathrm{GJ}\\)',
    distractors=[
        ('cin+pot', 'L’energia potenziale gravitazionale entra con il segno meno.'),
        ('pot-cin', 'Il totale si ottiene sommando la cinetica alla potenziale, che è negativa.'),
        ('cin', 'Anche l’energia potenziale entra nel bilancio.'),
        ('pot', 'Anche l’energia cinetica entra nel bilancio.'),
    ],
)

m(
    'pf13-potenziale-efficace',
    'potenziale efficace',
    [k('potenziale efficace')],
    'alta',
    140,
    [
        vs('centr', [2, 4, 5, 8, 10, 12, 16, 20, 24, 30, 40, 50]),
        vs('grav', [2, 4, 5, 8, 10, 12, 16, 20, 24, 30, 40, 50, 60, 80]),
    ],
    ['abs(centr)', 'abs(grav)', 'abs(centr-grav)', 'abs(centr-grav-centr)', 'abs(centr+grav-centr)'],
    'centr-grav',
    'risposta-centr+grav',
    'A una certa distanza il termine centrifugo del potenziale efficace vale \\({{centr}}\\) megajoule al chilogrammo e quello gravitazionale \\(-{{grav}}\\). Quanto vale il potenziale efficace?',
    'I due termini si sommano: \\({{centr}}-{{grav}}={{risposta}}\\) megajoule al chilogrammo; la barriera centrifuga domina da vicino e la gravità da lontano.',
    format='\\({{valore}}\\ \\mathrm{MJ/kg}\\)',
    distractors=[
        ('centr+grav', 'Il termine gravitazionale entra con il segno meno.'),
        ('grav-centr', 'La somma parte dal termine centrifugo, che è positivo.'),
        ('centr', 'Anche la gravità entra nel potenziale efficace.'),
        ('grav', 'Anche il termine centrifugo entra nel potenziale efficace.'),
    ],
)

m(
    'pf13-orbite-basse',
    'orbite basse',
    [k('orbite basse'), k('periodo orbitale')],
    'media',
    110,
    [
        vs('tmin', [60, 72, 80, 90, 96, 100, 120, 144, 150, 180, 200, 240]),
        vs('ore', [2, 3, 4, 5, 6, 8, 10, 12, 20, 24]),
    ],
    [
        'abs(tmin)',
        'abs(ore)',
        'max(0,1-abs(ore*60-round(ore*60/tmin)*tmin))',
        'abs(ore*60/tmin-ore)',
        'abs(ore*60/tmin-tmin)',
        'abs(ore*60/tmin-60/tmin)',
        'abs(ore*60/tmin-ore*tmin)',
    ],
    'ore*60/tmin',
    'risposta*tmin-ore*60',
    'Una sonda in orbita bassa compie un giro in \\({{tmin}}\\) minuti. Quanti giri completa in \\({{ore}}\\) ore?',
    'In \\({{ore}}\\) ore stanno \\({{ore*60}}\\) minuti, quindi la sonda compie \\({{ore*60}}/{{tmin}}={{risposta}}\\) giri.',
    format='\\({{valore}}\\) giri',
    distractors=[
        ('ore*tmin', 'Il tempo disponibile va diviso per la durata di un giro.'),
        ('ore', 'Quelle sono le ore a disposizione.'),
        ('tmin', 'Quella è la durata di un giro, in minuti.'),
        ('ore*60', 'Quelli sono i minuti a disposizione.'),
    ],
)

m(
    'pf13-orbita-sincrona',
    'orbita sincrona',
    [k('sincrona'), k('terza legge')],
    'alta',
    140,
    [vs('r0', [1, 2, 3, 4, 5, 6, 8, 10]), vs('fat', [2, 3, 4, 5])],
    ['abs(r0)', 'abs(fat)', 'abs(fat-1)', 'abs(r0*fat*fat-r0*fat)', 'abs(r0*fat*fat-r0)', 'abs(r0-1)'],
    'r0*fat*fat',
    'risposta-r0*fat*fat',
    'Un satellite su orbita di raggio \\({{r0}}\\) unità ha un certo periodo. Per avere un periodo \\({{fat}}^3\\) volte maggiore, a quale raggio deve stare, dato che il cubo del raggio va come il quadrato del periodo?',
    'Dalla terza legge il raggio cresce come il periodo elevato a due terzi: un periodo \\({{fat}}^3\\) volte maggiore chiede un raggio \\({{fat}}^2\\) volte maggiore, cioè \\({{risposta}}\\) unità.',
    format='\\({{valore}}\\) unità',
    distractors=[
        ('r0*fat', 'Il raggio cresce come il periodo elevato a due terzi.'),
        ('r0*fat*fat*fat', 'Il raggio cresce come il periodo elevato a due terzi.'),
        ('r0', 'Un periodo più lungo chiede un’orbita più larga.'),
        ('r0*fat*fat*fat*fat', 'Il raggio cresce come il periodo elevato a due terzi.'),
    ],
)

m(
    'pf13-hohmann',
    'trasferimento di Hohmann',
    [k('Hohmann')],
    'alta',
    130,
    [
        vs('r1', [2, 4, 6, 8, 10, 12, 16, 20, 24, 30, 40, 50]),
        vs('r2', [2, 4, 6, 8, 10, 12, 16, 20, 24, 30, 40, 50, 60, 80, 100]),
    ],
    [
        'abs(r1)',
        'abs(r2)',
        'max(0,r2-r1)',
        'max(0,1-abs(r1+r2-round((r1+r2)/2)*2))',
        'abs((r1+r2)/2-r1)',
        'abs((r1+r2)/2-r2)',
        'abs((r1+r2)/2-r1-r2)',
        'abs((r1+r2)/2-r2-r1)',
    ],
    '(r1+r2)/2',
    'risposta*2-r1-r2',
    'Un trasferimento di Hohmann porta una sonda da un’orbita di raggio \\({{r1}}\\) unità a una di raggio \\({{r2}}\\) unità. Quanto vale il semiasse maggiore dell’ellisse di trasferimento?',
    'L’ellisse tocca le due orbite agli apsidi, quindi il suo semiasse vale la media: \\(({{r1}}+{{r2}})/2={{risposta}}\\) unità.',
    format='\\({{valore}}\\) unità',
    distractors=[
        ('r1+r2', 'La somma dà l’asse intero, mentre il semiasse ne è la metà.'),
        ('r2-r1', 'Il semiasse nasce dalla media dei due raggi.'),
        ('r1', 'Quello è il raggio di partenza.'),
        ('r2', 'Quello è il raggio di arrivo.'),
    ],
)

m(
    'pf13-incontro',
    'incontro in orbita',
    [k('incontro in orbita'), k('periodo orbitale')],
    'alta',
    140,
    [vs('t1', [2, 3, 4, 5, 6, 8, 10, 12]), vs('t2', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30, 40, 60])],
    [
        'abs(t1)',
        'abs(t2)',
        'max(0,t2-t1)',
        'max(0,1-abs(t1*t2-round(t1*t2/(t2-t1))*(t2-t1)))',
        'abs(t1*t2/(t2-t1)-t1)',
        'abs(t1*t2/(t2-t1)-t2)',
        'abs(t1*t2/(t2-t1)-t2-t1)',
        'abs(t1*t2/(t2-t1)-t2+t1)',
    ],
    't1*t2/(t2-t1)',
    'risposta*(t2-t1)-t1*t2',
    'Due sonde girano sullo stesso piano con periodi di \\({{t1}}\\) e \\({{t2}}\\) ore. Ogni quante ore tornano ad allinearsi con il pianeta?',
    'Il periodo sinodico vale \\(1/T=1/{{t1}}-1/{{t2}}\\), cioè \\(T={{t1}}\\cdot{{t2}}/({{t2}}-{{t1}})={{risposta}}\\) ore.',
    format='\\({{valore}}\\ \\mathrm{h}\\)',
    distractors=[
        ('t2-t1', 'I periodi vanno combinati come inversi, perché conta la differenza delle velocità angolari.'),
        ('t1+t2', 'I periodi vanno combinati come inversi.'),
        ('t2', 'Quello è il periodo della sonda più lenta.'),
        ('t1', 'Quello è il periodo della sonda più rapida.'),
    ],
)

m(
    'pf13-perturbazioni',
    'perturbazioni e problema dei tre corpi',
    [k('perturbazioni')],
    'alta',
    130,
    [
        vs('prim', [100, 120, 150, 200, 240, 300, 400, 500, 600, 800, 1000, 1200]),
        vs('rap', [10, 20, 25, 40, 50, 100, 200]),
    ],
    [
        'abs(prim)',
        'abs(rap)',
        'abs(rap-1)',
        'max(0,1-abs(prim-round(prim/rap)*rap))',
        'abs(prim/rap-prim)',
        'abs(prim/rap-rap)',
        'abs(prim/rap-prim*rap)',
        'abs(prim/rap-1)',
    ],
    'prim/rap',
    'risposta*rap-prim',
    'Su una sonda il pianeta principale esercita \\({{prim}}\\) millinewton, mentre una luna vicina ne esercita \\({{rap}}\\) volte meno. Quanto vale la forza perturbatrice della luna?',
    'La perturbazione vale \\({{prim}}/{{rap}}={{risposta}}\\) millinewton: piccola rispetto al termine principale, quindi l’orbita resta quasi kepleriana e cambia lentamente.',
    format='\\({{valore}}\\ \\mathrm{mN}\\)',
    distractors=[
        ('prim*rap', 'La luna esercita una forza minore di quella del pianeta.'),
        ('prim', 'Quella è la forza del pianeta principale.'),
        ('rap', 'Quello è il rapporto fra le due forze.'),
        ('prim/rap*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf13-lagrange',
    'punti di Lagrange',
    [k('Lagrange')],
    'alta',
    150,
    [
        vs('dist', [300, 600, 900, 1200, 1500, 1800, 2400, 3000, 3600, 4800, 6000]),
        vs('cubo', [10, 20, 25, 30, 50, 60, 100]),
    ],
    [
        'abs(dist)',
        'abs(cubo)',
        'max(0,1-abs(dist-round(dist/cubo)*cubo))',
        'abs(dist/cubo-dist)',
        'abs(dist/cubo-cubo)',
        'abs(dist/cubo-dist*cubo)',
        'abs(dist/cubo-1)',
    ],
    'dist/cubo',
    'risposta*cubo-dist',
    'Due corpi distano \\({{dist}}\\) migliaia di chilometri. La radice cubica del rapporto fra la massa minore e tre volte quella maggiore vale un \\({{cubo}}\\)esimo. A che distanza dal corpo minore cade il punto di Lagrange interno, in prima approssimazione?',
    'Il punto interno sta a \\(d\\sqrt[3]{m/(3M)}={{dist}}/{{cubo}}={{risposta}}\\) migliaia di chilometri dal corpo minore, dove le due attrazioni e la forza centrifuga si bilanciano.',
    format='\\({{valore}}\\) migliaia di km',
    distractors=[
        ('dist*cubo', 'Il punto di Lagrange interno sta assai più vicino al corpo minore.'),
        ('dist', 'Quella è la distanza fra i due corpi.'),
        ('cubo', 'Quello è il denominatore del rapporto.'),
        ('dist/cubo*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
    avanzato=True,
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('physics-13')
