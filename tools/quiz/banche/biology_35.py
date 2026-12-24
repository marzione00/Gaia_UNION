# Banca di biology-35 «Tecnofirme, SETI ed equazione di Drake» (2.6.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('biology-35')
k = lambda *p: cerca(C, *p)
B = Banca('biology-35', 109, 'Biologia', 'base', 'Tecnofirme, SETI ed equazione di Drake · modelli parametrici')
m = B.modello


def sci(x, d=2):
    return '{{' + f'{x}/pow(10,floor(log10({x})))|{d}' + '}}\\cdot10^{' + '{{' + f'floor(log10({x}))' + '}}' + '}'


m(
    'pb35-drake',
    'quante civiltà comunicanti',
    [k('equazione di Drake'), k('durata di una civiltà')],
    'media',
    100,
    [v('Rs', 1.0, 10.0, 0.5), v('ne', 0.10, 0.90, 0.05), v('e', 1, 6), v('l', 2, 7)],
    ['abs(Rs)'],
    'Rs*ne*pow(10,l-e)',
    'risposta/(Rs*ne*pow(10,l-e))-1',
    'Nella Galassia si formano \\({{Rs|1}}\\) stelle all’anno, quasi tutte con pianeti (\\(f_p=1\\)), con \\(n_e={{ne|2}}\\) pianeti adatti per sistema. Se \\(f_lf_if_c=10^{-{{e}}}\\) e la fase comunicante dura \\(L=10^{ {{l}} }\\) anni, quante civiltà comunicanti esistono in un dato momento?',
    'Si ha \\(N={{Rs|1}}\\cdot1\\cdot{{ne|2}}\\cdot10^{-{{e}}}\\cdot10^{ {{l}} }\\simeq'
    + sci('risposta')
    + '\\). È un bilancio stazionario: ritmo di comparsa per durata. I fattori biologici e la durata, ignoti di molti ordini di grandezza, dominano l’incertezza.',
    format='\\(' + sci('valore') + '\\)',
    distractors=[
        ('Rs*ne*pow(10,-e)', 'Quello è il ritmo di comparsa: va moltiplicato per la durata.'),
        ('Rs*ne*pow(10,l+e)', 'Le frazioni \\(f_lf_if_c\\) riducono il numero.'),
        ('ne*pow(10,l-e)', 'Conta anche il ritmo di formazione delle stelle.'),
        ('Rs*pow(10,l-e)', 'Conta anche il numero di pianeti adatti per sistema.'),
    ],
)

m(
    'pb35-ritmo',
    'nascere e durare',
    [k('durata di una civiltà'), k('equazione di Drake')],
    'base',
    70,
    [v('T', 1, 10000), v('L', 100, 100000, 100)],
    ['max(0,abs(L/T-1)-0.2)'],
    'L/T',
    'risposta/(L/T)-1',
    'Nella Galassia nasce in media una civiltà comunicante ogni \\({{T}}\\) anni, e ciascuna resta comunicante per \\({{L}}\\) anni. Quante ce ne sono in un dato momento?',
    'Il numero presente è il ritmo di comparsa per la durata: \\({{L}}/{{T}}\\simeq'
    + sci('risposta')
    + '\\). Con una ogni cento anni e diecimila anni di durata, circa cento.',
    format='\\(' + sci('valore') + '\\)',
    distractors=[
        ('T/L', 'Il numero è la durata divisa per l’intervallo fra due comparse.'),
        ('L*T', 'Il ritmo di comparsa è uno ogni \\(T\\) anni, cioè \\(1/T\\) all’anno.'),
        ('2*L/T', 'Il numero presente è ritmo per durata, senza fattori.'),
        ('sqrt(L/T)', 'Il numero è proporzionale alla durata.'),
    ],
)

m(
    'pb35-soli',
    'la probabilità di essere soli',
    [k('equazione di Drake'), k('paradosso di Fermi')],
    'alta',
    100,
    [v('N', 0.3, 5.0, 0.1)],
    ['max(0,abs(N-0.69)-0.05)'],
    '100*exp(-N)',
    'risposta-100*exp(-N)',
    'Se le civiltà compaiono indipendentemente, il numero presente segue una distribuzione di Poisson con valore atteso \\(N={{N|1}}\\). Qual è la probabilità che non ce ne sia nessuna oltre alla nostra?',
    'La probabilità di zero eventi è \\(\\mathrm e^{-N}=\\mathrm e^{-{{N|1}}}\\simeq{{risposta|1}}\\%\\). Anche con un valore atteso di qualche unità il silenzio resta possibile, se pure poco probabile.',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('100*(1-exp(-N))', 'Quella è la probabilità che ce ne sia almeno una.'),
        ('100*N*exp(-N)', 'Quella è la probabilità che ce ne sia esattamente una.'),
        ('100*exp(-1/N)', 'L’esponente è il valore atteso.'),
        ('100*exp(-N/2)', 'L’esponente è il valore atteso.'),
    ],
    avanzato=True,
)

m(
    'pb35-doppler',
    'lo spostamento dovuto al moto',
    [k('segnale a banda stretta'), k('SETI')],
    'media',
    90,
    [v('nu', 1.00, 10.00, 0.01), v('vr', 1.0, 60.0, 0.5)],
    ['abs(nu)'],
    'nu*vr*3.3356',
    'risposta/(nu*vr*3.3356)-1',
    'Un segnale a \\({{nu|2}}\\ \\mathrm{GHz}\\) arriva da una sorgente con velocità radiale di \\({{vr|1}}\\ \\mathrm{km/s}\\). Di quanti kilohertz si sposta la sua frequenza, con \\(\\Delta\\nu=\\nu v_r/c\\) e \\(c=2{,}998\\cdot10^8\\ \\mathrm{m/s}\\)?',
    'Si ha \\(\\Delta\\nu={{nu|2}}\\cdot10^9\\cdot{{vr|1}}\\cdot10^3/(2{,}998\\cdot10^8)\\simeq'
    + sci('risposta')
    + '\\ \\mathrm{kHz}\\). L’orbita terrestre, a 30 km/s, sposta la riga dell’idrogeno di circa 142 kHz: per questo i canali stretti vanno corretti per il moto.',
    format='\\(' + sci('valore') + '\\ \\mathrm{kHz}\\)',
    distractors=[
        ('nu*vr*3335.6', 'Quel valore è in hertz.'),
        ('nu*vr*0.0033356', 'Quel valore è in megahertz.'),
        ('nu*vr*3.3356*2', 'Lo spostamento è \\(\\nu v_r/c\\), senza fattori.'),
        ('nu*vr/3.3356', 'La velocità della luce sta al denominatore di \\(\\nu v_r/c\\).'),
    ],
)

m(
    'pb35-deriva',
    'un segnale in deriva',
    [k('segnale a banda stretta')],
    'media',
    90,
    [v('nu', 1.00, 10.00, 0.05), v('a', 0.001, 0.100, 0.001)],
    ['max(0,abs(nu-9.48)-0.2)'],
    'nu*a*3.3356',
    'risposta/(nu*a*3.3356)-1',
    'Un trasmettitore a \\({{nu|2}}\\ \\mathrm{GHz}\\) ha un’accelerazione lungo la linea di vista di \\({{a|3}}\\ \\mathrm{m/s^2}\\). Di quanti hertz al secondo deriva la frequenza ricevuta, con \\(\\mathrm d\\nu/\\mathrm dt=\\nu a/c\\)?',
    'Si ha \\({{nu|2}}\\cdot10^9\\cdot{{a|3}}/(2{,}998\\cdot10^8)\\simeq'
    + sci('risposta')
    + '\\ \\mathrm{Hz/s}\\). La rotazione terrestre, con 0,034 m/s², dà circa 0,16 Hz/s a 1420 MHz: la deriva sposta il segnale da un canale all’altro e aiuta a riconoscerlo.',
    format='\\(' + sci('valore') + '\\ \\mathrm{Hz/s}\\)',
    distractors=[
        ('nu*a*3335.6', 'La frequenza è in gigahertz e la velocità della luce in metri al secondo.'),
        ('nu*a*0.0033356', 'Un gigahertz vale \\(10^9\\) hertz.'),
        ('a*0.29980/nu', 'La deriva è \\(\\nu a/c\\).'),
        ('nu*a*1e9', 'Va diviso per la velocità della luce.'),
    ],
)

m(
    'pb35-blc1',
    'quale accelerazione',
    [k('interferenza di origine umana'), k('falso positivo')],
    'media',
    90,
    [v('nu', 900, 2000), v('dr', 0.005, 0.500, 0.005)],
    ['abs(nu)'],
    '2.998e8*dr/(nu*1e6)',
    'risposta/(2.998e8*dr/(nu*1e6))-1',
    'Un candidato a \\({{nu}}\\ \\mathrm{MHz}\\) deriva di \\({{dr|3}}\\ \\mathrm{Hz/s}\\). A quale accelerazione lungo la linea di vista corrisponde, con \\(a=(c/\\nu)\\,\\mathrm d\\nu/\\mathrm dt\\)?',
    'Si ha \\(a=2{,}998\\cdot10^8\\cdot{{dr|3}}/({{nu}}\\cdot10^6)\\simeq'
    + sci('risposta')
    + '\\ \\mathrm{m/s^2}\\). Valori così sono compatibili con molti moti terrestri o planetari: per BLC1 la deriva da sola non bastò, e il segnale si rivelò un’interferenza.',
    format='\\(' + sci('valore') + '\\ \\mathrm{m/s^2}\\)',
    distractors=[
        ('dr*nu*1e6/2.998e8', 'L’accelerazione è \\((c/\\nu)\\,\\mathrm d\\nu/\\mathrm dt\\).'),
        ('2.998e8*dr/nu', 'La frequenza va espressa in hertz.'),
        ('2.998e8*dr/(nu*1e9)', 'Un megahertz vale \\(10^6\\) hertz.'),
        ('dr/(nu*1e6)', 'Va moltiplicato per la velocità della luce.'),
    ],
)

m(
    'pb35-radiometro',
    'il segnale più debole che si sente',
    [k('equazione del radiometro'), k('temperatura di sistema')],
    'alta',
    120,
    [v('T', 10, 100), v('A', 100, 5000, 50), v('dn', 1, 10), v('tau', 10, 1000, 10)],
    ['abs(T)'],
    '2762*T/(A*sqrt(dn*tau))',
    'risposta/(2762*T/(A*sqrt(dn*tau)))-1',
    'Un radiotelescopio ha temperatura di sistema \\({{T}}\\ \\mathrm K\\) e area efficace \\({{A}}\\ \\mathrm{m^2}\\); integra per \\({{tau}}\\) s su canali di \\({{dn}}\\ \\mathrm{Hz}\\). Con \\(\\sigma=2kT_{\\text{sys}}/(A_{\\text{eff}}\\sqrt{\\Delta\\nu\\,\\tau})\\), \\(k=1{,}381\\cdot10^{-23}\\ \\mathrm{J/K}\\) e \\(1\\ \\mathrm{Jy}=10^{-26}\\ \\mathrm{W\\,m^{-2}\\,Hz^{-1}}\\), quanti jansky vale \\(\\sigma\\)?',
    'Si ha \\(\\sigma=2\\cdot1{,}381\\cdot10^{-23}\\cdot{{T}}/({{A}}\\sqrt{ {{dn*tau}} })\\simeq'
    + sci('risposta')
    + '\\ \\mathrm{Jy}\\). Ridurre la temperatura di sistema o integrare più a lungo abbassa la soglia; la radice rende lento il guadagno sul tempo.',
    format='\\(' + sci('valore') + '\\ \\mathrm{Jy}\\)',
    distractors=[
        ('1381*T/(A*sqrt(dn*tau))', 'Nella formula compare il fattore 2.'),
        ('2762*T/(A*dn*tau)', 'Il rumore cala con la radice di \\(\\Delta\\nu\\,\\tau\\).'),
        ('2762*T*sqrt(dn*tau)/A', 'Integrando più a lungo la soglia si abbassa.'),
        ('2762*A/(T*sqrt(dn*tau))', 'Un’antenna più grande abbassa la soglia.'),
    ],
    avanzato=True,
)

m(
    'pb35-portata',
    'fin dove si sente',
    [k('potenza isotropa equivalente'), k('rapporto segnale rumore')],
    'media',
    110,
    [v('P', 0.02, 1000.00, 0.02), v('Sm', 1.0, 9.0, 0.1)],
    ['abs(P)'],
    'sqrt(P*1e12/(4*pi*Sm*1e-25))/9.461e15',
    'risposta/(sqrt(P*1e12/(4*pi*Sm*1e-25))/9.461e15)-1',
    'Un trasmettitore ha potenza isotropa equivalente di \\({{P|2}}\\ \\mathrm{TW}\\); un ricevitore rivela, con il rapporto segnale rumore richiesto, flussi di almeno \\({{Sm|1}}\\cdot10^{-25}\\ \\mathrm{W/m^2}\\). Fino a quanti anni luce, di \\(9{,}461\\cdot10^{15}\\ \\mathrm m\\), resta rilevabile, con \\(d=\\sqrt{P/(4\\pi S_{\\min})}\\)?',
    'Si ha \\(d=\\sqrt{ {{P|2}}\\cdot10^{12}/(4\\pi\\cdot{{Sm|1}}\\cdot10^{-25})}\\simeq'
    + sci('risposta*9.461e15')
    + '\\ \\mathrm m\\), circa \\('
    + sci('risposta')
    + '\\) anni luce. Il messaggio di Arecibo, 20 TW, arriva a circa 200 anni luce con una soglia di \\(4{,}1\\cdot10^{-25}\\ \\mathrm{W/m^2}\\).',
    format='\\(' + sci('valore') + '\\) anni luce',
    distractors=[
        ('P*1e12/(4*pi*Sm*1e-25)/9.461e15', 'Il flusso cala con il quadrato della distanza: serve la radice.'),
        ('sqrt(P*1e12/(4*pi*Sm*1e-25))', 'Quel valore è in metri.'),
        ('sqrt(P/(4*pi*Sm*1e-25))/9.461e15', 'Un terawatt vale \\(10^{12}\\) watt.'),
        ('sqrt(P*1e12/(Sm*1e-25))/9.461e15', 'La potenza si distribuisce sulla sfera di area \\(4\\pi d^2\\).'),
    ],
)

m(
    'pb35-radice',
    'mille volte la potenza',
    [k('potenza isotropa equivalente')],
    'base',
    70,
    [v('F', 2, 10000)],
    ['abs(F)'],
    'sqrt(F)',
    'risposta-sqrt(F)',
    'Un faro radio aumenta di \\({{F}}\\) volte la sua potenza isotropa equivalente. Di quante volte cresce la distanza a cui un ricevitore lo rivela?',
    'Il flusso cala con il quadrato della distanza, quindi la portata cresce con la radice della potenza: \\(\\sqrt{ {{F}} }\\simeq{{risposta|1}}\\) volte. Mille volte più potenza porta circa trentadue volte più lontano.',
    format='\\({{valore|1}}\\)',
    distractors=[
        ('F', 'Il flusso cala con il quadrato della distanza.'),
        ('F*F', 'La portata cresce con la radice della potenza.'),
        ('cbrt(F)', 'La portata cresce con la radice quadrata della potenza.'),
        ('F/2', 'La portata cresce con la radice della potenza.'),
    ],
)

m(
    'pb35-media',
    'mediare per vedere',
    [k('rapporto segnale rumore')],
    'base',
    70,
    [v('s', 0.5, 3.0, 0.1), v('n', 2, 1000)],
    ['abs(s)'],
    's*sqrt(n)',
    'risposta-s*sqrt(n)',
    'In un singolo spettro un picco stretto ha rapporto segnale rumore \\({{s|1}}\\). Mediando \\({{n}}\\) spettri, le fluttuazioni del rumore si riducono e il picco resta. Quale rapporto segnale rumore si ottiene?',
    'Il rumore cala come \\(1/\\sqrt n\\): il rapporto diventa \\({{s|1}}\\sqrt{ {{n}} }\\simeq{{risposta|2}}\\). Un picco invisibile in uno spettro diventa evidente dopo cento medie, purché non derivi in frequenza.',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('s*n', 'Il rumore cala con la radice del numero di spettri.'),
        ('s/sqrt(n)', 'Mediando il rumore cala, e il rapporto cresce.'),
        ('s+sqrt(n)', 'Il rapporto si moltiplica per \\(\\sqrt n\\).'),
        ('s*cbrt(n)', 'Il rumore cala con la radice quadrata del numero di spettri.'),
    ],
)

m(
    'pb35-guadagno',
    'il guadagno di una parabola',
    [k('potenza isotropa equivalente')],
    'alta',
    120,
    [v('P', 10, 1000, 10), v('A', 100, 60000, 100), v('f', 1.0, 10.0, 0.1)],
    ['abs(P)'],
    'P*1e3*4*pi*A*pow(f*1e9/2.998e8,2)/1e12',
    'risposta/(P*1e3*4*pi*A*pow(f*1e9/2.998e8,2)/1e12)-1',
    'Un trasmettitore da \\({{P}}\\ \\mathrm{kW}\\) alimenta una parabola con area efficace \\({{A}}\\ \\mathrm{m^2}\\) a \\({{f|1}}\\ \\mathrm{GHz}\\). Con il guadagno \\(G=4\\pi A_{\\text{eff}}/\\lambda^2\\), quanti terawatt vale la potenza isotropa equivalente?',
    'Si ha \\(\\lambda\\simeq{{2.998e8/(f*1e9)|4}}\\ \\mathrm m\\) e \\(G\\simeq'
    + sci('4*pi*A*pow(f*1e9/2.998e8,2)')
    + '\\); la potenza isotropa equivalente è circa \\('
    + sci('risposta')
    + '\\ \\mathrm{TW}\\). Arecibo, con 450 kW a 2,38 GHz, arrivava a circa 20 TW.',
    format='\\(' + sci('valore') + '\\ \\mathrm{TW}\\)',
    distractors=[
        ('P*1e3*4*pi*A*(f*1e9/2.998e8)/1e12', 'Il guadagno va con l’inverso del quadrato della lunghezza d’onda.'),
        ('P*1e3*pi*A*pow(f*1e9/2.998e8,2)/1e12', 'Il guadagno è \\(4\\pi A_{\\text{eff}}/\\lambda^2\\).'),
        ('P*4*pi*A*pow(f*1e9/2.998e8,2)/1e12', 'Un kilowatt vale mille watt.'),
        (
            'P*1e3*4*pi*A/pow(f*1e9/2.998e8,2)/1e12',
            'Il guadagno cresce alle frequenze alte, dove la lunghezza d’onda è corta.',
        ),
    ],
    avanzato=True,
)

m(
    'pb35-calore',
    'il calore di una civiltà',
    [k('calore di scarto'), k('eccesso infrarosso')],
    'media',
    90,
    [v('f', 0.10, 10.00, 0.01)],
    ['max(0,abs(f-8)-0.3)', 'max(0,abs((sqrt(1+f)-1)/pow(f,0.25)-1)-0.03)'],
    '100*(pow(1+f,0.25)-1)',
    'risposta-100*(pow(1+f,0.25)-1)',
    'Una civiltà usa una potenza pari a \\({{f|2}}\\) volte quella che il suo pianeta riceve dalla stella, e tutta finisce in calore irradiato. Di quanto per cento cresce la temperatura effettiva del pianeta, che va con la radice quarta della potenza irradiata?',
    'Il pianeta irradia \\(1+{{f|2}}\\) volte la potenza di prima, e la temperatura cresce di un fattore \\({{pow(1+f,0.25)|4}}\\), con un aumento di circa \\({{risposta|1}}\\%\\). La Terra, con due parti su diecimila, cambia di 0,005%: le civiltà di scala planetaria restano fuori portata.',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('100*f/4', 'La radice quarta va calcolata per intero.'),
        ('100*f', 'La temperatura va con la radice quarta della potenza.'),
        ('100*(sqrt(1+f)-1)', 'La temperatura va con la radice quarta della potenza.'),
        ('100*pow(f,0.25)', 'La potenza irradiata è \\(1+f\\) volte quella di prima.'),
    ],
)

m(
    'pb35-bolla',
    'le stelle raggiunte dalla radio',
    [k('tecnofirma')],
    'media',
    90,
    [v('r', 10, 150), vs('dens', [0.08, 0.10, 0.12])],
    ['abs(r)'],
    'dens*4/3*pi*pow(r/3.26,3)',
    'risposta-dens*4/3*pi*pow(r/3.26,3)',
    'Le prime trasmissioni radio terrestri hanno raggiunto una sfera di \\({{r}}\\) anni luce di raggio, con 3,26 anni luce per parsec. Vicino al Sole ci sono circa \\({{dens|2}}\\) stelle per parsec cubo. Quante stelle contiene la sfera?',
    'Il raggio è \\({{r/3.26|1}}\\) parsec e il volume \\(\\tfrac43\\pi\\cdot{{r/3.26|1}}^3\\simeq'
    + sci('4/3*pi*pow(r/3.26,3)')
    + '\\ \\mathrm{pc^3}\\): le stelle sono circa \\({{risposta|0}}\\). La maggior parte delle nostre emissioni, però, è troppo debole per essere rivelata a quelle distanze.',
    format='\\({{valore|0}}\\)',
    distractors=[
        ('dens*4/3*pi*pow(r,3)', 'Il raggio va convertito in parsec.'),
        ('dens*4*pi*pow(r/3.26,3)', 'Il volume della sfera è \\(\\tfrac43\\pi r^3\\).'),
        ('dens*4/3*pi*pow(r/3.26,2)', 'Il volume va con il cubo del raggio.'),
        ('dens*4/3*pi*pow(r*3.26,3)', 'Un parsec vale 3,26 anni luce: il raggio in parsec è minore.'),
    ],
)

m(
    'pb35-colonie',
    'attraversare la Galassia',
    [k('paradosso di Fermi')],
    'base',
    80,
    [v('D', 10000, 100000, 1000), v('b', 0.1, 10.0, 0.1)],
    ['abs(D)'],
    'D/(b/100)',
    'risposta/(D/(b/100))-1',
    'Una civiltà si espande fra le stelle a \\({{b|1}}\\) centesimi della velocità della luce. Quanti anni impiega ad attraversare \\({{D}}\\) anni luce?',
    'Il tempo è \\({{D}}/{{b/100|3}}\\simeq'
    + sci('risposta')
    + '\\) anni, una piccola frazione dei più di dieci miliardi di anni della Galassia. Da qui la domanda di Fermi: dove sono tutti?',
    format='\\(' + sci('valore') + '\\) anni',
    distractors=[
        ('D*b/100', 'Il tempo è la distanza divisa per la velocità.'),
        ('D/b', 'La velocità va espressa come frazione della velocità della luce.'),
        ('D', 'Quello è il tempo alla velocità della luce.'),
        ('2*D/(b/100)', 'Si chiede il tempo di una sola traversata.'),
    ],
)

m(
    'pb35-messaggi',
    'domanda e risposta',
    [k('durata di una civiltà')],
    'media',
    100,
    [v('N', 10, 10000, 10)],
    ['abs(N)'],
    '2*cbrt(7.854e12/N)',
    'risposta/(2*cbrt(7.854e12/N))-1',
    'Supponiamo che \\({{N}}\\) civiltà siano distribuite in un disco di raggio 50 000 anni luce e spessore 1000 anni luce, con volume \\(7{,}85\\cdot10^{12}\\) anni luce cubi. Con la distanza tipica pari alla radice cubica del volume per civiltà, quanti anni richiedono andata e ritorno di un messaggio?',
    'Il volume per civiltà è \\('
    + sci('7.854e12/N')
    + '\\), la cui radice cubica vale circa \\('
    + sci('cbrt(7.854e12/N)')
    + '\\) anni luce; andata e ritorno richiedono circa \\('
    + sci('risposta')
    + '\\) anni. Va confrontato con la durata di una civiltà: con \\(L\\) di diecimila anni è possibile al più qualche scambio.',
    format='\\(' + sci('valore') + '\\) anni',
    distractors=[
        ('cbrt(7.854e12/N)', 'Quello è il tempo di sola andata.'),
        ('2*sqrt(7.854e12/N)', 'La distanza tipica è la radice cubica del volume per civiltà.'),
        ('2*cbrt(7.854e12)/N', 'Va estratta la radice cubica del volume per civiltà.'),
        ('2*7.854e12/N', 'La distanza tipica è la radice cubica del volume per civiltà.'),
    ],
)

m(
    'pb35-industria',
    'gas che la natura non produce',
    [k('inquinante atmosferico artificiale'), k('tecnofirma')],
    'media',
    80,
    [v('x', 5, 500, 5)],
    ['abs(x)'],
    '1',
    '0',
    'Lo spettro di un pianeta mostra clorofluorocarburi, con circa \\({{x}}\\) parti per mille miliardi. Perché sarebbero una tecnofirma?',
    'Nessun processo naturale noto li produce: sulla Terra esistono soltanto per opera dell’industria. Il metodo, però, è poco sensibile, e troverebbe soltanto civiltà con un’industria molto più intensa della nostra.',
    choices=[
        ('perché nessun processo naturale noto li produce', None),
        ('perché li producono i microrganismi', 'Sulla Terra li produce soltanto l’industria.'),
        ('perché assorbono la luce ultravioletta', 'Conta la loro origine, impossibile senza tecnologia.'),
        ('perché sono gas nobili', 'Sono composti di carbonio, cloro e fluoro.'),
        ('perché indicano acqua liquida', 'La loro presenza riguarda la chimica industriale.'),
    ],
)

m(
    'pb35-biofirma',
    'tecnofirme e biofirme',
    [k('biofirma'), k('tecnofirma')],
    'base',
    70,
    [v('d', 10, 1000, 10)],
    ['abs(d)'],
    '1',
    '0',
    'Un pianeta a \\({{d}}\\) anni luce potrebbe mostrare una biofirma o una tecnofirma. Che cosa le distingue?',
    'Una biofirma indica la presenza di vita di qualunque genere, una tecnofirma quella di una tecnologia. Le tecnofirme deliberate sono rilevabili a distanze molto maggiori; la loro durata nel tempo resta ignota.',
    choices=[
        ('l’una indica vita di qualunque genere, l’altra una tecnologia', None),
        (
            'l’una si vede nel visibile, l’altra soltanto nel radio',
            'Le tecnofirme comprendono anche luce, calore e gas.',
        ),
        ('le biofirme sono sempre più facili da rivelare', 'Le tecnofirme deliberate si vedono da molto più lontano.'),
        ('le tecnofirme durano miliardi di anni', 'La durata di una tecnologia è ignota.'),
        ('sono la stessa cosa con nomi diversi', 'Indicano due cose diverse: vita e tecnologia.'),
    ],
)

m(
    'pb35-stretta',
    'un segnale troppo stretto',
    [k('segnale a banda stretta')],
    'base',
    70,
    [v('w', 0.1, 3.0, 0.1)],
    ['abs(w)'],
    '1',
    '0',
    'Un radiotelescopio registra un segnale largo \\({{w|1}}\\ \\mathrm{Hz}\\), presente soltanto in direzione di una stella. Perché la larghezza è un indizio di origine artificiale?',
    'Le sorgenti naturali più strette, i maser cosmici, occupano almeno centinaia di hertz per l’agitazione termica e i moti del gas; un trasmettitore concentra la potenza in un hertz o meno, la scelta più efficiente per farsi sentire lontano.',
    choices=[
        ('perché le righe naturali più strette occupano centinaia di hertz', None),
        ('perché i segnali naturali sono sempre più deboli', 'Conta la larghezza, più che l’intensità.'),
        ('perché le stelle non emettono onde radio', 'Molte stelle emettono onde radio, su bande larghe.'),
        ('perché il segnale è largo esattamente un hertz', 'Conta che sia più stretto di qualunque sorgente naturale.'),
        ('perché viene dalla banda dell’acqua', 'La frequenza da sola non basta.'),
    ],
)

m(
    'pb35-pozza',
    'la pozza d’acqua',
    [k("banda dell'acqua")],
    'media',
    80,
    [v('n', 50, 1000, 25)],
    ['abs(n)'],
    '1',
    '0',
    'Un ricevitore con \\({{n}}\\) milioni di canali ascolta fra 1420 e 1720 MHz. Perché molti programmi SETI preferiscono questa fascia?',
    'È la banda dell’acqua, o pozza d’acqua: fra la riga dell’idrogeno e quelle dell’ossidrile, i prodotti della scissione dell’acqua, dentro la finestra delle microonde dove il rumore del cielo è minimo. Un luogo d’incontro naturale per civiltà diverse.',
    choices=[
        ('perché sta fra le righe di H e OH, nella finestra di rumore minimo', None),
        ('perché lì il vapore acqueo assorbe di più', 'La riga del vapore acqueo è a 22 GHz, dove il rumore è alto.'),
        ('perché lì il sincrotrone della Galassia è massimo', 'Il sincrotrone domina sotto circa 1 GHz.'),
        ('perché lì trasmettono le televisioni terrestri', 'Le interferenze sono un ostacolo da evitare.'),
        ('perché è l’unica banda che attraversa lo spazio', 'Anche altre frequenze attraversano lo spazio.'),
    ],
)

m(
    'pb35-onoff',
    'presente anche fuori dalla stella',
    [k('interferenza di origine umana'), k('falso positivo')],
    'media',
    80,
    [v('x', 0.01, 0.50, 0.02)],
    ['abs(x)'],
    '1',
    '0',
    'Un segnale stretto, con deriva di \\({{x|2}}\\ \\mathrm{Hz/s}\\), compare sia quando il telescopio punta la stella sia nelle posizioni di confronto vicine. Che cosa si conclude?',
    'È un’interferenza di origine umana entrata dai lobi laterali dell’antenna: un segnale extraterrestre dovrebbe comparire soltanto puntando la stella. Satelliti, radar, telefoni e perfino forni a microonde hanno prodotto falsi positivi.',
    choices=[
        ('che è un’interferenza di origine umana', None),
        ('che è un segnale extraterrestre confermato', 'Un segnale celeste scompare nelle posizioni di confronto.'),
        ('che la stella ha una megastruttura', 'Il segnale è presente anche lontano dalla stella.'),
        (
            'che proviene dalla banda dell’acqua',
            'La frequenza conta meno del comportamento nelle posizioni di confronto.',
        ),
        ('che la deriva prova un’origine lontana', 'La deriva da sola non basta.'),
    ],
)

m(
    'pb35-verifica',
    'prima di annunciare',
    [k('verifica indipendente')],
    'base',
    70,
    [v('h', 2, 48, 2)],
    ['abs(h)'],
    '1',
    '0',
    'Un osservatorio ha seguito per \\({{h}}\\) ore un segnale che supera tutti i controlli interni. Che cosa prevede la dichiarazione di principi dell’Accademia internazionale di astronautica?',
    'La verifica indipendente: conferme con altri osservatori e strumenti prima di qualsiasi annuncio, dati resi disponibili e nessuna risposta prima di consultazioni internazionali. BLC1, che superò i primi controlli, era un’interferenza.',
    choices=[
        ('conferme con altri osservatori e strumenti prima di annunciare', None),
        ('un annuncio immediato alla stampa', 'Il segnale va prima confermato in modo indipendente.'),
        ('una risposta immediata alla sorgente', 'Ogni risposta attende consultazioni internazionali.'),
        ('tenere segreti i dati', 'I dati vanno resi disponibili.'),
        ('cancellare il segnale dai registri', 'Il segnale va verificato e documentato.'),
    ],
)

m(
    'pb35-dyson',
    'una stella che scalda troppo',
    [k('megastruttura'), k('eccesso infrarosso')],
    'media',
    80,
    [v('x', 5, 60, 2.5)],
    ['abs(x)'],
    '1',
    '0',
    'Una stella è più debole del previsto nel visibile di circa il \\({{x|1}}\\) per cento e mostra un eccesso di infrarosso. Quale tecnofirma è compatibile, e quale alternativa va esclusa?',
    'Una megastruttura che cattura l’energia della stella e la riemette come calore, come immaginò Dyson nel 1960; va esclusa la polvere calda, che produce lo stesso eccesso infrarosso. Le ricerche nei cataloghi infrarossi non hanno trovato finora candidati convincenti.',
    choices=[
        ('una megastruttura, da distinguere dalla polvere calda', None),
        ('un segnale a banda stretta, da distinguere dai radar', 'L’eccesso infrarosso è un segno termico.'),
        (
            'un inquinante industriale, da distinguere dal metano',
            'Gli inquinanti si cercano negli spettri delle atmosfere.',
        ),
        (
            'un’illuminazione artificiale, da distinguere dalle aurore',
            'Le luci riguardano l’emisfero notturno di un pianeta.',
        ),
        ('nessuna: l’eccesso infrarosso prova una civiltà', 'La polvere produce eccessi simili.'),
    ],
)

m(
    'pb35-kic',
    'cali che dipendono dal colore',
    [k('anomalia di transito'), k('megastruttura')],
    'media',
    80,
    [v('x', 3, 22)],
    ['abs(x)'],
    '1',
    '0',
    'Una stella mostra cali di luce irregolari, i più profondi pari a \\({{x}}\\) centesimi della sua luce, senza periodicità, più profondi nel blu che nel rosso. Che cosa li produce più probabilmente?',
    'La polvere: oscura in modo diverso i diversi colori, mentre una struttura opaca oscurerebbe tutti i colori allo stesso modo. Così si risolse nel 2016-2018 l’anomalia di transito della stella KIC 8462852.',
    choices=[
        ('nubi di polvere', None),
        ('una megastruttura opaca', 'Una struttura opaca oscurerebbe tutti i colori allo stesso modo.'),
        ('un pianeta gigante', 'Un pianeta darebbe cali periodici e uguali.'),
        ('un’interferenza radio', 'I cali riguardano la luce visibile.'),
        ('l’oscuramento al bordo', 'L’oscuramento al bordo modella i transiti ordinari.'),
    ],
)

m(
    'pb35-luci',
    'luci sul lato notturno',
    [k('illuminazione artificiale')],
    'media',
    80,
    [v('p', 5, 100, 5)],
    ['abs(p)'],
    '1',
    '0',
    'Sull’emisfero notturno di un pianeta un futuro telescopio rivela una luce debole, circa \\({{p}}\\) volte meno intensa di quella riflessa dal lato illuminato, con lo spettro a righe delle lampade a vapori di sodio. Che cosa sarebbe?',
    'Illuminazione artificiale: una tecnofirma luminosa, con uno spettro diverso da quello di aurore, fulmini o vulcani. Misurarla richiede di separare il lato notturno dal disco luminoso del pianeta e dalla stella.',
    choices=[
        ('un’illuminazione artificiale', None),
        ('un’aurora polare', 'Le aurore hanno le righe dell’ossigeno e dell’azoto.'),
        ('luce stellare riflessa', 'Il lato notturno è in ombra.'),
        ('un eccesso infrarosso', 'Si tratta di luce visibile con righe precise.'),
        ('una biofirma di superficie', 'Le lampade sono un prodotto della tecnologia.'),
    ],
)

m(
    'pb35-fermi',
    'dove sono tutti?',
    [k('paradosso di Fermi')],
    'base',
    70,
    [v('b', 0.5, 5.5, 0.25)],
    ['abs(b)'],
    '1',
    '0',
    'Una civiltà che viaggiasse a \\({{b|2}}\\) centesimi della velocità della luce colonizzerebbe la Galassia in qualche decina di milioni di anni, molto meno della sua età. Eppure non vediamo traccia di visitatori. Come si chiama questa tensione?',
    'È il paradosso di Fermi, nato da una domanda a pranzo a Los Alamos nel 1950 e sviluppato da Hart nel 1975. Contiene ipotesi non verificabili sul comportamento di civiltà sconosciute, e indica dove cercare più che dimostrare qualcosa.',
    choices=[
        ('il paradosso di Fermi', None),
        ('l’equazione di Drake', 'L’equazione organizza i fattori che stimano il numero di civiltà.'),
        ('il grande filtro', 'Il grande filtro è una possibile risposta al paradosso.'),
        ('la Terra rara', 'La Terra rara è una possibile risposta al paradosso.'),
        ('la panspermia', 'La panspermia riguarda il trasferimento di organismi fra pianeti.'),
    ],
)

m(
    'pb35-filtro',
    'un passaggio improbabile',
    [k('grande filtro')],
    'media',
    80,
    [v('n', 3, 25)],
    ['abs(n)'],
    '1',
    '0',
    'Fra chimica prebiotica e civiltà capace di espandersi si contano \\({{n}}\\) passaggi. Secondo un’ipotesi, uno di essi sarebbe superato quasi da nessuno. Come si chiama l’ipotesi, e qual è la questione aperta?',
    'È il grande filtro di Robin Hanson, del 1998. La questione aperta è se il passaggio difficile sia dietro di noi, già superato, o davanti, nel nostro futuro.',
    choices=[
        ('il grande filtro: resta da capire se è dietro o davanti a noi', None),
        (
            'l’equazione di Drake: resta da misurare il ritmo di formazione stellare',
            'Il ritmo di formazione stellare è già noto.',
        ),
        (
            'la panspermia: resta da capire da dove viene la vita',
            'La panspermia riguarda il trasferimento di organismi.',
        ),
        (
            'la pozza d’acqua: resta da capire su quale frequenza ascoltare',
            'La pozza d’acqua è una fascia di frequenze.',
        ),
        (
            'il paradosso di Fermi: resta da contare le stelle',
            'Il numero di stelle è noto entro un fattore di qualche unità.',
        ),
    ],
)

m(
    'pb35-soluzione',
    'un silenzio apparente',
    [k('soluzione del paradosso')],
    'media',
    80,
    [v('x', 2, 40, 2)],
    ['abs(x)'],
    '1',
    '0',
    'Una stima indica che la ricerca radio ha esplorato una frazione dello spazio dei parametri paragonabile a una vasca rispetto agli oceani; un ricercatore ne ricava \\({{x}}\\) diagrammi. A quale famiglia di soluzioni del paradosso appartiene l’argomento?',
    'Alla famiglia del silenzio apparente: abbiamo cercato troppo poco. Le altre due famiglie sostengono che le civiltà siano rare o assenti, oppure che esistano senza viaggiare, espandersi o comunicare come ci aspettiamo.',
    choices=[
        ('al silenzio apparente: abbiamo cercato troppo poco', None),
        ('alla rarità delle civiltà', 'L’argomento riguarda la ricerca, più che il numero di civiltà.'),
        ('alla Terra rara', 'La Terra rara sostiene che la vita complessa sia rarissima.'),
        ('al grande filtro', 'Il grande filtro riguarda un passaggio evolutivo improbabile.'),
        ('alle civiltà che durano poco', 'L’argomento riguarda la nostra ricerca.'),
    ],
)

m(
    'pb35-durata',
    'quanto dura una civiltà',
    [k('durata di una civiltà')],
    'base',
    70,
    [v('L', 100, 10000, 100)],
    ['abs(L)'],
    '1',
    '0',
    'Un modello dell’equazione di Drake assume che la fase comunicante duri \\({{L}}\\) anni. Che cosa sappiamo davvero di questa durata?',
    'Soltanto che la nostra civiltà trasmette onde radio da circa un secolo: la durata è uno dei fattori ignoti di molti ordini di grandezza, e il numero di civiltà presenti le è proporzionale.',
    choices=[
        ('soltanto che la nostra trasmette da circa un secolo', None),
        ('che è di circa diecimila anni', 'Il valore è una scelta del modello.'),
        ('che è nota entro un fattore due', 'È ignota di molti ordini di grandezza.'),
        ('che conta poco nel risultato', 'Il numero di civiltà le è proporzionale.'),
        ('che è uguale all’età della Galassia', 'La durata è ignota di molti ordini di grandezza.'),
    ],
)

m(
    'pb35-uso',
    'organizzare l’ignoranza',
    [k('equazione di Drake')],
    'media',
    80,
    [v('e', 2, 22)],
    ['abs(e)'],
    '1',
    '0',
    'Due stime dell’equazione di Drake, una ottimista e una pessimista, differiscono di \\({{e}}\\) ordini di grandezza. Come va usata l’equazione?',
    'Come un modo per organizzare le domande: i fattori astronomici sono oggi noti, quelli biologici e la durata restano ignoti di molti ordini di grandezza. L’equazione mostra quali misure servirebbero, più che dare un numero.',
    choices=[
        ('per organizzare le incognite e indicare le misure che servono', None),
        ('come una previsione precisa del numero di civiltà', 'Il risultato varia di molti ordini di grandezza.'),
        ('per calcolare la distanza della civiltà più vicina', 'Serve anche un modello della loro distribuzione.'),
        ('per dimostrare che siamo soli', 'Il silenzio è compatibile con molte ipotesi.'),
        ('per stimare l’età della Galassia', 'L’età della Galassia si misura in altri modi.'),
    ],
)

m(
    'pb35-seti',
    'che cosa fa SETI',
    [k('SETI')],
    'base',
    70,
    [v('y', 1960, 2026, 3)],
    ['abs(y)'],
    '1',
    '0',
    'Nel \\({{y}}\\) un programma SETI analizza i dati di un radiotelescopio. Che cosa lo distingue dallo studio degli oggetti volanti non identificati?',
    'SETI cerca segnali a distanze interstellari con strumenti calibrati, protocolli di verifica e dati pubblici. Le segnalazioni di oggetti nel cielo terrestre sono un problema diverso, da affrontare con gli strumenti dell’osservazione atmosferica.',
    choices=[
        ('cerca segnali interstellari con strumenti calibrati e dati pubblici', None),
        ('cerca astronavi nell’atmosfera terrestre', 'SETI cerca segnali a distanze interstellari.'),
        ('si basa sulle testimonianze oculari', 'SETI usa misure strumentali.'),
        ('trasmette messaggi a tutte le stelle', 'SETI ascolta; le trasmissioni sono rarissime.'),
        ('ha già confermato un segnale artificiale', 'Nessun segnale è stato confermato.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('biology-35')
