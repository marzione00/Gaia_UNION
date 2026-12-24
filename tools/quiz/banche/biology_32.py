# Banca di biology-32 «Atmosfere degli esopianeti e JWST» (2.6.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('biology-32')
k = lambda *p: cerca(C, *p)
B = Banca('biology-32', 106, 'Biologia', 'base', 'Atmosfere degli esopianeti e JWST · modelli parametrici')
m = B.modello


def sci(x, d=2):
    return '{{' + f'{x}/pow(10,floor(log10({x})))|{d}' + '}}\\cdot10^{' + '{{' + f'floor(log10({x}))' + '}}' + '}'


m(
    'pb32-altezza',
    'quanto si estende un’atmosfera',
    [k('altezza di scala'), k('massa molare media')],
    'base',
    80,
    [v('T', 150, 2500, 10), vs('Mm', [2.3, 2.5, 16, 18, 28, 29, 44]), v('g', 3.0, 30.0, 0.5)],
    ['max(0,abs(g-9.81)-0.5)'],
    '8.314*T/(Mm*g)',
    'risposta/(8.314*T/(Mm*g))-1',
    'Un’atmosfera con massa molare media \\({{Mm|1}}\\ \\mathrm{g/mol}\\), a \\({{T}}\\ \\mathrm K\\), avvolge un pianeta con gravità \\({{g|1}}\\ \\mathrm{m/s^2}\\). Quanto vale l’altezza di scala \\(H=RT/(\\mathcal Mg)\\), con \\(R=8{,}314\\ \\mathrm{J/(mol\\,K)}\\)?',
    'Con la massa molare in kg/mol si ha \\(H=8{,}314\\cdot{{T}}/({{Mm/1000|4}}\\cdot{{g|1}})\\ \\mathrm m\\simeq'
    + sci('risposta')
    + '\\ \\mathrm{km}\\). Circa 550 km per un gioviano caldo di idrogeno, circa 8,5 km per l’aria terrestre.',
    format='\\(' + sci('valore') + '\\ \\mathrm{km}\\)',
    distractors=[
        ('8.314*T/(Mm*g)/1000', 'La massa molare va espressa in kg/mol.'),
        ('8.314*T/(Mm*9.81)', 'Va usata la gravità del pianeta.'),
        ('8.314*T*g/Mm', 'La gravità sta al denominatore.'),
        ('8.314*T/g', 'Conta anche la massa molare media.'),
    ],
)

m(
    'pb32-segnale',
    'un anello di gas attorno al disco',
    [k('spettro di trasmissione'), k('anello atmosferico')],
    'media',
    100,
    [v('H', 5, 1000, 5), v('Rp', 0.8, 15.0, 0.2), v('Rs', 0.10, 1.50, 0.01)],
    ['abs(H)'],
    '2*H*Rp*6371/pow(Rs*695700,2)*1e6',
    'risposta/(2*H*Rp*6371/pow(Rs*695700,2)*1e6)-1',
    'Un pianeta di \\({{Rp|1}}\\) raggi terrestri, 6371 km ciascuno, con altezza di scala di \\({{H}}\\ \\mathrm{km}\\), transita davanti a una stella di \\({{Rs|2}}\\) raggi solari, 695 700 km ciascuno. Di quante parti per milione cambia la profondità del transito per un’altezza di scala, con \\(\\Delta\\delta\\approx2HR_p/R_s^2\\)?',
    'L’anello ha area \\(2\\pi R_pH\\); divisa per \\(\\pi R_s^2\\) dà \\(\\Delta\\delta\\simeq'
    + sci('risposta')
    + '\\) parti per milione. Per la Terra davanti al Sole circa 0,22 ppm; una banda intensa vale qualche altezza di scala.',
    format='\\(' + sci('valore') + '\\) ppm',
    distractors=[
        ('H*Rp*6371/pow(Rs*695700,2)*1e6', 'L’anello ha area \\(2\\pi R_pH\\).'),
        ('2*H*Rp*6371/(Rs*695700)*1e6', 'Il disco della stella ha area \\(\\pi R_s^2\\).'),
        ('pow(H/(Rs*695700),2)*1e6', 'L’area dell’anello è proporzionale al raggio del pianeta.'),
        ('2*H*Rp/pow(Rs,2)*1e6', 'Raggi e altezza di scala vanno espressi nella stessa unità.'),
    ],
)

m(
    'pb32-rapporto',
    'idrogeno contro gas pesanti',
    [k('massa molare media'), k('altezza di scala')],
    'base',
    80,
    [v('TA', 200, 2000, 50), vs('MA', [2.3, 2.5, 4.0]), v('TB', 200, 2000, 50), vs('MB', [16, 18, 28, 29, 32, 44])],
    ['max(0,abs(TA-TB)-40)'],
    'TA*MB/(TB*MA)',
    'risposta-TA*MB/(TB*MA)',
    'Due pianeti hanno la stessa gravità. L’atmosfera di A ha massa molare media \\({{MA|1}}\\ \\mathrm{g/mol}\\) e temperatura \\({{TA}}\\ \\mathrm K\\); quella di B \\({{MB}}\\ \\mathrm{g/mol}\\) e \\({{TB}}\\ \\mathrm K\\). Quanto vale il rapporto \\(H_A/H_B\\) fra le altezze di scala?',
    'Con \\(H=RT/(\\mathcal Mg)\\) e la stessa gravità, \\(H_A/H_B=(T_A/T_B)(\\mathcal M_B/\\mathcal M_A)\\simeq{{risposta|2}}\\). A parità di temperatura un’atmosfera di idrogeno ed elio si estende circa dodici volte più di una di azoto.',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('TA*MA/(TB*MB)', 'L’altezza di scala è inversamente proporzionale alla massa molare.'),
        ('TB*MB/(TA*MA)', 'L’altezza di scala è proporzionale alla temperatura.'),
        ('MB/MA', 'Conta anche il rapporto fra le temperature.'),
        ('sqrt(TA*MB/(TB*MA))', 'L’altezza di scala è proporzionale a \\(T/\\mathcal M\\), senza radici.'),
    ],
)

m(
    'pb32-stella',
    'perché le nane rosse',
    [k('spettro di trasmissione'), k('rapporto segnale-rumore')],
    'base',
    70,
    [v('Rs', 0.08, 0.70, 0.01)],
    ['abs(Rs)'],
    '1/pow(Rs,2)',
    'risposta-1/pow(Rs,2)',
    'Lo stesso pianeta, con la stessa atmosfera, orbita attorno a una stella di \\({{Rs|2}}\\) raggi solari invece che attorno al Sole. Di quante volte cresce il segnale di un’altezza di scala nello spettro di trasmissione?',
    'Il segnale \\(2HR_p/R_s^2\\) è inversamente proporzionale al quadrato del raggio della stella: cresce di \\(1/{{Rs|2}}^2\\simeq{{risposta|1}}\\) volte. Per questo le prime atmosfere di pianeti rocciosi si cercano attorno alle nane rosse.',
    format='\\({{valore|1}}\\)',
    distractors=[
        ('1/Rs', 'Conta l’area del disco della stella.'),
        ('1/pow(Rs,3)', 'Conta l’area del disco della stella, proporzionale a \\(R_s^2\\).'),
        ('1/sqrt(Rs)', 'Conta l’area del disco della stella.'),
        ('2/pow(Rs,2)', 'Il fattore 2 dell’anello compare per entrambe le stelle e si semplifica.'),
    ],
)

m(
    'pb32-rayleigh',
    'il blu diffuso',
    [k('diffusione di Rayleigh')],
    'base',
    70,
    [v('L1', 0.30, 0.55, 0.01), v('L2', 0.60, 1.20, 0.02)],
    ['abs(L1)'],
    'pow(L2/L1,4)',
    'risposta-pow(L2/L1,4)',
    'La sezione d’urto della diffusione di Rayleigh è proporzionale a \\(\\lambda^{-4}\\). Di quante volte la luce a \\({{L1|2}}\\ \\mu\\mathrm m\\) è diffusa più di quella a \\({{L2|2}}\\ \\mu\\mathrm m\\)?',
    'Il rapporto è \\(({{L2|2}}/{{L1|2}})^4\\simeq{{risposta|1}}\\). Per questo il cielo è azzurro, il Sole al tramonto è rosso e il raggio apparente di un pianeta cresce verso il blu.',
    format='\\({{valore|1}}\\)',
    distractors=[
        ('pow(L2/L1,2)', 'La sezione d’urto va con la quarta potenza.'),
        ('L2/L1', 'La sezione d’urto va con la quarta potenza.'),
        ('pow(L2/L1,3)', 'La sezione d’urto va con la quarta potenza.'),
        ('pow(L2/L1,4)/2', 'Il rapporto fra le sezioni d’urto è \\((\\lambda_2/\\lambda_1)^4\\).'),
    ],
)

m(
    'pb32-pendenza',
    'la pendenza verso il blu',
    [k('diffusione di Rayleigh'), k('altezza di scala')],
    'alta',
    120,
    [v('s', 10, 400, 5), v('L1', 0.30, 0.55, 0.01), v('L2', 0.60, 1.20, 0.02)],
    ['abs(s)'],
    '4*ln(L2/L1)*s',
    'risposta-4*ln(L2/L1)*s',
    'Per la diffusione di Rayleigh il raggio apparente varia come \\(dR_p/d\\ln\\lambda=-4H\\). Un pianeta dà \\({{s}}\\) parti per milione per altezza di scala. Di quanto diminuisce la profondità del transito da \\({{L1|2}}\\) a \\({{L2|2}}\\ \\mu\\mathrm m\\)?',
    'Il raggio scende di \\(4H\\ln({{L2|2}}/{{L1|2}})\\simeq{{4*ln(L2/L1)|2}}\\,H\\), e la profondità di circa \\({{risposta|0}}\\) parti per milione. La pendenza misura l’altezza di scala, cioè il rapporto fra temperatura e massa molare.',
    format='\\({{valore|0}}\\) ppm',
    distractors=[
        ('4*log10(L2/L1)*s', 'Nella legge compare il logaritmo naturale.'),
        ('ln(L2/L1)*s', 'La pendenza vale quattro altezze di scala per ogni fattore \\(\\mathrm e\\).'),
        ('pow(L2/L1,4)*s', 'La variazione del raggio è logaritmica nella lunghezza d’onda.'),
        ('4*(L2/L1)*s', 'Nella legge compare il logaritmo del rapporto.'),
    ],
    avanzato=True,
)

m(
    'pb32-numero',
    'dai numeri d’onda alle lunghezze d’onda',
    [k('banda di assorbimento')],
    'base',
    70,
    [v('nu', 500, 4000, 7)],
    ['abs(nu)'],
    '1e4/nu',
    'risposta-1e4/nu',
    'I chimici indicano una banda di assorbimento con il numero d’onda, qui \\({{nu}}\\ \\mathrm{cm^{-1}}\\). Quale lunghezza d’onda ha, in micrometri?',
    'Si ha \\(\\lambda=10^4/\\tilde\\nu\\simeq{{risposta|2}}\\ \\mu\\mathrm m\\), perché un centimetro vale \\(10^4\\) micrometri. Le bande dell’anidride carbonica a 2349 e 667 cm⁻¹ cadono a 4,26 e 15 micrometri.',
    format='\\({{valore|2}}\\ \\mu\\mathrm m\\)',
    distractors=[
        ('1e3/nu', 'Un centimetro vale \\(10^4\\) micrometri.'),
        ('1e7/nu', 'Quel valore è in nanometri.'),
        ('nu/1e3', 'La lunghezza d’onda è l’inverso del numero d’onda.'),
        ('1e2/nu', 'Un centimetro vale \\(10^4\\) micrometri.'),
    ],
)

PL = '(exp(14388/(L*Ts))-1)/(exp(14388/(L*Tp))-1)'
m(
    'pb32-eclissi',
    'la luce propria del pianeta',
    [k('eclissi secondaria'), k('legge di Planck')],
    'alta',
    130,
    [v('kr', 0.040, 0.150, 0.005), v('Tp', 600, 2500, 20), v('Ts', 3000, 7000, 50), v('L', 3.0, 25.0, 0.5)],
    ['max(0,abs(' + PL + '/(Tp/Ts)-1)-0.05)'],
    'kr*kr*' + PL + '*1e6',
    'risposta/(kr*kr*' + PL + '*1e6)-1',
    'Un pianeta a \\({{Tp}}\\ \\mathrm K\\), con \\(R_p/R_s={{kr|3}}\\), orbita una stella a \\({{Ts}}\\ \\mathrm K\\). Approssimando entrambi come corpi neri, con \\(x=14\\,388/(\\lambda T)\\) e \\(B_\\lambda(T_p)/B_\\lambda(T_s)=(\\mathrm e^{x_s}-1)/(\\mathrm e^{x_p}-1)\\), quanto è profonda l’eclissi secondaria a \\({{L|1}}\\ \\mu\\mathrm m\\)?',
    'Si ha \\(x_p\\simeq{{14388/(L*Tp)|2}}\\) e \\(x_s\\simeq{{14388/(L*Ts)|3}}\\); il rapporto delle radianze vale circa \\('
    + sci(PL)
    + '\\) e la profondità \\({{kr|3}}^2\\) volte tanto, circa \\('
    + sci('risposta')
    + '\\) ppm. Nell’infrarosso il contrasto è molto più favorevole che nel visibile.',
    format='\\(' + sci('valore') + '\\) ppm',
    distractors=[
        (
            'kr*kr*Tp/Ts*1e6',
            'Il rapporto \\(T_p/T_s\\) vale soltanto a lunghezze d’onda molto lunghe: va usata la legge di Planck.',
        ),
        (
            'kr*kr*pow(Tp/Ts,4)*1e6',
            'La quarta potenza riguarda la luce totale; a una sola lunghezza d’onda serve la legge di Planck.',
        ),
        ('kr*' + PL + '*1e6', 'Il rapporto fra le aree dei dischi è \\((R_p/R_s)^2\\).'),
        (
            'kr*kr*(exp(14388/(L*Tp))-1)/(exp(14388/(L*Ts))-1)*1e6',
            'La stella calda ha la radianza maggiore: il rapporto è minore di uno.',
        ),
    ],
    avanzato=True,
)

m(
    'pb32-bolometrica',
    'tutta la luce del pianeta',
    [k('occultazione'), k('eclissi secondaria')],
    'media',
    90,
    [v('kr', 0.040, 0.150, 0.005), v('Tp', 600, 2500, 20), v('Ts', 3000, 7000, 50)],
    ['abs(kr)'],
    'kr*kr*pow(Tp/Ts,4)*1e6',
    'risposta/(kr*kr*pow(Tp/Ts,4)*1e6)-1',
    'Un pianeta a \\({{Tp}}\\ \\mathrm K\\), con \\(R_p/R_s={{kr|3}}\\), orbita una stella a \\({{Ts}}\\ \\mathrm K\\). Con la legge di Stefan–Boltzmann, quale frazione della luce totale scompare durante l’occultazione del pianeta, in parti per milione?',
    'La luce emessa è proporzionale all’area per \\(T^4\\): \\({{kr|3}}^2\\cdot({{Tp}}/{{Ts}})^4\\simeq'
    + sci('risposta')
    + '\\) ppm. Su tutto lo spettro il contrasto è piccolo; nell’infrarosso, dove il pianeta emette di più, cresce.',
    format='\\(' + sci('valore') + '\\) ppm',
    distractors=[
        ('kr*kr*Tp/Ts*1e6', 'La luce totale va con la quarta potenza della temperatura.'),
        ('kr*pow(Tp/Ts,4)*1e6', 'Il rapporto fra le aree è \\((R_p/R_s)^2\\).'),
        ('kr*kr*pow(Tp/Ts,2)*1e6', 'La luce totale va con la quarta potenza della temperatura.'),
        ('pow(Tp/Ts,4)*1e6', 'Conta anche il rapporto fra le aree dei dischi.'),
    ],
)

TB = '14388/(L*ln(1+(exp(14388/(L*Ts))-1)*kr*kr/(D*1e-6)))'
m(
    'pb32-brillanza',
    'la temperatura di brillanza',
    [k('temperatura di brillanza'), k('legge di Planck')],
    'alta',
    140,
    [v('kr', 0.050, 0.150, 0.005), v('Ts', 2500, 6500, 50), v('L', 4, 25), v('D', 50, 5000, 50)],
    ['max(0,' + TB + '-150)', 'max(0,4000-' + TB + ')', 'max(0,abs(Ts*D*1e-6/(kr*kr)/' + TB + '-1)-0.05)'],
    TB,
    'risposta-' + TB,
    'L’eclissi secondaria di un pianeta con \\(R_p/R_s={{kr|3}}\\), davanti a una stella a \\({{Ts}}\\ \\mathrm K\\), è profonda \\({{D}}\\) ppm a \\({{L}}\\ \\mu\\mathrm m\\). Invertendo la legge di Planck, con \\(x=14\\,388/(\\lambda T)\\), quale temperatura di brillanza ha il pianeta?',
    'Il rapporto delle radianze è \\(\\delta/(R_p/R_s)^2\\simeq{{D*1e-6/(kr*kr)|4}}\\); da \\(\\mathrm e^{x_p}-1=(\\mathrm e^{x_s}-1)(R_p/R_s)^2/\\delta\\) si ricava \\(T_b\\simeq{{risposta|0}}\\ \\mathrm K\\). È la temperatura di un corpo nero che darebbe la stessa luce a quella lunghezza d’onda.',
    format='\\({{valore|0}}\\ \\mathrm K\\)',
    distractors=[
        ('Ts*D*1e-6/(kr*kr)', 'La proporzionalità a \\(T\\) vale soltanto a lunghezze d’onda molto lunghe.'),
        ('Ts*pow(D*1e-6/(kr*kr),1/4)', 'La quarta potenza riguarda la luce totale.'),
        (
            '14388/(L*ln(1+(exp(14388/(L*Ts))-1)*D*1e-6/(kr*kr)))',
            'Il rapporto delle radianze è \\(\\delta/(R_p/R_s)^2\\).',
        ),
        ('2898/L', 'La legge di Wien dà la temperatura il cui massimo cade a quella lunghezza d’onda.'),
    ],
    avanzato=True,
)

m(
    'pb32-transiti',
    'quanti transiti servono',
    [k('rapporto segnale-rumore')],
    'media',
    100,
    [v('s1', 10, 100, 5), v('S', 2, 60), vs('Q', [3, 4, 5, 7, 10])],
    ['max(0,pow(s1*Q/S,2)-20)'],
    'pow(s1*Q/S,2)',
    'risposta-pow(s1*Q/S,2)',
    'In una banda dello spettro il rumore di un solo transito è di \\({{s1}}\\) ppm e il segnale atteso di \\({{S}}\\) ppm. Quanti transiti servono per misurarlo con un rapporto segnale-rumore pari a \\({{Q}}\\)?',
    'Il rumore deve scendere a \\({{S}}/{{Q}}\\) ppm e diminuisce come \\(1/\\sqrt N\\): \\(N=({{s1}}\\cdot{{Q}}/{{S}})^2\\simeq{{risposta|0}}\\). Per dimezzare il rumore servono quattro volte più transiti.',
    format='\\({{valore|0}}\\)',
    distractors=[
        ('s1*Q/S', 'Il rumore diminuisce come \\(1/\\sqrt N\\).'),
        ('pow(s1*Q/S,2)/Q', 'Il rapporto richiesto va elevato al quadrato con il resto.'),
        ('pow(s1*Q/S,3)', 'Il numero di transiti cresce con il quadrato.'),
        ('pow(s1*Q/S,2)*Q', 'Il rapporto richiesto compare una sola volta nel quadrato.'),
    ],
)

m(
    'pb32-rumore',
    'sommare i transiti',
    [k('rapporto segnale-rumore')],
    'base',
    70,
    [v('s1', 20, 300, 5), v('N', 2, 100)],
    ['abs(s1)'],
    's1/sqrt(N)',
    'risposta-s1/sqrt(N)',
    'Il rumore di un solo transito, in una banda dello spettro, è di \\({{s1}}\\) ppm. Quanto vale combinando \\({{N}}\\) transiti?',
    'Il rumore relativo diminuisce come la radice quadrata del numero di fotoni, e quindi dei transiti: \\({{s1}}/\\sqrt{ {{N}} }\\simeq{{risposta|1}}\\) ppm.',
    format='\\({{valore|1}}\\) ppm',
    distractors=[
        ('s1/N', 'Il rumore diminuisce come \\(1/\\sqrt N\\).'),
        ('s1*sqrt(N)', 'Combinando più transiti il rumore diminuisce.'),
        ('s1/sqrt(2*N)', 'Il rumore diminuisce come \\(1/\\sqrt N\\).'),
        ('s1/pow(N,1/3)', 'Il rumore diminuisce come \\(1/\\sqrt N\\).'),
    ],
)

DE = 'pow(Rp*6371/(Rs*695700),2)'
m(
    'pb32-macchie',
    'una macchia che inganna',
    [k('contaminazione stellare'), k('macchie e facole')],
    'alta',
    130,
    [v('Rp', 0.70, 3.00, 0.05), v('Rs', 0.10, 0.60, 0.01), v('f', 0.02, 0.30, 0.01), v('c', 0.30, 0.90, 0.05)],
    ['max(0,abs(c-0.5)-0.03)'],
    DE + '*1e6*(1/(1-f*(1-c))-1)',
    'risposta/(' + DE + '*1e6*(1/(1-f*(1-c))-1))-1',
    'Una frazione \\(f={{f|2}}\\) della stella è coperta da macchie che il pianeta non attraversa, con luminosità superficiale pari a \\({{c|2}}\\) volte quella della fotosfera; la profondità osservata è \\(\\delta/[1-f(1-c)]\\). Di quante parti per milione sbaglia la profondità di un pianeta di \\({{Rp|2}}\\,R_\\oplus\\) davanti a una stella di \\({{Rs|2}}\\,R_\\odot\\)?',
    'La profondità vera è \\('
    + sci(DE + '*1e6')
    + '\\) ppm; divisa per \\({{1-f*(1-c)|4}}\\) cresce di circa \\('
    + sci('risposta')
    + '\\) ppm. Poiché il contrasto delle macchie cambia con la lunghezza d’onda, l’errore può imitare una banda.',
    format='\\(' + sci('valore') + '\\) ppm',
    distractors=[
        (DE + '*1e6/(1-f*(1-c))', 'Quella è la profondità osservata; l’errore è la differenza con la vera.'),
        (DE + '*1e6*f', 'Conta anche la luminosità delle macchie.'),
        (
            DE + '*1e6*(1/(1-f*c)-1)',
            'Le macchie tolgono la frazione \\(1-c\\) della luce della superficie che coprono.',
        ),
        (DE + '*1e4*(1/(1-f*(1-c))-1)', 'Quel valore è in percentuale.'),
    ],
    avanzato=True,
)

GR = '9.81*Mp/pow(Rp,2)'
m(
    'pb32-gravita',
    'dalla massa all’altezza di scala',
    [k('altezza di scala'), k('spettro di trasmissione')],
    'media',
    110,
    [v('Mp', 1, 320), v('Rp', 1.0, 14.0, 0.1), v('T', 200, 2000, 10), vs('Mm', [2.3, 2.5])],
    [
        'max(0,' + GR + '-1)',
        'max(0,50-' + GR + ')',
        'max(0,5.51*Mp/pow(Rp,3)-0.15)',
        'max(0,8-5.51*Mp/pow(Rp,3))',
        'max(0,abs(' + GR + '-9.81)-0.8)',
    ],
    '8.314*T/(Mm*' + GR + ')',
    'risposta-8.314*T/(Mm*' + GR + ')',
    'Un pianeta ha massa \\({{Mp}}\\) masse terrestri e raggio \\({{Rp|1}}\\) raggi terrestri; la sua atmosfera di idrogeno ed elio, con \\(\\mathcal M={{Mm|1}}\\ \\mathrm{g/mol}\\), è a \\({{T}}\\ \\mathrm K\\). Con \\(g=9{,}81\\,M/R^2\\) in unità terrestri e \\(H=RT/(\\mathcal Mg)\\), quanto vale l’altezza di scala?',
    'La gravità è \\(g\\simeq{{'
    + GR
    + '|1}}\\ \\mathrm{m/s^2}\\); quindi \\(H=8{,}314\\cdot{{T}}/({{Mm/1000|4}}\\cdot{{'
    + GR
    + '|1}})\\ \\mathrm m\\simeq'
    + sci('risposta')
    + '\\ \\mathrm{km}\\). Pianeti caldi, leggeri e poco compatti hanno le atmosfere più estese.',
    format='\\(' + sci('valore') + '\\ \\mathrm{km}\\)',
    distractors=[
        ('8.314*T/(Mm*9.81)', 'Va usata la gravità del pianeta.'),
        ('8.314*T*Rp/(Mm*9.81*Mp)', 'La gravità va con il quadrato del raggio.'),
        ('8.314*T*pow(Rp,3)/(Mm*9.81*Mp)', 'Conta la gravità, proporzionale a \\(M/R^2\\).'),
        ('8.314*T/(Mm*' + GR + ')/1000', 'La massa molare va espressa in kg/mol.'),
    ],
)

m(
    'pb32-banda',
    'quante altezze di scala vale una banda',
    [k('banda di assorbimento'), k('altezza di scala')],
    'alta',
    120,
    [v('r', 10, 1000, 10), v('s', 5, 400, 5)],
    ['abs(r)'],
    'ln(r)*s',
    'risposta-ln(r)*s',
    'In un’atmosfera isoterma la densità decresce come \\(\\mathrm e^{-z/H}\\). In una banda la sezione d’urto è \\({{r}}\\) volte quella del continuo, e il pianeta dà \\({{s}}\\) ppm per altezza di scala. Quanto è alta la banda nello spettro di trasmissione?',
    'Il raggio apparente sale finché la densità scende di un fattore \\({{r}}\\): \\(\\Delta z=H\\ln{{r}}\\simeq{{ln(r)|2}}\\,H\\), cioè circa \\({{risposta|0}}\\) ppm. Una banda intensa vale qualche altezza di scala.',
    format='\\({{valore|0}}\\) ppm',
    distractors=[
        ('log10(r)*s', 'La densità decresce come \\(\\mathrm e^{-z/H}\\): serve il logaritmo naturale.'),
        ('r*s', 'La quota cresce con il logaritmo della sezione d’urto.'),
        ('sqrt(r)*s', 'La quota cresce con il logaritmo della sezione d’urto.'),
        ('ln(r)*s/2', 'Il segnale per altezza di scala comprende già tutto l’anello.'),
    ],
    avanzato=True,
)

m(
    'pb32-anello',
    'quanto vale l’approssimazione',
    [k('anello atmosferico')],
    'media',
    90,
    [v('H', 5, 1500, 5), v('Rp', 1000, 100000, 1000)],
    ['max(0,Rp-20*H)'],
    '100*H/(2*Rp)',
    'risposta/(100*H/(2*Rp))-1',
    'L’area esatta di un anello di spessore \\(H\\) attorno a un disco di raggio \\(R_p\\) è \\(2\\pi R_pH(1+H/2R_p)\\). Di quanti punti percentuali sbaglia l’approssimazione \\(2\\pi R_pH\\) con \\(H={{H}}\\ \\mathrm{km}\\) e \\(R_p={{Rp}}\\ \\mathrm{km}\\)?',
    'L’errore relativo è \\(H/2R_p\\simeq'
    + sci('risposta/100')
    + '\\), cioè circa \\('
    + sci('risposta')
    + '\\%\\). Per la Terra resta sotto un millesimo: l’atmosfera è un velo sottile rispetto al pianeta.',
    format='\\(' + sci('valore') + '\\%\\)',
    distractors=[
        ('100*H/Rp', 'Il termine correttivo è \\(H/2R_p\\).'),
        ('100*pow(H/Rp,2)', 'Il termine correttivo è lineare in \\(H/R_p\\).'),
        ('H/(2*Rp)', 'Il valore va espresso in percentuale.'),
        ('100*2*H/Rp', 'Il termine correttivo è \\(H/2R_p\\).'),
    ],
)

m(
    'pb32-sigma',
    'quante deviazioni standard',
    [k('significatività'), k('rapporto segnale-rumore')],
    'media',
    90,
    [v('A', 10, 200, 5), v('s1', 20, 150, 10), v('N', 2, 60)],
    ['max(0,abs(A*sqrt(N)/s1-1)-0.15)'],
    'A*sqrt(N)/s1',
    'risposta-A*sqrt(N)/s1',
    'Una banda alta \\({{A}}\\) ppm viene osservata in \\({{N}}\\) transiti; il rumore di un singolo transito, in quella banda, è di \\({{s1}}\\) ppm. Con quante deviazioni standard è rivelata?',
    'Il rumore scende a \\({{s1}}/\\sqrt{ {{N}} }\\simeq{{s1/sqrt(N)|1}}\\) ppm e la significatività è \\({{A}}/{{s1/sqrt(N)|1}}\\simeq{{risposta|1}}\\) deviazioni standard. Molti autori chiedono almeno cinque deviazioni standard prima di parlare di rivelazione.',
    format='\\({{valore|1}}\\,\\sigma\\)',
    distractors=[
        ('A/s1', 'Combinando i transiti il rumore diminuisce come \\(1/\\sqrt N\\).'),
        ('A*N/s1', 'Il rumore diminuisce come \\(1/\\sqrt N\\).'),
        ('pow(A*sqrt(N)/s1,2)', 'La significatività è il segnale diviso per il rumore, senza quadrati.'),
        ('sqrt(A*N/s1)', 'La significatività è il segnale diviso per il rumore.'),
    ],
)

m(
    'pb32-terminatore',
    'una fascia sottile',
    [k('terminatore'), k('spettro di trasmissione')],
    'base',
    70,
    [v('h', 1.0, 6.0, 0.25)],
    ['abs(h)'],
    '1',
    '0',
    'Durante un transito di \\({{h|2}}\\) ore la luce della stella attraversa l’atmosfera del pianeta. Quale parte dell’atmosfera descrive lo spettro di trasmissione?',
    'La luce passa lungo una corda tangente all’anello del terminatore, la linea fra il giorno e la notte, e incontra soprattutto gli strati alti, a pressioni di qualche millibar o meno. La superficie e le nubi basse restano invisibili.',
    choices=[
        ('una fascia sottile lungo il terminatore, negli strati alti', None),
        ('l’emisfero diurno fino alla superficie', 'L’emisfero diurno si studia con l’emissione termica.'),
        ('l’emisfero notturno', 'La luce attraversa la linea fra giorno e notte.'),
        ('tutta l’atmosfera del pianeta', 'La luce attraversa soltanto l’anello del terminatore.'),
        ('gli strati più bassi, vicino alla superficie', 'Gli strati bassi sono troppo densi e fermano tutta la luce.'),
    ],
)

m(
    'pb32-piatto',
    'uno spettro senza bande',
    [k('nubi e foschie'), k('atmosfera secondaria')],
    'media',
    80,
    [v('e', 10, 50, 2)],
    ['abs(e)'],
    '1',
    '0',
    'Lo spettro di trasmissione di un pianeta, misurato con un’incertezza di \\({{e}}\\) ppm, è piatto su tutto l’intervallo osservato. Che cosa se ne può concludere?',
    'Uno spettro piatto è compatibile con tre situazioni: nessuna atmosfera, un’atmosfera pesante e compatta, come una di azoto o di anidride carbonica, oppure nubi e foschie alte che nascondono le bande. Per distinguerle servono altre lunghezze d’onda o l’emissione termica.',
    choices=[
        ('che può mancare l’atmosfera, essere pesante o nascosta da nubi alte', None),
        ('che il pianeta è senza atmosfera', 'Anche un’atmosfera pesante o nubi alte danno spettri piatti.'),
        ('che l’atmosfera è di idrogeno', 'Un’atmosfera di idrogeno darebbe bande alte.'),
        ('che il pianeta è abitato', 'Uno spettro piatto dice poco sulla composizione.'),
        ('che la stella è priva di macchie', 'Lo spettro riguarda soprattutto l’atmosfera del pianeta.'),
    ],
)

m(
    'pb32-inversione',
    'bande in emissione',
    [k('inversione termica'), k('eclissi secondaria')],
    'media',
    80,
    [v('T', 1000, 2500, 50)],
    ['abs(T)'],
    '1',
    '0',
    'Nello spettro di emissione di un gioviano caldo a circa \\({{T}}\\ \\mathrm K\\), misurato con le eclissi secondarie, le bande dell’acqua appaiono più brillanti del continuo. Che cosa indicano?',
    'Indicano un’inversione termica: gli strati alti, dove il gas assorbente irraggia, sono più caldi di quelli profondi, come nella stratosfera terrestre. Se la temperatura diminuisse salendo, le bande apparirebbero in assorbimento.',
    choices=[
        ('un’inversione termica: gli strati alti sono più caldi', None),
        ('una temperatura che diminuisce con la quota', 'In quel caso le bande apparirebbero in assorbimento.'),
        ('l’assenza di acqua', 'Le bande in emissione richiedono acqua.'),
        ('nubi alte che coprono il pianeta', 'Le nubi appiattiscono lo spettro.'),
        ('macchie sulla stella', 'Durante l’eclissi secondaria si misura la luce del pianeta.'),
    ],
)

m(
    'pb32-fase',
    'il punto caldo spostato',
    [k('curva di fase')],
    'media',
    80,
    [v('o', 10, 40, 1.5)],
    ['abs(o)'],
    '1',
    '0',
    'La curva di fase a 8 micrometri di un gioviano caldo raggiunge il massimo circa \\({{o|1}}\\) gradi di fase prima dell’eclissi secondaria, e l’emisfero notturno è poco più freddo di quello diurno. Che cosa indica?',
    'Il punto più caldo è spostato verso est rispetto al punto sotto la stella: venti intensi trasportano il calore e lo ridistribuiscono fra il giorno e la notte. Così Knutson e collaboratori ricavarono nel 2007 la prima mappa di HD 189733 b.',
    choices=[
        ('venti intensi che spostano il punto caldo e ridistribuiscono il calore', None),
        (
            'un pianeta senza atmosfera',
            'Una roccia nuda avrebbe il punto caldo sotto la stella e una notte freddissima.',
        ),
        ('una luna del pianeta', 'La curva di fase riguarda gli emisferi del pianeta.'),
        ('un’inversione termica', 'L’inversione riguarda l’andamento della temperatura con la quota.'),
        ('macchie sulla stella', 'Le macchie cambiano la profondità del transito.'),
    ],
)

m(
    'pb32-fotochimica',
    'una molecola fuori equilibrio',
    [k('fotochimica')],
    'media',
    80,
    [v('s', 5.0, 15.0, 0.5)],
    ['abs(s)'],
    '1',
    '0',
    'Nello spettro di WASP-39 b compare, con circa \\({{s|1}}\\) deviazioni standard, la banda dell’anidride solforosa, una molecola quasi assente nei modelli all’equilibrio chimico. Quale processo la produce?',
    'La fotochimica: la luce ultravioletta della stella spezza l’acido solfidrico e l’acqua, e i frammenti si ricombinano. Lo stesso tipo di processo produce l’ozono terrestre e la nebbia organica di Titano.',
    choices=[
        ('la fotochimica, guidata dalla luce ultravioletta della stella', None),
        ('l’attività biologica', 'WASP-39 b è un pianeta gigante a circa 1100 K.'),
        ('le macchie della stella', 'La banda appartiene all’atmosfera del pianeta.'),
        ('l’equilibrio chimico ad alta temperatura', 'All’equilibrio la molecola è quasi assente.'),
        ('il vulcanismo sulla superficie', 'Un pianeta gigante non ha una superficie solida.'),
    ],
)

m(
    'pb32-bayes',
    'dai dati ai parametri',
    [k('inversione bayesiana')],
    'media',
    80,
    [v('n', 50, 500, 20)],
    ['abs(n)'],
    '1',
    '0',
    'Per ricavare abbondanze, temperatura e quota delle nubi da uno spettro di \\({{n}}\\) punti, si confrontano i dati con moltissimi spettri modello e si calcola la probabilità di ogni combinazione di parametri. Come si chiama la procedura?',
    'È l’inversione bayesiana. Il risultato dipende dal modello scelto, dalle molecole incluse e dalle ipotesi sulle nubi: analisi diverse dello stesso spettro possono dare conclusioni diverse, come per K2-18 b.',
    choices=[
        ('inversione bayesiana', None),
        ('validazione statistica', 'La validazione stabilisce se un candidato è un pianeta.'),
        ('riduzione dei dati', 'È il passaggio dalle immagini del rivelatore alla curva di luce.'),
        ('curva di fase', 'La curva di fase è una misura lungo l’orbita.'),
        ('astrosismologia', 'L’astrosismologia studia le oscillazioni delle stelle.'),
    ],
)

m(
    'pb32-costiera',
    'rocce nude',
    [k('linea costiera cosmica')],
    'media',
    80,
    [v('T', 400, 1400, 50)],
    ['abs(T)'],
    '1',
    '0',
    'Le eclissi secondarie a 15 micrometri di alcuni pianeti rocciosi attorno a nane rosse, con emisfero diurno a circa \\({{T}}\\ \\mathrm K\\), sono compatibili con rocce nude e scure. Quale idea spiega il risultato?',
    'La linea costiera cosmica: i pianeti piccoli che ricevono molta radiazione di alta energia perdono l’atmosfera. Dove passi questa linea per le nane rosse è la domanda principale a cui JWST cerca di rispondere.',
    choices=[
        ('la linea costiera cosmica', None),
        ('la zona abitabile', 'La zona abitabile riguarda l’acqua liquida in superficie.'),
        ('la valle dei raggi', 'La valle riguarda l’involucro di gas dei sub-Nettuni.'),
        ('la contaminazione stellare', 'Riguarda gli spettri di trasmissione durante i transiti.'),
        ('l’inversione termica', 'L’inversione richiede un’atmosfera.'),
    ],
)

m(
    'pb32-occultazione',
    'che cosa scompare',
    [k('occultazione'), k('eclissi secondaria')],
    'base',
    70,
    [v('P', 1.0, 10.0, 0.25)],
    ['abs(P)'],
    '1',
    '0',
    'Un pianeta con periodo di \\({{P|2}}\\) giorni passa dietro la sua stella, nell’eclissi secondaria, o occultazione. Che cosa scompare dalla luce totale?',
    'Scompare la luce del pianeta, quella emessa e quella riflessa: la diminuzione è il rapporto fra la luce del pianeta e quella della stella. Nel transito, al contrario, si misura la luce della stella bloccata o filtrata dal pianeta.',
    choices=[
        ('la luce del pianeta, emessa e riflessa', None),
        ('la luce della stella bloccata dal disco del pianeta', 'Quello accade nel transito.'),
        ('la luce della stella filtrata dall’atmosfera', 'Quello è lo spettro di trasmissione.'),
        ('la luce delle macchie stellari', 'Le macchie restano sulla stella.'),
        ('nulla, la luce resta la stessa', 'Il pianeta nascosto smette di contribuire alla luce.'),
    ],
)

m(
    'pb32-molecola',
    'una banda a 4,3 micrometri',
    [k('banda di assorbimento')],
    'media',
    80,
    [v('s', 6, 30)],
    ['abs(s)'],
    '1',
    '0',
    'Nello spettro di trasmissione di un gioviano caldo compare, con \\({{s}}\\) deviazioni standard, una banda intensa a circa 4,3 micrometri. Quale molecola la produce?',
    'L’anidride carbonica, che assorbe intorno a 2,7, 4,3 e 15 micrometri. Nel 2022 JWST la identificò così in WASP-39 b, con ventisei deviazioni standard.',
    choices=[
        ('anidride carbonica', None),
        ('ozono', 'L’ozono assorbe intorno a 9,6 micrometri.'),
        ('sodio', 'Il sodio assorbe nel visibile, a 589 nm.'),
        ('ammoniaca', 'L’ammoniaca assorbe intorno a 3,0 e 10,5 micrometri.'),
        ('ossigeno molecolare', 'L’ossigeno assorbe nel visibile e nel vicino infrarosso, attorno a 0,76 micrometri.'),
    ],
)

m(
    'pb32-sodio',
    'la prima atmosfera',
    [k('spettro di trasmissione'), k('banda di assorbimento')],
    'base',
    70,
    [v('e', 150, 300, 7)],
    ['abs(e)'],
    '1',
    '0',
    'Nel 2001 Hubble osservò che durante i transiti di HD 209458 b la stella era oscurata di circa \\({{e}}\\) ppm in più nella riga gialla a 589 nm che nelle bande vicine. Quale elemento era stato trovato nell’atmosfera del pianeta?',
    'Il sodio, con il suo doppietto a 589 nm. Fu la prima atmosfera esoplanetaria rivelata: nella riga il gas è opaco fino a quote più alte, e il pianeta appare più grande.',
    choices=[
        ('sodio', None),
        ('potassio', 'Il potassio assorbe fra 766 e 770 nm.'),
        ('ossigeno', 'L’ossigeno non assorbe a 589 nm.'),
        ('metano', 'Il metano assorbe nell’infrarosso.'),
        ('elio', 'L’elio di quel pianeta fu cercato nell’infrarosso, a 1083 nm.'),
    ],
)

m(
    'pb32-idrogeno',
    'più leggero, più alto',
    [k('massa molare media'), k('altezza di scala')],
    'base',
    70,
    [v('g', 4.0, 25.0, 1.0)],
    ['abs(g)'],
    '1',
    '0',
    'Su un pianeta con gravità \\({{g|1}}\\ \\mathrm{m/s^2}\\), alla stessa temperatura, un’atmosfera di idrogeno ed elio dà bande più alte di una di azoto. Perché?',
    'Perché ha una massa molare media minore, circa 2,3 g/mol contro 28, e quindi un’altezza di scala circa dodici volte maggiore: si estende più in alto, e l’anello che assorbe è più largo.',
    choices=[
        ('perché la massa molare è minore e l’altezza di scala maggiore', None),
        ('perché è più densa', 'Il segnale dipende dall’altezza di scala, più che dalla densità.'),
        (
            'perché l’idrogeno assorbe più luce dell’azoto',
            'Le bande sono di molecole come acqua e metano; conta quanto si estende l’atmosfera.',
        ),
        ('perché è più calda', 'La temperatura è la stessa.'),
        ('perché la gravità è maggiore', 'La gravità è la stessa e riduce l’altezza di scala.'),
    ],
)

m(
    'pb32-secondaria',
    'atmosfere pesanti',
    [k('atmosfera secondaria'), k('massa molare media')],
    'media',
    80,
    [v('R', 0.80, 1.60, 0.04)],
    ['abs(R)'],
    '1',
    '0',
    'Un pianeta roccioso temperato di \\({{R|2}}\\) raggi terrestri ha perso l’idrogeno primordiale; i gas usciti dall’interno formano un’atmosfera secondaria. Perché è difficile vederla in trasmissione?',
    'Un’atmosfera secondaria è fatta di gas pesanti come anidride carbonica, azoto e vapore acqueo: la massa molare è grande, l’altezza di scala piccola e le bande basse. Le misure escludono facilmente le atmosfere di idrogeno e faticano con quelle pesanti.',
    choices=[
        ('perché è pesante, con un’altezza di scala piccola', None),
        ('perché è troppo calda', 'Il pianeta è temperato; conta la massa molare.'),
        ('perché i gas secondari non assorbono la luce', 'Anidride carbonica e acqua hanno bande intense.'),
        ('perché si estende troppo in alto', 'Un’atmosfera pesante è compatta.'),
        ('perché il pianeta non transita mai', 'Il problema riguarda l’ampiezza del segnale.'),
    ],
)

m(
    'pb32-tramonto',
    'il tramonto in un bicchiere',
    [k('diffusione di Rayleigh')],
    'base',
    70,
    [v('n', 2, 40, 2)],
    ['abs(n)'],
    '1',
    '0',
    'Si illumina di lato un bicchiere d’acqua con \\({{n}}\\) gocce di latte. La macchia di luce sul foglio dietro il bicchiere diventa arancione. Che cosa accade alla luce blu?',
    'Il blu viene diffuso fuori dal fascio più del rosso: visto di lato il bicchiere appare azzurrino, e la luce che lo attraversa arrossa, come il Sole al tramonto. Nello spettro di trasmissione il pianeta appare più grande nel blu.',
    choices=[
        ('viene diffusa fuori dal fascio più del rosso', None),
        (
            'viene assorbita dall’acqua e trasformata in calore',
            'L’acqua è trasparente; la luce blu esce dal fascio per diffusione.',
        ),
        (
            'diventa rossa attraversando il latte',
            'La diffusione cambia la direzione della luce, e la sua lunghezza d’onda resta quella.',
        ),
        ('passa senza disturbo', 'La macchia diventa arancione perché il blu manca.'),
        ('viene riflessa tutta verso la torcia', 'La luce diffusa esce in tutte le direzioni.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('biology-32')
