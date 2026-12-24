# Banca di physics-32 «Cariche nei campi magnetici» (2.2.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, vs

C = carta('physics-32')
k = lambda *p: cerca(C, *p)

B = Banca('physics-32', 56, 'Fisica', 'base', 'Cariche nei campi magnetici · modelli parametrici')
m = B.modello

m(
    'pf32-lorentz',
    'forza di Lorentz',
    [k('forza di Lorentz')],
    'base',
    90,
    [
        vs('q', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]),
        vs('vel', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]),
        vs('campo', [2, 3, 4, 5, 6, 8, 10]),
    ],
    [
        'abs(q)',
        'abs(vel)',
        'abs(campo)',
        'abs(q*vel*campo-q*vel)',
        'abs(q*vel*campo-vel*campo)',
        'abs(campo-1)',
        'abs(vel-1)',
    ],
    'q*vel*campo',
    'risposta-q*vel*campo',
    'Una carica di \\({{q}}\\) unità attraversa perpendicolarmente un campo di \\({{campo}}\\) unità a \\({{vel}}\\) unità di velocità. Quanto vale la forza di Lorentz?',
    'La forza vale \\(qvB={{q}}\\cdot{{vel}}\\cdot{{campo}}={{risposta}}\\) nelle unità scelte, perpendicolare alla velocità e al campo.',
    format='\\({{valore}}\\)',
    distractors=[
        ('q*vel', 'Anche il campo magnetico entra nel conto.'),
        ('vel*campo', 'Anche la carica entra nel conto.'),
        ('q*campo', 'Anche la velocità entra nel conto.'),
        ('q*vel*campo*2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf32-selettore',
    'selettore di velocità',
    [k('selettore di velocità')],
    'media',
    120,
    [
        vs('campoe', [12, 18, 24, 30, 36, 48, 60, 72, 90, 120, 150, 180, 240]),
        vs('campob', [2, 3, 4, 5, 6, 8, 10, 12, 15]),
    ],
    [
        'abs(campoe)',
        'abs(campob)',
        'max(0,1-abs(campoe-round(campoe/campob)*campob))',
        'abs(campoe/campob-campoe)',
        'abs(campoe/campob-campob)',
        'abs(campoe/campob-campoe*campob)',
        'abs(campoe/campob-1)',
    ],
    'campoe/campob',
    'risposta*campob-campoe',
    'In un selettore di velocità il campo elettrico vale \\({{campoe}}\\) unità e quello magnetico \\({{campob}}\\). Quale velocità passa indisturbata?',
    'Le due forze si bilanciano quando \\(v=E/B={{campoe}}/{{campob}}={{risposta}}\\) nelle unità scelte, indipendentemente dalla carica.',
    format='\\({{valore}}\\)',
    distractors=[
        ('campoe*campob', 'I due campi si dividono.'),
        ('campoe', 'Quello è il campo elettrico.'),
        ('campob', 'Quello è il campo magnetico.'),
        ('campoe/campob*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf32-hall',
    'effetto Hall',
    [k('Hall')],
    'alta',
    130,
    [
        vs('corr', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]),
        vs('campo', [2, 3, 4, 5, 6, 8, 10, 12]),
        vs('spessore', [1, 2, 3, 4, 5, 6, 8, 10]),
    ],
    [
        'abs(corr)',
        'abs(campo)',
        'abs(spessore)',
        'max(0,1-abs(corr*campo-round(corr*campo/spessore)*spessore))',
        'abs(corr*campo/spessore-corr*campo)',
        'abs(corr*campo/spessore-corr/spessore)',
        'abs(corr*campo/spessore-campo)',
    ],
    'corr*campo/spessore',
    'risposta*spessore-corr*campo',
    'Una lamina spessa \\({{spessore}}\\) unità porta \\({{corr}}\\) unità di corrente dentro un campo di \\({{campo}}\\) unità. Quanto vale la tensione di Hall, nelle unità dove la densità dei portatori e la carica valgono uno?',
    'La tensione di Hall vale \\(IB/(n q t)={{corr}}\\cdot{{campo}}/{{spessore}}={{risposta}}\\) nelle unità scelte, e il suo segno rivela il segno dei portatori.',
    format='\\({{valore}}\\)',
    distractors=[
        ('corr*campo', 'Lo spessore della lamina sta al denominatore.'),
        ('corr/spessore', 'Anche il campo magnetico entra nel conto.'),
        ('campo', 'Quello è il campo magnetico.'),
        ('corr*campo*spessore', 'Lo spessore sta al denominatore.'),
    ],
)

m(
    'pf32-ciclotrone',
    'frequenza di ciclotrone',
    [k('ciclotrone')],
    'alta',
    130,
    [vs('qb', [12, 18, 24, 30, 36, 48, 60, 72, 90, 120, 180, 240]), vs('mas', [2, 3, 4, 5, 6, 8, 10, 12])],
    [
        'abs(qb)',
        'abs(mas)',
        'max(0,1-abs(qb-round(qb/mas)*mas))',
        'abs(qb/mas-qb)',
        'abs(qb/mas-mas)',
        'abs(qb/mas-qb*mas)',
        'abs(qb/mas-1)',
    ],
    'qb/mas',
    'risposta*mas-qb',
    'Il prodotto fra carica e campo vale \\({{qb}}\\) unità e la massa della particella \\({{mas}}\\). Quanto vale la pulsazione di ciclotrone?',
    'La pulsazione vale \\(\\omega=qB/m={{qb}}/{{mas}}={{risposta}}\\) nelle unità scelte, indipendente dalla velocità della particella.',
    format='\\({{valore}}\\)',
    distractors=[
        ('qb*mas', 'Il prodotto va diviso per la massa.'),
        ('qb', 'Quello è il prodotto fra carica e campo.'),
        ('mas', 'Quella è la massa della particella.'),
        ('qb/mas*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf32-larmor',
    'raggio di Larmor',
    [k('Larmor')],
    'alta',
    130,
    [vs('mv', [12, 18, 24, 30, 36, 48, 60, 72, 90, 120, 180, 240, 360]), vs('qb', [2, 3, 4, 5, 6, 8, 10, 12, 15])],
    [
        'abs(mv)',
        'abs(qb)',
        'max(0,1-abs(mv-round(mv/qb)*qb))',
        'abs(mv/qb-mv)',
        'abs(mv/qb-qb)',
        'abs(mv/qb-mv*qb)',
        'abs(mv/qb-1)',
    ],
    'mv/qb',
    'risposta*qb-mv',
    'Una particella ha quantità di moto \\({{mv}}\\) unità e il prodotto fra carica e campo vale \\({{qb}}\\). Quanto vale il raggio di Larmor?',
    'Il raggio vale \\(r=mv/(qB)={{mv}}/{{qb}}={{risposta}}\\) nelle unità scelte: un campo più intenso stringe la spirale.',
    format='\\({{valore}}\\)',
    distractors=[
        ('mv*qb', 'I due valori si dividono.'),
        ('mv', 'Quella è la quantità di moto.'),
        ('qb', 'Quello è il prodotto fra carica e campo.'),
        ('mv/qb*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf32-elicoidale',
    'moto elicoidale',
    [k('elicoidale')],
    'alta',
    130,
    [vs('vpar', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), vs('periodo', [2, 3, 4, 5, 6, 8, 10, 12])],
    [
        'abs(vpar)',
        'abs(periodo)',
        'abs(vpar-periodo)',
        'abs(vpar*periodo-vpar-periodo)',
        'abs(periodo-1)',
        'abs(vpar*periodo-2*vpar)',
    ],
    'vpar*periodo',
    'risposta-vpar*periodo',
    'Una particella percorre un’elica con velocità parallela al campo di \\({{vpar}}\\) unità e periodo di ciclotrone \\({{periodo}}\\). Quanto vale il passo dell’elica?',
    'Il passo vale la velocità parallela per il periodo: \\({{vpar}}\\cdot{{periodo}}={{risposta}}\\) nelle unità scelte, mentre la componente perpendicolare disegna la circonferenza.',
    format='\\({{valore}}\\)',
    distractors=[
        ('vpar+periodo', 'Velocità parallela e periodo si moltiplicano.'),
        ('vpar', 'Quella è la velocità parallela al campo.'),
        ('periodo', 'Quello è il periodo di ciclotrone.'),
        ('vpar*periodo/2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf32-rigidita',
    'rigidità magnetica',
    [k('rigidità magnetica')],
    'alta',
    130,
    [vs('campo', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), vs('rag', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30])],
    ['abs(campo)', 'abs(rag)', 'abs(campo-rag)', 'abs(campo*rag-campo-rag)', 'abs(rag-1)', 'abs(campo*rag-2*campo)'],
    'campo*rag',
    'risposta-campo*rag',
    'Un fascio percorre una curva di raggio \\({{rag}}\\) unità dentro un campo di \\({{campo}}\\) unità. Quanto vale la sua rigidità magnetica?',
    'La rigidità vale \\(B\\rho={{campo}}\\cdot{{rag}}={{risposta}}\\) nelle unità scelte, e misura quanta quantità di moto per unità di carica porta il fascio.',
    format='\\({{valore}}\\)',
    distractors=[
        ('campo+rag', 'Campo e raggio si moltiplicano.'),
        ('campo', 'Quello è il campo magnetico.'),
        ('rag', 'Quello è il raggio della curva.'),
        ('campo*rag/2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf32-spettrometro',
    'spettrometri di massa',
    [k('spettrometri di massa')],
    'alta',
    140,
    [
        vs('rag', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]),
        vs('qb', [2, 3, 4, 5, 6, 8, 10, 12]),
        vs('vel', [2, 3, 4, 5, 6, 8, 10, 12]),
    ],
    [
        'abs(rag)',
        'abs(qb)',
        'abs(vel)',
        'max(0,1-abs(rag*qb-round(rag*qb/vel)*vel))',
        'abs(rag*qb/vel-rag*qb)',
        'abs(rag*qb/vel-rag/vel)',
        'abs(rag*qb/vel-qb)',
    ],
    'rag*qb/vel',
    'risposta*vel-rag*qb',
    'In uno spettrometro uno ione descrive un raggio di \\({{rag}}\\) unità con il prodotto fra carica e campo pari a \\({{qb}}\\) e velocità \\({{vel}}\\). Quanto vale la sua massa?',
    'Dal raggio di Larmor segue \\(m=rqB/v={{rag}}\\cdot{{qb}}/{{vel}}={{risposta}}\\) nelle unità scelte: gli isotopi si separano per massa.',
    format='\\({{valore}}\\)',
    distractors=[
        ('rag*qb', 'La velocità sta al denominatore.'),
        ('rag/vel', 'Anche il prodotto fra carica e campo entra nel conto.'),
        ('qb', 'Quello è il prodotto fra carica e campo.'),
        ('rag*qb*vel', 'La velocità sta al denominatore.'),
    ],
)

m(
    'pf32-acceleratori',
    'acceleratori circolari',
    [k('acceleratori circolari'), k('rigidità magnetica')],
    'alta',
    140,
    [vs('rigidita', [12, 18, 24, 30, 36, 48, 60, 72, 90, 120, 180, 240, 360]), vs('campo', [2, 3, 4, 5, 6, 8, 10, 12])],
    [
        'abs(rigidita)',
        'abs(campo)',
        'max(0,1-abs(rigidita-round(rigidita/campo)*campo))',
        'abs(rigidita/campo-rigidita)',
        'abs(rigidita/campo-campo)',
        'abs(rigidita/campo-rigidita*campo)',
        'abs(rigidita/campo-1)',
    ],
    'rigidita/campo',
    'risposta*campo-rigidita',
    'Un acceleratore circolare tiene un fascio di rigidità \\({{rigidita}}\\) unità con magneti da \\({{campo}}\\) unità. Quanto vale il raggio dell’anello?',
    'Il raggio vale rigidità su campo: \\({{rigidita}}/{{campo}}={{risposta}}\\) nelle unità scelte, e magneti più forti permettono anelli più piccoli.',
    format='\\({{valore}}\\)',
    distractors=[
        ('rigidita*campo', 'Rigidità e campo si dividono.'),
        ('rigidita', 'Quella è la rigidità del fascio.'),
        ('campo', 'Quello è il campo dei magneti.'),
        ('rigidita/campo*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf32-magnetosfera',
    'vento stellare e magnetosfera',
    [k('magnetosfera')],
    'alta',
    140,
    [vs('press', [2, 4, 6, 8, 10, 12, 16, 20, 24, 30, 40, 50]), vs('fat', [2, 3, 4, 5, 6])],
    [
        'abs(press)',
        'abs(fat)',
        'abs(fat-1)',
        'max(0,1-abs(press*fat*fat-round(press*fat*fat/2)*2))',
        'abs(press*fat*fat-press*fat)',
        'abs(press*fat*fat-press)',
        'abs(press-1)',
    ],
    'press*fat*fat',
    'risposta-press*fat*fat',
    'Il vento stellare preme sulla magnetosfera con \\({{press}}\\) unità. Quanto preme se la sua velocità diventa \\({{fat}}\\) volte maggiore, a parità di densità?',
    'La pressione dinamica va con il quadrato della velocità: \\({{press}}\\cdot{{fat}}^2={{risposta}}\\) unità, e la magnetopausa si avvicina al pianeta.',
    format='\\({{valore}}\\)',
    distractors=[
        ('press*fat', 'La velocità entra al quadrato nella pressione dinamica.'),
        ('press', 'Una velocità diversa cambia la pressione.'),
        ('press*fat*fat*fat', 'L’esponente vale due.'),
        ('fat*fat', 'Anche la pressione iniziale entra nel conto.'),
    ],
)

m(
    'pf32-specchi-magnetici',
    'specchi magnetici e fasce di radiazione',
    [k('specchi magnetici')],
    'alta',
    140,
    [vs('bmin', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), vs('rapporto', [2, 3, 4, 5, 6, 8, 10])],
    [
        'abs(bmin)',
        'abs(rapporto)',
        'abs(rapporto-1)',
        'abs(bmin*rapporto-bmin)',
        'abs(bmin*rapporto-rapporto)',
        'abs(bmin-1)',
    ],
    'bmin*rapporto',
    'risposta-bmin*rapporto',
    'Una bottiglia magnetica ha campo minimo \\({{bmin}}\\) unità al centro e rapporto di specchio \\({{rapporto}}\\). Quanto vale il campo ai tappi?',
    'Il rapporto di specchio moltiplica il campo minimo: \\({{bmin}}\\cdot{{rapporto}}={{risposta}}\\) unità, e le particelle con piccolo angolo di lancio sfuggono dal cono di perdita.',
    format='\\({{valore}}\\)',
    distractors=[
        ('bmin', 'Quello è il campo al centro della bottiglia.'),
        ('rapporto', 'Quello è il rapporto di specchio, un numero puro.'),
        ('bmin+rapporto', 'Il rapporto moltiplica il campo minimo.'),
        ('bmin*rapporto*2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf32-aurore',
    'aurore e raggi cosmici',
    [k('aurore')],
    'alta',
    140,
    [
        vs('energia', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]),
        vs('flusso', [100, 200, 250, 400, 500, 1000, 2000, 2500, 5000]),
    ],
    [
        'abs(energia)',
        'abs(flusso)',
        'abs(energia-flusso)',
        'abs(energia*flusso-energia-flusso)',
        'abs(energia-1)',
        'abs(energia*flusso-2*flusso)',
    ],
    'energia*flusso',
    'risposta-energia*flusso',
    'Sulle regioni aurorali arrivano \\({{flusso}}\\) particelle per unità di tempo e area, ciascuna con \\({{energia}}\\) unità di energia. Quanta energia depositano, nelle stesse unità?',
    'L’energia depositata vale flusso per energia: \\({{flusso}}\\cdot{{energia}}={{risposta}}\\) nelle unità scelte, e la magnetosfera guida le particelle verso i poli.',
    format='\\({{valore}}\\)',
    distractors=[
        ('energia+flusso', 'Flusso ed energia si moltiplicano.'),
        ('energia', 'Quella è l’energia di una particella.'),
        ('flusso', 'Quello è il flusso di particelle.'),
        ('energia*flusso/2', 'Il prodotto vale senza fattori.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('physics-32')
