# Banca di biology-30 «Titano, la chimica senza acqua» (2.6.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('biology-30')
k = lambda *p: cerca(C, *p)
B = Banca('biology-30', 104, 'Biologia', 'base', 'Titano, la chimica senza acqua · modelli parametrici')
m = B.modello


def sci(x, d=2):
    return '{{' + f'{x}/pow(10,floor(log10({x})))|{d}' + '}}\\cdot10^{' + '{{' + f'floor(log10({x}))' + '}}' + '}'


m(
    'pb30-scala',
    'un’atmosfera alta',
    [k('altezza di scala')],
    'media',
    90,
    [v('T', 70, 200, 5), vs('Mm', [0.002, 0.016, 0.028]), v('g', 0.50, 2.00, 0.05)],
    ['abs(T)'],
    '8.314*T/(Mm*g)/1000',
    'risposta-8.314*T/(Mm*g)/1000',
    'Un’atmosfera isoterma a \\({{T}}\\ \\mathrm K\\), di un gas con massa molare \\({{Mm}}\\ \\mathrm{kg/mol}\\), avvolge una luna con gravità \\({{g|2}}\\ \\mathrm{m/s^2}\\). Quanto vale l’altezza di scala, in kilometri?',
    'Si ha \\(H=RT/(Mg)=8{,}314\\cdot{{T}}/({{Mm}}\\cdot{{g|2}})\\ \\mathrm m\\simeq{{risposta|1}}\\ \\mathrm{km}\\). Su Titano, con azoto a 94 K, circa 20,6 km: il freddo comprime l’atmosfera, ma la gravità debole la estende di più.',
    format='\\({{valore|1}}\\ \\mathrm{km}\\)',
    distractors=[
        ('8.314*T/(Mm*g)', 'Quel valore è in metri.'),
        ('8.314*T/(Mm*9.81)/1000', 'Va usata la gravità della luna.'),
        ('8.314*T/(0.029*g)/1000', 'Va usata la massa molare del gas dato.'),
        ('8.314*(T-273.15)/(Mm*g)/1000', 'La temperatura va in kelvin.'),
    ],
)

m(
    'pb30-colonna',
    'l’aria sopra un metro quadrato',
    [k('atmosfera di azoto')],
    'base',
    80,
    [v('p', 0.50, 3.00, 0.05), v('g', 0.5, 10.0, 0.1)],
    ['abs(p)'],
    'p*1e5/g',
    'risposta-p*1e5/g',
    'Al suolo di un corpo con gravità \\({{g|1}}\\ \\mathrm{m/s^2}\\) la pressione è \\({{p|2}}\\ \\mathrm{bar}\\). Quanti chilogrammi d’aria stanno sopra ogni metro quadrato?',
    'La pressione è il peso della colonna per unità di area: la massa è \\(p/g={{p|2}}\\cdot10^5/{{g|1}}\\simeq{{risposta|0}}\\ \\mathrm{kg}\\). Su Titano, con 1,467 bar e 1,352 m/s², circa 108 500 kg, più di dieci volte la Terra.',
    format='\\({{valore|0}}\\ \\mathrm{kg}\\)',
    distractors=[
        ('p*1e5*g', 'La massa è il peso diviso per la gravità.'),
        ('p*1e5/9.81', 'Va usata la gravità del corpo.'),
        ('p*1e3/g', 'Un bar vale \\(10^5\\ \\mathrm{Pa}\\).'),
        ('p*1e5/(g*g)', 'La massa per metro quadrato è \\(p/g\\).'),
    ],
)

m(
    'pb30-densita',
    'aria densa e fredda',
    [k('densità dell')],
    'media',
    90,
    [v('p', 0.50, 2.00, 0.05), v('T', 70, 120), vs('M', [0.016, 0.0274, 0.028])],
    ['abs(p)'],
    'p*1e5*M/(8.314*T)',
    'risposta-p*1e5*M/(8.314*T)',
    'Quale densità ha un’atmosfera a \\({{p|2}}\\ \\mathrm{bar}\\) e \\({{T}}\\ \\mathrm K\\), con massa molare media \\({{M}}\\ \\mathrm{kg/mol}\\), secondo \\(\\rho=pM/(RT)\\)?',
    'Si ha \\(\\rho={{p|2}}\\cdot10^5\\cdot{{M}}/(8{,}314\\cdot{{T}})\\simeq{{risposta|2}}\\ \\mathrm{kg/m^3}\\). Al suolo di Titano circa 5,2 kg/m³, quattro volte l’aria terrestre: il freddo e la pressione la rendono densa.',
    format='\\({{valore|2}}\\ \\mathrm{kg/m^3}\\)',
    distractors=[
        ('p*1e5/(8.314*T)', 'Quella è la concentrazione in moli per metro cubo.'),
        ('p*1e5*M/(8.314*T)*1000', 'Quel valore è in grammi per metro cubo.'),
        ('8.314*T/(p*1e5*M)', 'La densità è \\(pM/(RT)\\).'),
        ('p*1e5*M/(8.314*(T+273))', 'La temperatura è già in kelvin.'),
    ],
)

m(
    'pb30-teq',
    'la luce lontana dal Sole',
    [k('effetto serra')],
    'media',
    100,
    [v('d', 5.0, 30.0, 0.5), v('A', 0.10, 0.50, 0.01)],
    ['abs(d)'],
    'pow(1361/(d*d)*(1-A)/(4*5.67e-8),0.25)',
    'risposta-pow(1361/(d*d)*(1-A)/(4*5.67e-8),0.25)',
    'Un corpo a \\({{d|1}}\\ \\mathrm{UA}\\) dal Sole, dove il flusso è \\(1361/d^2\\ \\mathrm{W/m^2}\\), ha albedo \\({{A|2}}\\). Quale temperatura di equilibrio ha, con \\(\\sigma T^4=S(1-A)/4\\)?',
    'Il flusso è \\({{1361/(d*d)|2}}\\ \\mathrm{W/m^2}\\), e \\(T\\simeq{{risposta|1}}\\ \\mathrm K\\). Titano, a 9,54 UA con albedo 0,265, ha circa 83,5 K, una decina di gradi meno dei 94 K misurati: l’effetto serra supera l’anti-serra.',
    format='\\({{valore|1}}\\ \\mathrm K\\)',
    distractors=[
        ('pow(1361/d*(1-A)/(4*5.67e-8),0.25)', 'Il flusso decresce con il quadrato della distanza.'),
        ('pow(1361/(d*d)*(1-A)/5.67e-8,0.25)', 'Il fattore 4 confronta il disco illuminato con la sfera che irraggia.'),
        ('pow(1361/(d*d)*A/(4*5.67e-8),0.25)', 'Il corpo assorbe la frazione \\(1-A\\).'),
        ('pow(1361/(d*d)*(1-A)/(4*5.67e-8),0.5)', 'Serve la radice quarta.'),
    ],
)

m(
    'pb30-bilancio',
    'serra e anti-serra',
    [k('effetto anti-serra'), k('effetto serra')],
    'base',
    80,
    [v('Te', 75, 90), v('G', 10, 30), v('An', 3, 15)],
    ['max(0,abs(G-An)-1)', 'max(0,abs(G-2*An)-2)'],
    'Te+G-An',
    'risposta-Te-G+An',
    'Una luna ha temperatura di equilibrio \\({{Te}}\\ \\mathrm K\\). L’effetto serra della sua atmosfera la scalda di \\({{G}}\\ \\mathrm K\\), l’anti-serra della nebbia la raffredda di \\({{An}}\\ \\mathrm K\\). Quale temperatura ha la superficie?',
    'Si ha \\({{Te}}+{{G}}-{{An}}={{risposta}}\\ \\mathrm K\\). Su Titano, con circa 83 K, 21 K di serra e 9 K di anti-serra, si arriva vicino ai 94 K misurati da Huygens.',
    format='\\({{valore}}\\ \\mathrm K\\)',
    distractors=[
        ('Te+G+An', 'L’anti-serra raffredda la superficie.'),
        ('Te-G+An', 'L’effetto serra scalda la superficie.'),
        ('Te+G', 'Va sottratto il raffreddamento dell’anti-serra.'),
        ('Te-An', 'Va aggiunto il riscaldamento dell’effetto serra.'),
    ],
)

m(
    'pb30-arrhenius',
    'la chimica al freddo',
    [k('legge di Arrhenius'), k('energia di attivazione')],
    'alta',
    120,
    [v('Ea', 10, 100, 5), v('T2', 80, 200, 5)],
    ['abs(Ea)'],
    'sqrt(T2/298)*exp(-Ea*1000/8.314*(1/T2-1/298))',
    'risposta/(sqrt(T2/298)*exp(-Ea*1000/8.314*(1/T2-1/298)))-1',
    'Con la legge di Arrhenius e un fattore preesponenziale proporzionale a \\(\\sqrt T\\), quale rapporto c’è fra la costante di velocità a \\({{T2}}\\ \\mathrm K\\) e quella a 298 K, per un’energia di attivazione di \\({{Ea}}\\ \\mathrm{kJ/mol}\\)?',
    'Si ha \\(\\sqrt{ {{T2}}/298}\\cdot\\exp[-\\frac{E_a}{R}(\\frac1{ {{T2}} }-\\frac1{298})]\\simeq'
    + sci('risposta')
    + '\\). Le reazioni con barriere alte sono congelate; restano veloci quelle fra radicali e fra ioni e molecole, quasi senza barriera.',
    format='\\(' + sci('valore') + '\\)',
    distractors=[
        ('exp(-Ea*1000/8.314*(1/T2-1/298))', 'Manca il fattore \\(\\sqrt{T_2/T_1}\\).'),
        ('sqrt(T2/298)*exp(Ea*1000/8.314*(1/T2-1/298))', 'Al freddo la reazione rallenta.'),
        ('sqrt(T2/298)*exp(-Ea/8.314*(1/T2-1/298))', 'L’energia di attivazione va in joule per mole.'),
        ('sqrt(T2/298)*exp(-Ea*1000/8.314/T2)', 'Conta la differenza fra gli inversi delle due temperature.'),
    ],
    avanzato=True,
)

m(
    'pb30-vanthoff',
    'equilibri al freddo',
    [k("van 't Hoff"), k('costante di equilibrio')],
    'alta',
    120,
    [v('l1', 1, 15), v('dH', -150, -20, 5), v('T2', 80, 200, 5)],
    ['max(0,abs(l1+dH*1000/8.314*(1/T2-1/298))-0.5)'],
    'l1-dH*1000/8.314*(1/T2-1/298)',
    'risposta-l1+dH*1000/8.314*(1/T2-1/298)',
    'Una reazione ha \\(\\ln K={{l1}}\\) a 298 K e \\(\\Delta_rH={{dH}}\\ \\mathrm{kJ/mol}\\), costante. Con la legge di van ’t Hoff, quanto vale \\(\\ln K\\) a \\({{T2}}\\ \\mathrm K\\)?',
    'Si ha \\(\\ln K_2=\\ln K_1-\\frac{\\Delta_rH}{R}(\\frac1{T_2}-\\frac1{T_1})\\simeq{{risposta|1}}\\). Per una reazione esotermica la costante di equilibrio cresce al freddo, ma la cinetica può rendere la reazione lentissima.',
    format='\\({{valore|1}}\\)',
    distractors=[
        ('l1+dH*1000/8.314*(1/T2-1/298)', 'Per una reazione esotermica la costante cresce al freddo.'),
        ('l1-dH/8.314*(1/T2-1/298)', 'L’entalpia va in joule per mole.'),
        ('l1-dH*1000/8.314*(1/T2+1/298)', 'Conta la differenza fra gli inversi delle temperature.'),
        ('l1-dH*1000/8.314/T2', 'Conta la differenza fra gli inversi delle due temperature.'),
    ],
    avanzato=True,
)

m(
    'pb30-jeans',
    'chi sfugge dall’atmosfera',
    [k('velocità di fuga')],
    'alta',
    110,
    [vs('mu', [2, 16, 28]), v('T', 100, 200, 10), v('r', 3000, 5000, 100)],
    ['abs(T)'],
    '6.674e-11*1.345e23*mu*1.66e-27/(1.381e-23*T*r*1000)',
    'risposta-6.674e-11*1.345e23*mu*1.66e-27/(1.381e-23*T*r*1000)',
    'Il parametro di Jeans \\(\\lambda=GMm/(kTr)\\) confronta l’energia gravitazionale di una molecola con quella termica. Quanto vale per molecole di \\({{mu}}\\) u, con \\(m=\\mu\\cdot1{,}66\\cdot10^{-27}\\ \\mathrm{kg}\\), a \\({{r}}\\ \\mathrm{km}\\) dal centro di Titano, \\(M=1{,}345\\cdot10^{23}\\ \\mathrm{kg}\\), a \\({{T}}\\ \\mathrm K\\)?',
    'Si ha \\(\\lambda\\simeq{{risposta|1}}\\). Le molecole sfuggono in modo apprezzabile per \\(\\lambda\\) minore di circa 10-15: l’azoto e il metano restano, l’idrogeno se ne va.',
    format='\\({{valore|1}}\\)',
    distractors=[
        ('6.674e-11*1.345e23*mu*1.66e-27/(1.381e-23*T*r)', 'Il raggio va convertito in metri.'),
        ('6.674e-11*1.345e23*mu*1.66e-27/(1.381e-23*T*2574.7e3)', 'Va usata la distanza dal centro data nel testo.'),
        ('6.674e-11*1.345e23*mu*1.66e-27/(1.381e-23*T*r*1000)/2', 'Il parametro è \\(GMm/(kTr)\\).'),
        ('6.674e-11*1.345e23*1.66e-27/(1.381e-23*T*r*1000)', 'Va usata la massa della molecola.'),
    ],
)

m(
    'pb30-volo',
    'volare su Titano',
    [k('volo rotorico'), k('densità dell')],
    'media',
    100,
    [v('g', 0.5, 4.0, 0.1), v('rho', 1.5, 10.0, 0.1)],
    ['max(0,abs(rho-1.225)-0.3)'],
    'pow(g/9.81,1.5)*sqrt(1.225/rho)',
    'risposta-pow(g/9.81,1.5)*sqrt(1.225/rho)',
    'Per restare sospeso un drone richiede una potenza proporzionale a \\(W^{3/2}/\\sqrt\\rho\\). Rispetto alla Terra, con 9,81 m/s² e 1,225 kg/m³, quale frazione di potenza serve con gravità \\({{g|1}}\\ \\mathrm{m/s^2}\\) e aria a \\({{rho|1}}\\ \\mathrm{kg/m^3}\\)?',
    'Il rapporto è \\(({{g|1}}/9{,}81)^{3/2}\\sqrt{1{,}225/{{rho|1}}}\\simeq{{risposta|3}}\\). Su Titano, con 1,352 m/s² e 5,2 kg/m³, circa quaranta volte meno potenza: da qui nasce Dragonfly.',
    format='\\({{valore|3}}\\)',
    distractors=[
        ('pow(g/9.81,1.5)*sqrt(rho/1.225)', 'Un’aria più densa riduce la potenza necessaria.'),
        ('(g/9.81)*sqrt(1.225/rho)', 'Il peso compare con esponente 3/2.'),
        ('pow(g/9.81,1.5)*1.225/rho', 'La densità compare sotto radice.'),
        ('pow(g/9.81,1.5)', 'Conta anche la densità dell’aria.'),
    ],
)

m(
    'pb30-goccia',
    'pioggia lenta',
    [k('ciclo del metano')],
    'media',
    100,
    [v('rl', 400, 700, 10), v('g', 1.0, 2.0, 0.05), v('ra', 2.0, 8.0, 0.1)],
    ['abs(rl)'],
    'sqrt((rl*g/ra)/(1000*9.81/1.23))',
    'risposta-sqrt((rl*g/ra)/(1000*9.81/1.23))',
    'La velocità limite di una goccia scala come \\(\\sqrt{\\rho_\\mathrm{liq}g/\\rho_\\mathrm{aria}}\\). Quale frazione della velocità di una goccia d’acqua sulla Terra, con 1000 kg/m³, 9,81 m/s² e 1,23 kg/m³, raggiunge una goccia di \\({{rl}}\\ \\mathrm{kg/m^3}\\) con \\(g={{g|2}}\\ \\mathrm{m/s^2}\\) e aria a \\({{ra|1}}\\ \\mathrm{kg/m^3}\\)?',
    'Il rapporto è \\(\\sqrt{ ({{rl}}\\cdot{{g|2}}/{{ra|1}})/(1000\\cdot9{,}81/1{,}23)}\\simeq{{risposta|3}}\\). Su Titano le gocce di metano cadono circa otto volte più lentamente, come fiocchi di neve terrestri.',
    format='\\({{valore|3}}\\)',
    distractors=[
        ('(rl*g/ra)/(1000*9.81/1.23)', 'La velocità scala con la radice quadrata.'),
        ('sqrt((rl*g*ra)/(1000*9.81*1.23))', 'La densità dell’aria sta al denominatore.'),
        ('sqrt((1000*9.81/1.23)/(rl*g/ra))', 'Il rapporto richiesto mette la goccia della luna al numeratore.'),
        ('sqrt(rl*g/(1000*9.81))', 'Conta anche la densità dell’aria.'),
    ],
)

m(
    'pb30-ligeia',
    'il fondo di un mare di metano',
    [k('laghi di idrocarburi')],
    'media',
    90,
    [v('h', 20, 200, 5), v('rl', 420, 680, 10)],
    ['abs(h)'],
    '(146700+rl*1.352*h)/1e5',
    'risposta-(146700+rl*1.352*h)/1e5',
    'Un mare di Titano, di idrocarburi con densità \\({{rl}}\\ \\mathrm{kg/m^3}\\), è profondo \\({{h}}\\ \\mathrm m\\); la pressione atmosferica è 146 700 Pa e la gravità 1,352 m/s². Quale pressione c’è sul fondo, in bar?',
    'Si ha \\(p=p_\\mathrm{atm}+\\rho gh=146\\,700+{{rl}}\\cdot1{,}352\\cdot{{h}}\\ \\mathrm{Pa}\\simeq{{risposta|2}}\\ \\mathrm{bar}\\). Ligeia Mare, profonda fino a circa 160 m, è fatta soprattutto di metano.',
    format='\\({{valore|2}}\\ \\mathrm{bar}\\)',
    distractors=[
        ('rl*1.352*h/1e5', 'Va aggiunta la pressione atmosferica.'),
        ('(146700+rl*9.81*h)/1e5', 'Va usata la gravità di Titano.'),
        ('(146700+1000*1.352*h)/1e5', 'Il liquido è metano, meno denso dell’acqua.'),
        ('146700/1e5', 'Il liquido sovrastante aggiunge pressione.'),
    ],
)

m(
    'pb30-radicale',
    'frammenti reattivi',
    [k('radicale'), k('fotochimica')],
    'base',
    70,
    [v('z', 400, 1200, 40)],
    ['abs(z)'],
    '1',
    '0',
    'A circa \\({{z}}\\ \\mathrm{km}\\) di quota la luce ultravioletta spezza il metano: \\(\\mathrm{CH_4}+h\\nu\\rightarrow\\mathrm{CH_3}+\\mathrm H\\). Che cos’è il \\(\\mathrm{CH_3}\\)?',
    'È un radicale, un frammento con un elettrone spaiato, molto reattivo: si ricombina con altri frammenti formando etano, acetilene, acido cianidrico e molecole sempre più grandi. È la fotochimica, avviata dalla luce.',
    choices=[
        ('un radicale, con un elettrone spaiato', None),
        ('una molecola stabile e inerte', 'Il frammento ha un elettrone spaiato ed è molto reattivo.'),
        ('uno ione negativo', 'La rottura qui produce frammenti neutri.'),
        ('un isotopo del metano', 'Ha un idrogeno in meno.'),
        ('un catalizzatore', 'Il frammento partecipa alle reazioni e si consuma.'),
    ],
)

m(
    'pb30-tholin',
    'i tholin',
    [k('tholin')],
    'base',
    70,
    [v('h', 2, 48, 2)],
    ['abs(h)'],
    '1',
    '0',
    'In laboratorio una miscela di azoto e metano viene irradiata per \\({{h}}\\) ore, e sulle pareti si deposita un solido bruno-rossastro. Come si chiama, e a che cosa somiglia?',
    'Sagan e Khare lo chiamarono tholin nel 1979: un solido organico complesso, simile alle particelle della nebbia di Titano.',
    choices=[
        ('tholin, simile alle particelle della nebbia di Titano', None),
        ('ruggine, ossido di ferro', 'La miscela contiene soltanto azoto, carbonio e idrogeno.'),
        ('ghiaccio di metano', 'Il deposito è un solido organico complesso.'),
        ('sale', 'Senza metalli né cloro non si formano sali comuni.'),
        ('polvere di silicati', 'Il solido nasce dalla chimica del metano e dell’azoto.'),
    ],
)

m(
    'pb30-nebbia',
    'il colore di Titano',
    [k('nebbia organica')],
    'base',
    70,
    [v('km', 100, 500, 20)],
    ['abs(km)'],
    '1',
    '0',
    'Una nebbia si stende per circa \\({{km}}\\) km nell’atmosfera di Titano e colora di arancione il disco. Di che cosa è fatta?',
    'Di particelle organiche, simili ai tholin, che assorbono la luce blu e diffondono quella rossa. Le nubi di metano sono rare e coprono di solito una piccola parte del cielo.',
    choices=[
        ('di particelle organiche prodotte dalla fotochimica', None),
        ('di nubi di metano', 'Le nubi di metano sono rare.'),
        ('di ghiaccio d’acqua', 'L’acqua è congelata in superficie.'),
        ('di polvere rossa come quella di Marte', 'Il colore viene da particelle organiche.'),
        ('di vapore di etano', 'L’etano si raccoglie nei laghi.'),
    ],
)

m(
    'pb30-antiserra',
    'una nebbia che raffredda',
    [k('effetto anti-serra'), k('nebbia organica')],
    'media',
    80,
    [v('d', 3.0, 15.0, 0.5)],
    ['abs(d)'],
    '1',
    '0',
    'La nebbia nella stratosfera di Titano abbassa la temperatura della superficie di circa \\({{d|1}}\\ \\mathrm K\\). Come lo fa?',
    'Assorbe una parte della luce del Sole prima che arrivi al suolo e la riemette nello spazio come infrarosso: è l’effetto anti-serra. L’effetto serra dei gas, più forte, scalda invece la superficie.',
    choices=[
        ('assorbe la luce solare in alto e la riemette nello spazio', None),
        ('trattiene l’infrarosso della superficie', 'Quello è l’effetto serra.'),
        ('fa piovere metano freddo', 'L’effetto riguarda la radiazione.'),
        ('riflette il calore interno della luna', 'La nebbia agisce sulla luce del Sole.'),
        ('blocca il vento', 'L’effetto è radiativo.'),
    ],
)

m(
    'pb30-ciclo',
    'un ciclo di metano',
    [k('ciclo del metano'), k('laghi di idrocarburi')],
    'base',
    70,
    [v('u', 30, 70, 2)],
    ['abs(u)'],
    '1',
    '0',
    'Huygens misurò al suolo un’umidità relativa del metano di circa il \\({{u}}\\%\\). Perché i laghi di Titano si concentrano ai poli?',
    'Su Titano il metano evapora, forma nubi, piove, scorre in fiumi e si raccoglie in laghi, come l’acqua sulla Terra. Ai poli l’aria più fredda e la minore insolazione riducono l’evaporazione, e i liquidi si accumulano.',
    choices=[
        ('ai poli l’evaporazione è minore', None),
        ('ai poli piove acqua', 'L’acqua su Titano è ghiaccio.'),
        ('ai poli la gravità è maggiore', 'La gravità è quasi uguale ovunque.'),
        ('all’equatore il metano gela', 'All’equatore è più caldo e più secco.'),
        ('i laghi sono crateri riempiti di ghiaccio', 'I laghi sono liquidi.'),
    ],
)

m(
    'pb30-dune',
    'dune organiche',
    [k('dune organiche')],
    'base',
    70,
    [v('h', 50, 150, 5)],
    ['abs(h)'],
    '1',
    '0',
    'All’equatore di Titano si stendono dune lineari alte circa \\({{h}}\\ \\mathrm m\\) e lunghe centinaia di chilometri. Di che cosa sono fatte?',
    'Di granelli di materiale organico, probabilmente la nebbia depositata e rimaneggiata dal vento. Somigliano alle dune del Namib, ma con sabbia organica al posto dei silicati.',
    choices=[
        ('di granelli organici depositati dalla nebbia', None),
        ('di sabbia di quarzo', 'Su Titano la superficie è ghiaccio e materiale organico.'),
        ('di neve di metano', 'Il metano è gas o liquido a quelle temperature.'),
        ('di sale', 'Il materiale è organico.'),
        ('di cenere vulcanica', 'Il materiale viene dalla nebbia.'),
    ],
)

m(
    'pb30-apolare',
    'un solvente diverso',
    [k('solvente apolare')],
    'media',
    80,
    [v('T', 90.0, 100.0, 0.5)],
    ['abs(T)'],
    '1',
    '0',
    'Un lago di metano ed etano a \\({{T|1}}\\ \\mathrm K\\) è un solvente apolare. Quale difficoltà pone a una biochimica come quella terrestre?',
    'Un solvente apolare scioglie bene gli idrocarburi e quasi nulla dei sali e delle molecole polari su cui si basa la biochimica terrestre; le membrane lipidiche, con teste polari, richiederebbero un’architettura diversa.',
    choices=[
        ('scioglie pochissimo sali e molecole polari', None),
        ('idrolizza rapidamente le proteine', 'In un solvente apolare i polimeri resistono meglio.'),
        ('è troppo caldo', 'Il lago è a circa 94 K, freddissimo.'),
        ('contiene troppa acqua', 'Il liquido è metano ed etano.'),
        ('impedisce ogni reazione chimica', 'Reazioni fra radicali e fra ioni restano possibili.'),
    ],
)

m(
    'pb30-freddo',
    'reazioni che resistono al freddo',
    [k('energia di attivazione'), k('radicale')],
    'media',
    80,
    [v('T', 70, 120, 2)],
    ['abs(T)'],
    '1',
    '0',
    'A \\({{T}}\\ \\mathrm K\\) quali reazioni restano veloci nell’atmosfera di Titano?',
    'Quelle quasi senza barriera: fra radicali, fra ioni e molecole, o di radicali con molecole stabili. L’energia per produrre i radicali la fornisce la luce ultravioletta; le reazioni con energie di attivazione alte sono congelate.',
    choices=[
        ('quelle fra radicali e fra ioni e molecole, quasi senza barriera', None),
        ('quelle con energia di attivazione alta', 'Al freddo sono le più lente.'),
        ('nessuna reazione', 'Le reazioni senza barriera restano veloci.'),
        ('soltanto le reazioni nucleari', 'La chimica di Titano è chimica ordinaria.'),
        ('soltanto quelle in acqua liquida', 'In superficie l’acqua è ghiaccio.'),
    ],
)

m(
    'pb30-love',
    'quanto si deforma Titano',
    [k('numero di Love')],
    'media',
    80,
    [v('k2', 0.40, 0.70, 0.015)],
    ['abs(k2)'],
    '1',
    '0',
    'Cassini misura per Titano un numero di Love \\(k_2\\simeq{{k2|3}}\\), molto più alto di quanto darebbe un corpo interamente solido. Che cosa indica?',
    'Il numero di Love esprime quanto un corpo si deforma sotto la marea: un valore alto indica un interno deformabile, con acqua liquida. Fu letto come un oceano globale; nel 2025 come uno strato di ghiaccio semifuso con sacche d’acqua.',
    choices=[
        ('un interno deformabile, con acqua liquida in qualche forma', None),
        ('un corpo rigido fino al centro', 'Un corpo rigido si deformerebbe poco.'),
        ('un’atmosfera molto densa', 'Il numero di Love riguarda la deformazione dell’interno.'),
        ('un nucleo di ferro fuso', 'La deformabilità indica soprattutto acqua sotto la crosta.'),
        ('l’assenza di maree', 'Il valore misura la risposta alle maree di Saturno.'),
    ],
)

m(
    'pb30-melma',
    'oceano o melma',
    [k('ghiaccio ad alta')],
    'media',
    80,
    [v('ore', 10, 20, 0.5)],
    ['abs(ore)'],
    '1',
    '0',
    'Una nuova analisi trova che Titano raggiunge la massima deformazione circa \\({{ore|1}}\\) ore dopo il massimo della forza di marea, e dissipa più energia di quanto farebbe un oceano globale. Quale interno propone?',
    'Uno spesso strato di ghiaccio ad alta pressione semifuso, una sorta di melma, con sacche e canali di acqua liquida, al posto di un oceano aperto. La questione resta aperta.',
    choices=[
        ('uno strato di ghiaccio ad alta pressione semifuso, con sacche d’acqua', None),
        ('un oceano globale profondo e aperto', 'Un oceano aperto dissiperebbe meno energia.'),
        ('un interno completamente solido e freddo', 'Il ritardo indica un materiale che si deforma e dissipa.'),
        ('un nucleo di metano liquido', 'Il metano liquido è in superficie.'),
        ('un interno cavo', 'La gravità esclude un interno cavo.'),
    ],
)

m(
    'pb30-chiralita',
    'una mano sola',
    [k('chiralità')],
    'media',
    80,
    [v('p', 50, 99)],
    ['abs(p)'],
    '1',
    '0',
    'Uno strumento misura in un campione organico di Titano amminoacidi sinistrorsi per il \\({{p}}\\%\\) del totale. Quale valore sarebbe un indizio di vita?',
    'Le sintesi abiotiche producono di solito miscele racemiche, metà destrorse e metà sinistrorse; la vita terrestre usa una sola forma. Un forte eccesso di una forma sarebbe una biofirma chimica, da confrontare con i processi abiotici.',
    choices=[
        ('un forte eccesso di una sola forma chirale', None),
        ('esattamente il 50%', 'Una miscela racemica è tipica delle sintesi abiotiche.'),
        ('qualunque valore, perché ogni amminoacido è biologico', 'Gli amminoacidi si formano anche senza vita.'),
        ('l’assenza di amminoacidi', 'L’assenza non indica vita.'),
        ('un eccesso di forme destrorse soltanto', 'Conta l’eccesso di una forma qualsiasi.'),
    ],
)

m(
    'pb30-dragonfly',
    'gli strumenti di Dragonfly',
    [k('spettrometria di massa')],
    'base',
    70,
    [v('km', 1, 20)],
    ['abs(km)'],
    '1',
    '0',
    'Dopo un volo di \\({{km}}\\) km, Dragonfly preleva con un trapano un campione di suolo. Quale strumento identifica le molecole organiche del campione?',
    'Lo spettrometro di massa, che identifica le molecole dalla massa dei loro frammenti: cercherà amminoacidi e basi azotate, ne misurerà la chiralità e la distribuzione delle masse.',
    choices=[
        ('lo spettrometro di massa', None),
        ('il sismometro', 'Il sismometro studia l’interno.'),
        ('le camere', 'Le camere servono a scegliere i luoghi di atterraggio.'),
        ('gli strumenti meteorologici', 'Misurano vento, pressione e temperatura.'),
        ('il generatore a radioisotopi', 'Fornisce energia al veicolo.'),
    ],
)

m(
    'pb30-selk',
    'un cratere che fu un lago',
    [k('cratere da impatto')],
    'media',
    80,
    [v('D', 60, 100, 2)],
    ['abs(D)'],
    '1',
    '0',
    'Il cratere Selk, largo circa \\({{D}}\\ \\mathrm{km}\\), è il bersaglio finale di Dragonfly. Perché interessa l’astrobiologia?',
    'L’impatto ha fuso il ghiaccio della crosta, e l’acqua liquida può essere rimasta a contatto con le molecole organiche della superficie per centinaia o migliaia di anni prima di gelare: un esperimento di chimica prebiotica già fatto dalla natura.',
    choices=[
        ('l’impatto ha fuso il ghiaccio, mettendo acqua a contatto con le molecole organiche', None),
        ('è il punto più caldo di Titano oggi', 'Il cratere è freddo come il resto della superficie.'),
        ('contiene un lago di metano', 'L’interesse viene dall’acqua fusa nel passato.'),
        ('è il luogo dell’atterraggio di Huygens', 'Huygens scese altrove.'),
        ('è un vulcano attivo', 'Selk è un cratere da impatto.'),
    ],
)

m(
    'pb30-azoto',
    'da dove viene l’azoto',
    [k('atmosfera di azoto')],
    'alta',
    90,
    [v('r', 150, 200, 2)],
    ['abs(r)'],
    '1',
    '0',
    'Huygens trova pochissimo argon-36 primordiale e un rapporto fra azoto-14 e azoto-15 di circa \\({{r}}\\), diverso da quello del gas della nebulosa. Che cosa indica sull’origine dell’atmosfera?',
    'L’azoto non è stato catturato come gas dalla nebulosa, che avrebbe portato anche argon primordiale: probabilmente deriva da composti come l’ammoniaca intrappolati nei ghiacci da cui la luna si è formata.',
    choices=[
        ('che l’azoto viene da composti come l’ammoniaca dei ghiacci', None),
        ('che l’atmosfera è stata catturata dalla nebulosa', 'In quel caso ci sarebbe molto argon primordiale.'),
        ('che l’azoto viene dal Sole', 'Il vento solare porta pochissimo azoto.'),
        ('che l’azoto è prodotto dalla vita', 'Il dato isotopico è spiegato da processi geochimici.'),
        ('che l’atmosfera è giovanissima', 'Il dato riguarda l’origine dei gas.'),
    ],
)

m(
    'pb30-protezione',
    'non portare la Terra su Titano',
    [k('protezione planetaria')],
    'base',
    70,
    [v('y', 3, 25)],
    ['abs(y)'],
    '1',
    '0',
    'Una missione che arriverà su Titano fra \\({{y}}\\) anni vuole visitare un cratere dove, in passato, acqua liquida ha toccato molecole organiche. Perché le regole di protezione planetaria contano?',
    'Microrganismi terrestri portati dalla sonda potrebbero contaminare luoghi dove la chimica prebiotica è stata più ricca, e confondere gli strumenti con falsi positivi. Per lo stesso motivo Cassini fu fatta precipitare in Saturno.',
    choices=[
        ('per non contaminare ambienti chimicamente preziosi', None),
        ('per proteggere gli astronauti', 'La missione è automatica.'),
        ('per risparmiare energia', 'Le regole riguardano la contaminazione.'),
        ('perché il metano è esplosivo', 'Senza ossigeno il metano resta inerte.'),
        ('per evitare di disturbare le dune', 'Il rischio è biologico.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('biology-30')
