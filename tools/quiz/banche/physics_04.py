# Banca di physics-04 «Moto uniformemente accelerato» (2.2.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, vs

B = Banca('physics-04', 28, 'Fisica', 'base', 'Moto uniformemente accelerato · modelli parametrici')
m = B.modello

m(
    'pf04-accelerazione-media',
    'accelerazione media',
    ['accelerazione media'],
    'base',
    60,
    [
        vs('v1', [2, 4, 5, 6, 8, 10, 12, 15, 20, 24]),
        vs('dv', [4, 6, 8, 10, 12, 15, 18, 20, 24, 30]),
        vs('t', [2, 3, 4, 5, 6]),
    ],
    ['abs(t-1)', 'abs(dv)', 'max(0,1-abs(dv-round(dv/t)*t))', 'abs(dv/t-t)', 'abs(dv/t-v1)'],
    'dv/t',
    'risposta*t-dv',
    'Un rover passa da \\({{v1}}\\) a \\({{v1+dv}}\\) metri al secondo in \\({{t}}\\) secondi. Quanto vale la sua accelerazione media?',
    "L'accelerazione media è la variazione di velocità divisa il tempo: \\({{dv}}/{{t}}={{risposta}}\\) metri al secondo quadrato.",
    format='\\({{valore}}\\ \\mathrm{m/s^2}\\)',
    distractors=[
        ('(v1+dv)/t', 'Nella variazione entra la differenza fra le due velocità.'),
        ('dv*t', "Il tempo va al denominatore, perché un'accelerazione è una velocità divisa un tempo."),
        ('v1/t', 'La velocità iniziale da sola non misura la variazione.'),
        ('dv/(2*t)', 'Il tempo è già quello totale, senza raddoppiarlo.'),
    ],
)

m(
    'pf04-legge-velocita',
    'legge della velocità',
    ['legge della velocità', 'moto uniformemente accelerato'],
    'base',
    70,
    [vs('v0', [0, 2, 4, 5, 6, 8, 10, 12, 15]), vs('acc', [2, 3, 4, 5, 6, 8]), vs('t', [2, 3, 4, 5, 6, 8, 10])],
    ['abs(acc)', 'abs(t-1)', 'abs(v0+acc*t)', 'abs(acc-t)', 'abs(v0+acc*t-acc*t)'],
    'v0+acc*t',
    'risposta-(v0+acc*t)',
    'Un rover parte a \\({{v0}}\\) metri al secondo e accelera di \\({{acc}}\\) metri al secondo quadrato. Quanto vale la sua velocità dopo \\({{t}}\\) secondi?',
    'La velocità cresce come \\(v=v_0+at={{v0}}+{{acc}}\\cdot{{t}}={{risposta}}\\) metri al secondo.',
    format='\\({{valore}}\\ \\mathrm{m/s}\\)',
    distractors=[
        ('acc*t', "La velocità di partenza va sommata all'aumento."),
        ('v0+acc', "L'aumento di velocità cresce con il tempo trascorso."),
        ('v0*acc*t', 'La velocità iniziale si somma invece di moltiplicare.'),
        ('v0+acc*t*t', 'Il tempo entra al quadrato nella legge oraria, mentre nella velocità compare una volta sola.'),
    ],
)

m(
    'pf04-legge-oraria',
    'legge oraria accelerata',
    ['legge oraria del moto accelerato', 'moto uniformemente accelerato'],
    'media',
    80,
    [vs('acc', [2, 4, 6, 8, 10, 12, 14, 16]), vs('t', [2, 3, 4, 5, 6, 7, 8]), vs('v0', [2, 3, 5, 6, 8, 10, 12])],
    [
        'abs(acc)',
        'abs(t)',
        'abs(v0)',
        'abs(acc*t*t/2-v0*t)',
        'abs(t-2)',
        'abs(acc*t*t/2-acc*t)',
        'abs(v0*t+acc*t-(v0+acc*t*t/2))',
        'abs(v0+acc*t*t/2-(v0*t+acc*t*t/2))',
        'abs(v0+acc*t*t/2-(v0*t+acc*t))',
        'abs(v0+acc*t*t/2-acc*t*t/2)',
        'abs(v0+acc*t*t/2-(v0*t+acc*t*t))',
    ],
    'v0*t+acc*t*t/2',
    'risposta-(v0*t+acc*t*t/2)',
    'Un rover parte a \\({{v0}}\\) metri al secondo e accelera di \\({{acc}}\\) metri al secondo quadrato. Quanto spazio percorre in \\({{t}}\\) secondi?',
    'La legge oraria vale \\(s=v_0t+at^2/2={{v0}}\\cdot{{t}}+{{acc}}\\cdot{{t}}^2/2={{risposta}}\\) metri.',
    format='\\({{valore}}\\ \\mathrm{m}\\)',
    distractors=[
        ('v0*t+acc*t*t', 'Il termine accelerato porta un mezzo davanti, perché la velocità cresce da zero.'),
        ('v0*t+acc*t', 'Il tempo entra al quadrato nel termine accelerato.'),
        ('acc*t*t/2', 'La velocità iniziale contribuisce allo spazio percorso.'),
        ('v0+acc*t*t/2', 'La velocità iniziale va moltiplicata per il tempo prima di sommarla.'),
    ],
)

m(
    'pf04-torricelli',
    'velocità e spostamento',
    ['relazione fra velocità e spostamento'],
    'media',
    90,
    [
        vs('acc', [2, 3, 4, 5, 6, 8, 9, 10, 12, 16, 18, 20, 25]),
        vs(
            's',
            [
                4,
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
                50,
                64,
                72,
                80,
                90,
                98,
                100,
                125,
                128,
                160,
                162,
                180,
                200,
                242,
                245,
                250,
            ],
        ),
    ],
    [
        'abs(acc)',
        'abs(s)',
        'max(0,1-abs(2*acc*s-round(sqrt(2*acc*s))*round(sqrt(2*acc*s))))',
        'abs(sqrt(2*acc*s)-acc*2)',
        'abs(sqrt(2*acc*s)-acc*s)',
    ],
    'sqrt(2*acc*s)',
    'risposta*risposta-2*acc*s',
    'Un carrello parte da fermo con accelerazione \\({{acc}}\\) metri al secondo quadrato e percorre \\({{s}}\\) metri. Quanto vale la sua velocità finale?',
    'Dalla relazione \\(v^2=2as\\) discende \\(v=\\sqrt{2\\cdot{{acc}}\\cdot{{s}}}=\\sqrt{{{2*acc*s}}}={{risposta}}\\) metri al secondo.',
    format='\\({{valore}}\\ \\mathrm{m/s}\\)',
    distractors=[
        ('acc*s', 'Il prodotto fra accelerazione e spazio dà il quadrato della velocità, diviso due.'),
        ('2*acc*s', 'Quel prodotto è il quadrato della velocità, che va estratto sotto radice.'),
        ('acc*2', 'Nella relazione entra anche lo spazio percorso.'),
        ('sqrt(2*acc*s)*2', 'La radice dà già la velocità finale, senza raddoppiarla.'),
    ],
)

m(
    'pf04-trapezio',
    'area del trapezio',
    ['grafico velocità-tempo e area del trapezio'],
    'media',
    80,
    [vs('v0', [2, 4, 6, 8, 10, 12]), vs('v1', [14, 16, 18, 20, 24, 30]), vs('t', [2, 4, 6, 8, 10])],
    ['abs(v1-v0)', 'abs(t)', 'abs((v0+v1)*t/2)', 'abs((v0+v1)*t/2-(v1-v0)*t)'],
    '(v0+v1)*t/2',
    'risposta*2-(v0+v1)*t',
    'La velocità di un rover cresce da \\({{v0}}\\) a \\({{v1}}\\) metri al secondo in \\({{t}}\\) secondi, con accelerazione costante. Quanto spazio percorre?',
    "Nel grafico velocità-tempo lo spazio è l'area del trapezio: \\(({{v0}}+{{v1}})\\cdot{{t}}/2={{risposta}}\\) metri.",
    format='\\({{valore}}\\ \\mathrm{m}\\)',
    distractors=[
        ('(v0+v1)*t', "L'area del trapezio porta un mezzo davanti alla somma delle basi."),
        ('v1*t', "Quel conto userebbe la velocità finale per tutto l'intervallo."),
        ('v0*t', "Quel conto userebbe la velocità iniziale per tutto l'intervallo."),
        ('(v1-v0)*t/2', 'Nel trapezio le due basi si sommano invece di sottrarsi.'),
    ],
)

m(
    'pf04-caduta',
    'caduta libera',
    ['caduta libera e accelerazione di gravità'],
    'base',
    70,
    [vs('t', [1, 2, 3, 4, 5, 6, 7, 8]), vs('g10', [2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 24])],
    ['abs(t)', 'abs(g10)', 'abs(g10*t*t/2-g10*t)'],
    'g10*t*t/2',
    'risposta*2-g10*t*t',
    'Su un pianeta con gravità \\({{g10}}\\) metri al secondo quadrato un sasso cade da fermo per \\({{t}}\\) secondi. Da quale altezza è caduto?',
    'Nella caduta libera vale \\(h=gt^2/2={{g10}}\\cdot{{t}}^2/2={{risposta}}\\) metri.',
    format='\\({{valore}}\\ \\mathrm{m}\\)',
    distractors=[
        ('g10*t*t', 'Il mezzo davanti viene dalla velocità che cresce da zero.'),
        ('g10*t/2', 'Il tempo entra al quadrato nella legge della caduta.'),
        ('g10*t', 'Quello è il valore della velocità finale, in metri al secondo.'),
        ('g10*t*t/4', 'Il fattore della legge oraria è un mezzo.'),
    ],
)

m(
    'pf04-lancio',
    "lancio verso l'alto",
    ["lancio verso l'alto", 'caduta libera e accelerazione di gravità'],
    'media',
    90,
    [vs('v0', [10, 12, 15, 18, 20, 24, 30, 36, 40]), vs('g10', [2, 4, 5, 6, 8, 10, 12])],
    ['abs(v0)', 'abs(g10)', 'max(0,1-abs(v0-round(v0/g10)*g10))', 'abs(v0/g10-g10)', 'abs(v0/g10-1)'],
    'v0/g10',
    'risposta*g10-v0',
    "Un sasso viene lanciato verso l'alto a \\({{v0}}\\) metri al secondo, con gravità \\({{g10}}\\) metri al secondo quadrato. Dopo quanti secondi raggiunge il punto più alto?",
    'Il corpo sale finché la velocità si annulla: \\(t=v_0/g={{v0}}/{{g10}}={{risposta}}\\) secondi.',
    format='\\({{valore}}\\ \\mathrm{s}\\)',
    distractors=[
        ('v0*g10', 'La gravità va al denominatore, perché frena la salita a ritmo costante.'),
        ('2*v0/g10', 'Quel tempo comprende salita e discesa.'),
        ('v0', 'Quello è il valore della velocità iniziale, in metri al secondo.'),
        ('g10', 'Quello è il valore della gravità, in metri al secondo quadrato.'),
    ],
)

m(
    'pf04-altezza-max',
    'altezza massima',
    ["lancio verso l'alto", 'relazione fra velocità e spostamento'],
    'media',
    90,
    [vs('v0', [4, 6, 8, 10, 12, 14, 16, 18, 20, 24, 30, 40, 60, 80]), vs('g10', [1, 2, 4, 5, 8, 9, 10, 16, 18, 20])],
    ['abs(v0)', 'abs(g10)', 'abs(v0*v0/(2*g10)-v0)', 'max(0,1-abs(v0*v0-round(v0*v0/(2*g10))*2*g10))'],
    'v0*v0/(2*g10)',
    'risposta*2*g10-v0*v0',
    "Un sasso parte verso l'alto a \\({{v0}}\\) metri al secondo, con gravità \\({{g10}}\\) metri al secondo quadrato. Quanto sale?",
    "L'altezza massima vale \\(h=v_0^2/(2g)={{v0}}^2/(2\\cdot{{g10}})={{risposta}}\\) metri.",
    format='\\({{valore}}\\ \\mathrm{m}\\)',
    distractors=[
        ('v0*v0/g10', 'Il fattore due al denominatore viene dalla velocità che cala fino a zero.'),
        ('v0/(2*g10)', 'La velocità iniziale entra al quadrato.'),
        ('v0*g10/2', 'La gravità sta al denominatore, perché una gravità forte riduce la salita.'),
        ('v0*v0/(4*g10)', 'Il denominatore della formula è il doppio della gravità.'),
    ],
)

m(
    'pf04-arresto',
    'distanza di arresto',
    ['tempo di reazione e distanza di arresto', "decelerazione e segno dell'accelerazione"],
    'alta',
    100,
    [
        vs('vel', [4, 6, 8, 10, 12, 14, 15, 16, 18, 20, 24, 25, 30, 36, 40]),
        vs('tr', [1, 2, 3]),
        vs('dec', [1, 2, 4, 5, 8, 9, 10, 16, 18, 20]),
    ],
    [
        'abs(vel)',
        'abs(dec)',
        'abs(vel*tr+vel*vel/(2*dec)-vel*tr)',
        'max(0,1-abs(vel*vel-round(vel*vel/(2*dec))*2*dec))',
    ],
    'vel*tr+vel*vel/(2*dec)',
    'risposta-(vel*tr+vel*vel/(2*dec))',
    "Un rover a \\({{vel}}\\) metri al secondo reagisce in \\({{tr}}\\) secondi e poi frena a \\({{dec}}\\) metri al secondo quadrato. Quanto spazio occupa l'arresto?",
    'Durante la reazione il rover percorre \\({{vel*tr}}\\) metri e poi ne servono \\({{vel*vel/(2*dec)}}\\) per fermarsi: in tutto \\({{risposta}}\\) metri.',
    format='\\({{valore}}\\ \\mathrm{m}\\)',
    distractors=[
        ('vel*vel/(2*dec)', 'Il tratto percorso durante la reazione va sommato alla frenata.'),
        ('vel*tr', 'Dopo la reazione il rover percorre ancora lo spazio di frenata.'),
        ('vel*tr+vel/(2*dec)', 'Nello spazio di frenata la velocità entra al quadrato.'),
        ('vel*tr+vel*vel/dec', 'Il fattore due al denominatore viene dalla velocità che cala fino a zero.'),
    ],
)

m(
    'pf04-decelerazione',
    "segno dell'accelerazione",
    ["decelerazione e segno dell'accelerazione"],
    'base',
    70,
    [vs('v0', [12, 15, 18, 20, 24, 30, 36, 40]), vs('t', [2, 3, 4, 5, 6])],
    ['abs(v0)', 'abs(t-1)', 'max(0,1-abs(v0-round(v0/t)*t))', 'abs(v0/t-t)', 'abs(v0/t-1)'],
    '0-v0/t',
    'risposta*t+v0',
    'Un rover a \\({{v0}}\\) metri al secondo si ferma in \\({{t}}\\) secondi con decelerazione costante. Quanto vale la sua accelerazione?',
    "La velocità cala da \\({{v0}}\\) a zero, quindi l'accelerazione vale \\(-{{v0}}/{{t}}={{risposta}}\\) metri al secondo quadrato, negativa perché opposta al moto.",
    format='\\({{valore}}\\ \\mathrm{m/s^2}\\)',
    distractors=[
        ('v0/t', "Il verso dell'accelerazione è opposto al moto, quindi il segno è negativo."),
        ('0-v0*t', "Il tempo va al denominatore in un'accelerazione."),
        ('0-v0', 'La variazione di velocità va divisa per il tempo impiegato.'),
        ('0-t', 'Il rapporto va preso fra variazione di velocità e tempo.'),
    ],
)

m(
    'pf04-numeri-dispari',
    'regola dei numeri dispari',
    ['piano inclinato e regola dei numeri dispari', 'legge oraria del moto accelerato'],
    'alta',
    100,
    [vs('d1', [2, 4, 6, 8, 10, 12, 15, 20]), vs('n', [2, 3, 4, 5, 6, 7])],
    ['abs(d1)', 'abs(n-1)', 'abs(d1*(2*n-1)-d1*n)'],
    'd1*(2*n-1)',
    'risposta-d1*(2*n-1)',
    'Una biglia parte da ferma su un piano inclinato e nel primo secondo percorre \\({{d1}}\\) centimetri. Quanti ne percorre nel \\({{n}}\\)-esimo secondo?',
    'Partendo da fermo i tratti percorsi in intervalli uguali stanno come i numeri dispari: il \\({{n}}\\)-esimo vale \\({{d1}}\\cdot(2\\cdot{{n}}-1)={{risposta}}\\) centimetri.',
    format='\\({{valore}}\\ \\mathrm{cm}\\)',
    distractors=[
        ('d1*n', 'I tratti crescono come i numeri dispari, più rapidamente dei numeri interi.'),
        ('d1*n*n', "Quella è la distanza totale dall'inizio, mentre qui serve il tratto di un solo intervallo."),
        ('d1*(2*n+1)', 'Il primo intervallo corrisponde al numero dispari uno.'),
        ('d1*2*n', 'La successione dei dispari toglie una unità al doppio.'),
    ],
)

m(
    'pf04-integrazione',
    'integrazione passo per passo',
    ['integrazione passo per passo', 'moti a tratti'],
    'alta',
    100,
    [vs('acc', [2, 4, 6, 8, 10]), vs('dt', [1, 2, 3, 4, 5]), vs('v0', [0, 5, 10])],
    ['abs(acc)', 'abs(dt)', 'abs(v0+acc*dt)', 'abs(acc*dt-v0)'],
    'v0*dt+acc*dt*dt',
    'risposta-(v0*dt+acc*dt*dt)',
    "Un calcolo a passi usa la velocità all'inizio di ogni intervallo. Con velocità iniziale \\({{v0}}\\) metri al secondo, accelerazione \\({{acc}}\\) metri al secondo quadrato e due passi da \\({{dt}}\\) secondi, quale spazio stima?",
    'Con due passi uguali la velocità vale \\({{v0}}\\) e poi \\({{v0+acc*dt}}\\), quindi lo spazio vale \\(({{v0}}+{{v0+acc*dt}})\\cdot{{dt}}={{risposta}}\\) metri.',
    format='\\({{valore}}\\ \\mathrm{m}\\)',
    distractors=[
        (
            'v0*dt+acc*dt*dt/2',
            'Quello è il valore esatto, mentre il calcolo a passi usa la velocità di inizio intervallo.',
        ),
        ('v0*dt*2+acc*dt*dt*2', 'I passi sono due e il secondo usa la velocità già aumentata una volta sola.'),
        ('acc*dt*dt', 'Anche la velocità iniziale contribuisce allo spazio.'),
        ('v0*dt+acc*dt', 'Nel secondo passo lo spazio è velocità per intervallo, quindi il tempo entra due volte.'),
    ],
)

m(
    'pf04-velocita-limite',
    'velocità limite',
    ["resistenza dell'aria e velocità limite"],
    'alta',
    100,
    [
        vs('mg', [20, 24, 30, 36, 40, 45, 48, 50, 60, 72, 80, 90, 100, 120, 144, 150, 180, 200]),
        vs('kk', [2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 20]),
    ],
    [
        'abs(mg)',
        'abs(kk)',
        'max(0,1-abs(mg-round(mg/kk)*kk))',
        'abs(mg/kk-kk)',
        'abs(mg/kk-1)',
        'abs(mg/kk-mg)',
        'abs(mg/kk*2-mg)',
        'abs(mg/kk*2-kk)',
    ],
    'mg/kk',
    'risposta*kk-mg',
    "Un corpo di peso \\({{mg}}\\) newton cade in un'atmosfera che oppone una forza di \\({{kk}}\\) newton per ogni metro al secondo di velocità. Quanto vale la velocità limite?",
    'Alla velocità limite la resistenza eguaglia il peso: \\(v={{mg}}/{{kk}}={{risposta}}\\) metri al secondo.',
    format='\\({{valore}}\\ \\mathrm{m/s}\\)',
    distractors=[
        (
            'mg*kk',
            'Il coefficiente di resistenza va al denominatore, perché una resistenza forte abbassa la velocità limite.',
        ),
        ('kk', 'Quello è il coefficiente di resistenza, in newton per metro al secondo.'),
        ('mg', 'Quello è il peso del corpo, in newton.'),
        ('mg/kk*2', "All'equilibrio la resistenza eguaglia il peso, senza raddoppiarlo."),
    ],
)

m(
    'pf04-accelerometro',
    'accelerometri',
    ["accelerometri e misura dell'accelerazione"],
    'media',
    90,
    [vs('f', [10, 20, 25, 50, 100, 200, 250, 500]), vs('acc', [2, 4, 5, 8, 10, 20])],
    ['abs(f)', 'abs(acc)', 'abs(acc/f-f)', 'abs(acc/f-acc)'],
    'acc/f',
    'risposta*f-acc',
    'Un accelerometro campiona \\({{f}}\\) volte al secondo e misura \\({{acc}}\\) metri al secondo quadrato. Di quanto cambia la velocità fra due campioni?',
    'Fra un campione e il successivo passa \\(1/{{f}}\\) secondi, quindi la velocità cambia di \\({{acc}}/{{f}}={{risposta|3}}\\) metri al secondo.',
    format='\\({{valore|3}}\\ \\mathrm{m/s}\\)',
    distractors=[
        ('acc*f', "La frequenza va al denominatore, perché campionare più spesso accorcia l'intervallo."),
        ('f/acc', 'Il rapporto va preso fra accelerazione e frequenza.'),
        ('acc/(2*f)', "L'intervallo fra due campioni è l'inverso della frequenza."),
        ('acc/f/1000', 'La frequenza è già in campioni al secondo, senza fattori in più.'),
    ],
)

m(
    'pf04-sopportabili',
    'accelerazioni sopportabili',
    ['accelerazioni sopportabili dal corpo'],
    'media',
    90,
    [vs('g', [2, 3, 4, 5, 6, 8, 9, 10, 12]), vs('mass', [60, 70, 75, 80, 90, 100])],
    ['abs(g)', 'abs(mass)', 'abs(g*mass*10-mass)'],
    'g*mass*10',
    'risposta-g*mass*10',
    'Un pilota di \\({{mass}}\\) chilogrammi sopporta \\({{g}}\\) volte la gravità terrestre, presa pari a dieci metri al secondo quadrato. Quale forza agisce sul suo corpo?',
    'Con \\({{g}}\\) volte la gravità terrestre la forza vale \\({{g}}\\cdot{{mass}}\\cdot 10={{risposta}}\\) newton, cioè il peso moltiplicato per \\({{g}}\\).',
    format='\\({{valore}}\\ \\mathrm{N}\\)',
    distractors=[
        ('mass*10', 'Quello è il peso a riposo, mentre la manovra lo moltiplica.'),
        ('g*mass', 'La gravità terrestre vale dieci metri al secondo quadrato, che entra nel conto.'),
        ('g*10', 'Nella forza entra anche la massa del pilota.'),
        ('mass*10/g', 'Una gravità apparente più alta aumenta la forza invece di ridurla.'),
    ],
)

m(
    'pf04-tratti',
    'moti a tratti',
    ['moti a tratti', 'grafico velocità-tempo e area del trapezio'],
    'media',
    90,
    [vs('vel', [10, 12, 15, 20, 24, 30]), vs('t1', [2, 3, 4, 5]), vs('t2', [4, 6, 8, 10])],
    ['abs(vel)', 'abs(t1)', 'abs(t2-t1)', 'abs(vel*t1/2+vel*t2)'],
    'vel*t1/2+vel*t2',
    'risposta*2-(vel*t1+2*vel*t2)',
    'Un rover accelera da fermo fino a \\({{vel}}\\) metri al secondo in \\({{t1}}\\) secondi, poi tiene quella velocità per \\({{t2}}\\) secondi. Quanto spazio percorre in tutto?',
    'Il tratto accelerato vale \\({{vel}}\\cdot{{t1}}/2={{vel*t1/2}}\\) metri e quello uniforme \\({{vel}}\\cdot{{t2}}={{vel*t2}}\\): in tutto \\({{risposta}}\\) metri.',
    format='\\({{valore}}\\ \\mathrm{m}\\)',
    distractors=[
        ('vel*t1+vel*t2', "Durante l'accelerazione la velocità media vale la metà di quella finale."),
        ('vel*t2', 'Anche il tratto accelerato contribuisce allo spazio percorso.'),
        ('vel*t1/2', "Dopo l'accelerazione il rover continua a muoversi."),
        ('vel*(t1+t2)/2', 'Soltanto il primo tratto porta il fattore un mezzo.'),
    ],
)

m(
    'pf04-accelerazione-istantanea',
    'accelerazione istantanea',
    ['accelerazione istantanea', 'accelerazione media'],
    'alta',
    90,
    [vs('k', [2, 3, 4, 5, 6, 7, 8, 9, 10, 12]), vs('t', [1, 2, 3, 4, 5, 6, 7, 8])],
    [
        'abs(k)',
        'abs(t)',
        'abs(6*k*t-k)',
        'abs(6*k*t-3*k*t*t)',
        'abs(6*k*t-k*t*t*t)',
        'abs(3*k*t*t-k*t*t*t)',
        'abs(6*k*t-6*k)',
        'abs(3*k*t*t-k)',
    ],
    '6*k*t',
    'risposta-6*k*t',
    "Un corpo segue la legge oraria \\(x={{k}}t^3\\), con i metri e i secondi. Quanto vale la sua accelerazione all'istante \\({{t}}\\) secondi?",
    'Dalla legge \\(x={{k}}t^3\\) discende \\(v=3\\cdot{{k}}t^2\\) e poi \\(a=6\\cdot{{k}}t={{risposta}}\\) metri al secondo quadrato.',
    format='\\({{valore}}\\ \\mathrm{m/s^2}\\)',
    distractors=[
        ('3*k*t*t', 'Quella è la velocità, che va derivata ancora una volta.'),
        ('k*t*t*t', "Quella è la posizione, lontana due derivate dall'accelerazione."),
        ('6*k', "La derivata seconda conserva il tempo, perché l'accelerazione cresce con esso."),
        ('k*t', 'Le derivate portano davanti i fattori tre e due.'),
    ],
    avanzato=True,
)

m(
    'pf04-parabola',
    'grafico parabolico',
    ['grafico posizione-tempo parabolico', 'legge oraria del moto accelerato'],
    'media',
    90,
    [vs('acc', [2, 4, 6, 8, 10, 12, 16, 20]), vs('t1', [1, 2, 3, 4]), vs('n', [2, 3, 4, 5])],
    ['abs(acc)', 'abs(t1)', 'abs(n-1)', 'abs(n*n-n)', 'abs(acc*t1*t1/2-acc*t1)', 'abs(n*n-2*n)', 'abs(n*n-n-1)'],
    'n*n',
    'risposta-n*n',
    'Un corpo parte da fermo con accelerazione costante e il suo grafico posizione-tempo è una parabola. Passando da \\({{t1}}\\) a \\({{n*t1}}\\) secondi, di quante volte cresce lo spazio percorso?',
    'Nel moto accelerato lo spazio cresce con il quadrato del tempo, quindi in \\({{n}}\\) volte il tempo lo spazio diventa \\({{n}}^2={{risposta}}\\) volte.',
    format='\\({{valore}}\\)',
    distractors=[
        ('n', 'Lo spazio cresce con il quadrato del tempo, più rapidamente del tempo stesso.'),
        ('n*2', 'Il quadrato supera il doppio appena il fattore passa due.'),
        ('n*n*n', 'La legge oraria porta il tempo al quadrato, senza un grado in più.'),
        ('n+1', 'Il quadrato cresce più in fretta di una unità in più.'),
    ],
)

B.scrivi()
print('modelli', len(B.dati['templates']))
