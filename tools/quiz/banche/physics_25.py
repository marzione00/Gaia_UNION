# Banca di physics-25 «Fisica quantistica» (2.2.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, vs

C = carta('physics-25')
k = lambda *p: cerca(C, *p)

B = Banca('physics-25', 49, 'Fisica', 'base', 'Fisica quantistica · modelli parametrici')
m = B.modello

m(
    'pf25-planck',
    'ipotesi di Planck',
    [k('Planck')],
    'media',
    110,
    [vs('freq', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50]), vs('n', [1, 2, 3, 4, 5, 6, 8, 10])],
    ['abs(freq)', 'abs(n)', 'abs(freq-n)', 'abs(freq*n-freq-n)', 'abs(n-1)', 'abs(freq*n-2*freq)'],
    'freq*n',
    'risposta-freq*n',
    'Un oscillatore scambia energia in quanti pari alla frequenza \\({{freq}}\\), in unità dove la costante di Planck vale uno. Quanta energia porta uno scambio di \\({{n}}\\) quanti?',
    'L’ipotesi di Planck dà energie multiple del quanto: \\({{n}}\\cdot{{freq}}={{risposta}}\\) nelle stesse unità.',
    format='\\({{valore}}\\)',
    distractors=[
        ('freq+n', 'Il numero dei quanti moltiplica l’energia del singolo quanto.'),
        ('freq', 'Quella è l’energia di un solo quanto.'),
        ('n', 'Quello è il numero dei quanti.'),
        ('freq*n*2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf25-fotoelettrico',
    'effetto fotoelettrico',
    [k('fotoelettrico')],
    'media',
    120,
    [
        vs('fotone', [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 20, 22, 24, 25, 30]),
        vs('lavoro', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12]),
    ],
    ['abs(fotone)', 'abs(lavoro)', 'max(0,fotone-lavoro)', 'abs(fotone-2*lavoro)', 'abs(fotone-lavoro-lavoro)'],
    'fotone-lavoro',
    'risposta-fotone+lavoro',
    'Un fotone da \\({{fotone}}\\) elettronvolt colpisce un metallo con lavoro di estrazione \\({{lavoro}}\\) elettronvolt. Quanta energia cinetica massima porta l’elettrone emesso?',
    'L’equazione di Einstein dà \\(K=h f-W={{fotone}}-{{lavoro}}={{risposta}}\\) elettronvolt: sotto la soglia nessun elettrone esce, per quanto intensa sia la luce.',
    format='\\({{valore}}\\ \\mathrm{eV}\\)',
    distractors=[
        ('fotone+lavoro', 'Il lavoro di estrazione va sottratto all’energia del fotone.'),
        ('fotone', 'Una parte dell’energia serve a strappare l’elettrone.'),
        ('lavoro', 'Quello è il lavoro di estrazione, in elettronvolt.'),
        ('fotone*lavoro', 'Le due energie si sottraggono.'),
    ],
)

m(
    'pf25-energia-fotone',
    'energia e quantità di moto del fotone',
    [k('quantità di moto del fotone')],
    'media',
    110,
    [vs('lam', [2, 4, 5, 8, 10, 20, 31, 40, 62, 124, 155, 248, 310, 496, 620]), vs('hc', [1240, 2480, 3720, 4960])],
    [
        'abs(lam)',
        'abs(hc)',
        'max(0,1-abs(hc-round(hc/lam)*lam))',
        'abs(hc/lam-hc)',
        'abs(hc/lam-lam)',
        'abs(hc/lam-hc*lam)',
        'abs(hc/lam-1)',
    ],
    'hc/lam',
    'risposta*lam-hc',
    'Un fotone ha lunghezza d’onda \\({{lam}}\\) nanometri, con il prodotto fra costante di Planck e velocità della luce pari a \\({{hc}}\\) elettronvolt per nanometro. Quanta energia porta?',
    'L’energia vale \\(E=hc/\\lambda={{hc}}/{{lam}}={{risposta}}\\) elettronvolt, e la quantità di moto vale quell’energia divisa per la velocità della luce.',
    format='\\({{valore}}\\ \\mathrm{eV}\\)',
    distractors=[
        ('hc*lam', 'Il prodotto va diviso per la lunghezza d’onda.'),
        ('lam', 'Quella è la lunghezza d’onda, in nanometri.'),
        ('hc', 'Quello è il prodotto fra costante di Planck e velocità della luce.'),
        ('hc/lam*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf25-compton',
    'effetto Compton',
    [k('Compton')],
    'alta',
    130,
    [vs('lam0', [10, 12, 15, 20, 24, 25, 30, 40, 50, 60, 75, 100]), vs('spost', [1, 2, 3, 4, 5, 6, 8, 10])],
    ['abs(lam0)', 'abs(spost)', 'abs(lam0-spost)', 'abs(lam0+spost-lam0)', 'abs(lam0-2*spost)'],
    'lam0+spost',
    'risposta-lam0-spost',
    'Un fotone di lunghezza d’onda \\({{lam0}}\\) picometri diffonde su un elettrone e la sua lunghezza d’onda cresce di \\({{spost}}\\) picometri. Quanto vale la lunghezza d’onda dopo l’urto?',
    'Nell’effetto Compton il fotone cede energia e la sua lunghezza d’onda cresce: \\({{lam0}}+{{spost}}={{risposta}}\\) picometri.',
    format='\\({{valore}}\\ \\mathrm{pm}\\)',
    distractors=[
        ('lam0-spost', 'Il fotone cede energia, quindi la lunghezza d’onda cresce.'),
        ('lam0', 'L’urto cambia la lunghezza d’onda del fotone.'),
        ('spost', 'Quello è lo spostamento, in picometri.'),
        ('lam0*spost', 'Lo spostamento si somma alla lunghezza d’onda.'),
    ],
)

m(
    'pf25-spettri',
    'spettri atomici e livelli d’energia',
    [k('spettri atomici')],
    'media',
    120,
    [
        vs('e2', [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 20, 22, 24, 25, 30]),
        vs('e1', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]),
    ],
    ['abs(e2)', 'abs(e1)', 'max(0,e2-e1)', 'abs(e2-2*e1)', 'abs(e2-e1-e1)'],
    'e2-e1',
    'risposta-e2+e1',
    'Un atomo passa da un livello a \\({{e2}}\\) elettronvolt a uno a \\({{e1}}\\). Quanta energia porta il fotone emesso?',
    'Il fotone porta la differenza fra i livelli: \\({{e2}}-{{e1}}={{risposta}}\\) elettronvolt, e lo spettro risulta a righe invece che continuo.',
    format='\\({{valore}}\\ \\mathrm{eV}\\)',
    distractors=[
        ('e2+e1', 'Il fotone porta la differenza fra i due livelli.'),
        ('e2', 'Anche il livello di arrivo entra nel conto.'),
        ('e1', 'Anche il livello di partenza entra nel conto.'),
        ('e2*e1', 'I livelli si sottraggono.'),
    ],
)

m(
    'pf25-bohr',
    'modello di Bohr',
    [k('Bohr')],
    'alta',
    130,
    [vs('e0', [144, 360, 576, 720, 900, 1440, 1800, 2880, 3600, 5040, 7200]), vs('n', [2, 3, 4, 5, 6])],
    [
        'abs(e0)',
        'abs(n)',
        'abs(n-1)',
        'max(0,1-abs(e0-round(e0/(n*n))*n*n))',
        'abs(e0/(n*n)-e0/n)',
        'abs(e0/(n*n)-e0)',
        'abs(e0/(n*n)-n)',
    ],
    '0-e0/(n*n)',
    'risposta*n*n+e0',
    'Nel modello di Bohr il livello fondamentale sta a \\(-{{e0}}\\) decimi di elettronvolt. A quanto sta il livello di numero quantico \\({{n}}\\)?',
    'I livelli vanno come l’inverso del quadrato del numero quantico: \\(-{{e0}}/{{n}}^2={{risposta}}\\) decimi di elettronvolt.',
    format='\\({{valore}}\\) decimi di eV',
    distractors=[
        ('0-e0/n', 'Il numero quantico entra al quadrato.'),
        ('0-e0', 'Quello è il livello fondamentale.'),
        ('e0/(n*n)', 'I livelli legati restano negativi.'),
        ('0-e0*n*n', 'I livelli salgono verso zero al crescere del numero quantico.'),
    ],
)

m(
    'pf25-de-broglie',
    'onde di materia di de Broglie',
    [k('de Broglie')],
    'media',
    120,
    [vs('h', [600, 1200, 2400, 3600, 4800, 7200]), vs('p', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30])],
    ['abs(h)', 'abs(p)', 'max(0,1-abs(h-round(h/p)*p))', 'abs(h/p-h)', 'abs(h/p-p)', 'abs(h/p-h*p)', 'abs(h/p-1)'],
    'h/p',
    'risposta*p-h',
    'Una particella ha quantità di moto \\({{p}}\\) unità, con la costante di Planck pari a \\({{h}}\\) nelle stesse unità. Quanto vale la sua lunghezza d’onda di de Broglie?',
    'La relazione di de Broglie dà \\(\\lambda=h/p={{h}}/{{p}}={{risposta}}\\): più la particella è veloce, più l’onda è corta.',
    format='\\({{valore}}\\)',
    distractors=[
        ('h*p', 'Costante di Planck e quantità di moto si dividono.'),
        ('p', 'Quella è la quantità di moto.'),
        ('h', 'Quella è la costante di Planck.'),
        ('h/p*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf25-indeterminazione',
    'principio di indeterminazione',
    [k('indeterminazione')],
    'alta',
    130,
    [
        vs('hbar', [100, 200, 400, 500, 800, 1000, 2000, 2500, 4000, 5000, 10000]),
        vs('dx', [2, 4, 5, 8, 10, 20, 25, 40, 50, 100, 125, 200, 250]),
    ],
    [
        'abs(hbar)',
        'abs(dx)',
        'max(0,1-abs(hbar-round(hbar/(2*dx))*2*dx))',
        'abs(hbar/(2*dx)-hbar/dx)',
        'abs(hbar/(2*dx)-hbar)',
        'abs(hbar/(2*dx)-dx)',
    ],
    'hbar/(2*dx)',
    'risposta*2*dx-hbar',
    'Una particella è localizzata entro \\({{dx}}\\) unità di lunghezza, con la costante di Planck ridotta pari a \\({{hbar}}\\). Quanto vale almeno l’indeterminazione sulla quantità di moto?',
    'Il principio di indeterminazione dà \\(\\Delta p\\ge\\hbar/(2\\Delta x)={{hbar}}/(2\\cdot{{dx}})={{risposta}}\\): stringere la posizione allarga la quantità di moto.',
    format='\\({{valore}}\\)',
    distractors=[
        ('hbar/dx', 'Nella disuguaglianza compare un fattore due al denominatore.'),
        ('hbar*dx', 'La lunghezza sta al denominatore.'),
        ('dx', 'Quella è l’indeterminazione sulla posizione.'),
        ('hbar', 'Quella è la costante di Planck ridotta.'),
    ],
)

m(
    'pf25-funzione-onda',
    'funzione d’onda e probabilità',
    [k('funzione d')],
    'media',
    120,
    [vs('amp', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), vs('vol', [2, 3, 4, 5, 6, 8, 10])],
    ['abs(amp)', 'abs(vol)', 'abs(amp-vol)', 'abs(amp*amp*vol-amp*vol)', 'abs(amp*amp*vol-amp*amp)', 'abs(vol-1)'],
    'amp*amp*vol',
    'risposta-amp*amp*vol',
    'In una regione la funzione d’onda ha modulo \\({{amp}}\\) nelle unità scelte, su un volume di \\({{vol}}\\) unità. Quanto vale la probabilità relativa di trovarvi la particella?',
    'La probabilità segue il modulo quadro: \\({{amp}}^2\\cdot{{vol}}={{risposta}}\\) nelle unità scelte.',
    format='\\({{valore}}\\)',
    distractors=[
        ('amp*vol', 'Il modulo della funzione d’onda entra al quadrato.'),
        ('amp*amp', 'Anche il volume della regione entra nel conto.'),
        ('amp', 'Quello è il modulo della funzione d’onda.'),
        ('vol', 'Quello è il volume della regione.'),
    ],
)

m(
    'pf25-schrodinger',
    'equazione di Schrödinger e stati stazionari',
    [k('Schrödinger')],
    'alta',
    130,
    [vs('cin', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30]), vs('pot', [1, 2, 3, 4, 5, 6, 8, 10, 12])],
    ['abs(cin)', 'abs(pot)', 'abs(cin-pot)', 'abs(cin+pot-cin)', 'abs(cin+pot-pot)', 'abs(cin-2*pot)'],
    'cin+pot',
    'risposta-cin-pot',
    'In uno stato stazionario il valor medio dell’energia cinetica vale \\({{cin}}\\) elettronvolt e quello dell’energia potenziale \\({{pot}}\\). Quanto vale l’autovalore dell’energia?',
    'L’equazione di Schrödinger stazionaria dà un’energia totale definita: \\({{cin}}+{{pot}}={{risposta}}\\) elettronvolt, costante nel tempo.',
    format='\\({{valore}}\\ \\mathrm{eV}\\)',
    distractors=[
        ('cin-pot', 'Le due parti si sommano nell’energia totale.'),
        ('cin', 'Anche l’energia potenziale entra nel totale.'),
        ('pot', 'Anche l’energia cinetica entra nel totale.'),
        ('cin*pot', 'Le due parti si sommano.'),
    ],
)

m(
    'pf25-buca',
    'buca di potenziale e quantizzazione',
    [k('buca di potenziale')],
    'alta',
    130,
    [vs('e1', [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16, 18, 20, 24, 25, 30]), vs('n', [2, 3, 4, 5, 6, 7, 8])],
    ['abs(e1)', 'abs(n)', 'abs(n-1)', 'abs(e1*n*n-e1*n)', 'abs(e1*n*n-e1)', 'abs(e1-1)'],
    'e1*n*n',
    'risposta-e1*n*n',
    'In una buca infinita il livello fondamentale vale \\({{e1}}\\) elettronvolt. Quanto vale il livello di numero quantico \\({{n}}\\)?',
    'I livelli della buca infinita vanno con il quadrato: \\({{e1}}\\cdot{{n}}^2={{risposta}}\\) elettronvolt.',
    format='\\({{valore}}\\ \\mathrm{eV}\\)',
    distractors=[
        ('e1*n', 'Il numero quantico entra al quadrato.'),
        ('e1', 'Quello è il livello fondamentale.'),
        ('e1+n*n', 'Il livello fondamentale moltiplica il quadrato del numero quantico.'),
        ('n*n', 'Anche il livello fondamentale entra nel conto.'),
    ],
)

m(
    'pf25-tunnel',
    'effetto tunnel',
    [k('tunnel')],
    'alta',
    140,
    [
        vs(
            't0',
            [
                1024,
                2048,
                4096,
                8192,
                16384,
                32768,
                65536,
                960,
                1920,
                3840,
                7680,
                15360,
                30720,
                61440,
                2400,
                4800,
                9600,
                19200,
                38400,
                76800,
            ],
        ),
        vs('raddoppi', [1, 2, 3, 4, 5]),
    ],
    [
        'abs(t0)',
        'abs(raddoppi)',
        'max(0,1-abs(t0-round(t0/pow(2,raddoppi))*pow(2,raddoppi)))',
        'abs(t0/pow(2,raddoppi)-t0)',
        'abs(t0/pow(2,raddoppi)-t0/raddoppi)',
        'abs(t0/pow(2,raddoppi)-raddoppi)',
    ],
    't0/pow(2,raddoppi)',
    'risposta*pow(2,raddoppi)-t0',
    'Una barriera lascia passare una frazione di \\({{t0}}\\) milionesimi delle particelle, e ogni passo di allargamento dimezza quella frazione. Quanto resta dopo \\({{raddoppi}}\\) passi?',
    'La probabilità di tunnel cala in modo esponenziale con la larghezza: \\({{t0}}/2^{{raddoppi}}={{risposta}}\\) milionesimi.',
    format='\\({{valore}}\\) milionesimi',
    distractors=[
        ('t0/raddoppi', 'Il calo è esponenziale, quindi ogni passo dimezza il valore precedente.'),
        ('t0', 'Allargare la barriera riduce il passaggio.'),
        ('t0*pow(2,raddoppi)', 'Allargare la barriera riduce il passaggio.'),
        ('raddoppi', 'Quello è il numero dei passi.'),
    ],
)

m(
    'pf25-oscillatore',
    'oscillatore armonico quantistico',
    [k('oscillatore armonico')],
    'alta',
    130,
    [vs('quanto', [2, 4, 6, 8, 10, 12, 16, 20, 24, 30, 40, 50]), vs('n', [0, 1, 2, 3, 4, 5, 6])],
    [
        'abs(quanto)',
        'abs(quanto-2)',
        'max(0,1-abs(quanto-round(quanto/2)*2))',
        'abs(quanto*(2*n+1)/2-quanto*n)',
        'abs(quanto*(2*n+1)/2-quanto/2)',
        'abs(quanto*(2*n+1)/2-quanto*n-quanto)',
    ],
    'quanto*(2*n+1)/2',
    'risposta*2-quanto*(2*n+1)',
    'Un oscillatore armonico quantistico ha quanto di energia \\({{quanto}}\\) millielettronvolt. Quanto vale il livello di numero \\({{n}}\\)?',
    'I livelli valgono \\((n+1/2)\\hbar\\omega\\), quindi \\(({{n}}+1/2)\\cdot{{quanto}}={{risposta}}\\) millielettronvolt: anche lo stato fondamentale porta mezzo quanto.',
    format='\\({{valore}}\\ \\mathrm{meV}\\)',
    distractors=[
        ('quanto*n', 'Lo stato fondamentale porta mezzo quanto di energia.'),
        ('quanto/2', 'Quello è il livello fondamentale.'),
        ('quanto*n+quanto', 'Il termine aggiuntivo vale mezzo quanto.'),
        ('quanto', 'Quello è il quanto di energia.'),
    ],
)

m(
    'pf25-idrogeno',
    'atomo di idrogeno e numeri quantici',
    [k('idrogeno')],
    'alta',
    130,
    [vs('n', [1, 2, 3, 4, 5, 6, 7, 8]), vs('carica', [1, 2, 3, 4, 6, 8])],
    ['abs(n)', 'abs(carica)', 'abs(n-carica)', 'abs(n*n-2*n)', 'abs(n*n-carica)', 'abs(n-1)'],
    'n*n',
    'risposta-n*n',
    'Nel livello di numero quantico principale \\({{n}}\\) di un atomo con carica nucleare \\({{carica}}\\), quanti stati orbitali distinti esistono, contando i valori del numero quantico azimutale e di quello magnetico?',
    'Gli stati orbitali di un livello sono \\(n^2={{n}}^2={{risposta}}\\), e lo spin li raddoppia.',
    format='\\({{valore}}\\) stati',
    distractors=[
        ('n', 'Quello è il numero quantico principale.'),
        ('n*n*2', 'Quello è il conto con lo spin già incluso.'),
        ('carica', 'Quella è la carica nucleare.'),
        ('n*carica', 'Il conto degli stati orbitali dipende dal solo numero quantico principale.'),
    ],
)

m(
    'pf25-spin',
    'spin e principio di esclusione',
    [k('esclusione')],
    'media',
    120,
    [vs('n', [1, 2, 3, 4, 5, 6, 7, 8]), vs('elettroni', [2, 8, 18, 32, 50, 72])],
    ['abs(n)', 'abs(elettroni)', 'abs(n*n*2-elettroni)', 'abs(n*n*2-n*n)', 'abs(n-1)'],
    'n*n*2',
    'risposta-2*n*n',
    'Quanti elettroni ospita al massimo il livello di numero quantico principale \\({{n}}\\), secondo il principio di esclusione?',
    'Gli stati orbitali sono \\(n^2\\) e lo spin li raddoppia: \\(2\\cdot{{n}}^2={{risposta}}\\) elettroni al massimo.',
    format='\\({{valore}}\\) elettroni',
    distractors=[
        ('n*n', 'Lo spin raddoppia il conto degli stati orbitali.'),
        ('n*2', 'Gli stati orbitali vanno come il quadrato del numero quantico principale.'),
        ('elettroni', 'Quello è un altro dato del problema.'),
        ('n*n*4', 'Lo spin raddoppia, senza quadruplicare.'),
    ],
)

m(
    'pf25-bande',
    'bande nei solidi',
    [k('bande nei solidi')],
    'media',
    120,
    [vs('gap10', [10, 16, 20, 25, 31, 40, 50, 62, 80, 100, 124, 155, 200, 248]), vs('spessore', [1, 2, 5, 10, 20, 50])],
    [
        'abs(gap10)',
        'abs(spessore)',
        'max(0,1-abs(12400-round(12400/gap10)*gap10))',
        'abs(12400/gap10-gap10)',
        'abs(12400/gap10-spessore)',
        'abs(12400/gap10-1)',
    ],
    '12400/gap10',
    'risposta*gap10-12400',
    'Un film semiconduttore spesso \\({{spessore}}\\) micrometri ha banda proibita di \\({{gap10/10|1}}\\) elettronvolt, con il prodotto fra costante di Planck e velocità della luce pari a 1240 elettronvolt per nanometro. Quale lunghezza d’onda massima riesce ad assorbire?',
    'La soglia sta dove il fotone porta l’energia della banda proibita: \\(1240/{{gap10/10|1}}={{risposta}}\\) nanometri.',
    format='\\({{valore}}\\ \\mathrm{nm}\\)',
    distractors=[
        ('gap10', 'Quella è la banda proibita, in decimi di elettronvolt.'),
        ('12400/gap10*2', 'Il rapporto si legge direttamente, senza fattori.'),
        ('gap10*spessore', 'La lunghezza d’onda nasce dal rapporto fra il prodotto di Planck e la banda proibita.'),
        ('spessore', 'Quello è lo spessore del film, in micrometri.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('physics-25')
