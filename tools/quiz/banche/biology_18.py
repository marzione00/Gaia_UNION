# Banca di biology-18 «Estremofili» (2.6.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('biology-18')
k = lambda *p: cerca(C, *p)
B = Banca('biology-18', 92, 'Biologia', 'base', 'Estremofili · modelli parametrici')
m = B.modello


def sci(x, d=2):
    return '{{' + f'{x}/pow(10,floor(log10({x})))|{d}' + '}}\\cdot10^{' + '{{' + f'floor(log10({x}))' + '}}' + '}'


m(
    'pb18-ipertermofilo',
    'ipertermofili',
    [k('ipertermofilo'), k('estremofilo')],
    'base',
    70,
    [v('T', 85, 110)],
    ['abs(T)'],
    '1',
    '0',
    'Un archeo isolato da una sorgente idrotermale cresce al meglio a \\({{T}}\\ ^\\circ\\mathrm C\\) e smette di crescere sotto 60 °C. Come si classifica?',
    'Richiede alte temperature per crescere al meglio, con un ottimo sopra 80 °C: è un ipertermofilo, un vero estremofilo. Il record di crescita appartiene a un ceppo di \\(\\textit{Methanopyrus kandleri}\\), a 122 °C sotto pressione.',
    choices=[
        ('ipertermofilo', None),
        ('psicrofilo', 'Gli psicrofili crescono al meglio al freddo.'),
        ('estremotollerante', 'L’organismo richiede il caldo, e lo preferisce.'),
        ('alofilo', 'La classificazione riguarda la temperatura.'),
        ('mesofilo', 'I mesofili crescono a temperature moderate, come 37 °C.'),
    ],
)

m(
    'pb18-psicrofilo',
    'psicrofili',
    [k('psicrofilo')],
    'base',
    70,
    [v('T', -5, 14)],
    ['abs(T)+1'],
    '1',
    '0',
    'Un batterio del ghiaccio marino cresce al meglio a \\({{T}}\\ ^\\circ\\mathrm C\\) e non cresce sopra 20 °C. Come si classifica?',
    'Uno psicrofilo ha la temperatura ottimale di crescita sotto 15 °C, con membrane ricche di acidi grassi insaturi o ramificati ed enzimi flessibili. Nelle vene di salamoia del permafrost la crescita batterica arriva fino a −15 °C.',
    choices=[
        ('psicrofilo', None),
        ('ipertermofilo', 'Gli ipertermofili richiedono temperature sopra 80 °C.'),
        ('acidofilo', 'La classificazione riguarda la temperatura.'),
        ('piezofilo', 'I piezofili preferiscono le alte pressioni.'),
        ('xerofilo', 'Gli xerofili tollerano la scarsità d’acqua.'),
    ],
)

m(
    'pb18-tollerante',
    'estremofili ed estremotolleranti',
    [k('estremotollerante')],
    'media',
    80,
    [v('s', 5, 25)],
    ['abs(s)'],
    '1',
    '0',
    'Un lievito cresce al meglio in acqua dolce, ma continua a crescere, più lentamente, con il \\({{s}}\\%\\) di sale. Come si classifica rispetto al sale?',
    'Un estremotollerante sopporta la condizione estrema senza preferirla, e cresce meglio in condizioni ordinarie. Un estremofilo, invece, richiede la condizione estrema per crescere al meglio.',
    choices=[
        ('estremotollerante', None),
        ('estremofilo alofilo', 'Un alofilo cresce al meglio nel sale.'),
        ('psicrofilo', 'La classificazione riguarda il sale.'),
        ('quiescente', 'Il lievito continua a crescere.'),
        ('radiotollerante', 'La condizione è la salinità.'),
    ],
)

m(
    'pb18-sopravvivenza',
    'crescita e sopravvivenza',
    [k('crescita e sopravvivenza')],
    'media',
    80,
    [v('T', 90, 112)],
    ['abs(T)'],
    '1',
    '0',
    'Cellule di un archeo restano vive dopo un’ora a 121 °C in autoclave, senza moltiplicarsi, e tornano a crescere a \\({{T}}\\ ^\\circ\\mathrm C\\). Che cosa mostra il dato a 121 °C?',
    'Mostra la sopravvivenza, cellule vive che non si dividono; la crescita richiede divisioni. Confondere le due cose sposta i limiti della vita: il record di crescita, 122 °C, è diverso dai record di sopravvivenza.',
    choices=[
        ('la sopravvivenza, senza crescita', None),
        ('la crescita a 121 °C', 'Le cellule non si moltiplicano a quella temperatura.'),
        ('la morte di tutte le cellule', 'Le cellule restano vive.'),
        ('un nuovo record di crescita', 'Un record di crescita richiede divisioni cellulari.'),
        ('una contaminazione', 'Il dato è coerente con la tolleranza dell’archeo.'),
    ],
)

m(
    'pb18-acidofilo',
    'acidofili',
    [k('acidofilo')],
    'media',
    90,
    [v('pe', 0.0, 3.0, 0.1), v('pi', 4.0, 7.0, 0.1)],
    ['abs(pi-pe)'],
    'pow(10,pi-pe)',
    'risposta/pow(10,pi-pe)-1',
    'Un acidofilo vive a pH \\({{pe|1}}\\) e mantiene il citoplasma a pH \\({{pi|1}}\\). Di quante volte la concentrazione di ioni idrogeno all’esterno supera quella interna?',
    'La differenza è di \\({{pi-pe|1}}\\) unità di pH, cioè un fattore \\(10^{ {{pi-pe|1}} }\\simeq'
    + sci('risposta')
    + '\\). Le membrane degli acidofili sono pochissimo permeabili ai protoni.',
    format='\\(' + sci('valore') + '\\)',
    distractors=[
        ('pi-pe', 'Il pH è un logaritmo: ogni unità vale un fattore dieci.'),
        ('pow(10,pi-pe)/10', 'Il fattore è \\(10^{\\Delta\\mathrm{pH}}\\).'),
        ('(pi-pe)*10', 'Le differenze di pH diventano potenze di dieci.'),
        ('pow(2,pi-pe)', 'Ogni unità di pH vale un fattore dieci.'),
    ],
)

m(
    'pb18-protoni',
    'l’acido come risorsa',
    [k('acidofilo')],
    'alta',
    100,
    [v('d', 1.0, 5.0, 0.1), v('T', 280, 370, 5)],
    ['abs(d)'],
    '2.303*8.314*T*d/1000',
    'risposta-2.303*8.314*T*d/1000',
    'Un acidofilo a \\({{T}}\\ \\mathrm K\\) mantiene un gradiente di \\({{d|1}}\\) unità di pH attraverso la membrana. Quanta energia libera un protone che entra, \\(|\\Delta G|=2{,}303\\,RT\\,\\Delta\\mathrm{pH}\\)?',
    'Si ottiene \\(2{,}303\\cdot8{,}314\\cdot{{T}}\\cdot{{d|1}}\\ \\mathrm{J/mol}\\simeq{{risposta|1}}\\ \\mathrm{kJ/mol}\\). Due o tre protoni bastano a sintetizzare un ATP: l’ambiente acido è anche una risorsa.',
    format='\\({{valore|1}}\\ \\mathrm{kJ/mol}\\)',
    distractors=[
        ('8.314*T*d/1000', 'Il pH usa il logaritmo decimale: serve il fattore 2,303.'),
        ('2.303*8.314*T*d', 'Il risultato in joule va diviso per mille.'),
        ('2.303*8.314*(T-273)*d/1000', 'La temperatura è già in kelvin.'),
        ('2.303*8.314*T/1000', 'L’energia è proporzionale alla differenza di pH.'),
    ],
)

m(
    'pb18-alcalofilo',
    'alcalofili',
    [k('alcalofilo')],
    'base',
    70,
    [v('p', 9.5, 12.5, 0.1)],
    ['abs(p)'],
    '1',
    '0',
    'Un batterio isolato dalle acque di una miniera profonda cresce al meglio a pH \\({{p|1}}\\). Come si classifica?',
    'Un alcalofilo cresce al meglio in ambienti basici; \\(\\textit{Alkaliphilus transvaalensis}\\), da una miniera d’oro sudafricana, cresce fino a pH 12,5.',
    choices=[
        ('alcalofilo', None),
        ('acidofilo', 'Gli acidofili preferiscono pH molto bassi.'),
        ('alofilo', 'La classificazione riguarda il pH.'),
        ('piezofilo', 'La classificazione riguarda il pH.'),
        ('neutrofilo', 'Un neutrofilo preferisce pH vicini a 7.'),
    ],
)

m(
    'pb18-piezofilo',
    'piezofili',
    [k('piezofilo')],
    'media',
    90,
    [v('h', 1000, 11000, 100)],
    ['abs(h)'],
    '0.1+1025*9.81*h*1e-6',
    'risposta-0.1-1025*9.81*h*1e-6',
    'Un archeo è isolato a \\({{h}}\\ \\mathrm m\\) di profondità nell’oceano. Quale pressione sopporta, in megapascal, con \\(\\rho=1025\\ \\mathrm{kg/m^3}\\) e la pressione atmosferica di 0,1 MPa?',
    'Si ha \\(p\\simeq0{,}1+1025\\cdot9{,}81\\cdot{{h}}\\cdot10^{-6}\\simeq{{risposta|1}}\\ \\mathrm{MPa}\\). I piezofili crescono meglio ad alta pressione, con membrane ricche di acidi grassi insaturi.',
    format='\\({{valore|1}}\\ \\mathrm{MPa}\\)',
    distractors=[
        ('1025*9.81*h*1e-3', 'Un megapascal vale \\(10^6\\ \\mathrm{Pa}\\).'),
        ('0.1+1025*h*1e-6', 'La pressione idrostatica contiene \\(g\\).'),
        ('0.1+1025*9.81*h*1e-5', 'Un megapascal vale \\(10^6\\ \\mathrm{Pa}\\).'),
        ('1025*9.81*h*1e-6/2', 'Conta tutta la colonna d’acqua.'),
    ],
)

m(
    'pb18-lune',
    'pressioni sotto il ghiaccio',
    [k('piezofilo')],
    'media',
    90,
    [vs('g', [0.113, 1.31, 1.35, 1.43]), v('h', 10, 150, 5)],
    ['abs(h)'],
    '1000*g*h*1000*1e-6',
    'risposta-1000*g*h*1000*1e-6',
    'Sotto il ghiaccio di un satellite con gravità \\({{g}}\\ \\mathrm{m/s^2}\\) l’oceano raggiunge il fondo a \\({{h}}\\ \\mathrm{km}\\) di profondità. Quale pressione c’è sul fondo, con densità media 1000 kg/m³?',
    'Si ha \\(p\\simeq1000\\cdot{{g}}\\cdot{{h}}\\cdot10^3\\ \\mathrm{Pa}\\simeq{{risposta|1}}\\ \\mathrm{MPa}\\). Su Encelado, con gravità debole, la pressione resta moderata anche a decine di chilometri.',
    format='\\({{valore|1}}\\ \\mathrm{MPa}\\)',
    distractors=[
        ('1000*9.81*h*1000*1e-6', 'Va usata la gravità del satellite.'),
        ('1000*g*h*1000*1e-5', 'Quel valore è in bar: un megapascal vale dieci bar.'),
        ('1000*g*h*1000*1e-3', 'Un megapascal vale \\(10^6\\ \\mathrm{Pa}\\).'),
        ('1000*g*h*1000*1e-6/2', 'Conta tutta la colonna d’acqua.'),
    ],
)

m(
    'pb18-raoult',
    'l’attività dell’acqua',
    [k("attività dell'acqua")],
    'media',
    90,
    [v('n', 0.2, 6.0, 0.05), vs('i', [1, 2, 3])],
    ['abs(n)'],
    '55.5/(55.5+i*n)',
    'risposta-55.5/(55.5+i*n)',
    'Un chilogrammo d’acqua, 55,5 moli, contiene \\({{n|2}}\\) moli di un soluto che si scioglie in \\({{i}}\\) particelle. Quanto vale l’attività dell’acqua secondo la legge di Raoult?',
    'L’attività è la frazione molare dell’acqua: \\(55{,}5/(55{,}5+{{i}}\\cdot{{n|2}})\\simeq{{risposta|3}}\\). Conta il numero di particelle disciolte; in soluzioni concentrate il valore reale è più basso.',
    format='\\({{valore|3}}\\)',
    distractors=[
        ('55.5/(55.5+n)', 'Il soluto si scioglie in più particelle.'),
        ('i*n/(55.5+i*n)', 'Quella è la frazione molare del soluto.'),
        ('i*n/55.5', 'Quello è il rapporto fra particelle di soluto e molecole d’acqua.'),
        ('55.5/(55.5-i*n)', 'Le particelle si aggiungono al totale.'),
    ],
)

m(
    'pb18-alofilo',
    'alofili e soluti compatibili',
    [k('alofilo'), k('soluto compatibile')],
    'media',
    80,
    [v('s', 10, 30)],
    ['abs(s)'],
    '1',
    '0',
    'Un’alga vive in una salina al \\({{s}}\\%\\) di sale e accumula glicina betaina nel citoplasma. A che cosa serve?',
    'La glicina betaina è un soluto compatibile: bilancia la pressione osmotica, impedendo alla cellula di perdere acqua, senza disturbare le proteine. Altri alofili accumulano invece sali di potassio, con proteine adattate.',
    choices=[
        ('bilancia la pressione osmotica senza disturbare le proteine', None),
        ('fornisce energia con la sua ossidazione', 'Il soluto serve all’equilibrio osmotico.'),
        ('rende il citoplasma più salato del mare', 'Il soluto è organico, e compatibile con le proteine.'),
        ('protegge dalla radiazione', 'La funzione è osmotica.'),
        ('è un enzima', 'È una piccola molecola organica.'),
    ],
)

m(
    'pb18-xerofilo',
    'il limite dell’acqua disponibile',
    [k('xerofilo'), k('limite di attività')],
    'base',
    70,
    [v('a', 0.50, 0.59, 0.002)],
    ['abs(a)'],
    '1',
    '0',
    'Una muffa xerofila viene posta su un substrato con attività dell’acqua \\({{a|3}}\\). Che cosa ci si aspetta?',
    'Nessun organismo conosciuto si moltiplica sotto circa 0,6 di attività dell’acqua, un limite che sembra comune ai tre domini; molti però sopravvivono in quiescenza.',
    choices=[
        ('che non cresca, anche se può sopravvivere quiescente', None),
        ('che cresca più in fretta che in acqua', 'Sotto 0,6 nessun organismo noto si moltiplica.'),
        ('che muoia sempre all’istante', 'Molti organismi sopravvivono quiescenti.'),
        ('che diventi alofila', 'L’attività dell’acqua impone un limite fisico.'),
        ('che produca acqua dal nulla', 'L’organismo dipende dall’acqua disponibile.'),
    ],
)

m(
    'pb18-eutettico',
    'salamoie e punto eutettico',
    [k('punto eutettico'), k('salamoia')],
    'alta',
    110,
    [v('t', -50, -5)],
    ['abs(t)'],
    'exp(-6010/8.314*(1/(t+273.15)-1/273.15))',
    'risposta-exp(-6010/8.314*(1/(t+273.15)-1/273.15))',
    'Una salamoia è in equilibrio con il ghiaccio a \\({{t}}\\ ^\\circ\\mathrm C\\). Con \\(\\ln a_w=-\\frac{\\Delta H_\\mathrm{fus}}{R}(\\frac1T-\\frac1{T_0})\\) e \\(\\Delta H_\\mathrm{fus}=6010\\ \\mathrm{J/mol}\\), quale attività ha la sua acqua?',
    'Con \\(T={{t+273.15|2}}\\ \\mathrm K\\) si ottiene \\(a_w\\simeq{{risposta|3}}\\). L’equilibrio con il ghiaccio fissa l’attività: al punto eutettico del cloruro di sodio, circa −21 °C, la soluzione satura ha \\(a_w\\simeq0{,}80\\); sotto −40 °C si scende verso il limite della vita.',
    format='\\({{valore|3}}\\)',
    distractors=[
        ('exp(-6010/(8.314*(t+273.15)))', 'Conta la differenza fra gli inversi delle due temperature.'),
        ('exp(6010/8.314*(1/(t+273.15)-1/273.15))', 'Sotto zero l’attività è minore di uno.'),
        ('(t+273.15)/273.15', 'La dipendenza dalla temperatura è esponenziale.'),
        ('exp(-6010*(1/(t+273.15)-1/273.15))', 'Al denominatore compare \\(R\\).'),
    ],
    avanzato=True,
)

m(
    'pb18-d10',
    'radiotolleranti',
    [k('radiotollerante')],
    'media',
    90,
    [v('D', 1, 60), vs('d10', [0.3, 2, 5, 10])],
    ['max(0,D/d10-1)*max(0,15-D/d10)'],
    'pow(10,-D/d10)',
    'risposta/pow(10,-D/d10)-1',
    'Una popolazione ha dose decimale \\(D_{10}={{d10}}\\ \\mathrm{kGy}\\). Quale frazione sopravvive a \\({{D}}\\ \\mathrm{kGy}\\)?',
    'Ogni dose decimale riduce i sopravvissuti di dieci volte: \\(S=10^{-{{D}}/{{d10}}}\\simeq'
    + sci('risposta')
    + '\\). \\(\\textit{Deinococcus radiodurans}\\), con \\(D_{10}\\simeq10\\ \\mathrm{kGy}\\), a 10 kGy perde un solo ordine di grandezza; \\(\\textit{E. coli}\\), con 0,3 kGy, ne perderebbe più di trenta.',
    format='\\(' + sci('valore') + '\\)',
    distractors=[
        ('pow(10,-d10/D)', 'L’esponente è la dose divisa per la dose decimale.'),
        ('exp(-D/d10)', 'La dose decimale si riferisce a un fattore dieci.'),
        ('pow(2,-D/d10)', 'La dose decimale riduce di dieci volte.'),
        ('pow(10,-D/d10/2)', 'L’esponente è \\(D/D_{10}\\).'),
    ],
)

m(
    'pb18-sterilita',
    'quale dose serve',
    [k('radiotollerante')],
    'media',
    90,
    [v('e', 3, 9), v('d10', 0.3, 12.0, 0.1), vs('obj', [1, 0.1, 0.01, 0.001])],
    ['abs(d10)'],
    'd10*(e-log10(obj))',
    'risposta-d10*(e-log10(obj))',
    'Un oggetto porta \\(10^{ {{e}} }\\) cellule con \\(D_{10}={{d10|1}}\\ \\mathrm{kGy}\\). Quale dose rende il numero atteso di sopravvissuti pari a \\({{obj}}\\)?',
    'Serve \\(N\\cdot10^{-D/D_{10}}={{obj}}\\), cioè \\(D=D_{10}\\log_{10}(N/{{obj}})\\simeq{{risposta|1}}\\ \\mathrm{kGy}\\). Un numero atteso minore di uno significa che soltanto una parte degli oggetti conserverebbe una cellula viva: la sterilità è una probabilità.',
    format='\\({{valore|1}}\\ \\mathrm{kGy}\\)',
    distractors=[
        ('d10*e', 'Il traguardo è un numero atteso di sopravvissuti dato nel testo.'),
        ('d10*(e*ln(10)-ln(obj))', 'La dose decimale usa il logaritmo decimale.'),
        ('(e-log10(obj))/d10', 'Ogni ordine di grandezza richiede una dose decimale.'),
        ('d10*(e-log10(obj))/2', 'Ogni fattore dieci richiede un’intera dose decimale.'),
    ],
)

m(
    'pb18-spalla',
    'la spalla di resistenza',
    [k('radiotollerante')],
    'media',
    100,
    [v('s', 1, 8), v('D', 10, 60, 5), vs('d10', [5, 10])],
    ['max(0,D-s-1)'],
    'pow(10,-(D-s)/d10)',
    'risposta/pow(10,-(D-s)/d10)-1',
    'Un ceppo resiste senza perdite fino a \\({{s}}\\ \\mathrm{kGy}\\); oltre questa dose la sopravvivenza cala con \\(D_{10}={{d10}}\\ \\mathrm{kGy}\\). Quale frazione sopravvive a \\({{D}}\\ \\mathrm{kGy}\\)?',
    'Conta soltanto la dose oltre la spalla, \\({{D-s}}\\ \\mathrm{kGy}\\): \\(S=10^{-{{D-s}}/{{d10}}}\\simeq'
    + sci('risposta')
    + '\\). Il modello senza spalla sottostimerebbe i sopravvissuti.',
    format='\\(' + sci('valore') + '\\)',
    distractors=[
        ('pow(10,-D/d10)', 'Fino alla spalla la popolazione non perde cellule.'),
        ('pow(10,-(D+s)/d10)', 'La spalla si sottrae alla dose.'),
        ('pow(10,-s/d10)', 'Conta la dose oltre la spalla.'),
        ('exp(-(D-s)/d10)', 'La dose decimale si riferisce a un fattore dieci.'),
    ],
)

m(
    'pb18-dimezzante',
    'la dose dimezzante',
    [k('dose dimezzante')],
    'media',
    80,
    [v('d10', 0.2, 15.0, 0.1)],
    ['abs(d10)'],
    'd10*log10(2)',
    'risposta-d10*log10(2)',
    'Una popolazione ha dose decimale \\({{d10|1}}\\ \\mathrm{kGy}\\). Quanto vale la dose dimezzante, che riduce i sopravvissuti alla metà?',
    'Serve \\(10^{-D/D_{10}}=1/2\\), cioè \\(D=D_{10}\\log_{10}2\\simeq0{,}301\\,D_{10}\\simeq{{risposta|2}}\\ \\mathrm{kGy}\\). Il rapporto fra le due dosi è \\(\\log_2 10\\simeq3{,}32\\): trascurarlo produce errori di un fattore tre.',
    format='\\({{valore|2}}\\ \\mathrm{kGy}\\)',
    distractors=[
        ('d10/2', 'La dose dimezzante è \\(D_{10}\\log_{10}2\\).'),
        ('d10*ln(2)', 'La dose decimale è riferita al logaritmo decimale.'),
        ('d10*3.32', 'Il fattore 3,32 va diviso: la dose dimezzante è minore.'),
        ('d10/10', 'Mezzo e un decimo sono traguardi diversi.'),
    ],
)

m(
    'pb18-marte',
    'radiazione e tempo su Marte',
    [k('radiotollerante'), k('quiescenza')],
    'media',
    90,
    [v('D', 1, 50), v('r', 0.15, 0.30, 0.01)],
    ['abs(D)'],
    'D*1000/(r*1e-3)/365.25',
    'risposta-D*1000/(r*1e-3)/365.25',
    'Sulla superficie di Marte la dose cosmica è circa \\({{r|2}}\\ \\mathrm{mGy}\\) al giorno. In quanti anni un organismo quiescente, incapace di riparare il DNA, accumula \\({{D}}\\ \\mathrm{kGy}\\)?',
    'Si ha \\({{D}}\\cdot10^3/({{r|2}}\\cdot10^{-3})\\) giorni, cioè circa \\({{risposta|0}}\\) anni: tempi brevi rispetto ai milioni di anni da cui Marte è arido.',
    format='\\({{valore|0}}\\) anni',
    distractors=[
        ('D*1e6/(r*1e-3)/365.25', 'Un kilogray vale mille gray.'),
        ('D*1000/(r*1e-3)', 'Quel tempo è in giorni.'),
        ('D*1000/r/365.25', 'La dose giornaliera è in milligray.'),
        ('D*1000/(r*1e-3)/687', 'La domanda chiede anni terrestri: 687 giorni sono un anno marziano.'),
    ],
)

m(
    'pb18-spore',
    'la quiescenza',
    [k('quiescenza')],
    'base',
    70,
    [v('a', 1, 20)],
    ['abs(a)'],
    '1',
    '0',
    'Spore di \\(\\textit{Bacillus subtilis}\\) restano vive dopo \\({{a}}\\) anni in orbita, esposte al vuoto. Che cosa le rende così resistenti?',
    'Le endospore sono cellule a riposo con un nucleo disidratato, ricco di acido dipicolinico legato al calcio, e DNA rivestito da piccole proteine protettive. In quiescenza il metabolismo è quasi fermo, e la cellula aspetta condizioni migliori.',
    choices=[
        ('un nucleo disidratato con acido dipicolinico e DNA protetto', None),
        ('un metabolismo molto veloce', 'In quiescenza il metabolismo è quasi fermo.'),
        ('la fotosintesi', 'Le spore sono cellule a riposo, prive di attività fotosintetica.'),
        ('una spessa parete di ghiaccio', 'La protezione è chimica e strutturale.'),
        ('la moltiplicazione continua', 'Le spore restano a riposo.'),
    ],
)

m(
    'pb18-membrane',
    'adattamenti di membrana',
    [k('adattamento di membrana')],
    'media',
    80,
    [v('T', 85, 115)],
    ['abs(T)'],
    '1',
    '0',
    'Un archeo vive a \\({{T}}\\ ^\\circ\\mathrm C\\). Quale caratteristica della sua membrana lo aiuta?',
    'Le membrane degli archei hanno lipidi con legami etere, più resistenti all’idrolisi dei legami estere; in molti ipertermofili le catene attraversano l’intera membrana, che diventa un singolo strato. Al freddo, all’opposto, servono acidi grassi insaturi che restino fluidi.',
    choices=[
        ('lipidi con legami etere che formano un singolo strato', None),
        ('acidi grassi molto insaturi, che restano fluidi', 'Quella è la strategia degli psicrofili.'),
        ('l’assenza di membrana', 'Ogni cellula ha una membrana.'),
        ('una membrana di proteine soltanto', 'La membrana resta fatta di lipidi.'),
        ('una parete di ghiaccio', 'A quelle temperature l’acqua è liquida sotto pressione.'),
    ],
)

m(
    'pb18-limite',
    'il limite di temperatura',
    [k('limite di temperatura')],
    'media',
    90,
    [v('pv', 5.0, 22.0, 0.5)],
    ['abs(pv)'],
    '(pv-0.1)*1e3/(1025*9.81)',
    'risposta-(pv-0.1)*1e3/(1025*9.81)',
    'Per restare liquida l’acqua di una sorgente richiede una pressione di almeno \\({{pv|1}}\\ \\mathrm{MPa}\\). A quale profondità minima, in kilometri, deve trovarsi, con \\(\\rho=1025\\ \\mathrm{kg/m^3}\\) e 0,1 MPa di pressione atmosferica?',
    'Si ha \\(h\\simeq({{pv|1}}-0{,}1)\\cdot10^6/(1025\\cdot9{,}81)\\ \\mathrm m\\simeq{{risposta|2}}\\ \\mathrm{km}\\). Il fluido può superare di molto il limite della vita, 122 °C: gli organismi vivono nelle pareti e nelle zone di mescolamento.',
    format='\\({{valore|2}}\\ \\mathrm{km}\\)',
    distractors=[
        ('pv*1e3/1025', 'La pressione idrostatica contiene \\(g\\).'),
        ('(pv-0.1)*1e6/(1025*9.81)', 'Quella profondità è in metri.'),
        ('(pv-0.1)*1e3/(1025*9.81)/2', 'Conta tutta la colonna d’acqua.'),
        ('(pv-0.1)*1e3/9.81', 'La densità dell’acqua va al denominatore.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('biology-18')
