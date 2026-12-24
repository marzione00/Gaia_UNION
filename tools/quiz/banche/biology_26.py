# Banca di biology-26 «Marte: acqua e abitabilità passata» (2.6.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('biology-26')
k = lambda *p: cerca(C, *p)
B = Banca('biology-26', 100, 'Biologia', 'base', 'Marte: acqua e abitabilità passata · modelli parametrici')
m = B.modello


def sci(x, d=2):
    return '{{' + f'{x}/pow(10,floor(log10({x})))|{d}' + '}}\\cdot10^{' + '{{' + f'floor(log10({x}))' + '}}' + '}'


m(
    'pb26-quota',
    'pressione e punto triplo',
    [k('punto triplo'), k('diagramma di fase')],
    'media',
    90,
    [v('z', -8.0, 22.0, 0.5)],
    ['max(0,abs(z)-0.9)'],
    '6.1*exp(-z/11)',
    'risposta-6.1*exp(-z/11)',
    'Su Marte la pressione vale 6,1 millibar alla quota di riferimento, con un’altezza di scala di 11 km. Quale pressione c’è a \\({{z|1}}\\ \\mathrm{km}\\) rispetto a quella quota?',
    'Si ha \\(p=6{,}1\\,e^{-z/11}\\simeq{{risposta|2}}\\ \\mathrm{mbar}\\). Il punto triplo dell’acqua è a 6,1 mbar: sopra quella pressione il ghiaccio può fondere, sotto passa direttamente a vapore.',
    format='\\({{valore|2}}\\ \\mathrm{mbar}\\)',
    distractors=[
        ('6.1*exp(z/11)', 'La pressione diminuisce salendo.'),
        ('6.1*exp(-z/8.4)', 'L’altezza di scala di Marte è 11 km.'),
        ('6.1*pow(10,-z/11)', 'Ogni altezza di scala riduce la pressione di un fattore \\(e\\).'),
        ('610*exp(-z/11)', 'Quel valore è in pascal.'),
    ],
)

m(
    'pb26-strato',
    'lo strato globale equivalente',
    [k('trappole fredde')],
    'media',
    90,
    [v('V', 0.1, 50.0, 0.1), v('R', 2000, 7000, 100)],
    ['abs(V)'],
    'V*1e6/(4*pi*R*R)*1000',
    'risposta/(V*1e6/(4*pi*R*R)*1000)-1',
    'Un pianeta di raggio \\({{R}}\\ \\mathrm{km}\\) conserva nei ghiacci polari \\({{V|1}}\\) milioni di km³ d’acqua. Quale strato globale equivalente formerebbe, in metri?',
    'Si divide il volume per la superficie: \\(h=V/(4\\pi R^2)\\simeq'
    + sci('risposta')
    + '\\ \\mathrm m\\). Per Marte un milione di km³ vale circa 6,9 m, e la calotta sud circa 11 m.',
    format='\\(' + sci('valore') + '\\ \\mathrm m\\)',
    distractors=[
        ('V*1e6/(pi*R*R)*1000', 'L’acqua si distribuisce su tutta la sfera, \\(4\\pi R^2\\).'),
        ('V*1e6/(4*pi*R*R)', 'Quel valore è in kilometri.'),
        ('V/(4*pi*R*R)*1000', 'Il volume è in milioni di km³.'),
        ('V*1e6/(4/3*pi*pow(R,3))*1000', 'Lo strato è il volume diviso per una superficie.'),
    ],
)

m(
    'pb26-oceano',
    'l’acqua del giovane Marte',
    [k('deuterio')],
    'media',
    90,
    [v('h', 20, 1500, 10)],
    ['abs(h)'],
    'h/1000*1.4437e8/1e6',
    'risposta-h/1000*1.4437e8/1e6',
    'Gli isotopi indicano che il giovane Marte, con superficie \\(1{,}44\\cdot10^8\\ \\mathrm{km^2}\\), aveva uno strato globale d’acqua di almeno \\({{h}}\\ \\mathrm m\\). Quanti milioni di km³ sono?',
    'Il volume è spessore per superficie: \\({{h/1000|2}}\\ \\mathrm{km}\\cdot1{,}44\\cdot10^8\\ \\mathrm{km^2}\\simeq{{risposta|1}}\\) milioni di km³. Lo strato minimo di 137 m stimato da Villanueva e collaboratori corrisponde a circa 20 milioni di km³.',
    format='\\({{valore|1}}\\) milioni di km³',
    distractors=[
        ('h*1.4437e8/1e6', 'Lo spessore va convertito in kilometri.'),
        ('h/1000*5.1e8/1e6', 'Va usata la superficie di Marte.'),
        ('h/1000*1.4437e8/1e6/4', 'La superficie data è già quella di tutta la sfera.'),
        ('h/1000*1.4437e8/1e6*4*pi', 'La superficie data è già \\(4\\pi R^2\\).'),
    ],
)

m(
    'pb26-lago',
    'un lago in un cratere',
    [k('acqua liquida e abitabilità')],
    'media',
    100,
    [v('D', 20, 160, 5), v('p', 50, 800, 10)],
    ['abs(D)'],
    'pi*pow(D/2,2)*p/1000',
    'risposta-pi*pow(D/2,2)*p/1000',
    'Un cratere marziano di \\({{D}}\\ \\mathrm{km}\\) di diametro ospitò un lago di \\({{p}}\\ \\mathrm m\\) di profondità media. Quale volume d’acqua conteneva, in km³?',
    'Il volume è area per profondità: \\(\\pi\\cdot{{D/2|1}}^2\\cdot{{p/1000|2}}\\simeq{{risposta|0}}\\ \\mathrm{km^3}\\). È una frazione minima dell’acqua di un oceano, ma per un ambiente abitabile basta.',
    format='\\({{valore|0}}\\ \\mathrm{km^3}\\)',
    distractors=[
        ('pi*D*D*p/1000', 'Nella formula dell’area va il raggio.'),
        ('pi*pow(D/2,2)*p', 'La profondità va convertita in kilometri.'),
        ('pi*D*p/1000', 'L’area del cerchio è \\(\\pi r^2\\).'),
        ('4/3*pi*pow(D/2,3)*p/1000', 'Il lago è un disco d’acqua profondo \\({{p}}\\ \\mathrm m\\).'),
    ],
)

m(
    'pb26-sedimenti',
    'sedimenti e tempo',
    [k('rocce sedimentarie')],
    'base',
    80,
    [v('s', 10, 500, 10), vs('r', [0.1, 0.2, 0.5, 1])],
    ['abs(s)'],
    's*1000/r',
    'risposta-s*1000/r',
    'I sedimenti di un lago marziano si depositano a \\({{r}}\\ \\mathrm{mm}\\) all’anno. Quanti anni servono per accumularne \\({{s}}\\ \\mathrm m\\)?',
    'Si ha \\({{s}}\\cdot1000\\ \\mathrm{mm}/{{r}}\\ \\mathrm{mm/anno}='
    + sci('risposta')
    + '\\) anni. Centinaia di metri di sedimenti lacustri, come al Monte Sharp, indicano laghi presenti a lungo.',
    format='\\(' + sci('valore') + '\\) anni',
    distractors=[
        ('s/r', 'I metri vanno convertiti in millimetri.'),
        ('s*1000*r', 'Il tempo è lo spessore diviso per la velocità.'),
        ('s*100/r', 'Un metro contiene mille millimetri.'),
        ('s*1e6/r', 'Un metro contiene mille millimetri.'),
    ],
)

m(
    'pb26-ebollizione',
    'bollire sul fondo di Hellas',
    [k('pressione di vapore')],
    'alta',
    120,
    [v('p', 700, 2500, 50)],
    ['abs(p)'],
    '1/(1/273.16-8.314/45000*ln(p/611.657))-273.15',
    'risposta-1/(1/273.16-8.314/45000*ln(p/611.657))+273.15',
    'Con Clausius e Clapeyron, \\(\\ln(p_2/p_1)=-\\frac{L}{R}(\\frac1{T_2}-\\frac1{T_1})\\), \\(L=45\\ \\mathrm{kJ/mol}\\) e il punto triplo, 611,657 Pa e 273,16 K, come riferimento, a quale temperatura bolle l’acqua sotto \\({{p}}\\ \\mathrm{Pa}\\)?',
    'Si ha \\(1/T_2=1/273{,}16-(8{,}314/45\\,000)\\ln({{p}}/611{,}657)\\), cioè \\(T_2\\simeq{{risposta+273.15|1}}\\ \\mathrm K\\), circa \\({{risposta|1}}\\ ^\\circ\\mathrm C\\). Fra zero e questa temperatura l’acqua pura sarebbe liquida, e anche lì evaporerebbe in fretta nell’aria secca.',
    format='\\({{valore|1}}\\ ^\\circ\\mathrm C\\)',
    distractors=[
        ('1/(1/273.16-8.314/45*ln(p/611.657))-273.15', 'Il calore di vaporizzazione va in joule per mole.'),
        (
            '1/(1/273.16+8.314/45000*ln(p/611.657))-273.15',
            'Con una pressione maggiore la temperatura di ebollizione sale.',
        ),
        ('1/(1/273.16-8.314/45000*log10(p/611.657))-273.15', 'L’equazione usa il logaritmo naturale.'),
        ('1/(1/273.16-8.314/45000*ln(p/611.657))', 'Quel valore è in kelvin.'),
    ],
    avanzato=True,
)

m(
    'pb26-deuterio',
    'quanta acqua si è persa',
    [k('deuterio')],
    'alta',
    110,
    [v('E', 3.0, 10.0, 0.5), vs('x', [0.1, 0.2, 0.3, 0.4])],
    ['abs(E)'],
    '100*(1-pow(E,-1/(1-x)))',
    'risposta-100*(1-pow(E,-1/(1-x)))',
    'L’acqua di Marte è arricchita in deuterio di \\({{E|1}}\\) volte. Se il deuterio sfugge con efficienza relativa \\(x={{x}}\\), l’arricchimento vale \\(f^{-(1-x)}\\), con \\(f\\) la frazione d’acqua rimasta. Quale percentuale dell’acqua si è persa?',
    'Si ricava \\(f={{E|1}}^{-1/{{1-x}}}\\simeq{{pow(E,-1/(1-x))|3}}\\), e la perdita è \\({{risposta|1}}\\%\\). Più il deuterio riesce a sfuggire, più acqua deve essersi persa per lo stesso arricchimento.',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('100*(1-1/E)', 'Quella vale se il deuterio non sfugge affatto.'),
        ('100/E', 'Quella è circa la frazione rimasta, nel caso senza fuga del deuterio.'),
        ('100*(1-pow(E,-(1-x)))', 'L’esponente di \\(E\\) è \\(-1/(1-x)\\).'),
        ('100*pow(E,-1/(1-x))', 'Quella è la frazione rimasta.'),
    ],
    avanzato=True,
)

m(
    'pb26-flusso',
    'il Sole giovane e Marte',
    [k('zona abitabile')],
    'media',
    90,
    [v('f', 0.70, 0.80, 0.005)],
    ['abs(f)'],
    'f/(1.524*1.524)',
    'risposta-f/(1.524*1.524)',
    'Più di tre miliardi e mezzo di anni fa il Sole aveva il \\({{100*f|1}}\\%\\) della luminosità attuale. Quanto flusso riceveva Marte, a 1,524 UA, in unità del flusso che oggi riceve la Terra?',
    'Si ha \\(S/S_\\oplus=L/d^2={{f|3}}/1{,}524^2\\simeq{{risposta|3}}\\), meno di un terzo. Per avere laghi serviva un effetto serra fortissimo, più di quanto la sola anidride carbonica sembri poter dare.',
    format='\\({{valore|3}}\\)',
    distractors=[
        ('f/1.524', 'Il flusso decresce con il quadrato della distanza.'),
        ('1/(1.524*1.524)', 'Va considerata la luminosità ridotta del Sole giovane.'),
        ('f*1.524*1.524', 'Il flusso diminuisce con la distanza.'),
        ('f/sqrt(1.524)', 'Il flusso decresce con il quadrato della distanza.'),
    ],
)

m(
    'pb26-crosta',
    'acqua nelle rocce',
    [k('argille')],
    'base',
    80,
    [v('h0', 100, 1500, 50), v('q', 30, 99)],
    ['abs(h0)'],
    'h0*q/100',
    'risposta-h0*q/100',
    'In un modello l’acqua iniziale di Marte formava uno strato di \\({{h0}}\\ \\mathrm m\\), e il \\({{q}}\\%\\) finì nei minerali idratati della crosta, come le argille. Quale spessore equivalente è intrappolato nelle rocce?',
    'Si ha \\({{h0}}\\cdot{{q/100|2}}\\simeq{{risposta|0}}\\ \\mathrm m\\). Una parte grande dell’acqua di Marte si è persa verso il basso, nei minerali, oltre che verso l’alto, nello spazio.',
    format='\\({{valore|0}}\\ \\mathrm m\\)',
    distractors=[
        ('h0*(1-q/100)', 'Quella è la parte rimasta fuori dalla crosta.'),
        ('h0/q', 'La percentuale va moltiplicata.'),
        ('h0*q', 'La percentuale va divisa per cento.'),
        ('h0', 'Soltanto una parte finì nella crosta.'),
    ],
)

m(
    'pb26-atmosfera',
    'quanta atmosfera serve',
    [k('perdita dell')],
    'media',
    90,
    [v('M', 1.0, 50.0, 0.5)],
    ['abs(M)'],
    'M*1e16*3.71/1.44e14/100',
    'risposta-M*1e16*3.71/1.44e14/100',
    'Un’atmosfera marziana di \\({{M|1}}\\cdot10^{16}\\ \\mathrm{kg}\\), con \\(g=3{,}71\\ \\mathrm{m/s^2}\\) e superficie \\(1{,}44\\cdot10^{14}\\ \\mathrm{m^2}\\), quale pressione darebbe al suolo, in millibar?',
    'Si ha \\(p=Mg/(4\\pi R^2)\\simeq{{risposta*100|0}}\\ \\mathrm{Pa}\\), cioè \\({{risposta|1}}\\ \\mathrm{mbar}\\). L’atmosfera attuale, circa \\(2{,}5\\cdot10^{16}\\ \\mathrm{kg}\\), dà circa 6 mbar: Marte ne ha persa gran parte nello spazio.',
    format='\\({{valore|1}}\\ \\mathrm{mbar}\\)',
    distractors=[
        ('M*1e16*3.71/1.44e14', 'Quel valore è in pascal: un millibar vale 100 Pa.'),
        ('M*1e16/1.44e14/100', 'Conta il peso, massa per gravità.'),
        ('M*1e16*9.81/1.44e14/100', 'Va usata la gravità di Marte.'),
        ('M*1e16*3.71/1.44e14/1000', 'Un millibar vale 100 Pa.'),
    ],
)

m(
    'pb26-sublima',
    'il ghiaccio che sparisce',
    [k('sublimazione'), k('diagramma di fase')],
    'base',
    70,
    [v('p', 1.0, 5.8, 0.2), v('T', 200, 270, 5)],
    ['abs(p)'],
    '1',
    '0',
    'Un pezzo di ghiaccio d’acqua viene scaldato da \\({{T}}\\ \\mathrm K\\) fino a 280 K sotto una pressione di \\({{p|1}}\\ \\mathrm{mbar}\\). Che cosa accade?',
    'La pressione è sotto quella del punto triplo, 6,1 mbar: l’acqua liquida non può esistere, e il ghiaccio sublima, passando direttamente a vapore. Il lander Phoenix vide sublimare così il ghiaccio scoperto scavando.',
    choices=[
        ('sublima senza fondere', None),
        ('fonde a 273 K e poi bolle', 'Sotto il punto triplo manca la fase liquida.'),
        ('resta ghiaccio a qualunque temperatura', 'Scaldandolo, passa a vapore.'),
        ('fonde subito a 200 K', 'Il ghiaccio resta solido fino a passare a vapore.'),
        ('diventa anidride carbonica', 'L’acqua resta acqua.'),
    ],
)

m(
    'pb26-hellas',
    'dove il ghiaccio può fondere',
    [k('punto triplo')],
    'media',
    80,
    [v('p', 7.0, 12.0, 0.25)],
    ['abs(p)'],
    '1',
    '0',
    'Sul fondo del bacino di Hellas la pressione arriva a \\({{p|2}}\\ \\mathrm{mbar}\\). Che cosa permette questo valore?',
    'La pressione supera quella del punto triplo, 6,1 mbar: il ghiaccio può fondere poco sopra lo zero, e l’acqua restare liquida fino a pochi gradi. Anche lì, però, l’aria secchissima la fa evaporare in fretta.',
    choices=[
        ('acqua liquida per brevi periodi, poco sopra lo zero', None),
        ('oceani liquidi stabili', 'L’aria secca fa evaporare in fretta l’acqua.'),
        ('soltanto sublimazione', 'Sopra il punto triplo il ghiaccio può fondere.'),
        ('ebollizione a 100 °C', 'A pochi millibar l’acqua bolle poco sopra lo zero.'),
        ('ghiaccio di anidride carbonica', 'La domanda riguarda l’acqua.'),
    ],
)

m(
    'pb26-abitabile',
    'un lago abitabile',
    [k('acqua liquida e abitabilità'), k('elementi essenziali')],
    'media',
    80,
    [v('pH', 6.5, 8.0, 0.05)],
    ['abs(pH)'],
    '1',
    '0',
    'Nel cratere Gale un antico lago aveva pH circa \\({{pH|2}}\\), poca salinità, carbonio, idrogeno, ossigeno, azoto, fosforo e zolfo, e minerali di ferro e zolfo in stati di ossidazione diversi. Come si valuta?',
    'Acqua liquida quasi neutra, elementi essenziali e una fonte di energia chimica per i chemiolitotrofi: un ambiente abitabile, il primo documentato su un altro pianeta. Che sia stato abitato resta da dimostrare.',
    choices=[
        ('abitabile, con acqua, elementi essenziali ed energia', None),
        ('abitato, perché ha tutti gli ingredienti', 'Abitabile e abitato sono domande diverse.'),
        ('inospitale, perché troppo acido', 'Il pH era quasi neutro.'),
        ('inospitale, perché manca l’energia', 'I minerali in stati di ossidazione diversi sono una fonte di energia.'),
        ('impossibile da valutare senza ossigeno libero', 'Molti microrganismi vivono senza ossigeno.'),
    ],
)

m(
    'pb26-energia',
    'energia dalle rocce di un lago',
    [k('fonti di energia')],
    'media',
    80,
    [v('x', 5, 40)],
    ['abs(x)'],
    '1',
    '0',
    'Nelle argilliti di un lago marziano il \\({{x}}\\%\\) del ferro è ferroso e il resto ferrico, e lo zolfo compare sia come solfuro sia come solfato. Perché il dato interessa l’abitabilità?',
    'Sostanze dello stesso elemento in stati di ossidazione diversi formano coppie redox: un donatore e un accettore di elettroni che un chemiolitotrofo potrebbe sfruttare, senza luce. È una fonte di energia per la vita.',
    choices=[
        ('offre coppie redox sfruttabili dai chemiolitotrofi', None),
        ('prova che vi vivevano batteri', 'Una fonte di energia rende l’ambiente abitabile, e la vita va provata.'),
        ('indica acqua bollente', 'Gli stati di ossidazione riguardano la chimica.'),
        ('serve alla fotosintesi', 'L’energia è chimica, utile anche al buio.'),
        ('rende l’acqua tossica', 'Le coppie redox sono una risorsa per molti microrganismi.'),
    ],
)

m(
    'pb26-abitato',
    'abitabile e abitato',
    [k('ambiente abitabile')],
    'base',
    70,
    [v('n', 2, 30)],
    ['abs(n)'],
    '1',
    '0',
    'Un rover trova \\({{n}}\\) prove che un lago marziano aveva acqua neutra, elementi essenziali ed energia. Che cosa si può concludere?',
    'Che il lago era abitabile: avrebbe potuto ospitare organismi come quelli terrestri. Che li abbia ospitati davvero è un’altra domanda, a cui rispondono soltanto le biofirme.',
    choices=[
        ('che era abitabile, e la presenza di vita resta da dimostrare', None),
        ('che era abitato', 'Le condizioni favorevoli dicono che la vita era possibile.'),
        ('che la vita vi è impossibile', 'Le condizioni descritte sono favorevoli.'),
        ('che contiene fossili', 'I fossili vanno trovati e riconosciuti.'),
        ('che oggi vi scorre acqua', 'Le prove riguardano il passato.'),
    ],
)

m(
    'pb26-minerali',
    'minerali che raccontano l’acqua',
    [k('rocce sedimentarie'), k('argille')],
    'media',
    80,
    [v('y', 3.3, 3.9, 0.025)],
    ['abs(y)'],
    '1',
    '0',
    'In rocce di circa \\({{y|2}}\\) miliardi di anni il rover Opportunity trova jarosite. Che cosa indica questo minerale?',
    'La jarosite, un solfato di ferro, si forma soltanto in acqua acida e salata. I solfati dell’Esperiano registrano un’acqua più acida di quella, poco acida e abbondante, che aveva prodotto le argille del Noachiano.',
    choices=[
        ('acqua acida e salata', None),
        ('acqua neutra e dolce', 'Quella aveva prodotto le argille.'),
        ('assenza totale di acqua', 'La jarosite si forma in acqua.'),
        ('attività biologica certa', 'Il minerale si forma anche senza vita.'),
        ('impatti meteoritici recenti', 'La jarosite si forma in soluzione acquosa.'),
    ],
)

m(
    'pb26-ere',
    'argille, solfati e ossidi',
    [k('argille')],
    'media',
    80,
    [v('L', 50, 500, 20)],
    ['abs(L)'],
    '1',
    '0',
    'Uno spettrometro in orbita mappa \\({{L}}\\) affioramenti di argille, solfati e ossidi di ferro anidri. In quale ordine si formarono, secondo la sequenza di Bibring e collaboratori?',
    'Prima le argille, con acqua abbondante e poco acida; poi i solfati, con acqua acida legata al vulcanismo; infine gli ossidi di ferro anidri, che da allora danno a Marte il colore rosso.',
    choices=[
        ('argille, poi solfati, poi ossidi anidri', None),
        ('solfati, poi argille, poi ossidi anidri', 'Le argille sono le più antiche.'),
        ('ossidi anidri, poi argille, poi solfati', 'Gli ossidi anidri dominano l’era più recente.'),
        ('tutti insieme', 'La sequenza registra un cambiamento del clima.'),
        ('argille, poi ossidi anidri, poi solfati', 'I solfati precedono l’era secca degli ossidi.'),
    ],
)

m(
    'pb26-sovrapposizione',
    'chi sta sotto è più antico',
    [k('sovrapposizione')],
    'base',
    70,
    [v('h', 100, 1000, 40)],
    ['abs(h)'],
    '1',
    '0',
    'Al Monte Sharp, salendo per \\({{h}}\\ \\mathrm m\\), Curiosity passa da strati ricchi di argille a strati ricchi di solfati. Che cosa se ne deduce?',
    'Per il principio di sovrapposizione gli strati in basso sono più antichi: prima si deposero le argille, in un lago d’acqua poco acida, poi i solfati, in un ambiente sempre più secco.',
    choices=[
        ('le argille sono più antiche, e il clima divenne più secco', None),
        ('i solfati sono più antichi', 'Gli strati in alto si depositano dopo.'),
        ('gli strati hanno tutti la stessa età', 'La successione registra un cambiamento nel tempo.'),
        ('il lago divenne più profondo', 'Il passaggio ai solfati indica un ambiente più secco.'),
        ('le argille si formarono senza acqua', 'Le argille si formano in presenza di acqua.'),
    ],
)

m(
    'pb26-crateri',
    'contare i crateri',
    [k('crateri')],
    'media',
    80,
    [v('r', 2.0, 8.0, 0.25)],
    ['abs(r)'],
    '1',
    '0',
    'La superficie A ha \\({{r|2}}\\) volte più crateri per chilometro quadrato della superficie B. Che cosa si può dire delle loro età?',
    'Una superficie accumula crateri finché resta esposta: più crateri significano una superficie più antica. Le date assolute vengono dal confronto con la Luna, le cui rocce sono datate con metodi radiometrici.',
    choices=[
        ('A è più antica di B', None),
        ('B è più antica di A', 'Le superfici più antiche hanno accumulato più crateri.'),
        ('hanno la stessa età', 'Densità diverse indicano età diverse.'),
        ('A è esattamente \\({{r|2}}\\) volte più antica', 'Il tasso di impatti è cambiato nel tempo.'),
        ('i crateri dicono soltanto la composizione', 'La densità dei crateri misura l’età.'),
    ],
)

m(
    'pb26-trappole',
    'dove resta il ghiaccio',
    [k('trappole fredde')],
    'base',
    70,
    [v('lat', 55, 85)],
    ['abs(lat)'],
    '1',
    '0',
    'Lo spettrometro di neutroni di Mars Odyssey trova ghiaccio nel primo metro di suolo a \\({{lat}}^\\circ\\) di latitudine. Perché il ghiaccio si conserva soprattutto lì?',
    'Le alte latitudini e i poli sono trappole fredde: il ghiaccio vi sublima lentissimamente, e il vapore che si forma altrove vi si deposita. Phoenix trovò ghiaccio a pochi centimetri di profondità a 68° nord.',
    choices=[
        ('sono trappole fredde, dove il ghiaccio sublima pochissimo', None),
        ('lì la pressione supera il punto triplo', 'Le alte latitudini hanno pressioni simili al resto del pianeta.'),
        ('lì piove ancora', 'Su Marte oggi mancano le piogge.'),
        ('lì il suolo è più caldo', 'Le alte latitudini sono le più fredde.'),
        ('lì c’è un oceano liquido', 'Il ghiaccio è vicino alla superficie e solido.'),
    ],
)

m(
    'pb26-perdita',
    'un pianeta che perde l’aria',
    [k('perdita dell')],
    'media',
    80,
    [v('f', 50, 80)],
    ['abs(f)'],
    '1',
    '0',
    'Gli isotopi dell’argon misurati da MAVEN indicano che circa il \\({{f}}\\%\\) dell’argon atmosferico di Marte è sfuggito nello spazio. Quale circostanza ha favorito questa perdita?',
    'Marte perse il campo magnetico globale circa quattro miliardi di anni fa; da allora il vento solare ha eroso l’alta atmosfera. Con un’atmosfera più sottile l’acqua liquida è diventata instabile in superficie.',
    choices=[
        ('la perdita del campo magnetico globale, esposto al vento solare', None),
        ('l’eccessiva gravità del pianeta', 'Una gravità più forte trattiene meglio l’atmosfera.'),
        ('le piogge acide', 'Le piogge non spingono gas nello spazio.'),
        ('la fotosintesi', 'Su Marte mancano prove di fotosintesi.'),
        ('le calotte polari', 'Le calotte trattengono una parte dei gas, e la perdita avviene verso lo spazio.'),
    ],
)

m(
    'pb26-salamoie',
    'salamoie e attività dell’acqua',
    [k('attività dell')],
    'media',
    80,
    [v('T', -75, -50)],
    ['abs(T)'],
    '1',
    '0',
    'Una salamoia di perclorati resta liquida su Marte a \\({{T}}\\ ^\\circ\\mathrm C\\). Perché risulta inadatta alla vita conosciuta?',
    'I sali abbassano il punto di congelamento, ma anche l’attività dell’acqua: la salamoia è troppo fredda e troppo concentrata per la crescita degli organismi noti, che si fermano intorno a −15 °C e a un’attività di circa 0,6.',
    choices=[
        ('è troppo fredda e ha attività dell’acqua troppo bassa', None),
        ('è acqua pura', 'I sali disciolti la rendono una salamoia.'),
        ('è troppo calda', 'È molto sotto lo zero.'),
        ('i perclorati la fanno bollire', 'I perclorati abbassano il punto di congelamento.'),
        ('contiene troppo ossigeno', 'Il limite viene da temperatura e attività dell’acqua.'),
    ],
)

m(
    'pb26-protezione',
    'proteggere Marte',
    [k('protezione planetaria')],
    'media',
    80,
    [v('d', 5, 30)],
    ['abs(d)'],
    '1',
    '0',
    'Una missione vuole perforare il ghiaccio a \\({{d}}\\ \\mathrm m\\) di profondità, dove il calore del lander potrebbe fondere localmente l’acqua. Perché la protezione planetaria impone regole severe?',
    'Una zona in cui l’acqua può diventare liquida potrebbe permettere la replicazione di organismi terrestri portati dalla sonda: contaminerebbe l’ambiente e confonderebbe la ricerca della vita marziana.',
    choices=[
        ('per evitare che organismi terrestri vi si moltiplichino', None),
        ('perché il ghiaccio è radioattivo', 'Il rischio è biologico.'),
        ('per conservare il ghiaccio come carburante', 'Le regole riguardano la contaminazione.'),
        ('perché il ghiaccio è sacro', 'Le regole hanno ragioni scientifiche.'),
        ('perché il lander potrebbe affondare', 'Le regole riguardano la contaminazione biologica.'),
    ],
)

m(
    'pb26-fossili',
    'perché si cercano i laghi',
    [k('fossilizzazione')],
    'base',
    70,
    [v('km', 30, 160, 5)],
    ['abs(km)'],
    '1',
    '0',
    'Per cercare tracce di vita antica un rover viene mandato in un cratere di \\({{km}}\\ \\mathrm{km}\\) che ospitò un lago. Perché proprio lì?',
    'Un lago stabile accumula sedimenti fini che possono conservare molecole organiche e strutture microscopiche: sulla Terra i sedimenti lacustri e marini sono gli archivi principali della vita antica.',
    choices=[
        ('i sedimenti fini dei laghi conservano bene le tracce della vita', None),
        ('i laghi sono ancora pieni d’acqua', 'I laghi marziani sono prosciugati da miliardi di anni.'),
        ('i crateri proteggono dai venti', 'La scelta dipende dai sedimenti.'),
        ('l’atterraggio è più facile nei laghi', 'La scelta è scientifica.'),
        ('nei crateri non arriva radiazione', 'Anche i crateri ricevono radiazione.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('biology-26')
