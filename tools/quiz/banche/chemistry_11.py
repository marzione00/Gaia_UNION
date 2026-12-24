# Banca di chemistry-11 «Stati della materia e transizioni» (2.4.0).
# L'equazione di Clausius e Clapeyron, con logaritmi ed esponenziali, e la pendenza della curva di fusione sono avanzate.
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('chemistry-11')
k = lambda *p: cerca(C, *p)

B = Banca('chemistry-11', 60, 'Chimica', 'base', 'Stati della materia e transizioni · modelli parametrici')
m = B.modello


def e(x):
    return f'(1-min(1,abs({x})))'


def ciclo(a, i, n):
    return f'(({a})+{i}-{n}*floor((({a})+{i})/{n}))'


m(
    'pc11-stati',
    'stati e grado di ordine',
    [k('grado di ordine')],
    'base',
    70,
    [v('V', 5, 500, 5), v('ctx', 1, 2)],
    ['abs(V)'],
    '1',
    '0',
    'Un campione occupa \\({{V}}\\ \\mathrm{cm^3}\\) in un recipiente (esempio \\({{ctx}}\\)); travasato in un recipiente più grande, conserva il suo volume e ne prende la forma. In quale stato si trova?',
    'Il liquido ha volume proprio e forma del recipiente: le particelle restano vicine, come nel solido, ma possono scorrere le une sulle altre.',
    choices=[
        ('liquido', None),
        ('solido', 'Un solido conserva anche la forma.'),
        ('gas', 'Un gas occuperebbe tutto il recipiente più grande.'),
        ('vapore saturo', 'Un vapore si espande in tutto il volume disponibile.'),
        ('solido amorfo', 'Anche un solido amorfo conserva la forma.'),
    ],
)

m(
    'pc11-amorfi',
    'solidi cristallini e amorfi',
    [k('cristallini e amorfi')],
    'base',
    70,
    [v('t1', 400, 700, 20), v('dt', 50, 200, 25)],
    ['abs(dt)'],
    '1',
    '0',
    'Un materiale trasparente, scaldato, comincia ad ammorbidirsi verso \\({{t1}}\\ ^\\circ\\mathrm{C}\\) e diventa via via più fluido fino a \\({{t1+dt}}\\ ^\\circ\\mathrm{C}\\), senza una temperatura di fusione netta. Che solido è?',
    'Un solido amorfo, come il vetro, ha le particelle disposte in modo disordinato, come in un liquido congelato: si ammorbidisce gradualmente invece di fondere a una temperatura precisa.',
    choices=[
        ('un solido amorfo, con le particelle in disordine', None),
        ('un solido cristallino ionico', 'Un cristallo fonde a una temperatura netta.'),
        ('un solido cristallino molecolare', 'Un cristallo, anche molecolare, fonde a una temperatura netta.'),
        ('un metallo puro', 'Un metallo puro è cristallino e fonde a una temperatura precisa.'),
        ('un solido covalente reticolare', 'Il diamante e il quarzo cristallino fondono a temperature precise.'),
    ],
)

m(
    'pc11-ionico',
    'classi di solidi',
    [k('classi di solidi')],
    'base',
    80,
    [v('Tf', 600, 1400, 25), v('ctx', 1, 2)],
    ['abs(Tf)'],
    '1',
    '0',
    'Un solido (esempio \\({{ctx}}\\)) è duro e fragile, fonde a \\({{Tf}}\\ ^\\circ\\mathrm{C}\\), è isolante allo stato solido e conduce la corrente quando è fuso. Di quale classe di solidi fa parte?',
    'Durezza, fragilità, alta temperatura di fusione e conducibilità del fuso sono i segni di un solido ionico: gli ioni, fermi nel reticolo, si muovono nel liquido.',
    choices=[
        ('ionico', None),
        ('metallico', 'Un metallo conduce anche allo stato solido.'),
        ('molecolare', 'Un solido molecolare fonde a temperature basse e il suo liquido non conduce.'),
        ('covalente reticolare', 'Un solido covalente fuso non contiene ioni liberi.'),
        ('amorfo', 'Un solido amorfo si ammorbidisce senza una temperatura di fusione netta.'),
    ],
)

m(
    'pc11-molecolare',
    'classi di solidi',
    [k('classi di solidi')],
    'base',
    80,
    [v('Tf', -50, 180, 10), v('ctx', 1, 2)],
    ['abs(ctx)'],
    '1',
    '0',
    'Un solido cristallino (esempio \\({{ctx}}\\)) è tenero, fonde a \\({{Tf}}\\ ^\\circ\\mathrm{C}\\) e non conduce la corrente né solido né fuso. Di quale classe di solidi fa parte?',
    'Basse temperature di fusione, cristalli teneri e assenza di conducibilità indicano un solido molecolare: le molecole sono tenute insieme dalle sole forze intermolecolari.',
    choices=[
        ('molecolare', None),
        ('ionico', 'Un solido ionico fonde ad alta temperatura e il fuso conduce.'),
        ('metallico', 'Un metallo conduce la corrente.'),
        ('covalente reticolare', 'Un solido covalente è durissimo e fonde ad altissima temperatura.'),
        ('amorfo', 'Il solido è cristallino e fonde a una temperatura precisa.'),
    ],
)

m(
    'pc11-tensione',
    'tensione di vapore',
    [k('tensione di vapore')],
    'media',
    90,
    [v('P', 1.0, 20.0, 0.5), v('V', 1, 10), vs('f', [2, 3, 4])],
    ['abs(P)'],
    'P',
    'risposta-P',
    'In un recipiente chiuso di \\({{V}}\\ \\mathrm{L}\\) un liquido è in equilibrio con il suo vapore, che ha pressione \\({{P}}\\ \\mathrm{kPa}\\). A temperatura costante il volume diventa \\({{f}}\\) volte più grande, e nel recipiente resta del liquido. Quale pressione ha il vapore quando si torna all’equilibrio?',
    'La tensione di vapore dipende soltanto dalla sostanza e dalla temperatura: altro liquido evapora finché il vapore torna a \\({{P}}\\ \\mathrm{kPa}\\).',
    format='\\({{valore|2}}\\ \\mathrm{kPa}\\)',
    distractors=[
        (
            'P/f',
            'La legge di Boyle vale per un gas senza liquido; qui il liquido evapora e ristabilisce la tensione di vapore.',
        ),
        ('P*f', 'Il volume maggiore non comprime il vapore.'),
        ('0', 'Il liquido rimasto continua a evaporare.'),
        ('P*(f-1)/f', 'All’equilibrio la pressione del vapore torna alla tensione di vapore.'),
    ],
)

PS = f'(0.61*{e("i")}+2.34*{e("i-1")}+7.38*{e("i-2")}+19.9*{e("i-3")}+47.4*{e("i-4")}+101.4*{e("i-5")})'
EB = 'Il liquido bolle quando la tensione di vapore uguaglia la pressione esterna: si legge la temperatura corrispondente nella tabella.'
m(
    'pc11-ebollizione',
    'ebollizione e pressione esterna',
    [k('pressione esterna')],
    'base',
    90,
    [v('i', 0, 5), v('ctx', 1, 4)],
    ['abs(ctx)'],
    '20*i',
    'risposta-20*i',
    'La tensione di vapore dell’acqua vale \\(0{,}61\\ \\mathrm{kPa}\\) a \\(0\\ ^\\circ\\mathrm{C}\\), \\(2{,}34\\) a \\(20\\), \\(7{,}38\\) a \\(40\\), \\(19{,}9\\) a \\(60\\), \\(47{,}4\\) a \\(80\\) e \\(101{,}4\\ \\mathrm{kPa}\\) a \\(100\\ ^\\circ\\mathrm{C}\\). A quale temperatura bolle l’acqua se la pressione esterna vale \\('
    + '{{'
    + PS
    + '}}'
    + '\\ \\mathrm{kPa}\\) (esempio \\({{ctx}}\\))?',
    'L’ebollizione comincia quando la tensione di vapore raggiunge la pressione esterna: con \\('
    + '{{'
    + PS
    + '}}'
    + '\\ \\mathrm{kPa}\\) accade a \\({{risposta}}\\ ^\\circ\\mathrm{C}\\).',
    format='\\({{valore}}\\ ^\\circ\\mathrm{C}\\)',
    distractors=[
        (f'20*{ciclo("i", 1, 6)}', EB),
        (f'20*{ciclo("i", 2, 6)}', EB),
        (f'20*{ciclo("i", 3, 6)}', EB),
        (f'20*{ciclo("i", 4, 6)}', EB),
    ],
)

m(
    'pc11-montagna',
    'ebollizione e pressione esterna',
    [k('pressione esterna')],
    'base',
    70,
    [v('h', 1500, 5000, 250), v('P', 55, 85, 1)],
    ['abs(h)'],
    '1',
    '0',
    'A \\({{h}}\\ \\mathrm{m}\\) di quota la pressione atmosferica vale circa \\({{P}}\\ \\mathrm{kPa}\\). Che cosa accade all’acqua messa a bollire in una pentola aperta?',
    'Con una pressione esterna minore la tensione di vapore la raggiunge a una temperatura più bassa: l’acqua bolle sotto i cento gradi, e la cottura richiede più tempo.',
    choices=[
        ('bolle sotto i 100 °C, perché la tensione di vapore raggiunge prima la pressione esterna', None),
        ('bolle a 100 °C, come al livello del mare', 'La temperatura di ebollizione dipende dalla pressione esterna.'),
        ('bolle sopra i 100 °C, perché l’aria è più fredda', 'Conta la pressione esterna, che qui è minore.'),
        ('non bolle, perché manca l’ossigeno', 'L’ebollizione non richiede ossigeno.'),
        ('bolle sotto i 100 °C, perché l’acqua in quota è più pura', 'Conta la pressione esterna.'),
    ],
)

m(
    'pc11-latente',
    'calore latente',
    [k('calore latente')],
    'base',
    80,
    [v('mg', 10, 500, 10), vs('tipo', [334, 2257])],
    ['abs(mg)'],
    'mg*tipo/1000',
    'risposta*1000-mg*tipo',
    'Quanto calore serve per la transizione di \\({{mg}}\\ \\mathrm{g}\\) di acqua, a temperatura costante, se il calore latente della transizione vale \\({{tipo}}\\ \\mathrm{J/g}\\)?',
    'Durante la transizione la temperatura resta costante e il calore vale massa per calore latente: \\({{mg}}\\cdot{{tipo}}\\ \\mathrm{J}\\simeq{{risposta|2}}\\ \\mathrm{kJ}\\).',
    format='\\({{valore|2}}\\ \\mathrm{kJ}\\)',
    distractors=[
        ('mg*tipo', 'Quel valore è in joule.'),
        ('mg*4.18/1000', 'Quello è il calore per scaldare l’acqua di un grado.'),
        ('mg*tipo/18.02/1000', 'Il calore latente è dato per grammo.'),
        ('tipo/1000', 'Il calore latente va moltiplicato per la massa.'),
    ],
)

m(
    'pc11-riscaldamento',
    'curva di riscaldamento',
    [k('curve di riscaldamento'), k('calore latente')],
    'media',
    120,
    [v('mg', 10, 200, 10), v('t1', 5, 30, 5), v('t2', 10, 90, 10)],
    ['abs(mg)'],
    'mg*(2.09*t1+334+4.18*t2)/1000',
    'risposta*1000-mg*(2.09*t1+334+4.18*t2)',
    'Quanto calore serve per portare \\({{mg}}\\ \\mathrm{g}\\) di ghiaccio da \\(-{{t1}}\\ ^\\circ\\mathrm{C}\\) ad acqua a \\({{t2}}\\ ^\\circ\\mathrm{C}\\)? Le capacità termiche specifiche valgono \\(2{,}09\\ \\mathrm{J/(g\\,K)}\\) per il ghiaccio e \\(4{,}18\\) per l’acqua, e il calore di fusione \\(334\\ \\mathrm{J/g}\\).',
    'Tre tratti: il ghiaccio si scalda fino a zero, fonde, l’acqua si scalda fino a \\({{t2}}\\ ^\\circ\\mathrm{C}\\). In tutto \\({{mg}}\\cdot({{2.09*t1}}+334+{{4.18*t2}})\\ \\mathrm{J}\\simeq{{risposta|2}}\\ \\mathrm{kJ}\\).',
    format='\\({{valore|2}}\\ \\mathrm{kJ}\\)',
    distractors=[
        ('mg*(2.09*t1+4.18*t2)/1000', 'Manca il calore di fusione, il tratto orizzontale della curva.'),
        ('mg*(334+4.18*t2)/1000', 'Prima il ghiaccio deve scaldarsi fino a zero gradi.'),
        ('mg*(4.18*(t1+t2)+334)/1000', 'Il ghiaccio ha capacità termica specifica di 2,09.'),
        ('mg*(2.09*t1+334+4.18*t2)', 'Quel valore è in joule.'),
    ],
)

m(
    'pc11-sottoraffreddamento',
    'fusione e sottoraffreddamento',
    [k('sottoraffreddamento')],
    'media',
    80,
    [v('t', -38, -5), v('d', 5, 50, 5)],
    ['abs(t)'],
    '1',
    '0',
    'Goccioline d’acqua molto pura, del diametro di \\({{d}}\\ \\mathrm{\\mu m}\\), restano liquide a \\({{t}}\\ ^\\circ\\mathrm{C}\\) in una nube. Perché non gelano?',
    'Per formare un cristallo serve un primo nucleo ordinato di molecole, e la sua comparsa spontanea è rara: il liquido resta sottoraffreddato finché un nucleo o una particella estranea non avviano la cristallizzazione.',
    choices=[
        ('manca un nucleo da cui far partire il cristallo', None),
        (
            'la temperatura di fusione dell’acqua è più bassa di \\({{t}}\\ ^\\circ\\mathrm{C}\\)',
            'Il ghiaccio fonde a zero gradi; il liquido è sotto quella temperatura.',
        ),
        ('le goccioline sono soluzioni salate', 'L’acqua è molto pura.'),
        ('la pressione nella nube è molto alta', 'Nelle nubi la pressione è minore che al suolo.'),
        ('le goccioline evaporano prima di gelare', 'Le goccioline restano liquide sotto zero.'),
    ],
)

m(
    'pc11-sublimazione',
    'sublimazione',
    [k('brinamento')],
    'base',
    80,
    [v('fus', 2.0, 15.0, 0.5), v('vap', 20.0, 60.0, 0.5)],
    ['abs(fus)'],
    'fus+vap',
    'risposta-fus-vap',
    'Una sostanza ha entalpia di fusione \\({{fus}}\\ \\mathrm{kJ/mol}\\) ed entalpia di vaporizzazione \\({{vap}}\\ \\mathrm{kJ/mol}\\), alla stessa temperatura. Quanto vale l’entalpia di sublimazione?',
    'Per la legge di Hess la sublimazione equivale a una fusione seguita da una vaporizzazione: \\({{fus}}+{{vap}}={{risposta}}\\ \\mathrm{kJ/mol}\\).',
    format='\\({{valore}}\\ \\mathrm{kJ/mol}\\)',
    distractors=[
        ('vap-fus', 'Le due entalpie si sommano: la sublimazione passa per entrambe le transizioni.'),
        ('vap', 'Al solido serve anche l’energia per fondere.'),
        ('(fus+vap)/2', 'Le entalpie si sommano, senza farne la media.'),
        ('fus', 'Al liquido serve anche l’energia per evaporare.'),
    ],
)

m(
    'pc11-brina',
    'brina e punto di brina',
    [k('punto di brina'), k('brinamento')],
    'base',
    80,
    [v('t', -15, -1), v('ur', 60, 100, 5)],
    ['abs(t)'],
    '1',
    '0',
    'In una notte serena l’aria, con umidità relativa del \\({{ur}}\\%\\), si raffredda fino a \\({{t}}\\ ^\\circ\\mathrm{C}\\), e la pressione parziale del vapore raggiunge la tensione di vapore del ghiaccio. Che cosa si forma sulle superfici fredde?',
    'Sotto zero il vapore passa direttamente a solido: è il brinamento, la transizione inversa della sublimazione, e la temperatura alla quale comincia è il punto di brina.',
    choices=[
        ('brina, per passaggio diretto da vapore a ghiaccio', None),
        ('rugiada liquida, che poi resta liquida', 'Sotto zero il vapore si deposita come ghiaccio.'),
        ('nebbia di goccioline sottoraffreddate', 'Sulle superfici fredde il vapore si deposita direttamente.'),
        ('niente, perché sotto zero il vapore non condensa', 'Il vapore si deposita come ghiaccio.'),
        ('vapore surriscaldato', 'L’aria si raffredda: il vapore passa a uno stato condensato.'),
    ],
)

m(
    'pc11-diagramma-acqua',
    'diagramma di stato dell’acqua',
    [k("diagramma di stato dell'acqua")],
    'media',
    90,
    [v('P', 100, 2000, 100), v('t', -3, -1)],
    ['abs(t)'],
    '1',
    '0',
    'Un cubetto di ghiaccio a \\({{t}}\\ ^\\circ\\mathrm{C}\\) viene compresso a \\({{P}}\\ \\mathrm{bar}\\). Che cosa dice il diagramma di stato dell’acqua?',
    'La curva di fusione dell’acqua è inclinata all’indietro: il ghiaccio è meno denso del liquido, e la pressione favorisce il liquido. Con pressioni abbastanza alte il ghiaccio poco sotto zero fonde.',
    choices=[
        ('la pressione favorisce il liquido, perché il ghiaccio è meno denso dell’acqua', None),
        (
            'la pressione favorisce il ghiaccio, come per quasi tutte le sostanze',
            'Per l’acqua il solido è meno denso, e la curva di fusione si inclina all’indietro.',
        ),
        (
            'la pressione non ha alcun effetto sulla fusione',
            'La pressione sposta, anche se poco, la temperatura di fusione.',
        ),
        ('il ghiaccio sublima', 'La sublimazione avviene a pressioni sotto il punto triplo.'),
        ('il ghiaccio diventa un fluido supercritico', 'Il punto critico dell’acqua sta a 374 gradi.'),
    ],
)

m(
    'pc11-clapeyron',
    'pendenza della curva di fusione',
    [k("diagramma di stato dell'acqua")],
    'alta',
    130,
    [v('dP', 50, 1000, 50), v('ctx', 1, 2)],
    ['abs(dP)'],
    '-273.15*1.63e-6/6010*dP*1e5',
    'risposta+273.15*1.63e-6/6010*dP*1e5',
    'Per la fusione del ghiaccio a \\(273{,}15\\ \\mathrm{K}\\) il volume molare cambia di \\(\\Delta V=-1{,}63\\cdot10^{-6}\\ \\mathrm{m^3/mol}\\) e \\(\\Delta H=6010\\ \\mathrm{J/mol}\\). Di quanto cambia la temperatura di fusione se la pressione cresce di \\({{dP}}\\ \\mathrm{bar}\\) (esempio \\({{ctx}}\\)), con \\(\\mathrm dT/\\mathrm dP=T\\Delta V/\\Delta H\\)?',
    'La pendenza vale \\(273{,}15\\cdot(-1{,}63\\cdot10^{-6})/6010\\simeq-7{,}4\\cdot10^{-8}\\ \\mathrm{K/Pa}\\); con \\({{dP}}\\ \\mathrm{bar}\\), cioè \\({{dP}}\\cdot10^5\\ \\mathrm{Pa}\\), la variazione è di \\({{risposta|3}}\\ \\mathrm K\\).',
    format='\\({{valore|3}}\\ \\mathrm{K}\\)',
    distractors=[
        ('-(-273.15*1.63e-6/6010*dP*1e5)', 'Il volume diminuisce nella fusione: la temperatura di fusione scende.'),
        ('(-273.15*1.63e-6/6010*dP*1e5)/10', 'Un bar vale \\(10^5\\) pascal.'),
        ('(-273.15*1.63e-6/6010*dP*1e5)*10', 'Un bar vale \\(10^5\\) pascal.'),
        ('(-273.15*1.63e-6/6010*dP*1e5)/273.15', 'Nella pendenza c’è anche la temperatura assoluta.'),
    ],
    avanzato=True,
)

m(
    'pc11-punto-triplo',
    'punto triplo',
    [k('punto triplo')],
    'media',
    80,
    [v('P', 100, 500, 20), v('t', -40, -10, 5)],
    ['abs(P)'],
    '1',
    '0',
    'Il punto triplo dell’acqua sta a \\(0{,}01\\ ^\\circ\\mathrm{C}\\) e \\(611\\ \\mathrm{Pa}\\). In un liofilizzatore un alimento congelato a \\({{t}}\\ ^\\circ\\mathrm{C}\\) è tenuto alla pressione di \\({{P}}\\ \\mathrm{Pa}\\). Che cosa accade al suo ghiaccio?',
    'Sotto la pressione del punto triplo manca la fase liquida; scaldato con delicatezza, il ghiaccio sublima e l’alimento si secca conservando la sua struttura.',
    choices=[
        ('sublima, perché sotto il punto triplo il liquido non esiste', None),
        ('fonde e poi evapora', 'Sotto la pressione del punto triplo manca la fase liquida.'),
        ('resta ghiaccio indefinitamente', 'Sotto vuoto il ghiaccio passa a vapore.'),
        ('coesiste con il liquido e il vapore', 'Le tre fasi coesistono soltanto nel punto triplo.'),
        ('diventa un fluido supercritico', 'Il punto critico sta a temperatura e pressione molto più alte.'),
    ],
)

m(
    'pc11-co2',
    'diagramma di stato dell’anidride carbonica',
    [k('anidride carbonica')],
    'media',
    80,
    [v('P', 0.5, 4.5, 0.25), v('ctx', 1, 2)],
    ['abs(P)'],
    '1',
    '0',
    'Il punto triplo dell’anidride carbonica sta a \\(5{,}18\\ \\mathrm{bar}\\) e \\(-56{,}6\\ ^\\circ\\mathrm{C}\\). Un blocco di ghiaccio secco viene scaldato alla pressione di \\({{P}}\\ \\mathrm{bar}\\) (esempio \\({{ctx}}\\)). Che cosa accade?',
    'Sotto la pressione del punto triplo la retta orizzontale del diagramma incontra soltanto la curva di sublimazione: il solido passa direttamente a vapore.',
    choices=[
        ('sublima, senza passare per il liquido', None),
        ('fonde in un liquido, poi evapora', 'L’anidride carbonica liquida esiste soltanto sopra 5,18 bar.'),
        ('fonde e resta liquida a temperatura ambiente', 'A questa pressione il liquido non è stabile.'),
        ('diventa un fluido supercritico', 'Servono più di 73,8 bar e 31 gradi.'),
        ('resta solida a ogni temperatura', 'Scaldato, il solido si trasforma.'),
    ],
)

m(
    'pc11-supercritico',
    'punto critico e fluidi supercritici',
    [k('supercritici')],
    'media',
    80,
    [v('t', 35, 80, 5), v('P', 80, 300, 20)],
    ['abs(t)'],
    '1',
    '0',
    'Il punto critico dell’anidride carbonica sta a \\(31{,}0\\ ^\\circ\\mathrm{C}\\) e \\(73{,}8\\ \\mathrm{bar}\\). In un impianto la si porta a \\({{t}}\\ ^\\circ\\mathrm{C}\\) e \\({{P}}\\ \\mathrm{bar}\\). In che stato si trova?',
    'Oltre il punto critico liquido e gas diventano indistinguibili, e la sostanza è un fluido supercritico, con densità vicina a quella di un liquido e capacità di diffondere vicina a quella di un gas.',
    choices=[
        ('fluido supercritico, senza distinzione fra liquido e gas', None),
        ('liquido, perché la pressione è alta', 'Sopra la temperatura critica nessuna pressione separa un liquido.'),
        (
            'gas rarefatto, perché la temperatura è alta',
            'Alla pressione data la densità è vicina a quella di un liquido.',
        ),
        ('solido, perché la pressione supera quella del punto triplo', 'A questa temperatura il solido non è stabile.'),
        ('liquido e vapore in equilibrio', 'La curva di equilibrio fra liquido e vapore finisce nel punto critico.'),
    ],
)

TT = f'(10*{e("i")}+20*{e("i-1")}+25*{e("i-2")}+30*{e("i-3")}+40*{e("i-4")}+50*{e("i-5")})'
PT = f'(1.23*{e("i")}+2.34*{e("i-1")}+3.17*{e("i-2")}+4.25*{e("i-3")}+7.38*{e("i-4")}+12.3*{e("i-5")})'
m(
    'pc11-umidita',
    'umidità relativa',
    [k('punto di brina')],
    'media',
    90,
    [v('i', 0, 5), v('ur', 20, 95, 5)],
    ['abs(ur)'],
    f'ur/100*{PT}',
    f'risposta-ur/100*{PT}',
    'L’aria a \\('
    + '{{'
    + TT
    + '}}'
    + '\\ ^\\circ\\mathrm{C}\\), dove la tensione di vapore dell’acqua vale \\('
    + '{{'
    + PT
    + '}}'
    + '\\ \\mathrm{kPa}\\), ha umidità relativa del \\({{ur}}\\%\\). Quanto vale la pressione parziale del vapore acqueo?',
    'L’umidità relativa è il rapporto percentuale fra pressione parziale e tensione di vapore: \\({{ur/100}}\\cdot'
    + '{{'
    + PT
    + '}}'
    + '\\simeq{{risposta|2}}\\ \\mathrm{kPa}\\).',
    format='\\({{valore|2}}\\ \\mathrm{kPa}\\)',
    distractors=[
        (PT, 'Quella è la tensione di vapore, cioè il valore con umidità del cento per cento.'),
        (f'{PT}*(1-ur/100)', 'Quella è la parte che manca alla saturazione.'),
        (f'ur*{PT}', 'L’umidità è una percentuale: va divisa per cento.'),
        (f'{PT}/(ur/100)', 'La pressione parziale è la tensione di vapore per l’umidità relativa.'),
    ],
)

m(
    'pc11-ordini',
    'ordini di grandezza',
    [k('ordini di grandezza'), k('grado di ordine')],
    'media',
    100,
    [vs('P', [5, 10, 20, 50, 101.3, 200, 500, 1000]), v('t', 100, 300, 25)],
    ['abs(P)'],
    'floor(log10(8314*(t+273.15)/(18.02*P)))',
    'risposta-floor(log10(8314*(t+273.15)/(18.02*P)))',
    'Un grammo di acqua liquida occupa circa \\(1\\ \\mathrm{cm^3}\\). Qual è l’ordine di grandezza del rapporto fra il volume di un grammo di vapore, a \\({{t}}\\ ^\\circ\\mathrm{C}\\) e \\({{P}}\\ \\mathrm{kPa}\\), e quello del liquido?',
    'Il vapore occupa \\(V=nRT/P\\), con \\(n=1/18{,}02\\ \\mathrm{mol}\\): un volume di qualche migliaio di centimetri cubi a pressione atmosferica, dell’ordine di \\(10^{{{risposta}}}\\) volte quello del liquido.',
    format='\\(10^{{{valore}}}\\)',
    distractors=[
        ('floor(log10(8314*(t+273.15)/(18.02*P)))+1', 'Il conto va rifatto con la pressione data.'),
        ('floor(log10(8314*(t+273.15)/(18.02*P)))-1', 'Il conto va rifatto con la pressione data.'),
        ('floor(log10(8314*(t+273.15)/(18.02*P)))-3', 'Il volume del vapore in litri va portato in centimetri cubi.'),
        ('0', 'Il vapore occupa molto più spazio del liquido.'),
    ],
)

# I tre modelli seguenti usano l'equazione di Clausius e Clapeyron.
m(
    'pc11-cc-pressione',
    'equazione di Clausius e Clapeyron',
    [k('Clausius')],
    'alta',
    140,
    [v('T1', 300, 400, 5), v('H', 25, 45, 1), vs('dT', [-30, -20, -10, 10, 20, 30])],
    ['abs(H)'],
    '101.3*exp(-H*1000/8.314*(1/(T1+dT)-1/T1))',
    'risposta-101.3*exp(-H*1000/8.314*(1/(T1+dT)-1/T1))',
    'Un liquido bolle a \\({{T1}}\\ \\mathrm{K}\\) alla pressione di \\(101{,}3\\ \\mathrm{kPa}\\) e ha \\(\\Delta_\\mathrm{vap}H={{H}}\\ \\mathrm{kJ/mol}\\). Quanto vale la sua tensione di vapore a \\({{T1+dT}}\\ \\mathrm{K}\\), con l’equazione di Clausius e Clapeyron?',
    'Da \\(\\ln(P_2/P_1)=-\\tfrac{\\Delta H}{R}\\left(\\tfrac1{T_2}-\\tfrac1{T_1}\\right)\\), con \\(\\Delta H\\) in joule, si ottiene \\(P_2\\simeq{{risposta|1}}\\ \\mathrm{kPa}\\).',
    format='\\({{valore|1}}\\ \\mathrm{kPa}\\)',
    distractors=[
        (
            '101.3*exp(H*1000/8.314*(1/(T1+dT)-1/T1))',
            'Il segno meno davanti al secondo membro conta: la tensione cresce con la temperatura.',
        ),
        ('101.3*(T1+dT)/T1', 'La tensione di vapore cresce molto più in fretta della temperatura assoluta.'),
        ('101.3*exp(-H/8.314*(1/(T1+dT)-1/T1))', 'L’entalpia va in joule alla mole.'),
        (
            '101.3*(1-H*1000/8.314*(1/(T1+dT)-1/T1))',
            'La relazione lega il logaritmo della pressione: serve l’esponenziale.',
        ),
    ],
    avanzato=True,
)

TC = f'(0*{e("j")}+10*{e("j-1")}+20*{e("j-2")}+30*{e("j-3")}+40*{e("j-4")})'
PC = f'(0.611*{e("j")}+1.228*{e("j-1")}+2.339*{e("j-2")}+4.247*{e("j-3")}+7.385*{e("j-4")})'
TH = f'(60*{e("h")}+70*{e("h-1")}+80*{e("h-2")}+90*{e("h-3")}+100*{e("h-4")})'
PH = f'(19.95*{e("h")}+31.2*{e("h-1")}+47.41*{e("h-2")}+70.18*{e("h-3")}+101.42*{e("h-4")})'
HV = f'-8.314*ln({PH}/{PC})/(1/({TH}+273.15)-1/({TC}+273.15))/1000'
m(
    'pc11-cc-entalpia',
    'equazione di Clausius e Clapeyron',
    [k('Clausius')],
    'alta',
    140,
    [v('j', 0, 4), v('h', 0, 4), v('ctx', 1, 2)],
    ['abs(ctx)'],
    HV,
    f'risposta-({HV})',
    'In una misura (esempio \\({{ctx}}\\)) la tensione di vapore dell’acqua vale \\('
    + '{{'
    + PC
    + '}}'
    + '\\ \\mathrm{kPa}\\) a \\('
    + '{{'
    + TC
    + '}}'
    + '\\ ^\\circ\\mathrm{C}\\) e \\('
    + '{{'
    + PH
    + '}}'
    + '\\ \\mathrm{kPa}\\) a \\('
    + '{{'
    + TH
    + '}}'
    + '\\ ^\\circ\\mathrm{C}\\). Quale entalpia di vaporizzazione media dà l’equazione di Clausius e Clapeyron?',
    'Si ricava \\(\\Delta H=-R\\ln(P_2/P_1)/(1/T_2-1/T_1)\\), con le temperature in kelvin: circa \\({{risposta|1}}\\ \\mathrm{kJ/mol}\\).',
    format='\\({{valore|1}}\\ \\mathrm{kJ/mol}\\)',
    distractors=[
        (f'-({HV})', 'L’entalpia di vaporizzazione è positiva: la vaporizzazione assorbe calore.'),
        (f'({HV})/2.302585', 'Nell’equazione compare il logaritmo naturale.'),
        (f'-8.314*ln({PH}/{PC})/(1/{TH}-1/{TC})/1000', 'Le temperature vanno in kelvin.'),
        (f'({HV})*2', 'L’equazione dà direttamente \\(\\Delta H\\), senza fattori.'),
    ],
    avanzato=True,
)

m(
    'pc11-pentola',
    'pentola a pressione',
    [k('Clausius'), k('pressione esterna')],
    'alta',
    140,
    [v('P2', 1.1, 3.5, 0.1)],
    ['abs(P2-1.013)'],
    '1/(1/373.15-8.314/40700*ln(P2/1.013))-273.15',
    'risposta+273.15-1/(1/373.15-8.314/40700*ln(P2/1.013))',
    'In una pentola a pressione la valvola tiene una pressione assoluta di \\({{P2}}\\ \\mathrm{bar}\\). A quale temperatura bolle l’acqua, sapendo che bolle a \\(373{,}15\\ \\mathrm K\\) a \\(1{,}013\\ \\mathrm{bar}\\) e che \\(\\Delta_\\mathrm{vap}H=40{,}7\\ \\mathrm{kJ/mol}\\)?',
    'Si risolve rispetto a \\(1/T_2=1/T_1-(R/\\Delta H)\\ln(P_2/P_1)\\): \\(T_2\\) vale circa \\({{risposta|0}}\\ ^\\circ\\mathrm{C}\\).',
    format='\\({{valore|0}}\\ ^\\circ\\mathrm{C}\\)',
    distractors=[
        ('373.15*P2/1.013-273.15', 'La temperatura di ebollizione cresce molto meno della pressione.'),
        ('1/(1/373.15+8.314/40700*ln(P2/1.013))-273.15', 'Con una pressione maggiore l’acqua bolle più in alto.'),
        ('100', 'La temperatura di ebollizione cambia con la pressione esterna.'),
        ('100*P2/1.013', 'La proporzionalità vale per la temperatura assoluta, e anche così sbaglia.'),
    ],
    avanzato=True,
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('chemistry-11')
