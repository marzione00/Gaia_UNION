# Banca di chemistry-17 «Velocità di reazione» (2.4.0).
# La frazione di urti efficaci e la datazione con il carbonio 14 stanno in approfondimenti: quei modelli sono avanzati.
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('chemistry-17')
k = lambda *p: cerca(C, *p)

B = Banca('chemistry-17', 66, 'Chimica', 'base', 'Velocità di reazione · modelli parametrici')
m = B.modello


def e(x):
    return f'(1-min(1,abs({x})))'


def ciclo(a, i, n):
    return f'(({a})+{i}-{n}*floor((({a})+{i})/{n}))'


def sci(x='valore', d=2):
    return '{{' + f'{x}/pow(10,floor(log10({x})))|{d}' + '}}\\cdot10^{' + '{{' + f'floor(log10({x}))' + '}}' + '}'


m(
    'pc17-stechiometria',
    'velocità e coefficienti',
    [k('velocità di reazione')],
    'base',
    90,
    [v('vO', 0.1, 9.9, 0.2), v('ve', -6, -2)],
    ['abs(vO)'],
    '4*vO',
    'risposta-4*vO',
    'Nella decomposizione \\(2\\,\\mathrm{N_2O_5}\\to4\\,\\mathrm{NO_2}+\\mathrm{O_2}\\) l’ossigeno si forma alla velocità di \\({{vO}}\\cdot10^{{{ve}}}\\ \\mathrm{mol/(L\\,s)}\\). A quale velocità si forma il diossido di azoto?',
    'Per ogni mole di ossigeno si formano quattro moli di diossido: la sua concentrazione cresce quattro volte più in fretta, \\({{risposta}}\\cdot10^{{{ve}}}\\ \\mathrm{mol/(L\\,s)}\\).',
    format='\\({{valore}}\\cdot10^{{{ve}}}\\ \\mathrm{mol/(L\\,s)}\\)',
    distractors=[
        ('vO', 'I coefficienti delle due sostanze sono diversi.'),
        ('2*vO', 'Quella è la velocità con cui scompare il pentossido.'),
        ('vO/4', 'Il diossido si forma più in fretta dell’ossigeno.'),
        ('8*vO', 'Il rapporto fra i coefficienti è quattro.'),
    ],
)

m(
    'pc17-media',
    'velocità media',
    [k('velocità media')],
    'base',
    80,
    [v('c1', 0.5, 2.0, 0.1), v('dc', 0.05, 0.45, 0.05), v('dt', 10, 200, 10)],
    ['max(0,c1-dc)'],
    'dc/dt',
    'risposta*dt-dc',
    'La concentrazione di un reagente scende da \\({{c1}}\\) a \\({{c1-dc}}\\ \\mathrm M\\) in \\({{dt}}\\ \\mathrm s\\). Quanto vale la velocità media in questo intervallo?',
    'La velocità media è \\(-\\Delta[\\mathrm A]/\\Delta t={{dc}}/{{dt}}\\simeq'
    + sci('risposta')
    + '\\ \\mathrm{mol/(L\\,s)}\\); il segno meno la rende positiva.',
    format='\\(' + sci() + '\\ \\mathrm{mol/(L\\,s)}\\)',
    distractors=[
        ('dt/dc', 'Il rapporto è rovesciato.'),
        ('c1/dt', 'Conta la variazione di concentrazione.'),
        ('dc*dt', 'La variazione si divide per il tempo.'),
        ('(c1-dc)/dt', 'Conta la variazione di concentrazione, invece del valore finale.'),
    ],
)

m(
    'pc17-misura',
    'misura della velocità',
    [k('misura della velocità')],
    'base',
    70,
    [v('l', 400, 650, 10), v('ctx', 1, 2)],
    ['abs(l)'],
    '1',
    '0',
    'In una reazione in soluzione soltanto il prodotto è colorato, e assorbe la luce a \\({{l}}\\ \\mathrm{nm}\\) (esempio \\({{ctx}}\\)). Come si segue comodamente la velocità senza fermare la reazione?',
    'L’assorbanza a quella lunghezza d’onda è proporzionale alla concentrazione del prodotto: misurandola nel tempo con uno spettrofotometro si segue la reazione senza disturbarla.',
    choices=[
        ('misurando nel tempo l’assorbanza della soluzione', None),
        ('pesando il recipiente a intervalli regolari', 'In soluzione la massa totale resta la stessa.'),
        ('misurando la temperatura di ebollizione', 'La temperatura di ebollizione non segue la reazione nel tempo.'),
        ('aspettando la fine e misurando il prodotto', 'Così si conosce soltanto il risultato finale.'),
        ('contando le bolle che si formano', 'La reazione non produce gas.'),
    ],
)

m(
    'pc17-fattori',
    'fattori che cambiano la velocità',
    [k('fattori che cambiano')],
    'base',
    70,
    [v('mg', 1, 20), v('c', 1, 6)],
    ['abs(mg)'],
    '1',
    '0',
    'Si fanno reagire \\({{mg}}\\ \\mathrm g\\) di carbonato di calcio con acido cloridrico \\({{c}}\\ \\mathrm M\\), una volta in un pezzo unico, una volta in polvere. Perché la polvere reagisce più in fretta?',
    'La polvere espone all’acido una superficie molto più grande, e il numero di urti fra l’acido e il solido per unità di tempo cresce.',
    choices=[
        ('perché espone all’acido una superficie maggiore', None),
        ('perché la polvere contiene più carbonato', 'La massa è la stessa.'),
        ('perché l’acido diventa più concentrato', 'La concentrazione dell’acido è la stessa.'),
        ('perché la polvere è più calda', 'Le temperature sono uguali.'),
        ('perché la polvere funziona da catalizzatore', 'Il carbonato è un reagente, e si consuma.'),
    ],
)

m(
    'pc17-urti',
    'teoria degli urti',
    [k('teoria degli urti')],
    'base',
    70,
    [v('f', 2, 9), v('ctx', 1, 3)],
    ['abs(f)'],
    '1',
    '0',
    'In un gas ogni molecola subisce circa \\({{f}}\\) miliardi di urti al secondo (esempio \\({{ctx}}\\)), eppure la reazione richiede minuti. Che cosa lo spiega secondo la teoria degli urti?',
    'Sono efficaci soltanto gli urti con energia almeno pari all’energia di attivazione e con l’orientazione adatta: una frazione piccolissima del totale.',
    choices=[
        ('soltanto gli urti abbastanza energetici e ben orientati sono efficaci', None),
        ('le molecole si urtano raramente', 'Gli urti sono miliardi al secondo.'),
        ('ogni urto produce reazione, ma i prodotti si decompongono', 'Gli urti efficaci sono pochi.'),
        (
            'le molecole devono urtarsi almeno mille volte per reagire',
            'Conta l’energia e l’orientazione del singolo urto.',
        ),
        ('gli urti avvengono soltanto con le pareti', 'Le molecole si urtano anche fra loro.'),
    ],
)

m(
    'pc17-efficaci',
    'frazione di urti efficaci',
    [k('teoria degli urti')],
    'alta',
    100,
    [vs('km', [1.5, 2.0, 3.0, 5.0]), v('ke', -8, 3)],
    ['abs(km)'],
    'floor(log10(km*pow(10,ke)/1e11))',
    'risposta-floor(log10(km*pow(10,ke)/1e11))',
    'Se ogni urto fosse efficace, una reazione fra due gas avrebbe costante di velocità di circa \\(10^{11}\\ \\mathrm{L/(mol\\,s)}\\); quella misurata vale \\({{km}}\\cdot10^{{{ke}}}\\ \\mathrm{L/(mol\\,s)}\\). Qual è l’ordine di grandezza della frazione di urti efficaci?',
    'La frazione è il rapporto fra la costante misurata e quella degli urti: \\({{km}}\\cdot10^{{{ke}}}/10^{11}\\), dell’ordine di \\(10^{{{risposta}}}\\).',
    format='\\(10^{{{valore}}}\\)',
    distractors=[
        ('floor(log10(km*pow(10,ke)/1e11))+1', 'Il conto va rifatto con la costante data.'),
        ('floor(log10(km*pow(10,ke)/1e11))-1', 'Il conto va rifatto con la costante data.'),
        ('floor(log10(km*pow(10,ke)*1e11))', 'Si divide per la costante degli urti.'),
        ('floor(log10(km*pow(10,ke)/1e11))+11', 'Si divide per \\(10^{11}\\).'),
    ],
    avanzato=True,
)

m(
    'pc17-legge',
    'legge cinetica',
    [k('legge cinetica')],
    'media',
    100,
    [v('kk', 0.5, 9.5, 0.5), v('a', 0.1, 0.9, 0.1), v('b', 0.1, 0.9, 0.1), v('mm', 0, 2), v('nn', 0, 2)],
    ['abs(mm+nn)', 'abs(a-b)'],
    'kk*pow(a,mm)*pow(b,nn)',
    'risposta-kk*pow(a,mm)*pow(b,nn)',
    'Una reazione segue la legge \\(v=k[\\mathrm A]^{{{mm}}}[\\mathrm B]^{{{nn}}}\\), con \\(k={{kk}}\\) nelle unità opportune. Quanto vale la velocità con \\([\\mathrm A]={{a}}\\ \\mathrm M\\) e \\([\\mathrm B]={{b}}\\ \\mathrm M\\)?',
    'Si sostituisce: \\({{kk}}\\cdot{{a}}^{{{mm}}}\\cdot{{b}}^{{{nn}}}\\simeq'
    + sci('risposta')
    + '\\ \\mathrm{mol/(L\\,s)}\\).',
    format='\\(' + sci() + '\\ \\mathrm{mol/(L\\,s)}\\)',
    distractors=[
        ('kk*a*b', 'Ogni concentrazione va elevata al suo ordine.'),
        ('kk*pow(a,nn)*pow(b,mm)', 'Gli ordini vanno con le loro sostanze.'),
        ('kk*(mm*a+nn*b)', 'Le concentrazioni si elevano agli ordini e si moltiplicano.'),
        ('pow(a,mm)*pow(b,nn)', 'Manca la costante di velocità.'),
    ],
)

m(
    'pc17-costante',
    'costante di velocità',
    [k('costante di velocità')],
    'media',
    100,
    [v('vv', 1.0, 9.0, 0.5), v('ve', -6, -3), v('a', 0.1, 0.5, 0.1), vs('mm', [2, 3])],
    ['abs(vv)'],
    'vv*pow(10,ve)/pow(a,mm)',
    'risposta*pow(a,mm)-vv*pow(10,ve)',
    'Una reazione è di ordine \\({{mm}}\\) rispetto al solo reagente A. Con \\([\\mathrm A]={{a}}\\ \\mathrm M\\) la velocità vale \\({{vv}}\\cdot10^{{{ve}}}\\ \\mathrm{mol/(L\\,s)}\\). Quanto vale la costante di velocità?',
    'Da \\(v=k[\\mathrm A]^{{{mm}}}\\) si ricava \\(k=v/[\\mathrm A]^{{{mm}}}\\simeq'
    + sci('risposta')
    + '\\) nelle unità che rendono la velocità in \\(\\mathrm{mol/(L\\,s)}\\).',
    format='\\(' + sci() + '\\)',
    distractors=[
        ('vv*pow(10,ve)*pow(a,mm)', 'La velocità si divide per la concentrazione elevata all’ordine.'),
        ('vv*pow(10,ve)/a', 'La concentrazione va elevata all’ordine.'),
        ('vv*pow(10,ve)/pow(a,mm+1)', 'L’esponente è l’ordine della reazione.'),
        ('vv*pow(10,ve)', 'Quella è la velocità.'),
    ],
)

OC = 'L’ordine complessivo è la somma degli esponenti della legge cinetica.'
m(
    'pc17-ordine',
    'ordine di reazione',
    [k('ordine di reazione')],
    'base',
    80,
    [v('mm', 1, 3), v('nn', 1, 3), v('ctx', 1, 5)],
    ['abs(mm+nn)'],
    'mm+nn',
    'risposta-mm-nn',
    'Una reazione ha legge cinetica \\(v=k[\\mathrm A]^{{{mm}}}[\\mathrm B]^{{{nn}}}\\) (esempio \\({{ctx}}\\)). Qual è il suo ordine complessivo?',
    'L’ordine complessivo è la somma degli ordini rispetto ai singoli reagenti: \\({{mm}}+{{nn}}={{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        (f'1+{ciclo("mm+nn-1", 1, 7)}', OC),
        (f'1+{ciclo("mm+nn-1", 2, 7)}', OC),
        (f'1+{ciclo("mm+nn-1", 3, 7)}', OC),
        (f'1+{ciclo("mm+nn-1", 4, 7)}', OC),
    ],
)

OR = 'Il rapporto delle velocità è il rapporto delle concentrazioni elevato all’ordine.'
m(
    'pc17-iniziali',
    'metodo delle velocità iniziali',
    [k('velocità iniziali')],
    'media',
    100,
    [vs('f', [2, 3, 4]), v('mm', 0, 3), v('ctx', 1, 2)],
    ['abs(f)'],
    'mm',
    'risposta-mm',
    'In due esperimenti la concentrazione iniziale di un reagente cambia di un fattore \\({{f}}\\), le altre restano uguali, e la velocità iniziale cambia di un fattore \\({{pow(f,mm)}}\\) (esempio \\({{ctx}}\\)). Qual è l’ordine rispetto a quel reagente?',
    'Il rapporto delle velocità vale \\({{f}}^m={{pow(f,mm)}}\\), quindi \\(m={{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[(ciclo('mm', 1, 5), OR), (ciclo('mm', 2, 5), OR), (ciclo('mm', 3, 5), OR), (ciclo('mm', 4, 5), OR)],
)

m(
    'pc17-zero',
    'ordine zero',
    [k('ordine zero')],
    'base',
    90,
    [v('c0', 0.6, 1.6, 0.1), v('c', 0.0, 0.5, 0.1), vs('kk', [0.1, 0.12, 0.15, 0.2])],
    ['max(0,c0-c-0.05)'],
    '(c0-c)/kk',
    'risposta*kk-c0+c',
    'L’alcol nel sangue si elimina con una cinetica di ordine zero, a \\({{kk}}\\ \\mathrm{g/L}\\) all’ora. Quanto tempo serve per passare da \\({{c0}}\\) a \\({{c}}\\ \\mathrm{g/L}\\)?',
    'Con ordine zero la concentrazione scende di una quantità costante ogni ora: \\(t=({{c0}}-{{c}})/{{kk}}\\simeq{{risposta|1}}\\ \\mathrm h\\). Acqua o caffè non accelerano l’enzima saturo.',
    format='\\({{valore|1}}\\ \\mathrm h\\)',
    distractors=[
        ('c0/kk', 'Si conta la sola diminuzione, fino alla concentrazione finale.'),
        ('(c0-c)*kk', 'La diminuzione si divide per la velocità.'),
        ('0.693/kk', 'Il tempo di dimezzamento costante vale per il primo ordine.'),
        ('ln(c0/c)/kk', 'Il logaritmo compare nel primo ordine.'),
    ],
)

m(
    'pc17-primo',
    'primo ordine',
    [k('primo ordine')],
    'media',
    110,
    [v('c0', 0.1, 1.0, 0.1), vs('kk', [0.001, 0.002, 0.003, 0.005, 0.01, 0.02]), v('t', 50, 600, 50)],
    ['abs(c0)'],
    'c0*exp(-kk*t)',
    'risposta-c0*exp(-kk*t)',
    'Una reazione del primo ordine ha \\(k={{kk}}\\ \\mathrm{s^{-1}}\\). Quale concentrazione di reagente resta dopo \\({{t}}\\ \\mathrm s\\), partendo da \\({{c0}}\\ \\mathrm M\\)?',
    'La legge integrata dà \\([\\mathrm A]=[\\mathrm A]_0e^{-kt}={{c0}}\\cdot e^{-{{kk*t}}}\\simeq{{risposta|3}}\\ \\mathrm M\\).',
    format='\\({{valore|3}}\\ \\mathrm M\\)',
    distractors=[
        ('c0/(1+kk*t)', 'Quella forma viene dalla legge integrata del secondo ordine.'),
        ('c0*exp(-kk*t/2)', 'L’esponente è \\(-kt\\).'),
        ('c0*kk*t', 'La concentrazione diminuisce in modo esponenziale.'),
        ('c0*(1-exp(-kk*t))', 'Quella è la parte che ha reagito.'),
    ],
)

m(
    'pc17-dimezzamento',
    'tempo di dimezzamento',
    [k('tempo di dimezzamento')],
    'media',
    90,
    [vs('th', [2, 5, 6, 8, 10, 12, 20, 30]), v('n', 1, 6), v('m0', 10, 100, 10)],
    ['abs(m0)'],
    'm0/pow(2,n)',
    'risposta*pow(2,n)-m0',
    'Un radiofarmaco decade con tempo di dimezzamento di \\({{th}}\\ \\mathrm h\\). Se ne iniettano \\({{m0}}\\ \\mathrm{\\mu g}\\); quanto ne resta dopo \\({{n*th}}\\ \\mathrm h\\)?',
    'Sono passati \\({{n}}\\) tempi di dimezzamento, e ognuno dimezza ciò che resta: \\({{m0}}/2^{{{n}}}\\simeq{{risposta|3}}\\ \\mathrm{\\mu g}\\).',
    format='\\({{valore|3}}\\ \\mathrm{\\mu g}\\)',
    distractors=[
        ('m0/(2*n)', 'Ogni tempo di dimezzamento dimezza di nuovo: \\(2^n\\).'),
        ('max(0,m0-m0*n/2)', 'Il decadimento procede per dimezzamenti successivi.'),
        ('m0/pow(2,n-1)', 'I tempi di dimezzamento trascorsi sono \\({{n}}\\).'),
        ('m0/pow(2,n+1)', 'I tempi di dimezzamento trascorsi sono \\({{n}}\\).'),
    ],
)

m(
    'pc17-dimezzamento-k',
    'tempo di dimezzamento',
    [k('tempo di dimezzamento'), k('primo ordine')],
    'media',
    90,
    [v('kk', 1.0, 9.5, 0.5), v('ke', -5, -2)],
    ['abs(kk)'],
    'ln(2)/(kk*pow(10,ke))',
    'risposta*kk*pow(10,ke)-ln(2)',
    'Una reazione del primo ordine ha costante di velocità \\({{kk}}\\cdot10^{{{ke}}}\\ \\mathrm{s^{-1}}\\). Quanto vale il tempo di dimezzamento?',
    'Per il primo ordine \\(t_{1/2}=\\ln2/k\\), indipendente dalla concentrazione: circa '
    + '\\('
    + sci('risposta')
    + '\\ \\mathrm s\\).',
    format='\\(' + sci() + '\\ \\mathrm s\\)',
    distractors=[
        ('1/(kk*pow(10,ke))', 'Il tempo di dimezzamento è \\(\\ln2/k\\).'),
        ('ln(2)*kk*pow(10,ke)', 'Si divide per la costante.'),
        ('0.5/(kk*pow(10,ke))', 'Il tempo di dimezzamento è \\(\\ln2/k\\).'),
        ('2/(kk*pow(10,ke))', 'Il tempo di dimezzamento è \\(\\ln2/k\\).'),
    ],
)

m(
    'pc17-carbonio',
    'datazione con il carbonio 14',
    [k('tempo di dimezzamento')],
    'alta',
    120,
    [v('f', 2, 98, 2)],
    ['abs(f-50)'],
    '5730*ln(100/f)/ln(2)',
    'risposta-5730*ln(100/f)/ln(2)',
    'Un reperto contiene il \\({{f}}\\%\\) del carbonio 14 di un organismo vivente. Quanti anni ha, con un tempo di dimezzamento di \\(5730\\) anni?',
    'Dal primo ordine, \\(t=\\dfrac{t_{1/2}}{\\ln2}\\ln\\dfrac{N_0}{N}=\\dfrac{5730}{\\ln2}\\ln\\dfrac{100}{{{f}}}\\simeq{{risposta|0}}\\) anni.',
    format='\\({{valore|0}}\\) anni',
    distractors=[
        ('5730*(100-f)/50', 'Il decadimento è esponenziale: la frazione rimasta va trattata con il logaritmo.'),
        ('5730*ln(f/100)/ln(2)', 'Il rapporto nel logaritmo è iniziale diviso finale.'),
        ('5730*ln(100/f)', 'Il logaritmo va diviso per \\(\\ln2\\).'),
        ('5730*100/f', 'Il decadimento è esponenziale.'),
    ],
    avanzato=True,
)

m(
    'pc17-secondo',
    'secondo ordine',
    [k('secondo ordine')],
    'media',
    110,
    [v('c0', 0.1, 1.0, 0.1), v('kk', 0.1, 2.0, 0.1), v('t', 1, 30)],
    ['abs(c0)'],
    '1/(1/c0+kk*t)',
    'risposta-1/(1/c0+kk*t)',
    'Una reazione del secondo ordine in un reagente ha \\(k={{kk}}\\ \\mathrm{L/(mol\\,s)}\\). Partendo da \\({{c0}}\\ \\mathrm M\\), quale concentrazione resta dopo \\({{t}}\\ \\mathrm s\\)?',
    'La legge integrata è \\(1/[\\mathrm A]=1/[\\mathrm A]_0+kt={{1/c0|2}}+{{kk*t}}\\), da cui \\([\\mathrm A]\\simeq{{risposta|3}}\\ \\mathrm M\\).',
    format='\\({{valore|3}}\\ \\mathrm M\\)',
    distractors=[
        ('c0*exp(-kk*t)', 'L’andamento esponenziale vale per il primo ordine.'),
        ('1/(1/c0+kk*t/2)', 'Nella legge integrata il termine è \\(kt\\), senza fattori.'),
        ('1/c0+kk*t', 'Quello è l’inverso della concentrazione.'),
        ('c0/(1+kk*t)', 'Nella legge integrata compare \\(k[\\mathrm A]_0t\\).'),
    ],
)

EL = 'Per un passaggio elementare gli ordini coincidono con il numero di molecole che si urtano.'
m(
    'pc17-elementare',
    'passaggi elementari e meccanismo',
    [k('meccanismo')],
    'media',
    90,
    [v('a', 1, 3), v('b', 0, 2), v('ctx', 1, 5)],
    ['max(0,1.5-abs(a+b-2.5))'],
    'a+b',
    'risposta-a-b',
    'In un passaggio elementare di un meccanismo (esempio \\({{ctx}}\\)) si urtano insieme molecole di A, \\({{a}}\\), e molecole di B, \\({{b}}\\). Qual è l’ordine complessivo della sua legge cinetica?',
    'Per un passaggio elementare gli ordini coincidono con il numero di molecole che si urtano: la legge è \\(v=k[\\mathrm A]^{{{a}}}[\\mathrm B]^{{{b}}}\\), di ordine \\({{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        (f'1+{ciclo("a+b-1", 1, 5)}', EL),
        (f'1+{ciclo("a+b-1", 2, 5)}', EL),
        (f'1+{ciclo("a+b-1", 3, 5)}', EL),
        (f'1+{ciclo("a+b-1", 4, 5)}', EL),
    ],
)

m(
    'pc17-grafici',
    'riconoscere l’ordine dai grafici',
    [k('ordine dai grafici')],
    'media',
    80,
    [v('kk', 1.0, 9.0, 0.5), v('ke', -4, -1)],
    ['abs(kk)'],
    '1',
    '0',
    'Riportando il logaritmo naturale della concentrazione di un reagente in funzione del tempo si ottiene una retta di pendenza \\(-{{kk}}\\cdot10^{{{ke}}}\\ \\mathrm{s^{-1}}\\). Di che ordine è la reazione?',
    'Per il primo ordine \\(\\ln[\\mathrm A]=\\ln[\\mathrm A]_0-kt\\): il logaritmo è lineare nel tempo, con pendenza \\(-k\\).',
    choices=[
        ('primo ordine, con \\(k={{kk}}\\cdot10^{{{ke}}}\\ \\mathrm{s^{-1}}\\)', None),
        ('ordine zero, perché il grafico è una retta', 'Con ordine zero è lineare la concentrazione stessa.'),
        ('secondo ordine', 'Con il secondo ordine è lineare l’inverso della concentrazione.'),
        (
            'primo ordine, con \\(k=-{{kk}}\\cdot10^{{{ke}}}\\ \\mathrm{s^{-1}}\\)',
            'La costante di velocità è positiva: la pendenza vale \\(-k\\).',
        ),
        (
            'ordine zero, con \\(k={{kk}}\\cdot10^{{{ke}}}\\ \\mathrm{mol/(L\\,s)}\\)',
            'Con ordine zero è lineare la concentrazione stessa.',
        ),
    ],
)

m(
    'pc17-ordini',
    'ordini di grandezza',
    [k('ordini di grandezza'), k('tempo di dimezzamento')],
    'media',
    100,
    [v('n', 1, 30), vs('th', [2, 5, 10, 30, 60])],
    ['abs(n)'],
    'floor(log10(pow(2,n)))',
    'risposta-floor(log10(pow(2,n)))',
    'Una sostanza decade con il primo ordine. Dopo \\({{n}}\\) tempi di dimezzamento, di \\({{th}}\\) minuti ciascuno, di quante volte si è ridotta la sua quantità, in ordine di grandezza?',
    'Ogni tempo di dimezzamento dimezza la quantità: il fattore è \\(2^{{{n}}}\\), dell’ordine di \\(10^{{{risposta}}}\\).',
    format='\\(10^{{{valore}}}\\)',
    distractors=[
        ('floor(log10(pow(2,n)))+1', 'Il conto va rifatto: \\(2^{10}\\) vale circa mille.'),
        ('floor(log10(pow(2,n)))-1', 'Il conto va rifatto: \\(2^{10}\\) vale circa mille.'),
        ('floor(log10(2*n))', 'I dimezzamenti si moltiplicano: \\(2^n\\).'),
        ('floor(log10(pow(2,n)))+2', 'Il conto va rifatto: \\(2^{10}\\) vale circa mille.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('chemistry-17')
