# Banca di biology-25 «Biosfera, albedo e Daisyworld» (2.6.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('biology-25')
k = lambda *p: cerca(C, *p)
B = Banca('biology-25', 99, 'Biologia', 'base', 'Biosfera, albedo e Daisyworld · modelli parametrici')
m = B.modello


def sci(x, d=2):
    return '{{' + f'{x}/pow(10,floor(log10({x})))|{d}' + '}}\\cdot10^{' + '{{' + f'floor(log10({x}))' + '}}' + '}'


TK = 'pow(917*L*(1-A)/5.67e-8,0.25)'

m(
    'pb25-grigio',
    'la temperatura di un pianeta ideale',
    [k('bilancio radiativo'), k('temperatura di equilibrio')],
    'media',
    100,
    [v('L', 0.60, 1.60, 0.02), v('A', 0.20, 0.80, 0.05)],
    ['max(0,abs(A-0.5)-0.01)'],
    TK + '-273.15',
    'risposta-' + TK + '+273.15',
    'Un pianeta ideale senza atmosfera riceve in media \\(S=917\\ \\mathrm{W/m^2}\\) per \\(L={{L|2}}\\) e ha albedo \\({{A|2}}\\). Quale temperatura ha, in gradi Celsius, con \\(\\sigma T^4=SL(1-A)\\)?',
    'Il flusso assorbito è \\(917\\cdot{{L|2}}\\cdot{{1-A|2}}\\simeq{{917*L*(1-A)|1}}\\ \\mathrm{W/m^2}\\); la temperatura è \\({{risposta+273.15|1}}\\ \\mathrm K\\), cioè \\({{risposta|1}}\\ ^\\circ\\mathrm C\\). La radice quarta si estrae in kelvin.',
    format='\\({{valore|1}}\\ ^\\circ\\mathrm C\\)',
    distractors=[
        (TK, 'Quel valore è in kelvin.'),
        ('pow(917*L*A/5.67e-8,0.25)-273.15', 'Il pianeta assorbe la frazione \\(1-A\\).'),
        ('pow(917*L*(1-A)/(4*5.67e-8),0.25)-273.15', 'Il flusso medio è già diviso per quattro.'),
        ('pow(917*(1-A)/5.67e-8,0.25)-273.15', 'Va moltiplicato per la luminosità relativa.'),
    ],
)

m(
    'pb25-misto',
    'l’albedo di un pianeta misto',
    [k('albedo'), k('copertura vegetale')],
    'base',
    80,
    [v('s', 0.0, 0.60, 0.02), v('c', 0.0, 0.70, 0.02)],
    ['max(0,0.95-s-c)', 'max(0,abs(s-c)-0.08)', 'max(0,abs(0.25*s+0.75*c-0.5)-0.02)'],
    '0.25*s+0.75*c+0.5*(1-s-c)',
    'risposta-0.25*s-0.75*c-0.5*(1-s-c)',
    'Su Daisyworld le margherite scure, albedo 0,25, coprono il \\({{100*s|0}}\\%\\) della superficie, le chiare, albedo 0,75, il \\({{100*c|0}}\\%\\), e il resto è suolo nudo, albedo 0,5. Quale albedo ha il pianeta?',
    'L’albedo è la media pesata per le coperture: \\(0{,}25\\cdot{{s|2}}+0{,}75\\cdot{{c|2}}+0{,}5\\cdot{{1-s-c|2}}\\simeq{{risposta|3}}\\).',
    format='\\({{valore|3}}\\)',
    distractors=[
        ('0.25*s+0.75*c', 'Va contato anche il suolo nudo.'),
        ('0.5', 'La media va pesata per le aree coperte.'),
        ('0.75*s+0.25*c+0.5*(1-s-c)', 'Le margherite scure hanno albedo 0,25.'),
        ('0.25*s+0.75*c+0.5', 'Il suolo nudo occupa soltanto la parte libera.'),
    ],
)

m(
    'pb25-beta',
    'la curva di crescita delle margherite',
    [k('Daisyworld')],
    'base',
    80,
    [v('T', 6.0, 39.0, 0.5)],
    ['max(0,abs(T-22.5)-3)'],
    '1-0.003265*pow(22.5-T,2)',
    'risposta-1+0.003265*pow(22.5-T,2)',
    'Il tasso di crescita delle margherite vale \\(\\beta=1-0{,}003265\\,(22{,}5-T)^2\\), con \\(T\\) in gradi Celsius. Quanto vale a \\({{T|1}}\\ ^\\circ\\mathrm C\\)?',
    'Si ha \\(\\beta=1-0{,}003265\\cdot{{22.5-T|1}}^2\\simeq{{risposta|3}}\\). La crescita è massima a 22,5 °C e si annulla a circa 5 e 40 °C.',
    format='\\({{valore|3}}\\)',
    distractors=[
        ('1-0.003265*abs(22.5-T)', 'La distanza dall’ottimo va elevata al quadrato.'),
        ('0.003265*pow(22.5-T,2)', 'Quella è la riduzione rispetto al massimo.'),
        ('1-0.003265*pow(22.5+T,2)', 'Conta la distanza dall’ottimo, \\(22{,}5-T\\).'),
        ('1-0.03265*pow(22.5-T,2)', 'Il coefficiente è 0,003265.'),
    ],
)

m(
    'pb25-portante',
    'quanto spazio occupano le margherite',
    [k('capacità portante'), k('punto di equilibrio')],
    'media',
    90,
    [v('g', 0.10, 0.50, 0.02), v('b', 0.50, 0.90, 0.02)],
    ['max(0,b-g-0.05)', 'max(0,abs(1-2*g/b)-0.04)', 'max(0,abs(g-1+g/b)-0.04)'],
    '1-g/b',
    'risposta-1+g/b',
    'Su un pianeta con una sola specie di margherite il tasso di crescita vale \\(\\beta={{b|2}}\\) e quello di morte \\(\\gamma={{g|2}}\\). Con \\(\\mathrm da/\\mathrm dt=a(x\\beta-\\gamma)\\), quale frazione copre la specie all’equilibrio?',
    'All’equilibrio \\(x\\beta=\\gamma\\): la superficie libera è \\(x=\\gamma/\\beta\\simeq{{g/b|3}}\\), e la copertura \\(1-\\gamma/\\beta\\simeq{{risposta|3}}\\). È la capacità portante del modello, come nella crescita logistica.',
    format='\\({{valore|3}}\\)',
    distractors=[
        ('g/b', 'Quella è la superficie lasciata libera.'),
        ('1-g*b', 'All’equilibrio \\(x=\\gamma/\\beta\\).'),
        ('g', 'La copertura segue dalla superficie libera, \\(x=\\gamma/\\beta\\).'),
        ('1-g', 'Conta anche il tasso di crescita.'),
    ],
)

m(
    'pb25-somma',
    'temperature simmetriche',
    [k('punto di equilibrio'), k('Daisyworld')],
    'media',
    80,
    [v('Ts', 23.5, 35.0, 0.1)],
    ['abs(Ts)'],
    '45-Ts',
    'risposta-45+Ts',
    'All’equilibrio di Daisyworld, con entrambe le specie presenti, le margherite scure sono a \\({{Ts|1}}\\ ^\\circ\\mathrm C\\). A quale temperatura sono le chiare?',
    'All’equilibrio \\(x\\beta_s=x\\beta_c=\\gamma\\), quindi \\(\\beta_s=\\beta_c\\): le due temperature sono simmetriche rispetto all’ottimo di 22,5 °C, e sommano a 45 °C. Le chiare sono a \\({{risposta|1}}\\ ^\\circ\\mathrm C\\).',
    format='\\({{valore|1}}\\ ^\\circ\\mathrm C\\)',
    distractors=[
        ('Ts-22.5', 'Le due temperature sommano a 45 °C.'),
        ('22.5', 'Con albedo diverse le due specie hanno temperature diverse.'),
        ('Ts', 'Le chiare riflettono più luce e sono più fresche.'),
        ('22.5-(Ts-22.5)/2', 'La simmetria rispetto all’ottimo è completa.'),
    ],
)

m(
    'pb25-albedo-necessaria',
    'quale albedo serve',
    [k('Daisyworld'), k('parametro di controllo')],
    'media',
    100,
    [v('L', 0.75, 1.50, 0.01), v('Tc', 15.0, 30.0, 0.5)],
    ['max(0,abs(L-1)-0.1)', 'max(0,abs(0.5-5.67e-8*pow(Tc+273.15,4)/(917*L))-0.02)'],
    '1-5.67e-8*pow(Tc+273.15,4)/(917*L)',
    'risposta-1+5.67e-8*pow(Tc+273.15,4)/(917*L)',
    'Quale albedo deve avere Daisyworld, con \\(S=917\\ \\mathrm{W/m^2}\\) e luminosità \\(L={{L|2}}\\), perché la temperatura media sia \\({{Tc|1}}\\ ^\\circ\\mathrm C\\)?',
    'Da \\(1-A=\\sigma T^4/(SL)\\) con \\(T={{Tc+273.15|2}}\\ \\mathrm K\\) si ottiene \\(A\\simeq{{risposta|3}}\\). Quando la stella, il parametro di controllo, diventa più luminosa, l’albedo necessaria cresce: servono più margherite chiare.',
    format='\\({{valore|3}}\\)',
    distractors=[
        ('5.67e-8*pow(Tc+273.15,4)/(917*L)', 'Quella è la frazione assorbita, \\(1-A\\).'),
        ('1-5.67e-8*pow(Tc,4)/(917*L)', 'La temperatura va in kelvin.'),
        ('1-5.67e-8*pow(Tc+273.15,4)*L/917', 'La luminosità sta al denominatore.'),
        ('1-5.67e-8*pow(Tc+273.15,4)/(917*L*4)', 'Il flusso medio è già diviso per quattro.'),
    ],
)

m(
    'pb25-locali',
    'le temperature locali',
    [k('Daisyworld')],
    'alta',
    110,
    [v('T', 285, 305), v('A', 0.40, 0.65, 0.01), vs('Ai', [0.25, 0.75])],
    ['abs(T)'],
    'pow(pow(T,4)+2e9*(A-Ai),0.25)-273.15',
    'risposta-pow(pow(T,4)+2e9*(A-Ai),0.25)+273.15',
    'Daisyworld ha temperatura media \\({{T}}\\ \\mathrm K\\) e albedo \\({{A|2}}\\). Con \\(T_i^4=T^4+q(A-A_i)\\) e \\(q=2\\cdot10^9\\ \\mathrm K^4\\), quale temperatura, in gradi Celsius, ha una margherita di albedo \\({{Ai}}\\)?',
    'Si ha \\(T_i^4\\simeq{{pow(T,4)/1e9|3}}\\cdot10^9+2\\cdot10^9\\cdot({{A-Ai|2}})\\), e \\(T_i\\simeq{{risposta+273.15|1}}\\ \\mathrm K\\), cioè \\({{risposta|1}}\\ ^\\circ\\mathrm C\\). Le margherite scure sono più calde della media, le chiare più fresche.',
    format='\\({{valore|1}}\\ ^\\circ\\mathrm C\\)',
    distractors=[
        ('pow(pow(T,4)-2e9*(A-Ai),0.25)-273.15', 'Una margherita più scura della media è più calda.'),
        ('T-273.15', 'Quella è la temperatura media del pianeta.'),
        ('pow(pow(T,4)+2e9*(A-Ai),0.25)', 'Quel valore è in kelvin.'),
        ('pow(pow(T,4)+2e9*A,0.25)-273.15', 'Nella formula compare la differenza \\(A-A_i\\).'),
    ],
)

m(
    'pb25-neve',
    'neve e foresta',
    [k('copertura vegetale'), k('albedo')],
    'base',
    80,
    [v('F', 50, 300, 10), v('A1', 0.60, 0.90, 0.05), v('A2', 0.05, 0.20, 0.01)],
    ['abs(F)'],
    'F*(A1-A2)',
    'risposta-F*(A1-A2)',
    'Una superficie riceve in media \\({{F}}\\ \\mathrm{W/m^2}\\). Coperta di neve ha albedo \\({{A1|2}}\\), coperta da una foresta di conifere \\({{A2|2}}\\). Quanta potenza in più assorbe con la foresta?',
    'La neve assorbe \\({{F}}\\cdot{{1-A1|2}}\\simeq{{F*(1-A1)|1}}\\), la foresta \\({{F}}\\cdot{{1-A2|2}}\\simeq{{F*(1-A2)|1}}\\ \\mathrm{W/m^2}\\): la differenza è \\({{risposta|1}}\\ \\mathrm{W/m^2}\\). Per questo le foreste boreali tendono a riscaldare il clima regionale d’inverno.',
    format='\\({{valore|1}}\\ \\mathrm{W/m^2}\\)',
    distractors=[
        ('F*(1-A2)', 'Quella è la potenza assorbita dalla foresta: va sottratta quella della neve.'),
        ('F*(1-A1)', 'Quella è la potenza assorbita dalla neve.'),
        ('F*(1-A2)/(1-A1)', 'Va calcolata la differenza fra le potenze assorbite.'),
        ('F*A1-A2', 'Anche l’albedo della foresta va moltiplicata per il flusso.'),
    ],
)

m(
    'pb25-sensibilita',
    'un punto di albedo',
    [k('ghiaccio e albedo'), k('albedo')],
    'media',
    100,
    [v('T', 240, 270), v('A', 0.20, 0.40, 0.02), vs('dA', [0.01, 0.02, 0.05])],
    ['abs(T)'],
    'T*pow((1-A-dA)/(1-A),0.25)-T',
    'risposta-T*pow((1-A-dA)/(1-A),0.25)+T',
    'Un pianeta ha temperatura di equilibrio \\({{T}}\\ \\mathrm K\\) con albedo \\({{A|2}}\\). Di quanti kelvin cambia se l’albedo aumenta di \\({{dA}}\\), per esempio per l’estensione dei ghiacci?',
    'La temperatura è proporzionale a \\((1-A)^{1/4}\\): diventa \\({{T}}\\cdot({{(1-A-dA)/(1-A)|4}})^{1/4}\\), con una variazione di \\({{risposta|2}}\\ \\mathrm K\\). Il raffreddamento estende i ghiacci e alza ancora l’albedo: è una retroazione positiva.',
    format='\\({{valore|2}}\\ \\mathrm K\\)',
    distractors=[
        ('T*dA/(1-A)/4', 'Un’albedo più alta raffredda il pianeta.'),
        ('-T*dA/(1-A)', 'La temperatura segue la radice quarta di \\(1-A\\).'),
        ('-T*dA', 'La variazione relativa è \\(\\frac14\\Delta A/(1-A)\\).'),
        ('-T*dA/(1-A)/2', 'Serve la radice quarta, cioè il fattore 1/4.'),
    ],
)

m(
    'pb25-metano',
    'il metano da rinnovare',
    [k('cicli biogeochimici'), k('ciclo del carbonio')],
    'media',
    100,
    [v('c', 1.0, 3.0, 0.1), v('tau', 8, 12)],
    ['abs(c)'],
    'c*1e-6*1.8e20/tau*16/1e6',
    'risposta/(c*1e-6*1.8e20/tau*16/1e6)-1',
    'L’atmosfera contiene circa \\(1{,}8\\cdot10^{20}\\) moli di gas e \\({{c|1}}\\) parti per milione di metano, distrutto in circa \\({{tau}}\\) anni. Quante tonnellate di metano, 16 g/mol, vanno prodotte ogni anno per mantenerne costante la concentrazione?',
    'Le moli di metano sono \\({{c|1}}\\cdot10^{-6}\\cdot1{,}8\\cdot10^{20}\\); ogni anno se ne distrugge \\(1/{{tau}}\\), cioè circa \\('
    + sci('risposta')
    + '\\) tonnellate. Gran parte viene dai metanogeni: il disequilibrio fra metano e ossigeno è mantenuto dalla vita.',
    format='\\(' + sci('valore') + '\\ \\mathrm t\\)',
    distractors=[
        ('c*1e-6*1.8e20*16/1e6', 'Quella è la quantità totale presente: ogni anno se ne rinnova una frazione.'),
        ('c*1e-6*1.8e20/tau*16', 'Quel valore è in grammi.'),
        ('c*1e-6*1.8e20/tau/1e6', 'Le moli vanno convertite in grammi con 16 g/mol.'),
        ('c*1e-6*1.8e20*tau*16/1e6', 'Il rinnovo annuo è la quantità divisa per il tempo di vita.'),
    ],
)

m(
    'pb25-gaia',
    'l’idea di Lovelock',
    [k('ipotesi Gaia')],
    'base',
    70,
    [v('c', 1.0, 3.0, 0.1)],
    ['abs(c)'],
    '1',
    '0',
    'Nell’atmosfera terrestre \\({{c|1}}\\) parti per milione di metano, ossidato in una decina d’anni, convivono con l’ossigeno. Che cosa ne concluse Lovelock?',
    'La convivenza di gas che reagiscono fra loro è un disequilibrio chimico mantenuto da chi li produce di continuo: un segno della vita, misurabile a distanza. Da questa idea nacque l’ipotesi Gaia; Venere e Marte, invece, hanno atmosfere vicine all’equilibrio.',
    choices=[
        ('che il disequilibrio chimico rivela una biosfera attiva', None),
        ('che il metano è un gas stabile', 'Il metano viene ossidato in pochi anni.'),
        ('che la Terra è in equilibrio chimico', 'Ossigeno e metano insieme indicano un disequilibrio.'),
        ('che il metano viene dallo spazio', 'Il metano viene soprattutto dai metanogeni.'),
        ('che l’ossigeno si forma senza vita', 'Il suo ragionamento lega il disequilibrio alla vita.'),
    ],
)

m(
    'pb25-omeostatica',
    'le versioni dell’ipotesi Gaia',
    [k('regolazione omeostatica'), k('coevoluzione')],
    'media',
    80,
    [v('n', 1983, 2013)],
    ['abs(n)'],
    '1',
    '0',
    'Un articolo del \\({{n}}\\) discute le versioni dell’ipotesi Gaia. Quale afferma che le retroazioni fra organismi e ambiente tendono a stabilizzare le condizioni a favore della vita?',
    'È la versione omeostatica, contestata ma verificabile. La versione coevolutiva, debole, dice soltanto che vita e ambiente si modificano a vicenda ed è accettata; la versione teleologica, con uno scopo, resta fuori dalla ricerca.',
    choices=[
        ('la versione omeostatica', None),
        ('la versione coevolutiva', 'Quella afferma soltanto che vita e ambiente si influenzano.'),
        ('la versione teleologica', 'Quella attribuisce uno scopo alla biosfera.'),
        ('l’ipotesi Medea', 'L’ipotesi Medea sostiene che la vita compromette la propria abitabilità.'),
        ('la selezione di gruppo', 'Il termine riguarda un livello di selezione, e Gaia una regolazione.'),
    ],
)

m(
    'pb25-teleologico',
    'l’argomento teleologico',
    [k('teleologico')],
    'media',
    80,
    [v('n', 1974, 1995)],
    ['abs(n)'],
    '1',
    '0',
    'Nel \\({{n}}\\) un critico afferma che la biosfera regola il clima «allo scopo» di mantenersi. Perché questa versione resta fuori dalla ricerca scientifica?',
    'Nessuna osservazione potrebbe smentire un’affermazione che attribuisce uno scopo alla biosfera: è un argomento teleologico, privo di verificabilità. Daisyworld mostra che una regolazione può emergere senza alcuno scopo.',
    choices=[
        ('nessuna osservazione potrebbe smentirla', None),
        (
            'è stata confutata da Daisyworld',
            'Daisyworld mostra una regolazione senza scopo, e lascia la versione teleologica semplicemente inverificabile.',
        ),
        ('contraddice la legge di Stefan e Boltzmann', 'Il problema è logico.'),
        ('richiede organismi estinti', 'Il problema riguarda la verificabilità.'),
        ('è troppo matematica', 'Il problema è l’attribuzione di uno scopo.'),
    ],
)

m(
    'pb25-unita',
    'chi viene selezionato',
    [k('unità di selezione'), k('selezione naturale')],
    'media',
    80,
    [v('n', 1981, 2000)],
    ['abs(n)'],
    '1',
    '0',
    'Nel \\({{n}}\\) un biologo evolutivo obietta che la selezione naturale difficilmente produrrebbe una regolazione planetaria.'
    + ' Su che cosa si basa l’obiezione?',
    'La selezione agisce su entità che si riproducono e competono, gli individui; la biosfera intera manca sia di riproduzione sia di concorrenti, quindi resta esclusa come unità di selezione. Daisyworld risponde con una regolazione che emerge da regole locali.',
    choices=[
        ('la biosfera non si riproduce e non ha concorrenti', None),
        (
            'le piante non sono soggette a selezione',
            'Tutti gli organismi che si riproducono sono soggetti a selezione.',
        ),
        ('il clima non influenza gli organismi', 'Il clima influenza fortemente gli organismi.'),
        ('l’albedo non dipende dalla vita', 'Gli organismi cambiano l’albedo.'),
        ('la selezione agisce soltanto sugli animali', 'Agisce su ogni organismo che si riproduce.'),
    ],
)

m(
    'pb25-margherita',
    'nessuna margherita ha uno scopo',
    [k('selezione naturale'), k('Daisyworld')],
    'base',
    70,
    [v('T', 25.0, 38.0, 0.5)],
    ['abs(T)'],
    '1',
    '0',
    'Su Daisyworld la temperatura media sale a \\({{T|1}}\\ ^\\circ\\mathrm C\\) e le margherite chiare si diffondono a spese delle scure. Perché?',
    'Le chiare, riflettendo più luce, sono più fresche della media e crescono meglio quando il pianeta si scalda; le scure si surriscaldano. Ciascuna cresce dove la temperatura locale le è favorevole, e la regolazione è un effetto collettivo, senza scopo.',
    choices=[
        ('le chiare sono più fresche e crescono meglio quando fa caldo', None),
        ('le chiare vogliono raffreddare il pianeta', 'Nessuna margherita agisce per il bene del pianeta.'),
        ('le scure producono un veleno per le chiare', 'Il modello contiene soltanto crescita e morte.'),
        ('le chiare hanno un tasso di morte più basso', 'Il tasso di morte è uguale per le due specie.'),
        ('le scure muoiono di vecchiaia', 'Le scure si surriscaldano.'),
    ],
)

m(
    'pb25-negativa',
    'una retroazione stabilizzante',
    [k('retroazione negativa'), k('stabilità')],
    'media',
    80,
    [v('dL', 0.02, 0.25, 0.01)],
    ['abs(dL)'],
    '1',
    '0',
    'La stella di Daisyworld diventa più luminosa del \\({{100*dL|0}}\\%\\). Il pianeta si scalda, le margherite chiare si diffondono, l’albedo cresce e la temperatura cala. Come si classifica il ciclo?',
    'Il ciclo si oppone al cambiamento che l’ha innescato: è una retroazione negativa, che rende stabile il punto di equilibrio. Una piccola perturbazione viene riassorbita.',
    choices=[
        ('retroazione negativa, stabilizzante', None),
        ('retroazione positiva, amplificante', 'Il ciclo riduce il riscaldamento iniziale.'),
        ('equilibrio instabile', 'La perturbazione viene riassorbita.'),
        ('isteresi', 'L’isteresi riguarda la dipendenza dalla storia.'),
        ('effetto serra', 'Daisyworld ha un’atmosfera priva di effetto serra.'),
    ],
)

m(
    'pb25-positiva',
    'una retroazione che amplifica',
    [k('retroazione positiva'), k('ghiaccio e albedo')],
    'media',
    80,
    [v('lat', 30, 65)],
    ['abs(lat)'],
    '1',
    '0',
    'Un pianeta si raffredda e i ghiacci avanzano fino a \\({{lat}}^\\circ\\) di latitudine; l’albedo cresce e il pianeta si raffredda ancora. Come si classifica il ciclo?',
    'Il ciclo amplifica il cambiamento iniziale: è una retroazione positiva, la retroazione fra ghiaccio e albedo. Se il ghiaccio arriva alle basse latitudini può portare il pianeta a gelare completamente.',
    choices=[
        ('retroazione positiva, amplificante', None),
        ('retroazione negativa, stabilizzante', 'Il ciclo rafforza il raffreddamento.'),
        ('regolazione omeostatica', 'Il ciclo allontana il clima dallo stato iniziale.'),
        ('equilibrio stabile', 'Il raffreddamento si autoalimenta.'),
        ('effetto serra', 'Il meccanismo riguarda la luce riflessa.'),
    ],
)

m(
    'pb25-isteresi',
    'dipendere dalla storia',
    [k('traiettoria del sistema'), k('parametro di controllo')],
    'media',
    90,
    [v('L', 1.25, 1.50, 0.01)],
    ['abs(L)'],
    '1',
    '0',
    'Con \\(L={{L|2}}\\) una simulazione di Daisyworld partita da pochi semi resta nuda e caldissima; un’altra, con la luminosità cresciuta lentamente, resta temperata e coperta di margherite chiare. Come si spiega?',
    'Lo stato raggiunto dipende dalla traiettoria del sistema: sul suolo nudo e caldo i semi non germogliano, mentre una copertura già estesa mantiene alta l’albedo e il pianeta fresco. Per lo stesso parametro di controllo esistono due equilibri: è l’isteresi.',
    choices=[
        ('lo stato dipende dalla storia: è isteresi', None),
        ('una delle due simulazioni è sbagliata', 'Entrambi gli stati sono soluzioni del modello.'),
        ('le margherite chiare cambiano la luminosità della stella', 'La luminosità è un parametro esterno.'),
        ('il pianeta nudo ha albedo più alta', 'Il suolo nudo ha albedo 0,5, minore di una copertura chiara.'),
        ('i semi germogliano meglio al caldo', 'Oltre 40 °C la crescita si annulla.'),
    ],
)

m(
    'pb25-parametro',
    'il parametro di controllo',
    [k('parametro di controllo')],
    'base',
    70,
    [v('n', 20, 200, 8)],
    ['abs(n)'],
    '1',
    '0',
    'Uno studente ripete la simulazione di Daisyworld per \\({{n}}\\) valori diversi della luminosità della stella. Che ruolo ha la luminosità nel modello?',
    'È il parametro di controllo: una grandezza esterna fatta variare, a cui il sistema risponde con le coperture di margherite e la temperatura. Le margherite la subiscono senza poterla cambiare.',
    choices=[
        ('è il parametro di controllo, imposto dall’esterno', None),
        (
            'è una variabile che le margherite regolano',
            'Le margherite cambiano l’albedo, e la luminosità della stella resta imposta.',
        ),
        ('è il tasso di morte', 'Il tasso di morte è \\(\\gamma\\).'),
        ('è l’albedo del suolo nudo', 'L’albedo del suolo è 0,5.'),
        ('è la temperatura ottimale', 'La temperatura ottimale è 22,5 °C.'),
    ],
)

m(
    'pb25-grigie',
    'margherite grigie',
    [k('Daisyworld'), k('regolazione omeostatica')],
    'media',
    80,
    [v('p', 10, 90, 4)],
    ['abs(p)'],
    '1',
    '0',
    'Una specie di margherite ha albedo 0,5, uguale al suolo nudo, e copre il \\({{p}}\\%\\) del pianeta. Che effetto ha sulla temperatura media?',
    'Nessuno: l’albedo del pianeta resta 0,5, e la temperatura segue quella del pianeta nudo. La regolazione richiede che gli organismi modifichino una grandezza che controlla il clima, e che crescano in modo diverso a seconda dell’effetto prodotto.',
    choices=[
        ('nessuno, perché l’albedo del pianeta resta la stessa', None),
        ('lo raffredda, perché le piante assorbono calore', 'L’effetto passa per l’albedo, che resta 0,5.'),
        ('lo riscalda, perché le piante emettono calore', 'Il modello considera soltanto l’albedo.'),
        ('lo mantiene a 22,5 °C', 'Senza differenze di albedo manca la regolazione.'),
        ('lo porta a gelare', 'L’albedo resta quella del suolo nudo.'),
    ],
)

m(
    'pb25-serra',
    'un pianeta senza serra',
    [k('effetto serra')],
    'media',
    80,
    [v('S', 330, 350)],
    ['abs(S)'],
    '1',
    '0',
    'La Terra riceve in media circa \\({{S}}\\ \\mathrm{W/m^2}\\), Daisyworld 917. Perché Watson e Lovelock scelsero un flusso così alto?',
    'Daisyworld è privo di effetto serra, e con il flusso terrestre sarebbe gelato. Un flusso più alto dà temperature adatte alle margherite senza introdurre un’atmosfera, e lascia all’albedo il ruolo di unica manopola del clima.',
    choices=[
        ('per avere temperature adatte senza effetto serra', None),
        ('perché la stella di Daisyworld è una gigante rossa', 'La stella è simile al Sole.'),
        ('per far morire le margherite scure', 'Il flusso serve a ottenere temperature adatte alla crescita.'),
        ('perché le margherite assorbono soltanto l’infrarosso', 'Il modello usa l’albedo nel visibile.'),
        ('per errore di calcolo', 'La scelta è dichiarata nell’articolo.'),
    ],
)

m(
    'pb25-silicati',
    'piante e rocce',
    [k('alterazione delle rocce'), k('termostato geologico')],
    'media',
    80,
    [v('Ma', 360, 420, 3)],
    ['abs(Ma)'],
    '1',
    '0',
    'Circa \\({{Ma}}\\) milioni di anni fa le piante terrestri si diffusero sui continenti, e l’anidride carbonica atmosferica diminuì molto. Quale processo collega i due fatti?',
    'Radici e funghi del suolo accelerano l’alterazione delle rocce silicatiche, che sottrae anidride carbonica all’aria e la porta, come carbonati, nei sedimenti. La vita interviene così nel termostato geologico.',
    choices=[
        ('le radici accelerano l’alterazione delle rocce silicatiche', None),
        (
            'le piante emettono anidride carbonica con la respirazione',
            'La respirazione restituisce il carbonio fissato, e il bilancio dipende dall’alterazione.',
        ),
        ('le piante raffreddano il clima con la loro ombra', 'Il processo riguarda il carbonio.'),
        ('i vulcani si spensero', 'I vulcani continuarono a emettere gas.'),
        ('gli oceani gelarono', 'Il meccanismo riguarda le rocce dei continenti.'),
    ],
)

m(
    'pb25-carbonio',
    'il ciclo del carbonio e la vita',
    [k('ciclo del carbonio'), k('coevoluzione')],
    'base',
    70,
    [v('x', 10, 60)],
    ['abs(x)'],
    '1',
    '0',
    'Il plancton calcareo di un mare forma gusci di carbonato e materia organica che affondano, sottraendo ogni anno circa \\({{x}}\\) milioni di tonnellate di carbonio alle acque superficiali. Che cosa illustra l’esempio?',
    'Gli organismi spostano il carbonio dall’aria e dalle acque alle rocce: vita e ambiente si modificano a vicenda nel ciclo del carbonio. È la forma debole dell’ipotesi Gaia, oggi parte della scienza del sistema Terra.',
    choices=[
        ('che la vita partecipa al ciclo del carbonio e modifica l’ambiente', None),
        (
            'che il plancton produce anidride carbonica dal nulla',
            'Il plancton sposta carbonio, e la massa si conserva.',
        ),
        ('che il carbonio resta sempre nell’atmosfera', 'Il carbonio passa fra aria, acqua, organismi e rocce.'),
        ('che la vita è indifferente al clima', 'L’esempio mostra un’influenza della vita.'),
        ('che i gusci si sciolgono subito', 'Molti gusci finiscono nei sedimenti.'),
    ],
)

m(
    'pb25-produttivita',
    'la produttività primaria',
    [k('produttività primaria')],
    'base',
    70,
    [v('g', 50, 500, 20)],
    ['abs(g)'],
    '1',
    '0',
    'Una prateria fissa ogni anno circa \\({{g}}\\) grammi di carbonio per metro quadrato con la fotosintesi. Come si chiama questa grandezza?',
    'È la produttività primaria: la velocità con cui i produttori, piante, alghe e cianobatteri, trasformano l’anidride carbonica in materia organica. Da essa dipendono tutte le catene alimentari e una parte del ciclo del carbonio.',
    choices=[
        ('produttività primaria', None),
        ('capacità portante', 'La capacità portante è la popolazione massima sostenibile.'),
        ('albedo', 'L’albedo è la frazione di luce riflessa.'),
        ('tasso di morte', 'Il tasso di morte riguarda la scomparsa degli individui.'),
        ('respirazione', 'La respirazione restituisce anidride carbonica.'),
    ],
)

m(
    'pb25-medea',
    'Gaia e Medea',
    [k('cicli biogeochimici'), k('stabilità')],
    'media',
    80,
    [v('My', 2300, 2500, 10)],
    ['abs(My)'],
    '1',
    '0',
    'Circa \\({{My}}\\) milioni di anni fa l’ossigeno dei cianobatteri ossidò il metano dell’atmosfera, e seguirono glaciazioni estese. Che cosa mostra l’episodio?',
    'Le retroazioni fra vita e ambiente possono anche destabilizzare il clima. L’ipotesi Medea sostiene che la vita tenda a compromettere la propria abitabilità; il quadro attuale è intermedio, con retroazioni stabilizzanti e destabilizzanti.',
    choices=[
        ('che la vita può anche destabilizzare il clima', None),
        ('che la vita stabilizza sempre il clima', 'L’episodio mostra un effetto destabilizzante.'),
        ('che il metano raffredda il clima', 'Il metano è un gas serra, e la sua perdita raffreddò il clima.'),
        ('che l’ossigeno è un gas serra potente', 'L’effetto venne dalla perdita del metano.'),
        ('che i cianobatteri vivevano nei ghiacci', 'Il punto riguarda l’effetto dell’ossigeno sul metano.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('biology-25')
