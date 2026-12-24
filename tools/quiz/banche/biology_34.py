# Banca di biology-34 «Panspermia e protezione planetaria» (2.6.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v

C = carta('biology-34')
k = lambda *p: cerca(C, *p)
B = Banca('biology-34', 108, 'Biologia', 'base', 'Panspermia e protezione planetaria · modelli parametrici')
m = B.modello


def sci(x, d=2):
    return '{{' + f'{x}/pow(10,floor(log10({x})))|{d}' + '}}\\cdot10^{' + '{{' + f'floor(log10({x}))' + '}}' + '}'


m(
    'pb34-riduzioni',
    'quante riduzioni decimali in un viaggio',
    [k('dose decimale'), k('dose annua')],
    'media',
    100,
    [v('d', 0.001, 1.000, 0.001), v('t', 0.5, 20.0, 0.5), v('D', 0.5, 10.0, 0.5)],
    ['abs(d)'],
    '1000*d*t/D',
    'risposta/(1000*d*t/D)-1',
    'Spore con dose decimale di \\({{D|1}}\\ \\mathrm{kGy}\\) viaggiano per \\({{t|1}}\\) milioni di anni dentro una roccia che lascia passare \\({{d|3}}\\ \\mathrm{Gy}\\) all’anno. Quante riduzioni di dieci volte subisce la popolazione, con \\(S=10^{-dt/D_{10}}\\)?',
    'La dose accumulata è \\({{d|3}}\\cdot{{t|1}}\\cdot10^6\\simeq'
    + sci('d*t*1e6')
    + '\\ \\mathrm{Gy}\\); divisa per \\({{D*1000|0}}\\ \\mathrm{Gy}\\) dà circa \\('
    + sci('risposta')
    + '\\) riduzioni decimali. La schermatura della roccia decide se qualche spora arriva viva.',
    format='\\(' + sci('valore') + '\\)',
    distractors=[
        ('d*t/D', 'Il tempo va in anni e la dose decimale in gray.'),
        ('d*t*1e6/D', 'Un kilogray vale mille gray.'),
        ('D/(1000*d*t)', 'Il numero di riduzioni è la dose accumulata divisa per la dose decimale.'),
        ('1000*d*t/D*ln(10)', 'Con la dose decimale la legge è già in base dieci.'),
    ],
)

m(
    'pb34-frazione',
    'quante spore restano',
    [k('dose decimale')],
    'base',
    80,
    [v('d', 1, 50), v('t', 1, 100), v('D', 500, 5000, 100)],
    ['max(0,d*t/D-0.1)', 'max(0,2-d*t/D)', 'max(0,abs(pow(10,-d*t/D)-0.5)-0.05)'],
    '100*pow(10,-d*t/D)',
    'risposta-100*pow(10,-d*t/D)',
    'Con una dose annua di \\({{d}}\\ \\mathrm{Gy}\\) e una dose decimale di \\({{D}}\\ \\mathrm{Gy}\\), quale percentuale di spore sopravvive dopo \\({{t}}\\) anni?',
    'Si ha \\(S=10^{-{{d}}\\cdot{{t}}/{{D}}}=10^{-{{d*t/D|3}}}\\simeq{{risposta|1}}\\%\\). Ogni dose decimale riduce di dieci volte i sopravvissuti.',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('100*exp(-d*t/D)', 'La dose decimale riduce di dieci volte, quindi la base è dieci.'),
        ('100*pow(2,-d*t/D)', 'La dose decimale riduce di dieci volte i sopravvissuti.'),
        ('100*pow(10,-d/D)', 'La dose accumulata è la dose annua per il tempo.'),
        ('100*(1-pow(10,-d*t/D))', 'Quella è la percentuale di spore uccise.'),
    ],
)

m(
    'pb34-decimale',
    'ogni quanto si perde un fattore dieci',
    [k('dose decimale'), k('schermatura')],
    'media',
    90,
    [v('D', 0.5, 20.0, 0.5), v('d', 0.5, 700.0, 0.5)],
    ['abs(D)'],
    'D*1e6/d',
    'risposta/(D*1e6/d)-1',
    'Spore con dose decimale di \\({{D|1}}\\ \\mathrm{kGy}\\) ricevono \\({{d|1}}\\ \\mathrm{mGy}\\) all’anno. Ogni quanti anni il numero di sopravvissuti si riduce di dieci volte?',
    'Il tempo è \\(D_{10}/d={{D|1}}\\cdot10^6\\ \\mathrm{mGy}/{{d|1}}\\ \\mathrm{mGy}\\) all’anno, circa \\('
    + sci('risposta')
    + '\\) anni. Dietro una schermatura leggera, con 0,17 Gy all’anno, spore da 2 kGy perdono un fattore dieci ogni dodicimila anni circa; nel cuore di una roccia ogni due milioni di anni.',
    format='\\(' + sci('valore') + '\\) anni',
    distractors=[
        ('D/d', 'Dose decimale e dose annua vanno espresse nella stessa unità.'),
        ('d/(D*1e6)', 'Il tempo è la dose decimale divisa per la dose annua.'),
        ('D*1e3/d', 'Un kilogray vale un milione di milligray.'),
        ('D*1e6/d*ln(10)', 'Il tempo di riduzione decimale è \\(D_{10}/d\\).'),
    ],
)

m(
    'pb34-viaggio-max',
    'quanto può durare il viaggio',
    [k('traversata'), k('dose decimale')],
    'media',
    100,
    [v('kk', 2, 12), v('D', 0.5, 10.0, 0.5), v('d', 0.001, 1.000, 0.001)],
    ['abs(D)'],
    'kk*D*1000/d',
    'risposta/(kk*D*1000/d)-1',
    'Spore con dose decimale di \\({{D|1}}\\ \\mathrm{kGy}\\) viaggiano ricevendo \\({{d|3}}\\ \\mathrm{Gy}\\) all’anno. Per quanti anni possono viaggiare lasciando viva almeno una cellula su \\(10^{ {{kk}} }\\)?',
    'Servono \\({{kk}}\\) riduzioni decimali, cioè una dose di \\({{kk}}\\cdot{{D|1}}\\ \\mathrm{kGy}\\); con \\({{d|3}}\\ \\mathrm{Gy}\\) all’anno occorrono circa \\('
    + sci('risposta')
    + '\\) anni. Con una buona schermatura la radiazione smette di essere il limite.',
    format='\\(' + sci('valore') + '\\) anni',
    distractors=[
        ('D*1000/d', 'Serve una riduzione decimale per ogni fattore dieci.'),
        ('kk*D/d', 'La dose decimale va espressa in gray.'),
        ('pow(10,kk)*D*1000/d', 'Il numero di riduzioni decimali è l’esponente.'),
        ('kk*D*1000/d*ln(10)', 'Con la dose decimale la legge è già in base dieci.'),
    ],
)

m(
    'pb34-rad',
    'la dose del viaggio verso Marte',
    [k('dose annua'), k('raggi cosmici galattici')],
    'base',
    70,
    [v('x', 0.10, 5.00, 0.01)],
    ['abs(x)'],
    'x*0.36525',
    'risposta/(x*0.36525)-1',
    'Uno strumento a bordo di una sonda misura una dose di \\({{x|2}}\\) milligray al giorno, dovuta soprattutto ai raggi cosmici galattici. Quanti gray all’anno sono?',
    'Si ha \\({{x|2}}\\cdot10^{-3}\\cdot365{,}25\\simeq'
    + sci('risposta')
    + '\\ \\mathrm{Gy}\\) all’anno. Lo strumento RAD misurò circa 0,46 mGy al giorno, cioè 0,17 Gy all’anno, durante il viaggio del 2011-2012.',
    format='\\(' + sci('valore') + '\\ \\mathrm{Gy}\\)',
    distractors=[
        ('x*365.25', 'Quel valore è in milligray.'),
        ('x*365.25/1e6', 'Un milligray vale \\(10^{-3}\\) gray.'),
        ('x/365.25', 'La dose annua è la dose giornaliera per il numero di giorni.'),
        ('x*0.36525*24', 'La dose è data per giorno.'),
    ],
)

m(
    'pb34-calore',
    'il calore dell’ingresso',
    [k('ingresso in atmosfera')],
    'media',
    90,
    [v('kk', 0.3, 2.0, 0.1), v('t', 2, 60)],
    ['abs(kk)'],
    'sqrt(kk*t)',
    'risposta-sqrt(kk*t)',
    'Durante l’ingresso in atmosfera la superficie di un meteorite si scalda per circa \\({{t}}\\) s. Il calore penetra per una distanza dell’ordine di \\(\\sqrt{\\kappa t}\\), con diffusività \\(\\kappa={{kk|1}}\\cdot10^{-6}\\ \\mathrm{m^2/s}\\). Quanto è profonda, in millimetri?',
    'Si ha \\(\\sqrt{ {{kk|1}}\\cdot10^{-6}\\cdot{{t}} }\\simeq'
    + sci('risposta/1000')
    + '\\ \\mathrm m\\), cioè circa \\('
    + sci('risposta')
    + '\\) mm: l’interno di una roccia di qualche centimetro resta freddo.',
    format='\\(' + sci('valore') + '\\) mm',
    distractors=[
        ('kk*t', 'La profondità cresce con la radice del tempo.'),
        ('sqrt(kk*t)*1000', 'Quel valore è in micrometri.'),
        ('sqrt(kk*t)/1000', 'Quel valore è in metri.'),
        ('sqrt(kk)*t', 'Va estratta la radice del prodotto \\(\\kappa t\\).'),
    ],
)

m(
    'pb34-fuga',
    'la velocità per andarsene',
    [k('velocità di fuga')],
    'media',
    90,
    [v('M', 0.01, 2.00, 0.01), v('R', 0.20, 1.60, 0.01)],
    [
        'max(0,5.51*M/pow(R,3)-1.5)',
        'max(0,8-5.51*M/pow(R,3))',
        'max(0,abs(M/R-1)-0.08)',
        'max(0,abs(R-1)-0.05)',
        'max(0,abs(M/R-0.5)-0.04)',
        'max(0,abs(pow(R,3)/(M*M)-1)-0.05)',
    ],
    '11.19*sqrt(M/R)',
    'risposta-11.19*sqrt(M/R)',
    'Un corpo roccioso ha massa \\({{M|2}}\\) e raggio \\({{R|2}}\\) in unità terrestri. Con \\(v_f=\\sqrt{2GM/R}\\) e la velocità di fuga terrestre di 11,19 km/s, quale velocità serve a una roccia per lasciarlo?',
    'La velocità di fuga va con \\(\\sqrt{M/R}\\): \\(11{,}19\\sqrt{ {{M|2}}/{{R|2}} }\\simeq{{risposta|2}}\\ \\mathrm{km/s}\\). Per Marte circa 5,0 km/s.',
    format='\\({{valore|2}}\\ \\mathrm{km/s}\\)',
    distractors=[
        ('11.19*M/R', 'La velocità di fuga va con la radice di \\(M/R\\).'),
        ('11.19*sqrt(R/M)', 'Un corpo più massiccio trattiene di più.'),
        ('7.91*sqrt(M/R)', 'Quella è la velocità di un’orbita radente, \\(\\sqrt2\\) volte minore.'),
        ('11.19*sqrt(M/(R*R))', 'La velocità di fuga va con \\(\\sqrt{M/R}\\).'),
    ],
)

m(
    'pb34-energia',
    'l’energia per chilogrammo',
    [k('energia specifica di fuga'), k('velocità di fuga')],
    'base',
    70,
    [v('vv', 1.00, 12.00, 0.01)],
    ['abs(vv)'],
    'vv*vv/2',
    'risposta-vv*vv/2',
    'Da un corpo con velocità di fuga di \\({{vv|2}}\\ \\mathrm{km/s}\\), quanta energia cinetica per chilogrammo, in MJ/kg, deve ricevere una roccia per sfuggire?',
    'Si ha \\(v^2/2=({{vv|2}}\\cdot10^3)^2/2\\ \\mathrm{J/kg}\\simeq{{risposta|2}}\\ \\mathrm{MJ/kg}\\). Per lasciare Marte circa 12,7 MJ/kg, per la Terra circa 62,6.',
    format='\\({{valore|2}}\\ \\mathrm{MJ/kg}\\)',
    distractors=[
        ('vv*vv', 'L’energia cinetica è \\(v^2/2\\) per chilogrammo.'),
        ('vv/2', 'L’energia cresce con il quadrato della velocità.'),
        ('vv*vv*500', 'Quel valore è in kJ/kg.'),
        ('vv*vv/4', 'L’energia cinetica è \\(v^2/2\\) per chilogrammo.'),
    ],
)

m(
    'pb34-asimmetria',
    'uno scambio asimmetrico',
    [k('energia specifica di fuga')],
    'media',
    80,
    [v('vv', 1.50, 10.40, 0.05)],
    ['abs(vv)'],
    'pow(11.19/vv,2)',
    'risposta-pow(11.19/vv,2)',
    'La velocità di fuga di un corpo è \\({{vv|2}}\\ \\mathrm{km/s}\\), quella della Terra 11,19 km/s. Quante volte l’energia per chilogrammo necessaria per lasciare la Terra supera quella per lasciare il corpo?',
    'Il rapporto è \\((11{,}19/{{vv|2}})^2\\simeq{{risposta|2}}\\). Con l’atmosfera densa che frena i frammenti, lo scambio di rocce va molto più facilmente verso la Terra.',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('11.19/vv', 'L’energia va con il quadrato della velocità.'),
        ('sqrt(11.19/vv)', 'L’energia va con il quadrato della velocità.'),
        ('pow(vv/11.19,2)', 'Lasciare la Terra richiede più energia.'),
        ('pow(11.19/vv,3)', 'L’energia va con il quadrato della velocità.'),
    ],
)

m(
    'pb34-trasferimento',
    'il viaggio più breve',
    [k('traversata')],
    'media',
    100,
    [v('r', 1.10, 5.50, 0.01)],
    ['max(0,abs(r-3.84)-0.15)'],
    '365.25*pow((1+r)/2,1.5)/2',
    'risposta-365.25*pow((1+r)/2,1.5)/2',
    'Un’orbita di trasferimento fra la Terra, a 1 UA, e un pianeta a \\({{r|2}}\\ \\mathrm{UA}\\) è un’ellisse con semiasse pari alla media delle due distanze. Con \\(T=a^{3/2}\\), in anni e UA, quanti giorni dura il viaggio, pari a mezzo periodo?',
    'Si ha \\(a={{(1+r)/2|3}}\\ \\mathrm{UA}\\) e \\(T\\simeq{{pow((1+r)/2,1.5)|3}}\\) anni; il viaggio dura circa \\({{risposta|0}}\\) giorni. Per Marte circa 259 giorni, contro i milioni di anni dei meteoriti.',
    format='\\({{valore|0}}\\) giorni',
    distractors=[
        ('365.25*pow((1+r)/2,1.5)', 'Il viaggio dura mezzo periodo.'),
        ('365.25*pow(r,1.5)/2', 'Il semiasse è la media delle due distanze.'),
        ('365.25*pow((1+r)/2,2/3)/2', 'Il periodo va con la potenza \\(3/2\\) del semiasse.'),
        ('365.25*(1+r)/4', 'Il periodo va con la potenza \\(3/2\\) del semiasse.'),
    ],
)

m(
    'pb34-carico',
    'da IVa a IVb',
    [k('carico biologico'), k('categorie COSPAR')],
    'base',
    80,
    [v('N1', 1000, 1000000, 1000), v('N2', 5, 300)],
    ['max(0,N1/N2-10)'],
    'log10(N1/N2)',
    'risposta-log10(N1/N2)',
    'Il carico biologico di un veicolo va ridotto da \\({{N1}}\\) a \\({{N2}}\\) spore. Di quante riduzioni decimali c’è bisogno?',
    'Il fattore è \\({{N1}}/{{N2}}\\simeq'
    + sci('N1/N2')
    + '\\), cioè \\(\\log_{10}\\) di quel numero: circa \\({{risposta|2}}\\) riduzioni decimali. Da 300 000 spore, limite della categoria IVa, a 30, livello dei Viking, servono quattro riduzioni.',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('N1/N2', 'Quello è il fattore di riduzione; le riduzioni decimali sono il suo logaritmo.'),
        ('ln(N1/N2)', 'Le riduzioni decimali si contano con il logaritmo in base dieci.'),
        ('log10(N1-N2)', 'Conta il rapporto fra i due carichi.'),
        ('log10(N1/N2)/2', 'Ogni riduzione decimale divide per dieci.'),
    ],
)

m(
    'pb34-forno',
    'temperatura e tempo di sterilizzazione',
    [k('sterilizzazione')],
    'alta',
    120,
    [v('T', 105, 135), v('z', 15, 30), v('D0', 0.2, 1.0, 0.1), v('tt', 5, 50)],
    ['max(0,abs(T-125)-2)'],
    'tt/(D0*pow(10,(125-T)/z))',
    'risposta-tt/(D0*pow(10,(125-T)/z))',
    'Per il calore secco il tempo di riduzione decimale vale \\(D(T)=D(125\\,°\\mathrm C)\\cdot10^{(125\\,°\\mathrm C-T)/z}\\), con \\(D(125\\,°\\mathrm C)={{D0|1}}\\) ore e \\(z={{z}}\\ °\\mathrm C\\). Quante riduzioni decimali si ottengono scaldando una sonda a \\({{T}}\\ °\\mathrm C\\) per \\({{tt}}\\) ore?',
    'Si ha \\(D({{T}}\\,°\\mathrm C)\\simeq{{D0*pow(10,(125-T)/z)|2}}\\) ore, e le riduzioni sono \\({{tt}}/{{D0*pow(10,(125-T)/z)|2}}\\simeq{{risposta|1}}\\). I Viking furono scaldati a 111,7 °C per trenta ore.',
    format='\\({{valore|1}}\\)',
    distractors=[
        ('tt/D0', 'Il tempo di riduzione dipende dalla temperatura.'),
        ('tt/(D0*pow(10,(T-125)/z))', 'A temperature più basse il tempo di riduzione si allunga.'),
        ('tt*D0*pow(10,(125-T)/z)', 'Le riduzioni sono il tempo diviso per \\(D(T)\\).'),
        ('tt/(D0*exp((125-T)/z))', 'Il fattore di temperatura è una potenza di dieci.'),
    ],
    avanzato=True,
)

m(
    'pb34-europa',
    'la probabilità di contaminare un oceano',
    [k('protezione planetaria'), k('contaminazione diretta')],
    'media',
    110,
    [
        v('N', 10000, 1000000, 10000),
        v('s', 0.0001, 0.0100, 0.0001),
        v('r', 0.00001, 0.00100, 0.00001),
        v('g', 0.01, 0.50, 0.01),
    ],
    ['abs(N)'],
    'N*s*r*g',
    'risposta/(N*s*r*g)-1',
    'Un veicolo verso una luna ghiacciata porta \\({{N}}\\) spore. Una frazione \\({{s|4}}\\) sopravvive al viaggio e alla radiazione, la probabilità di raggiungere l’oceano dopo un urto è \\({{r|5}}\\) e quella di crescervi \\({{g|2}}\\). Quanti organismi capaci di crescere nell’oceano ci si aspetta?',
    'Ogni tappa moltiplica: \\({{N}}\\cdot{{s|4}}\\cdot{{r|5}}\\cdot{{g|2}}\\simeq'
    + sci('risposta')
    + '\\). Il risultato va confrontato con il limite di \\(10^{-4}\\); per questo Galileo e Cassini sono state distrutte nei pianeti giganti.',
    format='\\(' + sci('valore') + '\\)',
    distractors=[
        ('N*s*r', 'Conta anche la probabilità di crescere nell’oceano.'),
        ('s*r*g', 'Va moltiplicato per il numero di spore a bordo.'),
        ('N*s*r*g*1e4', 'Quello è il rapporto con il limite di \\(10^{-4}\\).'),
        ('N*s*g', 'Conta anche la probabilità di raggiungere l’oceano.'),
    ],
)

m(
    'pb34-arrhenius',
    'spore spinte dalla luce',
    [k('panspermia')],
    'alta',
    120,
    [v('rho', 500, 3000, 100), v('s', 0.1, 10.0, 0.1)],
    ['max(0,abs(574.1/(rho*s)-1)-0.05)'],
    '574.1/(rho*s)',
    'risposta/(574.1/(rho*s))-1',
    'Per un granello che assorbe tutta la luce, il rapporto fra la forza della radiazione solare e la gravità del Sole è \\(\\beta=3L/(16\\pi GMc\\rho s)\\simeq5{,}74\\cdot10^{-4}/(\\rho s)\\) in unità SI. Quanto vale per un granello di raggio \\({{s|1}}\\ \\mu\\mathrm m\\) e densità \\({{rho}}\\ \\mathrm{kg/m^3}\\)?',
    'Con \\(\\rho s={{rho}}\\cdot{{s|1}}\\cdot10^{-6}\\ \\mathrm{kg/m^2}\\) si ha \\(\\beta\\simeq'
    + sci('risposta')
    + '\\). Con \\(\\beta>1\\) la luce spinge il granello fuori dal sistema solare, come immaginava Arrhenius; ma una spora così piccola è esposta alla luce ultravioletta e muore in pochi minuti.',
    format='\\(' + sci('valore') + '\\)',
    distractors=[
        ('574.1*s/rho', 'La forza della luce va con l’area e la gravità con il volume: il rapporto va con \\(1/s\\).'),
        ('574.1/(rho*s)*1e-6', 'Il raggio va convertito da micrometri a metri.'),
        ('4*574.1/(rho*s)', 'Il fattore numerico è \\(3/16\\pi\\), già incluso.'),
        ('574.1/(rho*s*s)', 'Il rapporto va con \\(1/s\\).'),
    ],
    avanzato=True,
)

m(
    'pb34-lito',
    'rocce con passeggeri',
    [k('litopanspermia')],
    'base',
    70,
    [v('mm', 1, 25)],
    ['abs(mm)'],
    '1',
    '0',
    'Un meteorite marziano di \\({{mm}}\\) kg arriva sulla Terra. Come si chiama l’ipotesi che microrganismi possano viaggiare vivi dentro rocce come questa, espulse da un impatto?',
    'È la litopanspermia: microrganismi nelle fessure o fra i granuli di una roccia verrebbero espulsi, viaggerebbero protetti e arriverebbero su un altro pianeta. Ogni tappa si può verificare in laboratorio o in orbita.',
    choices=[
        ('litopanspermia', None),
        ('panspermia diretta', 'Crick e Orgel immaginarono un invio deliberato da parte di una civiltà.'),
        ('radiopanspermia', 'Arrhenius immaginò spore spinte dalla pressione della luce.'),
        ('contaminazione inversa', 'Riguarda i campioni riportati dalle missioni.'),
        ('spallazione', 'La spallazione è il meccanismo che espelle i frammenti.'),
    ],
)

m(
    'pb34-espulsione',
    'partire senza fondere',
    [k('espulsione'), k("pressione d'urto")],
    'media',
    80,
    [v('P', 5, 55, 2)],
    ['abs(P)'],
    '1',
    '0',
    'Un meteorite marziano ha subito una pressione d’urto di circa \\({{P}}\\) gigapascal, eppure è partito a più di 5 km/s senza fondere. Come è possibile?',
    'Vicino alla superficie l’onda d’urto e la sua riflessione si sovrappongono in una zona dove la pressione è ridotta, e da lì partono frammenti veloci e poco danneggiati, come mostrò Melosh. L’interno di ALH84001 non superò mai i 40 °C.',
    choices=[
        ('è partito dalla zona vicino alla superficie dove la pressione è ridotta', None),
        ('è stato spinto dalla pressione della luce', 'La luce spinge soltanto granelli minuscoli.'),
        ('è partito a una velocità minore di quella di fuga', 'Per lasciare Marte serve almeno la velocità di fuga.'),
        ('è stato rallentato dall’atmosfera densa di Marte', 'L’atmosfera di Marte è sottile.'),
        ('è fuso e poi si è risolidificato nello spazio', 'I suoi minerali mostrano che è rimasto freddo.'),
    ],
)

m(
    'pb34-ingresso',
    'un interno freddo',
    [k('ingresso in atmosfera')],
    'base',
    70,
    [v('t', 2, 30)],
    ['abs(t)'],
    '1',
    '0',
    'Un meteorite attraversa l’atmosfera in circa \\({{t}}\\) secondi, e la sua superficie fonde e viene asportata. Perché l’interno di una roccia abbastanza grande arriva quasi intatto?',
    'Il calore penetra soltanto per pochi millimetri nel tempo dell’ingresso, perché la roccia conduce male il calore. Nel 2014 spore chiuse in dischi di basalto di 1,4 cm sopravvissero al rientro della capsula Foton-M4.',
    choices=[
        ('perché il calore penetra soltanto per pochi millimetri', None),
        ('perché l’aria raffredda l’interno', 'L’aria scalda la superficie.'),
        ('perché l’ingresso dura molte ore', 'L’ingresso dura pochi secondi.'),
        ('perché la superficie fusa riflette tutto il calore', 'La superficie fonde e viene asportata.'),
        ('perché i microrganismi resistono a migliaia di gradi', 'Nessun organismo resiste a quelle temperature.'),
    ],
)

m(
    'pb34-vento',
    'quale radiazione arriva dentro',
    [k('vento solare'), k('raggi cosmici galattici')],
    'media',
    80,
    [v('cm', 1, 30)],
    ['abs(cm)'],
    '1',
    '0',
    'Microrganismi viaggiano a \\({{cm}}\\) cm di profondità dentro un meteorite. Quale radiazione li raggiunge?',
    'Li raggiungono i raggi cosmici galattici e le particelle dei brillamenti solari, con energie milioni di volte maggiori di quelle del vento solare. Il vento solare si ferma in meno di un micrometro di roccia, e la luce ultravioletta in pochi millimetri.',
    choices=[
        ('i raggi cosmici galattici e le particelle dei brillamenti', None),
        ('il vento solare', 'Il vento solare si ferma in meno di un micrometro di roccia.'),
        ('la luce ultravioletta del Sole', 'Pochi millimetri di roccia bastano a fermarla.'),
        ('la luce visibile', 'La roccia è opaca alla luce visibile.'),
        ('nessuna radiazione', 'I raggi cosmici penetrano per metri.'),
    ],
)

m(
    'pb34-schermo',
    'al buio si sopravvive',
    [k('schermatura')],
    'base',
    70,
    [v('n', 6, 69, 3)],
    ['abs(n)'],
    '1',
    '0',
    'Su un satellite le spore esposte per \\({{n}}\\) mesi alla luce solare muoiono quasi tutte, mentre quelle tenute al buio sopravvivono in buona parte. Che cosa basta per proteggerle dal pericolo principale?',
    'Basta una schermatura di pochi millimetri di roccia o di polvere: il pericolo principale per le superfici esposte è la luce ultravioletta. Dentro le rocce conta poi la radiazione ionizzante, attenuata da metri di materiale.',
    choices=[
        ('pochi millimetri di roccia o di polvere', None),
        ('un metro di roccia', 'Contro la luce ultravioletta basta molto meno.'),
        ('il vuoto dello spazio', 'Il vuoto disidrata le cellule.'),
        ('un campo magnetico', 'Il campo magnetico devia le particelle cariche e lascia passare la luce.'),
        ('una temperatura più alta', 'Il pericolo principale è la luce ultravioletta.'),
    ],
)

m(
    'pb34-categoria',
    'un lander che cerca la vita',
    [k('categorie COSPAR'), k('carico biologico')],
    'media',
    80,
    [v('mm', 300, 2000, 50)],
    ['abs(mm)'],
    '1',
    '0',
    'Un lander di \\({{mm}}\\) kg con strumenti per cercare la vita scende su Marte. In quale categoria COSPAR rientra?',
    'Nella categoria IVb: deve scendere al livello dei Viking dopo la sterilizzazione, circa 30 spore in tutto. Un lander senza strumenti per la vita, in categoria IVa, può portarne fino a 300 000.',
    choices=[
        ('categoria IVb', None),
        ('categoria I', 'La categoria I riguarda corpi in cui la vita è esclusa, come Mercurio.'),
        ('categoria II', 'La categoria II riguarda corpi come la Luna, Venere e le comete.'),
        ('categoria III', 'La categoria III riguarda sorvoli e orbitatori.'),
        ('categoria V', 'La categoria V riguarda i ritorni sulla Terra.'),
    ],
)

m(
    'pb34-regione',
    'salamoie sotto la superficie',
    [k('regioni speciali')],
    'media',
    80,
    [v('z', 1, 30)],
    ['abs(z)'],
    '1',
    '0',
    'Su un pendio marziano, a \\({{z}}\\) cm di profondità, salamoie potrebbero restare liquide qualche giorno all’anno a temperature adatte alla crescita di microrganismi terrestri. Come si classifica quella zona?',
    'È una regione speciale: un luogo dove l’acqua liquida potrebbe permettere la crescita di organismi terrestri. Le parti di un veicolo che la raggiungono rientrano nella categoria IVc.',
    choices=[
        ('una regione speciale', None),
        ('una zona di categoria I', 'La categoria I riguarda corpi in cui la vita è esclusa.'),
        ('una camera pulita', 'Le camere pulite servono ad assemblare i veicoli sulla Terra.'),
        ('una zona di quarantena', 'La quarantena riguarda chi rientra sulla Terra.'),
        ('un sito di ritorno senza restrizioni', 'Il ritorno riguarda i campioni portati sulla Terra.'),
    ],
)

m(
    'pb34-pulita',
    'un batterio delle camere pulite',
    [k('camera pulita')],
    'media',
    80,
    [v('n', 10, 100, 4)],
    ['abs(n)'],
    '1',
    '0',
    'In \\({{n}}\\) campioni raccolti in camere pulite per veicoli spaziali si trova un batterio, Tersicoccus phoenicis, mai visto altrove. Che cosa mostra?',
    'Che la pulizia seleziona gli organismi più resistenti: le camere pulite sono ambienti estremi a modo loro, poveri di nutrienti, secchi e continuamente disinfettati. Il batterio fu trovato dove si preparò il lander Phoenix e a Kourou.',
    choices=[
        ('che la pulizia seleziona organismi resistenti', None),
        ('che le camere pulite sono sterili', 'Le camere pulite riducono i microrganismi senza azzerarli.'),
        ('che il batterio viene da Marte', 'Fu trovato in Florida e nella Guyana francese, prima dei lanci.'),
        (
            'che la sterilizzazione è inutile',
            'La sterilizzazione riduce di molti ordini di grandezza il carico biologico.',
        ),
        ('che i veicoli tornano contaminati dallo spazio', 'I campioni vengono da camere pulite prima del lancio.'),
    ],
)

m(
    'pb34-quarantena',
    'ventuno giorni isolati',
    [k('quarantena')],
    'base',
    70,
    [v('g', 10, 30)],
    ['abs(g)'],
    '1',
    '0',
    'Dopo il ritorno da un corpo celeste mai visitato, gli astronauti restano isolati per \\({{g}}\\) giorni, mentre si controlla che non portino organismi sconosciuti. Come si chiama la misura, usata dopo Apollo 11, 12 e 14?',
    'È la quarantena. Dopo le prime missioni lunari non fu trovato nulla di vivo, e le missioni successive la abbandonarono.',
    choices=[
        ('quarantena', None),
        ('sterilizzazione', 'La sterilizzazione riguarda i veicoli prima del lancio.'),
        ('camera pulita', 'La camera pulita serve ad assemblare i veicoli.'),
        ('regione speciale', 'Le regioni speciali sono zone di Marte con possibile acqua liquida.'),
        ('carico biologico', 'Il carico biologico è il numero di microrganismi su un veicolo.'),
    ],
)

m(
    'pb34-ritorno',
    'campioni da Marte',
    [k('ritorno con restrizioni'), k('contaminazione inversa')],
    'media',
    80,
    [v('mm', 100, 1000, 25)],
    ['abs(mm)'],
    '1',
    '0',
    'Una missione riporta sulla Terra \\({{mm}}\\) grammi di campioni marziani. Come vanno trattati secondo le regole del COSPAR?',
    'Come un ritorno con restrizioni, contro la contaminazione inversa: capsula chiusa con probabilità di rottura bassissima e apertura in un laboratorio di contenimento biologico, finché le analisi non escludano rischi.',
    choices=[
        ('con capsula sigillata e laboratorio di contenimento biologico', None),
        ('come i campioni di Bennu, senza restrizioni', 'Bennu e Ryugu sono ritenuti privi di vita; Marte no.'),
        ('sterilizzandoli subito ad alta temperatura', 'Si distruggerebbero le tracce da studiare.'),
        ('aprendoli in un laboratorio qualsiasi', 'Va esclusa ogni possibile contaminazione inversa.'),
        ('lasciandoli in orbita per sempre', 'La missione serve a studiarli sulla Terra.'),
    ],
)

m(
    'pb34-cassini',
    'un tuffo deliberato',
    [k('contaminazione diretta'), k('protezione planetaria')],
    'media',
    80,
    [v('y', 5.0, 15.0, 0.5)],
    ['abs(y)'],
    '1',
    '0',
    'Una sonda in orbita attorno a Saturno da \\({{y|1}}\\) anni sta finendo il carburante. Perché viene fatta precipitare nel pianeta?',
    'Per evitare la contaminazione diretta: un urto accidentale potrebbe portare microrganismi terrestri sugli oceani di Encelado o su Titano. Cassini si tuffò in Saturno il 15 settembre 2017, Galileo in Giove nel 2003.',
    choices=[
        ('per evitare che un urto contamini le sue lune con microrganismi terrestri', None),
        ('per raccogliere campioni dell’atmosfera da riportare sulla Terra', 'La sonda viene distrutta.'),
        ('per evitare la contaminazione inversa', 'La contaminazione inversa riguarda materiale portato sulla Terra.'),
        ('per risparmiare carburante', 'Il carburante sta finendo comunque.'),
        ('per misurare la gravità del pianeta', 'Lo scopo principale è proteggere le lune.'),
    ],
)

m(
    'pb34-origine',
    'un problema spostato',
    [k('panspermia')],
    'base',
    70,
    [v('y', 3.50, 4.40, 0.04)],
    ['abs(y)'],
    '1',
    '0',
    'Secondo un’ipotesi la vita sarebbe arrivata sulla Terra da Marte circa \\({{y|2}}\\) miliardi di anni fa. Che cosa resterebbe da spiegare?',
    'Resterebbe da spiegare come la vita sia nata su Marte: la panspermia sposta il luogo dell’origine e lascia intatta la domanda. Come ipotesi scientifica riguarda il trasferimento di organismi fra pianeti.',
    choices=[
        ('come la vita sia nata su Marte', None),
        ('nulla: l’origine della vita sarebbe spiegata', 'La panspermia sposta soltanto il luogo dell’origine.'),
        ('come si formano i meteoriti', 'La formazione dei meteoriti è un problema geologico, separato.'),
        ('perché la Terra ha un’atmosfera', 'Il problema riguarda l’origine della vita.'),
        ('perché Marte ha perso l’acqua', 'Riguarda la storia di Marte, separata dall’origine della vita.'),
    ],
)

m(
    'pb34-dibattito',
    'regole eccessive?',
    [k('protezione planetaria'), k('contaminazione diretta')],
    'media',
    80,
    [v('me', 6.0, 12.0, 0.25)],
    ['abs(me)'],
    '1',
    '0',
    'Una sonda raggiunge Marte in \\({{me|2}}\\) mesi. Alcuni sostengono che le regole siano eccessive, perché rocce terrestri raggiungono Marte da miliardi di anni. Quale argomento difende la protezione planetaria?',
    'Una sonda porta in pochi mesi microrganismi vivi e numerosi, mentre le rare rocce terrestri arrivano dopo milioni di anni nello spazio; soprattutto, una contaminazione renderebbe ambigua per sempre qualunque scoperta di vita su Marte.',
    choices=[
        ('una sonda porta in pochi mesi molti microrganismi vivi', None),
        ('le sonde sono completamente sterili', 'Le regole fissano un numero massimo di spore.'),
        ('il Trattato del 1967 vieta di visitare Marte', 'Il Trattato chiede di evitare la contaminazione dannosa.'),
        (
            'i microrganismi terrestri crescono di sicuro su Marte',
            'È incerto: per questo si cerca di evitare il rischio.',
        ),
        (
            'lo scambio di rocce è più intenso dalla Terra verso Marte',
            'Lo scambio va soprattutto da Marte verso la Terra.',
        ),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('biology-34')
