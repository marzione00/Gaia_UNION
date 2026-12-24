# Banca di chemistry-19 «Equilibrio chimico» (2.4.0).
# Il legame fra energia di Gibbs e costante, con logaritmi ed esponenziali, e le attività sono avanzati.
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('chemistry-19')
k = lambda *p: cerca(C, *p)

B = Banca('chemistry-19', 68, 'Chimica', 'base', 'Equilibrio chimico · modelli parametrici')
m = B.modello


def sci(x='valore', d=2):
    return '{{' + f'{x}/pow(10,floor(log10({x})))|{d}' + '}}\\cdot10^{' + '{{' + f'floor(log10({x}))' + '}}' + '}'


def fsci(unita=''):
    return '\\(' + sci() + (f'\\ \\mathrm{{{unita}}}' if unita else '') + '\\)'


MANT = [1.0, 1.2, 1.5, 2.0, 2.5, 3.0, 4.0, 5.0, 6.0, 8.0]
KT = '{{km}}\\cdot10^{{{ke}}}'
KK = 'km*pow(10,ke)'

m(
    'pc19-dinamico',
    'equilibrio dinamico',
    [k('equilibrio dinamico'), k('velocità diretta e inversa'), k('reazione reversibile')],
    'base',
    70,
    [v('t', 20, 400, 20), v('ctx', 1, 2)],
    ['abs(t)'],
    '1',
    '0',
    'Una reazione reversibile in un recipiente chiuso a \\({{t}}\\ ^\\circ\\mathrm{C}\\) (esempio \\({{ctx}}\\)) ha raggiunto l’equilibrio: le concentrazioni restano costanti. Che cosa accade a livello molecolare?',
    'L’equilibrio è dinamico: reazione diretta e inversa continuano ad avvenire, con la stessa velocità, e le concentrazioni smettono di cambiare.',
    choices=[
        ('reazione diretta e inversa continuano, con la stessa velocità', None),
        ('entrambe le reazioni si fermano', 'Le reazioni continuano; si compensano.'),
        ('la reazione diretta si ferma e prosegue soltanto quella inversa', 'Le concentrazioni cambierebbero.'),
        ('i reagenti sono esauriti', 'All’equilibrio possono restare reagenti in quantità rilevante.'),
        (
            'le concentrazioni di reagenti e prodotti sono uguali',
            'All’equilibrio le concentrazioni sono costanti, e in generale diverse.',
        ),
    ],
)

m(
    'pc19-kc',
    'costante in concentrazione',
    [k("legge dell'azione di massa"), k('costante in concentrazione')],
    'media',
    100,
    [v('a', 0.05, 0.9, 0.05), v('b', 0.05, 0.9, 0.05), v('c', 0.05, 0.9, 0.05)],
    ['abs(a-b)'],
    'c*c/(a*b)',
    'risposta*a*b-c*c',
    'All’equilibrio della reazione \\(\\mathrm A+\\mathrm B\\rightleftharpoons2\\,\\mathrm C\\) le concentrazioni sono \\([\\mathrm A]={{a}}\\), \\([\\mathrm B]={{b}}\\) e \\([\\mathrm C]={{c}}\\ \\mathrm M\\). Quanto vale \\(K_c\\)?',
    'Per la legge dell’azione di massa i prodotti stanno al numeratore e i reagenti al denominatore, ciascuno elevato al suo coefficiente: \\(K_c={{c}}^2/({{a}}\\cdot{{b}})\\simeq'
    + sci('risposta')
    + '\\).',
    format=fsci(),
    distractors=[
        ('c/(a*b)', 'La concentrazione di C va elevata al suo coefficiente, due.'),
        ('a*b/(c*c)', 'Il rapporto è rovesciato: i prodotti stanno al numeratore.'),
        ('2*c/(a+b)', 'Le concentrazioni si moltiplicano, elevate ai coefficienti.'),
        ('c*c/(a+b)', 'Al denominatore le concentrazioni dei reagenti si moltiplicano.'),
    ],
)

m(
    'pc19-eterogeneo',
    'equilibrio eterogeneo',
    [k('equilibrio eterogeneo')],
    'base',
    80,
    [v('p', 0.1, 2.0, 0.05), v('ms', 5, 100, 5)],
    ['abs(p)'],
    'p',
    'risposta-p',
    'In un recipiente chiuso il carbonato di calcio, \\({{ms}}\\ \\mathrm g\\), è in equilibrio con l’ossido di calcio e l’anidride carbonica: \\(\\mathrm{CaCO_3(s)}\\rightleftharpoons\\mathrm{CaO(s)}+\\mathrm{CO_2(g)}\\). La pressione dell’anidride carbonica vale \\({{p}}\\ \\mathrm{bar}\\). Quanto vale \\(K_p\\)?',
    'I solidi puri restano fuori dall’espressione della costante: \\(K_p=p_{\\mathrm{CO_2}}={{risposta}}\\).',
    format='\\({{valore|3}}\\)',
    distractors=[
        ('p*ms', 'I solidi puri restano fuori dalla costante, e la loro massa è irrilevante.'),
        ('1/p', 'L’anidride carbonica è un prodotto e sta al numeratore.'),
        ('p*p', 'Il coefficiente dell’anidride carbonica è uno.'),
        ('sqrt(p)', 'Il coefficiente dell’anidride carbonica è uno: la costante è la sua pressione.'),
    ],
)

m(
    'pc19-kp',
    'costante in pressione',
    [k('costante in pressione')],
    'alta',
    110,
    [vs('km', MANT), v('ke', -4, 3), vs('dn', [-2, -1, 1, 2]), v('T', 300, 800, 50)],
    ['abs(dn)'],
    f'{KK}*pow(0.08314*T,dn)',
    f'risposta/({KK}*pow(0.08314*T,dn))-1',
    'Una reazione fra gas ha \\(K_c='
    + KT
    + '\\) a \\({{T}}\\ \\mathrm K\\), e le moli di gas cambiano di \\(\\Delta n={{dn}}\\). Quanto vale \\(K_p\\), con \\(R=0{,}08314\\ \\mathrm{L\\,bar/(mol\\,K)}\\)?',
    'Per i gas ideali \\(K_p=K_c(RT)^{\\Delta n}\\), con \\(RT={{0.08314*T|2}}\\): \\(K_p\\simeq'
    + sci('risposta')
    + '\\).',
    format=fsci(),
    distractors=[
        (f'{KK}*pow(0.08314*T,-dn)', 'L’esponente è \\(\\Delta n\\), con il suo segno.'),
        (KK, 'Le due costanti coincidono soltanto se \\(\\Delta n=0\\).'),
        (f'{KK}*pow(8.314*T,dn)', 'Con concentrazioni in mol/L e pressioni in bar si usa \\(R=0{,}08314\\).'),
        (f'{KK}*0.08314*T*dn', 'Il fattore \\(RT\\) va elevato a \\(\\Delta n\\).'),
    ],
)

m(
    'pc19-somma',
    'costante combinata',
    [k('costante combinata')],
    'media',
    100,
    [vs('k1', MANT), v('e1', -8, 8), vs('k2', MANT), v('e2', -8, 8)],
    ['abs(e1+e2)+abs(k1-k2)'],
    'k1*pow(10,e1)*k2*pow(10,e2)',
    'risposta/(k1*pow(10,e1)*k2*pow(10,e2))-1',
    'Due reazioni hanno costanti \\(K_1={{k1}}\\cdot10^{{{e1}}}\\) e \\(K_2={{k2}}\\cdot10^{{{e2}}}\\). Quanto vale la costante della reazione che si ottiene sommandole?',
    'Sommando le equazioni le costanti si moltiplicano: \\(K_3=K_1K_2\\simeq' + sci('risposta') + '\\).',
    format=fsci(),
    distractors=[
        ('k1*pow(10,e1)+k2*pow(10,e2)', 'Le costanti si moltiplicano.'),
        ('k1*pow(10,e1)/(k2*pow(10,e2))', 'Sommando le equazioni le costanti si moltiplicano.'),
        ('k2*pow(10,e2)/(k1*pow(10,e1))', 'Sommando le equazioni le costanti si moltiplicano.'),
        ('sqrt(k1*pow(10,e1)*k2*pow(10,e2))', 'La radice serve quando si dimezzano i coefficienti.'),
    ],
)

m(
    'pc19-inversa',
    'costante della reazione inversa',
    [k('costante combinata'), k('costante di equilibrio')],
    'media',
    90,
    [vs('km', MANT), v('ke', -10, 10)],
    ['abs(ke)+abs(km-1)'],
    f'1/({KK})',
    f'risposta*{KK}-1',
    'Una reazione ha costante \\(K=' + KT + '\\). Quanto vale la costante della reazione inversa?',
    'Invertendo l’equazione reagenti e prodotti si scambiano, e la costante diventa il reciproco: \\(1/K\\simeq'
    + sci('risposta')
    + '\\).',
    format=fsci(),
    distractors=[
        (KK, 'Invertendo l’equazione cambia anche la costante.'),
        (f'sqrt({KK})', 'La radice serve quando si dimezzano i coefficienti.'),
        (f'{KK}*{KK}', 'Il quadrato serve quando si raddoppiano i coefficienti.'),
        (f'1/sqrt({KK})', 'Per la reazione inversa basta il reciproco.'),
    ],
)

m(
    'pc19-dimezzata',
    'costante con i coefficienti dimezzati',
    [k('costante combinata'), k('costante di equilibrio')],
    'media',
    90,
    [vs('km', [1.0, 4.0, 9.0, 1.6, 2.5, 6.4, 3.6, 4.9]), v('ke', -10, 10)],
    ['1-abs(ke-2*round(ke/2))', 'abs(ke)+abs(km-1)'],
    f'sqrt({KK})',
    f'risposta*risposta/({KK})-1',
    'Una reazione ha costante \\(K='
    + KT
    + '\\). Quanto vale la costante della stessa reazione scritta con tutti i coefficienti dimezzati?',
    'Dimezzando i coefficienti ogni concentrazione compare con esponente dimezzato, e la costante diventa la radice quadrata: \\(\\sqrt K\\simeq'
    + sci('risposta')
    + '\\).',
    format=fsci(),
    distractors=[
        (f'{KK}/2', 'Gli esponenti si dimezzano: si prende la radice, invece di dividere per due.'),
        (f'1/({KK})', 'Il reciproco serve per la reazione inversa.'),
        (f'{KK}*{KK}', 'Il quadrato serve quando si raddoppiano i coefficienti.'),
        (KK, 'Cambiando i coefficienti cambia anche la costante.'),
    ],
)

m(
    'pc19-quoziente',
    'quoziente di reazione',
    [k('quoziente di reazione'), k('miscela di reazione')],
    'base',
    90,
    [v('a', 0.2, 2.0, 0.2), v('e', 0.2, 2.0, 0.2)],
    ['abs(a-e)'],
    'e*e/(a*a)',
    'risposta*a*a-e*e',
    'Una miscela di esterificazione, \\(\\text{acido}+\\text{alcol}\\rightleftharpoons\\text{estere}+\\text{acqua}\\), contiene \\({{a}}\\ \\mathrm{mol}\\) di acido e \\({{a}}\\) di alcol, \\({{e}}\\ \\mathrm{mol}\\) di estere e \\({{e}}\\) di acqua nello stesso volume. Quanto vale il quoziente di reazione?',
    'Il volume si semplifica: \\(Q={{e}}^2/{{a}}^2\\simeq{{risposta|2}}\\). Con \\(K=4\\) la miscela evolve verso destra se \\(Q<4\\), verso sinistra se \\(Q>4\\).',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('a*a/(e*e)', 'I prodotti stanno al numeratore.'),
        ('e/a', 'Ogni concentrazione compare con il suo coefficiente, e i prodotti sono due.'),
        ('e*e/a', 'Al denominatore vanno entrambi i reagenti.'),
        ('e*e', 'Anche i reagenti entrano nel quoziente, al denominatore.'),
    ],
)

m(
    'pc19-verso-destra',
    'verso di una reazione',
    [k('quoziente di reazione'), k('condizione di equilibrio')],
    'base',
    70,
    [vs('km', MANT), v('ke', -6, 6), v('f', 2, 9)],
    ['abs(f)'],
    '1',
    '0',
    'Una reazione ha \\(K=' + KT + '\\). In una miscela il quoziente vale \\(Q=' + KT + '/{{f}}\\). Che cosa accade?',
    'Con \\(Q<K\\) i prodotti sono troppo pochi rispetto all’equilibrio: la reazione procede verso destra finché \\(Q\\) cresce fino a \\(K\\).',
    choices=[
        ('la reazione procede verso destra, formando prodotti', None),
        ('la reazione procede verso sinistra, consumando prodotti', 'Accade quando \\(Q>K\\).'),
        ('la miscela è già all’equilibrio', 'All’equilibrio \\(Q=K\\).'),
        ('la reazione si ferma, perché \\(Q\\) è piccolo', 'Una miscela lontana dall’equilibrio evolve.'),
        (
            'la costante \\(K\\) diminuisce fino a \\(Q\\)',
            'A temperatura costante \\(K\\) resta la stessa: cambia \\(Q\\).',
        ),
    ],
)

m(
    'pc19-verso-sinistra',
    'verso di una reazione',
    [k('quoziente di reazione'), k('condizione di equilibrio')],
    'base',
    70,
    [vs('km', MANT), v('ke', -6, 6), v('f', 2, 9)],
    ['abs(f)'],
    '1',
    '0',
    'Una reazione ha \\(K='
    + KT
    + '\\). In una miscela il quoziente vale \\(Q={{f}}\\cdot'
    + KT
    + '\\). Che cosa accade?',
    'Con \\(Q>K\\) i prodotti sono troppi: la reazione procede verso sinistra finché \\(Q\\) scende fino a \\(K\\).',
    choices=[
        ('la reazione procede verso sinistra, consumando prodotti', None),
        ('la reazione procede verso destra, formando prodotti', 'Accade quando \\(Q<K\\).'),
        ('la miscela è già all’equilibrio', 'All’equilibrio \\(Q=K\\).'),
        ('la reazione si ferma, perché \\(Q\\) è grande', 'Una miscela lontana dall’equilibrio evolve.'),
        (
            'la costante \\(K\\) cresce fino a \\(Q\\)',
            'A temperatura costante \\(K\\) resta la stessa: cambia \\(Q\\).',
        ),
    ],
)

X = '(-K+sqrt(K*K+16*K*c0))/8'
m(
    'pc19-tabella',
    'tabella delle quantità',
    [k('tabella delle quantità'), k('grado di avanzamento')],
    'alta',
    140,
    [vs('K', [0.001, 0.002, 0.005, 0.006, 0.01, 0.02, 0.05, 0.1]), vs('c0', [0.02, 0.04, 0.05, 0.1, 0.2, 0.5])],
    ['abs(K)'],
    f'2*{X}',
    f'risposta-2*{X}',
    'In un recipiente si introduce \\(\\mathrm{N_2O_4}\\) alla concentrazione di \\({{c0}}\\ \\mathrm M\\), che si dissocia secondo \\(\\mathrm{N_2O_4}\\rightleftharpoons2\\,\\mathrm{NO_2}\\) con \\(K_c={{K}}\\). Quale concentrazione di \\(\\mathrm{NO_2}\\) si ha all’equilibrio?',
    'Con la tabella, \\([\\mathrm{N_2O_4}]={{c0}}-x\\) e \\([\\mathrm{NO_2}]=2x\\); da \\((2x)^2/({{c0}}-x)={{K}}\\) si ricava \\(4x^2+{{K}}x-{{K*c0}}=0\\), con \\(x\\simeq'
    + sci(X)
    + '\\). Quindi \\([\\mathrm{NO_2}]\\simeq'
    + sci('risposta')
    + '\\ \\mathrm M\\).',
    format=fsci('M'),
    distractors=[
        (X, 'Quella è \\(x\\); la concentrazione di \\(\\mathrm{NO_2}\\) è \\(2x\\).'),
        ('sqrt(K*c0)', 'Il coefficiente due di \\(\\mathrm{NO_2}\\) va nella tabella: \\((2x)^2\\).'),
        ('K*c0', 'Va risolta l’equazione di secondo grado.'),
        (f'c0-{X}', 'Quella è la concentrazione di \\(\\mathrm{N_2O_4}\\) rimasta.'),
    ],
)

m(
    'pc19-approssimazione',
    'approssimazione dei termini piccoli',
    [k('approssimazione dei termini piccoli')],
    'media',
    110,
    [vs('km', MANT), v('ke', -10, -5), vs('c0', [0.01, 0.05, 0.1, 0.2, 0.5, 1.0])],
    ['abs(c0)'],
    f'sqrt({KK}*c0)',
    f'risposta*risposta/({KK}*c0)-1',
    'Una sostanza A si dissocia secondo \\(\\mathrm A\\rightleftharpoons\\mathrm B+\\mathrm C\\) con \\(K_c='
    + KT
    + '\\). Partendo da A \\({{c0}}\\ \\mathrm M\\), quanto vale \\([\\mathrm B]\\) all’equilibrio, trascurando \\(x\\) rispetto a \\({{c0}}\\)?',
    'Con \\(x\\) piccolo \\(x^2/({{c0}}-x)\\simeq x^2/{{c0}}=K_c\\), e \\(x=\\sqrt{K_c\\cdot{{c0}}}\\simeq'
    + sci('risposta')
    + '\\ \\mathrm M\\), molto meno del \\(5\\%\\) di \\({{c0}}\\): l’approssimazione regge.',
    format=fsci('M'),
    distractors=[
        (f'{KK}*c0', 'Va estratta la radice: \\(x^2=K_c c_0\\).'),
        (f'sqrt({KK})', 'Manca la concentrazione iniziale.'),
        (f'sqrt({KK}/c0)', 'Si moltiplica per la concentrazione iniziale.'),
        (f'{KK}/c0', 'Va estratta la radice di \\(K_c c_0\\).'),
    ],
)

m(
    'pc19-gibbs',
    'energia di Gibbs standard e costante',
    [k('energia di Gibbs standard'), k('stato standard')],
    'alta',
    120,
    [v('dG', -60, 60, 2), v('T', 280, 400, 20)],
    ['abs(dG)'],
    'exp(-dG*1000/(8.314*T))',
    'risposta/exp(-dG*1000/(8.314*T))-1',
    'Una reazione ha \\(\\Delta G^\\circ={{dG}}\\ \\mathrm{kJ/mol}\\) a \\({{T}}\\ \\mathrm K\\). Quanto vale la sua costante di equilibrio, con \\(K=e^{-\\Delta G^\\circ/(RT)}\\)?',
    'Con \\(\\Delta G^\\circ\\) in joule, \\(-\\Delta G^\\circ/(RT)\\simeq{{-dG*1000/(8.314*T)|2}}\\), e \\(K\\simeq'
    + sci('risposta')
    + '\\).',
    format=fsci(),
    distractors=[
        ('exp(dG*1000/(8.314*T))', 'Il segno meno conta: un \\(\\Delta G^\\circ\\) negativo dà \\(K>1\\).'),
        ('exp(-dG/(8.314*T))', 'L’energia va in joule alla mole.'),
        ('pow(10,-dG*1000/(8.314*T))', 'La relazione usa l’esponenziale in base e.'),
        ('exp(-dG*1000/(8.314*(T-273.15)))', 'La temperatura va in kelvin.'),
    ],
    avanzato=True,
)

m(
    'pc19-gibbs-q',
    'energia di Gibbs di una miscela',
    [k('energia di Gibbs standard'), k('condizione di equilibrio')],
    'alta',
    130,
    [v('dG0', -30, 30, 1), vs('Q', [0.001, 0.01, 0.05, 0.1, 0.5, 2, 5, 10, 100])],
    ['abs(dG0+2.479*ln(Q))*10'],
    'dG0+2.479*ln(Q)',
    'risposta-dG0-2.479*ln(Q)',
    'A \\(25\\ ^\\circ\\mathrm{C}\\), dove \\(RT=2{,}479\\ \\mathrm{kJ/mol}\\), una reazione ha \\(\\Delta G^\\circ={{dG0}}\\ \\mathrm{kJ/mol}\\). Una miscela ha quoziente \\(Q={{Q}}\\). Quanto vale \\(\\Delta G\\) per quella miscela?',
    'Con \\(\\Delta G=\\Delta G^\\circ+RT\\ln Q={{dG0}}+2{,}479\\ln{{Q}}\\simeq{{risposta|2}}\\ \\mathrm{kJ/mol}\\). Se è negativo la miscela evolve verso destra.',
    format='\\({{valore|2}}\\ \\mathrm{kJ/mol}\\)',
    distractors=[
        ('dG0-2.479*ln(Q)', 'Il termine si somma: \\(\\Delta G^\\circ+RT\\ln Q\\).'),
        ('dG0', 'Quello è il valore nelle condizioni standard, con \\(Q=1\\).'),
        ('dG0+2.479*log10(Q)', 'Nella relazione compare il logaritmo naturale.'),
        ('2.479*ln(Q)', 'Manca \\(\\Delta G^\\circ\\).'),
    ],
    avanzato=True,
)

m(
    'pc19-attivita',
    'attività e stato standard',
    [k('attività'), k('stato standard')],
    'alta',
    80,
    [v('c', 0.05, 2.0, 0.05), v('ctx', 1, 2)],
    ['abs(c)'],
    '1',
    '0',
    'Nella costante termodinamica un soluto ideale in soluzione \\({{c}}\\ \\mathrm M\\) (esempio \\({{ctx}}\\)) compare con la sua attività. Quanto vale?',
    'Per un soluto ideale l’attività è il rapporto fra la concentrazione e quella dello stato standard, \\(1\\ \\mathrm{mol/L}\\): un numero puro, \\({{c}}\\). Per un gas si usa la pressione divisa per \\(1\\ \\mathrm{bar}\\); per solidi e liquidi puri l’attività vale uno.',
    choices=[
        ('\\({{c}}\\), senza unità di misura', None),
        (
            '\\({{c}}\\ \\mathrm{mol/L}\\), con le unità della concentrazione',
            'L’attività è un rapporto, e quindi un numero puro.',
        ),
        ('\\(1\\), come per i solidi puri', 'L’attività uno spetta ai solidi e ai liquidi puri.'),
        (
            '\\({{c/55.5|3}}\\), la frazione rispetto all’acqua',
            'Lo stato standard di un soluto è la concentrazione di 1 mol/L.',
        ),
        ('\\({{c*0.08314*298.15|2}}\\), come una pressione', 'Quella conversione riguarda i gas.'),
    ],
    avanzato=True,
)

m(
    'pc19-resa',
    'resa all’equilibrio',
    [k("resa all'equilibrio"), k('conversione')],
    'media',
    90,
    [vs('K', [0.05, 0.1, 0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8]), v('ctx', 1, 3)],
    ['abs(K)'],
    'K/(1+K)*100',
    'risposta*(1+K)-K*100',
    'Per l’isomerizzazione \\(\\mathrm A\\rightleftharpoons\\mathrm B\\) (esempio \\({{ctx}}\\)) la costante vale \\(K={{K}}\\). Quale frazione di A è convertita in B all’equilibrio, partendo da A puro?',
    'All’equilibrio \\([\\mathrm B]/[\\mathrm A]={{K}}\\): la frazione convertita è \\(K/(1+K)\\), il \\({{risposta|1}}\\%\\).',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('100/(1+K)', 'Quella è la frazione di A rimasta.'),
        ('K*100', 'La costante è il rapporto fra B e A; la frazione convertita è \\(K/(1+K)\\).'),
        ('50', 'Le due sostanze sono in parti uguali soltanto se \\(K=1\\).'),
        ('100', 'Con una costante finita resta sempre un po’ di A.'),
    ],
)

m(
    'pc19-dissociazione',
    'costante di dissociazione',
    [k('costante di dissociazione')],
    'media',
    110,
    [vs('c', [0.01, 0.02, 0.05, 0.1, 0.2, 0.5]), v('al', 0.5, 9.5, 0.5)],
    ['abs(al)'],
    'c*al/100*c*al/100/(c-c*al/100)',
    'risposta*(c-c*al/100)-c*al/100*c*al/100',
    'Un acido debole HA in soluzione \\({{c}}\\ \\mathrm M\\) è dissociato al \\({{al}}\\%\\): \\(\\mathrm{HA}\\rightleftharpoons\\mathrm{H^+}+\\mathrm{A^-}\\). Quanto vale la costante di dissociazione?',
    'All’equilibrio \\([\\mathrm{H^+}]=[\\mathrm{A^-}]={{c*al/100}}\\ \\mathrm M\\) e \\([\\mathrm{HA}]={{c-c*al/100}}\\ \\mathrm M\\): \\(K_a\\simeq'
    + sci('risposta')
    + '\\).',
    format=fsci(),
    distractors=[
        ('c*al/100', 'Quella è la concentrazione degli ioni.'),
        ('pow(c*al/100,2)*(c-c*al/100)', 'HA è il reagente e sta al denominatore.'),
        ('c*al/100/(c-c*al/100)', 'Gli ioni sono due, e le loro concentrazioni si moltiplicano.'),
        ('pow(al/100,2)', 'La costante contiene le concentrazioni, oltre alla frazione dissociata.'),
    ],
)

m(
    'pc19-ksp',
    'prodotto di solubilità',
    [k('prodotto di solubilità')],
    'media',
    100,
    [vs('sm', MANT), v('se', -5, -2)],
    ['abs(sm)'],
    'sm*pow(10,se)*pow(2*sm*pow(10,se),2)',
    'risposta/(sm*pow(10,se)*pow(2*sm*pow(10,se),2))-1',
    'Una soluzione satura di un sale \\(\\mathrm{MX_2}\\) contiene \\([\\mathrm{M^{2+}}]={{sm}}\\cdot10^{{{se}}}\\ \\mathrm M\\), e gli ioni vengono soltanto dal sale. Quanto vale il prodotto di solubilità?',
    'L’anione ha concentrazione doppia, \\({{2*sm}}\\cdot10^{{{se}}}\\ \\mathrm M\\): \\(K_\\mathrm{sp}=[\\mathrm{M^{2+}}][\\mathrm{X^-}]^2\\simeq'
    + sci('risposta')
    + '\\). Il solido resta fuori dall’espressione.',
    format=fsci(),
    distractors=[
        ('pow(sm*pow(10,se),3)', 'La concentrazione dell’anione è doppia di quella del catione.'),
        ('sm*pow(10,se)*2*sm*pow(10,se)', 'L’anione compare al quadrato.'),
        ('pow(sm*pow(10,se),2)', 'Il prodotto di solubilità di \\(\\mathrm{MX_2}\\) contiene tre concentrazioni.'),
        ('2*pow(sm*pow(10,se),3)', 'L’anione ha concentrazione doppia, che va elevata al quadrato.'),
    ],
)

m(
    'pc19-grandezza',
    'costante di equilibrio',
    [k('costante di equilibrio'), k('equilibrio chimico')],
    'base',
    70,
    [v('ke', 10, 90, 5), v('ctx', 1, 2)],
    ['abs(ke)'],
    '1',
    '0',
    'Una reazione ha costante di equilibrio dell’ordine di \\(10^{{{ke}}}\\) (esempio \\({{ctx}}\\)). Che cosa si trova all’equilibrio?',
    'Una costante molto grande indica che all’equilibrio prevalgono di gran lunga i prodotti: la reazione si può considerare completa. Quanto tempo serve ad arrivarci, la costante non lo dice.',
    choices=[
        ('quasi soltanto prodotti', None),
        ('quasi soltanto reagenti', 'Accade con costanti molto piccole.'),
        ('reagenti e prodotti in quantità confrontabili', 'Accade con costanti fra circa \\(10^{-3}\\) e \\(10^3\\).'),
        ('niente, perché la reazione è istantanea', 'La costante non dice nulla sulla velocità.'),
        ('reagenti e prodotti in parti uguali', 'Il valore della costante dice che prevalgono i prodotti.'),
    ],
)

m(
    'pc19-avanzamento',
    'grado di avanzamento',
    [k('grado di avanzamento'), k('tabella delle quantità')],
    'media',
    90,
    [v('nA', 2, 10), v('xi', 0.1, 1.9, 0.1), vs('a', [1, 2, 3])],
    ['max(0,nA-a*xi)'],
    'nA-a*xi',
    'risposta-nA+a*xi',
    'Nella reazione \\({{a}}\\,\\mathrm A\\rightleftharpoons\\mathrm B\\) si parte da \\({{nA}}\\ \\mathrm{mol}\\) di A, e all’equilibrio l’avanzamento vale \\(\\xi={{xi}}\\ \\mathrm{mol}\\). Quante moli di A restano?',
    'Ogni sostanza cambia del suo coefficiente per l’avanzamento: \\(n_\\mathrm A={{nA}}-{{a}}\\cdot{{xi}}={{risposta}}\\ \\mathrm{mol}\\).',
    format='\\({{valore}}\\ \\mathrm{mol}\\)',
    distractors=[
        ('nA-xi', 'Il coefficiente di A va moltiplicato per l’avanzamento.'),
        ('xi', 'Quelle sono le moli di B formate.'),
        ('nA+a*xi', 'A è un reagente e si consuma.'),
        ('a*xi', 'Quelle sono le moli di A consumate.'),
    ],
)

m(
    'pc19-ordini',
    'ordini di grandezza',
    [k('energia di Gibbs standard'), k('costante di equilibrio')],
    'alta',
    100,
    [v('dG', -80, 80, 4)],
    ['abs(dG/5.708-round(dG/5.708))*10'],
    'floor(-dG/5.708)',
    'risposta-floor(-dG/5.708)',
    'A \\(25\\ ^\\circ\\mathrm{C}\\) ogni \\(5{,}71\\ \\mathrm{kJ/mol}\\) di \\(\\Delta G^\\circ\\) corrispondono a un fattore dieci nella costante. Qual è l’ordine di grandezza di \\(K\\) per \\(\\Delta G^\\circ={{dG}}\\ \\mathrm{kJ/mol}\\)?',
    'Si ha \\(\\log_{10}K=-\\Delta G^\\circ/5{,}71\\simeq{{-dG/5.708|2}}\\), e la costante è dell’ordine di \\(10^{{{risposta}}}\\).',
    format='\\(10^{{{valore}}}\\)',
    distractors=[
        ('floor(dG/5.708)', 'Il segno conta: un \\(\\Delta G^\\circ\\) negativo dà \\(K>1\\).'),
        ('floor(-dG/5.708)+1', 'Il conto va rifatto con il valore dato.'),
        ('floor(-dG/5.708)-1', 'Il conto va rifatto con il valore dato.'),
        ('floor(-dG/2.479)', 'Il fattore dieci corrisponde a \\(RT\\ln10=5{,}71\\ \\mathrm{kJ/mol}\\).'),
    ],
    avanzato=True,
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('chemistry-19')
