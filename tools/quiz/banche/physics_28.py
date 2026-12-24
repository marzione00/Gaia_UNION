# Banca di physics-28 «Interferenza e interferometri» (2.2.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, vs

C = carta('physics-28')
k = lambda *p: cerca(C, *p)

B = Banca('physics-28', 52, 'Fisica', 'base', 'Interferenza e interferometri · modelli parametrici')
m = B.modello

m(
    'pf28-sovrapposizione',
    'sovrapposizione e fase',
    [k('sovrapposizione e fase')],
    'base',
    90,
    [vs('a1', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30]), vs('a2', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30])],
    ['abs(a1)', 'abs(a2)', 'abs(a1-a2)', 'abs(a1+a2-a1)', 'abs(a1+a2-a2)', 'abs(a1+a2-2*a1)'],
    'a1+a2',
    'risposta-a1-a2',
    'Due onde in fase, di ampiezza \\({{a1}}\\) e \\({{a2}}\\) unità, si sovrappongono. Quanto vale l’ampiezza risultante?',
    'In fase le ampiezze si sommano: \\({{a1}}+{{a2}}={{risposta}}\\) unità.',
    format='\\({{valore}}\\) unità',
    distractors=[
        ('abs(a1-a2)', 'La differenza vale per onde in opposizione di fase.'),
        ('a1', 'Anche la seconda onda contribuisce.'),
        ('a2', 'Anche la prima onda contribuisce.'),
        ('a1*a2', 'Le ampiezze si sommano, perché la sovrapposizione è lineare.'),
    ],
)

m(
    'pf28-opposizione',
    'sovrapposizione in opposizione di fase',
    [k('sovrapposizione e fase'), k('differenza di cammino')],
    'media',
    100,
    [vs('a1', [4, 6, 8, 10, 12, 15, 16, 20, 24, 30, 36, 40]), vs('a2', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20])],
    ['abs(a1)', 'abs(a2)', 'max(0,a1-a2)', 'abs(a1-2*a2)', 'abs(a1-a2-a2)'],
    'a1-a2',
    'risposta-a1+a2',
    'Due onde in opposizione di fase, di ampiezza \\({{a1}}\\) e \\({{a2}}\\) unità, si sovrappongono. Quanto vale l’ampiezza risultante?',
    'In opposizione di fase le ampiezze si sottraggono: \\({{a1}}-{{a2}}={{risposta}}\\) unità, e sono uguali quando l’annullamento è completo.',
    format='\\({{valore}}\\) unità',
    distractors=[
        ('a1+a2', 'La somma vale per onde in fase.'),
        ('a1', 'Anche la seconda onda contribuisce.'),
        ('a2', 'Anche la prima onda contribuisce.'),
        ('a1*a2', 'Le ampiezze si sottraggono in opposizione di fase.'),
    ],
)

m(
    'pf28-differenza-cammino',
    'differenza di cammino',
    [k('differenza di cammino')],
    'media',
    110,
    [
        vs('lam', [400, 420, 440, 450, 460, 480, 500, 520, 540, 550, 560, 580, 600, 620, 640, 650, 660, 680, 700]),
        vs('ordine', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15]),
    ],
    ['abs(lam)', 'abs(ordine)', 'abs(lam-ordine)', 'abs(lam*ordine-lam)', 'abs(lam*ordine-ordine)', 'abs(ordine-1)'],
    'lam*ordine',
    'risposta-lam*ordine',
    'Due cammini differiscono di un numero intero di lunghezze d’onda, con \\({{lam}}\\) nanometri di lunghezza d’onda e ordine \\({{ordine}}\\). Quanto vale la differenza di cammino?',
    'L’interferenza costruttiva chiede differenze multiple della lunghezza d’onda: \\({{ordine}}\\cdot{{lam}}={{risposta}}\\) nanometri.',
    format='\\({{valore}}\\ \\mathrm{nm}\\)',
    distractors=[
        ('lam', 'Quella è la differenza del primo ordine.'),
        ('ordine', 'Quello è l’ordine, un numero puro.'),
        ('lam+ordine', 'L’ordine moltiplica la lunghezza d’onda.'),
        ('lam*ordine*2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf28-coerenza',
    'coerenza',
    [k('coerenza')],
    'media',
    110,
    [
        vs('lam', [400, 450, 500, 550, 600, 650, 700]),
        vs('righe', [2, 4, 5, 8, 10, 20, 25, 50, 100]),
        vs('scala', [1000]),
    ],
    [
        'abs(lam)',
        'abs(righe)',
        'abs(scala)',
        'max(0,1-abs(lam*scala-round(lam*scala/righe)*righe))',
        'abs(lam*scala/righe-lam)',
        'abs(lam*scala/righe-righe)',
        'abs(lam*scala/righe-lam*righe)',
    ],
    'lam*scala/righe',
    'risposta*righe-lam*scala',
    'Una sorgente emette a \\({{lam}}\\) nanometri con larghezza di riga pari a \\({{righe}}\\) millesimi della lunghezza d’onda. Quanto vale la lunghezza di coerenza, in nanometri?',
    'La lunghezza di coerenza vale \\(\\lambda^2/\\Delta\\lambda\\), cioè la lunghezza d’onda divisa per la larghezza relativa: \\({{risposta}}\\) nanometri.',
    format='\\({{valore}}\\ \\mathrm{nm}\\)',
    distractors=[
        ('lam', 'Quella è la lunghezza d’onda, in nanometri.'),
        ('righe', 'Quella è la larghezza relativa, in millesimi.'),
        ('lam*righe', 'La larghezza relativa sta al denominatore.'),
        ('lam*scala/righe*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf28-young',
    'esperimento di Young',
    [k('Young')],
    'alta',
    130,
    [vs('lam', [400, 450, 500, 600, 750]), vs('dist', [1, 2, 3, 4, 5, 6, 8, 10]), vs('passo', [1, 2, 3, 4, 5, 6])],
    [
        'abs(lam)',
        'abs(dist)',
        'abs(passo)',
        'max(0,1-abs(lam*dist-round(lam*dist/passo)*passo))',
        'abs(lam*dist/passo-lam*dist)',
        'abs(lam*dist/passo-lam/passo)',
        'abs(lam*dist/passo-dist*passo)',
    ],
    'lam*dist/passo',
    'risposta*passo-lam*dist',
    'In un esperimento di Young la luce vale \\({{lam}}\\) nanometri, lo schermo sta a \\({{dist}}\\) metri e le fenditure distano \\({{passo}}\\) millimetri. Quanto vale la distanza fra due frange, in micrometri?',
    'La distanza fra le frange vale \\(\\lambda L/d={{lam}}\\cdot{{dist}}/{{passo}}={{risposta}}\\) micrometri nelle unità scelte.',
    format='\\({{valore}}\\ \\mathrm{\\mu m}\\)',
    distractors=[
        ('lam*dist', 'La distanza fra le fenditure sta al denominatore.'),
        ('lam/passo', 'Anche la distanza dello schermo entra nel conto.'),
        ('dist*passo', 'Anche la lunghezza d’onda entra nel conto.'),
        ('lam*dist/passo*2', 'La formula si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf28-intensita-frange',
    'intensità delle frange',
    [k('intensità delle frange')],
    'media',
    120,
    [vs('i0', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30, 40, 50]), vs('lam', [400, 450, 500, 550, 600, 650])],
    ['abs(i0)', 'abs(lam)', 'abs(i0*4-i0*2)', 'abs(i0*4-i0)', 'abs(i0-1)', 'abs(i0*4-lam)'],
    'i0*4',
    'risposta-i0*4',
    'Due fasci coerenti di uguale intensità \\({{i0}}\\) unità, a \\({{lam}}\\) nanometri, interferiscono. Quanta intensità si misura nel massimo?',
    'Nel massimo le ampiezze si sommano e l’intensità va con il loro quadrato: \\(4I_0=4\\cdot{{i0}}={{risposta}}\\) unità, mentre nei minimi resta zero.',
    format='\\({{valore}}\\) unità',
    distractors=[
        ('i0*2', 'Le ampiezze si sommano prima di passare al quadrato.'),
        ('i0', 'Quella è l’intensità di un solo fascio.'),
        ('i0*8', 'Il fattore vale quattro, dal quadrato della somma delle ampiezze.'),
        ('lam', 'Quella è la lunghezza d’onda, in nanometri.'),
    ],
)

m(
    'pf28-film-sottili',
    'interferenza nei film sottili',
    [k('film sottili')],
    'alta',
    130,
    [
        vs('lam', [400, 440, 480, 500, 520, 560, 600, 640, 680, 720]),
        vs('n10', [12, 13, 15, 16, 20, 24, 25]),
        vs('ordine', [1, 2, 3, 4]),
    ],
    ['abs(lam)', 'abs(n10)', 'abs(ordine)', 'abs(ordine*10-2*n10)', 'abs((2*ordine-1)*n10-20*ordine)'],
    'lam*(2*ordine-1)*10/(4*n10)',
    'risposta*4*n10-lam*(2*ordine-1)*10',
    'Un film di indice \\({{n10/10|1}}\\), circondato dall’aria, dà interferenza costruttiva in riflessione a \\({{lam}}\\) nanometri, con ordine \\({{ordine}}\\). Quanto vale lo spessore corrispondente, in nanometri?',
    'Una sola delle due riflessioni aggiunge mezza lunghezza d’onda, quindi la condizione è \\(2nt=(m-1/2)\\lambda\\) e lo spessore vale \\({{risposta|1}}\\) nanometri.',
    format='\\({{valore|1}}\\ \\mathrm{nm}\\)',
    distractors=[
        (
            'lam*ordine*10/(2*n10)',
            'Quella condizione trascura la mezza lunghezza d’onda aggiunta da una delle riflessioni.',
        ),
        ('lam', 'Quella è la lunghezza d’onda, in nanometri.'),
        ('n10', 'Quello è l’indice del film, in decimi.'),
        ('lam*(2*ordine-1)/4', 'Anche l’indice del film entra nel conto.'),
    ],
)

m(
    'pf28-antiriflesso',
    'strati antiriflesso',
    [k('antiriflesso')],
    'alta',
    130,
    [vs('lam', [400, 440, 480, 520, 560, 600, 640, 680, 720]), vs('n10', [10, 12, 13, 15, 16, 20, 24, 25, 30, 40])],
    [
        'abs(lam)',
        'abs(n10)',
        'max(0,1-abs(lam*10-round(lam*10/(4*n10))*4*n10))',
        'abs(lam*10/(4*n10)-lam*10/(2*n10))',
        'abs(lam*10/(4*n10)-lam)',
        'abs(lam*10/(4*n10)-n10)',
        'max(0,1-abs(lam-round(lam/4)*4))',
        'abs(lam*10/(4*n10)-lam/4)',
        'abs(lam/4-lam*10/(2*n10))',
    ],
    'lam*10/(4*n10)',
    'risposta*4*n10-lam*10',
    'Uno strato antiriflesso di indice \\({{n10/10|1}}\\) va calcolato per \\({{lam}}\\) nanometri. Quanto deve essere spesso, in nanometri?',
    'Lo strato vale un quarto della lunghezza d’onda nel materiale: \\(\\lambda/(4n)={{lam}}/(4\\cdot{{n10/10|1}})={{risposta}}\\) nanometri.',
    format='\\({{valore}}\\ \\mathrm{nm}\\)',
    distractors=[
        ('lam*10/(2*n10)', 'Lo strato antiriflesso misura un quarto d’onda nel materiale.'),
        ('lam', 'Quella è la lunghezza d’onda nel vuoto.'),
        ('n10', 'Quello è l’indice dello strato, in decimi.'),
        ('lam/4', 'Lo spessore va misurato dentro il materiale, quindi l’indice entra nel conto.'),
    ],
)

m(
    'pf28-michelson',
    'interferometro di Michelson',
    [k('Michelson')],
    'alta',
    130,
    [vs('lam', [400, 450, 500, 550, 600, 650, 700]), vs('frange', [2, 4, 5, 8, 10, 20, 25, 40, 50, 100])],
    [
        'abs(lam)',
        'abs(frange)',
        'max(0,1-abs(lam*frange-round(lam*frange/2)*2))',
        'abs(lam*frange/2-lam*frange)',
        'abs(lam*frange/2-lam)',
        'abs(lam*frange/2-frange)',
    ],
    'lam*frange/2',
    'risposta*2-lam*frange',
    'In un interferometro di Michelson passano \\({{frange}}\\) frange mentre uno specchio si sposta, con luce a \\({{lam}}\\) nanometri. Di quanto si è spostato lo specchio, in nanometri?',
    'Ogni frangia vale mezza lunghezza d’onda di spostamento, perché la luce percorre due volte il braccio: \\({{frange}}\\cdot{{lam}}/2={{risposta}}\\) nanometri.',
    format='\\({{valore}}\\ \\mathrm{nm}\\)',
    distractors=[
        ('lam*frange', 'Il raggio percorre il braccio due volte, quindi ogni frangia vale mezza lunghezza d’onda.'),
        ('lam', 'Quella è la lunghezza d’onda, in nanometri.'),
        ('frange', 'Quello è il numero delle frange.'),
        ('lam*frange/4', 'Ogni frangia vale mezza lunghezza d’onda.'),
    ],
)

m(
    'pf28-misure-lunghezza',
    'misure di lunghezza con la luce',
    [k('misure di lunghezza')],
    'alta',
    130,
    [vs('lam', [400, 500, 600, 632, 700]), vs('precisione', [10, 20, 25, 50, 100, 200, 250, 500, 1000])],
    [
        'abs(lam)',
        'abs(precisione)',
        'max(0,1-abs(lam*100-round(lam*100/precisione)*precisione))',
        'abs(lam*100/precisione-lam)',
        'abs(lam*100/precisione-precisione)',
        'abs(lam*100/precisione-lam*precisione)',
    ],
    'lam*100/precisione',
    'risposta*precisione-lam*100',
    'Un interferometro legge le frange con precisione pari a un \\({{precisione}}\\)esimo di frangia, con luce a \\({{lam}}\\) nanometri. Quanto vale la risoluzione sulla differenza di cammino, in centesimi di nanometro?',
    'La risoluzione vale la lunghezza d’onda moltiplicata per la frazione di frangia leggibile: \\({{risposta}}\\) centesimi di nanometro.',
    format='\\({{valore}}\\) centesimi di nm',
    distractors=[
        ('lam', 'Quella è la lunghezza d’onda, in nanometri.'),
        ('precisione', 'Quello è il denominatore della frazione di frangia.'),
        ('lam*precisione', 'La frazione di frangia è minore di uno e riduce la lunghezza d’onda.'),
        ('lam*100/precisione*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf28-onde-gravitazionali',
    'onde gravitazionali',
    [k('onde gravitazionali')],
    'alta',
    140,
    [vs('braccio', [3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30, 40]), vs('h', [2, 4, 5, 8, 10, 20, 25, 40, 50])],
    ['abs(braccio)', 'abs(h)', 'abs(braccio-h)', 'abs(braccio*h-braccio-h)', 'abs(h-1)', 'abs(braccio*h-2*braccio)'],
    'braccio*h',
    'risposta-braccio*h',
    'Un interferometro ha bracci di \\({{braccio}}\\) chilometri e un’onda gravitazionale produce una deformazione relativa di \\({{h}}\\) parti su dieci alla ventidue. Di quanto cambia la lunghezza del braccio, in unità di \\(10^{-19}\\) metri?',
    'La variazione vale deformazione per lunghezza: \\({{h}}\\cdot{{braccio}}={{risposta}}\\) unità di \\(10^{-19}\\) metri, molto meno del raggio di un protone, e l’interferometro riesce a leggerla.',
    format='\\({{valore}}\\)',
    distractors=[
        ('braccio+h', 'Deformazione relativa e lunghezza si moltiplicano.'),
        ('braccio', 'Quella è la lunghezza del braccio, in chilometri.'),
        ('h', 'Quella è la deformazione relativa.'),
        ('braccio*h/2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf28-interferometri-astronomici',
    'interferometri astronomici',
    [k('interferometri astronomici')],
    'alta',
    140,
    [vs('lam', [500, 600, 1000, 1200, 1500, 2000, 2500]), vs('base', [10, 20, 25, 50, 100, 125, 200, 250, 500])],
    [
        'abs(lam)',
        'abs(base)',
        'max(0,1-abs(lam*1000-round(lam*1000/base)*base))',
        'abs(lam*1000/base-lam)',
        'abs(lam*1000/base-base)',
        'abs(lam*1000/base-lam*base)',
    ],
    'lam*1000/base',
    'risposta*base-lam*1000',
    'Due telescopi distano \\({{base}}\\) metri e osservano a \\({{lam}}\\) nanometri. Quanto vale il rapporto fra lunghezza d’onda e base, che fissa la risoluzione angolare, in picoradianti?',
    'La risoluzione va come il rapporto fra lunghezza d’onda e base: \\({{risposta}}\\) picoradianti, e allungare la base la migliora.',
    format='\\({{valore}}\\ \\mathrm{prad}\\)',
    distractors=[
        ('lam', 'Quella è la lunghezza d’onda, in nanometri.'),
        ('base', 'Quella è la base, in metri.'),
        ('lam*base', 'La base sta al denominatore.'),
        ('lam*1000/base*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf28-colori-strutturali',
    'colori strutturali',
    [k('colori strutturali'), k('film sottili')],
    'media',
    130,
    [vs('passo', [200, 220, 240, 250, 260, 280, 300, 320, 350, 400]), vs('n10', [10, 12, 13, 15, 16, 20, 25])],
    [
        'abs(passo)',
        'abs(n10)',
        'max(0,1-abs(passo*n10*2-round(passo*n10*2/10)*10))',
        'abs(passo*n10*2/10-passo*n10/10)',
        'abs(passo*n10*2/10-passo)',
        'abs(passo*n10*2/10-n10)',
    ],
    'passo*n10*2/10',
    'risposta*10-passo*n10*2',
    'Una struttura periodica di passo \\({{passo}}\\) nanometri in un materiale di indice \\({{n10/10|1}}\\) riflette per interferenza. Quale lunghezza d’onda esalta al primo ordine, in nanometri?',
    'La condizione del primo ordine dà \\(\\lambda=2n d=2\\cdot{{n10/10|1}}\\cdot{{passo}}={{risposta}}\\) nanometri: il colore nasce dalla struttura invece che da un pigmento.',
    format='\\({{valore}}\\ \\mathrm{nm}\\)',
    distractors=[
        ('passo*n10/10', 'Il cammino attraversa lo strato due volte.'),
        ('passo', 'Quello è il passo della struttura, in nanometri.'),
        ('n10', 'Quello è l’indice, in decimi.'),
        ('passo*n10*4/10', 'Il fattore vale due, dal doppio passaggio.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('physics-28')
