# Banca di physics-37 «Atomi, righe spettrali e laser» (2.2.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, vs

C = carta('physics-37')
k = lambda *p: cerca(C, *p)

B = Banca('physics-37', 61, 'Fisica', 'base', 'Atomi, righe spettrali e laser · modelli parametrici')
m = B.modello

m(
    'pf37-de-broglie',
    'onde di materia e diffrazione degli elettroni',
    [k('onde di materia')],
    'media',
    120,
    [vs('h', [600, 1200, 1800, 2400, 3600, 4800, 7200]), vs('p', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30, 40, 50])],
    ['abs(h)', 'abs(p)', 'max(0,1-abs(h-round(h/p)*p))', 'abs(h/p-h)', 'abs(h/p-p)', 'abs(h/p-h*p)', 'abs(h/p-1)'],
    'h/p',
    'risposta*p-h',
    'Un elettrone ha quantità di moto \\({{p}}\\) unità e la costante di Planck vale \\({{h}}\\) nelle stesse unità. Quanto vale la sua lunghezza d’onda di de Broglie?',
    'La relazione di de Broglie dà \\(\\lambda=h/p={{h}}/{{p}}={{risposta}}\\): su questa lunghezza gli elettroni diffrangono come le onde.',
    format='\\({{valore}}\\)',
    distractors=[
        ('h*p', 'Costante di Planck e quantità di moto si dividono.'),
        ('p', 'Quella è la quantità di moto.'),
        ('h', 'Quella è la costante di Planck.'),
        ('h/p*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf37-larghezza-righe',
    'indeterminazione e larghezza delle righe',
    [k('larghezza delle righe')],
    'alta',
    130,
    [
        vs('hbar', [100, 200, 400, 500, 800, 1000, 2000, 2500, 4000, 5000]),
        vs('vita', [2, 4, 5, 8, 10, 20, 25, 40, 50, 100, 125, 200]),
    ],
    [
        'abs(hbar)',
        'abs(vita)',
        'max(0,1-abs(hbar-round(hbar/vita)*vita))',
        'abs(hbar/vita-hbar)',
        'abs(hbar/vita-vita)',
        'abs(hbar/vita-hbar*vita)',
        'abs(hbar/vita-1)',
    ],
    'hbar/vita',
    'risposta*vita-hbar',
    'Un livello eccitato vive \\({{vita}}\\) unità di tempo e la costante di Planck ridotta vale \\({{hbar}}\\) nelle stesse unità. Quanto vale almeno la larghezza in energia della riga?',
    'L’indeterminazione lega vita media e larghezza: \\(\\Delta E\\approx\\hbar/\\tau={{hbar}}/{{vita}}={{risposta}}\\): i livelli di lunga vita danno righe strette.',
    format='\\({{valore}}\\)',
    distractors=[
        ('hbar*vita', 'Costante e vita media si dividono.'),
        ('vita', 'Quella è la vita media del livello.'),
        ('hbar', 'Quella è la costante di Planck ridotta.'),
        ('hbar/vita*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf37-buca',
    'particella in una buca e punti quantici',
    [k('buca')],
    'alta',
    130,
    [vs('e1', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 25, 30, 40, 50]), vs('n', [2, 3, 4, 5, 6, 7, 8])],
    ['abs(e1)', 'abs(n)', 'abs(n-1)', 'abs(e1*n*n-e1*n)', 'abs(e1*n*n-e1)', 'abs(e1-1)'],
    'e1*n*n',
    'risposta-e1*n*n',
    'Un punto quantico si comporta come una buca infinita con livello fondamentale di \\({{e1}}\\) millielettronvolt. Quanto vale il livello di numero \\({{n}}\\)?',
    'I livelli vanno con il quadrato: \\({{e1}}\\cdot{{n}}^2={{risposta}}\\) millielettronvolt, e stringere il punto quantico li allontana.',
    format='\\({{valore}}\\ \\mathrm{meV}\\)',
    distractors=[
        ('e1*n', 'Il numero quantico entra al quadrato.'),
        ('e1', 'Quello è il livello fondamentale.'),
        ('e1+n*n', 'Il livello fondamentale moltiplica il quadrato del numero quantico.'),
        ('n*n', 'Anche il livello fondamentale entra nel conto.'),
    ],
)

m(
    'pf37-idrogeno',
    'livelli dell’atomo di idrogeno',
    [k('livelli dell')],
    'alta',
    130,
    [
        vs(
            'e0',
            [
                144,
                360,
                576,
                720,
                900,
                1260,
                1440,
                1800,
                2160,
                2520,
                2880,
                3600,
                4320,
                5040,
                5760,
                7200,
                8640,
                10080,
                12600,
                14400,
            ],
        ),
        vs('n', [2, 3, 4, 5, 6, 7]),
    ],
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
    'Nell’idrogeno il livello fondamentale sta a \\(-{{e0}}\\) centesimi di elettronvolt. A quanto sta il livello di numero quantico \\({{n}}\\)?',
    'I livelli vanno come l’inverso del quadrato: \\(-{{e0}}/{{n}}^2={{risposta}}\\) centesimi di elettronvolt, sempre più vicini a zero al crescere di \\(n\\).',
    format='\\({{valore}}\\) centesimi di eV',
    distractors=[
        ('0-e0/n', 'Il numero quantico entra al quadrato.'),
        ('0-e0', 'Quello è il livello fondamentale.'),
        ('e0/(n*n)', 'I livelli legati restano negativi.'),
        ('0-e0*n*n', 'I livelli salgono verso zero al crescere del numero quantico.'),
    ],
)

m(
    'pf37-rydberg',
    'serie spettrali e formula di Rydberg',
    [k('Rydberg')],
    'alta',
    140,
    [
        vs(
            'e0',
            [
                144,
                360,
                576,
                720,
                900,
                1260,
                1440,
                1800,
                2160,
                2520,
                2880,
                3600,
                4320,
                5040,
                5760,
                7200,
                8640,
                10080,
                12600,
                14400,
            ],
        ),
        vs('n', [2, 3, 4, 5, 6, 7]),
    ],
    [
        'abs(e0)',
        'abs(n)',
        'abs(n-1)',
        'max(0,1-abs(e0-round(e0/(n*n))*n*n))',
        'abs(e0-e0/(n*n)-e0)',
        'abs(e0-e0/(n*n)-e0/(n*n))',
    ],
    'e0-e0/(n*n)',
    'risposta*n*n-e0*n*n+e0',
    'Un elettrone dell’idrogeno scende dal livello \\({{n}}\\) al fondamentale, che sta a \\(-{{e0}}\\) centesimi di elettronvolt. Quanta energia porta il fotone emesso?',
    'La formula di Rydberg dà la differenza fra i livelli: \\({{e0}}-{{e0}}/{{n}}^2={{risposta}}\\) centesimi di elettronvolt, e le righe formano le serie spettrali.',
    format='\\({{valore}}\\) centesimi di eV',
    distractors=[
        ('e0', 'Il livello di partenza resta sopra il fondamentale.'),
        ('e0/(n*n)', 'Quello è il modulo del livello di partenza.'),
        ('e0+e0/(n*n)', 'Il fotone porta la differenza fra i due livelli.'),
        ('e0*n*n', 'Il numero quantico sta al denominatore.'),
    ],
)

m(
    'pf37-esclusione',
    'principio di esclusione e tavola periodica',
    [k('esclusione')],
    'media',
    120,
    [vs('n', [1, 2, 3, 4, 5, 6, 7, 8]), vs('gruppo', [1, 2, 13, 14, 15, 16, 17, 18])],
    ['abs(n)', 'abs(gruppo)', 'abs(n*n*2-gruppo)', 'abs(n*n*2-n*n)', 'abs(n-1)'],
    'n*n*2',
    'risposta-2*n*n',
    'Un elemento del gruppo \\({{gruppo}}\\) ha elettroni fino al livello \\({{n}}\\). Quanti elettroni ospita al massimo quel livello?',
    'Gli stati orbitali sono \\(n^2\\) e lo spin li raddoppia: \\(2\\cdot{{n}}^2={{risposta}}\\) elettroni, da cui nasce la struttura della tavola periodica.',
    format='\\({{valore}}\\) elettroni',
    distractors=[
        ('n*n', 'Lo spin raddoppia il conto degli stati orbitali.'),
        ('n*2', 'Gli stati orbitali vanno come il quadrato del numero quantico.'),
        ('gruppo', 'Quello è il gruppo nella tavola periodica.'),
        ('n*n*4', 'Lo spin raddoppia, senza quadruplicare.'),
    ],
)

m(
    'pf37-zeeman',
    'effetto Zeeman',
    [k('Zeeman')],
    'alta',
    130,
    [vs('campo', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30]), vs('fattore', [2, 3, 4, 5, 6, 8, 10, 12])],
    [
        'abs(campo)',
        'abs(fattore)',
        'abs(campo-fattore)',
        'abs(campo*fattore-campo)',
        'abs(campo*fattore-fattore)',
        'abs(fattore-1)',
    ],
    'campo*fattore',
    'risposta-campo*fattore',
    'Un campo di \\({{campo}}\\) unità separa i livelli con un fattore di proporzionalità \\({{fattore}}\\). Di quanto si separano le righe, nelle stesse unità?',
    'L’effetto Zeeman separa le righe in proporzione al campo: \\({{campo}}\\cdot{{fattore}}={{risposta}}\\) nelle unità scelte, e misurando la separazione si risale al campo delle stelle.',
    format='\\({{valore}}\\)',
    distractors=[
        ('campo+fattore', 'Campo e fattore si moltiplicano.'),
        ('campo', 'Quello è il campo magnetico.'),
        ('fattore', 'Quello è il fattore di proporzionalità.'),
        ('campo*fattore/2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf37-moseley',
    'raggi X e legge di Moseley',
    [k('Moseley')],
    'alta',
    140,
    [vs('e0', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), vs('z', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 26, 29, 30])],
    ['abs(e0)', 'abs(z)', 'abs(z-1)', 'abs(e0*(z-1)*(z-1)-e0*z*z)', 'abs(e0*(z-1)*(z-1)-e0)', 'abs(e0-1)'],
    'e0*(z-1)*(z-1)',
    'risposta-e0*(z-1)*(z-1)',
    'La legge di Moseley lega l’energia dei raggi X caratteristici al quadrato del numero atomico ridotto di uno. Con costante \\({{e0}}\\) unità e numero atomico \\({{z}}\\), quanta energia hanno i raggi X?',
    'La legge dà \\(E=e_0(Z-1)^2={{e0}}\\cdot({{z}}-1)^2={{risposta}}\\) unità, e proprio questa regolarità ordinò la tavola periodica per numero atomico.',
    format='\\({{valore}}\\)',
    distractors=[
        ('e0*z*z', 'La legge di Moseley usa il numero atomico ridotto di uno, per via della schermatura.'),
        ('e0*z', 'Il numero atomico entra al quadrato.'),
        ('e0', 'Quella è la costante della legge.'),
        ('z', 'Quello è il numero atomico.'),
    ],
)

m(
    'pf37-laser',
    'emissione stimolata e laser',
    [k('emissione stimolata')],
    'alta',
    130,
    [vs('fotoni', [2, 4, 5, 8, 10, 20, 25, 40, 50, 100]), vs('passaggi', [2, 3, 4, 5, 6, 8, 10])],
    ['abs(fotoni)', 'abs(passaggi)', 'abs(fotoni-passaggi)', 'abs(fotoni*pow(2,passaggi)-fotoni)', 'abs(passaggi-1)'],
    'fotoni*pow(2,passaggi)',
    'risposta-fotoni*pow(2,passaggi)',
    'In una cavità laser ogni passaggio raddoppia i fotoni, partendo da \\({{fotoni}}\\). Quanti fotoni restano dopo \\({{passaggi}}\\) passaggi, senza perdite?',
    'L’emissione stimolata moltiplica i fotoni a ogni passaggio: \\({{fotoni}}\\cdot2^{{passaggi}}={{risposta}}\\) fotoni.',
    format='\\({{valore}}\\) fotoni',
    distractors=[
        ('fotoni*passaggi', 'La crescita è esponenziale, perché ogni fotone ne stimola un altro.'),
        ('fotoni', 'Quello è il numero di partenza.'),
        ('passaggi', 'Quello è il numero dei passaggi.'),
        ('fotoni*pow(2,passaggi)*2', 'Il raddoppio è già contato a ogni passaggio.'),
    ],
)

m(
    'pf37-maser',
    'maser e laser naturali',
    [k('maser')],
    'alta',
    140,
    [
        vs('base', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 25, 30, 40, 50, 60, 75, 100]),
        vs('guadagno', [10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000]),
    ],
    [
        'abs(base)',
        'abs(guadagno)',
        'abs(guadagno-1)',
        'abs(base*guadagno-base)',
        'abs(base*guadagno-guadagno)',
        'abs(base-1)',
    ],
    'base*guadagno',
    'risposta-base*guadagno',
    'Una nube interstellare amplifica una riga di \\({{guadagno}}\\) volte, partendo da \\({{base}}\\) unità di intensità. Quanta intensità esce?',
    'Il maser naturale amplifica per emissione stimolata: \\({{base}}\\cdot{{guadagno}}={{risposta}}\\) unità, e le righe maser risultano strettissime e intense.',
    format='\\({{valore}}\\) unità',
    distractors=[
        ('base+guadagno', 'Il guadagno moltiplica l’intensità di partenza.'),
        ('base', 'Quella è l’intensità di partenza.'),
        ('guadagno', 'Quello è il guadagno, un numero puro.'),
        ('base*guadagno/2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf37-righe-stelle',
    'righe delle stelle e temperatura',
    [k('righe delle stelle')],
    'alta',
    140,
    [
        vs('n0', [1000, 2000, 2500, 4000, 5000, 10000, 20000, 25000, 50000, 100000]),
        vs('rap', [2, 4, 5, 8, 10, 20, 25, 50, 100]),
    ],
    [
        'abs(n0)',
        'abs(rap)',
        'abs(rap-1)',
        'max(0,1-abs(n0-round(n0/rap)*rap))',
        'abs(n0/rap-n0)',
        'abs(n0/rap-rap)',
        'abs(n0/rap-n0*rap)',
    ],
    'n0/rap',
    'risposta*rap-n0',
    'In una stella il livello eccitato che genera una riga risulta \\({{rap}}\\) volte meno popolato del fondamentale, dove stanno \\({{n0}}\\) atomi. Quanti atomi stanno nel livello eccitato?',
    'La popolazione segue il fattore di Boltzmann: \\({{n0}}/{{rap}}={{risposta}}\\) atomi, e la forza della riga dice la temperatura della stella.',
    format='\\({{valore}}\\) atomi',
    distractors=[
        ('n0*rap', 'Il livello eccitato è meno popolato del fondamentale.'),
        ('n0', 'Quello è il numero degli atomi nel livello fondamentale.'),
        ('rap', 'Quello è il rapporto fra le popolazioni.'),
        ('n0/rap*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf37-righe-proibite',
    'righe proibite e aurore',
    [k('righe proibite')],
    'alta',
    140,
    [vs('vita', [2, 4, 5, 8, 10, 20, 25, 40, 50, 100]), vs('urti', [1, 2, 4, 5, 8, 10, 20, 25, 50])],
    ['abs(vita)', 'abs(urti)', 'abs(vita-urti)', 'abs(vita*urti-vita)', 'abs(vita*urti-urti)', 'abs(urti-1)'],
    'vita*urti',
    'risposta-vita*urti',
    'Un livello metastabile vive \\({{vita}}\\) unità di tempo e in quel gas un atomo subisce \\({{urti}}\\) urti per unità di tempo. Quanti urti subisce in media prima di emettere?',
    'Gli urti nel tempo di vita sono \\({{vita}}\\cdot{{urti}}={{risposta}}\\): soltanto dove il gas è rarefatto la riga proibita riesce a uscire, come nelle aurore.',
    format='\\({{valore}}\\) urti',
    distractors=[
        ('vita+urti', 'Vita media e frequenza degli urti si moltiplicano.'),
        ('vita', 'Quella è la vita media del livello.'),
        ('urti', 'Quella è la frequenza degli urti.'),
        ('vita*urti/2', 'Il prodotto vale senza fattori.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('physics-37')
