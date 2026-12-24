# Banca di chemistry-14 «Stechiometria e reagente limitante» (2.4.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('chemistry-14')
k = lambda *p: cerca(C, *p)

B = Banca('chemistry-14', 63, 'Chimica', 'base', 'Stechiometria e reagente limitante · modelli parametrici')
m = B.modello


def e(x):
    return f'(1-min(1,abs({x})))'


def dispari(x):
    return f'(({x})-2*floor(({x})/2))'


m(
    'pc14-massa',
    'conservazione della massa',
    [k('conservazione della massa')],
    'base',
    70,
    [v('a', 2, 60), v('b', 2, 60), v('c', 1, 50)],
    ['max(0,a+b-c)'],
    'a+b-c',
    'risposta-a-b+c',
    'In un recipiente chiuso \\({{a}}\\ \\mathrm g\\) di una sostanza reagiscono completamente con \\({{b}}\\ \\mathrm g\\) di un’altra. Si formano due prodotti: del primo si raccolgono \\({{c}}\\ \\mathrm g\\). Quanti grammi pesa il secondo?',
    'In un sistema chiuso la massa si conserva: i prodotti pesano quanto i reagenti, \\({{a}}+{{b}}-{{c}}={{risposta}}\\ \\mathrm g\\).',
    format='\\({{valore}}\\ \\mathrm g\\)',
    distractors=[
        ('a+b', 'Quella è la massa di tutti i prodotti insieme.'),
        ('a+b+c', 'Il primo prodotto fa già parte della massa totale.'),
        ('abs(a-b)', 'Le masse dei reagenti si sommano.'),
        ('c', 'Quella è la massa del primo prodotto.'),
    ],
)

H = '(2*n+2-2*tipo)'
OX = '(3*n+1-tipo)'
KK = f'(1+{dispari(OX)})'
O2 = f'{KK}*{OX}/2'
m(
    'pc14-bilanciamento',
    'bilanciamento',
    [k('bilanciamento')],
    'media',
    110,
    [v('n', 2, 12), vs('tipo', [0, 2])],
    ['abs(n)'],
    O2,
    f'risposta-{O2}',
    'Si bilancia con i coefficienti interi più piccoli la combustione completa \\(\\mathrm{C_{{{n}}}H_{'
    + '{{'
    + H
    + '}}'
    + '}}+\\mathrm{O_2}\\to\\mathrm{CO_2}+\\mathrm{H_2O}\\). Quale coefficiente ha l’ossigeno?',
    'Per ogni molecola di idrocarburo servono \\({{n}}\\) molecole di anidride carbonica e \\('
    + '{{'
    + f'{H}/2'
    + '}}'
    + '\\) di acqua, cioè \\('
    + '{{'
    + OX
    + '}}'
    + '\\) atomi di ossigeno. Con i coefficienti interi più piccoli l’ossigeno ha coefficiente \\({{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        (f'{KK}*n', 'Quello è il coefficiente dell’anidride carbonica.'),
        (f'{KK}*{H}/2', 'Quello è il coefficiente dell’acqua.'),
        (f'2*{O2}', 'Quelli sono gli atomi di ossigeno; la molecola ne contiene due.'),
        (f'{KK}*n+{KK}*{H}/2', 'Quella è la somma dei coefficienti dei prodotti.'),
    ],
)

m(
    'pc14-decomposizione',
    'tipi di reazione',
    [k('tipi di reazione')],
    'base',
    60,
    [v('T', 800, 1000, 10)],
    ['abs(T)'],
    '1',
    '0',
    'In una fornace a \\({{T}}\\ ^\\circ\\mathrm{C}\\) il carbonato di calcio si trasforma secondo \\(\\mathrm{CaCO_3}\\to\\mathrm{CaO}+\\mathrm{CO_2}\\). Di che tipo di reazione si tratta?',
    'Una sola sostanza si scinde in sostanze più semplici, per riscaldamento: è una decomposizione.',
    choices=[
        ('decomposizione', None),
        ('sintesi', 'Nella sintesi più sostanze formano un unico prodotto.'),
        ('scambio semplice', 'Nello scambio semplice un elemento prende il posto di un altro.'),
        ('doppio scambio', 'Nel doppio scambio due composti si scambiano gli ioni.'),
        ('combustione', 'Nella combustione una sostanza reagisce con l’ossigeno.'),
    ],
)

m(
    'pc14-scambio',
    'tipi di reazione',
    [k('tipi di reazione'), k('equazioni ioniche')],
    'base',
    60,
    [v('c', 0.1, 2.5, 0.1)],
    ['abs(c)'],
    '1',
    '0',
    'Una lamina di zinco immersa in solfato di rame \\({{c}}\\ \\mathrm M\\) si ricopre di rame: \\(\\mathrm{Zn}+\\mathrm{CuSO_4}\\to\\mathrm{ZnSO_4}+\\mathrm{Cu}\\). Di che tipo di reazione si tratta?',
    'Un elemento, lo zinco, prende il posto di un altro, il rame, nel composto: è uno scambio semplice, e anche una reazione di ossidazione e riduzione.',
    choices=[
        ('scambio semplice', None),
        ('doppio scambio', 'Reagisce un elemento, lo zinco metallico, con un solo composto.'),
        ('decomposizione', 'Nessuna sostanza si scinde da sola.'),
        ('sintesi', 'Si formano due prodotti.'),
        ('neutralizzazione', 'Non reagiscono un acido e una base.'),
    ],
)

m(
    'pc14-moli',
    'rapporti fra moli',
    [k('rapporti stechiometrici')],
    'base',
    80,
    [v('a', 1, 4), v('b', 1, 4), v('q', 1, 10)],
    ['abs(a-b)'],
    'b*q',
    'risposta-b*q',
    'In un’equazione bilanciata il reagente A ha coefficiente \\({{a}}\\) e il prodotto B coefficiente \\({{b}}\\). Quante moli di B si formano da \\({{a*q}}\\ \\mathrm{mol}\\) di A che reagiscono completamente?',
    'Le moli stanno come i coefficienti: \\({{a*q}}\\cdot{{b}}/{{a}}={{risposta}}\\ \\mathrm{mol}\\).',
    format='\\({{valore}}\\ \\mathrm{mol}\\)',
    distractors=[
        ('b', 'Quello è il coefficiente di B; va moltiplicato per il numero di volte che la reazione avviene.'),
        ('a*q', 'I coefficienti sono diversi: le moli cambiano.'),
        ('a*q*b', 'Le moli di A vanno divise per il loro coefficiente.'),
        ('q', 'Quello è il numero di volte che la reazione avviene come scritta.'),
    ],
)

M_ALC = '(12.011*n+1.008*(2*n+2))'
m(
    'pc14-masse',
    'calcoli fra masse',
    [k('calcoli fra masse')],
    'media',
    110,
    [v('n', 2, 8), v('mg', 10, 500, 10)],
    ['abs(mg)'],
    f'mg/{M_ALC}*n*44.01',
    f'risposta-mg/{M_ALC}*n*44.01',
    'Quanti grammi di anidride carbonica produce la combustione completa di \\({{mg}}\\ \\mathrm g\\) dell’alcano \\(\\mathrm{C_{{{n}}}H_{{{2*n+2}}}}\\)? Masse molari: \\(\\mathrm C\\) \\(12{,}011\\), \\(\\mathrm H\\) \\(1{,}008\\), \\(\\mathrm{CO_2}\\) \\(44{,}01\\ \\mathrm{g/mol}\\).',
    'La massa molare dell’alcano è \\('
    + '{{'
    + M_ALC
    + '|2}}'
    + '\\ \\mathrm{g/mol}\\); ogni mole dà \\({{n}}\\) moli di anidride carbonica: \\({{risposta|1}}\\ \\mathrm g\\).',
    format='\\({{valore|1}}\\ \\mathrm g\\)',
    distractors=[
        (
            f'mg/{M_ALC}*44.01',
            'Ogni molecola di alcano dà tante molecole di anidride carbonica quanti sono i suoi atomi di carbonio.',
        ),
        ('mg', 'La massa si conserva nell’insieme della reazione, compreso l’ossigeno consumato.'),
        (f'mg/{M_ALC}*n', 'Quelle sono le moli di anidride carbonica.'),
        (f'mg/{M_ALC}*n*12.011', 'La massa molare dell’anidride carbonica è 44,01.'),
    ],
)

m(
    'pc14-neutralizzazione',
    'stechiometria con soluzioni',
    [k('gas e soluzioni')],
    'media',
    100,
    [v('c1', 0.05, 1.0, 0.05), v('V1', 10, 50, 5), v('c2', 0.1, 1.0, 0.05)],
    ['abs(c1-c2)'],
    '2*c1*V1/c2',
    'risposta*c2-2*c1*V1',
    'Quanti millilitri di idrossido di sodio \\({{c2}}\\ \\mathrm M\\) neutralizzano \\({{V1}}\\ \\mathrm{mL}\\) di acido solforico \\({{c1}}\\ \\mathrm M\\), secondo \\(\\mathrm{H_2SO_4}+2\\,\\mathrm{NaOH}\\to\\mathrm{Na_2SO_4}+2\\,\\mathrm{H_2O}\\)?',
    'Le moli di idrossido sono il doppio di quelle di acido: \\(2\\cdot{{c1}}\\cdot{{V1}}/{{c2}}\\simeq{{risposta|1}}\\ \\mathrm{mL}\\).',
    format='\\({{valore|1}}\\ \\mathrm{mL}\\)',
    distractors=[
        ('c1*V1/c2', 'Ogni molecola di acido solforico richiede due di idrossido.'),
        ('c1*V1/(2*c2)', 'Il rapporto dei coefficienti è rovesciato.'),
        ('2*c2*V1/c1', 'Il volume si ricava dividendo le moli per la concentrazione della base.'),
        ('V1', 'Le due soluzioni hanno concentrazioni diverse.'),
    ],
)

m(
    'pc14-ionica',
    'equazioni ioniche nette',
    [k('equazioni ioniche')],
    'base',
    70,
    [v('c', 0.05, 1.5, 0.05)],
    ['abs(c)'],
    '1',
    '0',
    'Si mescolano soluzioni \\({{c}}\\ \\mathrm M\\) di acido cloridrico e di idrossido di sodio. Qual è l’equazione ionica netta della reazione?',
    'Cloruro e sodio restano in soluzione prima e dopo, come ioni spettatori: la reazione netta è l’unione degli ioni idrogeno e idrossido in acqua.',
    choices=[
        ('\\(\\mathrm{H^+}+\\mathrm{OH^-}\\to\\mathrm{H_2O}\\)', None),
        (
            '\\(\\mathrm{Na^+}+\\mathrm{Cl^-}\\to\\mathrm{NaCl}\\)',
            'Il cloruro di sodio resta disciolto: i suoi ioni sono spettatori.',
        ),
        (
            '\\(\\mathrm{HCl}+\\mathrm{NaOH}\\to\\mathrm{NaCl}+\\mathrm{H_2O}\\)',
            'Quella è l’equazione molecolare, con gli ioni spettatori.',
        ),
        ('\\(\\mathrm{H^+}+\\mathrm{Cl^-}\\to\\mathrm{HCl}\\)', 'L’acido cloridrico in acqua è dissociato.'),
        ('\\(\\mathrm{Na}+\\mathrm{H_2O}\\to\\mathrm{NaOH}\\)', 'In soluzione il sodio è presente come ione.'),
    ],
)

m(
    'pc14-limitante',
    'reagente limitante',
    [k('reagente limitante')],
    'media',
    110,
    [v('nA', 1, 12), v('nB', 1, 12), v('a', 1, 3), v('b', 1, 3), v('c', 1, 3)],
    ['abs(nA/a-nB/b)', 'abs(a-b)+abs(nA-nB)'],
    'c*min(nA/a,nB/b)',
    'risposta-c*min(nA/a,nB/b)',
    'Nella reazione \\(a\\,\\mathrm A+b\\,\\mathrm B\\to c\\,\\mathrm C\\), con \\(a={{a}}\\), \\(b={{b}}\\), \\(c={{c}}\\), si fanno reagire \\({{nA}}\\ \\mathrm{mol}\\) di A e \\({{nB}}\\ \\mathrm{mol}\\) di B. Quante moli di C si formano al massimo?',
    'Si divide la quantità di ciascun reagente per il suo coefficiente: il quoziente più piccolo, \\({{min(nA/a,nB/b)|2}}\\), indica il limitante. Le moli di C sono \\({{c}}\\) volte quel valore: \\({{risposta|2}}\\ \\mathrm{mol}\\).',
    format='\\({{valore|2}}\\ \\mathrm{mol}\\)',
    distractors=[
        ('c*max(nA/a,nB/b)', 'Il prodotto è fissato dal reagente che si esaurisce per primo.'),
        ('c*min(nA,nB)', 'Le quantità vanno divise per i coefficienti prima di confrontarle.'),
        ('min(nA/a,nB/b)', 'Il quoziente va moltiplicato per il coefficiente del prodotto.'),
        ('c*(nA/a+nB/b)', 'I reagenti si consumano insieme: conta il limitante.'),
    ],
)

m(
    'pc14-eccesso',
    'reagente in eccesso',
    [k('reagente limitante')],
    'media',
    110,
    [v('nB', 1.0, 6.0, 0.5), v('x', 0.5, 5.0, 0.5)],
    ['abs(x)'],
    'nB+2*x',
    'risposta-nB-2*x',
    'Nella reazione \\(2\\,\\mathrm{H_2}+\\mathrm{O_2}\\to2\\,\\mathrm{H_2O}\\) si fanno reagire \\({{2*nB}}\\ \\mathrm{mol}\\) di idrogeno e \\({{2*nB+2*x}}\\ \\mathrm{mol}\\) di ossigeno. Quante moli di ossigeno restano alla fine?',
    'L’idrogeno è il limitante: le sue \\({{2*nB}}\\ \\mathrm{mol}\\) consumano \\({{nB}}\\ \\mathrm{mol}\\) di ossigeno, e delle \\({{2*nB+2*x}}\\ \\mathrm{mol}\\) iniziali ne restano \\({{risposta}}\\).',
    format='\\({{valore}}\\ \\mathrm{mol}\\)',
    distractors=[
        ('2*x', 'Ogni mole di ossigeno reagisce con due moli di idrogeno: ne resta più di questa parte.'),
        ('2*x+nB/2', 'Le moli di ossigeno consumate sono la metà di quelle di idrogeno.'),
        ('0', 'L’idrogeno si esaurisce prima dell’ossigeno.'),
        ('2*nB+2*x', 'Una parte dell’ossigeno reagisce con l’idrogeno.'),
    ],
)

m(
    'pc14-resa',
    'resa percentuale',
    [k('resa teorica')],
    'base',
    90,
    [v('mt', 10, 200, 5), v('p', 40, 98, 1)],
    ['abs(mt)'],
    'p',
    'risposta-p',
    'Il calcolo stechiometrico prevede \\({{mt}}\\ \\mathrm g\\) di prodotto; in laboratorio se ne raccolgono \\({{mt*p/100}}\\ \\mathrm g\\). Quanto vale la resa percentuale?',
    'La resa percentuale è il rapporto fra massa raccolta e resa teorica: \\({{mt*p/100}}/{{mt}}\\cdot100={{risposta}}\\%\\).',
    format='\\({{valore}}\\%\\)',
    distractors=[
        ('100-p', 'Quella è la parte perduta.'),
        ('round(mt*p/100)', 'Quella è, arrotondata, la massa raccolta in grammi.'),
        ('100', 'La massa raccolta è minore di quella teorica.'),
        ('round(10000/p)', 'Il rapporto è rovesciato: si divide la massa raccolta per quella teorica.'),
    ],
)

m(
    'pc14-avanzamento',
    'avanzamento di reazione',
    [k('avanzamento')],
    'media',
    110,
    [v('nN', 1, 6), v('nH', 3, 18), v('xi', 0.5, 5.0, 0.5)],
    ['max(0,nN-xi)', 'max(0,nH-3*xi)'],
    'nH-3*xi',
    'risposta-nH+3*xi',
    'Nella sintesi \\(\\mathrm{N_2}+3\\,\\mathrm{H_2}\\to2\\,\\mathrm{NH_3}\\) si parte da \\({{nN}}\\ \\mathrm{mol}\\) di azoto e \\({{nH}}\\ \\mathrm{mol}\\) di idrogeno. Quante moli di idrogeno restano quando l’avanzamento vale \\(\\xi={{xi}}\\ \\mathrm{mol}\\)?',
    'Ogni sostanza cambia del suo coefficiente per l’avanzamento: \\(n(\\mathrm{H_2})={{nH}}-3\\cdot{{xi}}={{risposta}}\\ \\mathrm{mol}\\).',
    format='\\({{valore}}\\ \\mathrm{mol}\\)',
    distractors=[
        ('nH-xi', 'Il coefficiente dell’idrogeno è tre.'),
        ('nN-xi', 'Quelle sono le moli di azoto.'),
        ('2*xi', 'Quelle sono le moli di ammoniaca formate.'),
        ('nH-2*xi', 'Il coefficiente dell’idrogeno è tre.'),
    ],
)

m(
    'pc14-passaggi',
    'reazioni in più passaggi',
    [k('più passaggi')],
    'media',
    100,
    [v('nA', 1, 12), v('b', 2, 4), v('c', 2, 4), v('d', 2, 4)],
    ['abs(d-c)', 'abs(b*d-c)', '1-abs(nA*b*d-c*round(nA*b*d/c))'],
    'nA*b*d/c',
    'risposta*c-nA*b*d',
    'In un primo passaggio \\(\\mathrm A\\to{{b}}\\,\\mathrm B\\); nel secondo \\({{c}}\\,\\mathrm B\\to{{d}}\\,\\mathrm C\\). Quante moli di C si ottengono da \\({{nA}}\\ \\mathrm{mol}\\) di A, se entrambi i passaggi sono completi?',
    'Si moltiplicano i rapporti dei passaggi: \\({{nA}}\\cdot{{b}}\\cdot{{d}}/{{c}}={{risposta}}\\ \\mathrm{mol}\\).',
    format='\\({{valore}}\\ \\mathrm{mol}\\)',
    distractors=[
        ('nA*b', 'Quelle sono le moli di B, intermedio.'),
        ('nA*d/c', 'Ogni mole di A dà più moli di B nel primo passaggio.'),
        ('nA*b*c*d', 'Nel secondo passaggio le moli di B si dividono per il loro coefficiente.'),
        ('nA', 'I coefficienti dei passaggi cambiano le moli.'),
    ],
)

M_E = '(12.011*x+1.008*y+15.999*z)'
m(
    'pc14-empirica',
    'formula empirica',
    [k('formula empirica')],
    'alta',
    140,
    [v('x', 1, 6), v('y', 1, 12), v('z', 0, 3)],
    [
        'max(abs(x-2*round(x/2)),abs(y-2*round(y/2)),abs(z-2*round(z/2)))',
        'max(abs(x-3*round(x/3)),abs(y-3*round(y/3)),abs(z-3*round(z/3)))',
        'max(abs(x-5*round(x/5)),abs(y-5*round(y/5)),abs(z-5*round(z/5)))',
        'min(1,max(0,2*x+3-y))',
    ],
    'y',
    'risposta-y',
    'L’analisi elementare di un composto di carbonio, idrogeno e ossigeno dà, in massa, \\(\\mathrm C\\) \\('
    + '{{'
    + f'1201.1*x/{M_E}|1'
    + '}}'
    + '\\%\\), \\(\\mathrm H\\) \\('
    + '{{'
    + f'100.8*y/{M_E}|1'
    + '}}'
    + '\\%\\) e il resto ossigeno. Nella formula empirica gli atomi di carbonio sono \\({{x}}\\). Quanti sono quelli di idrogeno?',
    'Su cento grammi le moli sono \\('
    + '{{'
    + f'100*x/{M_E}|3'
    + '}}'
    + '\\) di carbonio e \\('
    + '{{'
    + f'100*y/{M_E}|3'
    + '}}'
    + '\\) di idrogeno: il rapporto vale \\({{y/x|2}}\\), e con \\({{x}}\\) atomi di carbonio gli atomi di idrogeno sono \\({{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        (
            'y+1',
            'Il rapporto fra le moli dà gli atomi di idrogeno per atomo di carbonio, da moltiplicare per \\({{x}}\\).',
        ),
        ('2*y', 'Le percentuali vanno divise per le masse molari, prima di confrontarle.'),
        ('x', 'Quelli sono gli atomi di carbonio.'),
        (
            'y+2',
            'Il rapporto fra le moli dà gli atomi di idrogeno per atomo di carbonio, da moltiplicare per \\({{x}}\\).',
        ),
    ],
)

m(
    'pc14-ordini',
    'ordini di grandezza',
    [k('ordini di grandezza')],
    'media',
    100,
    [vs('mg', [0.01, 0.1, 1, 10, 100, 1000, 10000]), v('n', 2, 8)],
    ['abs(mg)'],
    f'floor(log10(mg/{M_ALC}*n*6.02e23))',
    f'risposta-floor(log10(mg/{M_ALC}*n*6.02e23))',
    'Qual è l’ordine di grandezza del numero di molecole di anidride carbonica prodotte dalla combustione completa di \\({{mg}}\\ \\mathrm g\\) dell’alcano \\(\\mathrm{C_{{{n}}}H_{{{2*n+2}}}}\\)?',
    'Le moli di alcano sono \\({{mg}}/'
    + '{{'
    + M_ALC
    + '|1}}'
    + '\\); ognuna dà \\({{n}}\\) moli di anidride carbonica, e per la costante di Avogadro si arriva a circa \\(10^{{{risposta}}}\\) molecole.',
    format='\\(10^{{{valore}}}\\)',
    distractors=[
        (f'floor(log10(mg/{M_ALC}*n*6.02e23))+1', 'Il conto va rifatto con la massa data.'),
        (f'floor(log10(mg/{M_ALC}*n*6.02e23))-1', 'Il conto va rifatto con la massa data.'),
        (f'floor(log10(mg/{M_ALC}*n))', 'Quelle sono le moli; servono le molecole.'),
        (f'floor(log10(mg/{M_ALC}*n*6.02e23))+2', 'Il conto va rifatto con la massa data.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('chemistry-14')
