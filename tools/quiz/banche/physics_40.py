# Banca di physics-40 «Particelle e cosmologia» (2.2.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('physics-40')
k = lambda *p: cerca(C, *p)

B = Banca('physics-40', 64, 'Fisica', 'base', 'Particelle e cosmologia · modelli parametrici')
m = B.modello

m(
    'pf40-antiparticelle',
    'particelle e antiparticelle',
    [k('antiparticelle')],
    'base',
    110,
    [
        vs('carica', [1, 2, 3]),
        vs(
            'massa',
            [
                1,
                2,
                5,
                10,
                20,
                50,
                100,
                105,
                120,
                140,
                200,
                250,
                300,
                400,
                494,
                500,
                600,
                750,
                800,
                938,
                940,
                1000,
                1200,
                1500,
                1777,
                2000,
            ],
        ),
    ],
    ['abs(carica)', 'abs(massa)', 'abs(carica-massa)', 'abs(massa-2*carica)'],
    '0-carica',
    'risposta+carica',
    'Una particella ha carica \\({{carica}}\\) in unità elementari e massa \\({{massa}}\\) megaelettronvolt. Quanto vale la carica della sua antiparticella?',
    'L’antiparticella ha carica opposta e massa uguale: \\(-{{carica}}={{risposta}}\\) unità elementari.',
    format='\\({{valore}}\\)',
    distractors=[
        ('carica', 'L’antiparticella ha carica opposta.'),
        ('massa', 'Quella è la massa, in megaelettronvolt.'),
        ('0-massa', 'La massa dell’antiparticella resta uguale e positiva.'),
        ('carica*2', 'La carica cambia segno senza raddoppiare.'),
    ],
)

m(
    'pf40-annichilazione',
    'annichilazione e produzione di coppie',
    [k('annichilazione')],
    'media',
    120,
    [
        vs(
            'massa',
            [
                1,
                2,
                5,
                10,
                20,
                50,
                100,
                105,
                120,
                140,
                200,
                250,
                300,
                400,
                494,
                500,
                600,
                750,
                800,
                938,
                940,
                1000,
                1200,
                1500,
                1777,
                2000,
            ],
        ),
        vs('fotoni', [2, 3, 4]),
    ],
    ['abs(massa)', 'abs(fotoni)', 'abs(massa-1)', 'abs(massa*2-massa)', 'abs(massa*2-massa*4)', 'abs(massa*2-fotoni)'],
    'massa*2',
    'risposta-massa*2',
    'Una particella di massa \\({{massa}}\\) megaelettronvolt annichila con la sua antiparticella, entrambe ferme, producendo \\({{fotoni}}\\) fotoni. Quanta energia portano in tutto, in megaelettronvolt?',
    'Tutta la massa diventa energia: \\(2\\cdot{{massa}}={{risposta}}\\) megaelettronvolt, divisi fra almeno due fotoni perché la quantità di moto si conservi.',
    format='\\({{valore}}\\ \\mathrm{MeV}\\)',
    distractors=[
        ('massa', 'Anche l’antiparticella porta la sua massa.'),
        ('massa*4', 'Le particelle che annichilano sono due.'),
        ('massa/2', 'L’energia totale supera la massa di una sola particella.'),
        ('fotoni', 'Quello è il numero dei fotoni emessi.'),
    ],
)

m(
    'pf40-conservazione',
    'leptoni, adroni e leggi di conservazione',
    [k('leggi di conservazione')],
    'media',
    120,
    [v('q1', -3, 3, 1), v('q2', -3, 3, 1), v('q3', -3, 3, 1)],
    ['abs(q1)', 'abs(q2)', 'abs(q1+q2)', 'abs(q1+q2-q3)', 'abs(q1+q2+q3-q1-q2)', 'abs(q3)'],
    'q1+q2-q3',
    'risposta-q1-q2+q3',
    'In una reazione entrano particelle con carica \\({{q1}}\\) e \\({{q2}}\\) e ne esce una con carica \\({{q3}}\\), più un’altra. Quanto vale la carica di quest’ultima?',
    'La carica si conserva: \\({{q1}}{{sign(q2)}}-({{q3}})={{risposta}}\\) unità elementari.',
    format='\\({{valore}}\\)',
    distractors=[
        ('q1+q2+q3', 'La carica già uscita va sottratta a quella entrata.'),
        ('q1+q2', 'Anche la particella già uscita entra nel bilancio.'),
        ('q3', 'Quella è la carica della particella già uscita.'),
        ('q1-q2-q3', 'Le cariche entranti si sommano fra loro.'),
    ],
)

m(
    'pf40-stranezza',
    'stranezza e multipletti',
    [k('stranezza')],
    'media',
    120,
    [v('s1', -6, 6, 1), v('s2', -6, 6, 1)],
    ['abs(s1)', 'abs(s2)', 'abs(s1+s2)', 'abs(s1-s2)', 'abs(s1+s2-s1)', 'abs(s1+s2-s2)'],
    's1+s2',
    'risposta-s1-s2',
    'Due particelle hanno stranezza \\({{s1}}\\) e \\({{s2}}\\). Quanto vale la stranezza totale dello stato, che l’interazione forte conserva?',
    'La stranezza totale vale \\({{s1}}{{sign(s2)}}={{risposta}}\\), conservata dall’interazione forte e violata da quella debole.',
    format='\\({{valore}}\\)',
    distractors=[
        ('s1-s2', 'Le stranezze si sommano con il loro segno.'),
        ('s1', 'Anche la seconda particella contribuisce.'),
        ('s2', 'Anche la prima particella contribuisce.'),
        ('s1*s2', 'Le stranezze si sommano.'),
    ],
)

m(
    'pf40-quark',
    'quark e confinamento',
    [k('quark')],
    'media',
    120,
    [v('z', 1, 12), v('n', 1, 14)],
    ['abs(z-n)', 'abs(z)', 'abs(n)'],
    '3*z',
    '2*(2*z+n)-(z+2*n)-risposta',
    'Un nucleo contiene in tutto \\({{2*z+n}}\\) quark su, ciascuno di carica due terzi, e \\({{z+2*n}}\\) quark giù, ciascuno di carica meno un terzo. Quanto vale la sua carica, in terzi di carica elementare?',
    'La carica vale \\(2\\cdot{{2*z+n}}-{{z+2*n}}={{risposta}}\\) terzi, un multiplo di tre: i quark restano confinati, e si osservano solo combinazioni di carica intera.',
    format='\\({{valore}}\\) terzi',
    distractors=[
        ('3*z+3*n', 'I quark su e giù portano cariche di segno opposto.'),
        ('z-n', 'Il quark su porta due terzi, quindi conta doppio in questa somma.'),
        ('4*z+2*n', 'Anche i quark giù entrano nel conto.'),
        ('z+2*n', 'Anche i quark su entrano nel conto.'),
    ],
)

m(
    'pf40-mediatori',
    'mediatori e modello standard',
    [k('mediatori')],
    'media',
    120,
    [vs('fermioni', [6, 8, 12, 16, 18, 24, 30, 36, 48]), vs('mediatori', [3, 4, 5, 6, 8, 9, 12, 13, 16, 18])],
    ['abs(fermioni)', 'abs(mediatori)', 'abs(fermioni-mediatori)', 'abs(fermioni+mediatori-fermioni)'],
    'fermioni+mediatori',
    'risposta-fermioni-mediatori',
    'Un conteggio del modello standard elenca \\({{fermioni}}\\) fermioni e \\({{mediatori}}\\) mediatori. Quante particelle conta in tutto quell’elenco?',
    'Il totale vale \\({{fermioni}}+{{mediatori}}={{risposta}}\\): i fermioni formano la materia e i mediatori trasmettono le interazioni.',
    format='\\({{valore}}\\) particelle',
    distractors=[
        ('fermioni', 'Anche i mediatori entrano nel conto.'),
        ('mediatori', 'Anche i fermioni entrano nel conto.'),
        ('fermioni-mediatori', 'Le due famiglie si sommano.'),
        ('fermioni*mediatori', 'Le due famiglie si sommano.'),
    ],
)

m(
    'pf40-hubble',
    'espansione e legge di Hubble-Lemaître',
    [k('Hubble-Lemaître')],
    'alta',
    130,
    [
        vs('h0', [67, 68, 70, 72, 73, 74]),
        vs('dist', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60, 75, 80, 100, 120, 150, 200]),
    ],
    ['abs(h0)', 'abs(dist)', 'abs(h0-dist)', 'abs(h0*dist-h0)', 'abs(h0*dist-dist)', 'abs(dist-1)'],
    'h0*dist',
    'risposta-h0*dist',
    'Una galassia sta a \\({{dist}}\\) megaparsec e la costante di Hubble vale \\({{h0}}\\) chilometri al secondo per megaparsec. A quale velocità si allontana?',
    'La legge di Hubble-Lemaître dà \\(v=H_0d={{h0}}\\cdot{{dist}}={{risposta}}\\) chilometri al secondo.',
    format='\\({{valore}}\\ \\mathrm{km/s}\\)',
    distractors=[
        ('h0', 'Quella è la costante di Hubble.'),
        ('dist', 'Quella è la distanza, in megaparsec.'),
        ('h0+dist', 'Costante e distanza si moltiplicano.'),
        ('h0*dist/2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf40-redshift',
    'spostamento verso il rosso cosmologico',
    [k('rosso cosmologico')],
    'alta',
    130,
    [
        vs('lam0', [100, 120, 121, 150, 200, 250, 300, 400, 500, 600, 656, 800, 1000]),
        vs('z', [1, 2, 3, 4, 5, 6, 8, 10]),
    ],
    ['abs(lam0)', 'abs(z)', 'abs(lam0-z)', 'abs(lam0*(1+z)-lam0)', 'abs(lam0*(1+z)-lam0*z)', 'abs(z-1)'],
    'lam0*(1+z)',
    'risposta-lam0*(1+z)',
    'Una riga emessa a \\({{lam0}}\\) nanometri arriva da una galassia con spostamento verso il rosso \\({{z}}\\). A quale lunghezza d’onda si osserva?',
    'La lunghezza d’onda si allunga del fattore \\(1+z\\): \\({{lam0}}\\cdot({{1+z}})={{risposta}}\\) nanometri, perché lo spazio stesso si è espanso durante il viaggio.',
    format='\\({{valore}}\\ \\mathrm{nm}\\)',
    distractors=[
        ('lam0*z', 'Il fattore di allungamento vale uno più zeta.'),
        ('lam0', 'Lo spostamento verso il rosso allunga la lunghezza d’onda.'),
        ('lam0/(1+z)', 'La lunghezza d’onda osservata supera quella emessa.'),
        ('z', 'Quello è lo spostamento verso il rosso, un numero puro.'),
    ],
)

m(
    'pf40-fondo-cosmico',
    'radiazione cosmica di fondo',
    [k('radiazione cosmica di fondo'), k('rosso cosmologico')],
    'alta',
    140,
    [
        vs('t0', [2700, 2710, 2720, 2725, 2730, 2740, 2750, 2800, 3000]),
        vs('z', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 19, 24, 29, 49, 99, 199, 499, 999, 1099]),
    ],
    ['abs(t0)', 'abs(z)', 'abs(t0-z)', 'abs(t0*(1+z)-t0)', 'abs(t0*(1+z)-t0*z)', 'abs(z-1)'],
    't0*(1+z)',
    'risposta-t0*(1+z)',
    'Oggi la temperatura del fondo cosmico vale \\({{t0}}\\) millikelvin. Quanto valeva, in millikelvin, a uno spostamento verso il rosso \\({{z}}\\)?',
    'La temperatura del fondo cresce come \\(1+z\\): \\({{t0}}\\cdot({{1+z}})={{risposta}}\\) millikelvin, perché l’espansione ha raffreddato la radiazione.',
    format='\\({{valore}}\\ \\mathrm{mK}\\)',
    distractors=[
        ('t0*z', 'Il fattore vale uno più zeta.'),
        ('t0', 'A spostamento verso il rosso maggiore il fondo era più caldo.'),
        ('t0/(1+z)', 'L’espansione raffredda, quindi in passato il fondo era più caldo.'),
        ('z', 'Quello è lo spostamento verso il rosso.'),
    ],
)

m(
    'pf40-nucleosintesi',
    'nucleosintesi primordiale',
    [k('nucleosintesi primordiale')],
    'alta',
    140,
    [
        vs(
            'totale',
            [100, 120, 125, 150, 200, 240, 250, 300, 375, 400, 500, 600, 625, 750, 800, 1000, 1200, 1250, 1500, 2000],
        ),
        vs('elio', [20, 24, 25, 30, 32, 40, 50, 60, 70, 75, 80]),
    ],
    [
        'abs(totale)',
        'abs(elio)',
        'abs(elio-100)',
        'max(0,1-abs(totale*elio-round(totale*elio/100)*100))',
        'abs(totale*elio/100-totale*(100-elio)/100)',
        'abs(totale*elio/100-totale)',
        'abs(totale*elio/100-elio)',
    ],
    'totale*(100-elio)/100',
    'risposta*100-totale*(100-elio)',
    'Un gas primordiale di \\({{totale}}\\) unità di massa contiene il \\({{elio}}\\) per cento di elio. Quanta massa resta di idrogeno, trascurando gli altri elementi?',
    'Resta il \\({{100-elio}}\\) per cento: \\({{risposta}}\\) unità di idrogeno, e le abbondanze primordiali confermano il modello.',
    format='\\({{valore}}\\) unità',
    distractors=[
        ('totale*elio/100', 'Quella è la massa dell’elio.'),
        ('totale', 'Una parte della massa è elio.'),
        ('elio', 'Quella è la percentuale di elio.'),
        ('totale*100/elio', 'La percentuale moltiplica la massa totale.'),
    ],
)

m(
    'pf40-materia-oscura',
    'materia oscura ed energia oscura',
    [k('materia oscura')],
    'media',
    130,
    [
        vs('oscura', [22, 23, 24, 25, 26, 27, 28, 29, 30]),
        vs('energia', [64, 65, 66, 67, 68, 69, 70, 71, 72]),
        vs('totale', [100]),
    ],
    [
        'abs(oscura)',
        'abs(energia)',
        'abs(totale)',
        'max(0,totale-oscura-energia)',
        'abs(totale-oscura-energia-oscura)',
        'abs(totale-oscura-energia-energia)',
    ],
    'totale-oscura-energia',
    'risposta-totale+oscura+energia',
    'Nel bilancio cosmico la materia oscura vale il \\({{oscura}}\\) per cento e l’energia oscura il \\({{energia}}\\) per cento del totale, che vale \\({{totale}}\\). Quanta parte resta alla materia ordinaria?',
    'Alla materia ordinaria resta \\({{totale}}-{{oscura}}-{{energia}}={{risposta}}\\) per cento: tutto quello che vediamo sta in quella fetta.',
    format='\\({{valore}}\\%\\)',
    distractors=[
        ('oscura', 'Quella è la frazione di materia oscura.'),
        ('energia', 'Quella è la frazione di energia oscura.'),
        ('oscura+energia', 'Quella è la somma delle due componenti oscure.'),
        ('totale-oscura', 'Anche l’energia oscura va sottratta.'),
    ],
)

m(
    'pf40-tensione-hubble',
    'tensione sulla costante di Hubble',
    [k('tensione sulla costante')],
    'alta',
    140,
    [
        vs('vicino', [724, 726, 728, 730, 732, 735, 738, 740, 742, 745, 748, 750]),
        vs('lontano', [665, 668, 670, 672, 673, 675, 678, 680, 682, 685]),
    ],
    ['abs(vicino)', 'abs(lontano)', 'max(0,vicino-lontano)', 'abs(vicino-2*lontano)', 'abs(vicino-lontano-lontano)'],
    'vicino-lontano',
    'risposta-vicino+lontano',
    'Le misure locali danno una costante di Hubble di \\({{vicino/10|1}}\\) e quelle dal fondo cosmico \\({{lontano/10|1}}\\), in decimi nelle unità consuete. Di quanto differiscono, in decimi?',
    'La differenza vale \\({{vicino}}-{{lontano}}={{risposta}}\\) decimi: è questa la tensione sulla costante di Hubble, ancora senza spiegazione condivisa.',
    format='\\({{valore}}\\) decimi',
    distractors=[
        ('vicino+lontano', 'La tensione nasce da una differenza fra le due misure.'),
        ('vicino', 'Quella è la misura locale.'),
        ('lontano', 'Quella è la misura dal fondo cosmico.'),
        ('lontano-vicino', 'La misura locale risulta la maggiore.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('physics-40')
