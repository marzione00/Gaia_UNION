# Banca di physics-21 «Carica, campo elettrico e legge di Gauss» (2.2.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('physics-21')
k = lambda *p: cerca(C, *p)

B = Banca('physics-21', 45, 'Fisica', 'base', 'Carica, campo elettrico e legge di Gauss · modelli parametrici')
m = B.modello

m(
    'pf21-conservazione-carica',
    'conservazione della carica',
    [k('conservazione')],
    'base',
    80,
    [v('q1', -20, 20, 2), v('q2', -20, 20, 2)],
    [
        'abs(q1)',
        'abs(q2)',
        'abs(q1+q2)',
        'abs(q1-q2)',
        'max(0,1-abs(q1+q2-round((q1+q2)/2)*2))',
        'abs((q1+q2)/2-q1)',
        'abs((q1+q2)/2-q2)',
        'abs((q1+q2)/2-q1-q2)',
    ],
    '(q1+q2)/2',
    'risposta*2-q1-q2',
    'Due sfere conduttrici uguali portano \\({{q1}}\\) e \\({{q2}}\\) nanocoulomb, poi si toccano e vengono separate. Quanta carica resta su ciascuna?',
    'La carica totale si conserva e si divide a metà fra sfere uguali: \\(({{q1}}{{sign(q2)}})/2={{risposta}}\\) nanocoulomb.',
    format='\\({{valore}}\\ \\mathrm{nC}\\)',
    distractors=[
        ('q1+q2', 'La carica totale si divide fra le due sfere uguali.'),
        ('q1', 'Il contatto ridistribuisce la carica fra le due sfere.'),
        ('q2', 'Il contatto ridistribuisce la carica fra le due sfere.'),
        ('q1-q2', 'Le cariche si sommano con il loro segno prima di dividersi.'),
    ],
)

m(
    'pf21-quantizzazione',
    'quantizzazione della carica',
    [k('quantizzazione')],
    'media',
    90,
    [
        vs(
            'n',
            [
                2,
                3,
                4,
                5,
                6,
                7,
                8,
                9,
                10,
                12,
                14,
                15,
                16,
                18,
                20,
                24,
                25,
                30,
                32,
                36,
                40,
                45,
                50,
                60,
                75,
                80,
                100,
                120,
                150,
                200,
            ],
        ),
        vs('e10', [16]),
    ],
    ['abs(n)', 'abs(e10)', 'abs(n-1)', 'abs(n*e10-e10)', 'abs(n*e10-n)', 'abs(n*e10-2*n)'],
    'n*e10',
    'risposta-n*e10',
    'Un corpo porta \\({{n}}\\) elettroni in eccesso, con la carica elementare arrotondata a \\({{e10/10|1}}\\) decimi di attocoulomb. Quanto vale la carica, in centesimi di attocoulomb?',
    'La carica è un multiplo intero di quella elementare: \\({{n}}\\cdot{{e10}}={{risposta}}\\) centesimi di attocoulomb.',
    format='\\({{valore}}\\)',
    distractors=[
        ('n', 'Quello è il numero degli elettroni.'),
        ('e10', 'Quella è la carica di un solo elettrone.'),
        ('n*e10*2', 'Il prodotto vale senza fattori.'),
        ('n+e10', 'Numero di elettroni e carica elementare si moltiplicano.'),
    ],
)

m(
    'pf21-conduttori-isolanti',
    'conduttori e isolanti',
    [k('conduttori e isolanti'), k('elettrizzazione')],
    'media',
    100,
    [vs('q', [12, 18, 24, 30, 36, 48, 60, 72, 90, 120]), vs('parti', [2, 3, 4, 5, 6])],
    [
        'abs(q)',
        'abs(parti)',
        'abs(parti-1)',
        'max(0,1-abs(q-round(q/parti)*parti))',
        'abs(q/parti-q)',
        'abs(q/parti-parti)',
        'abs(q/parti-q*parti)',
        'abs(q/parti-1)',
    ],
    'q/parti',
    'risposta*parti-q',
    'Una carica di \\({{q}}\\) nanocoulomb su un conduttore viene ripartita fra \\({{parti}}\\) sfere conduttrici identiche messe a contatto. Quanta carica porta ciascuna?',
    'In un conduttore la carica si muove e si distribuisce: \\({{q}}/{{parti}}={{risposta}}\\) nanocoulomb per sfera, mentre su un isolante resterebbe dove è stata posta.',
    format='\\({{valore}}\\ \\mathrm{nC}\\)',
    distractors=[
        ('q*parti', 'La carica si divide fra le sfere.'),
        ('q', 'La carica si divide fra tutte le sfere a contatto.'),
        ('parti', 'Quello è il numero delle sfere.'),
        ('q/parti*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf21-induzione',
    'elettrizzazione per induzione',
    [k('elettrizzazione')],
    'media',
    100,
    [vs('q', [10, 12, 15, 20, 24, 30, 40, 50, 60, 80, 100]), vs('parte', [2, 4, 5, 10])],
    [
        'abs(q)',
        'abs(parte)',
        'abs(parte-1)',
        'max(0,1-abs(q-round(q/parte)*parte))',
        'abs(q/parte-q)',
        'abs(q/parte-parte)',
        'abs(q/parte-q*parte)',
    ],
    '0-q/parte',
    'risposta*parte+q',
    'Una bacchetta con \\({{q}}\\) nanocoulomb positivi avvicinata a un conduttore neutro vi richiama, sulla faccia vicina, una carica indotta pari a un \\({{parte}}\\)esimo della sua. Quanto vale quella carica indotta?',
    'L’induzione separa le cariche e richiama il segno opposto: \\(-{{q}}/{{parte}}={{risposta}}\\) nanocoulomb sulla faccia vicina, mentre la lontana resta positiva.',
    format='\\({{valore}}\\ \\mathrm{nC}\\)',
    distractors=[
        ('q/parte', 'La faccia vicina alla bacchetta positiva si carica negativamente.'),
        ('0-q', 'La carica indotta vale una frazione di quella della bacchetta.'),
        ('q', 'La faccia vicina si carica con il segno opposto.'),
        ('0-q*parte', 'La carica indotta resta minore di quella della bacchetta.'),
    ],
)

m(
    'pf21-coulomb',
    'legge di Coulomb',
    [k('Coulomb')],
    'media',
    110,
    [
        vs('f0', [4, 8, 9, 12, 16, 18, 20, 24, 25, 32, 36, 40, 48, 50, 64, 72, 100, 144, 180, 200]),
        vs('fat', [2, 3, 4, 5]),
    ],
    [
        'abs(f0)',
        'abs(fat)',
        'abs(fat-1)',
        'max(0,1-abs(f0-round(f0/(fat*fat))*fat*fat))',
        'abs(f0/(fat*fat)-f0/fat)',
        'abs(f0/(fat*fat)-f0)',
        'abs(f0/(fat*fat)-fat)',
    ],
    'f0/(fat*fat)',
    'risposta*fat*fat-f0',
    'Due cariche si respingono con \\({{f0}}\\) micronewton. Quanto vale la forza se la distanza diventa \\({{fat}}\\) volte maggiore?',
    'La legge di Coulomb va come l’inverso del quadrato della distanza: \\({{f0}}/{{fat}}^2={{risposta}}\\) micronewton.',
    format='\\({{valore}}\\ \\mathrm{\\mu N}\\)',
    distractors=[
        ('f0/fat', 'La distanza entra al quadrato.'),
        ('f0*fat', 'Una distanza maggiore indebolisce la forza.'),
        ('f0*fat*fat', 'Una distanza maggiore indebolisce la forza.'),
        ('f0', 'La forza cambia quando cambia la distanza.'),
    ],
)

m(
    'pf21-sovrapposizione',
    'principio di sovrapposizione',
    [k('sovrapposizione')],
    'media',
    100,
    [v('e1', -30, 30, 3), v('e2', -30, 30, 3)],
    ['abs(e1)', 'abs(e2)', 'abs(e1+e2)', 'abs(e1-e2)', 'abs(e1+e2-e1)', 'abs(e1+e2-e2)'],
    'e1+e2',
    'risposta-e1-e2',
    'In un punto due cariche producono campi lungo la stessa retta, di \\({{e1}}\\) e \\({{e2}}\\) kilovolt al metro contando positivo un verso. Quanto vale il campo risultante?',
    'I campi si sommano come vettori: \\({{e1}}{{sign(e2)}}={{risposta}}\\) kilovolt al metro.',
    format='\\({{valore}}\\ \\mathrm{kV/m}\\)',
    distractors=[
        ('e1-e2', 'I due campi vanno sommati con il loro segno.'),
        ('e1', 'Anche la seconda carica contribuisce.'),
        ('e2', 'Anche la prima carica contribuisce.'),
        ('e1*e2', 'I campi si sommano, perché la sovrapposizione è lineare.'),
    ],
)

m(
    'pf21-campo-elettrico',
    'campo elettrico',
    [k('campo elettrico')],
    'base',
    90,
    [vs('f', [12, 18, 24, 30, 36, 48, 60, 72, 90, 120, 150, 180, 240]), vs('q', [2, 3, 4, 5, 6, 8, 10, 12, 15])],
    [
        'abs(f)',
        'abs(q)',
        'abs(f-q)',
        'max(0,1-abs(f-round(f/q)*q))',
        'abs(f/q-f)',
        'abs(f/q-q)',
        'abs(f/q-f*q)',
        'abs(f/q-1)',
    ],
    'f/q',
    'risposta*q-f',
    'Una carica di prova di \\({{q}}\\) microcoulomb subisce una forza di \\({{f}}\\) millinewton. Quanto vale il campo elettrico nel punto?',
    'Il campo è la forza per unità di carica: \\({{f}}/{{q}}={{risposta}}\\) kilovolt al metro, indipendente dalla carica di prova.',
    format='\\({{valore}}\\ \\mathrm{kV/m}\\)',
    distractors=[
        ('f*q', 'Il campo si ottiene dividendo la forza per la carica di prova.'),
        ('f', 'Quella è la forza, in millinewton.'),
        ('q', 'Quella è la carica di prova, in microcoulomb.'),
        ('f/q*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf21-linee-campo',
    'linee di campo',
    [k('linee di campo'), k('campo elettrico')],
    'media',
    100,
    [vs('linee', [8, 12, 16, 20, 24, 32, 40, 48, 60, 80]), vs('fat', [2, 3, 4])],
    [
        'abs(linee)',
        'abs(fat)',
        'abs(fat-1)',
        'max(0,1-abs(linee-round(linee/fat)*fat))',
        'abs(linee*fat-linee/fat)',
        'abs(linee*fat-linee)',
        'abs(linee*fat-fat)',
    ],
    'linee*fat',
    'risposta-linee*fat',
    'Una carica genera \\({{linee}}\\) linee di campo. Quante ne genera una carica \\({{fat}}\\) volte maggiore, con la stessa convenzione di disegno?',
    'Il numero delle linee è proporzionale alla carica: \\({{linee}}\\cdot{{fat}}={{risposta}}\\) linee, e la loro densità dice quanto è intenso il campo.',
    format='\\({{valore}}\\) linee',
    distractors=[
        ('linee/fat', 'Una carica maggiore emette più linee.'),
        ('linee', 'Il numero delle linee segue la carica.'),
        ('fat', 'Quello è il fattore di crescita della carica.'),
        ('linee*fat*fat', 'Il legame fra carica e numero di linee è diretto.'),
    ],
)

m(
    'pf21-dipolo',
    'dipolo elettrico',
    [k('dipolo')],
    'media',
    110,
    [vs('q', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), vs('d', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20])],
    ['abs(q)', 'abs(d)', 'abs(q-d)', 'abs(q*d-q-d)', 'abs(d-2)', 'abs(q*d-2*q)'],
    'q*d',
    'risposta-q*d',
    'Due cariche opposte di \\({{q}}\\) nanocoulomb stanno a \\({{d}}\\) millimetri una dall’altra. Quanto vale il momento di dipolo, in unità di nanocoulomb per millimetro?',
    'Il momento di dipolo vale carica per distanza: \\({{q}}\\cdot{{d}}={{risposta}}\\), orientato dalla carica negativa a quella positiva.',
    format='\\({{valore}}\\ \\mathrm{nC\\,mm}\\)',
    distractors=[
        ('q+d', 'Carica e distanza si moltiplicano.'),
        ('q', 'Quella è la carica, in nanocoulomb.'),
        ('d', 'Quella è la distanza, in millimetri.'),
        ('q*d/2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf21-flusso',
    'flusso del campo elettrico',
    [k('flusso')],
    'media',
    110,
    [vs('campo', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30]), vs('area', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20])],
    [
        'abs(campo)',
        'abs(area)',
        'abs(campo-area)',
        'abs(campo*area-campo-area)',
        'abs(area-2)',
        'abs(campo*area-2*campo)',
    ],
    'campo*area',
    'risposta-campo*area',
    'Un campo uniforme di \\({{campo}}\\) kilovolt al metro attraversa perpendicolarmente una superficie di \\({{area}}\\) metri quadrati. Quanto vale il flusso?',
    'Con campo perpendicolare il flusso vale \\(EA={{campo}}\\cdot{{area}}={{risposta}}\\) kilovolt per metro.',
    format='\\({{valore}}\\ \\mathrm{kV\\,m}\\)',
    distractors=[
        ('campo+area', 'Campo e area si moltiplicano.'),
        ('campo', 'Quello è il campo, in kilovolt al metro.'),
        ('area', 'Quella è l’area, in metri quadrati.'),
        ('campo*area/2', 'Con campo perpendicolare il flusso vale il prodotto intero.'),
    ],
)

m(
    'pf21-gauss',
    'legge di Gauss',
    [k('legge di Gauss'), k('flusso')],
    'alta',
    130,
    [vs('q', [2, 4, 5, 8, 10, 16, 20, 25, 40, 50, 80, 100]), vs('qfuori', [2, 4, 5, 8, 10, 20, 50]), vs('eps', [1])],
    ['abs(q)', 'abs(qfuori)', 'abs(eps)', 'abs(q-qfuori)', 'abs(q+qfuori-q)', 'abs(q-2*qfuori)'],
    'q',
    'risposta-q',
    'Una superficie chiusa racchiude \\({{q}}\\) nanocoulomb, mentre \\({{qfuori}}\\) nanocoulomb stanno fuori. Quale carica decide il flusso attraverso la superficie, nelle unità scelte?',
    'La legge di Gauss conta la sola carica interna: \\({{risposta}}\\) nanocoulomb; le cariche esterne danno flusso entrante e uscente che si annulla.',
    format='\\({{valore}}\\ \\mathrm{nC}\\)',
    distractors=[
        ('q+qfuori', 'Le cariche esterne danno flusso complessivo nullo.'),
        ('qfuori', 'Conta la carica racchiusa dalla superficie.'),
        ('q-qfuori', 'Le cariche esterne restano fuori dal conto.'),
        ('q*2', 'La carica interna entra una volta sola.'),
    ],
)

m(
    'pf21-distribuzioni-simmetriche',
    'campo di distribuzioni simmetriche',
    [k('distribuzioni simmetriche'), k('legge di Gauss')],
    'alta',
    130,
    [
        vs(
            'e0',
            [12, 18, 20, 24, 30, 36, 40, 48, 60, 72, 80, 90, 96, 120, 144, 180, 200, 240, 300, 360, 400, 480, 600, 720],
        ),
        vs('fat', [2, 3, 4, 5, 6, 8, 10]),
    ],
    [
        'abs(e0)',
        'abs(fat)',
        'abs(fat-1)',
        'max(0,1-abs(e0-round(e0/fat)*fat))',
        'abs(e0/fat-e0/(fat*fat))',
        'abs(e0/fat-e0)',
        'abs(e0/fat-fat)',
    ],
    'e0/fat',
    'risposta*fat-e0',
    'Attorno a un filo carico rettilineo il campo vale \\({{e0}}\\) kilovolt al metro a una certa distanza. Quanto vale a una distanza \\({{fat}}\\) volte maggiore?',
    'Per simmetria cilindrica il campo va come l’inverso della distanza: \\({{e0}}/{{fat}}={{risposta}}\\) kilovolt al metro, mentre attorno a una carica puntiforme calerebbe con il quadrato.',
    format='\\({{valore}}\\ \\mathrm{kV/m}\\)',
    distractors=[
        ('e0/(fat*fat)', 'La legge dell’inverso del quadrato vale per la carica puntiforme.'),
        ('e0', 'Il campo cala allontanandosi dal filo.'),
        ('e0*fat', 'Il campo cala allontanandosi dal filo.'),
        ('e0*fat*fat', 'Il campo cala allontanandosi dal filo.'),
    ],
)

m(
    'pf21-schermatura',
    'conduttori in equilibrio e schermatura',
    [k('schermatura')],
    'media',
    110,
    [vs('esterno', [10, 12, 15, 20, 24, 30, 40, 50, 60, 80, 100]), vs('spessore', [2, 3, 4, 5, 6, 8, 10])],
    ['abs(esterno)', 'abs(spessore)', 'abs(esterno-spessore)', 'abs(esterno-2*spessore)'],
    '0*esterno',
    'risposta',
    'Un campo esterno di \\({{esterno}}\\) kilovolt al metro investe una scatola conduttrice chiusa di spessore \\({{spessore}}\\) millimetri, in equilibrio elettrostatico. Quanto vale il campo dentro la cavità vuota?',
    'In equilibrio le cariche si dispongono sulla superficie e annullano il campo dentro il conduttore e nella cavità: \\({{risposta}}\\) kilovolt al metro.',
    format='\\({{valore}}\\ \\mathrm{kV/m}\\)',
    distractors=[
        ('esterno', 'La scatola conduttrice schermata annulla il campo nella cavità.'),
        ('esterno/spessore', 'La schermatura non dipende dallo spessore della parete.'),
        ('esterno/2', 'La schermatura è completa in equilibrio elettrostatico.'),
        ('spessore', 'Quello è lo spessore della parete, in millimetri.'),
    ],
)

m(
    'pf21-gradiente',
    'derivate parziali e gradiente',
    [k('gradiente')],
    'alta',
    130,
    [v('dx', -24, 24, 1), v('dy', -24, 24, 1)],
    [
        'abs(dx)',
        'abs(dy)',
        'abs(dx-dy)',
        'max(0,1-abs(dx*dx+dy*dy-round(sqrt(dx*dx+dy*dy))*round(sqrt(dx*dx+dy*dy))))',
        'abs(sqrt(dx*dx+dy*dy)-abs(dx)-abs(dy))',
        'abs(sqrt(dx*dx+dy*dy)-abs(dx-dy))',
    ],
    'sqrt(dx*dx+dy*dy)',
    'risposta*risposta-dx*dx-dy*dy',
    'Un potenziale ha derivate parziali \\({{dx}}\\) e \\({{dy}}\\) volt al metro lungo i due assi. Quanto vale il modulo del suo gradiente?',
    'Il gradiente raccoglie le derivate parziali in un vettore, di modulo \\(\\sqrt{{{dx*dx+dy*dy}}}={{risposta}}\\) volt al metro, diretto dove il potenziale cresce più in fretta.',
    format='\\({{valore}}\\ \\mathrm{V/m}\\)',
    distractors=[
        ('abs(dx)+abs(dy)', 'Le componenti si compongono con il teorema di Pitagora.'),
        ('abs(dx-dy)', 'Le componenti si compongono con il teorema di Pitagora.'),
        ('abs(dx)', 'Entrambe le derivate parziali contribuiscono.'),
        ('abs(dy)', 'Entrambe le derivate parziali contribuiscono.'),
    ],
    avanzato=True,
)

m(
    'pf21-divergenza',
    'divergenza e rotore',
    [k('divergenza')],
    'alta',
    140,
    [v('a', -10, 10, 1), v('b', -10, 10, 1), v('c', -10, 10, 1)],
    ['abs(a)', 'abs(b)', 'abs(c)', 'abs(a+b+c)', 'abs(a+b-c)', 'abs(a+b+c-a-b)', 'abs(a-b)'],
    'a+b+c',
    'risposta-a-b-c',
    'Un campo ha derivate parziali \\({{a}}\\), \\({{b}}\\) e \\({{c}}\\) delle tre componenti lungo i rispettivi assi. Quanto vale la sua divergenza?',
    'La divergenza somma le tre derivate: \\({{a}}{{sign(b)}}{{sign(c)}}={{risposta}}\\); il rotore invece raccoglie le derivate incrociate.',
    format='\\({{valore}}\\)',
    distractors=[
        ('a+b-c', 'Le tre derivate entrano tutte con il segno più.'),
        ('a*b*c', 'La divergenza somma le derivate.'),
        ('a', 'Anche le altre due derivate entrano nella somma.'),
        ('a+b', 'Anche la terza derivata entra nella somma.'),
    ],
    avanzato=True,
)

m(
    'pf21-integrali-linea',
    'integrali di linea e teoremi integrali',
    [k('integrali di linea'), k('flusso')],
    'alta',
    140,
    [vs('campo', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), vs('lato', [2, 3, 4, 5, 6, 8, 10, 12])],
    ['abs(campo)', 'abs(lato)', 'abs(campo-lato)', 'abs(campo*lato-campo-lato)', 'abs(lato-2)'],
    '0*campo*lato',
    'risposta',
    'Un campo elettrostatico uniforme di \\({{campo}}\\) volt al metro viene percorso lungo il contorno chiuso di un quadrato di lato \\({{lato}}\\) metri. Quanto vale l’integrale di linea su quel contorno?',
    'Il campo elettrostatico è conservativo, quindi il suo integrale su un percorso chiuso vale \\({{risposta}}\\); il teorema di Stokes lega quell’integrale al rotore, che qui si annulla.',
    format='\\({{valore}}\\ \\mathrm{V}\\)',
    distractors=[
        ('campo*lato', 'Il percorso chiuso torna al punto di partenza.'),
        ('campo*lato*4', 'Il percorso chiuso torna al punto di partenza.'),
        ('campo', 'Quello è il campo, in volt al metro.'),
        ('lato', 'Quello è il lato, in metri.'),
    ],
    avanzato=True,
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('physics-21')
