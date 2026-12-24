# Banca di chemistry-02 «Atomi, isotopi e massa media» (2.4.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('chemistry-02')
k = lambda *p: cerca(C, *p)

B = Banca('chemistry-02', 51, 'Chimica', 'base', 'Atomi, isotopi e massa media · modelli parametrici')
m = B.modello

m(
    'pc02-lavoisier',
    'conservazione della massa',
    [k('leggi ponderali')],
    'base',
    80,
    [
        vs('a', [4, 6, 8, 10, 12, 14, 16, 18, 20, 24, 28, 30, 32, 36, 40]),
        vs('b', [10, 12, 15, 18, 20, 24, 25, 30, 35, 40, 45, 50]),
        vs('r', [1, 2, 3, 4, 5, 6, 7, 8, 9]),
    ],
    ['abs(a)', 'max(0,b-r)', 'abs(b-2*r)', 'abs(a+b-r-b)', 'abs(b-r-r)', 'abs(a+b-r-a-b)', 'abs(a-r)', 'abs(b-r-a)'],
    'r',
    'risposta-r',
    'In un recipiente chiuso si fanno reagire \\({{a}}\\) grammi di un elemento con \\({{b}}\\) grammi di un secondo elemento. Si ottengono \\({{a+b-r}}\\) grammi di composto e resta un avanzo del secondo elemento. Quanti grammi pesa l’avanzo?',
    'In un sistema chiuso la massa si conserva: \\({{a}}+{{b}}={{a+b}}\\) grammi prima, quindi l’avanzo vale \\({{a+b}}-{{a+b-r}}={{risposta}}\\) grammi.',
    format='\\({{valore}}\\ \\mathrm{g}\\)',
    distractors=[
        ('a+b-r', 'Quella è la massa del composto formato.'),
        ('a+b', 'Quella è la massa totale, che si conserva per intero.'),
        ('b', 'Quella è la massa iniziale del secondo elemento, prima della reazione.'),
        ('b-r', 'Quella è la parte del secondo elemento che ha reagito.'),
    ],
)

m(
    'pc02-proporzioni-definite',
    'composizione costante',
    [k('leggi ponderali')],
    'base',
    90,
    [
        vs('a', [2, 3, 4, 5, 6, 7, 8, 9, 12]),
        vs('b', [3, 4, 5, 6, 7, 8, 9, 10, 14, 16, 18, 24, 32]),
        vs('kk', [2, 3, 4, 5, 6, 7, 8, 10]),
    ],
    ['abs(a-b)', 'abs(b-a*kk)', 'abs(2*b-a)', 'abs(a*kk+b*kk-2*b*kk)', 'abs(kk-1)'],
    'b*kk',
    'risposta-b*kk',
    'In un composto puro \\({{a}}\\) grammi dell’elemento A sono sempre legati a \\({{b}}\\) grammi dell’elemento B. Quanti grammi di B servono per combinarsi con \\({{a*kk}}\\) grammi di A?',
    'Un composto ha composizione costante, quindi le masse restano in proporzione: \\({{b}}\\cdot{{a*kk}}/{{a}}={{risposta}}\\) grammi di B.',
    format='\\({{valore}}\\ \\mathrm{g}\\)',
    distractors=[
        ('b', 'Quella è la massa di B legata a soli \\({{a}}\\) grammi di A.'),
        ('a*kk', 'Quella è la massa di A data nel testo.'),
        ('a*kk+b*kk', 'Quella è la massa del composto che si forma.'),
        ('2*b*kk', 'Il rapporto fra le masse resta quello di partenza, senza raddoppi.'),
    ],
)

m(
    'pc02-proporzioni-multiple',
    'legge delle proporzioni multiple',
    [k('proporzioni multiple')],
    'media',
    120,
    [vs('mA', [3, 4, 6, 7, 8, 12, 14]), vs('u', [2, 3, 4, 5, 7, 8, 9, 11, 16]), vs('r', [2, 3, 4, 5]), vs('f', [2, 3])],
    ['abs(u-f)', 'abs(f-r)', 'abs(u*r-f*r)', 'abs(u*r-f)', 'abs(u*r-f*u*r)', 'abs(f*r-f*u*r)', 'abs(r-u*r)'],
    'r',
    'risposta-r',
    'Due composti contengono gli stessi elementi A e B. Nel primo \\({{mA}}\\) grammi di A sono legati a \\({{u}}\\) grammi di B; nel secondo \\({{f*mA}}\\) grammi di A sono legati a \\({{f*u*r}}\\) grammi di B. A parità di massa di A, quante volte più B contiene il secondo composto?',
    'Riportato il secondo composto a \\({{mA}}\\) grammi di A, la massa di B diventa \\({{f*u*r}}/{{f}}={{u*r}}\\) grammi, e \\({{u*r}}/{{u}}={{risposta}}\\): un rapporto di numeri interi piccoli, come vuole la legge di Dalton.',
    format='\\({{valore}}\\)',
    distractors=[
        ('f*r', 'Prima va riportata la massa di B alla stessa massa di A dei due composti.'),
        ('f', 'Quello è il rapporto fra le masse di A, mentre si chiede quello di B.'),
        ('f*u*r', 'Quella è la massa di B nel secondo composto, in grammi.'),
        ('u*r', 'Quella è la massa di B riportata alla massa di A del primo; va ancora confrontata con il primo.'),
    ],
)

m(
    'pc02-dalton',
    'postulati di Dalton',
    [k('teoria atomica di Dalton'), k('isotopi')],
    'media',
    90,
    [
        vs('p', [10, 15, 20, 25, 30, 35, 40, 45, 55, 60, 65, 70, 75, 80, 85, 90]),
        vs('a', [6, 10, 24, 28, 35, 63, 69, 79, 107, 121]),
        vs('d', [1, 2]),
    ],
    ['abs(p-50)', 'abs(a)', 'abs(d)'],
    '1',
    '0',
    'Un campione di un elemento puro contiene il \\({{p}}\\%\\) di atomi di massa \\({{a}}\\ \\mathrm{u}\\) e il resto di massa \\({{a+d}}\\ \\mathrm{u}\\), con le stesse proprietà chimiche. Quale postulato di Dalton viene smentito?',
    'Gli atomi dello stesso elemento possono avere masse diverse: sono isotopi, con lo stesso numero di protoni e un diverso numero di neutroni. Gli altri postulati reggono ancora nelle reazioni chimiche.',
    choices=[
        ('tutti gli atomi di un elemento hanno la stessa massa', None),
        (
            'gli atomi si combinano in rapporti di numeri interi piccoli',
            'Le proporzioni multiple restano valide anche con gli isotopi.',
        ),
        (
            'nelle reazioni gli atomi si riordinano senza crearsi né distruggersi',
            'Questo postulato regge in ogni reazione chimica.',
        ),
        ('la materia è fatta di atomi', 'Gli isotopi sono atomi a loro volta, quindi confermano questo postulato.'),
        (
            'un composto ha sempre la stessa composizione in massa',
            'Quella è la legge di Proust, compatibile con gli isotopi.',
        ),
    ],
)

m(
    'pc02-millikan',
    'carica elementare',
    [k('scoperta dell')],
    'base',
    80,
    [v('n', 2, 30), vs('ctx', [1, 2, 3, 4, 5, 6, 7, 8])],
    ['abs(n-1)', 'abs(ctx)', 'abs(n-10)'],
    'n',
    'risposta-n',
    'Nell’esperimento di Millikan la goccia numero \\({{ctx}}\\) porta una carica di \\({{16*n/10}}\\cdot10^{-19}\\ \\mathrm{C}\\). Con la carica elementare di \\(1{,}6\\cdot10^{-19}\\ \\mathrm{C}\\), quanti elettroni in eccesso porta?',
    'Ogni elettrone porta una carica elementare, quindi \\({{16*n/10}}/1{,}6={{risposta}}\\) elettroni: le cariche misurate sono sempre multiple intere di \\(e\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('2*n', 'Ogni elettrone porta una sola carica elementare.'),
        ('n+1', 'La divisione dà un intero esatto, senza arrotondamenti.'),
        ('n-1', 'La divisione dà un intero esatto, senza arrotondamenti.'),
        ('10*n', 'La potenza di dieci è la stessa nei due numeri e si semplifica.'),
    ],
)

m(
    'pc02-rutherford',
    'modello nucleare',
    [k('modello nucleare'), k('dimensioni dell')],
    'base',
    90,
    [v('d', 1, 9), vs('kk', [10000, 50000, 100000])],
    ['abs(d)', 'abs(kk)'],
    'd*kk/1000',
    'risposta-d*kk/1000',
    'Rutherford scoprì che quasi tutta la massa dell’atomo sta in un nucleo minuscolo. Se il nucleo avesse il diametro di \\({{d}}\\) millimetri e l’atomo fosse \\({{kk}}\\) volte più grande, quanti metri misurerebbe l’atomo?',
    'Il diametro dell’atomo vale \\({{d}}\\cdot{{kk}}={{d*kk}}\\) millimetri, cioè \\({{risposta}}\\) metri: lo spazio occupato dal nucleo è una parte minima dell’atomo.',
    format='\\({{valore}}\\ \\mathrm{m}\\)',
    distractors=[
        ('d*kk', 'Quella è la misura in millimetri.'),
        ('d*kk/100', 'Quella sarebbe la misura in decimetri.'),
        ('d*kk/10000', 'Mille millimetri fanno un metro: si divide per mille.'),
        ('d*kk/10', 'Quella è la misura in centimetri.'),
    ],
)

m(
    'pc02-raggi',
    'atomo e nucleo a confronto',
    [k('dimensioni dell'), k('modello nucleare')],
    'media',
    100,
    [vs('ra', [40, 50, 60, 70, 80, 90, 100, 120, 130, 140, 150, 160, 180, 200, 220, 250]), vs('rn', [1, 2, 4, 5, 8])],
    ['abs(ra)', 'max(0,1-abs(ra*1000-rn*round(ra*1000/rn)))', 'max(0,1-abs(ra-rn*round(ra/rn)))'],
    'ra*1000/rn',
    'risposta*rn-ra*1000',
    'Un atomo ha raggio di \\({{ra}}\\) picometri e il suo nucleo di \\({{rn}}\\) femtometri. Quante volte il raggio dell’atomo supera quello del nucleo? (Un picometro vale mille femtometri.)',
    'Si portano i due raggi alla stessa unità: \\({{ra}}\\) picometri sono \\({{ra*1000}}\\) femtometri, e \\({{ra*1000}}/{{rn}}={{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('ra/rn', 'Picometri e femtometri differiscono di un fattore mille.'),
        ('ra*1000000/rn', 'Un picometro vale mille femtometri, e il fattore va contato una volta.'),
        ('ra*100/rn', 'Un picometro vale mille femtometri, e il fattore cento sottostima.'),
        ('ra*1000*rn', 'I raggi si dividono.'),
    ],
)

m(
    'pc02-particelle',
    'protoni, neutroni ed elettroni',
    [k('protoni, neutroni'), k('numero atomico e numero di massa')],
    'base',
    70,
    [v('Z', 3, 50), v('e', 0, 20)],
    ['abs(e)', 'abs(Z-e)', 'abs(Z-2*e)', 'abs(2*Z-e)'],
    '3*Z+e',
    'risposta-3*Z-e',
    'Un atomo neutro ha numero atomico \\({{Z}}\\) e numero di massa \\({{2*Z+e}}\\). Quante particelle contiene in tutto, fra protoni, neutroni ed elettroni?',
    'Ha \\({{Z}}\\) protoni, \\({{Z+e}}\\) neutroni e, essendo neutro, \\({{Z}}\\) elettroni: \\({{Z}}+{{Z+e}}+{{Z}}={{risposta}}\\) particelle.',
    format='\\({{valore}}\\)',
    distractors=[
        ('2*Z+e', 'Quelle sono le particelle del nucleo; mancano gli elettroni.'),
        ('Z+e', 'Quelli sono soltanto i neutroni.'),
        ('2*Z', 'Quelli sono protoni ed elettroni; mancano i neutroni.'),
        (
            '4*Z+2*e',
            'Il numero di massa conta già protoni e neutroni: sommargli due volte gli stessi raddoppia il conto.',
        ),
    ],
)

m(
    'pc02-neutroni',
    'numero di neutroni',
    [k('numero atomico e numero di massa')],
    'base',
    60,
    [v('Z', 6, 92), v('e', 0, 50)],
    ['abs(e)', 'abs(Z-e)', 'abs(e-Z)'],
    'Z+e',
    'risposta-Z-e',
    'Un nuclide ha numero atomico \\({{Z}}\\) e numero di massa \\({{2*Z+e}}\\). Quanti neutroni contiene?',
    'Il numero di massa conta protoni e neutroni insieme: \\({{2*Z+e}}-{{Z}}={{risposta}}\\) neutroni.',
    format='\\({{valore}}\\)',
    distractors=[
        ('2*Z+e', 'Quello è il numero di massa, che conta anche i protoni.'),
        ('Z', 'Quello è il numero dei protoni.'),
        ('3*Z+e', 'Il numero atomico va tolto dal numero di massa.'),
        ('e', 'Quella è la differenza fra neutroni e protoni.'),
    ],
)

m(
    'pc02-notazione',
    'notazione dei nuclidi',
    [k('notazione dei nuclidi')],
    'base',
    70,
    [v('Z', 3, 40), v('e', 1, 12)],
    ['abs(e)', 'abs(Z-e)', 'abs(2*Z+e-Z-e)'],
    '1',
    '0',
    'Un nuclide dell’elemento X ha \\({{Z}}\\) protoni e \\({{Z+e}}\\) neutroni. Come si scrive?',
    'In alto a sinistra va il numero di massa, \\({{Z}}+{{Z+e}}={{2*Z+e}}\\); in basso il numero atomico, \\({{Z}}\\).',
    choices=[
        ('\\({}^{{{2*Z+e}}}_{{{Z}}}\\mathrm{X}\\)', None),
        ('\\({}^{{{Z}}}_{{{2*Z+e}}}\\mathrm{X}\\)', 'I due numeri sono scambiati: il numero di massa va in alto.'),
        ('\\({}^{{{Z+e}}}_{{{Z}}}\\mathrm{X}\\)', 'In alto va il numero di massa, che conta anche i protoni.'),
        ('\\({}^{{{2*Z+e}}}_{{{Z+e}}}\\mathrm{X}\\)', 'In basso va il numero dei protoni.'),
        ('\\({}^{{{Z}}}_{{{Z+e}}}\\mathrm{X}\\)', 'In alto va il numero di massa e in basso il numero atomico.'),
    ],
)

m(
    'pc02-isotopi',
    'isotopi di un elemento',
    [k('isotopi'), k('numero atomico e numero di massa')],
    'media',
    80,
    [v('Z', 6, 80), v('e', 0, 30), v('d', 1, 6)],
    ['abs(Z-d)', 'abs(Z+e-d)', 'abs(Z+e+d-d)', 'abs(e+Z-2*d)', 'abs(Z+e+d-Z)', 'abs(2*d-Z-e-d)'],
    'd',
    'risposta-d',
    'Due isotopi dello stesso elemento, di numero atomico \\({{Z}}\\), hanno numero di massa \\({{2*Z+e}}\\) e \\({{2*Z+e+d}}\\). Quanti neutroni ha in più il più pesante?',
    'Gli isotopi hanno lo stesso numero di protoni, quindi la differenza di massa sta tutta nei neutroni: \\({{2*Z+e+d}}-{{2*Z+e}}={{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('Z+e+d', 'Quelli sono i neutroni del più pesante, mentre si chiede la differenza.'),
        ('Z+e', 'Quelli sono i neutroni del più leggero.'),
        ('Z', 'Quello è il numero dei protoni, uguale nei due isotopi.'),
        ('2*d', 'La differenza di massa va tutta ai neutroni, contata una volta.'),
    ],
)

m(
    'pc02-ioni',
    'ioni',
    [k('ioni'), k('protoni, neutroni')],
    'base',
    70,
    [v('Z', 8, 60), vs('s', [-3, -2, -1, 1, 2, 3]), v('e', 0, 20)],
    ['abs(s)', 'abs(e+Z-Z+s)', 'abs(Z+e-Z-s)', 'abs(e-2*s)', 'abs(e+s)', 'abs(e-s)', 'abs(Z+e-Z+2*s)'],
    'Z-s',
    'risposta-Z+s',
    'Uno ione ha numero atomico \\({{Z}}\\), numero di massa \\({{2*Z+e}}\\) e carica \\({{sign(s)}}\\). Quanti elettroni possiede?',
    'Un atomo neutro avrebbe \\({{Z}}\\) elettroni; la carica \\({{sign(s)}}\\) vuol dire elettroni persi se positiva e acquistati se negativa, quindi \\({{Z}}-({{s}})={{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('Z+s', 'Una carica positiva vuol dire elettroni in meno, una negativa elettroni in più.'),
        ('Z', 'Quello è il numero di protoni, uguale agli elettroni soltanto nell’atomo neutro.'),
        ('Z+e', 'Quelli sono i neutroni.'),
        ('Z-2*s', 'Ogni carica elementare corrisponde a un solo elettrone.'),
    ],
)

m(
    'pc02-uma',
    'unità di massa atomica',
    [k('unità di massa atomica')],
    'media',
    90,
    [
        vs('ma', [1, 4, 7, 9, 12, 14, 16, 19, 23, 24, 27, 28, 31, 32, 35, 39, 40, 48, 52, 55, 56, 59, 63, 64, 65]),
        vs('n', [2, 3, 4, 5, 10]),
    ],
    ['abs(ma-n)', 'abs(ma)'],
    '166*ma*n/100',
    'risposta-166*ma*n/100',
    'Un atomo ha massa \\({{ma}}\\ \\mathrm{u}\\), e un’unità di massa atomica vale \\(1{,}66\\cdot10^{-27}\\ \\mathrm{kg}\\). Quanto pesano \\({{n}}\\) atomi di quel tipo?',
    'Un atomo pesa \\({{ma}}\\cdot1{,}66={{166*ma/100}}\\) per \\(10^{-27}\\) chilogrammi; \\({{n}}\\) atomi pesano \\({{risposta}}\\cdot10^{-27}\\ \\mathrm{kg}\\).',
    format='\\({{valore}}\\cdot10^{-27}\\ \\mathrm{kg}\\)',
    distractors=[
        ('166*ma/100', 'Quella è la massa di un atomo solo.'),
        ('ma*n', 'Quella è la massa in unità di massa atomica, prima della conversione.'),
        ('166*(ma+n)/100', 'Il numero di atomi moltiplica la massa di ciascuno.'),
        ('166*ma*n/10', 'Il fattore di conversione vale 1,66 e va usato com’è.'),
    ],
)

m(
    'pc02-spettrometria',
    'spettrometria di massa',
    [k('spettrometria di massa')],
    'media',
    90,
    [
        vs(
            'ma',
            [
                12,
                16,
                18,
                28,
                30,
                32,
                36,
                40,
                44,
                46,
                48,
                56,
                58,
                60,
                64,
                72,
                78,
                80,
                84,
                90,
                96,
                100,
                120,
                128,
                132,
                144,
            ],
        ),
        vs('z', [1, 2, 3, 4]),
    ],
    ['max(0,1-abs(ma-z*round(ma/z)))', 'abs(z-1)', 'abs(ma/z-ma+z)', 'abs(ma/z-z)', 'abs(ma-z-ma*z)'],
    'ma/z',
    'risposta*z-ma',
    'Uno spettrometro di massa riceve uno ione di massa \\({{ma}}\\ \\mathrm{u}\\) che porta carica \\({{z}}+\\). A quale valore di massa su carica compare il suo picco?',
    'Lo spettrometro separa gli ioni secondo il rapporto massa su carica: \\({{ma}}/{{z}}={{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('ma', 'Quella è la massa dello ione; lo strumento la divide per la carica.'),
        ('ma*z', 'Massa e carica si dividono.'),
        ('ma-z', 'La carica divide la massa.'),
        ('ma/z+z', 'Il picco cade proprio al rapporto massa su carica.'),
    ],
)

m(
    'pc02-abbondanza',
    'abbondanza isotopica',
    [k('abbondanza isotopica'), k('isotopi')],
    'base',
    80,
    [
        vs('N', [200, 300, 400, 500, 600, 800, 1000, 1200, 1500, 2000]),
        vs('p', [5, 10, 15, 20, 25, 30, 35, 40, 45, 55, 60, 65, 70, 75, 80, 85, 90, 95]),
    ],
    ['abs(p-50)', 'abs(N*p/100-p)', 'abs(N*p/10-N)', 'abs(N*p/10-N*(100-p)/100)', 'abs(N/2-N*p/10)', 'abs(N/2-p)'],
    'N*p/100',
    'risposta-N*p/100',
    'Un elemento ha due isotopi, e il più pesante costituisce il \\({{p}}\\%\\) degli atomi. In un campione di \\({{N}}\\) atomi, quanti sono del più pesante?',
    'L’abbondanza dice la frazione di atomi: \\({{N}}\\cdot{{p}}/100={{risposta}}\\) atomi del più pesante, e gli altri \\({{N*(100-p)/100}}\\) del più leggero.',
    format='\\({{valore}}\\)',
    distractors=[
        ('N*(100-p)/100', 'Quelli sono gli atomi del più leggero.'),
        ('p', 'Quella è la percentuale; va applicata al numero di atomi.'),
        ('N/2', 'Gli isotopi si dividono il campione secondo l’abbondanza, raramente a metà.'),
        ('N*p/10', 'La percentuale si divide per cento.'),
    ],
)

m(
    'pc02-massa-media',
    'massa atomica media',
    [k('massa atomica media'), k('abbondanza isotopica')],
    'media',
    110,
    [
        vs('m1', [6, 10, 24, 35, 50, 63, 69, 79, 85, 107, 121, 151, 185, 191, 203]),
        vs('d', [1, 2]),
        vs('p', [10, 15, 20, 25, 30, 35, 40, 45, 55, 60, 65, 70, 75, 80, 85, 90]),
    ],
    ['abs(p-50)', 'abs(m1)', 'abs(d)'],
    '(m1*p+(m1+d)*(100-p))/100',
    'risposta*100-m1*p-(m1+d)*(100-p)',
    'Un elemento ha due isotopi: il \\({{p}}\\%\\) degli atomi ha massa \\({{m1}}\\ \\mathrm{u}\\) e il resto \\({{m1+d}}\\ \\mathrm{u}\\). Quanto vale la massa atomica media?',
    'La massa media pesa ciascun isotopo con la sua abbondanza: \\(({{m1}}\\cdot{{p}}+{{m1+d}}\\cdot{{100-p}})/100={{risposta}}\\ \\mathrm{u}\\), più vicina all’isotopo più abbondante.',
    format='\\({{valore}}\\ \\mathrm{u}\\)',
    distractors=[
        ('m1+d/2', 'La media semplice ignora le abbondanze.'),
        ('(m1*(100-p)+(m1+d)*p)/100', 'Le abbondanze sono scambiate fra i due isotopi.'),
        ('m1', 'Quella è la massa dell’isotopo leggero.'),
        ('m1+d', 'Quella è la massa dell’isotopo pesante.'),
    ],
)

m(
    'pc02-difetto',
    'difetto di massa ed energia di legame',
    [k('difetto di massa')],
    'alta',
    120,
    [
        vs('dm', [0.04, 0.08, 0.12, 0.16, 0.2, 0.24, 0.28, 0.32, 0.36, 0.4, 0.44, 0.48, 0.52, 0.56, 0.6]),
        vs('A', [12, 16, 20, 24, 28, 32, 40, 48, 56, 64]),
    ],
    ['abs(dm)', 'abs(A)'],
    'dm*931.5',
    'risposta-dm*931.5',
    'Il nucleo di un nuclide di numero di massa \\({{A}}\\) pesa \\({{dm}}\\ \\mathrm{u}\\) meno dei suoi nucleoni separati. Quanta energia di legame corrisponde a quel difetto, sapendo che \\(1\\ \\mathrm{u}\\) equivale a \\(931{,}5\\ \\mathrm{MeV}\\)?',
    'La massa mancante si è trasformata nell’energia che tiene uniti i nucleoni: \\({{dm}}\\cdot931{,}5={{risposta}}\\ \\mathrm{MeV}\\).',
    format='\\({{valore}}\\ \\mathrm{MeV}\\)',
    distractors=[
        ('dm*931.5*2', 'Il difetto va moltiplicato per il fattore una volta sola.'),
        ('dm*465.75', 'Il fattore vale 931,5 MeV per unità di massa, senza dimezzamenti.'),
        ('dm*1000', 'Quello è il difetto in millesimi di unità di massa atomica.'),
        ('931.5', 'Quello è il fattore di conversione, che va moltiplicato per il difetto.'),
    ],
)

m(
    'pc02-decadimento-z',
    'decadimenti alfa e beta',
    [k('radioattività')],
    'media',
    110,
    [v('Z', 82, 94), vs('A', [226, 228, 230, 232, 234, 235, 236, 238, 240]), v('a', 1, 8), v('b', 1, 6)],
    ['abs(a-b)', 'abs(2*a-2*b)', 'abs(Z-2*a+b-A+4*a)', 'abs(b)'],
    'Z-2*a+b',
    'risposta-Z+2*a-b',
    'Un nuclide di numero atomico \\({{Z}}\\) e numero di massa \\({{A}}\\) subisce \\({{a}}\\) decadimenti alfa e \\({{b}}\\) decadimenti beta meno. Quale numero atomico ha il nuclide finale?',
    'Ogni decadimento alfa toglie due protoni, ogni beta meno ne aggiunge uno trasformando un neutrone: \\({{Z}}-2\\cdot{{a}}+{{b}}={{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('Z-a+b', 'Una particella alfa porta via due protoni.'),
        ('Z-2*a-b', 'Il decadimento beta meno aumenta il numero atomico.'),
        ('Z-2*a', 'Anche i decadimenti beta cambiano il numero atomico.'),
        ('A-4*a', 'Quello è il numero di massa finale.'),
    ],
)

m(
    'pc02-decadimento-a',
    'decadimenti e numero di massa',
    [k('radioattività')],
    'media',
    100,
    [v('Z', 82, 94), vs('A', [226, 228, 230, 232, 234, 235, 236, 238, 240]), v('a', 1, 8), v('b', 1, 6)],
    ['abs(b)', 'abs(a-b)', 'abs(4*a-2*a-b)', 'abs(A-4*a-Z+2*a-b)'],
    'A-4*a',
    'risposta-A+4*a',
    'Un nuclide di numero di massa \\({{A}}\\) e numero atomico \\({{Z}}\\) emette \\({{a}}\\) particelle alfa e \\({{b}}\\) particelle beta meno. Quale numero di massa ha il nuclide finale?',
    'Ogni particella alfa porta via quattro nucleoni; il decadimento beta lascia il numero di massa com’è: \\({{A}}-4\\cdot{{a}}={{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('A-2*a', 'Una particella alfa porta via quattro nucleoni, due protoni e due neutroni.'),
        ('A-4*a-b', 'Il decadimento beta trasforma un neutrone in un protone senza cambiare il numero di massa.'),
        ('A-4*a+b', 'Il decadimento beta lascia il numero di massa com’è.'),
        ('Z-2*a+b', 'Quello è il numero atomico finale.'),
    ],
)

m(
    'pc02-dimezzamento',
    'tempo di dimezzamento',
    [k('tempo di dimezzamento')],
    'media',
    110,
    [v('kk', 1, 30), vs('n', [3, 4, 5]), vs('T', [5, 8, 12, 14, 20, 28, 30, 50, 100, 250])],
    ['max(0,1-abs(kk*pow(2,n)-n*round(kk*pow(2,n)/n)))', 'abs(kk)', 'abs(T-n)'],
    'kk',
    'risposta-kk',
    'Un campione di \\({{kk*pow(2,n)}}\\) milligrammi di un isotopo radioattivo ha tempo di dimezzamento di \\({{T}}\\) anni. Quanti milligrammi ne restano dopo \\({{n*T}}\\) anni?',
    'Sono passati \\({{n*T}}/{{T}}={{n}}\\) tempi di dimezzamento, e ognuno dimezza ciò che resta: \\({{kk*pow(2,n)}}/2^{{{n}}}={{risposta}}\\) milligrammi.',
    format='\\({{valore}}\\ \\mathrm{mg}\\)',
    distractors=[
        ('kk*pow(2,n-1)', 'Quella è la massa dopo un solo tempo di dimezzamento.'),
        ('kk*pow(2,n)/n', 'Ogni periodo dimezza ciò che resta: la massa si riduce di due alla n volte.'),
        ('kk*pow(2,n)-kk', 'Quella è la massa che è decaduta.'),
        ('kk*pow(2,n)', 'Quella è la massa iniziale.'),
    ],
)

m(
    'pc02-delta',
    'frazionamento isotopico',
    [k('frazionamento isotopico')],
    'alta',
    120,
    [
        vs('Rs', [2000, 4000, 5000, 8000, 10000, 12000]),
        vs('d', [-40, -36, -30, -28, -24, -20, -16, -12, -10, -8, -6, -4, 4, 6, 8, 10, 12, 16, 20, 24, 28, 30, 36, 40]),
    ],
    ['abs(d)', 'abs(Rs*d/1000-d)', 'abs(Rs*d/1000-10*d)', 'abs(Rs*d/1000+d)', 'abs(Rs*d/1000-1000*d)'],
    'd',
    'risposta-d',
    'Lo standard ha un rapporto isotopico di \\({{Rs}}\\) parti per milione, e un campione di \\({{Rs+Rs*d/1000}}\\). Quanto vale lo scostamento \\(\\delta\\) del campione, in per mille?',
    'Lo scostamento vale \\(\\delta=(R_c/R_s-1)\\cdot1000=({{Rs+Rs*d/1000}}/{{Rs}}-1)\\cdot1000={{risposta}}\\) per mille; il segno dice se il campione è più ricco o più povero dell’isotopo raro.',
    format='\\({{valore}}\\) per mille',
    distractors=[
        ('-d', 'Il segno dice se il campione è più ricco dello standard: positivo vuol dire più ricco.'),
        ('Rs*d/1000', 'Quella è la differenza in parti per milione, che va divisa per lo standard.'),
        ('10*d', 'Il rapporto meno uno si moltiplica per mille, una volta sola.'),
        ('1000*d', 'Il rapporto meno uno si moltiplica per mille, una volta sola.'),
    ],
)

m(
    'pc02-traccianti',
    'isotopi come traccianti',
    [k('traccianti')],
    'alta',
    120,
    [
        v('a', 2, 20),
        vs('s', [2, 5, 10]),
        vs('V', [200, 300, 400, 500, 600, 800, 1000, 1200, 1500, 2000, 2500, 3000, 4000, 5000]),
    ],
    ['abs(a-s)', 'abs(V/s-a*V/s)', 'abs(a*V-V*s)', 'abs(a*V/s-V*s)'],
    'V',
    'risposta-V',
    'In una vasca si versa un tracciante radioattivo di attività \\({{a*V/s}}\\) kilobecquerel. Dopo il mescolamento, un campione di \\({{s}}\\) litri misura \\({{a}}\\) kilobecquerel. Quanti litri contiene la vasca?',
    'Il tracciante si distribuisce in modo uniforme: ogni litro porta \\({{a}}/{{s}}\\) kilobecquerel, quindi il volume vale \\({{a*V/s}}\\cdot{{s}}/{{a}}={{risposta}}\\) litri.',
    format='\\({{valore}}\\ \\mathrm{L}\\)',
    distractors=[
        ('V/s', 'Il conto va riportato al volume del campione, che misura più di un litro.'),
        ('a*V/s', 'Quella è l’attività versata, in kilobecquerel.'),
        ('V*s', 'Il volume del campione divide il conto.'),
        ('a*V', 'L’attività del campione divide il conto.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('chemistry-02')
