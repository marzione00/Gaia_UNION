# Banca di chemistry-23 «Ossidazione, riduzione ed elettrochimica» (2.4.0).
# Il legame fra tensione e costante di equilibrio, con i logaritmi, è avanzato.
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('chemistry-23')
k = lambda *p: cerca(C, *p)

B = Banca('chemistry-23', 72, 'Chimica', 'base', 'Ossidazione, riduzione ed elettrochimica · modelli parametrici')
m = B.modello


def e(x):
    return f'(1-min(1,abs({x})))'


def multiplo(x, d):
    """Vale 1 quando l'intero x è multiplo di d."""
    return f'(1-min(1,abs(({x})-{d}*round(({x})/{d}))))'


POT = [
    ('Li^+/Li', -3.04),
    ('Mg^{2+}/Mg', -2.37),
    ('Al^{3+}/Al', -1.66),
    ('Zn^{2+}/Zn', -0.763),
    ('Fe^{2+}/Fe', -0.447),
    ('Ni^{2+}/Ni', -0.257),
    ('Pb^{2+}/Pb', -0.126),
    ('Cu^{2+}/Cu', 0.340),
    ('Ag^+/Ag', 0.800),
    ('Au^{3+}/Au', 1.50),
]


def pot(var):
    return '(' + '+'.join(f'{val}*{e(f"{var}-{n}")}' for n, (_, val) in enumerate(POT)) + ')'


m(
    'pc23-redox',
    'ossidoriduzione',
    [k('ossidoriduzione')],
    'base',
    70,
    [v('c', 0.05, 1.5, 0.05)],
    ['abs(c)'],
    '1',
    '0',
    'Una lamina di zinco immersa in solfato di rame \\({{c}}\\ \\mathrm M\\) si ricopre di rame: \\(\\mathrm{Zn}+\\mathrm{Cu^{2+}}\\to\\mathrm{Zn^{2+}}+\\mathrm{Cu}\\). Che cosa accade allo zinco?',
    'Lo zinco cede due elettroni agli ioni rame e passa da 0 a +2: si ossida. Gli ioni rame acquistano gli elettroni e si riducono.',
    choices=[
        ('si ossida, cedendo elettroni agli ioni rame', None),
        ('si riduce, acquistando elettroni', 'Il suo numero di ossidazione aumenta da 0 a +2.'),
        ('resta inalterato e fa da catalizzatore', 'Lo zinco si consuma e passa in soluzione.'),
        ('si ossida, acquistando elettroni', 'Ossidarsi significa cedere elettroni.'),
        ('si riduce, cedendo elettroni', 'Cedere elettroni è un’ossidazione.'),
    ],
)

NOX = '(q-h+2*b)/a'
m(
    'pc23-numero-ossidazione',
    'numero di ossidazione',
    [k('numero di ossidazione')],
    'base',
    90,
    [v('h', 0, 3), v('a', 1, 2), v('b', 1, 7), v('q', -4, 0)],
    [multiplo('q-h+2*b', 'a'), f'min(1,max(0,8-{NOX}))', f'min(1,max(0,{NOX}))', 'abs(q-h+b)'],
    NOX,
    f'risposta-{NOX}',
    'Una specie con carica complessiva \\({{q}}\\) contiene questi atomi: idrogeno \\({{h}}\\), elemento X \\({{a}}\\), ossigeno \\({{b}}\\). L’idrogeno ha \\(+1\\) e l’ossigeno \\(-2\\). Qual è il numero di ossidazione di X?',
    'La somma dei numeri di ossidazione è la carica della specie: \\({{h}}\\cdot(+1)+{{a}}\\cdot x+{{b}}\\cdot(-2)={{q}}\\), da cui \\(x='
    + '{{'
    + f'sign({NOX})'
    + '}}'
    + '\\).',
    format='\\({{sign(valore)}}\\)',
    distractors=[
        ('(q-h+b)/a', 'L’ossigeno vale \\(-2\\): ogni atomo conta due volte.'),
        (f'-{NOX}', 'Il segno è rovesciato: gli atomi di ossigeno, negativi, rendono positivo X.'),
        ('(q-h-2*b)/a', 'L’ossigeno ha numero di ossidazione negativo, che X compensa.'),
        ('(-q+h+2*b)/a', 'Idrogeno e carica sono entrati nella somma con il segno sbagliato.'),
    ],
)

m(
    'pc23-semireazione',
    'semireazione',
    [k('semireazione')],
    'base',
    80,
    [v('o1', -2, 7), v('o2', -3, 6), v('a', 1, 2)],
    ['max(0,o1-o2)'],
    'a*(o1-o2)',
    'risposta-a*(o1-o2)',
    'In una semireazione di riduzione gli atomi di un elemento passano dal numero di ossidazione \\({{o1}}\\) a \\({{o2}}\\); gli atomi che cambiano sono \\({{a}}\\). Quanti elettroni compaiono nella semireazione?',
    'Ogni atomo acquista \\({{o1-o2}}\\) elettroni, quanti ne indica la diminuzione del numero di ossidazione: in tutto \\({{a}}\\cdot{{o1-o2}}={{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('o1-o2', 'Gli atomi che cambiano numero di ossidazione sono \\({{a}}\\).'),
        ('a*(o1+o2)', 'Si conta la variazione del numero di ossidazione.'),
        ('abs(o2)', 'Gli elettroni misurano la variazione del numero di ossidazione.'),
        ('a*(o1-o2)+1', 'Ogni unità di variazione è un elettrone.'),
    ],
)

m(
    'pc23-bilanciamento',
    'bilanciamento redox',
    [k('bilanciamento redox')],
    'media',
    100,
    [v('g', 1, 6), v('l', 1, 6), v('ctx', 1, 2)],
    [
        'abs(g-l)',
        f'1-{multiplo("g", 2)}*{multiplo("l", 2)}',
        f'1-{multiplo("g", 3)}*{multiplo("l", 3)}',
        f'1-{multiplo("g", 5)}*{multiplo("l", 5)}',
    ],
    'g',
    'risposta-g',
    'In una reazione redox (esempio \\({{ctx}}\\)) ogni particella di ossidante acquista \\({{g}}\\) elettroni e ogni particella di riducente ne cede \\({{l}}\\). Con i coefficienti interi più piccoli, quale coefficiente ha il riducente?',
    'Gli elettroni ceduti devono uguagliare quelli acquistati: \\({{l}}\\) particelle di ossidante per \\({{g}}\\) di riducente scambiano \\({{g*l}}\\) elettroni. Il riducente ha coefficiente \\({{risposta}}\\), come nel permanganato con cinque ioni ferro(II).',
    format='\\({{valore}}\\)',
    distractors=[
        ('l', 'Quello è il coefficiente dell’ossidante.'),
        ('g*l', 'Quelli sono gli elettroni scambiati.'),
        ('1', 'Gli elettroni ceduti e acquistati devono essere uguali.'),
        ('g+l', 'Si eguagliano gli elettroni, moltiplicando.'),
    ],
)

m(
    'pc23-ossidante',
    'ossidante e riducente',
    [k('ossidante'), k('riducente')],
    'base',
    70,
    [v('c', 0.002, 0.1, 0.002)],
    ['abs(c)'],
    '1',
    '0',
    'Nella titolazione \\(\\mathrm{MnO_4^-}+5\\,\\mathrm{Fe^{2+}}+8\\,\\mathrm{H^+}\\to\\mathrm{Mn^{2+}}+5\\,\\mathrm{Fe^{3+}}+4\\,\\mathrm{H_2O}\\), con permanganato \\({{c}}\\ \\mathrm M\\), qual è l’ossidante?',
    'Il manganese passa da +7 a +2 e si riduce: lo ione permanganato acquista elettroni dal ferro(II) ed è l’ossidante; il ferro(II) è il riducente.',
    choices=[
        ('lo ione permanganato, che si riduce', None),
        ('lo ione ferro(II), che si ossida', 'Chi si ossida è il riducente.'),
        ('lo ione idrogeno', 'Il numero di ossidazione dell’idrogeno resta +1.'),
        ('l’acqua', 'L’acqua è un prodotto, senza cambi di numero di ossidazione.'),
        ('lo ione manganese(II)', 'Quello è il prodotto della riduzione.'),
    ],
)

m(
    'pc23-cella',
    'cella galvanica',
    [k('cella galvanica'), k('anodo'), k('catodo'), k('ponte salino')],
    'base',
    70,
    [v('c1', 0.1, 1.0, 0.1), v('c2', 0.1, 1.0, 0.1)],
    ['abs(c1)'],
    '1',
    '0',
    'Nella pila di Daniell una lamina di zinco sta in solfato di zinco \\({{c1}}\\ \\mathrm M\\) e una di rame in solfato di rame \\({{c2}}\\ \\mathrm M\\), collegate da un filo e da un ponte salino. Quale affermazione è corretta?',
    'Lo zinco si ossida ed è l’anodo, il polo negativo; al rame, catodo, si riducono gli ioni rame. Il ponte salino chiude il circuito con il moto degli ioni e mantiene neutre le due soluzioni.',
    choices=[
        ('lo zinco è l’anodo e si ossida; il ponte salino lascia passare ioni', None),
        ('lo zinco è il catodo e si riduce', 'Al catodo avviene la riduzione, qui degli ioni rame.'),
        ('il ponte salino lascia passare gli elettroni', 'Gli elettroni passano nel filo; nel ponte si muovono ioni.'),
        ('il rame si ossida e si consuma', 'Al rame si depositano gli ioni rame ridotti.'),
        ('gli elettroni vanno dal rame allo zinco nel filo', 'Gli elettroni partono dall’anodo, lo zinco.'),
    ],
)

m(
    'pc23-fem',
    'forza elettromotrice',
    [k('forza elettromotrice'), k('potenziale standard di riduzione')],
    'base',
    90,
    [v('i', 0, 9), v('j', 0, 9)],
    ['max(0,j-i)'],
    f'{pot("j")}-{pot("i")}',
    f'risposta-{pot("j")}+{pot("i")}',
    'Una pila ha al catodo la coppia con \\(E^\\circ='
    + '{{'
    + f'sign({pot("j")})'
    + '}}'
    + '\\ \\mathrm V\\) e all’anodo quella con \\(E^\\circ='
    + '{{'
    + f'sign({pot("i")})'
    + '}}'
    + '\\ \\mathrm V\\). Quanto vale la tensione standard?',
    'Si sottrae il potenziale dell’anodo da quello del catodo, entrambi come potenziali di riduzione: \\(E^\\circ_\\text{cella}\\simeq{{risposta|3}}\\ \\mathrm V\\).',
    format='\\({{valore|3}}\\ \\mathrm V\\)',
    distractors=[
        (f'{pot("i")}-{pot("j")}', 'Si toglie il potenziale dell’anodo da quello del catodo.'),
        (f'{pot("j")}+{pot("i")}', 'I due potenziali si sottraggono.'),
        (pot('j'), 'Quello è il potenziale del catodo da solo.'),
        (f'2*({pot("j")}-{pot("i")})', 'Il potenziale è una proprietà intensiva: i coefficienti non lo moltiplicano.'),
    ],
)

m(
    'pc23-idrogeno',
    'elettrodo standard a idrogeno',
    [k('elettrodo standard')],
    'media',
    80,
    [v('E', 0.05, 1.5, 0.05)],
    ['abs(E)'],
    'E',
    'risposta-E',
    'Una cella ha come anodo l’elettrodo standard a idrogeno e come catodo una coppia in condizioni standard, e la sua tensione vale \\({{E}}\\ \\mathrm V\\). Quanto vale il potenziale standard di riduzione della coppia?',
    'All’elettrodo standard a idrogeno si assegna per convenzione \\(E^\\circ=0\\): la tensione misurata è proprio il potenziale della coppia al catodo, \\({{risposta}}\\ \\mathrm V\\).',
    format='\\({{valore|2}}\\ \\mathrm V\\)',
    distractors=[
        ('-E', 'La coppia sta al catodo: il suo potenziale supera quello dell’idrogeno.'),
        ('0', 'Zero è il potenziale dell’elettrodo a idrogeno.'),
        ('E/2', 'L’elettrodo di riferimento vale zero: la tensione è tutta della coppia.'),
        ('2*E', 'L’elettrodo di riferimento vale zero: la tensione è tutta della coppia.'),
    ],
)

m(
    'pc23-serie',
    'serie dei potenziali',
    [k('serie dei potenziali')],
    'base',
    70,
    [v('i', 1, 5), v('c', 1, 6)],
    ['abs(c)'],
    '1',
    '0',
    'Un metallo ha potenziale standard di riduzione \\('
    + '{{'
    + f'sign({pot("i")})'
    + '}}'
    + '\\ \\mathrm V\\). Lo si immerge in acido cloridrico \\({{c}}\\ \\mathrm M\\). Che cosa accade?',
    'Un metallo con potenziale negativo è ossidato dagli ioni idrogeno dell’acido, che hanno potenziale zero: il metallo si scioglie e si sviluppa idrogeno.',
    choices=[
        ('il metallo si scioglie e si sviluppa idrogeno', None),
        ('il metallo resta inalterato', 'Con un potenziale negativo il metallo è ossidato dagli ioni idrogeno.'),
        ('si deposita altro metallo sulla superficie', 'In soluzione non ci sono ioni del metallo da ridurre.'),
        ('si sviluppa cloro', 'Lo ione cloruro resta in soluzione.'),
        ('l’acido diventa più concentrato', 'Gli ioni idrogeno si consumano.'),
    ],
)

m(
    'pc23-gibbs',
    'energia di Gibbs ed elettrochimica',
    [k('energia di Gibbs ed elettrochimica'), k('costante di Faraday')],
    'media',
    100,
    [v('n', 1, 6), v('E', 0.1, 3.0, 0.05)],
    ['abs(E)'],
    '-n*96485*E/1000',
    'risposta+n*96485*E/1000',
    'Una reazione redox scambia \\({{n}}\\) moli di elettroni e ha tensione standard \\({{E}}\\ \\mathrm V\\). Quanto vale \\(\\Delta G^\\circ\\), con \\(F=96\\,485\\ \\mathrm{C/mol}\\)?',
    'Si ha \\(\\Delta G^\\circ=-nFE^\\circ=-{{n}}\\cdot96\\,485\\cdot{{E}}\\ \\mathrm J\\simeq{{risposta|1}}\\ \\mathrm{kJ}\\): una tensione positiva dà un’energia di Gibbs negativa, e la reazione è spontanea.',
    format='\\({{valore|1}}\\ \\mathrm{kJ}\\)',
    distractors=[
        ('n*96485*E/1000', 'Una tensione positiva corrisponde a un’energia di Gibbs negativa.'),
        ('-96485*E/1000', 'Si moltiplica per le moli di elettroni scambiate.'),
        ('-n*96485*E', 'Quel valore è in joule.'),
        ('-n*96485/E/1000', 'Si moltiplica per la tensione.'),
    ],
)

m(
    'pc23-costante',
    'tensione e costante di equilibrio',
    [k('energia di Gibbs ed elettrochimica')],
    'alta',
    110,
    [v('n', 1, 3), v('E', 0.1, 1.6, 0.05)],
    ['abs(n*E/0.05916-round(n*E/0.05916))*10'],
    'floor(n*E/0.05916)',
    'risposta-floor(n*E/0.05916)',
    'Una reazione redox scambia \\({{n}}\\) moli di elettroni e ha tensione standard \\({{E}}\\ \\mathrm V\\). Qual è a \\(25\\ ^\\circ\\mathrm{C}\\) l’ordine di grandezza della sua costante di equilibrio, con \\(\\log_{10}K=nE^\\circ/0{,}05916\\)?',
    'Si ha \\(\\log_{10}K={{n}}\\cdot{{E}}/0{,}05916\\simeq{{n*E/0.05916|1}}\\), e la costante è dell’ordine di \\(10^{{{risposta}}}\\).',
    format='\\(10^{{{valore}}}\\)',
    distractors=[
        ('floor(E/0.05916)', 'Si moltiplica per le moli di elettroni.'),
        ('floor(n*E/0.05916)+1', 'L’ordine di grandezza è la parte intera del logaritmo.'),
        ('floor(-n*E/0.05916)', 'Una tensione positiva dà una costante grande.'),
        ('floor(n*E/0.05916/2.303)', 'La formula usa già il logaritmo decimale.'),
    ],
    avanzato=True,
)

m(
    'pc23-nernst',
    'equazione di Nernst',
    [k('Nernst')],
    'media',
    110,
    [vs('E0', [1.103, 1.563, 0.462, 2.05]), v('n', 1, 3), vs('lq', [-3, -2, -1, 1, 2, 3, 4])],
    ['abs(lq)'],
    'E0-0.05916/n*lq',
    'risposta-E0+0.05916/n*lq',
    'Una pila ha tensione standard \\({{E0}}\\ \\mathrm V\\) e scambia \\({{n}}\\) moli di elettroni. Il quoziente di reazione vale \\(Q=10^{{{lq}}}\\). Quale tensione ha a \\(25\\ ^\\circ\\mathrm{C}\\)?',
    'Con l’equazione di Nernst, \\(E=E^\\circ-\\tfrac{0{,}05916}{n}\\log_{10}Q={{E0}}-\\tfrac{0{,}05916}{{{n}}}\\cdot({{lq}})\\simeq{{risposta|3}}\\ \\mathrm V\\).',
    format='\\({{valore|3}}\\ \\mathrm V\\)',
    distractors=[
        ('E0+0.05916/n*lq', 'Un quoziente più grande abbassa la tensione.'),
        ('E0', 'La tensione cambia con le concentrazioni.'),
        ('E0-0.05916*lq', 'Il termine va diviso per le moli di elettroni.'),
        ('E0-0.05916/n*lq*2.303', 'Con il logaritmo decimale il coefficiente è 0,05916.'),
    ],
)

m(
    'pc23-concentrazione',
    'pila a concentrazione',
    [k('Nernst')],
    'media',
    100,
    [vs('n', [2, 3]), vs('r', [2, 3, 4, 5, 8, 10, 20, 25, 50, 100, 500, 1000])],
    ['abs(r-1)'],
    '0.05916/n*log10(r)',
    'risposta-0.05916/n*log10(r)',
    'Una pila a concentrazione ha due elettrodi dello stesso metallo, con ioni di carica \\({{n}}\\), in soluzioni le cui concentrazioni stanno nel rapporto \\({{r}}\\). Quale tensione dà a \\(25\\ ^\\circ\\mathrm{C}\\)?',
    'La tensione standard è zero, perché le due semireazioni sono uguali: \\(E=\\tfrac{0{,}05916}{{{n}}}\\log_{10}{{r}}\\simeq{{risposta*1000|1}}\\ \\mathrm{mV}\\).',
    format='\\({{valore*1000|1}}\\ \\mathrm{mV}\\)',
    distractors=[
        ('0', 'La differenza di concentrazione basta a generare una tensione.'),
        ('0.05916*log10(r)', 'Il coefficiente va diviso per la carica degli ioni.'),
        ('0.05916/n*r', 'Il rapporto entra con il suo logaritmo.'),
        ('0.05916/n*ln(r)', 'Con 0,05916 si usa il logaritmo decimale.'),
    ],
)

FA = 96485
MET = [
    ('rame', 63.55, 2),
    ('argento', 107.87, 1),
    ('nichel', 58.69, 2),
    ('zinco', 65.38, 2),
    ('alluminio', 26.98, 3),
    ('cromo', 52.00, 3),
]


def met(var, idx):
    return '(' + '+'.join(f'{x[idx]}*{e(f"{var}-{n}")}' for n, x in enumerate(MET)) + ')'


MM, NN = met('i', 1), met('i', 2)
m(
    'pc23-faraday',
    'leggi di Faraday',
    [k('leggi di Faraday'), k('elettrolisi'), k('costante di Faraday')],
    'media',
    120,
    [v('i', 0, 5), v('I', 0.5, 5.0, 0.5), v('t', 10, 120, 10)],
    ['abs(I)'],
    f'I*t*60/{FA}/{NN}*{MM}',
    f'risposta-I*t*60/{FA}/{NN}*{MM}',
    'Una corrente di \\({{I}}\\ \\mathrm A\\) attraversa per \\({{t}}\\) minuti una soluzione di ioni metallici di carica \\('
    + '{{'
    + NN
    + '}}'
    + '\\) e massa molare \\('
    + '{{'
    + MM
    + '}}'
    + '\\ \\mathrm{g/mol}\\). Quanti grammi di metallo si depositano al catodo?',
    'La carica è \\(It={{I*t*60}}\\ \\mathrm C\\); divisa per \\(F\\) dà le moli di elettroni, che divise per la carica dello ione danno le moli di metallo: \\({{risposta|3}}\\ \\mathrm g\\).',
    format='\\({{valore|3}}\\ \\mathrm g\\)',
    distractors=[
        (f'I*t*60/{FA}*{MM}', 'Ogni ione richiede tanti elettroni quanto vale la sua carica.'),
        (f'I*t/{FA}/{NN}*{MM}', 'Il tempo va in secondi.'),
        (f'I*t*60/{FA}*{NN}*{MM}', 'Le moli di elettroni si dividono per la carica dello ione.'),
        (f'I*t*60/{FA}/{NN}', 'Quelle sono le moli; servono i grammi.'),
    ],
)

m(
    'pc23-faraday-tempo',
    'leggi di Faraday',
    [k('leggi di Faraday')],
    'media',
    110,
    [v('i', 0, 5), v('mg', 0.5, 10.0, 0.5), v('I', 1.0, 10.0, 0.5)],
    ['abs(mg)'],
    f'mg/{MM}*{NN}*{FA}/I/60',
    f'risposta*60*I-mg/{MM}*{NN}*{FA}',
    'Per quanti minuti deve passare una corrente di \\({{I}}\\ \\mathrm A\\) per depositare \\({{mg}}\\ \\mathrm g\\) di un metallo di massa molare \\('
    + '{{'
    + MM
    + '}}'
    + '\\ \\mathrm{g/mol}\\) da ioni di carica \\('
    + '{{'
    + NN
    + '}}'
    + '\\)?',
    'Le moli di metallo, per la carica dello ione, danno le moli di elettroni; per \\(F\\) la carica, che divisa per la corrente dà il tempo: \\({{risposta|1}}\\) minuti.',
    format='\\({{valore|1}}\\) minuti',
    distractors=[
        (f'mg/{MM}*{FA}/I/60', 'Ogni ione richiede tanti elettroni quanto vale la sua carica.'),
        (f'mg/{MM}*{NN}*{FA}/I', 'Quel valore è in secondi.'),
        (f'mg/{MM}/{NN}*{FA}/I/60', 'Le moli di metallo si moltiplicano per la carica dello ione.'),
        (f'mg*{NN}*{FA}/I/60', 'La massa va divisa per la massa molare.'),
    ],
)

m(
    'pc23-elettrolisi',
    'elettrolisi',
    [k('elettrolisi')],
    'base',
    70,
    [v('T', 805, 950, 5)],
    ['abs(T)'],
    '1',
    '0',
    'Il cloruro di sodio fuso, a \\({{T}}\\ ^\\circ\\mathrm{C}\\), viene elettrolizzato. Che cosa si forma al catodo?',
    'Il generatore spinge elettroni nel catodo, dove gli ioni sodio si riducono a sodio metallico; all’anodo gli ioni cloruro si ossidano a cloro.',
    choices=[
        ('sodio metallico', None),
        ('cloro gassoso', 'Il cloro si forma all’anodo, dove avviene l’ossidazione.'),
        ('idrogeno', 'Nel sale fuso non c’è acqua.'),
        ('ossigeno', 'Nel sale fuso non ci sono atomi di ossigeno.'),
        ('idrossido di sodio', 'Senza acqua non si forma idrossido.'),
    ],
)

m(
    'pc23-sovratensione',
    'sovratensione',
    [k('sovratensione')],
    'media',
    80,
    [v('c', 3.0, 6.0, 0.5), v('ctx', 1, 3)],
    ['abs(c)'],
    '1',
    '0',
    'Nel processo cloro-soda si elettrolizza una soluzione \\({{c}}\\ \\mathrm M\\) di cloruro di sodio (esempio \\({{ctx}}\\)). Perché all’anodo si forma cloro invece di ossigeno, anche se l’ossidazione dell’acqua avrebbe un potenziale più favorevole?',
    'L’ossidazione dell’acqua è lenta agli elettrodi e richiede una tensione in più, la sovratensione; l’ossidazione dello ione cloruro, più rapida, prevale.',
    choices=[
        ('per la sovratensione, che rende lenta l’ossidazione dell’acqua', None),
        ('perché nella soluzione manca l’acqua', 'La soluzione è acquosa.'),
        (
            'perché il cloro ha potenziale standard minore dell’ossigeno',
            'Il potenziale del cloro è più alto: in base al solo potenziale si formerebbe ossigeno.',
        ),
        ('perché il sodio si ossida a cloro', 'Il sodio resta in soluzione come ione.'),
        ('perché l’ossigeno si scioglie subito nell’acqua', 'Conta la velocità delle reazioni agli elettrodi.'),
    ],
)

m(
    'pc23-corrosione',
    'corrosione',
    [k('corrosione')],
    'base',
    70,
    [v('d', 1, 30), v('ctx', 1, 2)],
    ['abs(d)'],
    '1',
    '0',
    'Un chiodo di ferro resta \\({{d}}\\) giorni in tre condizioni (esempio \\({{ctx}}\\)): in aria secca, in acqua bollita e chiusa, e in acqua a contatto con l’aria. Dove arrugginisce?',
    'La ruggine richiede insieme acqua e ossigeno: il ferro si ossida dove l’ossigeno arriva poco, e l’ossigeno si riduce dove l’aria è vicina, come in una pila in miniatura.',
    choices=[
        ('nell’acqua a contatto con l’aria', None),
        ('nell’aria secca', 'Senza acqua il ferro resiste a lungo.'),
        ('nell’acqua bollita e chiusa', 'Senza ossigeno disciolto il ferro resiste a lungo.'),
        ('in tutte e tre le condizioni allo stesso modo', 'Servono insieme acqua e ossigeno.'),
        ('in nessuna, perché il ferro è un metallo nobile', 'Il ferro ha potenziale negativo e si ossida facilmente.'),
    ],
)

m(
    'pc23-protezione',
    'protezione catodica',
    [k('protezione catodica')],
    'base',
    70,
    [v('L', 20, 200, 10), v('ctx', 1, 2)],
    ['abs(L)'],
    '1',
    '0',
    'Lo scafo d’acciaio di una nave lunga \\({{L}}\\ \\mathrm m\\) porta blocchi di zinco avvitati sotto la linea di galleggiamento (esempio \\({{ctx}}\\)). A che cosa servono?',
    'Lo zinco, con potenziale più negativo del ferro, si ossida al suo posto e cede elettroni allo scafo, che diventa il catodo: è la protezione catodica con anodo sacrificale.',
    choices=[
        ('si ossidano al posto del ferro, che diventa catodo', None),
        ('rendono il ferro più facile da ossidare', 'Lo zinco protegge il ferro ossidandosi al suo posto.'),
        ('isolano lo scafo dall’acqua', 'I blocchi coprono una parte minima dello scafo.'),
        ('catalizzano la formazione della ruggine', 'Lo zinco rallenta la corrosione del ferro.'),
        ('si riducono e depositano zinco sul ferro', 'Lo zinco si ossida e passa in soluzione.'),
    ],
)

m(
    'pc23-accumulatore',
    'accumulatore',
    [k('accumulatore')],
    'base',
    80,
    [v('n', 2, 12), vs('E', [2.05, 1.2, 3.7])],
    ['abs(n)'],
    'n*E',
    'risposta-n*E',
    'Un accumulatore è formato da \\({{n}}\\) celle uguali collegate in serie, ciascuna da \\({{E}}\\ \\mathrm V\\). Quale tensione fornisce?',
    'In serie le tensioni delle celle si sommano: \\({{n}}\\cdot{{E}}={{risposta}}\\ \\mathrm V\\). Sei celle al piombo danno i dodici volt delle automobili.',
    format='\\({{valore|2}}\\ \\mathrm V\\)',
    distractors=[
        ('E', 'In serie le tensioni si sommano.'),
        ('E/n', 'In serie le tensioni si sommano.'),
        ('n+E', 'Si somma la tensione di ciascuna cella: \\(n\\) volte \\(E\\).'),
        ('2*n*E', 'Ogni cella contribuisce con la sua tensione, una volta.'),
    ],
)

m(
    'pc23-combustibile',
    'cella a combustibile',
    [k('cella a combustibile')],
    'media',
    100,
    [v('E', 0.6, 1.2, 0.02)],
    ['abs(E)'],
    '2*96485*E/285800*100',
    'risposta-2*96485*E/285800*100',
    'Una cella a combustibile a idrogeno lavora a \\({{E}}\\ \\mathrm V\\) e scambia due moli di elettroni per mole di acqua; la combustione dell’idrogeno libera \\(285{,}8\\ \\mathrm{kJ/mol}\\). Quale frazione di quel calore diventa lavoro elettrico?',
    'Il lavoro elettrico per mole è \\(nFE=2\\cdot96\\,485\\cdot{{E}}\\ \\mathrm J\\), cioè il \\({{risposta|1}}\\%\\) di \\(285{,}8\\ \\mathrm{kJ}\\).',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('96485*E/285800*100', 'Per ogni mole di acqua si scambiano due moli di elettroni.'),
        ('2*96485*E/241800*100', 'Il calore di riferimento è quello indicato, con acqua liquida.'),
        ('E/1.229*100', 'Si confronta il lavoro elettrico con il calore della combustione.'),
        ('100', 'Una parte dell’energia resta come calore.'),
    ],
)

m(
    'pc23-titolazione',
    'titolazione redox',
    [k('titolazione redox')],
    'media',
    110,
    [v('cp', 0.01, 0.05, 0.005), v('Vp', 5.0, 25.0, 0.5), vs('Vf', [10, 20, 25, 50])],
    ['abs(cp)'],
    '5*cp*Vp/Vf',
    'risposta*Vf-5*cp*Vp',
    'Per titolare \\({{Vf}}\\ \\mathrm{mL}\\) di una soluzione di ferro(II) servono \\({{Vp}}\\ \\mathrm{mL}\\) di permanganato \\({{cp}}\\ \\mathrm M\\), secondo \\(\\mathrm{MnO_4^-}+5\\,\\mathrm{Fe^{2+}}+8\\,\\mathrm{H^+}\\to\\mathrm{Mn^{2+}}+5\\,\\mathrm{Fe^{3+}}+4\\,\\mathrm{H_2O}\\). Quale concentrazione ha il ferro(II)?',
    'Le millimoli di permanganato sono \\({{cp*Vp}}\\); quelle di ferro cinque volte tante, \\({{5*cp*Vp}}\\), in \\({{Vf}}\\ \\mathrm{mL}\\): \\({{risposta*1000|1}}\\ \\mathrm{mM}\\).',
    format='\\({{valore*1000|1}}\\ \\mathrm{mM}\\)',
    distractors=[
        ('cp*Vp/Vf', 'Ogni ione permanganato ossida cinque ioni ferro(II).'),
        ('cp*Vp/Vf/5', 'Il rapporto dei coefficienti è rovesciato.'),
        ('5*cp*Vf/Vp', 'Il rapporto dei volumi è rovesciato.'),
        ('5*cp', 'I volumi delle due soluzioni contano.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('chemistry-23')
