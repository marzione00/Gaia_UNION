# Banca di physics-02 «Vettori e sistemi di riferimento» (2.2.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, v, vs

B = Banca('physics-02', 26, 'Fisica', 'base', 'Vettori e sistemi di riferimento · modelli parametrici')
m = B.modello

# Terne pitagoriche, per avere moduli interi.
TERNE = [
    (a, b) for a in range(3, 61) for b in range(a + 1, 61) if int(round((a * a + b * b) ** 0.5)) ** 2 == a * a + b * b
]
AX = [t[0] for t in TERNE] + [t[1] for t in TERNE]
AY = [t[1] for t in TERNE] + [t[0] for t in TERNE]

m(
    'pf02-modulo',
    'modulo di un vettore',
    ['modulo, direzione e verso', 'componenti cartesiane'],
    'base',
    70,
    [vs('a', AX), vs('b', AY)],
    ['abs(a)', 'abs(b)', 'max(0,1-abs(a*a+b*b-round(sqrt(a*a+b*b))*round(sqrt(a*a+b*b))))', 'abs(a-b)'],
    'sqrt(a*a+b*b)',
    'risposta*risposta-(a*a+b*b)',
    'Un vettore ha componenti \\(({{a}};{{b}})\\). Quanto vale il suo modulo?',
    'Il modulo vale \\(\\sqrt{{{a}}^2+{{b}}^2}=\\sqrt{{{a*a+b*b}}}={{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('a+b', 'La somma delle componenti sopravvaluta il modulo, che segue il teorema di Pitagora.'),
        (
            'abs(a-b)',
            'La differenza delle componenti descrive uno sbilanciamento, mentre il modulo le combina in quadratura.',
        ),
        ('max(a,b)', "La componente maggiore da sola trascura il contributo dell'altra."),
        ('(a+b)/2', 'La media delle componenti non ha relazione con la lunghezza del vettore.'),
    ],
)

m(
    'pf02-componenti',
    'componenti da modulo e angolo',
    ['componenti cartesiane', 'coordinate polari e angoli di rotta', 'trigonometria e radianti'],
    'media',
    80,
    [vs('r', [10, 20, 30, 40, 50, 60, 80, 100, 120, 150]), vs('ang', [30, 60, 120, 150, 210, 240, 300, 330])],
    ['abs(r)', 'abs(ang)', 'abs(cos(ang*3.14159265358979/180))-0.001'],
    'r*cos(ang*3.14159265358979/180)',
    'risposta-r*cos(ang*3.14159265358979/180)',
    "Un vettore ha modulo \\({{r}}\\) e forma un angolo di \\({{ang}}^\\circ\\) con l'asse delle ascisse. Quanto vale la sua componente lungo quell'asse?",
    'La componente orizzontale vale \\(r\\cos\\theta={{r}}\\cos {{ang}}^\\circ={{risposta|2}}\\).',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('r*sin(ang*3.14159265358979/180)', "Il seno dà la componente perpendicolare all'asse delle ascisse."),
        (
            'r*tan(ang*3.14159265358979/180)',
            'La tangente è il rapporto fra le due componenti, mentre qui serve una sola.',
        ),
        ('r*cos(ang*3.14159265358979/180)/2', 'Il fattore due resta estraneo alla proiezione di un vettore.'),
        ('r*cos(ang*3.14159265358979/180)*2', 'La proiezione vale al massimo quanto il modulo.'),
    ],
)

m(
    'pf02-somma',
    'somma di vettori',
    ['somma e differenza di vettori', 'componenti cartesiane'],
    'base',
    70,
    [v('ax', -9, 9), v('ay', -9, 9), v('bx', -9, 9), v('by', -9, 9)],
    ['abs(ax+bx)', 'abs(ay+by)', 'abs(ax)', 'abs(bx)', 'abs(ax+bx-(ay+by))', 'abs(ax-bx)'],
    'ax+bx',
    'risposta-(ax+bx)',
    'Due vettori valgono \\(({{ax}};{{ay}})\\) e \\(({{bx}};{{by}})\\). Quanto vale la prima componente della loro somma?',
    'Le componenti si sommano una per una: \\({{ax}}{{sign(bx)}}={{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('ax-bx', 'La sottrazione appartiene alla differenza dei due vettori.'),
        ('ay+by', 'Quella è la seconda componente della somma.'),
        ('ax*bx', 'Le componenti di una somma si sommano invece di moltiplicarsi.'),
        ('ax+by', 'Ogni componente si somma con quella dello stesso asse.'),
    ],
)

m(
    'pf02-scalare',
    'prodotto scalare',
    ['prodotto scalare', 'invarianza del modulo e del prodotto scalare'],
    'media',
    80,
    [v('ax', -9, 9), v('ay', -9, 9), v('bx', -9, 9), v('by', -9, 9)],
    ['abs(ax*bx+ay*by)', 'abs(ax)', 'abs(by)', 'abs(ax*bx-ay*by)', 'abs(ax*bx+ay*by-(ax*by+ay*bx))'],
    'ax*bx+ay*by',
    'risposta-(ax*bx+ay*by)',
    'Quanto vale il prodotto scalare fra \\(({{ax}};{{ay}})\\) e \\(({{bx}};{{by}})\\)?',
    'Il prodotto scalare somma i prodotti delle componenti omologhe: \\(({{ax}})({{bx}})+({{ay}})({{by}})={{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('ax*by+ay*bx', 'I prodotti vanno presi fra componenti dello stesso asse.'),
        ('ax*bx-ay*by', 'Il prodotto scalare somma i due contributi.'),
        ('ax*by-ay*bx', 'Quella combinazione dà la componente del prodotto vettoriale.'),
        ('(ax+ay)*(bx+by)', 'Il prodotto delle somme aggiunge termini misti estranei al prodotto scalare.'),
    ],
)

m(
    'pf02-vettoriale',
    'prodotto vettoriale',
    ['prodotto vettoriale'],
    'media',
    80,
    [v('ax', -9, 9), v('ay', -9, 9), v('bx', -9, 9), v('by', -9, 9)],
    ['abs(ax*by-ay*bx)', 'abs(ax)', 'abs(by)', 'abs(ax*by-ay*bx-(ax*bx+ay*by))', 'abs(ax*by+ay*bx-(ax*by-ay*bx))'],
    'ax*by-ay*bx',
    'risposta-(ax*by-ay*bx)',
    'Due vettori del piano valgono \\(({{ax}};{{ay}})\\) e \\(({{bx}};{{by}})\\). Quanto vale la componente del loro prodotto vettoriale perpendicolare al piano?',
    'Nel piano il prodotto vettoriale ha una sola componente: \\(({{ax}})({{by}})-({{ay}})({{bx}})={{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('ay*bx-ax*by', "Il verso del prodotto vettoriale segue l'ordine dei fattori."),
        ('ax*bx+ay*by', 'Quella somma è il prodotto scalare.'),
        ('ax*by+ay*bx', 'I due termini entrano con segni opposti.'),
        ('ax*bx-ay*by', 'I prodotti incrociati sono quelli fra assi diversi.'),
    ],
)

m(
    'pf02-versore',
    'versori',
    ['versori e prodotto per uno scalare', 'modulo, direzione e verso'],
    'base',
    70,
    [vs('a', AX), vs('b', AY), v('k', 2, 9)],
    [
        'abs(a)',
        'abs(b)',
        'max(0,1-abs(a*a+b*b-round(sqrt(a*a+b*b))*round(sqrt(a*a+b*b))))',
        'abs(k-1)',
        'abs(k-round(sqrt(a*a+b*b)))',
        'abs(k*k-k*round(sqrt(a*a+b*b)))',
    ],
    'k',
    'risposta-k',
    'Un vettore di componenti \\(({{a}};{{b}})\\) viene ridotto al proprio versore e poi moltiplicato per \\({{k}}\\). Quanto vale il modulo del risultato?',
    'Il versore ha modulo uno, quindi moltiplicandolo per \\({{k}}\\) si ottiene un vettore di modulo \\({{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('k*round(sqrt(a*a+b*b))', 'Ridurre al versore cancella il modulo di partenza.'),
        ('round(sqrt(a*a+b*b))', 'Il fattore di scala moltiplica il versore, che ha modulo uno.'),
        ('k+round(sqrt(a*a+b*b))', 'Il modulo di partenza esce dal conto quando si passa al versore.'),
        ('k*k', 'Il fattore di scala entra una volta sola.'),
    ],
)

m(
    'pf02-momento',
    'momento di una forza',
    ['momento di una forza', 'prodotto vettoriale'],
    'media',
    80,
    [
        vs('F', [10, 15, 20, 25, 30, 40, 50, 60, 80, 100]),
        vs('d', [20, 25, 30, 40, 50, 60, 75, 80]),
        vs('ang', [30, 90, 150]),
    ],
    ['abs(F)', 'abs(d)', 'abs(sin(ang*3.14159265358979/180))-0.01'],
    'F*d*sin(ang*3.14159265358979/180)/100',
    'risposta*100-F*d*sin(ang*3.14159265358979/180)',
    'Una forza di \\({{F}}\\) newton agisce a \\({{d}}\\) centimetri dal perno, con un angolo di \\({{ang}}^\\circ\\) rispetto al braccio. Quanto vale il momento, in newton metro?',
    'Il momento vale \\(M=Fd\\sin\\theta={{F}}\\cdot{{d/100|2}}\\ \\mathrm{m}\\cdot\\sin {{ang}}^\\circ={{risposta|2}}\\) newton metro.',
    format='\\({{valore|2}}\\ \\mathrm{N\\,m}\\)',
    distractors=[
        ('F*d/100', 'Soltanto la componente perpendicolare della forza fa ruotare il corpo.'),
        (
            'F*d*cos(ang*3.14159265358979/180)/100',
            'Il coseno dà la componente lungo il braccio, che spinge senza far ruotare.',
        ),
        ('F*d*sin(ang*3.14159265358979/180)', 'I centimetri vanno portati in metri prima del conto.'),
        ('F*sin(ang*3.14159265358979/180)/100', 'Il braccio moltiplica la forza nel momento.'),
    ],
)

m(
    'pf02-equilibrio',
    'equilibrio di forze',
    ['equilibrio di forze', 'somma e differenza di vettori'],
    'base',
    70,
    [v('fx', -40, 40, 4), v('fy', -40, 40, 4), v('gx', -40, 40, 4), v('gy', -40, 40, 4)],
    ['abs(fx+gx)', 'abs(fy+gy)', 'abs(fx)', 'abs(gy)', 'abs(fx+gx-(fy+gy))'],
    '0-(fx+gx)',
    'risposta+(fx+gx)',
    'Su un corpo in equilibrio agiscono \\(({{fx}};{{fy}})\\) e \\(({{gx}};{{gy}})\\) newton, più una terza forza. Quanto vale la prima componente della terza forza?',
    'La terza forza annulla la somma delle prime due: la sua prima componente vale \\(-({{fx}}{{sign(gx)}})={{risposta}}\\).',
    format='\\({{valore}}\\ \\mathrm{N}\\)',
    distractors=[
        ('fx+gx', 'La terza forza deve annullare la somma, quindi ne cambia il segno.'),
        ('0-(fy+gy)', 'Quella è la seconda componente della forza equilibrante.'),
        ('0-fx', "L'equilibrio riguarda la somma di tutte le forze, quindi entrambe pesano."),
        ('fx-gx', "La differenza delle due forze non ha ruolo nell'equilibrio."),
    ],
)

m(
    'pf02-spostamento',
    'spostamento e distanza',
    ['spostamento e distanza percorsa', 'navigazione stimata'],
    'base',
    70,
    [vs('a', AX), vs('b', AY)],
    ['abs(a)', 'abs(b)', 'max(0,1-abs(a*a+b*b-round(sqrt(a*a+b*b))*round(sqrt(a*a+b*b))))', 'abs(a-b)'],
    'sqrt(a*a+b*b)',
    'risposta*risposta-(a*a+b*b)',
    'Un rover percorre \\({{a}}\\) chilometri verso est e poi \\({{b}}\\) verso nord. Quanto vale il modulo del suo spostamento, in chilometri?',
    'Lo spostamento è il segmento che unisce partenza e arrivo: \\(\\sqrt{{{a}}^2+{{b}}^2}={{risposta}}\\) chilometri, meno dei \\({{a+b}}\\) percorsi.',
    format='\\({{valore}}\\ \\mathrm{km}\\)',
    distractors=[
        ('a+b', 'La somma dei due tratti è la distanza percorsa, mentre lo spostamento taglia in diagonale.'),
        ('abs(a-b)', 'La differenza dei due tratti non misura la diagonale del rettangolo.'),
        ('max(a,b)', "Il tratto maggiore da solo trascura l'altro."),
        ('(a+b)/2', 'La media dei due tratti non ha relazione con la diagonale.'),
    ],
)

m(
    'pf02-velocita-relativa',
    'velocità relativa',
    ['velocità relativa', 'sistemi di riferimento'],
    'media',
    80,
    [vs('a', AX), vs('b', AY)],
    ['abs(a)', 'abs(b)', 'max(0,1-abs(a*a+b*b-round(sqrt(a*a+b*b))*round(sqrt(a*a+b*b))))', 'abs(a-b)'],
    'sqrt(a*a+b*b)',
    'risposta*risposta-(a*a+b*b)',
    "Una navetta vola a \\({{a}}\\) metri al secondo rispetto all'aria, che a sua volta si muove a \\({{b}}\\) metri al secondo in direzione perpendicolare. Quanto vale la velocità rispetto al suolo?",
    'Le due velocità sono perpendicolari, quindi si compongono in quadratura: \\(\\sqrt{{{a}}^2+{{b}}^2}={{risposta}}\\) metri al secondo.',
    format='\\({{valore}}\\ \\mathrm{m/s}\\)',
    distractors=[
        ('a+b', 'Le due velocità si sommerebbero così se avessero la stessa direzione.'),
        ('abs(a-b)', 'La differenza vale per velocità opposte, mentre qui sono perpendicolari.'),
        ('max(a,b)', "La maggiore delle due trascura il contributo dell'altra."),
        ('(a+b)/2', 'La media delle due velocità non compone alcun moto.'),
    ],
)

m(
    'pf02-rotazione',
    'cambio di assi',
    ['cambio di assi e rotazioni', 'invarianza del modulo e del prodotto scalare'],
    'alta',
    90,
    [vs('a', AX), vs('b', AY), vs('ang', [15, 30, 45, 60, 75, 90])],
    ['abs(a)', 'abs(b)', 'max(0,1-abs(a*a+b*b-round(sqrt(a*a+b*b))*round(sqrt(a*a+b*b))))', 'abs(ang)'],
    'sqrt(a*a+b*b)',
    'risposta*risposta-(a*a+b*b)',
    'Un vettore di componenti \\(({{a}};{{b}})\\) viene riscritto in assi ruotati di \\({{ang}}^\\circ\\). Quanto vale il suo modulo nei nuovi assi?',
    'Una rotazione degli assi cambia le componenti e lascia il modulo: resta \\(\\sqrt{{{a}}^2+{{b}}^2}={{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('a', 'Le singole componenti cambiano con la rotazione, mentre il modulo resta.'),
        ('b', 'Le singole componenti cambiano con la rotazione, mentre il modulo resta.'),
        ('a+b', 'La somma delle componenti cambia con gli assi e sopravvaluta il modulo.'),
        ('abs(a-b)', 'La differenza delle componenti cambia con gli assi e sottovaluta il modulo.'),
    ],
    avanzato=True,
)

m(
    'pf02-obliqua',
    'scomposizione obliqua',
    ['scomposizione lungo direzioni oblique', 'trigonometria e radianti'],
    'media',
    90,
    [vs('P', [20, 40, 50, 60, 80, 100, 120, 150, 200]), vs('ang', [15, 30, 45, 60, 75])],
    ['abs(P)', 'abs(sin(ang*3.14159265358979/180))-0.01'],
    'P*sin(ang*3.14159265358979/180)',
    'risposta-P*sin(ang*3.14159265358979/180)',
    'Un corpo di peso \\({{P}}\\) newton sta su un piano inclinato di \\({{ang}}^\\circ\\). Quanto vale la componente del peso parallela al piano?',
    'La componente lungo il piano vale \\(P\\sin\\theta={{P}}\\cdot\\sin {{ang}}^\\circ={{risposta|2}}\\) newton.',
    format='\\({{valore|2}}\\ \\mathrm{N}\\)',
    distractors=[
        ('P*cos(ang*3.14159265358979/180)', 'Il coseno dà la componente premuta contro il piano.'),
        ('P*tan(ang*3.14159265358979/180)', 'La tangente è il rapporto fra le due componenti.'),
        ('P', 'Soltanto su un piano verticale il peso scivolerebbe per intero.'),
        ('P/sin(ang*3.14159265358979/180)', 'La proiezione riduce il peso invece di aumentarlo.'),
    ],
)

m(
    'pf02-scalari-vettori',
    'scalari e vettori',
    ['grandezze scalari e grandezze vettoriali'],
    'base',
    70,
    [vs('T', [12, 18, 24, 36, 48]), vs('d', [3, 5, 8, 12, 15]), vs('t', [2, 4, 6, 10])],
    ['abs(T)', 'abs(d)', 'abs(t-1)'],
    'd',
    'risposta-d',
    'Durante una traversata si registrano una temperatura di \\({{T}}\\) gradi, uno spostamento di \\({{d}}\\) chilometri verso nord e una durata di \\({{t}}\\) ore. Quale delle tre è una grandezza vettoriale?',
    'La temperatura è uno scalare, mentre lo spostamento di \\({{d}}\\) chilometri porta con sé una direzione e un verso.',
    choices=[
        ('lo spostamento di \\({{d}}\\) chilometri verso nord', None),
        (
            'la temperatura di \\({{T}}\\) gradi',
            'La temperatura si descrive con un numero e la sua unità, senza alcuna direzione.',
        ),
        (
            'la durata di \\({{t}}\\) ore',
            'Il tempo trascorso si descrive con un numero e la sua unità, senza alcuna direzione.',
        ),
        (
            "tutte e tre, perché hanno un'unità di misura",
            "Avere un'unità di misura accomuna scalari e vettori, mentre la direzione distingue.",
        ),
        (
            'nessuna, perché nessuna ha un segno',
            'Il segno distingue i versi su una retta, mentre un vettore porta una direzione nello spazio.',
        ),
    ],
)

m(
    'pf02-lorentz',
    'forza di Lorentz',
    ['campo magnetico e forza di Lorentz', 'prodotto vettoriale'],
    'alta',
    100,
    [
        vs('q', [1, 2, 3, 4, 5, 6, 8, 10]),
        vs('vel', [100, 200, 250, 400, 500, 800, 1000]),
        vs('Bm', [2, 4, 5, 8, 10, 20, 25]),
        vs('ang', [30, 90, 150]),
    ],
    ['abs(q)', 'abs(vel)', 'abs(Bm)', 'abs(sin(ang*3.14159265358979/180))-0.01'],
    'q*vel*Bm*sin(ang*3.14159265358979/180)/1000',
    'risposta*1000-q*vel*Bm*sin(ang*3.14159265358979/180)',
    'Una carica di \\({{q}}\\) millicoulomb viaggia a \\({{vel}}\\) metri al secondo in un campo di \\({{Bm}}\\) tesla, con un angolo di \\({{ang}}^\\circ\\) fra velocità e campo. Quanto vale la forza magnetica, in newton?',
    'La forza vale \\(F=qvB\\sin\\theta={{q}}\\cdot 10^{-3}\\ \\mathrm{C}\\cdot{{vel}}\\ \\mathrm{m/s}\\cdot{{Bm}}\\ \\mathrm{T}\\cdot\\sin {{ang}}^\\circ={{risposta|2}}\\) newton.',
    format='\\({{valore|2}}\\ \\mathrm{N}\\)',
    distractors=[
        ('q*vel*Bm/1000', 'Soltanto la componente della velocità perpendicolare al campo genera forza.'),
        (
            'q*vel*Bm*cos(ang*3.14159265358979/180)/1000',
            'Il coseno annullerebbe la forza quando velocità e campo sono perpendicolari.',
        ),
        ('q*vel*Bm*sin(ang*3.14159265358979/180)', 'I millicoulomb vanno portati in coulomb prima del conto.'),
        (
            'q*Bm*sin(ang*3.14159265358979/180)/1000',
            'La velocità entra nel prodotto, perché una carica ferma non sente forza magnetica.',
        ),
    ],
)

m(
    'pf02-radianti',
    'radianti',
    ['trigonometria e radianti'],
    'base',
    60,
    [
        vs(
            'g',
            [
                10,
                15,
                20,
                24,
                30,
                36,
                40,
                45,
                50,
                60,
                72,
                75,
                80,
                90,
                100,
                108,
                120,
                135,
                140,
                144,
                150,
                160,
                200,
                210,
                225,
                240,
                270,
                300,
                315,
                330,
                350,
                360,
            ],
        )
    ],
    ['abs(g)', 'abs(g-180)'],
    'g*3.14159265358979/180',
    'risposta*180-g*3.14159265358979',
    'Quanto vale \\({{g}}^\\circ\\) in radianti?',
    'Mezzo giro vale \\(\\pi\\) radianti, quindi \\({{g}}^\\circ={{g}}\\pi/180={{risposta|3}}\\) radianti.',
    format='\\({{valore|3}}\\ \\mathrm{rad}\\)',
    distractors=[
        ('g*180/3.14159265358979', 'Quel conto riporta i radianti in gradi, nel verso opposto.'),
        ('g/180', 'Il fattore \\(\\pi\\) accompagna la conversione in radianti.'),
        ('g*3.14159265358979/360', 'Mezzo giro vale \\(\\pi\\), quindi al denominatore sta centottanta.'),
        ('g*2*3.14159265358979/180', "Il fattore due raddoppierebbe l'angolo."),
    ],
)

m(
    'pf02-rotta',
    'angoli di rotta',
    ['coordinate polari e angoli di rotta', 'navigazione stimata'],
    'media',
    80,
    [vs('r', [10, 20, 25, 40, 50, 60, 80, 100]), vs('rotta', [30, 60, 120, 150, 210, 240, 300, 330])],
    ['abs(r)', 'abs(rotta)', 'abs(cos(rotta*3.14159265358979/180))-0.001'],
    'r*cos(rotta*3.14159265358979/180)',
    'risposta-r*cos(rotta*3.14159265358979/180)',
    'Un rover percorre \\({{r}}\\) chilometri con rotta \\({{rotta}}^\\circ\\), misurata dal nord in senso orario. Di quanto si sposta verso nord?',
    'La rotta si misura dal nord in senso orario, quindi lo spostamento verso nord vale \\(r\\cos\\theta={{r}}\\cos {{rotta}}^\\circ={{risposta|2}}\\) chilometri.',
    format='\\({{valore|2}}\\ \\mathrm{km}\\)',
    distractors=[
        ('r*sin(rotta*3.14159265358979/180)', 'Il seno della rotta dà lo spostamento verso est.'),
        ('r', 'Soltanto con rotta zero tutto lo spostamento andrebbe a nord.'),
        ('r*cos(rotta*3.14159265358979/180)/2', 'La proiezione non va dimezzata.'),
        ('r*tan(rotta*3.14159265358979/180)', 'La tangente è il rapporto fra le due proiezioni.'),
    ],
)

m(
    'pf02-incertezza-vettore',
    'incertezza di un vettore',
    ['incertezza delle misure vettoriali', 'componenti cartesiane'],
    'alta',
    90,
    [vs('ua', [3, 4, 6, 8, 12, 5, 9]), vs('ub', [4, 3, 8, 6, 5, 12, 16])],
    ['abs(ua)', 'abs(ub)', 'abs(ua-ub)'],
    'sqrt((ua*ua+ub*ub)/2)',
    '2*risposta*risposta-(ua*ua+ub*ub)',
    'Le due componenti di uno spostamento sono note con incertezze di \\({{ua}}\\) e \\({{ub}}\\) metri. Con quale incertezza si conosce il modulo, quando le due componenti sono uguali fra loro?',
    'Con componenti uguali ogni incertezza entra nel modulo proiettata sulla direzione del vettore, cioè divisa per \\(\\sqrt{2}\\); poi i due contributi si combinano in quadratura: \\(\\sqrt{\\dfrac{{{ua}}^2+{{ub}}^2}{2}}={{risposta|2}}\\) metri.',
    format='\\({{valore|2}}\\ \\mathrm{m}\\)',
    distractors=[
        (
            'ua+ub',
            'La somma diretta vale per il caso peggiore, mentre componenti indipendenti si combinano in quadratura.',
        ),
        (
            'sqrt(ua*ua+ub*ub)',
            'Quella combinazione vale per la somma delle componenti, mentre nel modulo ogni incertezza entra proiettata sulla direzione del vettore.',
        ),
        ('abs(ua-ub)', "La differenza sottostima l'incertezza, che cresce combinando due misure."),
        ('max(ua,ub)', "La maggiore delle due trascura il contributo dell'altra."),
    ],
)

m(
    'pf02-riferimento',
    'sistemi di riferimento',
    ['sistemi di riferimento', 'velocità relativa'],
    'media',
    80,
    [vs('vt', [4, 6, 8, 10, 12, 15, 20]), vs('vp', [1, 2, 3, 5, 6])],
    ['abs(vt)', 'abs(vp)', 'abs(vt-vp)', 'abs(vt-2*vp)'],
    'vt+vp',
    'risposta-(vt+vp)',
    'Un nastro trasportatore scorre a \\({{vt}}\\) metri al secondo e un tecnico ci cammina sopra a \\({{vp}}\\) metri al secondo nello stesso verso. Quanto vale la sua velocità rispetto al suolo?',
    'Chi sta a terra vede la somma delle due velocità: \\({{vt}}+{{vp}}={{risposta}}\\) metri al secondo.',
    format='\\({{valore}}\\ \\mathrm{m/s}\\)',
    distractors=[
        ('vt-vp', 'La differenza vale quando il tecnico cammina nel verso opposto.'),
        ('vp', 'Quella è la velocità rispetto al nastro, che a sua volta si muove.'),
        ('vt', 'Quella è la velocità del nastro, senza il passo del tecnico.'),
        ('vt*vp', 'Le velocità si compongono per somma invece che per prodotto.'),
    ],
)

m(
    'pf02-stimata',
    'navigazione stimata',
    ['navigazione stimata', 'somma e differenza di vettori'],
    'alta',
    100,
    [vs('d1', [12, 16, 20, 24, 30, 36, 40]), vs('d2', [9, 15, 21, 27, 33, 45]), vs('t', [2, 3, 4, 5, 6])],
    ['abs(d1)', 'abs(d2)', 'abs(t-1)', 'abs(d1-d2)'],
    '(d1+d2)/t',
    'risposta*t-(d1+d2)',
    "Un rover percorre \\({{d1}}\\) chilometri verso est e poi \\({{d2}}\\) verso nord, in \\({{t}}\\) ore. Quanto vale la sua velocità media lungo il percorso, in chilometri all'ora?",
    "La distanza percorsa vale \\({{d1}}+{{d2}}={{d1+d2}}\\) chilometri e il tempo \\({{t}}\\) ore, quindi la velocità media vale \\({{risposta|2}}\\) chilometri all'ora.",
    format='\\({{valore|2}}\\ \\mathrm{km/h}\\)',
    distractors=[
        (
            'sqrt(d1*d1+d2*d2)/t',
            'Quel conto usa lo spostamento, mentre la velocità media lungo il percorso usa la distanza percorsa.',
        ),
        ('(d1+d2)*t', 'Il tempo va al denominatore, perché una velocità è una distanza divisa per un tempo.'),
        ('d1/t', 'Il percorso comprende entrambi i tratti.'),
        ('(d1+d2)/(2*t)', 'Il tempo totale è già quello dichiarato, senza raddoppiarlo.'),
    ],
)

B.scrivi()
print('modelli', len(B.dati['templates']))
