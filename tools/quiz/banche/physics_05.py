# Banca di physics-05 «Traiettorie e lanci» (2.2.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, vs

B = Banca('physics-05', 29, 'Fisica', 'base', 'Traiettorie e lanci · modelli parametrici')
m = B.modello

m(
    'pf05-indipendenza',
    'indipendenza dei moti',
    ['indipendenza dei moti orizzontale e verticale', 'composizione di moti'],
    'base',
    70,
    [
        vs('v0', [4, 5, 6, 8, 10, 12, 15, 20, 24, 25, 30]),
        vs('t', [1, 2, 3, 4, 5, 6]),
        vs('g10', [2, 4, 6, 8, 10, 12, 16, 20]),
    ],
    ['abs(v0)', 'abs(t)', 'abs(g10)', 'abs(v0*t-g10*t*t/2)', 'abs(v0*t-g10*t)', 'abs(v0*t-v0)'],
    'v0*t',
    'risposta-v0*t',
    'Una sonda lanciata in orizzontale a \\({{v0}}\\) metri al secondo cade per \\({{t}}\\) secondi, con gravità \\({{g10}}\\) metri al secondo quadrato. Quanto avanza in orizzontale?',
    'Il moto orizzontale resta uniforme: \\({{v0}}\\cdot{{t}}={{risposta}}\\) metri, perché la gravità agisce soltanto in verticale.',
    format='\\({{valore}}\\ \\mathrm{m}\\)',
    distractors=[
        ('g10*t*t/2', "Quella è la caduta verticale, indipendente dall'avanzamento orizzontale."),
        ('v0*t+g10*t*t/2', 'La gravità agisce in verticale e lascia intatta la velocità orizzontale.'),
        ('v0*t-g10*t*t/2', 'La gravità agisce in verticale e lascia intatta la velocità orizzontale.'),
        ('v0', 'Lo spazio orizzontale cresce con il tempo di volo.'),
    ],
)

m(
    'pf05-lancio-orizzontale',
    'lancio orizzontale',
    ['lancio orizzontale', 'tempo di volo'],
    'media',
    90,
    [
        vs(
            'h', [2, 5, 8, 10, 18, 20, 32, 40, 45, 50, 72, 80, 90, 98, 100, 125, 128, 162, 180, 200, 242, 245, 250, 288]
        ),
        vs('g10', [1, 2, 4, 5, 8, 9, 10, 16, 18, 20, 25]),
    ],
    [
        'abs(h)',
        'abs(g10)',
        'max(0,1-abs(2*h-round(sqrt(2*h/g10))*round(sqrt(2*h/g10))*g10))',
        'abs(sqrt(2*h/g10)-1)',
        'abs(sqrt(2*h/g10)-g10)',
        'abs(sqrt(2*h/g10)-h)',
        'abs(sqrt(2*h/g10)-2*h/g10)',
        'abs(h-g10)',
        'abs(2*h/g10-g10)',
        'abs(2*h/g10-h)',
        'abs(sqrt(2*h/g10)*2-h)',
        'abs(sqrt(2*h/g10)*2-g10)',
        'abs(sqrt(2*h/g10)*2-2*h/g10)',
    ],
    'sqrt(2*h/g10)',
    'risposta*risposta*g10-2*h',
    'Una sonda parte in orizzontale da \\({{h}}\\) metri di quota, con gravità \\({{g10}}\\) metri al secondo quadrato. Dopo quanti secondi tocca il suolo?',
    'Il tempo di caduta vale \\(t=\\sqrt{2h/g}=\\sqrt{2\\cdot{{h}}/{{g10}}}={{risposta}}\\) secondi, indipendente dalla velocità orizzontale.',
    format='\\({{valore}}\\ \\mathrm{s}\\)',
    distractors=[
        ('2*h/g10', 'Il rapporto va estratto sotto radice, perché lo spazio cresce con il quadrato del tempo.'),
        ('sqrt(2*h/g10)*2', 'Il tempo trovato è già quello della caduta intera.'),
        ('h', 'Quella è la quota di partenza, in metri.'),
        ('g10', 'Quello è il valore della gravità, in metri al secondo quadrato.'),
    ],
)

m(
    'pf05-gittata',
    'gittata',
    ['gittata', 'lancio orizzontale'],
    'media',
    90,
    [
        vs('v0', [3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 15, 18, 20, 24, 25, 30]),
        vs('h', [2, 5, 8, 10, 18, 20, 32, 40, 45, 50, 72, 80, 90, 98, 100, 125, 128, 162, 180, 200]),
        vs('g10', [1, 2, 4, 5, 8, 9, 10, 16, 20, 25]),
    ],
    [
        'abs(v0)',
        'abs(h)',
        'abs(g10)',
        'max(0,1-abs(2*h-round(sqrt(2*h/g10))*round(sqrt(2*h/g10))*g10))',
        'abs(v0*sqrt(2*h/g10)-v0)',
        'abs(v0*sqrt(2*h/g10)-h)',
        'abs(sqrt(2*h/g10)-1)',
    ],
    'v0*sqrt(2*h/g10)',
    'risposta*risposta*g10-v0*v0*2*h',
    'Una sonda parte in orizzontale a \\({{v0}}\\) metri al secondo da \\({{h}}\\) metri di quota, con gravità \\({{g10}}\\) metri al secondo quadrato. A quale distanza tocca il suolo?',
    'Il volo dura \\(\\sqrt{2h/g}={{sqrt(2*h/g10)}}\\) secondi e in quel tempo la sonda avanza di \\({{v0}}\\cdot{{sqrt(2*h/g10)}}={{risposta}}\\) metri.',
    format='\\({{valore}}\\ \\mathrm{m}\\)',
    distractors=[
        ('v0*2*h/g10', 'Il tempo di volo sta sotto radice.'),
        ('v0*h/g10', 'Nel tempo di caduta compare un fattore due e la radice.'),
        ('sqrt(2*h/g10)', 'Quello è il tempo di volo, in secondi.'),
        ('v0*sqrt(2*h/g10)*2', 'Il volo dura quanto la caduta, senza raddoppiarlo.'),
    ],
)

m(
    'pf05-traiettoria',
    'equazione della traiettoria',
    ['equazione della traiettoria', 'moto parabolico'],
    'alta',
    100,
    [vs('v0', [2, 4, 5, 10, 20]), vs('g10', [2, 4, 8, 10, 20]), vs('x', [2, 4, 6, 8, 10, 12, 20])],
    ['abs(v0)', 'abs(g10)', 'abs(x)', 'abs(g10*x*x/(2*v0*v0)-x)', 'abs(g10*x*x/(2*v0*v0)-v0)'],
    'g10*x*x/(2*v0*v0)',
    'risposta*2*v0*v0-g10*x*x',
    'Una sonda parte in orizzontale a \\({{v0}}\\) metri al secondo, con gravità \\({{g10}}\\) metri al secondo quadrato. Di quanto è scesa dopo \\({{x}}\\) metri in orizzontale?',
    'Sostituendo \\(t=x/v_0\\) nella caduta si ottiene \\(y=gx^2/(2v_0^2)={{g10}}\\cdot{{x}}^2/(2\\cdot{{v0}}^2)={{risposta|2}}\\) metri.',
    format='\\({{valore|2}}\\ \\mathrm{m}\\)',
    distractors=[
        ('g10*x/(2*v0)', 'Nella traiettoria la distanza orizzontale entra al quadrato.'),
        ('g10*x*x/v0', 'Al denominatore compaiono il due e il quadrato della velocità.'),
        ('g10*x*x/(2*v0)', 'La velocità iniziale entra al quadrato al denominatore.'),
        ('x*x/(2*v0*v0)', 'La gravità moltiplica il numeratore.'),
    ],
)

m(
    'pf05-tempo-volo',
    'tempo di volo obliquo',
    ['tempo di volo', 'moto parabolico', 'angolo di lancio e gittata massima'],
    'media',
    90,
    [vs('v0', [10, 20, 30, 40, 50, 60]), vs('g10', [2, 4, 5, 10, 20]), vs('ang', [30, 90])],
    [
        'abs(v0)',
        'abs(g10)',
        'abs(sin(ang*3.14159265358979/180))-0.01',
        'abs(2*v0*sin(ang*3.14159265358979/180)/g10-v0)',
    ],
    '2*v0*sin(ang*3.14159265358979/180)/g10',
    'risposta*g10-2*v0*sin(ang*3.14159265358979/180)',
    "Una sonda parte a \\({{v0}}\\) metri al secondo con un angolo di \\({{ang}}^\\circ\\) sull'orizzonte, con gravità \\({{g10}}\\) metri al secondo quadrato. Quanto dura il volo fino al suolo?",
    'Il tempo di volo vale \\(t=2v_0\\sin\\theta/g=2\\cdot{{v0}}\\cdot\\sin {{ang}}^\\circ/{{g10}}={{risposta|2}}\\) secondi.',
    format='\\({{valore|2}}\\ \\mathrm{s}\\)',
    distractors=[
        ('v0*sin(ang*3.14159265358979/180)/g10', 'Quello è il tempo di salita, metà del volo.'),
        (
            '2*v0*cos(ang*3.14159265358979/180)/g10',
            'Il tempo di volo dipende dalla componente verticale, cioè dal seno.',
        ),
        ('2*v0/g10', 'Soltanto un lancio verticale userebbe tutta la velocità iniziale.'),
        ('2*v0*sin(ang*3.14159265358979/180)', 'La gravità va al denominatore, perché frena la salita.'),
    ],
)

m(
    'pf05-altezza-max',
    'altezza massima',
    ['altezza massima', 'moto parabolico'],
    'media',
    90,
    [
        vs('v0', [10, 12, 15, 18, 20, 24, 30, 36, 40, 50, 60]),
        vs('g10', [2, 4, 5, 8, 10, 16, 20]),
        vs('ang', [30, 45, 60]),
    ],
    [
        'abs(v0)',
        'abs(g10)',
        'abs(sin(ang*3.14159265358979/180))-0.01',
        'abs(v0*v0*sin(ang*3.14159265358979/180)*sin(ang*3.14159265358979/180)/(2*g10)-v0)',
    ],
    'v0*v0*sin(ang*3.14159265358979/180)*sin(ang*3.14159265358979/180)/(2*g10)',
    'risposta*2*g10-v0*v0*sin(ang*3.14159265358979/180)*sin(ang*3.14159265358979/180)',
    "Una sonda parte a \\({{v0}}\\) metri al secondo con un angolo di \\({{ang}}^\\circ\\) sull'orizzonte, con gravità \\({{g10}}\\) metri al secondo quadrato. Quanto sale al massimo?",
    "L'altezza massima vale \\(h=v_0^2\\sin^2\\theta/(2g)={{risposta|2}}\\) metri, perché conta soltanto la componente verticale.",
    format='\\({{valore|2}}\\ \\mathrm{m}\\)',
    distractors=[
        ('v0*v0/(2*g10)', 'Soltanto un lancio verticale salirebbe con tutta la velocità iniziale.'),
        ('v0*v0*sin(ang*3.14159265358979/180)/(2*g10)', "La componente verticale entra al quadrato nell'altezza."),
        ('v0*sin(ang*3.14159265358979/180)/(2*g10)', 'La velocità entra al quadrato.'),
        (
            'v0*v0*sin(ang*3.14159265358979/180)*sin(ang*3.14159265358979/180)/g10',
            'Il fattore due al denominatore viene dalla velocità che cala fino a zero.',
        ),
    ],
)

m(
    'pf05-gittata-massima',
    'angolo di gittata massima',
    ['angolo di lancio e gittata massima'],
    'media',
    80,
    [vs('v0', [10, 15, 20, 25, 30, 40, 50]), vs('g10', [2, 5, 10, 20])],
    ['abs(v0)', 'abs(g10)', 'abs(v0*v0/g10-v0)', 'abs(v0*v0/g10-45)'],
    'v0*v0/g10',
    'risposta*g10-v0*v0',
    "Una sonda parte a \\({{v0}}\\) metri al secondo con l'angolo di gittata massima, cioè quarantacinque gradi, con gravità \\({{g10}}\\) metri al secondo quadrato. Quanto vale la gittata?",
    'A quarantacinque gradi il seno del doppio angolo vale uno, quindi la gittata vale \\(v_0^2/g={{v0}}^2/{{g10}}={{risposta|2}}\\) metri.',
    format='\\({{valore|2}}\\ \\mathrm{m}\\)',
    distractors=[
        ('v0*v0/(2*g10)', 'A quarantacinque gradi il seno del doppio angolo vale uno, senza dimezzare.'),
        ('v0/g10', 'La velocità iniziale entra al quadrato nella gittata.'),
        ('v0*v0*g10', 'La gravità va al denominatore, perché riduce la gittata.'),
        ('2*v0*v0/g10', 'Il fattore due vale per il tempo di volo, che è già dentro la formula.'),
    ],
)

m(
    'pf05-velocita-traiettoria',
    'velocità lungo la traiettoria',
    ['velocità lungo la traiettoria', 'composizione di moti'],
    'media',
    90,
    [
        vs('vx', [3, 4, 6, 8, 5, 12, 9, 12, 8, 15, 20, 21, 7, 24, 10, 24, 12, 16, 15, 20, 18, 24, 5, 12]),
        vs('vy', [4, 3, 8, 6, 12, 5, 12, 9, 15, 8, 21, 20, 24, 7, 24, 10, 16, 12, 20, 15, 24, 18, 12, 5]),
    ],
    ['abs(vx)', 'abs(vy)', 'max(0,1-abs(vx*vx+vy*vy-round(sqrt(vx*vx+vy*vy))*round(sqrt(vx*vx+vy*vy))))', 'abs(vx-vy)'],
    'sqrt(vx*vx+vy*vy)',
    'risposta*risposta-(vx*vx+vy*vy)',
    'A un certo istante una sonda ha componenti di velocità \\({{vx}}\\) e \\({{vy}}\\) metri al secondo. Quanto vale la sua velocità?',
    'Le due componenti sono perpendicolari: \\(\\sqrt{{{vx}}^2+{{vy}}^2}=\\sqrt{{{vx*vx+vy*vy}}}={{risposta}}\\) metri al secondo.',
    format='\\({{valore}}\\ \\mathrm{m/s}\\)',
    distractors=[
        ('vx+vy', 'Le componenti perpendicolari si compongono in quadratura.'),
        ('abs(vx-vy)', 'La differenza delle componenti non misura la velocità.'),
        ('max(vx,vy)', "La componente maggiore da sola trascura l'altra."),
        ('(vx+vy)/2', 'La media delle componenti non ha relazione con il modulo.'),
    ],
)

m(
    'pf05-periodo',
    'periodo e frequenza',
    ['periodo, frequenza e velocità angolare', 'moto circolare uniforme'],
    'base',
    70,
    [vs('T', [2, 3, 4, 5, 6, 10, 12, 15, 20, 30]), vs('r', [2, 3, 4, 5, 6, 8, 10, 12, 15])],
    ['abs(T-1)', 'abs(r)', 'abs(T-r)', 'abs(60/T-T)', 'max(0,1-abs(60-round(60/T)*T))'],
    '60/T',
    'risposta*T-60',
    'Una centrifuga compie un giro in \\({{T}}\\) secondi. Quanti giri compie in un minuto?',
    'In un minuto stanno \\(60/{{T}}={{risposta}}\\) periodi, perché ogni giro dura \\({{T}}\\) secondi.',
    format='\\({{valore}}\\)',
    distractors=[
        ('T*60', 'Il periodo va al denominatore, perché un giro più lungo riduce il numero di giri.'),
        ('T', 'Quello è il periodo, in secondi.'),
        ('60', 'Soltanto con un giro al secondo si avrebbero sessanta giri al minuto.'),
        ('60/T/2', 'Il minuto vale sessanta secondi, senza dimezzarli.'),
    ],
)

m(
    'pf05-centripeta',
    'accelerazione centripeta',
    ['accelerazione centripeta', 'moto circolare uniforme'],
    'media',
    90,
    [
        vs('vel', [2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 24, 25, 30]),
        vs('r', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 15, 16, 18, 20, 25, 36, 49]),
    ],
    ['abs(vel)', 'abs(r)', 'max(0,1-abs(vel*vel-round(vel*vel/r)*r))', 'abs(vel*vel/r-vel)', 'abs(vel*vel/r-r)'],
    'vel*vel/r',
    'risposta*r-vel*vel',
    'Un rover percorre una curva di raggio \\({{r}}\\) metri a \\({{vel}}\\) metri al secondo. Quanto vale la sua accelerazione centripeta?',
    "L'accelerazione centripeta vale \\(a=v^2/r={{vel}}^2/{{r}}={{risposta}}\\) metri al secondo quadrato.",
    format='\\({{valore}}\\ \\mathrm{m/s^2}\\)',
    distractors=[
        ('vel/r', "La velocità entra al quadrato nell'accelerazione centripeta."),
        ('vel*vel*r', "Il raggio va al denominatore, perché una curva larga riduce l'accelerazione."),
        ('vel*r', 'La formula divide il quadrato della velocità per il raggio.'),
        ('vel*vel/(2*r)', "Il fattore due resta estraneo all'accelerazione centripeta."),
    ],
)

m(
    'pf05-angolare',
    'velocità angolare',
    ['periodo, frequenza e velocità angolare', 'moto circolare uniforme'],
    'media',
    80,
    [vs('r', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), vs('om', [2, 3, 4, 5, 6, 8, 10, 12])],
    [
        'abs(r)',
        'abs(om)',
        'abs(r-om)',
        'abs(r*om-r-om)',
        'abs(r*om-om*om*r)',
        'abs(r*om-r)',
        'abs(r*om-om)',
        'abs(om*om*r-r-om)',
        'abs(om*om*r-r)',
        'abs(om*om*r-om)',
    ],
    'r*om',
    'risposta-r*om',
    'Un braccio lungo \\({{r}}\\) metri ruota a \\({{om}}\\) radianti al secondo. Quanto vale la velocità del suo estremo?',
    'La velocità su una circonferenza vale \\(v=\\omega r={{om}}\\cdot{{r}}={{risposta}}\\) metri al secondo.',
    format='\\({{valore}}\\ \\mathrm{m/s}\\)',
    distractors=[
        ('om*om*r', "Il quadrato della velocità angolare compare nell'accelerazione centripeta."),
        ('r+om', 'Le due grandezze si moltiplicano invece di sommarsi.'),
        ('r', 'Quello è il raggio, in metri.'),
        ('om', 'Quella è la velocità angolare, in radianti al secondo.'),
    ],
)

m(
    'pf05-tangenziale',
    "componenti dell'accelerazione",
    ["componenti tangenziale e normale dell'accelerazione"],
    'alta',
    100,
    [
        vs('at', [3, 4, 6, 8, 5, 12, 9, 12, 8, 15, 20, 21, 7, 24, 10, 24, 12, 16, 15, 20, 18, 24]),
        vs('an', [4, 3, 8, 6, 12, 5, 12, 9, 15, 8, 21, 20, 24, 7, 24, 10, 16, 12, 20, 15, 24, 18]),
    ],
    ['abs(at)', 'abs(an)', 'max(0,1-abs(at*at+an*an-round(sqrt(at*at+an*an))*round(sqrt(at*at+an*an))))', 'abs(at-an)'],
    'sqrt(at*at+an*an)',
    'risposta*risposta-(at*at+an*an)',
    'Un rover in curva ha accelerazione tangenziale \\({{at}}\\) e normale \\({{an}}\\) metri al secondo quadrato. Quanto vale la sua accelerazione?',
    'Le due componenti sono perpendicolari: \\(\\sqrt{{{at}}^2+{{an}}^2}={{risposta}}\\) metri al secondo quadrato.',
    format='\\({{valore}}\\ \\mathrm{m/s^2}\\)',
    distractors=[
        ('at+an', 'Le componenti perpendicolari si compongono in quadratura.'),
        ('abs(at-an)', "La differenza delle componenti non misura l'accelerazione."),
        ('max(at,an)', "La componente maggiore da sola trascura l'altra."),
        ('at*an', 'Le componenti si combinano per somma di quadrati.'),
    ],
)

m(
    'pf05-relativo-lanci',
    'moto relativo nei lanci',
    ['moto relativo nei lanci', 'composizione di moti'],
    'media',
    90,
    [vs('vt', [4, 5, 6, 8, 10, 12, 15, 20]), vs('vl', [3, 4, 5, 6, 8, 9, 10, 12])],
    ['abs(vt)', 'abs(vl)', 'abs(vt-vl)', 'abs(vt+vl-(vt-vl))', 'abs(vt*vl-(vt+vl))'],
    'vt+vl',
    'risposta-(vt+vl)',
    'Da un rover che avanza a \\({{vt}}\\) metri al secondo si lancia un oggetto in avanti a \\({{vl}}\\) metri al secondo rispetto al rover. Quanto vale la velocità iniziale rispetto al suolo?',
    'Chi sta a terra somma la velocità del veicolo a quella del lancio: \\({{vt}}+{{vl}}={{risposta}}\\) metri al secondo.',
    format='\\({{valore}}\\ \\mathrm{m/s}\\)',
    distractors=[
        ('vt-vl', "La differenza vale quando il lancio è all'indietro."),
        ('vl', 'Quella è la velocità rispetto al rover, che a sua volta si muove.'),
        ('vt', 'Quella è la velocità del rover, senza il lancio.'),
        ('vt*vl', 'Le velocità si compongono per somma invece che per prodotto.'),
    ],
)

m(
    'pf05-resistenza',
    "resistenza dell'aria",
    ["resistenza dell'aria nelle traiettorie", 'limiti delle idealizzazioni cinematiche'],
    'media',
    90,
    [vs('G', [40, 50, 60, 80, 100, 120, 150, 200]), vs('perdita', [10, 15, 20, 25, 30, 40])],
    [
        'abs(G)',
        'abs(perdita)',
        'abs(G*(100-perdita)/100-G)',
        'max(0,1-abs(G*(100-perdita)-round(G*(100-perdita)/100)*100))',
    ],
    'G*(100-perdita)/100',
    'risposta*100-G*(100-perdita)',
    "Un lancio che nel vuoto arriverebbe a \\({{G}}\\) metri perde il \\({{perdita}}\\) per cento di gittata per la resistenza dell'aria. Quanto vale la gittata reale?",
    'La resistenza toglie il \\({{perdita}}\\) per cento: resta \\({{G}}\\cdot(100-{{perdita}})/100={{risposta}}\\) metri.',
    format='\\({{valore}}\\ \\mathrm{m}\\)',
    distractors=[
        ('G*perdita/100', 'Quella è la parte perduta, mentre la domanda chiede quanto resta.'),
        ('G*(100+perdita)/100', 'La resistenza accorcia il volo invece di allungarlo.'),
        ('G-perdita', 'La perdita vale una percentuale della gittata invece di un numero di metri.'),
        ('G', 'Quella è la gittata nel vuoto, senza resistenza.'),
    ],
)

m(
    'pf05-sensibilita',
    'sensibilità della gittata',
    ['incertezza e sensibilità della gittata'],
    'alta',
    100,
    [
        vs('G', [40, 50, 60, 70, 80, 90, 100, 120, 125, 140, 150, 160, 175, 180, 200, 225, 240, 250]),
        vs('err', [1, 2, 3, 4, 5, 6, 8, 10]),
    ],
    ['abs(G)', 'abs(err)', 'abs(2*G*err/100-G)', 'max(0,1-abs(2*G*err-round(2*G*err/100)*100))'],
    '2*G*err/100',
    'risposta*100-2*G*err',
    'La gittata di un lancio vale \\({{G}}\\) metri e la velocità iniziale è nota al \\({{err}}\\) per cento. Con quale incertezza si conosce la gittata, in metri?',
    'La gittata cresce con il quadrato della velocità, quindi un errore relativo si raddoppia: \\(2\\cdot{{err}}\\) per cento di \\({{G}}\\) vale \\({{risposta}}\\) metri.',
    format='\\({{valore}}\\ \\mathrm{m}\\)',
    distractors=[
        ('G*err/100', "La gittata dipende dal quadrato della velocità, quindi l'errore relativo raddoppia."),
        ('G*err/200', "L'esponente due moltiplica l'errore relativo invece di dimezzarlo."),
        ('4*G*err/100', "L'esponente della velocità nella gittata vale due."),
        ('err', "Quella è l'incertezza relativa in percento, mentre la domanda chiede i metri."),
    ],
)

m(
    'pf05-idealizzazioni',
    'limiti delle idealizzazioni',
    ['limiti delle idealizzazioni cinematiche', "resistenza dell'aria nelle traiettorie"],
    'media',
    90,
    [
        vs('G', [50, 60, 70, 80, 90, 100, 110, 120, 125, 140, 150, 160, 175, 180, 200, 220, 240, 250, 300]),
        vs('scarto', [4, 5, 6, 8, 10, 12, 15, 20, 24, 25, 30, 35, 40]),
    ],
    ['abs(G)', 'abs(scarto)', 'max(0,1-abs(G*scarto-round(G*scarto/100)*100))', 'abs(G*scarto/100-scarto)'],
    'G*scarto/100',
    'risposta*100-G*scarto',
    'Un modello senza resistenza prevede \\({{G}}\\) metri di gittata e la misura si discosta del \\({{scarto}}\\) per cento. Di quanti metri è lo scarto?',
    'Lo scarto fra modello e misura vale il \\({{scarto}}\\) per cento di \\({{G}}\\), cioè \\({{risposta}}\\) metri: il modello ideale trascura la resistenza.',
    format='\\({{valore}}\\ \\mathrm{m}\\)',
    distractors=[
        ('G*scarto', 'La percentuale va divisa per cento.'),
        ('scarto', 'Quella è la percentuale, mentre la domanda chiede i metri.'),
        ('G-scarto', 'Lo scarto vale una frazione della gittata invece di un numero di metri da sottrarre.'),
        ('G*scarto/1000', 'Una percentuale si ottiene dividendo per cento.'),
    ],
)

m(
    'pf05-composizione',
    'composizione di moti',
    ['composizione di moti', 'indipendenza dei moti orizzontale e verticale'],
    'base',
    80,
    [vs('vx', [3, 4, 5, 6, 8, 10, 12, 15]), vs('t', [2, 3, 4, 5, 6]), vs('g10', [2, 4, 10, 20])],
    ['abs(vx)', 'abs(t)', 'abs(g10)', 'abs(g10*t*t/2-vx*t)', 'abs(g10*t*t/2-g10*t)', 'abs(g10*t*t/2-vx)'],
    'g10*t*t/2',
    'risposta*2-g10*t*t',
    'Una sonda lanciata in orizzontale a \\({{vx}}\\) metri al secondo vola per \\({{t}}\\) secondi, con gravità \\({{g10}}\\) metri al secondo quadrato. Di quanto scende?',
    'La caduta verticale segue la propria legge: \\({{g10}}\\cdot{{t}}^2/2={{risposta}}\\) metri, qualunque sia la velocità orizzontale.',
    format='\\({{valore}}\\ \\mathrm{m}\\)',
    distractors=[
        ('vx*t', "Quello è l'avanzamento orizzontale, indipendente dalla caduta."),
        ('g10*t*t', 'La legge della caduta porta un mezzo davanti.'),
        ('g10*t', 'Quella è la velocità verticale raggiunta, in metri al secondo.'),
        ('vx*t+g10*t*t/2', 'Le due direzioni restano separate, quindi non si sommano.'),
    ],
)

B.scrivi()
print('modelli', len(B.dati['templates']))
