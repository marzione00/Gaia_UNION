# Banca di biology-22 «La zona abitabile» (2.6.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('biology-22')
k = lambda *p: cerca(C, *p)
B = Banca('biology-22', 96, 'Biologia', 'base', 'La zona abitabile · modelli parametrici')
m = B.modello


def sci(x, d=2):
    return '{{' + f'{x}/pow(10,floor(log10({x})))|{d}' + '}}\\cdot10^{' + '{{' + f'floor(log10({x}))' + '}}' + '}'


TEQ = 'pow((1-A)*S/(4*5.67e-8),0.25)'

m(
    'pb22-flusso',
    'il flusso in unità terrestri',
    [k('flusso stellare'), k('inverso del quadrato')],
    'base',
    80,
    [v('L', 0.1, 5.0, 0.1), v('d', 0.30, 3.00, 0.05)],
    ['max(0,abs(d-1)-0.04)'],
    'L/(d*d)',
    'risposta-L/(d*d)',
    'Un pianeta orbita a \\({{d|2}}\\ \\mathrm{UA}\\) da una stella di \\({{L|1}}\\) luminosità solari. Quanto flusso riceve, in unità del flusso terrestre?',
    'In unità terrestri \\(S/S_\\oplus=L/d^2={{L|1}}/{{d|2}}^2\\simeq{{risposta|3}}\\). Raddoppiando la distanza il flusso si riduce a un quarto.',
    format='\\({{valore|3}}\\)',
    distractors=[
        ('L/d', 'Il flusso decresce con il quadrato della distanza.'),
        ('L*d*d', 'Il flusso diminuisce allontanandosi dalla stella.'),
        ('d*d/L', 'Il flusso è proporzionale alla luminosità.'),
        ('sqrt(L)/d', 'Quella relazione lega la distanza alla luminosità, con il flusso fissato.'),
    ],
)

m(
    'pb22-watt',
    'luminosità e flusso',
    [k('luminosità'), k('inverso del quadrato')],
    'media',
    100,
    [v('L', 0.5, 9.5, 0.5), v('d', 0.5, 3.0, 0.1)],
    ['abs(L)'],
    'L/(4*pi*d*d)*1e4',
    'risposta-L/(4*pi*d*d)*1e4',
    'Una stella ha luminosità \\({{L|1}}\\cdot10^{26}\\ \\mathrm W\\). Quale flusso, in watt per metro quadrato, arriva a \\({{d|1}}\\cdot10^{11}\\ \\mathrm m\\)?',
    'La potenza attraversa una sfera di area \\(4\\pi d^2\\): \\(S=L/(4\\pi d^2)\\simeq{{risposta|0}}\\ \\mathrm{W/m^2}\\). Il Sole, con \\(3{,}83\\cdot10^{26}\\ \\mathrm W\\), dà circa 1361 W/m² alla distanza della Terra.',
    format='\\({{valore|0}}\\ \\mathrm{W/m^2}\\)',
    distractors=[
        ('L/(pi*d*d)*1e4', 'La potenza si distribuisce su tutta la sfera, di area \\(4\\pi d^2\\).'),
        ('L/(4*pi*d*d)*1e5', 'Gli esponenti danno \\(10^{26}/10^{22}=10^4\\).'),
        ('L/(4*pi*d)*1e4', 'Il flusso decresce con il quadrato della distanza.'),
        ('L/(2*pi*d*d)*1e4', 'L’area della sfera è \\(4\\pi d^2\\).'),
    ],
)

m(
    'pb22-distanza',
    'dove cade un bordo',
    [k('flusso efficace'), k('zona abitabile')],
    'media',
    90,
    [v('L', 0.001, 0.050, 0.001), vs('Se', [1.78, 1.1, 0.36, 0.34, 0.32])],
    ['abs(L)'],
    'sqrt(L/Se)',
    'risposta-sqrt(L/Se)',
    'Una nana rossa ha \\({{L|3}}\\) luminosità solari. A quale distanza, in unità astronomiche, il flusso efficace vale \\({{Se}}\\) volte quello terrestre?',
    'Da \\(S/S_\\oplus=L/d^2\\) si ricava \\(d=\\sqrt{L/S_\\mathrm{eff}}=\\sqrt{ {{L|3}}/{{Se}} }\\simeq{{risposta|3}}\\ \\mathrm{UA}\\): molto più vicino della distanza di Mercurio dal Sole.',
    format='\\({{valore|3}}\\ \\mathrm{UA}\\)',
    distractors=[
        ('L/Se', 'La distanza cresce con la radice quadrata della luminosità.'),
        ('sqrt(Se/L)', 'Una stella più luminosa sposta la zona più lontano.'),
        ('sqrt(L)/Se', 'Anche il flusso efficace va sotto radice.'),
        ('sqrt(L*Se)', 'Un flusso efficace minore corrisponde a una distanza maggiore.'),
    ],
)

m(
    'pb22-larghezza',
    'la larghezza della zona',
    [k('limite interno'), k('limite esterno')],
    'media',
    100,
    [v('L', 0.2, 10.0, 0.2)],
    ['abs(L)'],
    'sqrt(L/0.34)-sqrt(L/1.01)',
    'risposta-sqrt(L/0.34)+sqrt(L/1.01)',
    'Con i flussi efficaci conservativi 1,01 per il bordo interno e 0,34 per quello esterno, quanto è larga, in unità astronomiche, la zona abitabile di una stella di \\({{L|1}}\\) luminosità solari?',
    'I bordi sono a \\(\\sqrt{ {{L|1}}/1{,}01}\\simeq{{sqrt(L/1.01)|2}}\\) e \\(\\sqrt{ {{L|1}}/0{,}34}\\simeq{{sqrt(L/0.34)|2}}\\ \\mathrm{UA}\\): la zona è larga \\({{risposta|2}}\\ \\mathrm{UA}\\). La larghezza cresce con la radice quadrata della luminosità.',
    format='\\({{valore|2}}\\ \\mathrm{UA}\\)',
    distractors=[
        ('L*(1/0.34-1/1.01)', 'Le distanze dei bordi seguono la radice quadrata.'),
        ('sqrt(L/0.34-L/1.01)', 'Va fatta la differenza fra le due distanze.'),
        ('sqrt(L/0.34)+sqrt(L/1.01)', 'La larghezza è la differenza fra i bordi.'),
        ('sqrt(L)*(1.01-0.34)', 'I flussi efficaci vanno sotto radice, al denominatore.'),
    ],
)

m(
    'pb22-teq',
    'la temperatura di equilibrio',
    [k('temperatura di equilibrio'), k('albedo')],
    'media',
    100,
    [v('A', 0.05, 0.80, 0.05), v('S', 200, 3000, 50)],
    ['max(0,abs(A-0.5)-0.01)'],
    TEQ,
    'risposta-' + TEQ,
    'Un pianeta con albedo di Bond \\({{A|2}}\\) riceve \\({{S}}\\ \\mathrm{W/m^2}\\). Quale temperatura di equilibrio ha, in kelvin, con \\(\\sigma=5{,}67\\cdot10^{-8}\\ \\mathrm{W\\,m^{-2}\\,K^{-4}}\\)?',
    'Si ha \\(T_\\mathrm{eq}=[(1-A)S/(4\\sigma)]^{1/4}\\simeq{{risposta|0}}\\ \\mathrm K\\). Il fattore 4 è il rapporto fra la superficie che irraggia, \\(4\\pi R^2\\), e il disco che intercetta la luce, \\(\\pi R^2\\).',
    format='\\({{valore|0}}\\ \\mathrm K\\)',
    distractors=[
        ('pow((1-A)*S/5.67e-8,0.25)', 'Il pianeta irraggia da una superficie quattro volte il disco illuminato.'),
        ('pow(A*S/(4*5.67e-8),0.25)', 'Il pianeta assorbe la frazione \\(1-A\\).'),
        (TEQ + '-273.15', 'La risposta è richiesta in kelvin.'),
        ('pow((1-A)*S/(4*5.67e-8),0.5)', 'La potenza emessa cresce con la quarta potenza della temperatura.'),
    ],
)

m(
    'pb22-stefan',
    'la legge di Stefan e Boltzmann',
    [k('Stefan')],
    'base',
    80,
    [v('T', 330, 900, 10)],
    ['abs(T)'],
    '5.67e-8*pow(T,4)',
    'risposta-5.67e-8*pow(T,4)',
    'Quanti watt per metro quadrato irraggia un corpo nero a \\({{T}}\\ \\mathrm K\\), con \\(\\sigma=5{,}67\\cdot10^{-8}\\ \\mathrm{W\\,m^{-2}\\,K^{-4}}\\)?',
    'Con la legge di Stefan e Boltzmann \\(\\sigma T^4=5{,}67\\cdot10^{-8}\\cdot{{T}}^4\\simeq{{risposta|0}}\\ \\mathrm{W/m^2}\\). Raddoppiando la temperatura la potenza emessa cresce di sedici volte.',
    format='\\({{valore|0}}\\ \\mathrm{W/m^2}\\)',
    distractors=[
        ('5.67e-8*pow(T,3)*10', 'La potenza cresce con la quarta potenza della temperatura.'),
        (
            '4*5.67e-8*pow(T,4)',
            'Il fattore 4 riguarda il bilancio di un pianeta, e qui si chiede la potenza per metro quadrato.',
        ),
        ('5.67e-8*pow(T-273.15,4)', 'La temperatura va in kelvin.'),
        ('5.67e-8*pow(T,4)/2', 'Il corpo nero irraggia \\(\\sigma T^4\\) per metro quadrato.'),
    ],
)

m(
    'pb22-strato',
    'il modello a uno strato',
    [k('modello a uno strato'), k('effetto serra')],
    'media',
    100,
    [v('Te', 180, 300, 5), v('e', 0.20, 0.85, 0.05)],
    ['abs(e)'],
    'Te*pow(2/(2-e),0.25)',
    'risposta-Te*pow(2/(2-e),0.25)',
    'Un pianeta ha temperatura di equilibrio \\({{Te}}\\ \\mathrm K\\) e un’atmosfera che assorbe la frazione \\(\\varepsilon={{e|2}}\\) dell’infrarosso della superficie. Quale temperatura ha la superficie nel modello a uno strato?',
    'Si ha \\(T_s=T_\\mathrm{eq}(2/(2-\\varepsilon))^{1/4}={{Te}}\\cdot({{2/(2-e)|3}})^{1/4}\\simeq{{risposta|0}}\\ \\mathrm K\\). Con \\(\\varepsilon=1\\) il riscaldamento massimo è di un fattore \\(2^{1/4}\\simeq1{,}19\\).',
    format='\\({{valore|0}}\\ \\mathrm K\\)',
    distractors=[
        ('Te*2/(2-e)', 'Il rapporto fra le temperature è la radice quarta di quello fra le potenze.'),
        ('Te*pow((2-e)/2,0.25)', 'L’atmosfera riscalda la superficie.'),
        ('Te*pow(2/(2-e),0.5)', 'Il rapporto fra le temperature è la radice quarta del rapporto fra le potenze.'),
        ('Te*(1+e)', 'Il modello dà \\(T_s=T_\\mathrm{eq}(2/(2-\\varepsilon))^{1/4}\\).'),
    ],
)

m(
    'pb22-emissivita',
    'quanto infrarosso trattiene l’atmosfera',
    [k('emissività'), k('modello a uno strato')],
    'alta',
    110,
    [v('Te', 200, 280, 5), v('dT', 5, 45)],
    ['max(0,1.18*Te-Te-dT)'],
    '2-2*pow(Te/(Te+dT),4)',
    'risposta-2+2*pow(Te/(Te+dT),4)',
    'Un pianeta ha temperatura di equilibrio \\({{Te}}\\ \\mathrm K\\) e una superficie a \\({{Te+dT}}\\ \\mathrm K\\). Quale frazione \\(\\varepsilon\\) dell’infrarosso deve assorbire l’atmosfera nel modello a uno strato?',
    'Da \\(T_s^4=T_\\mathrm{eq}^4\\cdot2/(2-\\varepsilon)\\) si ricava \\(\\varepsilon=2-2(T_\\mathrm{eq}/T_s)^4\\simeq{{risposta|3}}\\). Per la Terra, con 255 e 288 K, si ottiene circa 0,77.',
    format='\\({{valore|3}}\\)',
    distractors=[
        ('1-pow(Te/(Te+dT),4)', 'Dalla formula del modello si ricava \\(\\varepsilon=2-2(T_\\mathrm{eq}/T_s)^4\\).'),
        ('2-2*Te/(Te+dT)', 'Il rapporto fra le temperature va elevato alla quarta.'),
        ('dT/Te', 'L’assorbimento segue dal bilancio delle potenze, proporzionali a \\(T^4\\).'),
        ('2*pow(Te/(Te+dT),4)-1', 'Più grande è il riscaldamento, più grande è \\(\\varepsilon\\).'),
    ],
)

m(
    'pb22-venere',
    'albedo e bilancio radiativo',
    [k('albedo'), k('bilancio radiativo')],
    'media',
    80,
    [v('A', 0.70, 0.80, 0.005)],
    ['abs(A)'],
    '1',
    '0',
    'Venere riceve quasi il doppio del flusso terrestre, ma con albedo di Bond \\({{A|3}}\\) ha una temperatura di equilibrio di circa 227 K, inferiore ai 255 K della Terra. Come si spiega?',
    'Nel bilancio radiativo conta il flusso assorbito, \\((1-A)S\\): con un’albedo così alta Venere assorbe soltanto il \\({{100*(1-A)|1}}\\%\\) della luce, meno energia della Terra. La sua superficie, sotto un’atmosfera densissima di anidride carbonica, è invece a circa 737 K.',
    choices=[
        ('le nubi riflettono la maggior parte della luce, e assorbe meno energia', None),
        ('Venere è più lontana dal Sole', 'Venere è più vicina, a 0,723 UA.'),
        (
            'l’effetto serra abbassa la temperatura di equilibrio',
            'L’effetto serra riscalda la superficie e lascia invariata la temperatura di equilibrio.',
        ),
        ('Venere irraggia da metà della superficie', 'Il pianeta irraggia da tutta la sfera, come la Terra.'),
        ('il dato è sbagliato', 'Il valore segue dal bilancio con l’albedo misurata.'),
    ],
)

m(
    'pb22-interno',
    'il bordo interno',
    [k('limite interno'), k('serra umida')],
    'media',
    80,
    [v('f', 1.02, 1.50, 0.02)],
    ['abs(f)'],
    '1',
    '0',
    'Un pianeta simile alla Terra viene spostato dove riceve \\({{f|2}}\\) volte il flusso terrestre. Quale processo minaccia per primo i suoi oceani?',
    'È la serra umida: il vapore acqueo raggiunge l’alta atmosfera, la radiazione ultravioletta lo spezza e l’idrogeno sfugge nello spazio, svuotando gli oceani in tempi geologici. A flussi maggiori segue la serra galoppante. Insieme fissano il bordo interno.',
    choices=[
        ('la serra umida, con la fuga dell’idrogeno', None),
        ('il massimo effetto serra', 'Quel limite riguarda il bordo esterno.'),
        (
            'la condensazione dell’anidride carbonica',
            'L’anidride carbonica condensa al freddo, verso il bordo esterno.',
        ),
        ('il congelamento degli oceani', 'Il pianeta si riscalda.'),
        ('nessuno, perché il vapore acqueo raffredda', 'Il vapore acqueo è un gas serra.'),
    ],
)

m(
    'pb22-esterno',
    'il bordo esterno',
    [k('limite esterno'), k('serra massima')],
    'media',
    80,
    [v('f', 0.30, 0.60, 0.015)],
    ['abs(f)'],
    '1',
    '0',
    'Un pianeta riceve \\({{f|3}}\\) volte il flusso terrestre e il suo ciclo geologico accumula sempre più anidride carbonica. Perché oltre un certo punto altro gas lo raffredda?',
    'Un’atmosfera densissima di anidride carbonica diffonde verso lo spazio una parte crescente della luce stellare, e al freddo l’anidride carbonica condensa in nubi e ghiaccio. È il massimo effetto serra, che fissa il bordo esterno a circa 0,34 volte il flusso terrestre.',
    choices=[
        ('il gas diffonde verso lo spazio una parte crescente della luce stellare', None),
        ('l’anidride carbonica è trasparente all’infrarosso', 'L’anidride carbonica assorbe l’infrarosso.'),
        ('si innesca la serra umida', 'La serra umida riguarda il bordo interno.'),
        ('il pianeta perde l’atmosfera per le maree', 'Il limite dipende dalle proprietà ottiche del gas.'),
        ('l’albedo del ghiaccio scompare', 'Il ghiaccio, se si forma, aumenta l’albedo.'),
    ],
)

m(
    'pb22-dentro',
    'dentro o fuori',
    [k('zona abitabile'), k('flusso efficace')],
    'media',
    100,
    [v('L', 0.002, 3.000, 0.002), v('s', 0.40, 0.95, 0.01)],
    ['abs(L)'],
    '1',
    '0',
    'Un pianeta roccioso orbita a \\({{sqrt(L/s)|3}}\\ \\mathrm{UA}\\) da una stella di \\({{L|3}}\\) luminosità solari. Con i flussi efficaci conservativi, 1,01 e 0,34, dove si trova?',
    'Riceve \\(L/d^2\\simeq{{s|2}}\\) volte il flusso terrestre, fra 0,34 e 1,01: è dentro la zona abitabile conservativa. Questo rende possibile l’acqua liquida in superficie, con un’atmosfera adatta, e la verifica spetta alle osservazioni.',
    choices=[
        ('dentro la zona abitabile conservativa', None),
        ('oltre il bordo interno, troppo caldo', 'Il flusso ricevuto è inferiore a 1,01.'),
        ('oltre il bordo esterno, troppo freddo', 'Il flusso ricevuto supera 0,34.'),
        (
            'fuori, perché la stella è diversa dal Sole',
            'I bordi si calcolano per ogni stella con \\(d=\\sqrt{L/S_\\mathrm{eff}}\\).',
        ),
        ('dentro, e quindi abitato', 'La zona abitabile indica una possibilità.'),
    ],
)

m(
    'pb22-sequenza',
    'quanto vive una stella',
    [k('sequenza principale')],
    'media',
    90,
    [v('M', 0.5, 3.0, 0.1)],
    ['max(0,abs(M-1)-0.05)'],
    '10/pow(M,3)',
    'risposta-10/pow(M,3)',
    'Una stella di \\({{M|1}}\\) masse solari ha luminosità circa \\(M^4\\), cioè \\({{pow(M,4)|2}}\\) luminosità solari. Con un tempo di vita di dieci miliardi di anni per \\((M/M_\\odot)/(L/L_\\odot)\\), quanto resta nella sequenza principale?',
    'Si ha \\(10\\cdot{{M|1}}/{{pow(M,4)|2}}=10/{{M|1}}^3\\simeq{{risposta|2}}\\) miliardi di anni. Le stelle massicce bruciano in fretta, le nane rosse vivono centinaia di miliardi di anni.',
    format='\\({{valore|2}}\\) miliardi di anni',
    distractors=[
        ('10*M', 'Il consumo cresce con la luminosità, molto più rapidamente della massa.'),
        ('10/pow(M,4)', 'Il combustibile è proporzionale alla massa.'),
        ('10*pow(M,3)', 'Una stella più massiccia vive meno.'),
        ('10/M', 'La luminosità cresce con la quarta potenza della massa.'),
    ],
)

m(
    'pb22-tipo',
    'il tipo spettrale',
    [k('tipo spettrale')],
    'media',
    80,
    [v('T', 2600, 3800, 50)],
    ['abs(T)'],
    '1',
    '0',
    'Per una nana rossa di tipo spettrale M, con \\({{T}}\\ \\mathrm K\\) in superficie, i flussi efficaci dei bordi della zona abitabile sono più bassi di quelli del Sole. Perché?',
    'La sua luce, più rossa, viene assorbita meglio dal vapore acqueo e diffusa meno dall’atmosfera: a parità di flusso il pianeta si scalda di più, e i bordi corrispondono a flussi minori.',
    choices=[
        ('la luce più rossa è assorbita meglio dal vapore e diffusa meno', None),
        ('la stella è più calda del Sole', 'Le nane rosse sono più fredde del Sole.'),
        ('le nane rosse emettono soprattutto ultravioletto', 'Emettono soprattutto rosso e infrarosso.'),
        (
            'i pianeti delle nane rosse non hanno atmosfera',
            'Il calcolo suppone un’atmosfera di anidride carbonica, acqua e azoto.',
        ),
        ('la luminosità di una nana rossa cresce con la distanza', 'La luminosità è una proprietà della stella.'),
    ],
)

m(
    'pb22-gough',
    'il Sole si accende lentamente',
    [k('luminosità')],
    'media',
    100,
    [v('t', 0.5, 3.9, 0.1)],
    ['max(0,abs(100/(2-t/4.57)-71.4)-2)', 'max(0,abs(100*t/4.57-71.4)-2)'],
    '100/(1+0.4*(1-t/4.57))',
    'risposta-100/(1+0.4*(1-t/4.57))',
    'Secondo la formula di Gough \\(L(t)=L_\\odot/[1+\\frac25(1-t/t_\\odot)]\\), con \\(t_\\odot=4{,}57\\) miliardi di anni, quale percentuale della luminosità attuale ha il Sole all’età di \\({{t|1}}\\) miliardi di anni?',
    'Si ha \\(1/[1+0{,}4(1-{{t|1}}/4{,}57)]\\simeq{{risposta|1}}\\%\\). Alla nascita il Sole aveva circa il 71% della luminosità attuale; la zona abitabile si sposta verso l’esterno.',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('100*(1+0.4*(1-t/4.57))', 'Nella formula il fattore sta al denominatore.'),
        ('100*t/4.57', 'La luminosità cresce lentamente, e alla nascita era già circa il 71%.'),
        ('71.4', 'Il 71% vale soltanto alla nascita del Sole.'),
        ('100/(1+(1-t/4.57))', 'Il coefficiente è 2/5.'),
    ],
)

m(
    'pb22-giovane',
    'il Sole giovane e debole',
    [k('temperatura di equilibrio'), k('acqua liquida')],
    'media',
    90,
    [v('f', 0.70, 0.90, 0.01)],
    ['abs(f)'],
    '255*pow(f,0.25)',
    'risposta-255*pow(f,0.25)',
    'Oggi la Terra ha temperatura di equilibrio di 255 K. Quale avrebbe avuto, con la stessa albedo, quando il Sole aveva il \\({{100*f|0}}\\%\\) della luminosità attuale?',
    'La temperatura di equilibrio segue la radice quarta del flusso: \\(255\\cdot{{f|2}}^{1/4}\\simeq{{risposta|0}}\\ \\mathrm K\\). Eppure le rocce mostrano acqua liquida già allora: è il paradosso del Sole giovane e debole, risolto da un effetto serra più forte.',
    format='\\({{valore|0}}\\ \\mathrm K\\)',
    distractors=[
        ('255*f', 'La temperatura segue la radice quarta del flusso.'),
        ('255*sqrt(f)', 'Serve la radice quarta, perché la potenza emessa va con \\(T^4\\).'),
        ('255/pow(f,0.25)', 'Con un Sole più debole la Terra era più fredda.'),
        ('255*pow(f,4)', 'Va presa la radice quarta del rapporto dei flussi.'),
    ],
)

m(
    'pb22-scala',
    'distanza e temperatura',
    [k('inverso del quadrato'), k('temperatura di equilibrio')],
    'media',
    80,
    [v('kk', 1.5, 9.0, 0.25)],
    ['abs(kk)'],
    'pow(kk,-0.5)',
    'risposta-pow(kk,-0.5)',
    'Un pianeta viene allontanato dalla sua stella di un fattore \\({{kk|1}}\\), con la stessa albedo. Per quale fattore si moltiplica la sua temperatura di equilibrio?',
    'Il flusso scala come \\(d^{-2}\\) e la temperatura come la radice quarta del flusso, cioè come \\(d^{-1/2}\\): il fattore è \\({{kk|1}}^{-1/2}\\simeq{{risposta|3}}\\).',
    format='\\({{valore|3}}\\)',
    distractors=[
        ('pow(kk,-2)', 'Quello è il fattore del flusso; la temperatura ne segue la radice quarta.'),
        ('1/kk', 'La temperatura scala come la radice quarta del flusso.'),
        ('pow(kk,-0.25)', 'Il flusso scala come \\(d^{-2}\\), e la sua radice quarta come \\(d^{-1/2}\\).'),
        ('sqrt(kk)', 'Allontanandosi il pianeta si raffredda.'),
    ],
)

m(
    'pb22-galattica',
    'la zona abitabile galattica',
    [k('galattica')],
    'media',
    80,
    [v('n', 100, 400, 10)],
    ['abs(n)'],
    '1',
    '0',
    'In una galassia a spirale con circa \\({{n}}\\) miliardi di stelle si vuole tracciare una zona abitabile galattica. Quali due fattori la delimitano nel modello di Lineweaver e collaboratori?',
    'Verso l’esterno la metallicità è troppo bassa per formare pianeti rocciosi; verso il centro le supernove vicine sono frequenti. Per la Via Lattea il modello del 2004 dà un anello fra 7 e 9 kiloparsec; il concetto resta molto incerto.',
    choices=[
        ('la metallicità verso l’esterno e le supernove verso il centro', None),
        (
            'la temperatura delle stelle e la loro distanza dalla Terra',
            'Il modello riguarda la formazione dei pianeti e i pericoli delle supernove.',
        ),
        ('la presenza di acqua e di ossigeno', 'Sono condizioni dei singoli pianeti.'),
        ('la velocità di rotazione e il colore della galassia', 'Il modello usa l’evoluzione chimica e le supernove.'),
        ('il numero di lune dei pianeti', 'Il modello riguarda la scala della galassia.'),
    ],
)

m(
    'pb22-maree',
    'acqua oltre il bordo esterno',
    [k('acqua liquida')],
    'base',
    70,
    [v('T', -190, -150, 2)],
    ['abs(T)'],
    '1',
    '0',
    'Una luna ghiacciata, ben oltre il bordo esterno della zona abitabile, ha una superficie a \\({{T}}\\ ^\\circ\\mathrm C\\) ma nasconde un oceano liquido. Che cosa lo scalda?',
    'Il calore di marea: l’orbita leggermente eccentrica fa variare l’attrazione del pianeta, e la luna si deforma e si scalda per attrito interno. Così Europa ed Encelado mantengono oceani sotto il ghiaccio.',
    choices=[
        ('le maree del pianeta attorno a cui orbita', None),
        ('la luce della stella', 'A quella distanza la luce non basta a fondere il ghiaccio.'),
        ('un effetto serra molto intenso', 'La luna ha un’atmosfera trascurabile.'),
        ('la fotosintesi', 'Sotto il ghiaccio la luce non arriva.'),
        ('il vento solare', 'Il vento solare porta pochissima energia.'),
    ],
)

m(
    'pb22-criterio',
    'un criterio sbagliato',
    [k('bilancio radiativo'), k('effetto serra')],
    'media',
    80,
    [v('T', 230, 270)],
    ['abs(T)'],
    '1',
    '0',
    'Un manuale definisce abitabili i pianeti con temperatura di equilibrio fra 273 e 373 K. Un pianeta ha temperatura di equilibrio \\({{T}}\\ \\mathrm K\\) e oceani in superficie. Che cosa mostra il caso?',
    'La temperatura di equilibrio descrive l’irraggiamento visto dallo spazio; l’effetto serra può portare la superficie molto più in alto. La Terra, con 255 K, sarebbe esclusa dal criterio: i bordi veri vengono dai modelli del clima.',
    choices=[
        ('che il criterio ignora l’effetto serra', None),
        (
            'che gli oceani devono essere ghiacciati',
            'La superficie può essere molto più calda della temperatura di equilibrio.',
        ),
        ('che il pianeta irraggia più di quanto assorbe', 'All’equilibrio le due potenze sono uguali.'),
        (
            'che la temperatura di equilibrio coincide con quella della superficie',
            'Le due temperature differiscono per l’effetto serra.',
        ),
        ('che l’albedo è nulla', 'Il caso riguarda l’effetto dell’atmosfera.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('biology-22')
