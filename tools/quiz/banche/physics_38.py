# Banca di physics-38 «Nuclei e radioattività» (2.2.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, vs

C = carta('physics-38')
k = lambda *p: cerca(C, *p)

B = Banca('physics-38', 62, 'Fisica', 'base', 'Nuclei e radioattività · modelli parametrici')
m = B.modello

m(
    'pf38-rutherford',
    'scoperta del nucleo e diffusione di Rutherford',
    [k('Rutherford')],
    'media',
    120,
    [
        vs(
            'particelle',
            [
                1000,
                2000,
                2500,
                4000,
                5000,
                8000,
                10000,
                16000,
                20000,
                25000,
                40000,
                50000,
                80000,
                100000,
                200000,
                250000,
                400000,
                500000,
                1000000,
            ],
        ),
        vs('rap', [1000, 2000, 2500, 4000, 5000, 8000, 10000, 20000, 25000, 50000]),
    ],
    [
        'abs(particelle)',
        'abs(rap)',
        'max(0,1-abs(particelle-round(particelle/rap)*rap))',
        'abs(particelle/rap-particelle)',
        'abs(particelle/rap-rap)',
        'abs(particelle/rap-particelle*rap)',
    ],
    'particelle/rap',
    'risposta*rap-particelle',
    'Su una lamina arrivano \\({{particelle}}\\) particelle alfa e una su \\({{rap}}\\) torna indietro. Quante tornano indietro?',
    'Le particelle respinte sono \\({{particelle}}/{{rap}}={{risposta}}\\): poche, ma abbastanza da rivelare un nucleo piccolo e massiccio.',
    format='\\({{valore}}\\) particelle',
    distractors=[
        ('particelle*rap', 'Il numero totale va diviso per il rapporto.'),
        ('particelle', 'Quello è il numero delle particelle incidenti.'),
        ('rap', 'Quello è il rapporto fra incidenti e respinte.'),
        ('particelle/rap*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf38-raggio-nucleo',
    'raggio e densità dei nuclei',
    [k('raggio e densità')],
    'alta',
    130,
    [
        vs('r0', [10, 12, 14, 15, 16, 18, 20, 24, 25, 30, 32, 35, 36, 40, 45, 48, 50, 60, 70, 72, 80, 90, 100, 120]),
        vs('a', [8, 27, 64, 125, 216, 343, 512, 729, 1000]),
    ],
    [
        'abs(r0)',
        'abs(a)',
        'max(0,1-abs(a-round(pow(a,1/3))*round(pow(a,1/3))*round(pow(a,1/3))))',
        'max(0,1-abs(r0*round(pow(a,1/3))-round(r0*round(pow(a,1/3))/10)*10))',
        'abs(r0*round(pow(a,1/3))/10-r0)',
        'abs(r0*round(pow(a,1/3))/10-a)',
    ],
    'r0*round(pow(a,1/3))/10',
    'risposta*10-r0*round(pow(a,1/3))',
    'Il raggio di un nucleo vale la costante \\({{r0/10|1}}\\) femtometri per la radice cubica del numero di massa. Quanto misura il raggio di un nucleo con \\({{a}}\\) nucleoni?',
    'La radice cubica di \\({{a}}\\) vale \\({{round(pow(a,1/3))}}\\), quindi il raggio vale \\({{r0/10|1}}\\cdot{{round(pow(a,1/3))}}={{risposta}}\\) femtometri: la densità nucleare resta quasi la stessa per tutti i nuclei.',
    format='\\({{valore}}\\ \\mathrm{fm}\\)',
    distractors=[
        ('r0*a/10', 'Nel raggio entra la radice cubica del numero di massa.'),
        ('r0/10', 'Quella è la costante, in femtometri.'),
        ('a', 'Quello è il numero di massa.'),
        ('r0*round(pow(a,1/3))/5', 'La costante si legge in decimi di femtometro.'),
    ],
)

m(
    'pf38-isotopi',
    'isotopi e valle di stabilità',
    [k('valle di stabilità')],
    'base',
    110,
    [
        vs('a', [12, 14, 16, 23, 27, 32, 40, 56, 63, 108, 127, 197, 207, 238]),
        vs('z', [6, 7, 8, 11, 13, 16, 20, 26, 29, 47, 53, 79, 82, 92]),
    ],
    ['abs(a)', 'abs(z)', 'max(0,a-z)', 'abs(a-2*z)', 'abs(a-z-z)'],
    'a-z',
    'risposta-a+z',
    'Un nucleo ha numero di massa \\({{a}}\\) e numero atomico \\({{z}}\\). Quanti neutroni contiene?',
    'I neutroni sono \\(A-Z={{a}}-{{z}}={{risposta}}\\), e il loro rapporto con i protoni cresce lungo la valle di stabilità.',
    format='\\({{valore}}\\) neutroni',
    distractors=[
        ('a+z', 'I neutroni si ottengono sottraendo i protoni al numero di massa.'),
        ('a', 'Quello è il numero di massa, che conta anche i protoni.'),
        ('z', 'Quello è il numero dei protoni.'),
        ('z-a', 'Il numero di massa supera il numero atomico.'),
    ],
)

m(
    'pf38-energia-legame',
    'energia di legame e curva per nucleone',
    [k('energia di legame')],
    'media',
    120,
    [vs('per', [2, 3, 4, 5, 6, 7, 8, 9]), vs('a', [4, 12, 16, 20, 24, 27, 32, 40, 56, 63, 108, 127, 197, 207, 238])],
    ['abs(per)', 'abs(a)', 'abs(per-a)', 'abs(per*a-per)', 'abs(per*a-a)', 'abs(per-1)'],
    'per*a',
    'risposta-per*a',
    'Un nucleo con \\({{a}}\\) nucleoni ha energia di legame di \\({{per}}\\) megaelettronvolt per nucleone. Quanta energia di legame ha in tutto?',
    'L’energia totale vale \\({{per}}\\cdot{{a}}={{risposta}}\\) megaelettronvolt, e la curva per nucleone ha il massimo attorno al ferro.',
    format='\\({{valore}}\\ \\mathrm{MeV}\\)',
    distractors=[
        ('per', 'Quella è l’energia per un solo nucleone.'),
        ('a', 'Quello è il numero dei nucleoni.'),
        ('per+a', 'Energia per nucleone e numero di nucleoni si moltiplicano.'),
        ('per*a/2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf38-decadimento',
    'legge del decadimento e tempo di dimezzamento',
    [k('tempo di dimezzamento')],
    'media',
    120,
    [
        vs('n0', [1024, 2048, 4096, 8192, 16384, 32768, 960, 1920, 3840, 7680, 15360, 2400, 4800, 9600, 19200]),
        vs('dim', [1, 2, 3, 4, 5, 6]),
    ],
    [
        'abs(n0)',
        'abs(dim)',
        'max(0,1-abs(n0-round(n0/pow(2,dim))*pow(2,dim)))',
        'abs(n0/pow(2,dim)-n0)',
        'abs(n0/pow(2,dim)-n0/dim)',
        'abs(n0/pow(2,dim)-dim)',
    ],
    'n0/pow(2,dim)',
    'risposta*pow(2,dim)-n0',
    'Un campione parte con \\({{n0}}\\) nuclei. Quanti ne restano dopo \\({{dim}}\\) tempi di dimezzamento?',
    'Ogni tempo di dimezzamento dimezza i nuclei: \\({{n0}}/2^{{dim}}={{risposta}}\\) nuclei.',
    format='\\({{valore}}\\) nuclei',
    distractors=[
        ('n0/dim', 'Il decadimento è esponenziale, quindi ogni tempo dimezza il numero.'),
        ('n0', 'Il campione decade con il tempo.'),
        ('n0*pow(2,dim)', 'Il numero dei nuclei cala.'),
        ('dim', 'Quello è il numero dei tempi di dimezzamento.'),
    ],
)

m(
    'pf38-attivita',
    'attività e catene di decadimento',
    [k('attività')],
    'media',
    120,
    [
        vs('a0', [1024, 2048, 4096, 8192, 16384, 960, 1920, 3840, 7680, 2400, 4800, 9600, 19200, 38400]),
        vs('dim', [1, 2, 3, 4, 5, 6]),
    ],
    [
        'abs(a0)',
        'abs(dim)',
        'max(0,1-abs(a0-round(a0/pow(2,dim))*pow(2,dim)))',
        'abs(a0/pow(2,dim)-a0)',
        'abs(a0/pow(2,dim)-a0/dim)',
        'abs(a0/pow(2,dim)-dim)',
    ],
    'a0/pow(2,dim)',
    'risposta*pow(2,dim)-a0',
    'Una sorgente ha attività \\({{a0}}\\) becquerel. Quanto vale dopo \\({{dim}}\\) tempi di dimezzamento?',
    'L’attività segue gli stessi dimezzamenti del numero dei nuclei: \\({{a0}}/2^{{dim}}={{risposta}}\\) becquerel.',
    format='\\({{valore}}\\ \\mathrm{Bq}\\)',
    distractors=[
        ('a0/dim', 'Il calo è esponenziale, quindi ogni tempo dimezza l’attività.'),
        ('a0', 'L’attività cala con il tempo.'),
        ('a0*pow(2,dim)', 'L’attività cala con il tempo.'),
        ('dim', 'Quello è il numero dei tempi di dimezzamento.'),
    ],
)

m(
    'pf38-alfa',
    'decadimento alfa ed effetto tunnel',
    [k('decadimento alfa')],
    'media',
    120,
    [vs('a', [210, 212, 214, 218, 222, 226, 230, 234, 238]), vs('z', [82, 83, 84, 86, 88, 90, 92])],
    ['abs(a)', 'abs(z)', 'max(0,a-z)', 'abs(a-4-z+2)', 'abs(a-2*z)'],
    'a-4',
    'risposta-a+4',
    'Un nucleo con numero di massa \\({{a}}\\) e numero atomico \\({{z}}\\) emette una particella alfa. Quanto vale il numero di massa del nucleo figlio?',
    'La particella alfa porta via due protoni e due neutroni: \\({{a}}-4={{risposta}}\\), e il tunnel quantistico spiega come riesca a uscire dalla barriera.',
    format='\\({{valore}}\\)',
    distractors=[
        ('a-2', 'La particella alfa porta via quattro nucleoni in tutto.'),
        ('a', 'Il numero di massa cala di quattro.'),
        ('z-2', 'Quello è il numero atomico del figlio.'),
        ('a+4', 'Il numero di massa cala.'),
    ],
)

m(
    'pf38-beta',
    'decadimento beta e neutrini',
    [k('decadimento beta')],
    'media',
    120,
    [vs('a', [3, 14, 32, 40, 60, 90, 131, 137, 210, 234]), vs('z', [1, 6, 15, 19, 27, 38, 53, 55, 82, 90])],
    ['abs(a)', 'abs(z)', 'max(0,a-z)', 'abs(z+1-z)', 'abs(a-z-1)'],
    'z+1',
    'risposta-z-1',
    'Un nucleo con numero di massa \\({{a}}\\) e numero atomico \\({{z}}\\) subisce un decadimento beta meno. Quanto vale il numero atomico del figlio?',
    'Un neutrone diventa protone, quindi \\(Z\\) sale di uno: \\({{z}}+1={{risposta}}\\), mentre il numero di massa resta \\({{a}}\\) e un antineutrino porta via parte dell’energia.',
    format='\\({{valore}}\\)',
    distractors=[
        ('z-1', 'Nel beta meno il numero atomico sale.'),
        ('z', 'Il decadimento beta cambia il numero atomico.'),
        ('a', 'Quello è il numero di massa, che resta uguale.'),
        ('a-z', 'Quello è il numero dei neutroni prima del decadimento.'),
    ],
)

m(
    'pf38-datazione',
    'datazione radiometrica',
    [k('datazione radiometrica')],
    'alta',
    130,
    [
        vs(
            'tempo',
            [
                2,
                3,
                4,
                5,
                6,
                8,
                10,
                12,
                15,
                20,
                25,
                30,
                40,
                50,
                60,
                75,
                100,
                125,
                150,
                200,
                250,
                300,
                500,
                700,
                1000,
                1250,
                1300,
                4500,
            ],
        ),
        vs('dim', [1, 2, 3, 4, 5, 6, 7, 8]),
    ],
    ['abs(tempo)', 'abs(dim)', 'abs(tempo-dim)', 'abs(tempo*dim-tempo)', 'abs(tempo*dim-dim)', 'abs(dim-1)'],
    'tempo*dim',
    'risposta-tempo*dim',
    'Un isotopo ha tempo di dimezzamento di \\({{tempo}}\\) milioni di anni e una roccia mostra \\({{dim}}\\) dimezzamenti già avvenuti. Quanti anni ha la roccia, in milioni?',
    'L’età vale il tempo di dimezzamento per il numero dei dimezzamenti: \\({{tempo}}\\cdot{{dim}}={{risposta}}\\) milioni di anni.',
    format='\\({{valore}}\\) milioni di anni',
    distractors=[
        ('tempo', 'Quello è un solo tempo di dimezzamento.'),
        ('dim', 'Quello è il numero dei dimezzamenti.'),
        ('tempo+dim', 'Il tempo di dimezzamento va moltiplicato per il numero dei dimezzamenti.'),
        ('tempo*dim/2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf38-carbonio',
    'carbonio-14 e isotopi cosmogenici',
    [k('carbonio')],
    'alta',
    130,
    [vs('tempo', [5730]), vs('dim', [3, 4, 5, 6, 7]), vs('massa', [2, 3, 4, 5, 8, 12, 15, 20])],
    ['abs(tempo)', 'abs(dim)', 'abs(massa)'],
    'tempo*dim',
    'risposta-tempo*dim',
    'Un reperto di \\({{massa}}\\) grammi conserva \\(1/{{pow(2,dim)}}\\) del carbonio-14 iniziale. Il tempo di dimezzamento vale \\({{tempo}}\\) anni. Quanti anni ha il reperto?',
    'La frazione \\(1/{{pow(2,dim)}}=1/2^{{{dim}}}\\) corrisponde a \\({{dim}}\\) dimezzamenti, quindi l’età vale \\({{tempo}}\\cdot{{dim}}={{risposta}}\\) anni. Oltre una cinquantina di migliaia di anni il carbonio-14 diventa troppo scarso da misurare.',
    format='\\({{valore}}\\) anni',
    distractors=[
        ('tempo', 'Quello è un solo tempo di dimezzamento.'),
        ('tempo*pow(2,dim)', 'L’età dipende dal numero dei dimezzamenti, cioè dall’esponente del due.'),
        ('tempo*(dim+1)', 'Il numero dei dimezzamenti è l’esponente del due che dà la frazione rimasta.'),
        ('tempo*dim/2', 'Ogni dimezzamento dura un intero tempo di dimezzamento.'),
    ],
)

m(
    'pf38-dose',
    'dose di radiazione e protezione',
    [k('dose di radiazione')],
    'media',
    130,
    [
        vs('dose', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 25, 30, 40, 50, 60, 75, 100, 120, 150, 200]),
        vs('spessori', [1, 2, 3, 4, 5, 6, 7, 8]),
    ],
    [
        'abs(dose)',
        'abs(spessori)',
        'max(0,1-abs(dose*pow(2,spessori)-round(dose*pow(2,spessori)/pow(2,spessori))*pow(2,spessori)))',
        'abs(dose*pow(2,spessori)-dose)',
        'abs(dose*pow(2,spessori)-spessori)',
    ],
    'dose*pow(2,spessori)',
    'risposta-dose*pow(2,spessori)',
    'Dietro \\({{spessori}}\\) spessori dimezzanti la dose misurata vale \\({{dose}}\\) microsievert all’ora. Quanto varrebbe senza schermatura?',
    'Ogni spessore dimezzante riduce la dose a metà, quindi senza schermo si avrebbe \\({{dose}}\\cdot2^{{spessori}}={{risposta}}\\) microsievert all’ora.',
    format='\\({{valore}}\\ \\mathrm{\\mu Sv/h}\\)',
    distractors=[
        ('dose', 'Quella è la dose già schermata.'),
        ('dose*spessori', 'Ogni spessore dimezza, quindi la crescita è esponenziale.'),
        ('spessori', 'Quello è il numero degli spessori.'),
        ('dose*pow(2,spessori)*2', 'Gli spessori sono già contati tutti.'),
    ],
)

m(
    'pf38-goccia',
    'modello a goccia e numeri magici',
    [k('goccia')],
    'alta',
    140,
    [vs('a', [4, 16, 40, 48, 56, 90, 118, 120, 126, 208]), vs('magici', [2, 8, 20, 28, 50, 82, 126])],
    ['abs(a)', 'abs(magici)', 'max(0,a-magici)', 'abs(a-2*magici)', 'abs(a-magici-magici)'],
    'a-magici',
    'risposta-a+magici',
    'Un nucleo ha \\({{a}}\\) nucleoni e ne contiene \\({{magici}}\\) di un tipo, in numero magico. Quanti nucleoni restano dell’altro tipo?',
    'I restanti sono \\({{a}}-{{magici}}={{risposta}}\\): il modello a goccia spiega l’andamento generale dell’energia di legame, mentre i numeri magici chiedono il modello a strati.',
    format='\\({{valore}}\\) nucleoni',
    distractors=[
        ('a+magici', 'I nucleoni del secondo tipo si ottengono per differenza.'),
        ('a', 'Quello è il numero totale dei nucleoni.'),
        ('magici', 'Quello è il numero magico dato.'),
        ('magici-a', 'Il numero totale supera quello dei soli nucleoni magici.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('physics-38')
