# Banca di chemistry-25 «Polimeri e materiali» (2.4.0).
# L'equazione di Carothers, le masse molari medie e la dispersità sono avanzate.
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('chemistry-25')
k = lambda *p: cerca(C, *p)

B = Banca('chemistry-25', 74, 'Chimica', 'base', 'Polimeri e materiali · modelli parametrici')
m = B.modello

m(
    'pc25-polimero',
    'polimero',
    [k('polimero'), k('monomero')],
    'base',
    60,
    [v('M', 20, 500, 20)],
    ['abs(M)'],
    '1',
    '0',
    'Una molecola di massa molare \\({{M}}\\ \\mathrm{kg/mol}\\) è formata da migliaia di piccole unità uguali, legate in sequenza da legami covalenti. Come si chiama?',
    'Un polimero è una molecola formata dall’unione di molte unità più piccole, legate in sequenza da legami covalenti; le piccole molecole di partenza sono i monomeri.',
    choices=[
        ('polimero', None),
        ('monomero', 'Il monomero è la piccola molecola di partenza.'),
        ('aggregato di molecole piccole', 'Le unità sono unite da legami covalenti in un’unica molecola.'),
        ('cristallo ionico', 'Le unità sono legate da legami covalenti, senza ioni.'),
        ('lega metallica', 'La molecola è formata da unità organiche legate in catena.'),
    ],
)

VIN = [28.054, 42.081, 62.498, 104.152, 100.016]
m(
    'pc25-grado',
    'grado di polimerizzazione',
    [k('grado di polimerizzazione'), k('unità ripetuta')],
    'base',
    80,
    [vs('Mm', VIN), v('M', 20, 800, 20)],
    ['abs(M)'],
    'M*1000/Mm',
    'risposta-M*1000/Mm',
    'Un polimero di addizione ha un monomero di massa molare \\({{Mm}}\\ \\mathrm{g/mol}\\). Quante unità ripetute contiene, in media, una catena da \\({{M}}\\ \\mathrm{kg/mol}\\)?',
    'Nell’addizione l’unità ripetuta ha la massa del monomero: \\({{M*1000}}/{{Mm}}\\simeq{{risposta|0}}\\) unità, il grado di polimerizzazione.',
    format='\\({{valore|0}}\\)',
    distractors=[
        ('M/Mm', 'La massa della catena va espressa in grammi per mole.'),
        (
            'M*1000/(Mm-18.015)',
            'Nella polimerizzazione per addizione l’unità ripetuta ha la massa del monomero intero.',
        ),
        ('M*1000/Mm/2', 'Ogni molecola di monomero dà una sola unità ripetuta.'),
        ('M*1000/Mm*2', 'L’unità ripetuta contiene un monomero intero, con entrambi i carboni del doppio legame.'),
    ],
)

m(
    'pc25-pvc',
    'unità ripetuta del PVC',
    [k('unità ripetuta')],
    'base',
    90,
    [v('g', 0.2, 10.0, 0.2)],
    ['abs(g)'],
    'g*1000*35.45/62.498',
    'risposta-g*1000*35.45/62.498',
    'L’unità ripetuta del PVC è \\(\\mathrm{CH_2{-}CHCl}\\), di \\(62{,}50\\ \\mathrm{g/mol}\\), con un atomo di cloro (35,45 g/mol). Quanti grammi di cloro contiene un tubo di PVC da \\({{g}}\\ \\mathrm{kg}\\)?',
    'Il cloro è \\(35{,}45/62{,}50\\simeq56{,}7\\%\\) della massa: \\({{g*1000}}\\cdot35{,}45/62{,}50\\simeq{{risposta|0}}\\ \\mathrm g\\). Per questo la combustione del PVC libera acido cloridrico.',
    format='\\({{valore|0}}\\ \\mathrm g\\)',
    distractors=[
        ('g*1000*35.45/(62.498-35.45)', 'Si divide per la massa dell’intera unità ripetuta, cloro compreso.'),
        ('g*1000*35.45/28.054', 'L’unità del PVC contiene anche il cloro, oltre a carbonio e idrogeno.'),
        ('g*35.45/62.498', 'La massa va in grammi: un chilogrammo sono mille grammi.'),
        ('g*1000*(1-35.45/62.498)', 'Quella è la massa di carbonio e idrogeno.'),
    ],
)

m(
    'pc25-monomero',
    'monomero',
    [k('monomero')],
    'base',
    70,
    [v('M', 20, 500, 20)],
    ['abs(M)'],
    '1',
    '0',
    'Una catena di polipropilene da \\({{M}}\\ \\mathrm{kg/mol}\\) si forma per addizione, con un gruppo metile ogni due atomi di carbonio. Qual è il monomero?',
    'Il polipropilene viene dal propilene, \\(\\mathrm{CH_2{=}CHCH_3}\\): il doppio legame si apre e ogni unità porta un metile sul secondo carbonio.',
    choices=[
        ('\\(\\mathrm{CH_2{=}CHCH_3}\\)', None),
        ('\\(\\mathrm{CH_3CH_2CH_3}\\)', 'Il propano non ha il doppio legame che la polimerizzazione apre.'),
        ('\\(\\mathrm{CH_2{=}CH_2}\\)', 'Dall’etilene si ottiene il polietilene, senza metili.'),
        ('\\(\\mathrm{CH_2{=}CHCl}\\)', 'Dal cloruro di vinile si ottiene il PVC.'),
        ('\\(\\mathrm{HOOC(CH_2)_4COOH}\\)', 'L’acido adipico è un monomero di condensazione, del nylon.'),
    ],
)

m(
    'pc25-addizione',
    'polimerizzazione per addizione',
    [k('per addizione')],
    'base',
    70,
    [v('n', 1000, 20000, 1000)],
    ['abs(n)'],
    '1',
    '0',
    'In una polimerizzazione per addizione circa \\({{n}}\\) molecole di etilene formano una sola catena. Quale affermazione è corretta?',
    'Nell’addizione i monomeri si uniscono interi, aprendo il doppio legame: l’unità ripetuta ha la stessa formula del monomero, senza perdita di piccole molecole.',
    choices=[
        ('l’unità ripetuta ha la formula del monomero, senza perdita di atomi', None),
        (
            'si libera una molecola d’acqua per ogni legame',
            'L’eliminazione di una piccola molecola caratterizza la condensazione.',
        ),
        ('i monomeri devono avere due gruppi funzionali diversi', 'Basta un doppio legame carbonio-carbonio.'),
        (
            'la catena cresce lentamente per incontri fra dimeri e trimeri',
            'Così cresce la condensazione; nell’addizione ogni catena cresce in una frazione di secondo.',
        ),
        (
            'i doppi legami restano intatti nella catena',
            'Il doppio legame di ogni monomero si apre e diventa semplice.',
        ),
    ],
)

m(
    'pc25-iniziatore',
    'iniziatore radicalico',
    [k('iniziatore')],
    'base',
    70,
    [v('T', 60, 100, 2)],
    ['abs(T)'],
    '1',
    '0',
    'Per polimerizzare lo stirene lo si scalda a \\({{T}}\\ ^\\circ\\mathrm C\\) con una piccola quantità di un perossido organico. A che cosa serve il perossido?',
    'Il perossido si scinde nel legame debole ossigeno-ossigeno e forma due radicali; ciascuno apre il doppio legame di un monomero e avvia una catena.',
    choices=[
        ('si scinde nel legame O–O e forma i radicali che avviano le catene', None),
        (
            'è il monomero principale della catena',
            'Il perossido è presente in piccola quantità e avvia soltanto le catene.',
        ),
        ('lega fra loro le catene già formate', 'I ponti covalenti fra le catene sono la reticolazione.'),
        ('elimina l’acqua che si forma', 'Nella polimerizzazione per addizione non si forma acqua.'),
        ('fa terminare le catene appena iniziate', 'La terminazione avviene quando due radicali si incontrano.'),
    ],
)

m(
    'pc25-ziegler',
    'catalizzatore Ziegler-Natta',
    [k('Ziegler')],
    'media',
    80,
    [v('d', 0.950, 0.970, 0.001)],
    ['abs(d)'],
    '1',
    '0',
    'Un campione di polietilene ha densità \\({{d}}\\ \\mathrm{g/cm^3}\\), è rigido e opaco. Come è stato prodotto, con ogni probabilità?',
    'Il polietilene ad alta densità, fra circa 0,94 e 0,97 g/cm³, si ottiene a bassa pressione con i catalizzatori di titanio e alluminio di Ziegler e Natta: le catene, quasi prive di ramificazioni, si allineano in regioni cristalline.',
    choices=[
        ('con un catalizzatore Ziegler-Natta: catene lineari e cristalline', None),
        (
            'per via radicalica ad alta pressione, con molte ramificazioni',
            'Le ramificazioni abbassano la densità sotto circa 0,94 g/cm³.',
        ),
        ('per condensazione con perdita di acqua', 'Il polietilene si forma per addizione.'),
        ('per vulcanizzazione con zolfo', 'La vulcanizzazione crea ponti fra le catene delle gomme.'),
        ('per copolimerizzazione con lo stirene', 'Il polietilene è un omopolimero dell’etilene.'),
    ],
)

m(
    'pc25-tatticita',
    'tatticità',
    [k('tatticità')],
    'media',
    80,
    [v('M', 100, 500, 20)],
    ['abs(M)'],
    '1',
    '0',
    'Due campioni di polipropilene hanno la stessa massa molare media, \\({{M}}\\ \\mathrm{kg/mol}\\). Il primo è appiccicoso, il secondo cristallino e fonde intorno a \\(160\\ ^\\circ\\mathrm C\\). Che cosa li distingue?',
    'Nel polipropilene atattico i metili sono disposti a caso e le catene restano disordinate; in quello isotattico stanno tutti dalla stessa parte, e le catene cristallizzano. È la tatticità.',
    choices=[
        ('la disposizione dei metili lungo la catena: casuale nel primo, regolare nel secondo', None),
        ('la formula dell’unità ripetuta', 'Entrambi sono catene di propilene, con la stessa unità.'),
        ('il grado di polimerizzazione', 'I due campioni hanno la stessa massa molare media.'),
        ('i legami trasversali fra le catene', 'Il secondo campione fonde: è un termoplastico, senza reticolazione.'),
        ('il numero di doppi legami nella catena', 'Dopo l’addizione la catena contiene soltanto legami semplici.'),
    ],
)

m(
    'pc25-condensazione',
    'polimerizzazione per condensazione',
    [k('per condensazione')],
    'media',
    100,
    [v('g', 0.5, 20.0, 0.5)],
    ['abs(g)'],
    'g*1000*2*18.015/226.32',
    'risposta-g*1000*2*18.015/226.32',
    'L’unità ripetuta del nylon-6,6, di \\(226{,}32\\ \\mathrm{g/mol}\\), si forma liberando due molecole d’acqua (18,015 g/mol). Quanti grammi di acqua si liberano nel produrre \\({{g}}\\ \\mathrm{kg}\\) di nylon?',
    'Le moli di unità sono \\({{g*1000}}/226{,}32\\); ciascuna libera due moli d’acqua, e la massa è \\({{risposta|1}}\\ \\mathrm g\\). L’acqua va allontanata perché l’equilibrio si sposti verso il polimero.',
    format='\\({{valore|1}}\\ \\mathrm g\\)',
    distractors=[
        ('g*1000*18.015/226.32', 'Ogni unità contiene due legami ammidici, e ciascuno libera una molecola d’acqua.'),
        ('g*1000*2*18.015/262.35', 'Le moli di unità si calcolano con la massa dell’unità ripetuta.'),
        ('0', 'Nella condensazione ogni legame libera una piccola molecola.'),
        ('g*2*18.015/226.32', 'La massa del nylon va espressa in grammi.'),
    ],
)

m(
    'pc25-glucosio',
    'polimero naturale per condensazione',
    [k('polimero naturale'), k('per condensazione')],
    'media',
    100,
    [v('n', 10, 500, 10)],
    ['abs(n)'],
    'n*180.16-(n-1)*18.015',
    'risposta-n*180.16+(n-1)*18.015',
    'Una catena lineare di \\({{n}}\\) unità di glucosio (180,16 g/mol) si forma per condensazione, con una molecola d’acqua (18,015 g/mol) per ogni legame fra due unità. Quale massa molare ha la catena?',
    'I legami sono \\({{n-1}}\\), uno in meno delle unità: \\({{n}}\\cdot180{,}16-{{n-1}}\\cdot18{,}015\\simeq{{risposta|1}}\\ \\mathrm{g/mol}\\).',
    format='\\({{valore|1}}\\ \\mathrm{g/mol}\\)',
    distractors=[
        ('n*180.16', 'Ogni legame fra due unità libera una molecola d’acqua.'),
        ('n*(180.16-18.015)', 'Le molecole d’acqua liberate sono una in meno delle unità.'),
        ('n*180.16+(n-1)*18.015', 'L’acqua si libera, e la sua massa si sottrae.'),
        ('(n-1)*180.16', 'Ogni unità di glucosio resta nella catena.'),
    ],
)

PC = '(p/100)'
m(
    'pc25-carothers',
    'equazione di Carothers',
    [k('Carothers'), k('grado di polimerizzazione')],
    'alta',
    90,
    [v('p', 80.0, 99.9, 0.1)],
    ['abs(p)'],
    f'1/(1-{PC})',
    f'risposta*(1-{PC})-1',
    'In una polimerizzazione per condensazione con gruppi funzionali in rapporto esatto ha reagito il \\({{p}}\\%\\) dei gruppi. Quante unità monomeriche contiene in media una catena?',
    'Con l’equazione di Carothers, \\(\\bar X_n=1/(1-p)=1/(1-{{p/100}})\\simeq{{risposta|1}}\\). Le catene diventano lunghe soltanto quando quasi tutti i gruppi hanno reagito.',
    format='\\({{valore|1}}\\)',
    distractors=[
        (f'1/{PC}', 'La lunghezza delle catene dipende dalla frazione di gruppi rimasti, \\(1-p\\).'),
        ('p', 'Il grado di polimerizzazione cresce senza limite quando la conversione si avvicina al cento per cento.'),
        (f'1/pow(1-{PC},2)', 'La relazione è inversa alla prima potenza di \\(1-p\\).'),
        (f'2/(1-{PC})', 'Il numero medio conta le unità monomeriche, una per monomero.'),
    ],
    avanzato=True,
)

m(
    'pc25-carothers-conversione',
    'conversione richiesta',
    [k('Carothers')],
    'alta',
    90,
    [v('X', 10, 400, 10)],
    ['abs(X)'],
    '100*(1-1/X)',
    'risposta-100*(1-1/X)',
    'Per un materiale utile servono catene con in media \\({{X}}\\) unità monomeriche. Quale percentuale dei gruppi funzionali deve reagire, secondo l’equazione di Carothers?',
    'Da \\(\\bar X_n=1/(1-p)\\) si ricava \\(p=1-1/\\bar X_n=1-1/{{X}}\\), cioè il \\({{risposta|2}}\\%\\) dei gruppi.',
    format='\\({{valore|2}}\\%\\)',
    distractors=[
        ('100/X', 'Quella è la frazione di gruppi rimasti.'),
        ('100*(1-2/X)', 'L’equazione conta le unità monomeriche, una per monomero.'),
        ('100*(1-1/(2*X))', 'Si ricava \\(p\\) da \\(\\bar X_n=1/(1-p)\\), senza fattori due.'),
        ('95', 'Il 95% dà catene di sole venti unità.'),
    ],
    avanzato=True,
)

MV = [vs('M1', [10, 20, 30]), vs('M2', [50, 80, 100, 150, 200]), v('n1', 1, 4), v('n2', 1, 4)]
MN = '(n1*M1+n2*M2)/(n1+n2)'
MW = '(n1*M1*M1+n2*M2*M2)/(n1*M1+n2*M2)'
FAM = 'Un campione contiene \\({{n1}}\\ \\mathrm{mol}\\) di catene da \\({{M1}}\\ \\mathrm{kg/mol}\\) e \\({{n2}}\\ \\mathrm{mol}\\) di catene da \\({{M2}}\\ \\mathrm{kg/mol}\\).'
m(
    'pc25-mn',
    'massa molare media numerale',
    [k('numerale')],
    'alta',
    100,
    MV,
    ['abs(n1)'],
    MN,
    f'risposta-{MN}',
    FAM + ' Quanto vale la massa molare media numerale?',
    'La media numerale è la massa totale divisa per le moli di catene: \\(({{n1}}\\cdot{{M1}}+{{n2}}\\cdot{{M2}})/{{n1+n2}}\\simeq{{risposta|1}}\\ \\mathrm{kg/mol}\\).',
    format='\\({{valore|1}}\\ \\mathrm{kg/mol}\\)',
    distractors=[
        (MW, 'Quella è la media ponderale, che privilegia le catene lunghe.'),
        ('(M1+M2)/2', 'Ogni catena conta una volta: le moli fanno da pesi.'),
        ('n1*M1+n2*M2', 'La massa totale va divisa per le moli di catene.'),
        ('(n1*M1+n2*M2)/2', 'Si divide per il numero totale di moli di catene.'),
    ],
    avanzato=True,
)

m(
    'pc25-mw',
    'massa molare media ponderale',
    [k('ponderale')],
    'alta',
    110,
    MV,
    ['abs(n1)'],
    MW,
    f'risposta-{MW}',
    FAM + ' Quanto vale la massa molare media ponderale?',
    'La media ponderale pesa ogni catena con la sua massa: \\(M_w=\\sum n_iM_i^2/\\sum n_iM_i\\simeq{{risposta|1}}\\ \\mathrm{kg/mol}\\), spostata verso le catene lunghe.',
    format='\\({{valore|1}}\\ \\mathrm{kg/mol}\\)',
    distractors=[
        (MN, 'Quella è la media numerale, che conta ogni catena una volta.'),
        ('(M1*M1+M2*M2)/(M1+M2)', 'Ogni famiglia pesa anche con le sue moli.'),
        ('(n1*M1*M1+n2*M2*M2)/(n1+n2)', 'Il denominatore è la massa totale, \\(\\sum n_iM_i\\).'),
        ('M2', 'La media ponderale sta fra le masse delle due famiglie.'),
    ],
    avanzato=True,
)

m(
    'pc25-dispersita',
    'indice di polidispersione',
    [k('polidispersione')],
    'alta',
    120,
    MV,
    ['abs(n1)'],
    f'({MW})/({MN})',
    f'risposta-({MW})/({MN})',
    FAM + ' Quanto vale l’indice di polidispersione, o dispersità?',
    'Si ha \\(M_n\\simeq{{'
    + MN
    + '|1}}\\) e \\(M_w\\simeq{{'
    + MW
    + '|1}}\\ \\mathrm{kg/mol}\\): la dispersità è \\(M_w/M_n\\simeq{{risposta|2}}\\), maggiore di 1 perché le catene hanno lunghezze diverse.',
    format='\\({{valore|2}}\\)',
    distractors=[
        (f'({MN})/({MW})', 'La dispersità è almeno 1: la media ponderale supera quella numerale.'),
        ('1', 'Con catene di lunghezze diverse la dispersità supera 1.'),
        ('M2/M1', 'Si confrontano le due medie, ponderale e numerale.'),
        ('2', 'Il valore 2 è tipico della condensazione; qui va calcolato.'),
    ],
    avanzato=True,
)

TG_SCELTE = [
    ('fuso e viscoso', 'Un polimero amorfo diventa fluido ben sopra la transizione vetrosa.'),
    ('decomposto', 'La transizione vetrosa è reversibile, senza rottura di legami.'),
    ('cristallino', 'Il polimero è amorfo: la transizione vetrosa riguarda le regioni disordinate.'),
]
m(
    'pc25-tg-sotto',
    'temperatura di transizione vetrosa',
    [k('transizione vetrosa')],
    'base',
    70,
    [v('Tg', 50, 150, 10), v('T', 0, 40, 10)],
    ['abs(Tg)'],
    '1',
    '0',
    'Un polimero amorfo ha temperatura di transizione vetrosa \\(T_\\mathrm g={{Tg}}\\ ^\\circ\\mathrm C\\). Come si presenta a \\({{T}}\\ ^\\circ\\mathrm C\\)?',
    'Sotto \\(T_\\mathrm g\\) i segmenti di catena delle regioni amorfe sono bloccati, e il materiale è rigido e fragile come un vetro, come il polistirene a temperatura ambiente.',
    choices=[
        ('rigido e fragile come un vetro', None),
        ('gommoso e flessibile', 'Sotto \\(T_\\mathrm g\\) i segmenti di catena sono bloccati.'),
    ]
    + TG_SCELTE,
)

m(
    'pc25-tg-sopra',
    'temperatura di transizione vetrosa',
    [k('transizione vetrosa')],
    'base',
    70,
    [v('Tg', -100, -20, 10), v('T', 0, 40, 10)],
    ['abs(Tg)'],
    '1',
    '0',
    'Un polimero amorfo ha temperatura di transizione vetrosa \\(T_\\mathrm g={{Tg}}\\ ^\\circ\\mathrm C\\). Come si presenta a \\({{T}}\\ ^\\circ\\mathrm C\\)?',
    'Sopra \\(T_\\mathrm g\\) i segmenti di catena si muovono, e il materiale è gommoso e flessibile, come la gomma naturale anche d’inverno.',
    choices=[
        ('gommoso e flessibile', None),
        ('rigido e fragile come un vetro', 'Sopra \\(T_\\mathrm g\\) i segmenti di catena si muovono.'),
    ]
    + TG_SCELTE,
)

m(
    'pc25-cristallinita',
    'cristallinità',
    [k('cristallinità')],
    'base',
    70,
    [v('d1', 0.910, 0.930, 0.005), v('d2', 0.945, 0.970, 0.005)],
    ['abs(d1)'],
    '1',
    '0',
    'Due campioni di polietilene hanno densità \\({{d1}}\\) e \\({{d2}}\\ \\mathrm{g/cm^3}\\). Quale è più cristallino?',
    'Le catene lineari si allineano in regioni cristalline, più compatte: il polietilene più cristallino è più denso, più rigido e più opaco.',
    choices=[
        ('quello con densità \\({{d2}}\\ \\mathrm{g/cm^3}\\), a catene lineari', None),
        (
            'quello con densità \\({{d1}}\\ \\mathrm{g/cm^3}\\), a catene ramificate',
            'Le ramificazioni ostacolano l’allineamento e abbassano la densità.',
        ),
        ('hanno la stessa cristallinità', 'La densità cresce con la frazione cristallina.'),
        (
            'nessuno dei due: il polietilene è sempre amorfo',
            'Le catene lineari del polietilene formano regioni cristalline.',
        ),
        (
            'il più trasparente, perché più ordinato',
            'Le regioni cristalline diffondono la luce: il polimero più cristallino è più opaco.',
        ),
    ],
)

m(
    'pc25-termoplastico',
    'termoplastico',
    [k('termoplastico')],
    'base',
    70,
    [v('T', 100, 200, 5)],
    ['abs(T)'],
    '1',
    '0',
    'Un oggetto di plastica rammollisce intorno a \\({{T}}\\ ^\\circ\\mathrm C\\) e si può fondere e rimodellare più volte. Di che materiale si tratta?',
    'I polimeri a catene separate, lineari o ramificate, rammolliscono scaldando e si possono rifondere: sono termoplastici, e si riciclano per fusione.',
    choices=[
        ('un termoplastico a catene separate, come il polipropilene', None),
        ('un termoindurente reticolato', 'I termoindurenti si decompongono prima di fondere.'),
        ('una resina epossidica indurita', 'Le resine epossidiche formano reti covalenti che non fondono.'),
        ('una gomma vulcanizzata', 'I ponti di zolfo fra le catene impediscono la fusione.'),
        ('la bachelite', 'La bachelite è un termoindurente.'),
    ],
)

m(
    'pc25-termoindurente',
    'termoindurente',
    [k('termoindurente'), k('reticolazione')],
    'base',
    70,
    [v('T', 250, 400, 5)],
    ['abs(T)'],
    '1',
    '0',
    'Il manico di una pentola resta rigido fino a \\({{T}}\\ ^\\circ\\mathrm C\\) e poi si decompone senza fondere. Che struttura hanno le sue molecole?',
    'Nei termoindurenti la reticolazione unisce le catene con legami covalenti trasversali in un’unica rete tridimensionale, che si decompone prima di fondere.',
    choices=[
        ('una rete tridimensionale di catene unite da legami covalenti', None),
        ('catene lineari separate', 'Le catene separate scorrono le une sulle altre e fondono.'),
        ('catene ramificate separate', 'Anche le catene ramificate fondono scaldando.'),
        ('molecole piccole tenute da forze di London', 'Le molecole piccole fonderebbero a bassa temperatura.'),
        ('un cristallo ionico', 'I polimeri sono tenuti insieme da legami covalenti.'),
    ],
)

m(
    'pc25-elastomero',
    'elastomero',
    [k('elastomero'), k('reticolazione')],
    'media',
    80,
    [v('Tg', -80, -50)],
    ['abs(Tg)'],
    '1',
    '0',
    'Una gomma vulcanizzata, con \\(T_\\mathrm g={{Tg}}\\ ^\\circ\\mathrm C\\), viene stirata e poi lasciata a temperatura ambiente. Perché torna alla forma iniziale?',
    'Stirando, le catene aggrovigliate si distendono; lasciandole, tornano a disposizioni disordinate, più probabili, e i ponti di zolfo impediscono che scorrano: la forza di richiamo ha origine entropica.',
    choices=[
        ('le catene tornano a disposizioni disordinate, più probabili, tenute dai ponti di zolfo', None),
        (
            'i legami fra gli atomi di carbonio si accorciano come molle',
            'La forza di richiamo ha origine entropica: le catene tornano al disordine.',
        ),
        ('la gomma cristallizza appena viene lasciata', 'A riposo le catene della gomma sono disordinate.'),
        (
            'perché è sotto la sua transizione vetrosa',
            'Un elastomero lavora sopra la sua temperatura di transizione vetrosa.',
        ),
        (
            'perché le catene sono separate e scorrono',
            'Senza ponti fra le catene la gomma grezza scorre e resta deformata.',
        ),
    ],
)

XS = '(w/104.15)/(w/104.15+(100-w)/54.09)*100'
m(
    'pc25-copolimero',
    'copolimero',
    [k('copolimero')],
    'media',
    100,
    [v('w', 10, 50)],
    ['abs(w)'],
    XS,
    f'risposta-{XS}',
    'Un copolimero di stirene (104,15 g/mol) e butadiene (54,09 g/mol) contiene il \\({{w}}\\%\\) in massa di stirene. Quale percentuale delle unità della catena è di stirene?',
    'In 100 g ci sono \\({{w}}/104{,}15\\) mol di stirene e \\({{100-w}}/54{,}09\\) mol di butadiene: lo stirene è il \\({{risposta|1}}\\%\\) delle unità.',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('w', 'La frazione in massa va convertita in moli con le masse molari.'),
        (f'100-{XS}', 'Quella è la frazione di unità di butadiene.'),
        ('(w/54.09)/(w/54.09+(100-w)/104.15)*100', 'Le masse molari dei due monomeri sono scambiate.'),
        ('w*104.15/54.09', 'Le moli di stirene si confrontano con le moli totali dei due monomeri.'),
    ],
)

m(
    'pc25-naturale',
    'polimero naturale',
    [k('polimero naturale')],
    'base',
    70,
    [v('n', 1000, 10000, 300)],
    ['abs(n)'],
    '1',
    '0',
    'L’amido e la cellulosa sono entrambi catene di circa \\({{n}}\\) unità di glucosio. Perché l’uomo digerisce l’amido e la cellulosa resta indigerita?',
    'Le due catene differiscono per la disposizione spaziale del legame fra un’unità e l’altra: gli enzimi umani riconoscono quella dell’amido, avvolto in eliche, e la cellulosa forma fibre diritte unite da legami a idrogeno.',
    choices=[
        (
            'il legame fra le unità ha una disposizione spaziale diversa, riconosciuta dagli enzimi umani soltanto nell’amido',
            None,
        ),
        ('la cellulosa contiene azoto', 'Entrambe sono fatte soltanto di unità di glucosio.'),
        ('l’amido è un polimero di addizione', 'Entrambi si formano per condensazione, eliminando acqua.'),
        ('la cellulosa ha catene più corte', 'La differenza sta nel legame fra le unità.'),
        ('l’amido è un monomero', 'L’amido è un polimero del glucosio.'),
    ],
)

m(
    'pc25-degradazione',
    'degradazione',
    [k('degradazione')],
    'base',
    70,
    [v('a', 2, 31)],
    ['abs(a)'],
    '1',
    '0',
    'Un sacchetto di polietilene resta per \\({{a}}\\) anni sulla riva del mare. Come si degrada, soprattutto?',
    'Quasi nessun enzima naturale attacca i legami carbonio-carbonio del polietilene: la luce ultravioletta rompe lentamente le catene, e il sacchetto si frammenta in pezzi sempre più piccoli, fino alle microplastiche.',
    choices=[
        ('la luce ultravioletta lo frammenta in pezzi sempre più piccoli, fino alle microplastiche', None),
        (
            'i batteri lo trasformano in breve tempo in anidride carbonica e acqua',
            'Quasi nessun enzima naturale attacca le catene del polietilene.',
        ),
        ('si scioglie lentamente nell’acqua', 'Il polietilene è apolare e insolubile in acqua.'),
        ('si idrolizza come un poliestere', 'Le catene del polietilene sono prive di legami estere.'),
        ('resta del tutto inalterato', 'La luce ultravioletta rompe lentamente le catene.'),
    ],
)

m(
    'pc25-riciclo',
    'riciclo',
    [k('riciclo')],
    'base',
    70,
    [v('g', 15, 45)],
    ['abs(g)'],
    '1',
    '0',
    'Una bottiglia di PET da \\({{g}}\\ \\mathrm g\\) e un flacone di polietilene della stessa massa vanno al riciclo chimico, che rompe i polimeri nei loro monomeri. Quale si presta meglio, e perché?',
    'Il PET è un poliestere: i suoi legami estere si possono idrolizzare, restituendo l’acido tereftalico e il glicole etilenico. Le catene di soli atomi di carbonio del polietilene si rompono con molta più difficoltà.',
    choices=[
        ('la bottiglia di PET, perché i legami estere si possono idrolizzare', None),
        (
            'il flacone di polietilene, perché ha legami estere',
            'Le catene del polietilene sono di soli atomi di carbonio e idrogeno.',
        ),
        ('entrambi allo stesso modo, perché sono termoplastici', 'Conta il tipo di legame lungo la catena.'),
        (
            'nessuno dei due, perché i polimeri sintetici sono irreversibili',
            'L’idrolisi dei poliesteri restituisce i monomeri.',
        ),
        ('il flacone, perché si forma per condensazione', 'Il polietilene si forma per addizione.'),
    ],
)

m(
    'pc25-pet',
    'unità ripetute del PET',
    [k('unità ripetuta'), k('riciclo')],
    'base',
    80,
    [v('g', 10.0, 50.0, 0.5)],
    ['abs(g)'],
    'g/192.17',
    'risposta-g/192.17',
    'L’unità ripetuta del PET, \\(\\mathrm{C_{10}H_8O_4}\\), ha massa molare \\(192{,}17\\ \\mathrm{g/mol}\\) e contiene una molecola di acido tereftalico. Quante moli di acido si possono recuperare, al massimo, da una bottiglia da \\({{g}}\\ \\mathrm g\\)?',
    'Le unità ripetute sono \\({{g}}/192{,}17\\simeq{{risposta|3}}\\ \\mathrm{mol}\\), e ciascuna restituisce una molecola di acido tereftalico.',
    format='\\({{valore|3}}\\ \\mathrm{mol}\\)',
    distractors=[
        ('2*g/192.17', 'Ogni unità ripetuta contiene una sola molecola di acido.'),
        ('g/166.13', 'Si divide per la massa dell’unità ripetuta, che contiene l’acido.'),
        ('g/192.17/2', 'Ogni unità contiene una molecola di acido e una di glicole.'),
        ('g/192.17*1000', 'La massa della bottiglia è già in grammi.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('chemistry-25')
