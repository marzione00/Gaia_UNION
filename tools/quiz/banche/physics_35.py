# Banca di physics-35 «Equazioni di Maxwell e materiali magnetici» (2.2.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, vs

C = carta('physics-35')
k = lambda *p: cerca(C, *p)

B = Banca('physics-35', 59, 'Fisica', 'base', 'Equazioni di Maxwell e materiali magnetici · modelli parametrici')
m = B.modello

m(
    'pf35-gauss-magnetismo',
    'legge di Gauss per il magnetismo',
    [k('Gauss per il magnetismo')],
    'media',
    110,
    [vs('uscente', [12, 18, 24, 30, 36, 48, 60, 72, 90, 120]), vs('magneti', [3, 4, 5, 6, 8, 10, 12])],
    ['abs(uscente)', 'abs(magneti)'],
    '0*uscente',
    'risposta',
    'Una sfera immaginaria racchiude \\({{magneti}}\\) magneti, e da una sua metà escono \\({{uscente}}\\) milliweber di flusso magnetico. Quanto vale il flusso magnetico totale attraverso l’intera sfera?',
    'Il flusso magnetico attraverso una superficie chiusa vale sempre \\({{risposta}}\\): le linee che escono da una metà rientrano dall’altra e si chiudono su sé stesse.',
    format='\\({{valore}}\\ \\mathrm{mWb}\\)',
    distractors=[
        ('uscente', 'Quello è il flusso di metà sfera, e dall’altra metà ne rientra altrettanto.'),
        ('2*uscente', 'L’altra metà della sfera è attraversata da un flusso uguale e opposto.'),
        ('uscente*magneti', 'Il numero dei magneti racchiusi lascia nullo il flusso totale.'),
        ('uscente/2', 'Il flusso magnetico totale attraverso una superficie chiusa si annulla.'),
    ],
)

m(
    'pf35-monopoli',
    'monopoli magnetici',
    [k('monopoli')],
    'media',
    120,
    [vs('carica', [2, 4, 5, 8, 10, 20, 25, 40, 50]), vs('flusso', [12, 18, 24, 30, 36, 48, 60, 72, 90, 120])],
    ['abs(carica)', 'abs(flusso)', 'abs(carica-flusso)', 'abs(flusso-2*carica)'],
    '0*carica',
    'risposta',
    'Una superficie chiusa racchiude \\({{carica}}\\) unità di carica elettrica, che producono \\({{flusso}}\\) unità di flusso elettrico. Quanto vale la carica magnetica racchiusa, secondo le osservazioni finora?',
    'Nessun monopolio magnetico è mai stato osservato, quindi la carica magnetica vale \\({{risposta}}\\) e il flusso magnetico si annulla.',
    format='\\({{valore}}\\)',
    distractors=[
        ('carica', 'Quella è la carica elettrica racchiusa.'),
        ('flusso', 'Quello è il flusso elettrico.'),
        ('carica*flusso', 'La carica magnetica resta nulla, perché i monopoli non sono mai stati osservati.'),
        ('flusso-carica', 'La carica magnetica resta nulla.'),
    ],
)

m(
    'pf35-corrente-spostamento',
    'corrente di spostamento',
    [k('corrente di spostamento')],
    'alta',
    130,
    [vs('cond', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30]), vs('spost', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20])],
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
    'In un condensatore con dielettrico imperfetto la corrente di conduzione che attraversa il dielettrico vale \\({{cond}}\\) milliampere e quella di spostamento \\({{spost}}\\). Quanto vale la corrente che arriva dai fili, secondo la legge di Ampère-Maxwell?',
    'Le due correnti si sommano: \\({{cond}}+{{spost}}={{risposta}}\\) milliampere, pari alla corrente nei fili, e la corrente di spostamento chiude il circuito fra le armature.',
    format='\\({{valore}}\\ \\mathrm{mA}\\)',
    distractors=[
        ('cond-spost', 'Le due correnti si sommano nella legge di Ampère-Maxwell.'),
        ('cond', 'Anche la corrente di spostamento entra nel conto.'),
        ('spost', 'Anche la corrente di conduzione entra nel conto.'),
        ('cond*spost', 'Le due correnti si sommano.'),
    ],
)

m(
    'pf35-maxwell',
    'equazioni di Maxwell',
    [k('equazioni di Maxwell')],
    'media',
    120,
    [
        vs('nodi', [100, 120, 150, 200, 250, 300, 400, 500, 600, 800, 1000, 1200, 1500, 2000, 2500, 3000]),
        vs('sorgenti', [2, 3, 4, 5, 6, 8, 10, 12]),
    ],
    ['abs(nodi)', 'abs(sorgenti)'],
    '6*nodi',
    'risposta/6-nodi',
    'Un programma risolve le equazioni di Maxwell su una griglia di \\({{nodi}}\\) punti, con \\({{sorgenti}}\\) sorgenti. In ogni punto conserva tutte le componenti del campo elettrico e di quello magnetico. Quanti numeri conserva in tutto?',
    'In ogni punto dello spazio i due campi portano tre componenti ciascuno: \\(6\\cdot{{nodi}}={{risposta}}\\) numeri, legati dalle quattro equazioni.',
    format='\\({{valore}}\\) numeri',
    distractors=[
        ('3*nodi', 'I campi sono due, ciascuno con tre componenti.'),
        ('2*nodi', 'Ciascun campo è un vettore dello spazio e porta tre componenti.'),
        ('4*nodi', 'Quattro è il numero delle equazioni, mentre le componenti dei due campi sono sei.'),
        ('6*nodi+sorgenti', 'Le sorgenti non aggiungono componenti ai campi.'),
    ],
)

m(
    'pf35-velocita-luce',
    'velocità della luce dalle costanti',
    [k('velocità della luce')],
    'alta',
    130,
    [
        vs(
            'prodotto',
            [
                1,
                4,
                9,
                16,
                25,
                36,
                49,
                64,
                81,
                100,
                121,
                144,
                169,
                196,
                225,
                256,
                289,
                324,
                361,
                400,
                441,
                484,
                529,
                576,
                625,
                676,
                729,
                784,
                841,
                900,
                1024,
                1156,
                1296,
                1444,
                1600,
            ],
        )
    ],
    [
        'abs(prodotto)',
        'max(0,1-abs(prodotto-round(sqrt(prodotto))*round(sqrt(prodotto))))',
        'abs(sqrt(prodotto)-prodotto)',
        'abs(sqrt(prodotto)-1)',
        'abs(prodotto-1)',
    ],
    'sqrt(prodotto)',
    'risposta*risposta-prodotto',
    'In certe unità l’inverso del prodotto fra permeabilità e permittività vale \\({{prodotto}}\\). Quanto vale la velocità della luce, nelle stesse unità?',
    'Le equazioni di Maxwell danno \\(c=1/\\sqrt{\\mu_0\\varepsilon_0}\\), cioè la radice di quel valore: \\({{risposta}}\\) nelle unità scelte.',
    format='\\({{valore}}\\)',
    distractors=[
        ('prodotto', 'Il valore va estratto sotto radice.'),
        ('prodotto*2', 'Il valore va estratto sotto radice.'),
        ('sqrt(prodotto)*2', 'La radice si legge direttamente, senza fattori.'),
        ('prodotto*prodotto', 'Il valore va estratto sotto radice.'),
    ],
)

m(
    'pf35-momento-elettrone',
    'momento magnetico dell’elettrone',
    [k('momento magnetico dell')],
    'alta',
    130,
    [
        vs('magnetoni', [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16, 18, 20, 24, 25, 30]),
        vs('elettroni', [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16, 18, 20]),
    ],
    [
        'abs(magnetoni)',
        'abs(elettroni)',
        'abs(magnetoni-elettroni)',
        'abs(magnetoni*elettroni-magnetoni)',
        'abs(magnetoni*elettroni-elettroni)',
        'abs(elettroni-1)',
    ],
    'magnetoni*elettroni',
    'risposta-magnetoni*elettroni',
    'Un atomo ha \\({{elettroni}}\\) elettroni spaiati, ciascuno con momento magnetico di \\({{magnetoni}}\\) magnetoni di Bohr. Quanto vale il momento magnetico totale, in magnetoni?',
    'I momenti si sommano quando sono allineati: \\({{elettroni}}\\cdot{{magnetoni}}={{risposta}}\\) magnetoni di Bohr.',
    format='\\({{valore}}\\) magnetoni',
    distractors=[
        ('magnetoni', 'Quello è il momento di un solo elettrone.'),
        ('elettroni', 'Quello è il numero degli elettroni spaiati.'),
        ('magnetoni+elettroni', 'I momenti dei singoli elettroni si sommano.'),
        ('magnetoni*elettroni*2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf35-diamagnetismo',
    'diamagnetismo',
    [k('diamagnetismo')],
    'media',
    120,
    [
        vs(
            'b0',
            [
                100,
                120,
                125,
                150,
                200,
                240,
                250,
                300,
                375,
                400,
                500,
                600,
                625,
                750,
                800,
                1000,
                1200,
                1250,
                1500,
                2000,
                2500,
            ],
        ),
        vs('suscett', [1, 2, 4, 5, 8, 10, 16, 20, 25, 40, 50]),
    ],
    [
        'abs(b0)',
        'abs(suscett)',
        'max(0,1-abs(b0*suscett-round(b0*suscett/1000)*1000))',
        'max(0,b0-b0*suscett/1000)',
        'abs(b0-b0*suscett/1000-b0)',
        'abs(b0-b0*suscett/1000-suscett)',
    ],
    'b0-b0*suscett/1000',
    'risposta*1000-b0*1000+b0*suscett',
    'Un campo di \\({{b0}}\\) unità entra in un materiale diamagnetico con suscettività di \\({{suscett}}\\) millesimi in modulo. Quanto vale il campo dentro il materiale?',
    'Il diamagnetismo si oppone al campo applicato: resta \\({{risposta}}\\) unità, appena meno del campo esterno.',
    format='\\({{valore}}\\)',
    distractors=[
        ('b0', 'Il diamagnetismo indebolisce il campo, sia pure di poco.'),
        ('b0+b0*suscett/1000', 'Nel diamagnetismo la suscettività è negativa.'),
        ('b0*suscett/1000', 'Quella è la parte sottratta al campo.'),
        ('suscett', 'Quella è la suscettività, in millesimi.'),
    ],
)

m(
    'pf35-curie',
    'paramagnetismo e legge di Curie',
    [k('legge di Curie')],
    'alta',
    130,
    [
        vs(
            'm0',
            [
                120,
                180,
                240,
                300,
                360,
                420,
                480,
                540,
                600,
                720,
                840,
                900,
                1080,
                1200,
                1440,
                1800,
                2160,
                2400,
                3600,
                5040,
            ],
        ),
        vs('fat', [2, 3, 4, 5, 6, 7, 8, 9, 10, 12]),
    ],
    [
        'abs(m0)',
        'abs(fat)',
        'abs(fat-1)',
        'max(0,1-abs(m0-round(m0/fat)*fat))',
        'abs(m0/fat-m0)',
        'abs(m0/fat-fat)',
        'abs(m0/fat-m0*fat)',
    ],
    'm0/fat',
    'risposta*fat-m0',
    'Un materiale paramagnetico ha magnetizzazione \\({{m0}}\\) unità a una certa temperatura. Quanto vale a temperatura \\({{fat}}\\) volte maggiore, a parità di campo?',
    'La legge di Curie dà una magnetizzazione inversamente proporzionale alla temperatura: \\({{m0}}/{{fat}}={{risposta}}\\) unità.',
    format='\\({{valore}}\\)',
    distractors=[
        ('m0*fat', 'Scaldare il materiale ne abbassa la magnetizzazione.'),
        ('m0', 'La temperatura diversa cambia la magnetizzazione.'),
        ('m0/(fat*fat)', 'La legge di Curie va come l’inverso della sola temperatura.'),
        ('fat', 'Quello è il fattore di temperatura.'),
    ],
)

m(
    'pf35-ferromagnetismo',
    'ferromagnetismo e domini',
    [k('ferromagnetismo')],
    'media',
    120,
    [vs('b0', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30]), vs('mur', [100, 200, 500, 1000, 2000, 5000, 10000])],
    ['abs(b0)', 'abs(mur)', 'abs(mur-1)', 'abs(b0*mur-b0)', 'abs(b0*mur-mur)', 'abs(b0-1)'],
    'b0*mur',
    'risposta-b0*mur',
    'Un solenoide produce \\({{b0}}\\) millitesla nel vuoto e viene riempito di un ferromagnete con permeabilità relativa \\({{mur}}\\). Quanto vale il campo dentro?',
    'I domini si allineano e moltiplicano il campo: \\({{b0}}\\cdot{{mur}}={{risposta}}\\) millitesla.',
    format='\\({{valore}}\\ \\mathrm{mT}\\)',
    distractors=[
        ('b0+mur', 'La permeabilità relativa moltiplica il campo.'),
        ('b0', 'Il ferromagnete cambia il campo dentro il solenoide.'),
        ('mur', 'Quella è la permeabilità relativa, un numero puro.'),
        ('b0*mur*2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf35-isteresi',
    'isteresi e temperatura di Curie',
    [k('isteresi')],
    'alta',
    130,
    [vs('area', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), vs('cicli', [10, 20, 25, 50, 100, 200, 250, 500, 1000])],
    ['abs(area)', 'abs(cicli)', 'abs(area-cicli)', 'abs(area*cicli-area)', 'abs(area*cicli-cicli)', 'abs(area-1)'],
    'area*cicli',
    'risposta-area*cicli',
    'Un ciclo di isteresi racchiude \\({{area}}\\) millijoule per metro cubo e il materiale percorre \\({{cicli}}\\) cicli al secondo. Quanta potenza si dissipa, in millijoule al metro cubo per secondo?',
    'Ogni ciclo dissipa l’area racchiusa: \\({{area}}\\cdot{{cicli}}={{risposta}}\\) nelle unità scelte, e sopra la temperatura di Curie l’isteresi sparisce.',
    format='\\({{valore}}\\)',
    distractors=[
        ('area+cicli', 'Area del ciclo e frequenza si moltiplicano.'),
        ('area', 'Quella è l’area di un solo ciclo.'),
        ('cicli', 'Quello è il numero dei cicli al secondo.'),
        ('area*cicli/2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf35-paleomagnetismo',
    'paleomagnetismo',
    [k('paleomagnetismo')],
    'media',
    130,
    [
        vs('campioni', [100, 120, 150, 200, 240, 300, 400, 500, 600, 800, 1000]),
        vs('perc', [10, 20, 25, 40, 50, 60, 75, 80]),
    ],
    [
        'abs(campioni)',
        'abs(perc)',
        'abs(perc-100)',
        'max(0,1-abs(campioni*perc-round(campioni*perc/100)*100))',
        'abs(campioni*perc/100-campioni*(100-perc)/100)',
        'abs(campioni*perc/100-campioni)',
        'abs(campioni*perc/100-perc)',
    ],
    'campioni*perc/100',
    'risposta*100-campioni*perc',
    'Fra \\({{campioni}}\\) campioni di roccia il \\({{perc}}\\) per cento porta magnetizzazione invertita rispetto al campo attuale. Quanti sono?',
    'I campioni invertiti sono \\({{campioni}}\\cdot{{perc}}/100={{risposta}}\\), e la loro età ricostruisce la storia delle inversioni.',
    format='\\({{valore}}\\) campioni',
    distractors=[
        ('campioni*(100-perc)/100', 'Quelli sono i campioni con magnetizzazione concorde.'),
        ('campioni', 'Soltanto una parte dei campioni risulta invertita.'),
        ('perc', 'Quella è la percentuale.'),
        ('campioni*100/perc', 'La percentuale moltiplica il numero dei campioni.'),
    ],
)

m(
    'pf35-magnetismo-fossile',
    'magnetismo fossile dei pianeti',
    [k('magnetismo fossile')],
    'alta',
    140,
    [
        vs('residuo', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 25, 30, 40, 50, 60, 75, 100, 120, 150, 200]),
        vs('dim', [1, 2, 3, 4, 5, 6]),
    ],
    ['abs(residuo)', 'abs(dim)', 'abs(residuo-dim)', 'abs(residuo*pow(2,dim)-residuo)', 'abs(residuo*pow(2,dim)-dim)'],
    'residuo*pow(2,dim)',
    'risposta-residuo*pow(2,dim)',
    'Su un pianeta senza dinamo resta un magnetismo fossile di \\({{residuo}}\\) unità, dopo \\({{dim}}\\) tempi di dimezzamento dal suo valore iniziale. Quanto valeva all’inizio?',
    'Risalendo i dimezzamenti si trova \\({{residuo}}\\cdot2^{{dim}}={{risposta}}\\) unità: le rocce conservano il campo di quando si sono raffreddate.',
    format='\\({{valore}}\\)',
    distractors=[
        ('residuo', 'Quello è il valore residuo di oggi.'),
        ('residuo+dim', 'Il valore iniziale si ritrova raddoppiando a ogni tempo di dimezzamento.'),
        ('residuo*dim', 'Il calo è esponenziale, quindi ogni tempo dimezza il valore.'),
        ('dim', 'Quello è il numero dei dimezzamenti.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('physics-35')
