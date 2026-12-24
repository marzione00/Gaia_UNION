# Banca di biology-20 «Fotosintesi e luce di altre stelle» (2.6.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('biology-20')
k = lambda *p: cerca(C, *p)
B = Banca('biology-20', 94, 'Biologia', 'base', 'Fotosintesi e luce di altre stelle · modelli parametrici')
m = B.modello


def sci(x, d=2):
    return '{{' + f'{x}/pow(10,floor(log10({x})))|{d}' + '}}\\cdot10^{' + '{{' + f'floor(log10({x}))' + '}}' + '}'


m(
    'pb20-fotone',
    'l’energia dei fotoni',
    [k('energia del fotone'), k('fotone')],
    'media',
    90,
    [v('L', 400, 750, 5)],
    ['abs(L)'],
    '119740/L',
    'risposta-119740/L',
    'Quanta energia porta una mole di fotoni di \\({{L}}\\ \\mathrm{nm}\\), con \\(h=6{,}63\\cdot10^{-34}\\ \\mathrm{J\\,s}\\), \\(c=3{,}00\\cdot10^8\\ \\mathrm{m/s}\\) e \\(N_A=6{,}02\\cdot10^{23}\\)?',
    'Si ha \\(E=hcN_A/\\lambda\\simeq0{,}1197\\ \\mathrm{J\\,m/mol}/({{L}}\\cdot10^{-9}\\ \\mathrm m)\\simeq{{risposta|1}}\\ \\mathrm{kJ/mol}\\). I fotoni rossi di 680 nm portano circa 176 kJ/mol; i blu di più, e l’eccesso si perde come calore.',
    format='\\({{valore|1}}\\ \\mathrm{kJ/mol}\\)',
    distractors=[
        ('119740/L*1000', 'Quel valore è in joule per mole.'),
        ('1240/L', 'Quella è l’energia di un singolo fotone in elettronvolt.'),
        ('11974/L', 'Il prodotto \\(hcN_A\\) vale circa \\(0{,}1197\\ \\mathrm{J\\,m/mol}\\).'),
        ('119740/(L+273)', 'La lunghezza d’onda va soltanto convertita in metri.'),
    ],
)

m(
    'pb20-elettronvolt',
    'quanti fotoni per un elettrone',
    [k('fotone'), k('fase luminosa')],
    'media',
    100,
    [v('L', 700, 1100, 10), vs('n', [2, 3])],
    ['max(0,abs((n-1)*1240/L-1.14)-0.1)'],
    'n*1240/L',
    'risposta-n*1240/L',
    'Un fotone di lunghezza d’onda \\(\\lambda\\) porta circa \\(1240/\\lambda\\) elettronvolt, con \\(\\lambda\\) in nanometri. Quanta energia forniscono a un elettrone \\({{n}}\\) fotoni di \\({{L}}\\ \\mathrm{nm}\\)?',
    'Ogni fotone porta \\(1240/{{L}}\\simeq{{1240/L|2}}\\ \\mathrm{eV}\\), e \\({{n}}\\) fotoni \\({{risposta|2}}\\ \\mathrm{eV}\\). Il salto minimo dall’acqua al NADP\\(^+\\) è 1,14 eV, e i fotosistemi reali ne usano più del triplo: per i fotoni del vicino infrarosso sono state proposte catene a tre fotoni.',
    format='\\({{valore|2}}\\ \\mathrm{eV}\\)',
    distractors=[
        ('1240/L', 'Le energie dei fotoni si sommano.'),
        ('n*L/1240', 'L’energia è inversamente proporzionale alla lunghezza d’onda.'),
        ('n*1240/L-1.14', 'La domanda chiede l’energia fornita, prima di ogni perdita.'),
        ('n*1240/680', 'I fotoni hanno la lunghezza d’onda data.'),
    ],
)

m(
    'pb20-rendimento',
    'il rendimento teorico',
    [k('rendimento quantico')],
    'media',
    100,
    [v('nf', 8, 12), v('L', 600, 700, 10)],
    ['abs(nf)'],
    '47800/(nf*119740/L)',
    'risposta-47800/(nf*119740/L)',
    'Una mole di anidride carbonica fissata immagazzina 478 kJ, un sesto dei 2870 kJ di un glucosio. Se servono \\({{nf}}\\) moli di fotoni di \\({{L}}\\ \\mathrm{nm}\\), con \\(hcN_A\\simeq0{,}1197\\ \\mathrm{J\\,m/mol}\\), quale percentuale dell’energia luminosa viene conservata?',
    'Una mole di fotoni porta \\({{119740/L|1}}\\ \\mathrm{kJ}\\); \\({{nf}}\\) moli \\({{nf*119740/L|0}}\\ \\mathrm{kJ}\\). Il rendimento è \\(478/{{nf*119740/L|0}}\\simeq{{risposta|1}}\\%\\), sui fotoni assorbiti; sulla luce solare totale si scende a pochi punti percentuali.',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('287000/(nf*119740/L)', 'Ogni anidride carbonica immagazzina un sesto dell’energia del glucosio.'),
        ('47800/(119740/L)', 'Servono \\({{nf}}\\) moli di fotoni, e le loro energie si sommano.'),
        ('47800/(2*nf*119740/L)', 'Il numero di fotoni dato è già per molecola fissata.'),
        ('nf*119740/L/478*100', 'Il rendimento è l’energia conservata divisa per quella assorbita.'),
    ],
)

m(
    'pb20-otto',
    'otto fotoni per un ossigeno',
    [k('fase luminosa'), k('rendimento quantico')],
    'base',
    70,
    [v('n', 2, 60)],
    ['abs(n)'],
    '8*n',
    'risposta-8*n',
    'Quanti fotoni servono, come minimo, per liberare \\({{n}}\\) molecole di ossigeno con la fotosintesi ossigenica?',
    'Ogni ossigeno richiede quattro elettroni strappati a due molecole d’acqua, e ogni elettrone percorre lo schema Z con due fotoni: almeno 8 fotoni per molecola, cioè \\({{risposta}}\\). Le misure danno nove o dieci.',
    format='\\({{valore}}\\)',
    distractors=[
        ('4*n', 'Ogni elettrone richiede due fotoni, uno per fotosistema.'),
        ('2*n', 'Per un ossigeno servono quattro elettroni.'),
        ('16*n', 'Ogni ossigeno richiede quattro elettroni: i fotoni sono otto.'),
        ('6*n', 'Il minimo è di due fotoni per ciascuno dei quattro elettroni.'),
    ],
)

m(
    'pb20-calvin',
    'il costo del ciclo di Calvin',
    [k('fase oscura')],
    'base',
    80,
    [v('g', 2, 40)],
    ['abs(g)'],
    '18*g',
    'risposta-18*g',
    'Il ciclo di Calvin consuma 9 ATP e 6 NADPH ogni 3 molecole di anidride carbonica fissate. Quanti ATP servono per produrre \\({{g}}\\) molecole di glucosio?',
    'Ogni glucosio richiede 6 anidridi carboniche, quindi 18 ATP e 12 NADPH: per \\({{g}}\\) glucosi servono \\({{risposta}}\\) ATP. ATP e NADPH vengono dalla fase luminosa: il ciclo, chiamato talvolta fase oscura, si ferma di notte.',
    format='\\({{valore}}\\)',
    distractors=[
        ('9*g', 'I 9 ATP fissano 3 anidridi carboniche; un glucosio ne contiene 6.'),
        ('12*g', 'Quello è il numero di NADPH.'),
        ('6*g', 'Ogni anidride carbonica costa 3 ATP.'),
        ('36*g', 'Ogni glucosio richiede 6 anidridi carboniche, a 3 ATP ciascuna.'),
    ],
)

m(
    'pb20-notte',
    'la cosiddetta fase oscura',
    [k('fase oscura'), k('fase luminosa')],
    'media',
    80,
    [v('h', 2, 24)],
    ['abs(h)'],
    '1',
    '0',
    'Una pianta resta al buio per \\({{h}}\\) ore. Che cosa accade al ciclo di Calvin, chiamato talvolta fase oscura?',
    'Il ciclo usa l’ATP e il NADPH prodotti dalla fase luminosa, e molti dei suoi enzimi, RuBisCO compresa, sono attivati dalla luce: al buio si ferma presto. Il nome «fase oscura» indica soltanto che il ciclo usa la luce in modo indiretto.',
    choices=[
        ('si ferma presto, perché dipende da ATP e NADPH prodotti dalla luce', None),
        ('accelera, perché è la fase che avviene al buio', 'Il ciclo dipende dai prodotti della fase luminosa.'),
        (
            'continua a lungo con l’energia della respirazione',
            'Il ciclo richiede NADPH, e i suoi enzimi sono attivati dalla luce.',
        ),
        ('produce ossigeno al posto della fase luminosa', 'L’ossigeno viene dall’acqua scissa nella fase luminosa.'),
        (
            'consuma la clorofilla come fonte di energia',
            'La clorofilla è un pigmento, e il ciclo lavora con ATP e NADPH.',
        ),
    ],
)

m(
    'pb20-curva',
    'la curva di risposta alla luce',
    [k('curva di risposta')],
    'media',
    100,
    [v('Am', 10, 30), v('K', 100, 500, 20), v('Rd', 0.5, 4.0, 0.5), v('I', 50, 2000, 50)],
    ['max(0,abs(Am*I/(K+I)-Rd)-0.2)', 'max(0,abs(Am*I/(K+I)-Am+Rd)-1)'],
    'Am*I/(K+I)-Rd',
    'risposta-Am*I/(K+I)+Rd',
    'Una foglia segue \\(A=A_\\mathrm{max}I/(K+I)-R_d\\), con \\(A_\\mathrm{max}={{Am}}\\), \\(K={{K}}\\) e \\(R_d={{Rd|1}}\\), tutti in \\(\\mu\\mathrm{mol/(m^2\\,s)}\\). Quanto vale l’assimilazione netta a \\(I={{I}}\\)?',
    'Si ha \\(A={{Am}}\\cdot{{I}}/({{K}}+{{I}})-{{Rd|1}}\\simeq{{risposta|1}}\\ \\mu\\mathrm{mol/(m^2\\,s)}\\). Un valore negativo indica che la foglia, sotto il punto di compensazione, perde carbonio con la respirazione.',
    format='\\({{valore|1}}\\ \\mu\\mathrm{mol/(m^2\\,s)}\\)',
    distractors=[
        ('Am*I/(K+I)', 'Va sottratta la respirazione al buio.'),
        ('Am*I/K-Rd', 'La curva si satura: al denominatore compare \\(K+I\\).'),
        ('Am*I/(K+I)+Rd', 'La respirazione consuma carbonio e si sottrae.'),
        ('Am-Rd', 'Quello è il valore di saturazione, raggiunto soltanto a intensità molto alte.'),
    ],
)

m(
    'pb20-compensazione',
    'il punto di compensazione',
    [k('punto di compensazione')],
    'media',
    90,
    [v('Am', 10, 30), v('K', 100, 500, 20), v('Rd', 0.5, 4.0, 0.5)],
    ['max(0,Rd/Am-0.05)'],
    'K*Rd/(Am-Rd)',
    'risposta-K*Rd/(Am-Rd)',
    'Con \\(A_\\mathrm{max}={{Am}}\\), \\(K={{K}}\\) e \\(R_d={{Rd|1}}\\ \\mu\\mathrm{mol/(m^2\\,s)}\\), a quale intensità fotosintesi e respirazione si equilibrano?',
    'Imponendo \\(A=0\\) si ottiene \\(I_c=KR_d/(A_\\mathrm{max}-R_d)={{K}}\\cdot{{Rd|1}}/{{Am-Rd|1}}\\simeq{{risposta|1}}\\ \\mu\\mathrm{mol/(m^2\\,s)}\\). Una foglia che respira meno compensa con meno luce, come le piante del sottobosco.',
    format='\\({{valore|1}}\\ \\mu\\mathrm{mol/(m^2\\,s)}\\)',
    distractors=[
        ('K*Rd/Am', 'Al denominatore compare \\(A_\\mathrm{max}-R_d\\).'),
        ('K*(Am-Rd)/Rd', 'La formula è \\(KR_d/(A_\\mathrm{max}-R_d)\\).'),
        ('K*Rd/(Am+Rd)', 'Al denominatore la respirazione si sottrae.'),
        ('K/2', 'Metà del massimo lordo e compensazione sono condizioni diverse.'),
    ],
)

m(
    'pb20-saturazione',
    'quanta luce per saturare',
    [k('saturazione luminosa')],
    'alta',
    110,
    [v('Am', 10, 30), v('K', 100, 400, 20), v('Rd', 1, 3), vs('f', [0.5, 0.75, 0.8, 0.9])],
    ['abs(Am-Rd)'],
    'K*(f*(Am-Rd)+Rd)/(Am-f*(Am-Rd)-Rd)',
    'risposta-K*(f*(Am-Rd)+Rd)/(Am-f*(Am-Rd)-Rd)',
    'Con \\(A_\\mathrm{max}={{Am}}\\), \\(K={{K}}\\) e \\(R_d={{Rd}}\\ \\mu\\mathrm{mol/(m^2\\,s)}\\), a quale intensità l’assimilazione netta vale \\({{f}}\\) volte il suo massimo, \\(A_\\mathrm{max}-R_d\\)?',
    'Si impone \\(A_\\mathrm{max}I/(K+I)-R_d={{f}}\\cdot{{Am-Rd}}\\), cioè \\(I=K\\,({{f*(Am-Rd)+Rd|2}})/({{Am-f*(Am-Rd)-Rd|2}})\\simeq{{risposta|0}}\\ \\mu\\mathrm{mol/(m^2\\,s)}\\). La saturazione completa richiede molta luce: oltre un certo punto la RuBisCO più dei fotoni limita la fotosintesi.',
    format='\\({{valore|0}}\\ \\mu\\mathrm{mol/(m^2\\,s)}\\)',
    distractors=[
        ('K*f/(1-f)', 'La respirazione sposta la curva verso il basso.'),
        ('K*f*(Am-Rd)/(Am-f*(Am-Rd))', 'Alla frazione richiesta va aggiunta la respirazione.'),
        ('K*(f*(Am-Rd)+Rd)/Am', 'Al denominatore compare \\(A_\\mathrm{max}\\) meno l’assimilazione lorda.'),
        ('f*2000', 'L’intensità segue dalla curva della foglia.'),
    ],
)

m(
    'pb20-fotoinibizione',
    'troppa luce',
    [k('fotoinibizione')],
    'media',
    80,
    [v('x', 0.50, 0.74, 0.01)],
    ['abs(x)'],
    '1',
    '0',
    'Il rendimento del fotosistema II di una foglia, 0,83 al mattino, scende a \\({{x|2}}\\) a mezzogiorno sotto luce intensa e torna a 0,79 di notte. Che cosa indica?',
    'È una fotoinibizione in gran parte reversibile: l’eccesso di luce assorbita genera specie reattive che danneggiano il fotosistema II più in fretta della riparazione, e di notte la riparazione recupera il danno. Valori sotto 0,75 indicano stress.',
    choices=[
        ('una fotoinibizione in gran parte reversibile', None),
        ('una perdita permanente della clorofilla', 'Il recupero notturno indica un danno in gran parte riparato.'),
        ('un aumento del rendimento a mezzogiorno', 'A mezzogiorno il rendimento scende, e di molto.'),
        ('il punto di compensazione', 'Il punto di compensazione riguarda il bilancio con la respirazione.'),
        ('una carenza di luce', 'Il calo avviene sotto luce intensa.'),
    ],
)

m(
    'pb20-colore',
    'perché le foglie sono verdi',
    [k('clorofilla'), k('spettro di assorbimento')],
    'base',
    70,
    [v('r', 10, 30)],
    ['abs(r)'],
    '1',
    '0',
    'Una foglia riflette circa il \\({{r}}\\%\\) della luce verde e pochi punti percentuali della luce blu e rossa. Che cosa ne determina il colore?',
    'La clorofilla a assorbe fortemente il blu, intorno a 430 nm, e il rosso, intorno a 660-680 nm, e poco il verde, che viene riflesso o trasmesso. Il colore che vediamo è quello che la foglia scarta.',
    choices=[
        ('la clorofilla assorbe blu e rosso e poco il verde', None),
        ('la clorofilla assorbe soprattutto il verde', 'Una foglia che assorbisse il verde apparirebbe porpora.'),
        ('il verde è la luce più utile alla fotosintesi', 'La luce verde è proprio quella usata meno.'),
        ('i carotenoidi assorbono il verde e il rosso', 'I carotenoidi assorbono blu e blu-verde.'),
        ('la foglia emette luce verde', 'La foglia riflette e trasmette la luce che riceve.'),
    ],
)

m(
    'pb20-autunno',
    'i colori d’autunno',
    [k('carotenoide'), k('pigmento')],
    'base',
    70,
    [v('d', 5, 40)],
    ['abs(d)'],
    '1',
    '0',
    'In autunno, nell’arco di \\({{d}}\\) giorni, le foglie di un acero passano dal verde al giallo e all’arancione. Che cosa accade ai pigmenti?',
    'La clorofilla si degrada prima dei carotenoidi. Questi assorbono il blu e il blu-verde e riflettono giallo e arancione, e diventano visibili; nelle foglie attive passano energia alla clorofilla a e la proteggono dall’eccesso di luce.',
    choices=[
        ('la clorofilla si degrada e restano visibili i carotenoidi', None),
        ('la clorofilla diventa gialla', 'Il colore giallo viene da altri pigmenti.'),
        (
            'le foglie producono carotenoidi soltanto in autunno',
            'I carotenoidi erano già presenti, nascosti dalla clorofilla.',
        ),
        ('i carotenoidi assorbono il giallo', 'I carotenoidi riflettono il giallo e assorbono il blu.'),
        ('la fotosintesi accelera', 'Con la clorofilla in degradazione la fotosintesi rallenta.'),
    ],
)

m(
    'pb20-wien',
    'il colore di una stella',
    [k('legge di Wien')],
    'base',
    80,
    [v('T', 2400, 7000, 50)],
    ['abs(T)'],
    '2.898e6/T',
    'risposta-2.898e6/T',
    'Dove cade, in nanometri, il massimo di emissione di energia di una stella di \\({{T}}\\ \\mathrm K\\), con \\(b\\simeq2{,}898\\cdot10^{-3}\\ \\mathrm{m\\,K}\\)?',
    'Per la legge di Wien \\(\\lambda_\\mathrm{max}=b/T\\simeq{{risposta|0}}\\ \\mathrm{nm}\\). Il Sole, a 5772 K, ha il massimo intorno a 500 nm; le nane rosse nel vicino infrarosso.',
    format='\\({{valore|0}}\\ \\mathrm{nm}\\)',
    distractors=[
        ('3.67e6/T', 'Quello è il massimo della distribuzione dei fotoni, con un’altra costante.'),
        ('2.898e6/(T+273)', 'La temperatura è già in kelvin.'),
        ('2.898e6/T/2', 'La legge di Wien dà direttamente il massimo.'),
        ('2.898e6/T+400', 'La legge di Wien è una semplice proporzionalità inversa.'),
    ],
)

m(
    'pb20-temperatura',
    'la temperatura dallo spettro',
    [k('spettro stellare'), k('legge di Wien')],
    'media',
    80,
    [v('L', 400, 1300, 10)],
    ['abs(L)'],
    '2.898e6/L',
    'risposta-2.898e6/L',
    'Lo spettro di una stella ha il massimo di emissione di energia a \\({{L}}\\ \\mathrm{nm}\\). Quale temperatura superficiale indica la legge di Wien, con \\(b\\simeq2{,}898\\cdot10^{-3}\\ \\mathrm{m\\,K}\\)?',
    'Si ha \\(T=b/\\lambda_\\mathrm{max}=2{,}898\\cdot10^{-3}/({{L}}\\cdot10^{-9})\\simeq{{risposta|0}}\\ \\mathrm K\\). Gli spettri reali delle nane rosse hanno bande molecolari profonde, e la stima vale in prima approssimazione.',
    format='\\({{valore|0}}\\ \\mathrm K\\)',
    distractors=[
        ('2.898e6/L-273', 'La legge di Wien dà la temperatura in kelvin.'),
        ('2.898e3/L', 'Un nanometro vale \\(10^{-9}\\ \\mathrm m\\).'),
        ('3.67e6/L', 'Quella costante vale per il massimo dei fotoni.'),
        ('L*5772/500', 'La temperatura è inversamente proporzionale alla lunghezza d’onda.'),
    ],
)

m(
    'pb20-trappist',
    'fotoni utili attorno a una nana rossa',
    [k('spettro stellare'), k('radiazione fotosinteticamente attiva')],
    'alta',
    120,
    [v('S', 0.5, 1.5, 0.05), v('T', 2400, 3600, 100), v('f', 0.8, 4.0, 0.1)],
    ['abs(S)'],
    'S*(f/21.7)*(5772/T)',
    'risposta-S*(f/21.7)*(5772/T)',
    'Un pianeta riceve dalla sua stella, di \\({{T}}\\ \\mathrm K\\), \\({{S|2}}\\) volte l’energia che la Terra riceve dal Sole, di 5772 K. Il \\({{f|1}}\\%\\) dei fotoni stellari cade fra 400 e 700 nm, contro il 21,7% del Sole. Con energia media dei fotoni proporzionale alla temperatura, quale frazione dei fotoni utili della Terra riceve?',
    'Il numero totale di fotoni sta nel rapporto \\({{S|2}}\\cdot5772/{{T}}\\), perché i fotoni di una stella fredda portano meno energia; i fotoni utili nel rapporto \\({{S|2}}\\cdot5772/{{T}}\\cdot{{f|1}}/21{,}7\\simeq{{risposta|3}}\\).',
    format='\\({{valore|3}}\\)',
    distractors=[
        ('S*f/21.7', 'A parità di energia una stella fredda emette più fotoni.'),
        ('f/21.7', 'Conta anche l’energia ricevuta dal pianeta.'),
        ('S*(f/21.7)*(T/5772)', 'Il numero di fotoni è inversamente proporzionale all’energia media di un fotone.'),
        ('S*5772/T', 'Conta la frazione dei fotoni che cade nella banda utile.'),
    ],
    avanzato=True,
)

m(
    'pb20-pigmenti',
    'pigmenti per luce più rossa',
    [k('pigmento'), k('spettro stellare')],
    'media',
    80,
    [v('T', 2500, 3600, 50)],
    ['abs(T)'],
    '1',
    '0',
    'Su un pianeta di una nana rossa di \\({{T}}\\ \\mathrm K\\) la luce in superficie è ricca di rosso lontano, fra 700 e 750 nm. Quale pigmento di organismi terrestri estende in quella banda la fotosintesi ossigenica?',
    'Le clorofille d e f, scoperte in alcuni cianobatteri, assorbono fra circa 700 e 750 nm; la clorofilla f ha il massimo a 706 nm in soluzione. Nel 2021 cianobatteri coltivati sotto luce simulata di nana rossa sono cresciuti e hanno fatto fotosintesi.',
    choices=[
        ('le clorofille d e f di alcuni cianobatteri', None),
        ('la clorofilla b delle piante', 'La clorofilla b assorbe nel blu.'),
        ('i carotenoidi', 'I carotenoidi assorbono blu e blu-verde.'),
        ('le batterioclorofille dei cianobatteri', 'Le batterioclorofille appartengono ai fotosintetici anossigenici.'),
        ('l’emoglobina', 'L’emoglobina trasporta ossigeno.'),
    ],
)

m(
    'pb20-blu',
    'conta il numero dei fotoni',
    [k('rendimento quantico'), k('energia del fotone')],
    'media',
    80,
    [v('n', 10, 200, 10)],
    ['abs(n)'],
    '1',
    '0',
    'Una foglia assorbe \\({{n}}\\) micromoli di fotoni blu di 450 nm; un’altra la stessa quantità di fotoni rossi di 680 nm. Quale produce più ossigeno?',
    'Circa la stessa quantità: ogni fotone assorbito sposta un elettrone, e l’energia in più dei fotoni blu si perde come calore prima di raggiungere i centri di reazione. Per questo la luce utile si misura in moli di fotoni.',
    choices=[
        ('circa la stessa quantità', None),
        ('quella illuminata in blu, perché i fotoni sono più energetici', 'L’energia in eccesso si perde come calore.'),
        ('quella illuminata in rosso, perché assorbe soltanto il rosso', 'La clorofilla assorbe anche il blu.'),
        ('nessuna delle due', 'Entrambe le luci sono assorbite dalla clorofilla.'),
        (
            'quella in blu, con il doppio dell’ossigeno',
            'Il rapporto fra le energie dei fotoni è circa 1,5, e conta comunque il numero dei fotoni.',
        ),
    ],
)

m(
    'pb20-par',
    'il limite dei fotoni',
    [k('radiazione fotosinteticamente attiva')],
    'media',
    90,
    [v('I', 200, 2200, 100), v('a', 70, 95)],
    ['abs(I)'],
    'I*a/100/8',
    'risposta-I*a/100/8',
    'Una foglia riceve \\({{I}}\\ \\mu\\mathrm{mol}\\) di fotoni fotosinteticamente attivi per metro quadrato al secondo e ne assorbe il \\({{a}}\\%\\). Con otto fotoni per molecola di ossigeno, quale sarebbe la produzione massima di ossigeno?',
    'Si ha \\({{I}}\\cdot{{a/100|2}}/8\\simeq{{risposta|1}}\\ \\mu\\mathrm{mol/(m^2\\,s)}\\). Le foglie reali raramente superano 30: in piena luce il limite è il ciclo di Calvin, e la luce in eccesso viene dissipata.',
    format='\\({{valore|1}}\\ \\mu\\mathrm{mol/(m^2\\,s)}\\)',
    distractors=[
        ('I/8', 'Conta soltanto la luce assorbita.'),
        ('I*a/100*8', 'Ogni ossigeno richiede otto fotoni: si divide.'),
        ('I*a/100/4', 'Ogni ossigeno richiede otto fotoni, due per ciascuno dei quattro elettroni.'),
        ('I*a/8', 'La percentuale va divisa per cento.'),
    ],
)

m(
    'pb20-zonafotica',
    'la zona fotica',
    [k('fotosintesi')],
    'alta',
    100,
    [v('kk', 0.03, 0.60, 0.01), vs('p', [1, 0.1, 10])],
    ['abs(kk)'],
    'ln(100/p)/kk',
    'risposta-ln(100/p)/kk',
    'In un mare la luce decresce come \\(I=I_0e^{-kz}\\), con \\(k={{kk|2}}\\ \\mathrm m^{-1}\\). A quale profondità l’intensità vale \\({{p/100}}\\,I_0\\)?',
    'Si impone \\(e^{-kz}={{p/100}}\\), cioè \\(z=\\ln({{100/p}})/k\\simeq{{risposta|1}}\\ \\mathrm m\\). La zona fotica si ferma convenzionalmente all’1%: più in basso la fotosintesi non compensa la respirazione.',
    format='\\({{valore|1}}\\ \\mathrm m\\)',
    distractors=[
        ('log10(100/p)/kk', 'L’esponenziale naturale richiede il logaritmo naturale.'),
        ('ln(100/p)*kk', 'La profondità è inversamente proporzionale al coefficiente.'),
        ('(100/p)/kk', 'Serve il logaritmo del rapporto.'),
        ('1/kk', 'A \\(1/k\\) resta circa il 37% della luce.'),
    ],
    avanzato=True,
)

m(
    'pb20-ndvi',
    'un indice di vegetazione',
    [k('indice di vegetazione')],
    'media',
    90,
    [v('N', 0.20, 0.60, 0.01), v('R', 0.02, 0.30, 0.01)],
    ['max(0,N-R-0.02)'],
    '(N-R)/(N+R)',
    'risposta-(N-R)/(N+R)',
    'Un satellite misura una riflettanza di \\({{N|2}}\\) nel vicino infrarosso e di \\({{R|2}}\\) nel rosso. Quanto vale l’indice \\(\\mathrm{NDVI}=(R_\\mathrm{NIR}-R_\\mathrm{rosso})/(R_\\mathrm{NIR}+R_\\mathrm{rosso})\\)?',
    'Si ha \\(({{N|2}}-{{R|2}})/({{N|2}}+{{R|2}})\\simeq{{risposta|2}}\\). La vegetazione dà valori alti, oltre 0,6, grazie al bordo rosso; il suolo nudo valori vicini a 0,1.',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('(N-R)/N', 'Al denominatore va la somma delle due riflettanze.'),
        ('(R-N)/(N+R)', 'Al numeratore il rosso si sottrae al vicino infrarosso.'),
        ('N-R', 'La differenza va normalizzata con la somma.'),
        ('(N+R)/(N-R)', 'Al numeratore va la differenza, al denominatore la somma.'),
    ],
)

m(
    'pb20-bordo',
    'il bordo rosso',
    [k('bordo rosso'), k('biosegnatura spettrale')],
    'media',
    80,
    [v('r1', 3, 8), v('r2', 35, 55, 5)],
    ['abs(r2-r1)'],
    '1',
    '0',
    'Una regione riflette il \\({{r1}}\\%\\) della luce a 670 nm e il \\({{r2}}\\%\\) a 800 nm. Che cosa ricopre più probabilmente la superficie?',
    'Il salto di riflettanza fra il rosso e il vicino infrarosso è il bordo rosso della vegetazione: la clorofilla assorbe il rosso, e la struttura delle foglie diffonde il vicino infrarosso. Nessun minerale comune lo imita, e la sonda Galileo lo vide sopra i continenti nel 1990.',
    choices=[
        ('vegetazione', None),
        ('acqua', 'L’acqua riflette poco, e ancora meno nel vicino infrarosso.'),
        ('suolo nudo', 'Il suolo ha riflettanze simili nelle due bande.'),
        ('neve fresca', 'La neve riflette molto anche nel rosso.'),
        ('roccia basaltica', 'Le rocce scure riflettono poco in entrambe le bande.'),
    ],
)

m(
    'pb20-galileo',
    'una biofirma di superficie',
    [k('biosegnatura spettrale')],
    'media',
    80,
    [v('p', 1.0, 5.0, 0.2)],
    ['abs(p)'],
    '1',
    '0',
    'Su un pianeta lontano il bordo rosso, mediato su nubi, oceani e deserti, cambierebbe lo spettro di pochi punti, circa il \\({{p|1}}\\%\\). Perché resta una biofirma interessante?',
    'È una delle poche biofirme di superficie conosciute: nessun minerale comune la imita, e completa le biofirme atmosferiche come ossigeno e metano insieme. Attorno a un’altra stella, però, il bordo potrebbe trovarsi a lunghezze d’onda diverse.',
    choices=[
        ('è una biofirma di superficie, complementare a quelle atmosferiche', None),
        ('dimostra da sola la presenza di vita', 'Il segnale è debole e va confrontato con altre prove.'),
        ('si trova sempre esattamente a 700 nm', 'Pigmenti diversi spostano il bordo.'),
        ('è facile da misurare su qualunque pianeta', 'Il segnale integrato è di pochi punti percentuali.'),
        (
            'misura la temperatura della stella',
            'Il bordo dipende dalla vegetazione, e la temperatura stellare dalla legge di Wien.',
        ),
    ],
)

m(
    'pb20-fotosintesi',
    'il bilancio della fotosintesi',
    [k('fotosintesi')],
    'base',
    70,
    [v('n', 2, 60)],
    ['abs(n)'],
    '1',
    '0',
    'Una pianta fissa \\({{n}}\\) moli di anidride carbonica in carboidrati. Da dove viene l’ossigeno che libera?',
    'L’ossigeno viene dall’acqua: il fotosistema II sottrae quattro elettroni a due molecole d’acqua e libera una molecola di ossigeno. Il carbonio e l’ossigeno dell’anidride carbonica finiscono nei carboidrati.',
    choices=[
        ('dall’acqua, scissa nel fotosistema II', None),
        ('dall’anidride carbonica', 'Gli atomi di ossigeno dell’anidride carbonica finiscono nei carboidrati.'),
        ('dal glucosio', 'Il glucosio è un prodotto.'),
        ('dalla clorofilla', 'La clorofilla cede un elettrone e lo recupera dall’acqua.'),
        ('dall’aria assorbita dalle foglie', 'L’ossigeno liberato è prodotto nei tilacoidi.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('biology-20')
