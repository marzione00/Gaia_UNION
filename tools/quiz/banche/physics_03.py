# Banca di physics-03 «Moto rettilineo uniforme» (2.2.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, v, vs

B = Banca('physics-03', 27, 'Fisica', 'base', 'Moto rettilineo uniforme · modelli parametrici')
m = B.modello

m(
    'pf03-velocita-media',
    'velocità media',
    ['velocità media', 'spostamento e distanza percorsa sulla retta'],
    'base',
    60,
    [vs('d', [12, 18, 24, 36, 48, 60, 72, 90, 120, 144, 180, 240]), vs('t', [2, 3, 4, 6, 8, 9, 12])],
    ['abs(d)', 'abs(t-1)', 'abs(d/t-t)', 'max(0,1-abs(d-round(d/t)*t))'],
    'd/t',
    'risposta*t-d',
    'Un carrello percorre \\({{d}}\\) metri in \\({{t}}\\) secondi, sempre nello stesso verso. Quanto vale la sua velocità media?',
    'La velocità media è lo spostamento diviso il tempo: \\({{d}}/{{t}}={{risposta}}\\) metri al secondo.',
    format='\\({{valore}}\\ \\mathrm{m/s}\\)',
    distractors=[
        ('d*t', 'Il tempo va al denominatore, perché una velocità è uno spostamento diviso un tempo.'),
        ('t', 'Quello è il tempo impiegato, espresso in secondi.'),
        ('d', 'Quello è lo spostamento, espresso in metri.'),
        ('d/(2*t)', 'Il tempo è già quello totale, senza raddoppiarlo.'),
    ],
)

m(
    'pf03-legge-oraria',
    'legge oraria',
    ['legge oraria e traiettoria', 'moto rettilineo uniforme', 'posizione e origine sulla retta'],
    'base',
    70,
    [v('x0', -40, 40, 5), vs('vel', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), vs('t', [3, 4, 5, 6, 8, 10, 12])],
    ['abs(x0)', 'abs(vel)', 'abs(t-1)', 'abs(x0+vel*t)', 'abs(x0-vel)', 'abs(vel*t)'],
    'x0+vel*t',
    'risposta-(x0+vel*t)',
    'Un carrello parte dalla posizione \\({{x0}}\\) metri e viaggia a \\({{vel}}\\) metri al secondo. Dove si trova dopo \\({{t}}\\) secondi?',
    'La legge oraria del moto uniforme vale \\(x=x_0+vt={{x0}}{{sign(vel*t)}}={{risposta}}\\) metri.',
    format='\\({{valore}}\\ \\mathrm{m}\\)',
    distractors=[
        ('vel*t', 'La posizione di partenza va sommata allo spostamento.'),
        ('x0-vel*t', 'Il verso del moto è quello della velocità, che qui somma.'),
        ('x0+vel', 'Lo spostamento cresce con il tempo trascorso.'),
        ('x0*vel*t', 'La posizione iniziale si somma invece di moltiplicare.'),
    ],
)

m(
    'pf03-pendenza',
    'grafico posizione-tempo',
    ['grafico posizione-tempo e pendenza', 'velocità istantanea'],
    'base',
    70,
    [v('x1', -30, 30, 5), vs('vel', [2, 3, 4, 5, 6, 8, 10, 15]), vs('t1', [1, 2, 3, 4]), vs('dt', [2, 3, 4, 5, 6, 8])],
    ['abs(vel)', 'abs(dt)', 'abs(x1)', 'abs(vel-dt)', 'abs(x1+vel*dt)'],
    'vel',
    'risposta*dt-((x1+vel*dt)-x1)',
    "In un grafico posizione-tempo un carrello passa da \\({{x1}}\\) metri all'istante \\({{t1}}\\) secondi a \\({{x1+vel*dt}}\\) metri \\({{dt}}\\) secondi dopo. Quanto vale la sua velocità?",
    'La pendenza del grafico posizione-tempo è la velocità: \\((({{x1+vel*dt}})-({{x1}}))/{{dt}}={{risposta}}\\) metri al secondo.',
    format='\\({{valore}}\\ \\mathrm{m/s}\\)',
    distractors=[
        ('x1+vel*dt', 'Quella è la posizione di arrivo, mentre la velocità è una pendenza.'),
        ('vel*dt', 'Quello è lo spostamento, che va diviso per il tempo.'),
        ('(x1+vel*dt)/dt', 'Nella pendenza entra la differenza delle posizioni, senza la sola posizione finale.'),
        ('vel*2', 'La differenza delle posizioni va divisa per la differenza dei tempi una volta sola.'),
    ],
)

m(
    'pf03-area',
    'grafico velocità-tempo',
    ['grafico velocità-tempo e area', 'spostamento e distanza percorsa sulla retta'],
    'base',
    70,
    [
        vs('vel', [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16, 18, 20, 22, 25]),
        vs('t', [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15]),
    ],
    ['abs(vel)', 'abs(t-1)', 'abs(vel-t)', 'abs(vel*t-vel-t)'],
    'vel*t',
    'risposta-vel*t',
    "Un carrello tiene la velocità costante di \\({{vel}}\\) metri al secondo per \\({{t}}\\) secondi. Quanto vale lo spostamento, cioè l'area sotto il grafico?",
    "Nel grafico velocità-tempo lo spostamento è l'area del rettangolo: \\({{vel}}\\cdot{{t}}={{risposta}}\\) metri.",
    format='\\({{valore}}\\ \\mathrm{m}\\)',
    distractors=[
        ('vel/t', "L'area di un rettangolo è il prodotto dei due lati."),
        ('vel+t', 'La somma di una velocità e di un tempo non ha significato fisico.'),
        ('vel*t/2', 'Il triangolo vale per una velocità che cresce, mentre qui resta costante.'),
        ('vel*t*2', "L'area del rettangolo si conta una volta sola."),
    ],
)

m(
    'pf03-incontro',
    'incontro di due corpi',
    ['incontro e sorpasso di due corpi', 'moto relativo sulla retta'],
    'media',
    90,
    [
        vs('D', [120, 180, 240, 300, 360, 420, 480, 600]),
        vs('va', [5, 6, 8, 10, 12, 15]),
        vs('vb', [4, 9, 14, 20, 25, 30]),
    ],
    ['abs(va+vb)', 'abs(va-vb)', 'max(0,1-abs(D-round(D/(va+vb))*(va+vb)))', 'abs(D/(va+vb)-1)'],
    'D/(va+vb)',
    'risposta*(va+vb)-D',
    "Due rover distanti \\({{D}}\\) metri si muovono l'uno verso l'altro a \\({{va}}\\) e \\({{vb}}\\) metri al secondo. Dopo quanti secondi si incontrano?",
    'I due si avvicinano a \\({{va}}+{{vb}}={{va+vb}}\\) metri al secondo, quindi coprono i \\({{D}}\\) metri in \\({{risposta}}\\) secondi.',
    format='\\({{valore}}\\ \\mathrm{s}\\)',
    distractors=[
        ('D/va', 'Nel moto di avvicinamento contano entrambe le velocità.'),
        ('D/abs(va-vb)', 'La differenza vale quando i due vanno nello stesso verso.'),
        ('D*(va+vb)', 'Il tempo si ottiene dividendo la distanza per la velocità di avvicinamento.'),
        ('D/(va+vb)/2', 'La distanza da coprire è già quella fra i due.'),
    ],
)

m(
    'pf03-sorpasso',
    'sorpasso',
    ['incontro e sorpasso di due corpi', 'moto relativo sulla retta'],
    'media',
    90,
    [
        vs('D', [60, 72, 84, 90, 96, 108, 120, 132, 144, 150, 168, 180, 216, 240, 288, 300, 360]),
        vs('va', [12, 14, 15, 16, 18, 20, 21, 24, 27, 30]),
        vs('vb', [3, 4, 5, 6, 8, 9, 10, 11, 12, 14]),
    ],
    ['abs(va-vb)', 'max(0,1-abs(D-round(D/(va-vb))*(va-vb)))', 'max(0,va-vb-1)', 'abs(D/(va-vb)-1)'],
    'D/(va-vb)',
    'risposta*(va-vb)-D',
    'Un rover a \\({{va}}\\) metri al secondo insegue un altro a \\({{vb}}\\) metri al secondo, con \\({{D}}\\) metri di distacco. Dopo quanti secondi lo raggiunge?',
    'Il più veloce guadagna \\({{va}}-{{vb}}={{va-vb}}\\) metri al secondo, quindi recupera i \\({{D}}\\) metri in \\({{risposta}}\\) secondi.',
    format='\\({{valore}}\\ \\mathrm{s}\\)',
    distractors=[
        ('D/(va+vb)', "La somma vale quando i due si muovono l'uno verso l'altro."),
        ('D/va', 'Il distacco si chiude con la differenza delle velocità, perché anche il primo avanza.'),
        ('D/vb', "Il distacco si chiude con la differenza delle velocità, perché l'inseguitore è più rapido."),
        ('D*(va-vb)', 'Il tempo si ottiene dividendo il distacco per la velocità di avvicinamento.'),
    ],
)

m(
    'pf03-conversione',
    'unità di velocità',
    ['unità di velocità e conversioni'],
    'base',
    60,
    [vs('k', [9 + 18 * i for i in range(21)])],
    ['abs(k)'],
    'k/3.6',
    'risposta*3.6-k',
    "Un rover viaggia a \\({{k}}\\) chilometri all'ora. Quanto vale la sua velocità in metri al secondo?",
    "Un chilometro all'ora vale \\(1/3{,}6\\) metri al secondo, quindi \\({{k}}/3{,}6={{risposta|2}}\\) metri al secondo.",
    format='\\({{valore|2}}\\ \\mathrm{m/s}\\)',
    distractors=[
        ('k*3.6', "Il fattore 3,6 va diviso, perché un metro al secondo vale 3,6 chilometri all'ora."),
        ('k/3', 'Il fattore corretto è 3,6, che viene da 3600 secondi e 1000 metri.'),
        ('k/36', 'Dividere per 36 sposta la virgola di una cifra in più del dovuto.'),
        ('k/6', 'Il fattore 6 confonde i minuti con le ore.'),
    ],
)

m(
    'pf03-suono',
    'moto uniforme del suono',
    ['moti uniformi del suono e della luce', 'velocità media'],
    'media',
    80,
    [vs('t', [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 18, 20]), vs('c', [320, 325, 330, 335, 340, 345, 350, 355])],
    ['abs(t)', 'abs(c)', 'abs(c*t-c-t)'],
    'c*t',
    'risposta-c*t',
    'In un habitat il suono viaggia a \\({{c}}\\) metri al secondo. Quanto spazio percorre in \\({{t}}\\) secondi?',
    "Il suono percorre \\(vt={{c}}\\cdot{{t}}={{risposta}}\\) metri, perché nell'aria viaggia a velocità quasi costante.",
    format='\\({{valore}}\\ \\mathrm{m}\\)',
    distractors=[
        ('c/t', 'Lo spazio percorso è il prodotto fra velocità e tempo.'),
        ('c+t', 'La somma di una velocità e di un tempo non ha significato fisico.'),
        ('c*t/2', 'Il percorso di andata e ritorno si dimezza, mentre qui il tragitto è uno solo.'),
        ('c*t*2', 'Il tratto percorso si conta una volta sola.'),
    ],
)

m(
    'pf03-eco',
    'eco e distanza',
    ['moti uniformi del suono e della luce', 'spostamento e distanza percorsa sulla retta'],
    'media',
    90,
    [vs('t', [2, 3, 4, 5, 6, 7, 8, 9, 10, 12]), vs('c', [320, 324, 328, 330, 334, 340, 344, 350, 354, 360])],
    ['abs(t)', 'abs(c)', 'abs(c*t/2-c)'],
    'c*t/2',
    'risposta*2-c*t',
    "Un tecnico batte un colpo e sente l'eco dopo \\({{t}}\\) secondi. Con il suono a \\({{c}}\\) metri al secondo, quanto dista la parete?",
    'Il suono percorre andata e ritorno, quindi la parete sta a metà strada: \\({{c}}\\cdot{{t}}/2={{risposta}}\\) metri.',
    format='\\({{valore}}\\ \\mathrm{m}\\)',
    distractors=[
        ('c*t', 'Quel tratto comprende andata e ritorno, mentre la parete sta a metà.'),
        ('c/t', 'La distanza è il prodotto fra velocità e tempo, diviso due.'),
        ('c*t/4', 'Il percorso si divide in due tratti uguali, andata e ritorno.'),
        ('c*t*2', 'Il tempo misurato comprende già il ritorno.'),
    ],
)

m(
    'pf03-differenze',
    'differenze finite',
    ['campionamento e differenze finite', 'velocità istantanea', 'limite e derivata'],
    'media',
    90,
    [vs('vel', [2, 3, 4, 5, 6, 8, 10, 12]), vs('dt', [1, 2, 4, 5, 10, 20]), v('x0', -20, 20, 5)],
    ['abs(vel)', 'abs(dt)', 'abs(x0)', 'abs(vel-dt)', 'abs(vel*dt)'],
    'vel',
    'risposta*dt-vel*dt',
    'Un sensore campiona la posizione ogni \\({{dt}}\\) centesimi di secondo e registra uno scarto di \\({{vel*dt}}\\) centimetri fra due campioni. Quanto vale la velocità, in metri al secondo?',
    'La differenza finita fra due campioni vale \\(\\Delta x/\\Delta t={{vel*dt}}/{{dt}}={{risposta}}\\) metri al secondo, che per un moto uniforme coincide con la velocità istantanea.',
    format='\\({{valore}}\\ \\mathrm{m/s}\\)',
    distractors=[
        ('vel*dt', "Quello è lo scarto fra due campioni, che va diviso per l'intervallo."),
        ('vel/dt', "Lo scarto contiene già l'intervallo, che compare una volta sola."),
        ('dt', "Quello è l'intervallo di campionamento, espresso in centesimi di secondo."),
        ('vel*2', 'Il rapporto fra scarto e intervallo si calcola una volta sola.'),
    ],
)

m(
    'pf03-rumore',
    'rumore e derivata numerica',
    ['rumore e derivata numerica', 'campionamento e differenze finite'],
    'alta',
    100,
    [vs('u', [1, 2, 3, 4, 5, 6, 8, 10]), vs('dt', [1, 2, 4, 5, 8, 10, 20, 25])],
    ['abs(u)', 'abs(dt)', 'abs(sqrt(2)*u*1000/dt-u)'],
    'sqrt(2)*u*1000/dt',
    'risposta*dt-sqrt(2)*u*1000',
    "Due posizioni misurate a \\({{dt}}\\) millisecondi di distanza hanno ciascuna un'incertezza di \\({{u}}\\) millimetri. Con quale incertezza si conosce la velocità, in millimetri al secondo?",
    'Le due posizioni portano ciascuna la propria incertezza, che si combina in quadratura: \\(\\sqrt{2}\\cdot{{u}}\\ \\mathrm{mm}/{{dt}}\\ \\mathrm{ms}={{risposta|1}}\\) millimetri al secondo.',
    format='\\({{valore|1}}\\ \\mathrm{mm/s}\\)',
    distractors=[
        ('u*1000/dt', 'Le posizioni che entrano nella differenza sono due, quindi le incertezze si combinano.'),
        (
            '2*u*1000/dt',
            'La somma diretta vale per il caso peggiore, mentre misure indipendenti si combinano in quadratura.',
        ),
        ('sqrt(2)*u/dt', 'I millisecondi vanno portati in secondi prima del conto.'),
        ('sqrt(2)*u*1000/(2*dt)', "L'intervallo fra i due campioni è già quello dichiarato."),
    ],
    avanzato=True,
)

m(
    'pf03-minimi-quadrati',
    'minimi quadrati',
    ['retta dei minimi quadrati per la legge oraria', 'grafico posizione-tempo e pendenza'],
    'media',
    90,
    [
        vs('vel', [2, 3, 4, 5, 6, 8, 10, 12, 15]),
        v('x0', -30, 30, 5),
        vs('t1', [1, 2, 3]),
        vs('t2', [7, 8, 9, 10, 11, 12]),
    ],
    ['abs(vel)', 'abs(t2-t1)', 'abs(x0)', 'abs(x0+vel*t1)', 'abs(x0+vel*t2)', 'abs(vel-(t2-t1))'],
    'vel',
    'risposta*(t2-t1)-((x0+vel*t2)-(x0+vel*t1))',
    'Una serie di misure di posizione sta su una retta che passa per \\(({{t1}};{{x0+vel*t1}})\\) e \\(({{t2}};{{x0+vel*t2}})\\), con i tempi in secondi. Quanto vale la velocità?',
    'La pendenza della retta interpolante vale \\((({{x0+vel*t2}})-({{x0+vel*t1}}))/({{t2}}-{{t1}})={{risposta}}\\) metri al secondo.',
    format='\\({{valore}}\\ \\mathrm{m/s}\\)',
    distractors=[
        ('x0', "Quella è la posizione all'istante zero, cioè l'intercetta."),
        ('vel+1', 'La pendenza è esattamente il rapporto fra le due differenze.'),
        (
            '(x0+vel*t2)/t2',
            "Il rapporto fra posizione e tempo dà la pendenza soltanto se la retta passa per l'origine.",
        ),
        ('vel*2', 'Il rapporto fra le differenze si calcola una volta sola.'),
    ],
)

m(
    'pf03-relativo',
    'moto relativo sulla retta',
    ['moto relativo sulla retta', 'sistemi di riferimento' if False else 'velocità media'],
    'media',
    80,
    [vs('va', [4, 6, 8, 10, 12, 15, 20, 25]), vs('vb', [1, 2, 3, 5, 7, 9])],
    ['abs(va-vb)', 'abs(vb)', 'abs(va-2*vb)', 'abs(va+vb-(va-vb))'],
    'va-vb',
    'risposta-(va-vb)',
    'Due rover viaggiano nello stesso verso a \\({{va}}\\) e \\({{vb}}\\) metri al secondo. Con quale velocità il primo si allontana dal secondo?',
    'Nel riferimento del secondo rover il primo avanza alla differenza delle velocità: \\({{va}}-{{vb}}={{risposta}}\\) metri al secondo.',
    format='\\({{valore}}\\ \\mathrm{m/s}\\)',
    distractors=[
        ('va+vb', 'La somma vale quando i due vanno in versi opposti.'),
        ('va', "Quella è la velocità rispetto al suolo, mentre qui il riferimento è l'altro rover."),
        ('vb', "Quella è la velocità dell'altro rover rispetto al suolo."),
        ('va*vb', 'Le velocità si compongono per somma algebrica invece che per prodotto.'),
    ],
)

m(
    'pf03-distanza-spostamento',
    'distanza e spostamento',
    ['spostamento e distanza percorsa sulla retta', 'posizione e origine sulla retta'],
    'base',
    80,
    [
        vs('a', [20, 24, 30, 36, 40, 45, 50, 54, 60, 72, 80, 90, 100, 120]),
        vs('b', [5, 8, 10, 12, 15, 18, 22, 25, 28, 35, 42, 45]),
    ],
    ['abs(a)', 'abs(b)', 'max(0,a-b-1)', 'abs(a-2*b)'],
    'a-b',
    'risposta-(a-b)',
    'Un tecnico cammina \\({{a}}\\) metri verso destra e poi \\({{b}}\\) verso sinistra. Quanto vale il suo spostamento?',
    'Lo spostamento conta la posizione finale rispetto a quella iniziale: \\({{a}}-{{b}}={{risposta}}\\) metri, mentre la distanza percorsa vale \\({{a+b}}\\).',
    format='\\({{valore}}\\ \\mathrm{m}\\)',
    distractors=[
        ('a+b', 'Quella è la distanza percorsa, che somma i due tratti.'),
        ('a', 'Il secondo tratto riporta indietro il tecnico e va sottratto.'),
        ('b', 'Il primo tratto conta nello spostamento.'),
        ('(a-b)/2', 'Lo spostamento è la differenza intera fra i due tratti.'),
    ],
)

m(
    'pf03-orario',
    'diagrammi orari',
    ['diagrammi spazio-tempo e orari', 'legge oraria e traiettoria'],
    'media',
    90,
    [
        vs('vel', [20, 25, 30, 40, 50, 60, 75, 80]),
        vs('D', [120, 150, 200, 240, 300, 400, 600]),
        vs('p', [10, 15, 20, 30]),
    ],
    ['abs(vel)', 'abs(D)', 'abs(p)', 'max(0,1-abs(D-round(D/vel)*vel))', 'abs(D/vel-p)'],
    'D/vel*60+p',
    'risposta-(D/vel*60+p)',
    "Un convoglio copre \\({{D}}\\) chilometri a \\({{vel}}\\) chilometri all'ora e si ferma \\({{p}}\\) minuti a metà strada. Quanto dura il viaggio, in minuti?",
    'Il viaggio dura \\({{D}}/{{vel}}={{D/vel}}\\) ore, cioè \\({{D/vel*60}}\\) minuti, a cui si aggiungono i \\({{p}}\\) di sosta: in tutto \\({{risposta}}\\) minuti.',
    format='\\({{valore}}\\ \\mathrm{min}\\)',
    distractors=[
        ('D/vel*60', 'La sosta allunga il viaggio e va sommata.'),
        ('D/vel+p', 'Le ore di viaggio vanno portate in minuti prima di sommare la sosta.'),
        ('D/vel*60-p', 'La sosta aggiunge tempo invece di toglierlo.'),
        ('D/vel*60+p*2', 'La sosta è una sola e dura quanto dichiarato.'),
    ],
)

m(
    'pf03-luce',
    'moto uniforme della luce',
    ['moti uniformi del suono e della luce', 'modelli e dominio di validità'],
    'alta',
    90,
    [vs('d', [3 * i for i in range(1, 41)])],
    ['abs(d)', 'abs(d*10/3-d*3)', 'abs(d*10/3-d*30)'],
    'd*10/3',
    'risposta*3-d*10',
    'Un segnale radio deve coprire \\({{d}}\\) milioni di chilometri fino alla sonda. Quanti secondi impiega, con la luce a \\(3\\cdot 10^8\\) metri al secondo?',
    'La luce copre \\(3\\cdot 10^8\\) metri al secondo, quindi \\({{d}}\\cdot 10^9\\ \\mathrm{m}\\) richiedono \\({{d}}\\cdot 10/3={{risposta|2}}\\) secondi.',
    format='\\({{valore}}\\ \\mathrm{s}\\)',
    distractors=[
        ('d*3', 'Il tempo si ottiene dividendo la distanza per la velocità, senza invertire il rapporto.'),
        ('d*10/3/2', 'Il tragitto è di sola andata, quindi si conta per intero.'),
        ('d*10/3*2', "La domanda riguarda l'andata, senza il ritorno del segnale."),
        ('d*30', 'Un milione di chilometri vale \\(10^9\\) metri, quindi il fattore è dieci.'),
    ],
)

m(
    'pf03-dominio',
    'dominio di validità',
    ['modelli e dominio di validità', 'moto rettilineo uniforme'],
    'media',
    90,
    [vs('vel', [5, 8, 10, 12, 15, 20, 25]), vs('t', [10, 20, 30, 50, 100, 200]), vs('err', [2, 5, 10, 20])],
    ['abs(vel)', 'abs(t)', 'abs(err)', 'abs(vel*t-err)'],
    'vel*t',
    'risposta-vel*t',
    'Un modello di moto uniforme a \\({{vel}}\\) metri al secondo viene usato per \\({{t}}\\) secondi. Quale spostamento prevede?',
    "Il modello uniforme dà \\({{vel}}\\cdot{{t}}={{risposta}}\\) metri, valido finché la velocità resta costante entro l'incertezza dichiarata.",
    choices=[
        ("\\({{risposta}}\\) metri, con la velocità costante per tutto l'intervallo", None),
        (
            '\\({{vel*t/2}}\\) metri, perché la velocità cala a metà',
            "Il modello uniforme tiene la velocità costante per tutto l'intervallo.",
        ),
        (
            '\\({{vel*t*2}}\\) metri, perché la velocità raddoppia',
            'Una velocità che cambia richiede il modello accelerato.',
        ),
        (
            '\\({{vel+t}}\\) metri, sommando velocità e tempo',
            'Una velocità e un tempo si moltiplicano per dare uno spostamento.',
        ),
        (
            '\\({{vel/t|2}}\\) metri, dividendo la velocità per il tempo',
            "Il rapporto fra velocità e tempo darebbe un'accelerazione.",
        ),
    ],
)

m(
    'pf03-limite',
    'limite e derivata',
    ['limite e derivata', 'velocità istantanea'],
    'alta',
    100,
    [vs('k', [2, 3, 4, 5, 6, 7, 8, 9, 10, 12]), vs('t', [1, 2, 3, 4, 5, 6, 7, 8])],
    [
        'abs(k)',
        'abs(t)',
        'abs(2*k*t-k)',
        'abs(2*k*t-t)',
        'abs(k*t*t-2*k*t)',
        'abs(k*t-2*k)',
        'abs(k+t-2*k*t)',
        'abs(k*t*t-k*t)',
        'abs(k*t-k-t)',
        'abs(k*t*t-k-t)',
        'abs(2*k-k-t)',
    ],
    '2*k*t',
    'risposta-2*k*t',
    "Un corpo segue la legge oraria \\(x={{k}}t^2\\), con i metri e i secondi. Quanto vale la sua velocità all'istante \\({{t}}\\) secondi?",
    'La velocità istantanea è la derivata della legge oraria: da \\(x={{k}}t^2\\) discende \\(v=2\\cdot{{k}}t={{risposta}}\\) metri al secondo.',
    format='\\({{valore}}\\ \\mathrm{m/s}\\)',
    distractors=[
        ('k*t*t', 'Quella è la posizione raggiunta, mentre la velocità è la sua derivata.'),
        ('k*t', 'La derivata di \\(t^2\\) porta un fattore due davanti.'),
        ('2*k', 'La derivata conserva il tempo, perché la velocità cresce con esso.'),
        ('k+t', 'La derivata moltiplica il coefficiente per il tempo invece di sommarli.'),
    ],
)

B.scrivi()
print('modelli', len(B.dati['templates']))
