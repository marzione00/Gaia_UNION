# Banca dei modelli parametrici di physics-01 «Misure, unità e incertezza» (2.2.0).
# I concetti vengono dalla carta editoriale dell'unità: ogni modello ne dichiara almeno uno.
import json
import pathlib

T = []


def modello(
    id,
    topic,
    concepts,
    difficulty,
    seconds,
    vars,
    guards,
    answer,
    check,
    uno,
    due,
    format=None,
    distractors=None,
    choices=None,
    avanzato=False,
):
    # La consegna è la stringa che pone la domanda; l'altra è la spiegazione.
    prompt, explanation = (uno, due) if uno.rstrip().endswith('?') else (due, uno)
    t = {
        'id': id,
        'topic': topic,
        'concepts': concepts,
        'difficulty': difficulty,
        'seconds': seconds,
        'vars': vars,
        'guards': guards,
        'answer': answer,
        'check': check,
        'prompt': prompt,
        'explanation': explanation,
    }
    if avanzato:
        t['avanzato'] = True
    if choices is not None:
        t['choices'] = [
            c
            if isinstance(c, dict)
            else ({'text': c[0], 'correct': True} if c[1] is None else {'text': c[0], 'why': c[1]})
            for c in choices
        ]
    else:
        t['format'] = format
        t['distractors'] = [d if isinstance(d, dict) else {'value': d[0], 'why': d[1]} for d in distractors]
    T.append(t)


def v(name, a, b, step=None):
    d = {'name': name, 'from': a, 'to': b}
    if step:
        d['step'] = step
    return d


def vs(name, values):
    return {'name': name, 'values': values}


# 1. Conversione di unità: da chilometri all'ora a metri al secondo.
modello(
    'pf01-conversione-velocita',
    'conversione di unità',
    ['conversione di unità', 'grandezze fisiche e unità di misura'],
    'base',
    60,
    [vs('k', [9 + 18 * i for i in range(21)])],
    ['abs(k)'],
    'k/3.6',
    'risposta*3.6-k',
    "Un chilometro all'ora vale \\(1000/3600\\) metri al secondo, cioè \\(1/3{,}6\\): quindi \\({{k}}/3{,}6={{risposta}}\\) metri al secondo.",
    "Una sonda viaggia a \\({{k}}\\) chilometri all'ora. Quanto vale la sua velocità in metri al secondo?",
    format='\\({{valore|1}}\\ \\mathrm{m/s}\\)',
    distractors=[
        {'value': 'k*3.6', 'why': "Il fattore 3,6 va diviso, perché un metro al secondo vale 3,6 chilometri all'ora."},
        {'value': 'k/3', 'why': 'Il fattore corretto è 3,6, che viene da 3600 secondi e 1000 metri.'},
        {'value': 'k/36', 'why': 'Dividere per 36 sposta la virgola di una cifra in più del dovuto.'},
        {'value': 'k/6', 'why': 'Il fattore 6 confonde i minuti con le ore.'},
    ],
)

# 2. Notazione scientifica e ordine di grandezza: l'esponente di un prodotto.
modello(
    'pf01-ordine-grandezza',
    'notazione scientifica',
    ['notazione scientifica e ordini di grandezza'],
    'base',
    60,
    [v('a', 2, 9), v('p', 3, 12), v('b', 2, 9), v('q', 2, 9)],
    ['abs(a*b-10)', 'max(0,10-a*b)', 'abs(p-q)'],
    'p+q+1',
    'risposta-(p+q+1)',
    "Il prodotto delle mantisse vale \\({{a}}\\cdot{{b}}={{a*b}}\\), maggiore di dieci, quindi porta una potenza in più: l'esponente diventa \\({{p}}+{{q}}+1={{risposta}}\\).",
    'Il prodotto \\({{a}}\\cdot 10^{{{p}}}\\) per \\({{b}}\\cdot 10^{{{q}}}\\), scritto in notazione scientifica, ha quale esponente?',
    format='\\(10^{{{valore}}}\\)',
    distractors=[
        {'value': 'p+q', 'why': "Il prodotto delle mantisse supera dieci, quindi all'esponente va aggiunta una unità."},
        {'value': 'p*q', 'why': 'Gli esponenti di un prodotto si sommano invece di moltiplicarsi.'},
        {'value': 'p+q+2', 'why': 'Il prodotto delle mantisse resta sotto cento, quindi una sola unità in più.'},
        {'value': 'p-q', 'why': 'La differenza degli esponenti vale per il quoziente.'},
    ],
)

# 3. Cifre significative in un prodotto.
modello(
    'pf01-cifre-prodotto',
    'cifre significative',
    ['cifre significative'],
    'base',
    70,
    [v('na', 2, 8), v('nb', 2, 8)],
    ['abs(na-nb)', 'abs(abs(na-nb)-1)'],
    'min(na,nb)',
    'risposta-min(na,nb)',
    'Il risultato di una moltiplicazione porta tante cifre significative quante ne ha il fattore che ne ha meno: qui \\(\\min({{na}},{{nb}})={{risposta}}\\).',
    "Una misura ha {{na}} cifre significative, un'altra ne ha {{nb}}. Quante cifre significative ha il loro prodotto?",
    format='\\({{valore}}\\)',
    distractors=[
        {'value': 'max(na,nb)', 'why': "Il fattore più preciso resta limitato dall'altro, che comanda il risultato."},
        {'value': 'na+nb', 'why': 'Le cifre significative di un prodotto restano quelle del fattore più povero.'},
        {'value': 'min(na,nb)+1', 'why': 'Una cifra in più suggerirebbe una precisione che i dati non hanno.'},
        {'value': 'max(na,nb)+1', 'why': 'Il prodotto non può essere più preciso del fattore meno preciso.'},
    ],
)

# 4. Analisi dimensionale: l'esponente della lunghezza in una grandezza derivata.
modello(
    'pf01-dimensionale',
    'analisi dimensionale',
    ['analisi dimensionale'],
    'media',
    90,
    [v('a', 1, 9), v('b', 0, 6)],
    ['abs(a)', 'abs(a+2-b)', 'abs(a*2-(a+2))', 'abs(a+1-(a+2))'],
    'a+2',
    'risposta-(a+2)',
    r"L'energia porta \(L^2\); moltiplicare per \(L^{{{a}}}\) aggiunge \({{a}}\) lunghezze e dividere per un tempo non ne tocca nessuna, quindi l'esponente vale \(2+{{a}}={{risposta}}\).",
    r"L'energia ha dimensioni \(ML^2T^{-2}\). Una grandezza si ottiene moltiplicando un'energia per una lunghezza elevata a {{a}} e dividendo per un tempo elevato a {{b}}. Quanto vale l'esponente della lunghezza nelle sue dimensioni?",
    format=r'\({{valore}}\)',
    distractors=[
        ('a', "L'energia porta già due lunghezze, che vanno aggiunte all'esponente."),
        ('a+2-b', r"Il tempo cambia l'esponente di \(T\) e lascia stare quello di \(L\)."),
        ('a*2', 'Gli esponenti di un prodotto si sommano invece di moltiplicarsi.'),
        ('a+1', "L'energia porta due lunghezze, perché nasce da una forza per uno spostamento."),
    ],
)


# 5. Media di un gruppo di letture.
modello(
    'pf01-media',
    'media delle misure',
    ['media, deviazione standard e incertezza della media'],
    'base',
    70,
    [v('m', 20, 90), v('d', 1, 9), v('n', 3, 6)],
    ['abs(d)', 'abs(n-1)'],
    'm',
    'risposta-m',
    'Le letture sono distribuite simmetricamente attorno a {{m}}: gli scarti \\(+{{d}}\\) e \\(-{{d}}\\) si cancellano e la media vale \\({{risposta}}\\).',
    'Quattro letture di una lunghezza danno \\({{m-d}}\\), \\({{m}}\\), \\({{m}}\\) e \\({{m+d}}\\) millimetri. Quanto vale la media?',
    format='\\({{valore}}\\ \\mathrm{mm}\\)',
    distractors=[
        {'value': 'm+d', 'why': 'Il valore più alto è una lettura singola, mentre la media sta al centro.'},
        {'value': 'm-d', 'why': 'Il valore più basso è una lettura singola, mentre la media sta al centro.'},
        {'value': 'm+1', 'why': 'Gli scarti opposti si cancellano, quindi la media resta il valore centrale.'},
        {'value': 'm-1', 'why': 'Gli scarti opposti si cancellano, quindi la media resta il valore centrale.'},
    ],
)

# 6. Incertezza della media: la deviazione standard divisa per la radice del numero di misure.
modello(
    'pf01-incertezza-media',
    'incertezza della media',
    ['media, deviazione standard e incertezza della media'],
    'media',
    80,
    [vs('s', [2, 3, 4, 5, 6, 8, 9, 10, 12]), vs('n', [4, 9, 16, 25, 36])],
    ['abs(s)', 'abs(n-1)'],
    's/sqrt(n)',
    'risposta*sqrt(n)-s',
    "L'incertezza della media vale \\(\\sigma/\\sqrt{N}={{s}}/\\sqrt{{{n}}}={{s}}/{{sqrt(n)}}={{risposta}}\\).",
    "Su \\({{n}}\\) misure ripetute la deviazione standard vale \\({{s}}\\) millimetri. Quanto vale l'incertezza della media?",
    format='\\({{valore|2}}\\ \\mathrm{mm}\\)',
    distractors=[
        {'value': 's/n', 'why': 'La media migliora come la radice del numero di misure, quindi la radice resta.'},
        {'value': 's*sqrt(n)', 'why': "Ripetere le misure riduce l'incertezza della media invece di aumentarla."},
        {
            'value': 's',
            'why': 'La deviazione standard descrive la dispersione delle letture singole, mentre la media è più stabile.',
        },
        {
            'value': 's/sqrt(n)*2',
            'why': 'Il fattore due appartiene a un intervallo di confidenza più largo, estraneo alla formula.',
        },
    ],
)

# 7. Propagazione nella somma: le incertezze assolute si sommano in quadratura.
modello(
    'pf01-propagazione-somma',
    'propagazione delle incertezze',
    ['propagazione delle incertezze'],
    'media',
    90,
    [vs('a', [3, 4, 6, 8, 12, 5]), vs('b', [4, 3, 8, 6, 5, 12])],
    ['abs(a)', 'abs(b)', 'abs(a-b)'],
    'sqrt(a*a+b*b)',
    'risposta*risposta-(a*a+b*b)',
    'Per una somma le incertezze assolute si combinano in quadratura: \\(\\sqrt{{{a}}^2+{{b}}^2}=\\sqrt{{{a*a+b*b}}}={{risposta}}\\).',
    "Due lunghezze indipendenti valgono \\((120\\pm{{a}})\\) e \\((85\\pm{{b}})\\) millimetri. Quanto vale l'incertezza della loro somma?",
    format='\\({{valore|2}}\\ \\mathrm{mm}\\)',
    distractors=[
        {
            'value': 'a+b',
            'why': 'La somma diretta vale per il caso peggiore, mentre misure indipendenti si combinano in quadratura.',
        },
        {'value': 'abs(a-b)', 'why': "La differenza sottostima l'incertezza, che cresce comunque sommando due misure."},
        {'value': 'max(a,b)', 'why': "La maggiore delle due trascura il contributo dell'altra."},
        {'value': '(a+b)/2', 'why': 'La media delle due incertezze non ha giustificazione statistica.'},
    ],
)

# 8. Incertezza relativa in percento.
modello(
    'pf01-relativa',
    'incertezza relativa',
    ['incertezza relativa'],
    'base',
    70,
    [vs('x', [20, 25, 40, 50, 80, 100, 125, 200, 250, 400, 500, 800]), vs('u', [1, 2, 4, 5, 8, 10])],
    ['abs(x)', 'abs(u)', 'abs(100*u/x-1)'],
    '100*u/x',
    'risposta*x-100*u',
    "L'incertezza relativa vale \\(u/x={{u}}/{{x}}\\), cioè \\({{risposta}}\\) per cento.",
    'Una massa vale \\(({{x}}\\pm{{u}})\\) grammi. Quanto vale la sua incertezza relativa, in percento?',
    format='\\({{valore|2}}\\%\\)',
    distractors=[
        {'value': '100*x/u', 'why': "Il rapporto va preso fra incertezza e valore, nell'ordine."},
        {'value': 'u/x', 'why': 'Il rapporto va moltiplicato per cento per avere una percentuale.'},
        {'value': '100*u/(x+u)', 'why': "Al denominatore va il valore misurato, senza aggiungere l'incertezza."},
        {
            'value': '10*u/x',
            'why': 'Il fattore cento trasforma il rapporto in percentuale, mentre dieci lo lascia a metà strada.',
        },
    ],
)

# 9. Compatibilità fra due misure.
modello(
    'pf01-compatibilita',
    'compatibilità fra misure',
    ['compatibilità fra misure'],
    'media',
    90,
    [vs('d', [1, 2, 3, 4, 6, 8, 9, 12]), vs('ua', [3, 4, 5]), vs('ub', [4, 3, 12])],
    ['abs(d)', 'abs(ua)', 'abs(ub)', 'abs(sqrt(ua*ua+ub*ub)-d)'],
    'd/sqrt(ua*ua+ub*ub)',
    'risposta*sqrt(ua*ua+ub*ub)-d',
    "La discrepanza vale \\({{d}}\\) e l'incertezza combinata \\(\\sqrt{{{ua}}^2+{{ub}}^2}={{sqrt(ua*ua+ub*ub)|2}}\\): il rapporto vale \\({{risposta}}\\).",
    'Due laboratori misurano la stessa lunghezza e trovano valori che differiscono di \\({{d}}\\) millimetri, con incertezze \\({{ua}}\\) e \\({{ub}}\\) millimetri. Quante incertezze combinate separa i due risultati?',
    format='\\({{valore|2}}\\)',
    distractors=[
        {'value': 'd/(ua+ub)', 'why': 'Le due incertezze si combinano in quadratura, con la somma dei quadrati.'},
        {
            'value': 'd/ua',
            'why': 'Il confronto tiene conto di entrambe le incertezze, perché entrambe pesano sulla discrepanza.',
        },
        {'value': 'd/max(ua,ub)', 'why': "Prendere la maggiore trascura il contributo dell'altra misura."},
        {'value': 'sqrt(ua*ua+ub*ub)/d', 'why': 'Il rapporto va costruito con la discrepanza al numeratore.'},
    ],
)

# 10. Risoluzione dello strumento e incertezza di lettura.
modello(
    'pf01-risoluzione',
    'risoluzione dello strumento',
    ['risoluzione, sensibilità e taratura'],
    'base',
    70,
    [vs('div', [1, 2, 5, 10, 20, 50]), vs('L', [48, 63, 95, 124, 156, 187, 210, 243])],
    ['abs(div)', 'abs(L)'],
    'div/2',
    'risposta*2-div',
    'Con una lettura a vista si assume metà divisione: \\({{div}}/2={{risposta}}\\) decimi di millimetro.',
    'Una riga con divisioni da \\({{div}}\\) decimi di millimetro misura una barra di circa \\({{L}}\\) millimetri. Quale incertezza di lettura si assume, in decimi di millimetro?',
    format='\\({{valore|1}}\\)',
    distractors=[
        {'value': 'div', 'why': 'La divisione intera sovrastima la lettura, che si apprezza fino a metà tacca.'},
        {'value': 'div*2', 'why': 'Il doppio della divisione non ha relazione con la risoluzione dello strumento.'},
        {'value': 'div/4', 'why': 'Un quarto di divisione presume una lettura più fine di quella possibile a vista.'},
        {'value': 'div/10', 'why': 'Un decimo di divisione richiede un nonio, assente da una riga semplice.'},
    ],
)

# 11. Errori casuali ed errori sistematici.
modello(
    'pf01-casuali-sistematici',
    'errori casuali e sistematici',
    ['errori casuali ed errori sistematici', 'media, deviazione standard e incertezza della media'],
    'media',
    90,
    [v('z', 2, 9), vs('n', [5, 10, 20, 25, 50, 100])],
    ['abs(z)', 'abs(n-1)', 'abs(z*n-n)'],
    'z',
    'risposta-z',
    r'Lo zero spostato aggiunge {{z}} grammi a ogni pesata, quindi la media resta sbagliata di \({{risposta}}\) grammi per quante pesate si facciano.',
    'Una bilancia segna {{z}} grammi con il piatto vuoto. Si pesano {{n}} campioni e se ne fa la media: di quanto risulta sbagliata la media?',
    choices=[
        (r'di \({{z}}\) grammi, quanto vale lo zero spostato', None),
        (
            'di zero grammi, perché la media elimina gli errori',
            'La media cancella gli errori casuali, mentre uno zero spostato agisce sempre nello stesso verso.',
        ),
        (
            r'di \({{z/n|2}}\) grammi, cioè lo zero diviso per il numero di pesate',
            'Ripetere le pesate riduce la dispersione, mentre lo scarto dello zero resta intero.',
        ),
        (
            r'di \({{z*n}}\) grammi, cioè lo zero per il numero di pesate',
            'Gli errori si accumulano nella somma, mentre la media li riporta al valore del singolo scarto.',
        ),
        (
            r"di \({{z/sqrt(n)|2}}\) grammi, come l'incertezza della media",
            'La radice del numero di misure governa gli errori casuali, mentre questo è sistematico.',
        ),
    ],
)


# 12. Taratura dello strumento.
modello(
    'pf01-taratura',
    'taratura',
    ['risoluzione, sensibilità e taratura'],
    'media',
    90,
    [vs('off', [5, 10, 15, 20, 25, 30, 40, 50, 60, 75]), vs('L', [12, 25, 37, 48, 56, 63, 74, 85, 96, 108])],
    ['abs(off)', 'abs(L)'],
    'L-off/1000',
    'risposta+off/1000-L',
    r'Il certificato dice che lo strumento legge in eccesso, quindi la correzione si sottrae: \({{L}}-{{off}}\cdot 10^{-3}\ \mathrm{mm}={{risposta}}\) millimetri.',
    r'Il certificato di taratura di un calibro dice che segna {{off}} micrometri in più del campione. Una lettura di \({{L}}\) millimetri a quanto va corretta?',
    format=r'\({{valore|3}}\ \mathrm{mm}\)',
    distractors=[
        ('L+off/1000', 'Lo strumento legge in eccesso, quindi la correzione va sottratta.'),
        ('L-off', 'Il certificato parla di micrometri, cioè di millesimi di millimetro.'),
        ('L-off/100', 'Un micrometro vale un millesimo di millimetro, quindi il fattore è mille.'),
        ('L-off/10000', 'Il fattore mille porta i micrometri in millimetri, senza uno zero in più.'),
    ],
)


# 13. Retta dei minimi quadrati: la pendenza da due punti sperimentali.
modello(
    'pf01-minimi-quadrati',
    'retta dei minimi quadrati',
    ['linearizzazione e retta dei minimi quadrati'],
    'media',
    90,
    [v('m', 2, 12), v('q', -8, 8), v('x1', 1, 5), v('x2', 6, 12)],
    ['abs(m)', 'abs(x2-x1)', 'abs(m*m-1)'],
    'm',
    'risposta*(x2-x1)-((m*x2+q)-(m*x1+q))',
    'La pendenza vale \\((y_2-y_1)/(x_2-x_1)=({{m*x2+q}}-({{m*x1+q}}))/({{x2}}-{{x1}})={{risposta}}\\).',
    'Due punti allineati di una serie di misure valgono \\(({{x1}};{{m*x1+q}})\\) e \\(({{x2}};{{m*x2+q}})\\). Quanto vale la pendenza della retta che li unisce?',
    format='\\({{valore}}\\)',
    distractors=[
        {'value': 'm+1', 'why': 'La pendenza è il rapporto fra le due differenze, senza aggiunte.'},
        {'value': '0-m', 'why': 'Il segno della pendenza segue il verso di crescita delle ordinate.'},
        {'value': 'm*2', 'why': 'Il rapporto fra le differenze va calcolato una volta sola.'},
        {
            'value': '(m*x2+q)/x2',
            'why': "Il rapporto fra un'ordinata e la sua ascissa dà la pendenza soltanto se la retta passa per l'origine.",
        },
    ],
)

# 14. Leggi di potenza su scala logaritmica.
modello(
    'pf01-potenza-log',
    'leggi di potenza',
    ['leggi di potenza e grafici logaritmici'],
    'alta',
    90,
    [vs('n', [2, 3, 4, -1, -2, 5]), v('k', 2, 9)],
    ['abs(n)', 'abs(k)', 'abs(n*n-1)'],
    'n',
    'risposta-n',
    'Prendendo il logaritmo di \\(y=kx^{{{n}}}\\) si ottiene \\(\\log y=\\log k{{sign(n)}}\\log x\\): la pendenza del grafico logaritmico vale \\({{risposta}}\\).',
    'Due grandezze seguono la legge \\(y={{k}}x^{{{n}}}\\). In un grafico con entrambi gli assi logaritmici, quanto vale la pendenza?',
    format='\\({{valore}}\\)',
    distractors=[
        {
            'value': 'k',
            'why': "Il coefficiente davanti alla potenza sposta la retta in alto o in basso, mentre la pendenza viene dall'esponente.",
        },
        {'value': 'n+1', 'why': "La pendenza vale esattamente l'esponente della legge di potenza."},
        {'value': '0-n', 'why': "Il segno della pendenza è quello dell'esponente."},
        {'value': 'n*k', 'why': 'Il prodotto fra esponente e coefficiente non compare nella forma logaritmica.'},
    ],
)

# 15. Stima di Fermi.
modello(
    'pf01-fermi',
    'stime di Fermi',
    ['stime di Fermi'],
    'media',
    100,
    [vs('p', [4, 5, 6, 7, 8, 9]), vs('g', [1, 2, 3, 4]), vs('q', [2, 3, 4, 5, 6, 7])],
    ['abs(p)', 'abs(g)', 'abs(q)', 'max(0,p-g-1)', 'abs(q-g)'],
    'p-g',
    'risposta-(p-g)',
    'La stima vale \\(10^{{{p}}}/10^{{{g}}}=10^{{{risposta}}}\\): si dividono le quantità e si sottraggono gli esponenti.',
    'Una colonia ha circa \\(10^{{{p}}}\\) abitanti e ogni serra nutre circa \\(10^{{{g}}}\\) persone. Quante serre servono, in ordine di grandezza?',
    format='\\(10^{{{valore}}}\\)',
    distractors=[
        {'value': 'p+g', 'why': 'Dividendo due potenze di dieci gli esponenti si sottraggono.'},
        {
            'value': 'g-p',
            'why': "Il verso della divisione è abitanti diviso capienza, quindi la differenza va presa nell'altro ordine.",
        },
        {'value': 'p', 'why': 'Ignorare la capienza di una serra equivale a una serra per persona.'},
        {'value': 'p-g+1', 'why': 'La sottrazione degli esponenti non lascia potenze in più.'},
    ],
)

# 16. Riferibilità delle misure.
modello(
    'pf01-riferibilita',
    'riferibilità',
    ['riferibilità delle misure', 'propagazione delle incertezze'],
    'alta',
    100,
    [v('a', 2, 9), v('b', 2, 9), v('c', 2, 9)],
    ['abs(a)', 'abs(b)', 'abs(c)', 'abs(a-b)', 'abs(b-c)', 'abs(a-c)'],
    'sqrt(a*a+b*b+c*c)',
    'risposta*risposta-(a*a+b*b+c*c)',
    r'Gli anelli sono indipendenti, quindi le incertezze si combinano in quadratura: \(\sqrt{{{a}}^2+{{b}}^2+{{c}}^2}=\sqrt{{{a*a+b*b+c*c}}}={{risposta}}\) micrometri.',
    "La catena che rende riferibile un calibro ha tre anelli, con incertezze di {{a}}, {{b}} e {{c}} micrometri. Quanto vale l'incertezza in fondo alla catena?",
    format=r'\({{valore|2}}\ \mathrm{\mu m}\)',
    distractors=[
        ('a+b+c', 'La somma diretta vale per il caso peggiore, mentre anelli indipendenti si combinano in quadratura.'),
        ('max(max(a,b),c)', "L'anello maggiore domina senza cancellare il contributo degli altri due."),
        ('(a+b+c)/3', 'La media delle tre incertezze non ha giustificazione statistica.'),
        ('sqrt(a*a+b*b)', 'La catena ha tre anelli, quindi nel conto entrano tutti e tre.'),
    ],
    avanzato=True,
)


# 17. Dilatazione termica dello strumento.
modello(
    'pf01-dilatazione',
    'dilatazione termica',
    ['dilatazione termica degli strumenti'],
    'alta',
    100,
    [vs('L', [100, 200, 250, 500, 1000]), vs('alpha', [12, 17, 23, 11]), v('dT', 5, 40, 5)],
    ['abs(L)', 'abs(alpha)', 'abs(dT)'],
    'L*alpha*dT/1000',
    'risposta*1000-L*alpha*dT',
    'La dilatazione vale \\(\\Delta L=\\alpha L\\Delta T={{alpha}}\\cdot 10^{-6}\\cdot{{L}}\\ \\mathrm{mm}\\cdot{{dT}}\\ \\mathrm{K}={{risposta}}\\) micrometri.',
    "Una riga d'acciaio lunga \\({{L}}\\) millimetri, con coefficiente di dilatazione \\({{alpha}}\\cdot 10^{-6}\\ \\mathrm{K}^{-1}\\), si scalda di \\({{dT}}\\) kelvin. Di quanto si allunga, in micrometri?",
    format='\\({{valore|1}}\\ \\mathrm{\\mu m}\\)',
    distractors=[
        {'value': 'L*alpha/1000', 'why': 'La dilatazione è proporzionale anche al salto di temperatura.'},
        {
            'value': 'L*dT/1000',
            'why': 'Senza il coefficiente di dilatazione il risultato vale per qualunque materiale.',
        },
        {'value': 'alpha*dT/1000', 'why': 'La dilatazione cresce con la lunghezza iniziale dello strumento.'},
        {
            'value': 'L*alpha*dT/100',
            'why': 'Il fattore mille viene dal coefficiente, espresso in milionesimi per kelvin.',
        },
    ],
)

# 18. Tempo e frequenza.
modello(
    'pf01-tempo-frequenza',
    'tempo e frequenza',
    ['tempo e frequenza'],
    'base',
    70,
    [vs('T', [2, 4, 5, 10, 20, 25, 50, 100, 125, 250, 500]), v('N', 2, 7)],
    ['abs(T)', 'abs(N-1)', 'abs(1000/T-T)'],
    '1000/T',
    'risposta*T-1000',
    r'Un battito dura \({{T*N}}/{{N}}={{T}}\) millisecondi, quindi la frequenza vale \(1000/{{T}}={{risposta}}\) hertz.',
    r'Un orologio della colonia batte {{N}} volte in \({{T*N}}\) millisecondi. Quanto vale la sua frequenza, in hertz?',
    format=r'\({{valore}}\ \mathrm{Hz}\)',
    distractors=[
        ('T', 'Quel numero è la durata di un battito in millisecondi, mentre la frequenza è il suo inverso.'),
        ('1000*N/T', 'Il numero di battiti serve a trovare la durata di uno solo, poi esce dal conto.'),
        ('2000/T', 'Il secondo vale mille millisecondi, quindi al numeratore va mille.'),
        ('60000/T', 'Il fattore sessantamila darebbe battiti al minuto invece che al secondo.'),
    ],
)


# 19. Grandezze fisiche e unità: riconoscere l'unità derivata.
modello(
    'pf01-unita-derivata',
    'unità derivate',
    ['grandezze fisiche e unità di misura', 'Sistema internazionale e costanti di definizione'],
    'media',
    90,
    [v('n', 2, 8), v('m', 0, 4)],
    ['abs(n-1)', 'abs(n-2-m)', 'abs(n*n-1)'],
    'n-1',
    'risposta-(n-1)',
    r"La pressione vale chilogrammo per metro alla meno uno diviso secondo al quadrato: moltiplicando per \(L^{{{n}}}\) l'esponente del metro diventa \({{n}}-1={{risposta}}\) e il secondo arriva a \(2+{{m}}\).",
    'Una grandezza si ottiene moltiplicando una pressione per una lunghezza elevata a {{n}} e dividendo per un tempo elevato a {{m}}. Come si scrive con le unità di base?',
    choices=[
        (r'chilogrammo per metro alla \({{n-1}}\) diviso secondo alla \({{2+m}}\)', None),
        (
            r'chilogrammo per metro alla \({{n}}\) diviso secondo alla \({{2+m}}\)',
            "La pressione porta già un metro al denominatore, che abbassa di uno l'esponente.",
        ),
        (
            r'chilogrammo per metro alla \({{n-1}}\) diviso secondo alla \({{m}}\)',
            'La pressione porta due secondi al denominatore, che restano nel conto.',
        ),
        (
            r'chilogrammo per metro alla \({{n+1}}\) diviso secondo alla \({{2+m}}\)',
            "Il metro della pressione sta al denominatore, quindi l'esponente scende.",
        ),
        (
            r'chilogrammo al quadrato per metro alla \({{n-1}}\) diviso secondo alla \({{2+m}}\)',
            'La massa compare una volta sola, perché la pressione è lineare in essa.',
        ),
    ],
)


# 20. Propagazione in un prodotto: le incertezze relative.
modello(
    'pf01-propagazione-prodotto',
    'propagazione in un prodotto',
    ['propagazione delle incertezze', 'incertezza relativa'],
    'alta',
    100,
    [vs('ra', [3, 4, 5, 6, 8, 9, 12, 15]), vs('rb', [4, 3, 8, 6, 5, 12, 16, 20])],
    ['abs(ra)', 'abs(rb)', 'abs(ra-rb)'],
    'sqrt(ra*ra+rb*rb)',
    'risposta*risposta-(ra*ra+rb*rb)',
    'In un prodotto si combinano le incertezze relative: \\(\\sqrt{{{ra}}^2+{{rb}}^2}={{risposta}}\\) per cento.',
    "Una base è nota al \\({{ra}}\\) per cento e un'altezza al \\({{rb}}\\) per cento. Con quale incertezza relativa si conosce l'area, in percento?",
    format='\\({{valore|2}}\\%\\)',
    distractors=[
        {
            'value': 'ra+rb',
            'why': 'La somma diretta vale per il caso peggiore, mentre misure indipendenti si combinano in quadratura.',
        },
        {'value': 'ra*rb', 'why': 'Le incertezze relative si combinano per somma di quadrati.'},
        {'value': 'max(ra,rb)', 'why': "La maggiore delle due trascura il contributo dell'altra."},
        {'value': '(ra+rb)/2', 'why': 'La media delle due incertezze non ha giustificazione statistica.'},
    ],
)

banca = {
    'schemaVersion': 1,
    'unit': 'physics-01',
    'planet': 25,
    'discipline': 'Fisica',
    'livello': 'base',
    'title': 'Misure, unità e incertezza · modelli parametrici',
    'nota': 'Ogni modello dichiara i parametri, i vincoli che tengono i numeri puliti, la formula della risposta, una verifica indipendente e la formula di ciascun distrattore. Un seme estrae un quesito concreto.',
    'templates': T,
}
p = pathlib.Path('content/quiz-modelli/physics-01.json')
p.write_text(json.dumps(banca, ensure_ascii=False, indent=1) + '\n')
print('modelli', len(T))
