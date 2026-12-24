# Banca di physics-24 «Magnetismo, induzione e onde elettromagnetiche» (2.2.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, vs

C = carta('physics-24')
k = lambda *p: cerca(C, *p)

B = Banca('physics-24', 48, 'Fisica', 'base', 'Magnetismo, induzione e onde elettromagnetiche · modelli parametrici')
m = B.modello

m(
    'pf24-lorentz',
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
    'Una carica di \\({{q}}\\) microcoulomb attraversa perpendicolarmente un campo magnetico di \\({{campo}}\\) millitesla a \\({{vel}}\\) chilometri al secondo. Quanto vale la forza di Lorentz, in micronewton?',
    'La forza vale \\(qvB={{q}}\\cdot{{vel}}\\cdot{{campo}}={{risposta}}\\) micronewton, perpendicolare sia alla velocità sia al campo.',
    format='\\({{valore}}\\ \\mathrm{\\mu N}\\)',
    distractors=[
        ('q*vel', 'Anche il campo magnetico entra nel conto.'),
        ('vel*campo', 'Anche la carica entra nel conto.'),
        ('q*campo', 'Anche la velocità entra nel conto.'),
        ('q*vel*campo*2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf24-raggio-ciclotrone',
    'moto di cariche nel campo magnetico',
    [k('moto di cariche')],
    'alta',
    120,
    [vs('mv', [12, 18, 24, 30, 36, 48, 60, 72, 90, 120, 180, 240]), vs('qb', [2, 3, 4, 5, 6, 8, 10, 12])],
    [
        'abs(mv)',
        'abs(qb)',
        'abs(mv-qb)',
        'max(0,1-abs(mv-round(mv/qb)*qb))',
        'abs(mv/qb-mv)',
        'abs(mv/qb-qb)',
        'abs(mv/qb-mv*qb)',
        'abs(mv/qb-1)',
    ],
    'mv/qb',
    'risposta*qb-mv',
    'Una particella entra perpendicolarmente in un campo magnetico; il prodotto fra la sua massa e la velocità vale \\({{mv}}\\) unità e quello fra carica e campo \\({{qb}}\\). Quanto vale il raggio della traiettoria?',
    'La forza di Lorentz fa da forza centripeta: \\(r=mv/(qB)={{mv}}/{{qb}}={{risposta}}\\) nelle unità scelte, e la traiettoria si chiude in una circonferenza.',
    format='\\({{valore}}\\)',
    distractors=[
        ('mv*qb', 'I due prodotti si dividono.'),
        ('mv', 'Quello è il prodotto fra massa e velocità.'),
        ('qb', 'Quello è il prodotto fra carica e campo.'),
        ('mv/qb*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf24-forza-corrente',
    'forze magnetiche sulle correnti',
    [k('forze magnetiche sulle correnti')],
    'media',
    100,
    [
        vs('corr', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]),
        vs('lung', [2, 3, 4, 5, 6, 8, 10, 12]),
        vs('campo', [2, 3, 4, 5, 6, 8, 10]),
    ],
    [
        'abs(corr)',
        'abs(lung)',
        'abs(campo)',
        'abs(corr*lung*campo-corr*lung)',
        'abs(corr*lung*campo-lung*campo)',
        'abs(campo-1)',
        'abs(lung-1)',
    ],
    'corr*lung*campo',
    'risposta-corr*lung*campo',
    'Un filo lungo \\({{lung}}\\) metri porta \\({{corr}}\\) ampere dentro un campo di \\({{campo}}\\) millitesla perpendicolare. Quanto vale la forza, in millinewton?',
    'La forza vale \\(BIL={{campo}}\\cdot{{corr}}\\cdot{{lung}}={{risposta}}\\) millinewton.',
    format='\\({{valore}}\\ \\mathrm{mN}\\)',
    distractors=[
        ('corr*lung', 'Anche il campo magnetico entra nel conto.'),
        ('lung*campo', 'Anche la corrente entra nel conto.'),
        ('corr*campo', 'Anche la lunghezza del tratto entra nel conto.'),
        ('corr*lung*campo/2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf24-ampere',
    'legge di Ampère',
    [k('Ampère')],
    'media',
    110,
    [
        vs('b0', [12, 18, 24, 30, 36, 48, 60, 72, 90, 96, 120, 144, 180, 192, 240, 288, 360, 480, 600, 720]),
        vs('fat', [2, 3, 4, 5, 6, 8, 10, 12]),
    ],
    [
        'abs(b0)',
        'abs(fat)',
        'abs(fat-1)',
        'max(0,1-abs(b0-round(b0/fat)*fat))',
        'abs(b0/fat-b0/(fat*fat))',
        'abs(b0/fat-b0)',
        'abs(b0/fat-fat)',
    ],
    'b0/fat',
    'risposta*fat-b0',
    'Attorno a un filo rettilineo percorso da corrente il campo vale \\({{b0}}\\) microtesla a una certa distanza. Quanto vale a una distanza \\({{fat}}\\) volte maggiore?',
    'La legge di Ampère dà un campo che va come l’inverso della distanza: \\({{b0}}/{{fat}}={{risposta}}\\) microtesla.',
    format='\\({{valore}}\\ \\mathrm{\\mu T}\\)',
    distractors=[
        ('b0/(fat*fat)', 'L’inverso del quadrato vale per il campo di una carica puntiforme.'),
        ('b0', 'Il campo cala allontanandosi dal filo.'),
        ('b0*fat', 'Il campo cala allontanandosi dal filo.'),
        ('b0*fat*fat', 'Il campo cala allontanandosi dal filo.'),
    ],
)

m(
    'pf24-materiali-magnetici',
    'materiali magnetici',
    [k('materiali magnetici')],
    'media',
    110,
    [vs('b0', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30]), vs('mur', [2, 5, 10, 20, 50, 100, 200, 500, 1000])],
    ['abs(b0)', 'abs(mur)', 'abs(mur-1)', 'abs(b0*mur-b0)', 'abs(b0*mur-mur)', 'abs(b0-1)'],
    'b0*mur',
    'risposta-b0*mur',
    'Un solenoide produce \\({{b0}}\\) millitesla nel vuoto. Quanto vale il campo se lo si riempie con un materiale di permeabilità relativa \\({{mur}}\\)?',
    'Il materiale moltiplica il campo per la permeabilità relativa: \\({{b0}}\\cdot{{mur}}={{risposta}}\\) millitesla.',
    format='\\({{valore}}\\ \\mathrm{mT}\\)',
    distractors=[
        ('b0+mur', 'La permeabilità relativa moltiplica il campo invece di sommarsi.'),
        ('b0', 'Il materiale cambia il campo dentro il solenoide.'),
        ('mur', 'Quella è la permeabilità relativa, un numero puro.'),
        ('b0*mur*2', 'La permeabilità entra nel prodotto una volta sola.'),
    ],
)

m(
    'pf24-faraday',
    'flusso magnetico e legge di Faraday',
    [k('Faraday')],
    'media',
    110,
    [vs('dflusso', [12, 18, 24, 30, 36, 48, 60, 72, 90, 120, 150, 180, 240]), vs('t', [2, 3, 4, 5, 6, 8, 10, 12, 15])],
    [
        'abs(dflusso)',
        'abs(t)',
        'abs(dflusso-t)',
        'max(0,1-abs(dflusso-round(dflusso/t)*t))',
        'abs(dflusso/t-dflusso)',
        'abs(dflusso/t-t)',
        'abs(dflusso/t-dflusso*t)',
        'abs(dflusso/t-1)',
    ],
    'dflusso/t',
    'risposta*t-dflusso',
    'Il flusso magnetico attraverso una spira cambia di \\({{dflusso}}\\) milliweber in \\({{t}}\\) millisecondi. Quanto vale la forza elettromotrice indotta, in volt?',
    'La legge di Faraday dà \\(\\varepsilon=\\Delta\\Phi/\\Delta t={{dflusso}}/{{t}}={{risposta}}\\) volt.',
    format='\\({{valore}}\\ \\mathrm{V}\\)',
    distractors=[
        ('dflusso*t', 'Variazione di flusso e tempo si dividono.'),
        ('dflusso', 'Quella è la variazione di flusso, in milliweber.'),
        ('t', 'Quello è il tempo, in millisecondi.'),
        ('dflusso/t*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf24-lenz',
    'legge di Lenz',
    [k('Lenz'), k('Faraday')],
    'media',
    120,
    [vs('dflusso', [12, 18, 24, 30, 36, 48, 60, 72, 90, 120, 150, 180]), vs('t', [2, 3, 4, 5, 6, 8, 10, 12])],
    [
        'abs(dflusso)',
        'abs(t)',
        'abs(dflusso-t)',
        'max(0,1-abs(dflusso-round(dflusso/t)*t))',
        'abs(dflusso/t-dflusso)',
        'abs(dflusso/t-t)',
        'abs(dflusso/t-1)',
    ],
    '0-dflusso/t',
    'risposta*t+dflusso',
    'Il flusso attraverso una spira cresce di \\({{dflusso}}\\) milliweber in \\({{t}}\\) millisecondi. Quanto vale la forza elettromotrice indotta, con il segno che la legge di Lenz prescrive?',
    'La legge di Lenz dà il segno meno: \\(-\\Delta\\Phi/\\Delta t=-{{dflusso}}/{{t}}={{risposta}}\\) volt, perché la corrente indotta si oppone alla variazione.',
    format='\\({{valore}}\\ \\mathrm{V}\\)',
    distractors=[
        ('dflusso/t', 'La corrente indotta si oppone alla variazione, quindi il segno è negativo.'),
        ('0-dflusso*t', 'Variazione di flusso e tempo si dividono.'),
        ('0-dflusso', 'Quella è la variazione di flusso, in milliweber.'),
        ('0-t', 'Quello è il tempo, in millisecondi.'),
    ],
)

m(
    'pf24-trasformatore',
    'autoinduzione e trasformatori',
    [k('trasformatori')],
    'media',
    120,
    [
        vs('v1', [12, 18, 24, 30, 36, 48, 60, 72, 90, 120, 220, 240]),
        vs('n1', [2, 3, 4, 5, 6, 8, 10, 12]),
        vs('n2', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30]),
    ],
    [
        'abs(v1)',
        'abs(n1)',
        'abs(n2)',
        'abs(n1-n2)',
        'max(0,1-abs(v1*n2-round(v1*n2/n1)*n1))',
        'abs(v1*n2/n1-v1)',
        'abs(v1*n2/n1-v1*n1/n2)',
        'abs(v1*n2/n1-n2)',
    ],
    'v1*n2/n1',
    'risposta*n1-v1*n2',
    'Un trasformatore ideale ha \\({{n1}}\\) spire al primario e \\({{n2}}\\) al secondario, con \\({{v1}}\\) volt in entrata. Quanta tensione esce dal secondario?',
    'Le tensioni stanno come le spire: \\({{v1}}\\cdot{{n2}}/{{n1}}={{risposta}}\\) volt.',
    format='\\({{valore}}\\ \\mathrm{V}\\)',
    distractors=[
        ('v1*n1/n2', 'Il rapporto fra le spire va preso con il secondario al numeratore.'),
        ('v1', 'Il rapporto fra le spire cambia la tensione.'),
        ('v1*n2', 'Le spire del primario stanno al denominatore.'),
        ('n2', 'Quelle sono le spire del secondario.'),
    ],
)

m(
    'pf24-alternata',
    'generatori e corrente alternata',
    [k('corrente alternata')],
    'media',
    120,
    [vs('veff', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30, 110, 220]), vs('freq', [50, 60])],
    ['abs(veff)', 'abs(freq)', 'abs(veff-1)', 'abs(veff*veff*2-veff*veff)', 'abs(veff*veff*2-2*veff)', 'abs(veff-2)'],
    'veff*veff*2',
    'risposta-2*veff*veff',
    'Una tensione alternata a \\({{freq}}\\) hertz ha valore efficace \\({{veff}}\\) volt. Quanto vale il quadrato del suo valore massimo?',
    'Il valore massimo supera quello efficace di un fattore radice di due, quindi il suo quadrato vale \\(2\\cdot{{veff}}^2={{risposta}}\\) volt quadrati.',
    format='\\({{valore}}\\ \\mathrm{V^2}\\)',
    distractors=[
        ('veff*veff', 'Quello è il quadrato del valore efficace.'),
        ('veff*2', 'Il quadrato del massimo vale il doppio del quadrato dell’efficace.'),
        ('veff*veff*4', 'Il fattore fra i quadrati vale due.'),
        ('freq', 'Quella è la frequenza, in hertz.'),
    ],
)

m(
    'pf24-corrente-spostamento',
    'corrente di spostamento',
    [k('corrente di spostamento')],
    'alta',
    130,
    [vs('cond', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), vs('spost', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20])],
    [
        'abs(cond)',
        'abs(spost)',
        'abs(cond-spost)',
        'abs(cond+spost-cond)',
        'abs(cond+spost-spost)',
        'abs(cond-2*spost)',
    ],
    'cond+spost',
    'risposta-cond-spost',
    'Fra le armature di un condensatore con dielettrico imperfetto scorrono insieme una corrente di conduzione di \\({{cond}}\\) milliampere e una di spostamento di \\({{spost}}\\). Quanto vale la corrente totale che la legge di Ampère-Maxwell considera in quella sezione?',
    'La corrente totale somma le due: \\({{cond}}+{{spost}}={{risposta}}\\) milliampere, quanta ne arriva dai fili; la corrente di spostamento mantiene la continuità attraverso il condensatore.',
    format='\\({{valore}}\\ \\mathrm{mA}\\)',
    distractors=[
        ('cond-spost', 'Le due correnti si sommano nella legge di Ampère-Maxwell.'),
        ('cond', 'Anche la corrente di spostamento entra nel conto.'),
        ('spost', 'Anche la corrente di conduzione entra nel conto.'),
        ('cond*spost', 'Le due correnti si sommano.'),
    ],
)

m(
    'pf24-maxwell',
    'equazioni di Maxwell',
    [k('Maxwell'), k('corrente di spostamento')],
    'media',
    120,
    [vs('flusso', [12, 18, 24, 30, 36, 48, 60, 72, 90, 120]), vs('entra', [2, 3, 4, 5, 6, 8, 10, 12])],
    ['abs(flusso)', 'abs(entra)', 'abs(flusso-entra)', 'abs(flusso-2*entra)'],
    '0*flusso',
    'risposta',
    'Da una faccia di un cubo escono \\({{flusso}}\\) milliweber di flusso magnetico e da una seconda faccia ne escono \\({{entra}}\\). Quanto vale il flusso totale uscente dalle sei facce, secondo le equazioni di Maxwell?',
    'Senza monopoli magnetici il flusso attraverso ogni superficie chiusa vale \\({{risposta}}\\). Dalle altre facce entra quindi tutto il flusso che esce, perché le linee del campo magnetico si chiudono su sé stesse.',
    format='\\({{valore}}\\ \\mathrm{mWb}\\)',
    distractors=[
        ('flusso', 'Il flusso magnetico attraverso una superficie chiusa vale sempre zero.'),
        ('flusso-entra', 'Il flusso magnetico attraverso una superficie chiusa vale sempre zero.'),
        ('flusso+entra', 'Il flusso magnetico attraverso una superficie chiusa vale sempre zero.'),
        ('entra', 'Il flusso magnetico attraverso una superficie chiusa vale sempre zero.'),
    ],
)

m(
    'pf24-onde-em',
    'onde elettromagnetiche',
    [k('onde elettromagnetiche')],
    'media',
    110,
    [
        vs('freq', [2, 3, 4, 5, 6, 10, 12, 15, 20, 25, 30, 50, 60, 75, 100, 150]),
        vs('c', [300]),
        vs('ampiezza', [2, 3, 4, 5, 6, 8, 10, 12]),
    ],
    [
        'abs(freq)',
        'abs(c)',
        'abs(ampiezza)',
        'abs(c/freq-ampiezza)',
        'max(0,1-abs(c-round(c/freq)*freq))',
        'abs(c/freq-c)',
        'abs(c/freq-freq)',
        'abs(c/freq-c*freq)',
        'abs(c/freq-1)',
    ],
    'c/freq',
    'risposta*freq-c',
    'Un’onda elettromagnetica di ampiezza \\({{ampiezza}}\\) volt al metro ha frequenza \\({{freq}}\\) megahertz e viaggia nel vuoto a \\({{c}}\\) milioni di metri al secondo. Quanto vale la sua lunghezza d’onda, in metri?',
    'Dalla relazione \\(c=\\lambda f\\) segue \\(\\lambda={{c}}/{{freq}}={{risposta}}\\) metri.',
    format='\\({{valore}}\\ \\mathrm{m}\\)',
    distractors=[
        ('c*freq', 'Velocità e frequenza si dividono.'),
        ('freq', 'Quella è la frequenza, in megahertz.'),
        ('ampiezza', 'Quella è l’ampiezza del campo, in volt al metro.'),
        ('c/freq*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf24-poynting',
    'energia e vettore di Poynting',
    [k('Poynting')],
    'alta',
    130,
    [vs('campoe', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), vs('campoh', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20])],
    [
        'abs(campoe)',
        'abs(campoh)',
        'abs(campoe-campoh)',
        'abs(campoe*campoh-campoe-campoh)',
        'abs(campoh-2)',
        'abs(campoe*campoh-2*campoe)',
    ],
    'campoe*campoh',
    'risposta-campoe*campoh',
    'In un’onda elettromagnetica il campo elettrico vale \\({{campoe}}\\) volt al metro e quello magnetico \\({{campoh}}\\) ampere al metro. Quanto vale il modulo del vettore di Poynting?',
    'Il vettore di Poynting vale il prodotto dei due campi: \\({{campoe}}\\cdot{{campoh}}={{risposta}}\\) watt al metro quadrato, diretto dove l’onda avanza.',
    format='\\({{valore}}\\ \\mathrm{W/m^2}\\)',
    distractors=[
        ('campoe+campoh', 'I due campi si moltiplicano.'),
        ('campoe', 'Quello è il campo elettrico, in volt al metro.'),
        ('campoh', 'Quello è il campo magnetico, in ampere al metro.'),
        ('campoe*campoh/2', 'Il prodotto istantaneo vale senza fattori.'),
    ],
)

m(
    'pf24-rifrazione',
    'riflessione e rifrazione',
    [k('rifrazione')],
    'alta',
    130,
    [
        vs('n1', [10, 13, 15, 20, 24, 25, 30, 33, 40]),
        vs('n2', [10, 13, 15, 20, 24, 25, 30, 33, 40]),
        vs('sen1', [20, 25, 40, 50, 60, 75, 80]),
    ],
    [
        'abs(n1)',
        'abs(n2)',
        'abs(sen1)',
        'abs(n1-n2)',
        'max(0,1-abs(n1*sen1-round(n1*sen1/n2)*n2))',
        'max(0,100-n1*sen1/n2)',
        'abs(n1*sen1/n2-sen1)',
        'abs(n1*sen1/n2-n2*sen1/n1)',
    ],
    'n1*sen1/n2',
    'risposta*n2-n1*sen1',
    'Un raggio passa da un mezzo di indice \\({{n1/10|1}}\\) a uno di indice \\({{n2/10|1}}\\), con seno dell’angolo di incidenza pari a \\({{sen1/100|2}}\\). Quanto vale il seno dell’angolo di rifrazione, in centesimi?',
    'La legge di Snell dà \\(n_1\\sin\\theta_1=n_2\\sin\\theta_2\\), quindi il seno cercato vale \\({{risposta}}\\) centesimi.',
    format='\\({{valore}}\\) centesimi',
    distractors=[
        ('n2*sen1/n1', 'Gli indici vanno scambiati nel rapporto.'),
        ('sen1', 'Il cambio di mezzo piega il raggio.'),
        ('n1*sen1', 'L’indice del secondo mezzo sta al denominatore.'),
        ('sen1*2', 'Il rapporto fra gli indici decide il fattore.'),
    ],
)

m(
    'pf24-interferenza',
    'interferenza e diffrazione',
    [k('interferenza')],
    'alta',
    130,
    [
        vs('passo', [10, 12, 15, 16, 20, 24, 25, 30, 36, 40, 48, 50, 60, 72, 75, 80, 90, 100, 120, 150, 200]),
        vs('lam', [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 16, 20]),
        vs('ordine', [1, 2, 3, 4]),
    ],
    [
        'abs(passo)',
        'abs(lam)',
        'abs(ordine)',
        'max(0,1-abs(ordine*lam*100-round(ordine*lam*100/passo)*passo))',
        'max(0,100-ordine*lam*100/passo)',
        'abs(ordine*lam*100/passo-lam*100/passo)',
        'abs(ordine*lam*100/passo-ordine*lam)',
    ],
    'ordine*lam*100/passo',
    'risposta*passo-ordine*lam*100',
    'Un reticolo con passo \\({{passo}}\\) micrometri riceve luce di lunghezza d’onda \\({{lam}}\\) micrometri. Quanto vale il seno dell’angolo del massimo di ordine \\({{ordine}}\\), in centesimi?',
    'I massimi stanno dove \\(d\\sin\\theta=m\\lambda\\), quindi il seno vale \\({{ordine}}\\cdot{{lam}}/{{passo}}\\), cioè \\({{risposta}}\\) centesimi.',
    format='\\({{valore}}\\) centesimi',
    distractors=[
        ('lam*100/passo', 'Quello è il seno del massimo di primo ordine.'),
        ('ordine*lam', 'Anche il passo del reticolo entra nel conto.'),
        ('ordine*lam*200/passo', 'Il rapporto si legge direttamente, senza fattori.'),
        ('ordine*100/passo', 'Anche la lunghezza d’onda entra nel conto.'),
    ],
)

m(
    'pf24-malus',
    'polarizzazione',
    [k('polarizzazione')],
    'media',
    120,
    [
        vs(
            'i0',
            [
                4,
                8,
                12,
                16,
                20,
                24,
                28,
                32,
                36,
                40,
                44,
                48,
                52,
                60,
                64,
                72,
                80,
                88,
                96,
                100,
                120,
                160,
                200,
                240,
                320,
                400,
            ],
        ),
        vs('ang', [60]),
    ],
    ['abs(i0)', 'abs(ang)', 'max(0,1-abs(i0-round(i0/4)*4))', 'abs(i0/4-i0/2)', 'abs(i0/4-i0)', 'abs(i0/4-ang)'],
    'i0/4',
    'risposta*4-i0',
    'Luce polarizzata di intensità \\({{i0}}\\) unità attraversa un polarizzatore ruotato di \\({{ang}}\\) gradi rispetto alla direzione di polarizzazione. Quanta intensità esce?',
    'La legge di Malus dà \\(I_0\\cos^2\\theta\\), e il coseno di sessanta gradi vale un mezzo: \\({{i0}}/4={{risposta}}\\) unità.',
    format='\\({{valore}}\\) unità',
    distractors=[
        ('i0/2', 'Il coseno va elevato al quadrato.'),
        ('i0', 'Il polarizzatore ruotato lascia passare una parte della luce.'),
        ('i0*3/4', 'Il coseno di sessanta gradi vale un mezzo, e il suo quadrato un quarto.'),
        ('i0*2', 'Un polarizzatore riduce l’intensità della luce che lo attraversa.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('physics-24')
