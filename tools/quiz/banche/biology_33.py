# Banca di biology-33 «Biofirme e falsi positivi» (2.6.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('biology-33')
k = lambda *p: cerca(C, *p)
B = Banca('biology-33', 107, 'Biologia', 'base', 'Biofirme e falsi positivi · modelli parametrici')
m = B.modello


def sci(x, d=2):
    return '{{' + f'{x}/pow(10,floor(log10({x})))|{d}' + '}}\\cdot10^{' + '{{' + f'floor(log10({x}))' + '}}' + '}'


m(
    'pb33-flusso',
    'quanto deve produrre la sorgente',
    [k('bilancio stazionario'), k('tempo di vita')],
    'base',
    80,
    [v('c', 0.1, 50.0, 0.1), v('tau', 1, 3000)],
    ['abs(c)'],
    'c/tau',
    'risposta/(c/tau)-1',
    'Un gas ha abbondanza di \\({{c|1}}\\) ppm e tempo di vita di \\({{tau}}\\) anni. Quale flusso, in ppm all’anno, deve fornire una sorgente per mantenerlo in stato stazionario?',
    'Nello stato stazionario la produzione bilancia la distruzione: \\(F=c/\\tau={{c|1}}/{{tau}}\\simeq'
    + sci('risposta')
    + '\\) ppm all’anno. Per il metano terrestre, 1,95 ppm e 9,1 anni, circa 0,21 ppm all’anno.',
    format='\\(' + sci('valore') + '\\) ppm/anno',
    distractors=[
        ('c*tau', 'Il flusso è l’abbondanza divisa per il tempo di vita.'),
        ('tau/c', 'Il flusso è l’abbondanza divisa per il tempo di vita.'),
        ('c/tau*1000', 'Quel valore è in parti per miliardo all’anno.'),
        ('c*ln(2)/tau', 'Il tempo di vita è definito dal fattore \\(\\mathrm e\\), e il bilancio è \\(F=c/\\tau\\).'),
    ],
)

m(
    'pb33-tonnellate',
    'dalle ppm alle tonnellate',
    [k('bilancio stazionario')],
    'media',
    90,
    [v('F', 0.001, 1.000, 0.001), vs('Mm', [16, 17, 28, 30, 32, 34, 44, 62])],
    ['abs(F)'],
    'F*178*Mm',
    'risposta/(F*178*Mm)-1',
    'L’atmosfera terrestre contiene circa \\(1{,}78\\cdot10^{20}\\) moli di gas. A quanti milioni di tonnellate all’anno corrisponde un flusso di \\({{F|3}}\\) ppm all’anno di un gas con massa molare \\({{Mm}}\\ \\mathrm{g/mol}\\)?',
    'Si producono \\({{F|3}}\\cdot10^{-6}\\cdot1{,}78\\cdot10^{20}\\simeq'
    + sci('F*1.78e14')
    + '\\) moli all’anno, cioè \\('
    + sci('F*1.78e14*Mm')
    + '\\ \\mathrm g\\), circa \\('
    + sci('risposta')
    + '\\) milioni di tonnellate. Per il metano, 0,214 ppm all’anno danno circa 610 milioni di tonnellate.',
    format='\\(' + sci('valore') + '\\ \\mathrm{Mt}\\)',
    distractors=[
        ('F*178', 'Le moli vanno moltiplicate per la massa molare.'),
        ('F*178*Mm*1e6', 'Quel valore è in tonnellate.'),
        (
            'F*1.78e20*Mm',
            'Una parte per milione vale \\(10^{-6}\\), e il risultato va espresso in milioni di tonnellate.',
        ),
        ('F*178/Mm', 'La massa è il numero di moli per la massa molare.'),
    ],
)

m(
    'pb33-due-atmosfere',
    'stessa abbondanza, sorgenti diverse',
    [k('tempo di vita'), k('bilancio stazionario')],
    'base',
    80,
    [v('t1', 5.0, 20.0, 0.5), v('t2', 100, 5000, 100)],
    ['abs(t1)'],
    't2/t1',
    'risposta-t2/t1',
    'Su un pianeta ricco di ossigeno il metano ha un tempo di vita di \\({{t1|1}}\\) anni; su un altro, senza ossigeno, di \\({{t2}}\\) anni. Per mantenere la stessa abbondanza, quante volte più piccola può essere la sorgente sul secondo pianeta?',
    'Con \\(F=c/\\tau\\) e la stessa abbondanza il rapporto fra i flussi è \\({{t2}}/{{t1|1}}\\simeq{{risposta|0}}\\). Senza un modello del tempo di vita, la stessa abbondanza può indicare una biosfera intensa o una piccola sorgente geologica.',
    format='\\({{valore|0}}\\)',
    distractors=[
        ('t2-t1', 'Il flusso è inversamente proporzionale al tempo di vita.'),
        ('sqrt(t2/t1)', 'Il flusso è inversamente proporzionale al tempo di vita.'),
        ('pow(t2/t1,2)', 'Il flusso è inversamente proporzionale al tempo di vita.'),
        ('t2/t1/2', 'Il rapporto fra i flussi è il rapporto fra i tempi di vita.'),
    ],
)

m(
    'pb33-accensione',
    'quanto tempo per arrivare allo stato stazionario',
    [k('bilancio stazionario'), k('tempo di vita')],
    'media',
    90,
    [v('tau', 1.0, 500.0, 0.5), vs('p', [0.63, 0.75, 0.8, 0.9, 0.95, 0.99])],
    ['abs(tau)'],
    'tau*ln(1/(1-p))',
    'risposta-tau*ln(1/(1-p))',
    'Una sorgente costante si accende al tempo zero, e il gas ha tempo di vita di \\({{tau|1}}\\) anni; l’abbondanza cresce come \\(c(t)=F\\tau(1-\\mathrm e^{-t/\\tau})\\). Dopo quanto tempo l’abbondanza arriva a una frazione \\({{p|2}}\\) del valore stazionario?',
    'Si richiede \\(\\mathrm e^{-t/\\tau}={{1-p|2}}\\), cioè \\(t=\\tau\\ln(1/{{1-p|2}})\\simeq{{risposta|1}}\\) anni. Per il metano, con 9,1 anni, il 90% si raggiunge in circa 21 anni.',
    format='\\({{valore|1}}\\) anni',
    distractors=[
        ('tau*p', 'La crescita è esponenziale.'),
        ('tau*log10(1/(1-p))', 'Serve il logaritmo naturale.'),
        ('tau/(1-p)', 'Va risolta \\(\\mathrm e^{-t/\\tau}=1-p\\).'),
        ('tau*ln(1/p)', 'Va risolta \\(\\mathrm e^{-t/\\tau}=1-p\\).'),
    ],
)

m(
    'pb33-costante',
    'quanto è spinta una reazione',
    [k('disequilibrio chimico')],
    'alta',
    110,
    [v('G', 100, 900, 10), v('T', 250, 800, 10)],
    ['max(0,abs(T-298)-15)'],
    'G*1000/(8.314*T*ln(10))',
    'risposta-G*1000/(8.314*T*ln(10))',
    'Una reazione fra gas atmosferici ha \\(\\Delta_rG^\\circ=-{{G}}\\ \\mathrm{kJ/mol}\\). Con \\(\\ln K=-\\Delta_rG^\\circ/(RT)\\) e \\(R=8{,}314\\ \\mathrm{J/(mol\\,K)}\\), quanto vale \\(\\log_{10}K\\) a \\({{T}}\\ \\mathrm K\\)?',
    'Si ha \\(\\ln K={{G}}\\,000/(8{,}314\\cdot{{T}})\\simeq{{G*1000/(8.314*T)|1}}\\), e dividendo per \\(\\ln10\\) \\(\\log_{10}K\\simeq{{risposta|1}}\\). Per la combustione del metano a 288 K l’equilibrio lascerebbe meno di una molecola di metano in tutta l’atmosfera.',
    format='\\({{valore|1}}\\)',
    distractors=[
        ('G*1000/(8.314*T)', 'Quello è il logaritmo naturale.'),
        ('G*1000/(0.08206*T*ln(10))', 'Con l’energia in joule va usata \\(R=8{,}314\\ \\mathrm{J/(mol\\,K)}\\).'),
        ('G*1000/(8.314*298*ln(10))', 'Va usata la temperatura data.'),
        ('G*1000/(8.314*T*ln(10))/2', 'Il logaritmo decimale è \\(\\ln K/\\ln10\\).'),
    ],
    avanzato=True,
)

m(
    'pb33-ordini',
    'quanti ordini di grandezza',
    [k('disequilibrio chimico'), k('biofirma gassosa')],
    'media',
    90,
    [v('c', 0.1, 100.0, 0.1), v('L', -160, -20)],
    ['abs(c)'],
    'log10(c*1e-6)-L',
    'risposta-(log10(c*1e-6)-L)',
    'Un modello all’equilibrio chimico prevede per un gas una pressione parziale di \\(10^{ {{L}} }\\) bar; in un’atmosfera di circa 1 bar se ne misurano \\({{c|1}}\\) ppm. Di quanti ordini di grandezza l’abbondanza osservata supera quella di equilibrio?',
    'L’abbondanza osservata è \\({{c|1}}\\cdot10^{-6}\\) bar, cioè \\(10^{ {{log10(c*1e-6)|2}} }\\) bar: supera quella di equilibrio di circa \\({{risposta|1}}\\) ordini di grandezza. Per il metano terrestre la differenza supera centoquaranta ordini.',
    format='\\({{valore|1}}\\)',
    distractors=[
        ('log10(c)-L', 'Le ppm vanno convertite in bar, con un fattore \\(10^{-6}\\).'),
        ('-L-log10(c*1e-6)', 'Va fatta la differenza fra il logaritmo osservato e quello di equilibrio.'),
        ('ln(c*1e-6)-L', 'Gli ordini di grandezza si contano con il logaritmo decimale.'),
        ('(log10(c*1e-6)-L)*ln(10)', 'Gli ordini di grandezza si contano in base dieci.'),
    ],
)

m(
    'pb33-bayes',
    'quanto pesa un indizio',
    [k('teorema di Bayes'), k('probabilità a priori')],
    'media',
    110,
    [v('p', 0.001, 0.200, 0.001), v('a', 0.50, 0.99, 0.01), v('b', 0.01, 0.50, 0.01)],
    ['max(0,a-b-0.05)'],
    '100*a*p/(a*p+b*(1-p))',
    'risposta-100*a*p/(a*p+b*(1-p))',
    'La probabilità a priori che un pianeta sia abitato vale \\({{p|3}}\\). Un indizio si osserva con probabilità \\({{a|2}}\\) se il pianeta è abitato e \\({{b|2}}\\) se non lo è. Con il teorema di Bayes, quale probabilità a posteriori ha l’ipotesi della vita?',
    'Si ha \\(P(V\\mid D)={{a|2}}\\cdot{{p|3}}/({{a|2}}\\cdot{{p|3}}+{{b|2}}\\cdot{{1-p|3}})\\simeq{{risposta|2}}\\%\\). Con una probabilità a priori bassa, un solo indizio lascia la fiducia ancora bassa.',
    format='\\({{valore|2}}\\%\\)',
    distractors=[
        ('100*a', 'Quella è la probabilità dell’indizio se il pianeta è abitato.'),
        ('100*a*p', 'Va divisa per la probabilità totale di osservare l’indizio.'),
        ('100*p', 'L’indizio cambia la probabilità a priori.'),
        ('100*(1-b)', 'Quella è la probabilità di non osservare l’indizio senza vita.'),
    ],
)

m(
    'pb33-indizi',
    'più indizi indipendenti',
    [k('rapporto di verosimiglianza'), k('teorema di Bayes')],
    'alta',
    120,
    [v('p0', 0.001, 0.100, 0.001), v('L', 2, 100), vs('n', [2, 3])],
    ['max(0,0.95-p0/(1-p0)*pow(L,n)/(1+p0/(1-p0)*pow(L,n)))', 'max(0,p0/(1-p0)*pow(L,n)/(1+p0/(1-p0)*pow(L,n))-0.01)'],
    '100*p0/(1-p0)*pow(L,n)/(1+p0/(1-p0)*pow(L,n))',
    'risposta-100*p0/(1-p0)*pow(L,n)/(1+p0/(1-p0)*pow(L,n))',
    'La probabilità a priori che un pianeta sia abitato vale \\({{p0|3}}\\). Si osservano \\({{n}}\\) indizi indipendenti, ciascuno con rapporto di verosimiglianza \\({{L}}\\). Quale probabilità a posteriori ha l’ipotesi della vita?',
    'Il rapporto a priori \\({{p0|3}}/{{1-p0|3}}\\) va moltiplicato per \\({{L}}^{ {{n}} }\\): diventa \\('
    + sci('p0/(1-p0)*pow(L,n)')
    + '\\), e la probabilità \\(O/(1+O)\\simeq{{risposta|1}}\\%\\). Due bande dello stesso gas contano come un solo indizio.',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('100*p0/(1-p0)*L*n/(1+p0/(1-p0)*L*n)', 'Gli indizi indipendenti moltiplicano i rapporti di verosimiglianza.'),
        ('100*p0/(1-p0)*L/(1+p0/(1-p0)*L)', 'Indizi indipendenti contano tutti.'),
        (
            '100*p0*pow(L,n)',
            'Il rapporto di verosimiglianza moltiplica il rapporto fra le probabilità, diverso dalla probabilità.',
        ),
        ('100*p0', 'Gli indizi cambiano la probabilità a priori.'),
    ],
    avanzato=True,
)

m(
    'pb33-altrove',
    'cercare in molti posti',
    [k('teorema di Bayes')],
    'media',
    100,
    [v('n', 2, 60), vs('q', [0.0027, 0.01, 0.0455, 0.05])],
    ['max(0,n*q-0.12)'],
    '100*(1-pow(1-q,n))',
    'risposta-100*(1-pow(1-q,n))',
    'In uno spettro si cercano \\({{n}}\\) molecole diverse; ciascuna ha, per puro caso, una probabilità \\({{q}}\\) di dare un segnale apparente. Qual è la probabilità che almeno una lo dia?',
    'La probabilità che nessuna lo dia è \\((1-{{q}})^{ {{n}} }\\), quindi almeno una con probabilità \\(1-{{pow(1-q,n)|3}}\\simeq{{risposta|1}}\\%\\). È l’effetto della ricerca altrove: per questo i fisici chiedono cinque deviazioni standard.',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('100*n*q', 'Le probabilità di eventi non esclusivi si combinano con il complemento.'),
        ('100*q', 'Si cercano molte molecole.'),
        ('100*pow(1-q,n)', 'Quella è la probabilità che nessuna dia il segnale.'),
        ('100/n', 'La probabilità dipende da quella di ciascuna molecola.'),
    ],
)

m(
    'pb33-dimeri',
    'coppie di molecole in collisione',
    [k('dimero'), k('falso positivo')],
    'base',
    80,
    [v('p', 0.5, 100.0, 0.5)],
    ['abs(p)'],
    'pow(p/0.21,2)',
    'risposta/pow(p/0.21,2)-1',
    'L’assorbimento dei dimeri O₂-O₂ è proporzionale al quadrato della pressione dell’ossigeno. Di quante volte è più intenso su un pianeta con \\({{p|1}}\\) bar di ossigeno rispetto alla Terra, con 0,21 bar?',
    'Il rapporto è \\(({{p|1}}/0{,}21)^2\\simeq'
    + sci('risposta')
    + '\\). Bande dei dimeri così intense indicano molto più ossigeno di quanto la fotosintesi ne mantenga, e fanno pensare a un’origine senza vita.',
    format='\\(' + sci('valore') + '\\)',
    distractors=[
        ('p/0.21', 'L’assorbimento va con il quadrato della pressione.'),
        ('pow(p/0.21,4)', 'L’assorbimento va con il quadrato della pressione.'),
        ('pow(p,2)', 'Va fatto il rapporto con la pressione terrestre.'),
        ('sqrt(p/0.21)', 'L’assorbimento va con il quadrato della pressione.'),
    ],
)

m(
    'pb33-perdita',
    'ossigeno senza vita',
    [k('falso positivo'), k('fotochimica')],
    'base',
    80,
    [v('r', 1.0, 10.0, 0.5), v('t', 10, 500, 10)],
    ['abs(r)'],
    'r*t/0.21',
    'risposta/(r*t/0.21)-1',
    'Durante un effetto serra incontrollato, la luce ultravioletta scinde il vapore acqueo e l’idrogeno sfugge: l’ossigeno si accumula al ritmo di \\({{r|1}}\\) bar per milione di anni, per \\({{t}}\\) milioni di anni. Quante volte la pressione di ossigeno terrestre, 0,21 bar, si accumula?',
    'Si accumulano \\({{r|1}}\\cdot{{t}}={{r*t|0}}\\) bar, circa \\('
    + sci('risposta')
    + '\\) volte la pressione terrestre. Un pianeta di una nana rossa può così avere un’atmosfera di ossigeno senza alcuna vita.',
    format='\\(' + sci('valore') + '\\)',
    distractors=[
        ('r*t', 'Quella è la pressione accumulata, in bar.'),
        ('r*t*0.21', 'Va fatto il rapporto con la pressione terrestre.'),
        ('r*t/0.21/1000', 'Il ritmo è per milione di anni e la durata in milioni di anni.'),
        ('r/0.21', 'L’ossigeno si accumula per tutta la durata.'),
    ],
)

m(
    'pb33-rinnovo',
    'quanto dura l’ossigeno dell’aria',
    [k('fotosintesi ossigenica')],
    'media',
    100,
    [v('N', 20, 200, 5), v('x', 0.05, 0.30, 0.01)],
    ['abs(N)'],
    'x*1.78e20/(N*1e15/12)',
    'risposta/(x*1.78e20/(N*1e15/12))-1',
    'Un pianeta ha un’atmosfera di \\(1{,}78\\cdot10^{20}\\) moli, con una frazione \\({{x|2}}\\) di ossigeno. La fotosintesi ossigenica fissa \\({{N}}\\) miliardi di tonnellate di carbonio all’anno, liberando una mole di ossigeno per mole di carbonio. In quanti anni rinnova l’ossigeno dell’atmosfera?',
    'Si producono \\({{N}}\\cdot10^{15}/12\\simeq'
    + sci('N*1e15/12')
    + '\\) moli di ossigeno all’anno, e l’atmosfera ne contiene \\('
    + sci('x*1.78e20')
    + '\\): il rapporto è circa \\('
    + sci('risposta')
    + '\\) anni. Per la Terra, con 105 miliardi di tonnellate, circa 4300 anni.',
    format='\\(' + sci('valore') + '\\) anni',
    distractors=[
        ('x*1.78e20/(N*1e15/32)', 'Le moli si contano sul carbonio fissato, con massa molare 12 g/mol.'),
        ('x*1.78e20/(N*1e12/12)', 'Un miliardo di tonnellate vale \\(10^{15}\\ \\mathrm g\\).'),
        ('1.78e20/(N*1e15/12)', 'Conta soltanto la frazione di ossigeno.'),
        ('x*1.78e20/(N*1e15)', 'La massa di carbonio va divisa per la massa molare.'),
    ],
)

m(
    'pb33-stagioni',
    'il respiro del pianeta',
    [k('biofirma temporale')],
    'base',
    70,
    [v('d', 1.0, 20.0, 0.5), v('c', 200, 2000, 10)],
    ['abs(d)'],
    '100*d/c',
    'risposta-100*d/c',
    'Su un pianeta la concentrazione di anidride carbonica oscilla ogni anno di \\({{d|1}}\\) ppm fra il massimo e il minimo, attorno a un valore medio di \\({{c}}\\) ppm. Quale frazione della concentrazione rappresenta l’oscillazione?',
    'L’oscillazione vale \\({{d|1}}/{{c}}\\simeq{{risposta|2}}\\%\\). A Mauna Loa circa 6 ppm su 426, l’1,4%: per vederla su un pianeta lontano servirebbe una precisione migliore dell’uno per cento in momenti diversi dell’anno.',
    format='\\({{valore|2}}\\%\\)',
    distractors=[
        ('100*c/d', 'La frazione è l’oscillazione divisa per la concentrazione.'),
        ('100*d/(2*c)', 'L’oscillazione data è già la differenza fra massimo e minimo.'),
        ('1000*d/c', 'Quel valore è in parti per mille.'),
        ('100*(c-d)/c', 'Conta l’oscillazione rispetto alla media.'),
    ],
)

m(
    'pb33-ossidrile',
    'chi distrugge il metano',
    [k('tempo di vita')],
    'alta',
    110,
    [v('km', 1.0, 9.0, 0.1), v('oh', 0.2, 5.0, 0.1)],
    ['abs(km)'],
    '1e9/(km*oh)/3.156e7',
    'risposta/(1e9/(km*oh)/3.156e7)-1',
    'Il metano reagisce con il radicale ossidrile con costante \\(k={{km|1}}\\cdot10^{-15}\\ \\mathrm{cm^3/s}\\); la concentrazione media del radicale è \\({{oh|1}}\\cdot10^6\\ \\mathrm{cm^{-3}}\\). Con \\(\\tau=1/(k[\\mathrm{OH}])\\), quanti anni dura il metano, con \\(3{,}156\\cdot10^7\\ \\mathrm s\\) in un anno?',
    'Si ha \\(\\tau=1/({{km|1}}\\cdot10^{-15}\\cdot{{oh|1}}\\cdot10^6)\\simeq'
    + sci('1e9/(km*oh)')
    + '\\ \\mathrm s\\), circa \\({{risposta|1}}\\) anni. Con i valori terrestri, circa nove anni, come stimato dalle misure.',
    format='\\({{valore|1}}\\) anni',
    distractors=[
        ('1e9/(km*oh)/86400', 'Quel valore è in giorni.'),
        ('km*oh*31.69', 'Il tempo di vita è l’inverso della velocità di reazione.'),
        ('1e9/km/3.156e7', 'Conta anche la concentrazione del radicale.'),
        ('1e9/(km*oh)/3.156e7*ln(2)', 'Il tempo di vita è definito dal fattore \\(\\mathrm e\\).'),
    ],
    avanzato=True,
)

m(
    'pb33-coppia',
    'due gas che non dovrebbero convivere',
    [k('biofirma gassosa'), k('disequilibrio chimico')],
    'media',
    80,
    [v('c', 0.5, 10.0, 0.5)],
    ['abs(c)'],
    '1',
    '0',
    'In un’atmosfera si misurano il 21% di ossigeno e \\({{c|1}}\\) ppm di metano. Perché la coppia è un indizio di vita più forte di ciascun gas da solo?',
    'Ossigeno e metano reagiscono fra loro: all’equilibrio il metano sarebbe praticamente assente. Se convivono, qualcosa li rinnova di continuo più in fretta di quanto reagiscano. È l’idea di Lovelock, confermata da Sagan con la sonda Galileo.',
    choices=[
        ('perché reagiscono fra loro e vanno riforniti di continuo', None),
        (
            'perché il metano è prodotto soltanto dalla vita',
            'Il metano ha anche sorgenti geologiche, come la serpentinizzazione.',
        ),
        ('perché l’ossigeno è un gas inerte', 'L’ossigeno reagisce con il metano e con le rocce.'),
        ('perché i due gas hanno bande sovrapposte', 'Conta la loro reattività reciproca.'),
        ('perché insieme formano ozono', 'L’ozono si forma dall’ossigeno per azione della luce ultravioletta.'),
    ],
)

m(
    'pb33-temporale',
    'un ritmo stagionale',
    [k('biofirma temporale')],
    'base',
    70,
    [v('d', 2.0, 12.0, 0.5)],
    ['abs(d)'],
    '1',
    '0',
    'Su un pianeta lontano la concentrazione di anidride carbonica oscilla ogni anno di \\({{d|1}}\\) ppm, in sincronia con le stagioni. Di che tipo di biofirma si tratta?',
    'È una biofirma temporale: la vegetazione assorbe anidride carbonica nella stagione di crescita e la restituisce quando prevale la respirazione. I processi geologici difficilmente seguono le stagioni con quella regolarità.',
    choices=[
        ('una biofirma temporale', None),
        (
            'una biofirma di superficie',
            'Le biofirme di superficie riguardano la luce riflessa dal suolo o dalla vegetazione.',
        ),
        ('un’anti-biofirma', 'Un’anti-biofirma rende la vita meno probabile.'),
        ('un dimero', 'I dimeri sono coppie di molecole in collisione.'),
        ('una tecnofirma', 'Le tecnofirme riguardano la tecnologia.'),
    ],
)

CRIT = [
    ('affidabilità', 'Il problema riguarda l’accumulo del gas.'),
    ('rilevabilità', 'Il gas manca prima ancora di misurarne le bande.'),
    ('probabilità a priori', 'La probabilità a priori riguarda l’ipotesi della vita, prima della misura.'),
    ('disequilibrio chimico', 'Il disequilibrio riguarda le combinazioni di gas.'),
]
m(
    'pb33-sopravvivenza',
    'un gas che non dura',
    [k('sopravvivenza')],
    'media',
    80,
    [v('g', 1, 30)],
    ['abs(g)'],
    '1',
    '0',
    'Un gas prodotto in abbondanza dagli organismi viene distrutto dalla luce ultravioletta della stella in circa \\({{g}}\\) giorni, e la sua abbondanza resta sempre sotto la soglia di misura. Quale requisito di una biofirma manca?',
    'Manca la sopravvivenza: il gas deve accumularsi fino a un’abbondanza misurabile, malgrado le reazioni e la luce che lo distruggono. Gli altri requisiti sono l’affidabilità e la rilevabilità.',
    choices=[('la sopravvivenza', None)] + CRIT,
)

m(
    'pb33-affidabilita',
    'anche i vulcani',
    [k('affidabilità')],
    'media',
    80,
    [v('r', 2, 50, 2)],
    ['abs(r)'],
    '1',
    '0',
    'Un gas è prodotto dagli organismi, ma su quel pianeta i vulcani ne emettono circa \\({{r}}\\) volte di più. Quale requisito di una biofirma manca?',
    'Manca l’affidabilità: la vita deve produrre il gas in quantità che i processi geologici e fotochimici non raggiungono. Se i vulcani bastano a spiegarlo, il gas dice poco sulla vita.',
    choices=[
        ('l’affidabilità', None),
        ('la sopravvivenza', 'Il gas si accumula: il problema è chi lo produce.'),
        ('la rilevabilità', 'Il gas abbonda: il problema è chi lo produce.'),
        ('il bordo rosso', 'Il bordo rosso è una biofirma di superficie.'),
        ('la probabilità a priori', 'La probabilità a priori riguarda l’ipotesi della vita, prima della misura.'),
    ],
)

m(
    'pb33-rilevabilita',
    'bande nascoste',
    [k('rilevabilità')],
    'media',
    80,
    [v('L', 5.0, 8.0, 0.1)],
    ['abs(L)'],
    '1',
    '0',
    'Un gas è prodotto soltanto dalla vita e sopravvive a lungo; le sue bande, però, sono deboli e cadono intorno a \\({{L|1}}\\) micrometri, coperte da quelle del vapore acqueo. Quale requisito di una biofirma manca?',
    'Manca la rilevabilità: il gas deve avere bande intense, in un intervallo osservabile, libere dalla sovrapposizione con altre molecole. Il protossido di azoto ne è un esempio alle abbondanze terrestri.',
    choices=[
        ('la rilevabilità', None),
        ('l’affidabilità', 'Il gas è prodotto soltanto dalla vita.'),
        ('la sopravvivenza', 'Il gas sopravvive a lungo.'),
        ('il disequilibrio chimico', 'Il disequilibrio riguarda le combinazioni di gas.'),
        ('la probabilità a priori', 'La probabilità a priori riguarda l’ipotesi della vita, prima della misura.'),
    ],
)

m(
    'pb33-negativo',
    'una biosfera invisibile',
    [k('falso negativo')],
    'base',
    70,
    [v('z', 2, 30)],
    ['abs(z)'],
    '1',
    '0',
    'Un pianeta ospita microrganismi soltanto in un oceano sotto \\({{z}}\\) km di ghiaccio, e la sua atmosfera non mostra gas di origine biologica. Come si chiama il caso?',
    'È un falso negativo: un pianeta abitato che non mostra biofirme riconoscibili. Anche la Terra, per più di un miliardo di anni, fu abitata senza ossigeno apprezzabile.',
    choices=[
        ('un falso negativo', None),
        ('un falso positivo', 'Un falso positivo è un segnale che sembra biologico e viene prodotto senza vita.'),
        ('un’anti-biofirma', 'Qui la vita c’è, nascosta.'),
        ('una biofirma temporale', 'Manca qualunque segnale da osservare.'),
        ('un disequilibrio chimico', 'Il disequilibrio sarebbe un segnale osservabile.'),
    ],
)

m(
    'pb33-anti',
    'cibo intatto',
    [k('anti-biofirma')],
    'media',
    80,
    [v('x', 1, 20)],
    ['abs(x)'],
    '1',
    '0',
    'Un’atmosfera contiene una frazione \\({{x/100|2}}\\) di monossido di carbonio e molto idrogeno, gas da cui i microrganismi ricavano facilmente energia. Che cosa suggerisce?',
    'Suggerisce che nessuno stia consumando quei gas: è un’anti-biofirma, secondo Wogan e Catling. Marte, con il suo monossido di carbonio e il suo idrogeno intatti, ne è un esempio.',
    choices=[
        ('che probabilmente nessuno li consuma: è un’anti-biofirma', None),
        ('che il pianeta è abitato', 'Gli organismi consumerebbero quei gas.'),
        ('un falso negativo', 'Il segnale rende la vita meno probabile.'),
        ('la fotosintesi ossigenica', 'La fotosintesi produce ossigeno.'),
        ('un bordo rosso', 'Il bordo rosso riguarda la luce riflessa dalle foglie.'),
    ],
)

m(
    'pb33-metanogeni',
    'chi produce metano',
    [k('metanogenesi')],
    'base',
    70,
    [v('c', 10, 1000, 10)],
    ['abs(c)'],
    '1',
    '0',
    'Un modello della Terra dell’Archeano, senza ossigeno, attribuisce a una biosfera di microrganismi \\({{c}}\\) ppm di metano. Quali organismi generano metano con il loro metabolismo energetico?',
    'Gli archei metanogeni, che riducono l’anidride carbonica con l’idrogeno o fermentano l’acetato. Vivono nei suoli saturi d’acqua, nei sedimenti e nel rumine dei bovini; Shaw li chiama archeobatteri.',
    choices=[
        ('gli archei metanogeni', None),
        ('i cianobatteri', 'I cianobatteri producono ossigeno.'),
        ('i batteri metanotrofi', 'I metanotrofi consumano metano.'),
        ('i lieviti', 'I lieviti fermentano lo zucchero in etanolo e anidride carbonica.'),
        ('le alghe verdi', 'Le alghe producono ossigeno con la fotosintesi.'),
    ],
)

m(
    'pb33-ozono',
    'poco ossigeno, molto ozono',
    [k('ozono')],
    'media',
    80,
    [v('f', 0.1, 5.0, 0.1)],
    ['abs(f)'],
    '1',
    '0',
    'Un pianeta simile alla Terra del Proterozoico ha una quantità di ossigeno pari a \\({{f|1}}\\) centesimi di quella attuale. Quale segnale sarebbe il più facile da vedere?',
    'Le bande ultraviolette dell’ozono, fra 0,2 e 0,3 micrometri: anche con poco ossigeno lo strato di ozono assorbe in modo visibile. La banda A dell’ossigeno, a 0,76 micrometri, sarebbe invece debole.',
    choices=[
        ('le bande ultraviolette dell’ozono', None),
        ('la banda A dell’ossigeno', 'Con poco ossigeno la banda è debole.'),
        ('i dimeri dell’ossigeno', 'I dimeri richiedono moltissimo ossigeno.'),
        ('il bordo rosso', 'Il bordo rosso riguarda la vegetazione terrestre, comparsa più tardi.'),
        ('il riflesso speculare degli oceani', 'Il riflesso indica acqua liquida, una condizione per l’abitabilità.'),
    ],
)

m(
    'pb33-gibbs',
    'il disequilibrio della Terra',
    [k('energia di Gibbs disponibile'), k('disequilibrio chimico')],
    'media',
    90,
    [v('n', 10, 50, 2)],
    ['abs(n)'],
    '1',
    '0',
    'Un modello con \\({{n}}\\) specie chimiche ritrova il risultato del 2016: includendo l’oceano, l’energia di Gibbs disponibile della Terra sale a circa 2300 J/mol, molto più di quella di Marte. Quali sostanze danno il contributo principale?',
    'Azoto, ossigeno e acqua liquida, che all’equilibrio dovrebbero combinarsi in nitrati disciolti. Il contributo della coppia metano-ossigeno è piccolo, perché il metano è poco abbondante.',
    choices=[
        ('azoto, ossigeno e acqua liquida', None),
        ('metano e ossigeno', 'Il metano è poco abbondante e contribuisce poco.'),
        ('monossido di carbonio e ossigeno', 'Quella coppia domina il disequilibrio di Marte.'),
        ('idrogeno ed elio', 'Sono i gas dei pianeti giganti.'),
        ('argon e neon', 'I gas nobili non reagiscono.'),
    ],
)

m(
    'pb33-bordo',
    'un bordo spostato',
    [k('bordo rosso'), k('biofirma di superficie')],
    'media',
    80,
    [v('T', 2500, 5000, 100)],
    ['abs(T)'],
    '1',
    '0',
    'Attorno a una stella a \\({{T}}\\ \\mathrm K\\), più fredda del Sole, i pigmenti fotosintetici potrebbero adattarsi a una luce più rossa. Che cosa ci si aspetta per il bordo rosso della vegetazione?',
    'Il bordo rosso è una biofirma di superficie che dipende dai pigmenti: se questi si adattano a una luce diversa, il salto di riflettanza potrebbe cadere lontano da 0,7 micrometri. Su un pianeta lontano il segnale sarebbe comunque debole, mediato su oceani, deserti e nubi.',
    choices=[
        ('che potrebbe cadere a lunghezze d’onda diverse da 0,7 micrometri', None),
        ('che resterebbe esattamente a 0,7 micrometri', 'Il bordo dipende dai pigmenti, che si adattano alla luce.'),
        ('che diventerebbe una biofirma gassosa', 'Il bordo rosso riguarda la luce riflessa.'),
        ('che si vedrebbe soltanto durante i transiti', 'Il bordo si cerca nella luce riflessa dal pianeta.'),
        ('che sarebbe più intenso che sulla Terra', 'Il segnale è mediato su tutto il disco e resta debole.'),
    ],
)

m(
    'pb33-verosimiglianza',
    'un indizio che non distingue',
    [k('rapporto di verosimiglianza')],
    'media',
    80,
    [v('x', 10, 90, 4)],
    ['abs(x)'],
    '1',
    '0',
    'Un gas si osserva con probabilità \\({{x/100|2}}\\) su un pianeta abitato e con la stessa probabilità su un pianeta disabitato. Come cambia la fiducia nell’ipotesi della vita, dopo averlo osservato?',
    'Il rapporto di verosimiglianza vale uno, e la probabilità a posteriori resta uguale a quella a priori. Conta quanto l’indizio è più probabile con la vita che senza.',
    choices=[
        ('resta invariata', None),
        ('aumenta di \\({{x}}\\) punti percentuali', 'Il gas è altrettanto probabile senza vita.'),
        ('diventa certezza', 'Il gas è altrettanto probabile senza vita.'),
        ('si dimezza', 'L’indizio è altrettanto probabile con e senza vita.'),
        ('aumenta di un fattore dieci', 'Il rapporto di verosimiglianza vale uno.'),
    ],
)

m(
    'pb33-secco',
    'un pianeta secco e freddo',
    [k('fotochimica'), k('falso positivo')],
    'media',
    80,
    [v('c', 100, 2000, 50)],
    ['abs(c)'],
    '1',
    '0',
    'Un pianeta secco e freddo ha un’atmosfera di anidride carbonica con \\({{c}}\\) ppm di monossido di carbonio e un po’ di ossigeno, in disequilibrio chimico. Quale processo spiega i due gas?',
    'La fotochimica: la luce ultravioletta scinde l’anidride carbonica in monossido di carbonio e ossigeno, e senza acqua mancano i radicali che li ricombinano. È un falso positivo dell’ossigeno, e un disequilibrio senza vita come quello di Marte.',
    choices=[
        ('la fotochimica, che scinde l’anidride carbonica', None),
        ('la fotosintesi ossigenica', 'Senza acqua la fotosintesi ossigenica manca di materia prima.'),
        ('la metanogenesi', 'La metanogenesi produce metano.'),
        ('la respirazione', 'La respirazione consuma ossigeno.'),
        ('il vulcanismo', 'I vulcani emettono gas riducenti, e poco ossigeno.'),
    ],
)

m(
    'pb33-runaway',
    'centinaia di bar di ossigeno',
    [k('falso positivo'), k('dimero')],
    'media',
    80,
    [v('P', 10, 500, 10)],
    ['abs(P)'],
    '1',
    '0',
    'Un pianeta di una nana rossa mostra circa \\({{P}}\\) bar di ossigeno, bande dei dimeri O₂-O₂ intensissime e pochissima acqua. Quale origine è più probabile?',
    'La fotolisi del vapore acqueo durante l’effetto serra incontrollato della stella giovane: l’idrogeno sfugge nello spazio e l’ossigeno resta. Le bande dei dimeri rivelano quantità di ossigeno che nessuna fotosintesi mantiene.',
    choices=[
        ('la fotolisi dell’acqua con la fuga dell’idrogeno', None),
        ('una biosfera molto produttiva', 'Nessuna fotosintesi mantiene centinaia di bar di ossigeno.'),
        ('la metanogenesi', 'La metanogenesi produce metano.'),
        ('la contaminazione da macchie stellari', 'I dimeri indicano ossigeno nell’atmosfera del pianeta.'),
        ('l’ozono stratosferico', 'L’ozono si forma dall’ossigeno, e in quantità piccole.'),
    ],
)

m(
    'pb33-palloncini',
    'lievito o bicarbonato',
    [k('biofirma')],
    'base',
    70,
    [v('t', 10, 90, 4)],
    ['abs(t)'],
    '1',
    '0',
    'Due bottiglie gonfiano un palloncino di anidride carbonica: una contiene lievito e zucchero, l’altra aceto e bicarbonato. Misurando la circonferenza ogni \\({{t}}\\) minuti, quale osservazione indica l’origine biologica?',
    'Una crescita lenta e regolare, rallentata dal freddo e assente con il lievito ucciso dal calore. Il gas è lo stesso in entrambe le bottiglie: a distinguere le origini sono l’andamento nel tempo, la risposta alla temperatura e i controlli.',
    choices=[
        ('una crescita lenta, rallentata dal freddo e assente con il lievito bollito', None),
        ('la presenza di anidride carbonica', 'Entrambe le bottiglie producono anidride carbonica.'),
        ('un gonfiamento immediato e rapidissimo', 'È il comportamento della reazione fra aceto e bicarbonato.'),
        ('il colore del palloncino', 'Il colore dipende dal palloncino.'),
        ('il volume finale più grande', 'Il volume dipende dalla quantità di reagenti.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('biology-33')
