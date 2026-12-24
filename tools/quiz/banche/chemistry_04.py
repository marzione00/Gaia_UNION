# Banca di chemistry-04 «Livelli atomici e spettri» (2.4.0).
# Gli argomenti che il liceo non affronta (particella in una scatola, spettroscopia infrarossa, legge di
# Lambert-Beer) sono modelli avanzati: restano fuori dalle prove di base.
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('chemistry-04')
k = lambda *p: cerca(C, *p)

B = Banca('chemistry-04', 53, 'Chimica', 'base', 'Livelli atomici e spettri · modelli parametrici')
m = B.modello

m(
    'pc04-frequenza',
    'frequenza della luce',
    [k('luce come onda'), k("lunghezza d'onda, frequenza")],
    'base',
    80,
    [vs('L', [300, 375, 500, 600, 750, 1000, 1500, 3000]), v('ctx', 1, 8)],
    ['abs(L)', 'abs(ctx)'],
    '3000/L',
    'risposta*L-3000',
    'La sorgente numero \\({{ctx}}\\) emette luce di lunghezza d’onda \\({{L}}\\) nanometri. Quanto vale la frequenza, in unità di \\(10^{14}\\) hertz, con \\(c=3\\cdot10^{8}\\ \\mathrm{m/s}\\)?',
    'La frequenza vale \\(c/\\lambda=3\\cdot10^{8}/({{L}}\\cdot10^{-9})={{risposta}}\\cdot10^{14}\\) hertz.',
    format='\\({{valore}}\\cdot10^{14}\\ \\mathrm{Hz}\\)',
    distractors=[
        ('30000/L', 'Un nanometro vale \\(10^{-9}\\) metri: il fattore dieci è di troppo.'),
        ('300000/L', 'Un nanometro vale \\(10^{-9}\\) metri: il fattore cento è di troppo.'),
        ('L', 'Quella è la lunghezza d’onda, in nanometri.'),
        ('3*L', 'La frequenza vale \\(c\\) diviso la lunghezza d’onda.'),
    ],
)

m(
    'pc04-numero-onda',
    "numero d'onda",
    [k("lunghezza d'onda, frequenza")],
    'media',
    90,
    [vs('L', [200, 250, 400, 500, 1000, 2000, 2500, 4000, 5000, 10000]), v('ctx', 1, 6)],
    ['abs(L)', 'abs(ctx)'],
    '10000000/L',
    'risposta*L-10000000',
    'Nello spettro numero \\({{ctx}}\\) una riga cade a \\({{L}}\\) nanometri. Quanto vale il suo numero d’onda, in centimetri alla meno uno?',
    'Il numero d’onda è l’inverso della lunghezza d’onda: un centimetro contiene \\(10^{7}\\) nanometri, quindi \\(10^{7}/{{L}}={{risposta}}\\ \\mathrm{cm^{-1}}\\).',
    format='\\({{valore}}\\ \\mathrm{cm^{-1}}\\)',
    distractors=[
        ('1000000000/L', 'Quello è il numero d’onda per metro; si chiede per centimetro.'),
        ('100000/L', 'Un centimetro contiene \\(10^{7}\\) nanometri.'),
        ('L', 'Quella è la lunghezza d’onda, in nanometri.'),
        ('100000000/L', 'Un centimetro contiene \\(10^{7}\\) nanometri, senza fattori in più.'),
    ],
)

m(
    'pc04-spettro',
    'spettro elettromagnetico',
    [k('spettro elettromagnetico'), k('fotoni ed energia')],
    'media',
    90,
    [vs('L1', [1, 2, 5, 10, 20, 50, 100]), vs('L2', [500, 1000, 2000, 5000, 10000, 20000])],
    ['max(0,1-abs(L2-10*L1*round(L2/(10*L1))))', 'abs(L2/L1-10)'],
    'L2/L1',
    'risposta*L1-L2',
    'Un fotone di raggi X o ultravioletti ha lunghezza d’onda di \\({{L1}}\\) nanometri, uno di luce visibile o infrarossa di \\({{L2}}\\) nanometri. Quante volte l’energia del primo supera quella del secondo?',
    'L’energia di un fotone vale \\(hc/\\lambda\\), inversamente proporzionale alla lunghezza d’onda: \\({{L2}}/{{L1}}={{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('10*L2/L1', 'Il rapporto fra le energie è l’inverso di quello fra le lunghezze d’onda, senza fattori.'),
        ('L2/(10*L1)', 'Il rapporto fra le energie è l’inverso di quello fra le lunghezze d’onda, senza fattori.'),
        ('L2', 'Quella è la lunghezza d’onda del secondo fotone.'),
        ('L2-L1', 'Le energie stanno nel rapporto inverso delle lunghezze d’onda, e la differenza dice altro.'),
    ],
)

m(
    'pc04-spettri',
    'spettri di emissione e di assorbimento',
    [k('spettri continui')],
    'base',
    70,
    [v('T', 1800, 3600, 100), v('n', 2, 6)],
    ['abs(T)', 'abs(n)'],
    '1',
    '0',
    'La luce di una lampada a incandescenza a \\({{T}}\\) kelvin attraversa un tubo che contiene un gas freddo di \\({{n}}\\) elementi diversi, poi entra in uno spettroscopio. Che cosa si vede?',
    'Il filamento caldo dà uno spettro continuo; il gas freddo assorbe soltanto le frequenze delle sue transizioni, quindi sullo sfondo continuo compaiono righe scure: uno spettro di assorbimento.',
    choices=[
        ('uno spettro continuo attraversato da righe scure', None),
        (
            'soltanto righe colorate su sfondo nero',
            'Quello è lo spettro di emissione di un gas caldo, senza la lampada dietro.',
        ),
        ('uno spettro continuo senza righe', 'Il gas freddo assorbe le frequenze delle sue transizioni.'),
        ('una sola riga per ciascun elemento', 'Ogni elemento ha molte transizioni, quindi molte righe.'),
        ('righe scure su sfondo nero', 'Le righe scure si vedono soltanto contro uno sfondo luminoso.'),
    ],
)

m(
    'pc04-transizioni',
    'transizioni nell’atomo di idrogeno',
    [k('formula di Rydberg'), k('livelli energetici e transizioni')],
    'media',
    120,
    [vs('n1', [1, 2, 3, 4, 5]), v('d', 1, 6)],
    ['abs(d)', 'abs(n1)'],
    '1/(n1*n1)-1/((n1+d)*(n1+d))',
    'risposta-1/(n1*n1)+1/((n1+d)*(n1+d))',
    'Nell’atomo di idrogeno un elettrone scende dal livello \\({{n1+d}}\\) al livello \\({{n1}}\\). Quanto vale l’energia del fotone emesso, in unità di \\(13{,}6\\ \\mathrm{eV}\\)?',
    'I livelli valgono \\(-13{,}6/n^2\\) elettronvolt, quindi il fotone porta \\(1/{{n1}}^2-1/{{n1+d}}^2\\) volte \\(13{,}6\\ \\mathrm{eV}\\): la stessa parentesi della formula di Rydberg.',
    format='\\({{frac(round(valore*n1*n1*(n1+d)*(n1+d)),n1*n1*(n1+d)*(n1+d))}}\\cdot13{,}6\\ \\mathrm{eV}\\)',
    distractors=[
        ('1/(n1*n1)+1/((n1+d)*(n1+d))', 'Il termine del livello più alto si sottrae.'),
        ('1/n1-1/(n1+d)', 'I livelli dipendono dall’inverso del quadrato di \\(n\\).'),
        ('1/(n1*n1)', 'Quella è l’energia per strappare l’elettrone dal livello di arrivo.'),
        ('2/(n1*n1)-2/((n1+d)*(n1+d))', 'La parentesi va moltiplicata per 13,6 eV, senza fattori.'),
    ],
)

m(
    'pc04-wien',
    'radiazione del corpo nero',
    [k('corpo nero')],
    'media',
    90,
    [vs('T', [1000, 1450, 2000, 2500, 2900, 5000, 5800, 7250, 10000, 14500, 29000]), v('ctx', 1, 6)],
    ['abs(T)', 'abs(ctx)'],
    '2900000/T',
    'risposta*T-2900000',
    'La stella numero \\({{ctx}}\\) ha superficie a \\({{T}}\\) kelvin. A quale lunghezza d’onda cade il massimo della sua emissione, con la costante di Wien \\(2{,}9\\cdot10^{-3}\\ \\mathrm{m\\cdot K}\\)?',
    'La legge di Wien dà \\(\\lambda_{max}=b/T=2{,}9\\cdot10^{-3}/{{T}}\\) metri, cioè \\({{risposta}}\\) nanometri: più calda è la superficie, più corta è la lunghezza d’onda del picco.',
    format='\\({{valore}}\\ \\mathrm{nm}\\)',
    distractors=[
        ('29000000/T', 'Un metro vale \\(10^{9}\\) nanometri: il fattore dieci è di troppo.'),
        ('290000/T', 'Un metro vale \\(10^{9}\\) nanometri.'),
        ('T', 'Quella è la temperatura in kelvin.'),
        ('5800000/T', 'La costante di Wien vale 2,9 per \\(10^{-3}\\) metri per kelvin, senza raddoppi.'),
    ],
)

m(
    'pc04-planck',
    'energia di un fotone',
    [k('fotoni ed energia di Planck')],
    'base',
    80,
    [vs('f', [2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15]), v('ctx', 1, 6)],
    ['abs(f)', 'abs(ctx)'],
    '6.63*f',
    'risposta-6.63*f',
    'Il laser numero \\({{ctx}}\\) emette radiazione di frequenza \\({{f}}\\cdot10^{14}\\) hertz. Quanta energia porta ciascun fotone, con \\(h=6{,}63\\cdot10^{-34}\\ \\mathrm{J\\cdot s}\\)?',
    'L’energia di un fotone vale \\(E=h\\nu=6{,}63\\cdot10^{-34}\\cdot{{f}}\\cdot10^{14}={{risposta}}\\cdot10^{-20}\\) joule.',
    format='\\({{valore}}\\cdot10^{-20}\\ \\mathrm{J}\\)',
    distractors=[
        ('6.63*f*10', 'Le potenze di dieci danno \\(10^{-20}\\), senza un fattore dieci in più.'),
        ('6.63+f', 'La costante di Planck moltiplica la frequenza.'),
        ('f', 'Quella è la frequenza, in unità di \\(10^{14}\\) hertz.'),
        ('6.63*f/10', 'Le potenze di dieci danno \\(10^{-20}\\), senza un fattore dieci in meno.'),
    ],
)

m(
    'pc04-fotoelettrico',
    'effetto fotoelettrico',
    [k('effetto fotoelettrico')],
    'media',
    100,
    [
        vs('E', [2.6, 2.8, 3.0, 3.2, 3.5, 3.8, 4.0, 4.5, 5.0, 5.5, 6.0, 6.5]),
        vs('W', [2.1, 2.3, 2.5, 2.9, 4.3, 4.7, 5.1]),
    ],
    ['max(0,E-W-0.05)', 'abs(E-2*W)', 'abs(2*E-3*W)'],
    'E-W',
    'risposta-E+W',
    'Su un metallo con lavoro di estrazione \\({{W}}\\ \\mathrm{eV}\\) arrivano fotoni da \\({{E}}\\ \\mathrm{eV}\\). Quanta energia cinetica massima hanno gli elettroni emessi?',
    'Il fotone cede tutta la sua energia a un elettrone, che ne spende \\({{W}}\\ \\mathrm{eV}\\) per uscire dal metallo: restano \\({{E}}-{{W}}={{risposta}}\\ \\mathrm{eV}\\) di energia cinetica.',
    format='\\({{valore}}\\ \\mathrm{eV}\\)',
    distractors=[
        ('E+W', 'Il lavoro di estrazione si toglie all’energia del fotone.'),
        ('E', 'Quella è l’energia del fotone; una parte serve a far uscire l’elettrone.'),
        ('W', 'Quello è il lavoro di estrazione.'),
        ('2*(E-W)', 'L’energia cinetica vale la differenza, senza raddoppi.'),
    ],
)

m(
    'pc04-mole-fotoni',
    'energia di una mole di fotoni',
    [k('energia di una mole di fotoni')],
    'media',
    100,
    [vs('L', [200, 230, 260, 299, 400, 460, 520, 598, 650, 1196]), v('ctx', 1, 6)],
    ['abs(L)', 'abs(ctx)', 'abs(119600/L-L)'],
    '119600/L',
    'risposta*L-119600',
    'La lampada numero \\({{ctx}}\\) emette luce di \\({{L}}\\) nanometri. Quanta energia porta una mole di quei fotoni? (\\(N_A hc=0{,}1196\\ \\mathrm{J\\cdot m/mol}\\).)',
    'Una mole di fotoni porta \\(N_A hc/\\lambda=0{,}1196/({{L}}\\cdot10^{-9})\\) joule, cioè \\({{risposta}}\\) kilojoule alla mole: lo stesso ordine delle energie di legame.',
    format='\\({{valore}}\\ \\mathrm{kJ/mol}\\)',
    distractors=[
        ('119600000/L', 'Quello è il valore in joule alla mole; si chiede in kilojoule.'),
        ('1196000/L', 'Un nanometro vale \\(10^{-9}\\) metri, e il fattore dieci è di troppo.'),
        ('L', 'Quella è la lunghezza d’onda, in nanometri.'),
        ('239200/L', 'Ogni fotone porta \\(hc/\\lambda\\), senza raddoppi.'),
    ],
)

m(
    'pc04-bohr',
    'modello di Bohr',
    [k('modello di Bohr')],
    'base',
    80,
    [v('n', 2, 7), v('ctx', 1, 8)],
    ['abs(n)', 'abs(ctx)'],
    '0.053*n*n',
    'risposta-0.053*n*n',
    'Nel modello di Bohr l’orbita fondamentale dell’idrogeno ha raggio \\(0{,}053\\) nanometri. Quanto misura il raggio dell’orbita \\(n={{n}}\\), nella figura numero \\({{ctx}}\\) del libro?',
    'Il raggio cresce come il quadrato di \\(n\\): \\(0{,}053\\cdot{{n}}^2={{risposta}}\\) nanometri.',
    format='\\({{valore}}\\ \\mathrm{nm}\\)',
    distractors=[
        ('0.053*n', 'Il raggio cresce con il quadrato di \\(n\\).'),
        ('0.053*n*n*n', 'Il raggio cresce con il quadrato di \\(n\\), senza il cubo.'),
        ('0.053*(n+1)*(n+1)', 'Il raggio va calcolato con \\(n\\) stesso.'),
        ('0.053', 'Quello è il raggio dell’orbita fondamentale.'),
    ],
)

m(
    'pc04-ionizzazione',
    'energia di ionizzazione',
    [k('energia di ionizzazione')],
    'media',
    100,
    [v('Z', 1, 9), vs('n', [2, 3, 4, 5, 6, 8, 10])],
    ['max(0,1-abs(131200*Z*Z-n*n*round(131200*Z*Z/(n*n))))', 'abs(Z-n)', 'abs(Z-n*n)', 'abs(Z*Z-n)', 'abs(Z*Z*Z-n*n)'],
    '1312*Z*Z/(n*n)',
    'risposta*n*n-1312*Z*Z',
    'Uno ione con un solo elettrone ha carica nucleare \\({{Z}}\\), e l’elettrone sta sul livello \\(n={{n}}\\). Quanta energia serve per strapparlo da una mole di ioni, sapendo che per l’idrogeno nello stato fondamentale servono \\(1312\\ \\mathrm{kJ/mol}\\)?',
    'L’energia di ionizzazione segue \\(Z^2/n^2\\): \\(1312\\cdot{{Z}}^2/{{n}}^2={{risposta}}\\ \\mathrm{kJ/mol}\\).',
    format='\\({{valore}}\\ \\mathrm{kJ/mol}\\)',
    distractors=[
        ('1312*Z*Z/n', 'Il numero quantico entra al quadrato.'),
        ('1312*Z*Z', 'Quella è l’energia dal livello fondamentale; l’elettrone sta più in alto.'),
        ('1312*Z*Z*Z/(n*n)', 'La carica nucleare entra al quadrato, senza il cubo.'),
        ('1312', 'Quella è l’energia di ionizzazione dell’idrogeno dal livello fondamentale.'),
    ],
)

m(
    'pc04-de-broglie',
    'lunghezza d’onda di de Broglie',
    [k('de Broglie')],
    'media',
    110,
    [v('mm', 1, 6), vs('vv', [1, 2, 3, 4, 5, 10, 11, 12, 15, 20, 22])],
    ['max(0,1-abs(660-mm*vv*round(660/(mm*vv))))', 'abs(mm*vv-1)', 'abs(vv-1)'],
    '0.66/(mm*vv)',
    'risposta*mm*vv-0.66',
    'Una particella di massa \\({{mm}}\\cdot10^{-27}\\) chilogrammi viaggia a \\({{vv}}\\cdot10^{3}\\) metri al secondo. Quanto vale la sua lunghezza d’onda di de Broglie, con \\(h=6{,}6\\cdot10^{-34}\\ \\mathrm{J\\cdot s}\\)?',
    'La lunghezza d’onda vale \\(h/(mv)=6{,}6\\cdot10^{-34}/({{mm*vv}}\\cdot10^{-24})\\) metri, cioè \\({{risposta}}\\) nanometri.',
    format='\\({{valore}}\\ \\mathrm{nm}\\)',
    distractors=[
        ('0.66*mm*vv', 'La quantità di moto divide la costante di Planck.'),
        ('0.66/mm', 'Anche la velocità divide la costante di Planck.'),
        ('6.6/(mm*vv)', 'Le potenze di dieci danno nanometri senza un fattore dieci in più.'),
        ('66/(mm*vv)', 'Le potenze di dieci danno nanometri senza un fattore cento in più.'),
    ],
)

m(
    'pc04-indeterminazione',
    'principio di indeterminazione',
    [k('indeterminazione')],
    'media',
    80,
    [v('f', 2, 12), v('ctx', 1, 6)],
    ['abs(f-2)', 'abs(ctx)'],
    'f',
    'risposta-f',
    'Nell’esperimento numero \\({{ctx}}\\) si localizza un elettrone con un’incertezza sulla posizione \\({{f}}\\) volte più piccola. Di quante volte cresce, almeno, l’incertezza sulla sua quantità di moto?',
    'Il principio di Heisenberg fissa un minimo al prodotto \\(\\Delta x\\,\\Delta p\\ge h/4\\pi\\): se \\(\\Delta x\\) si divide per \\({{f}}\\), il minimo di \\(\\Delta p\\) si moltiplica per \\({{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('f*f', 'Il prodotto delle due incertezze resta fisso, senza quadrati.'),
        ('2*f', 'Il prodotto delle due incertezze resta fisso, senza raddoppi.'),
        ('1', 'Le due incertezze sono legate: se una scende, l’altra sale.'),
        ('f+1', 'Il prodotto delle due incertezze resta fisso: il fattore è lo stesso.'),
    ],
)

m(
    'pc04-densita-probabilita',
    'densità di probabilità',
    [k("funzione d'onda")],
    'media',
    80,
    [v('f', 2, 12), v('ctx', 1, 6)],
    ['abs(f)', 'abs(ctx)'],
    'f*f',
    'risposta-f*f',
    'In un orbitale la funzione d’onda nel punto A vale \\({{f}}\\) volte quella nel punto B (figura \\({{ctx}}\\)). Quante volte è più probabile trovare l’elettrone in un piccolo volume attorno ad A?',
    'La probabilità per unità di volume è il quadrato della funzione d’onda: \\({{f}}^2={{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('f', 'La probabilità segue il quadrato della funzione d’onda.'),
        ('2*f', 'La probabilità segue il quadrato della funzione d’onda, senza raddoppi.'),
        ('f*f*f', 'La probabilità segue il quadrato della funzione d’onda.'),
        ('2*f*f', 'La probabilità segue il quadrato della funzione d’onda, senza fattori.'),
    ],
)

m(
    'pc04-scatola',
    'particella in una scatola',
    [k('particella in una scatola')],
    'alta',
    100,
    [v('n', 2, 9), v('ctx', 1, 6)],
    ['abs(n)', 'abs(ctx)'],
    'n*n',
    'risposta-n*n',
    'Un elettrone sta in una scatola unidimensionale (modello \\({{ctx}}\\)). Quante volte l’energia del livello \\(n={{n}}\\) supera quella del livello fondamentale?',
    'In una scatola i livelli valgono \\(E_n=n^2h^2/8mL^2\\): il rapporto con il fondamentale è \\({{n}}^2={{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('n', 'I livelli crescono con il quadrato di \\(n\\).'),
        ('2*n', 'I livelli crescono con il quadrato di \\(n\\).'),
        ('n*n*n', 'I livelli crescono con il quadrato di \\(n\\), senza il cubo.'),
        ('(n+1)*(n+1)', 'Il livello fondamentale ha \\(n=1\\), e il rapporto vale \\(n^2\\).'),
    ],
    avanzato=True,
)

m(
    'pc04-orbitali-guscio',
    'numeri quantici e orbitali',
    [k('numeri quantici')],
    'base',
    70,
    [v('n', 2, 7), v('ctx', 1, 10)],
    ['abs(n)', 'abs(ctx)'],
    'n*n',
    'risposta-n*n',
    'Quanti orbitali contiene il guscio con numero quantico principale \\(n={{n}}\\)? (Esercizio \\({{ctx}}\\).)',
    'Il guscio \\(n\\) ha sottolivelli con \\(l\\) da 0 a \\(n-1\\), ciascuno con \\(2l+1\\) orbitali: in tutto \\({{n}}^2={{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('2*n*n', 'Quelli sono gli elettroni che il guscio può ospitare.'),
        ('n', 'Quello è il numero dei sottolivelli.'),
        ('2*n+1', 'Quello è il numero degli orbitali di un sottolivello con \\(l=n\\), che nel guscio manca.'),
        ('n*n+1', 'Il conto dei sottolivelli dà esattamente \\(n^2\\).'),
    ],
)

m(
    'pc04-elettroni-sottolivello',
    'sottolivelli ed elettroni',
    [k('numeri quantici'), k('spin e principio di esclusione')],
    'base',
    70,
    [v('l', 1, 4), v('n', 4, 9), v('ctx', 1, 3)],
    ['max(0,n-l-0.5)', 'abs(2*n*n-2*(2*l+1))'],
    '2*(2*l+1)',
    'risposta-2*(2*l+1)',
    'Nell’atomo numero \\({{ctx}}\\) della tabella, un sottolivello del guscio \\(n={{n}}\\) ha numero quantico secondario \\(l={{l}}\\). Quanti elettroni può contenere al massimo?',
    'Il sottolivello ha \\(2l+1={{2*l+1}}\\) orbitali, e per il principio di esclusione ogni orbitale ospita due elettroni di spin opposto: \\({{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('2*l+1', 'Quelli sono gli orbitali; ognuno ospita due elettroni.'),
        ('2*l', 'Gli orbitali sono \\(2l+1\\), e ognuno ospita due elettroni.'),
        ('2*n*n', 'Quelli sono gli elettroni dell’intero guscio.'),
        ('4*l', 'Gli orbitali sono \\(2l+1\\), e ognuno ospita due elettroni.'),
    ],
)

m(
    'pc04-spin',
    'spin e principio di esclusione',
    [k('spin e principio di esclusione')],
    'media',
    80,
    [v('l', 1, 4), v('ctx', 1, 12)],
    ['abs(l)', 'abs(ctx)'],
    '2*l+1',
    'risposta-2*l-1',
    'Un sottolivello con \\(l={{l}}\\) è pieno, nell’atomo numero \\({{ctx}}\\) della tabella. Quanti dei suoi elettroni hanno spin \\(+\\tfrac{1}{2}\\)?',
    'Il sottolivello ha \\({{2*l+1}}\\) orbitali, e nessuno ospita due elettroni con gli stessi quattro numeri quantici: in ciascuno uno ha spin \\(+\\tfrac{1}{2}\\), quindi \\({{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('2*(2*l+1)', 'Quelli sono tutti gli elettroni del sottolivello pieno.'),
        ('l', 'Gli orbitali del sottolivello sono \\(2l+1\\).'),
        ('2*l', 'Gli orbitali del sottolivello sono \\(2l+1\\).'),
        ('1', 'Ogni orbitale del sottolivello ospita un elettrone con quello spin.'),
    ],
)

m(
    'pc04-nodi',
    'nodi degli orbitali',
    [k('forma e nodi')],
    'media',
    90,
    [v('n', 3, 9), v('l', 1, 3), v('ctx', 1, 3)],
    ['max(0,n-l-1.5)', 'abs(n-l-1-l)', 'abs(2*(n-l-1)-l)', 'abs(n-l-1-2*l-1)'],
    'n-l-1',
    'risposta-n+l+1',
    'Nella figura \\({{ctx}}\\) è disegnato l’orbitale con \\(n={{n}}\\) e \\(l={{l}}\\). Quanti nodi radiali ha?',
    'Un orbitale ha \\(n-1\\) nodi in tutto, di cui \\(l\\) angolari: i radiali sono \\({{n}}-{{l}}-1={{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('n-1', 'Quelli sono i nodi in tutto, angolari compresi.'),
        ('l', 'Quelli sono i nodi angolari.'),
        ('n+l', 'I nodi angolari si tolgono dal totale \\(n-1\\).'),
        ('2*(n-l-1)', 'Ogni nodo radiale è una superficie sferica, contata una volta.'),
    ],
)

m(
    'pc04-infrarosso',
    'livelli vibrazionali',
    [k('livelli vibrazionali')],
    'alta',
    100,
    [vs('f', [4, 9, 16, 25, 36, 49]), v('ctx', 1, 6)],
    ['abs(f)', 'abs(ctx)'],
    'sqrt(f)',
    'risposta-sqrt(f)',
    'Nella molecola numero \\({{ctx}}\\) la costante di forza del legame è \\({{f}}\\) volte quella di un’altra, a parità di massa ridotta. Quante volte più alto è il suo numero d’onda di vibrazione?',
    'Il numero d’onda di vibrazione va come \\(\\sqrt{k/\\mu}\\): a parità di massa ridotta, \\(\\sqrt{{{f}}}={{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('f', 'Il numero d’onda segue la radice della costante di forza.'),
        ('2*sqrt(f)', 'Il numero d’onda segue la radice della costante di forza, senza raddoppi.'),
        ('sqrt(f)+1', 'Il numero d’onda segue la radice della costante di forza.'),
        ('f*f', 'Il numero d’onda segue la radice della costante di forza.'),
    ],
    avanzato=True,
)

m(
    'pc04-lambert-beer',
    'legge di Lambert-Beer',
    [k('Lambert-Beer')],
    'alta',
    120,
    [
        vs('A', [0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8, 1.0, 1.2, 1.5]),
        vs('eps', [100, 200, 250, 500, 1000]),
        vs('l', [2, 5]),
    ],
    ['abs(1000*A/(eps*l)-1000*A/eps)', 'abs(1000*A*l/eps-1000*A/eps)'],
    '1000*A/(eps*l)',
    'risposta*eps*l-1000*A',
    'Una soluzione in una cella lunga \\({{l}}\\) centimetri ha assorbanza \\({{A}}\\); il soluto ha assorbività molare \\({{eps}}\\ \\mathrm{L/(mol\\cdot cm)}\\). Quanto vale la concentrazione, in millimoli al litro?',
    'Dalla legge di Lambert-Beer \\(A=\\varepsilon\\,l\\,c\\): \\(c={{A}}/({{eps}}\\cdot{{l}})\\) moli al litro, cioè \\({{risposta}}\\) millimoli al litro.',
    format='\\({{valore}}\\ \\mathrm{mmol/L}\\)',
    distractors=[
        ('1000*A/eps', 'Il cammino ottico divide l’assorbanza insieme all’assorbività.'),
        ('1000*A*l/eps', 'Il cammino ottico divide l’assorbanza.'),
        ('10000*A/(eps*l)', 'Una mole vale mille millimoli, e il fattore dieci è di troppo.'),
        ('1000000*A/(eps*l)', 'Quella è la concentrazione in micromoli al litro.'),
    ],
    avanzato=True,
)

m(
    'pc04-fiamma',
    'saggi alla fiamma',
    [k('saggi alla fiamma'), k('fotoni ed energia')],
    'media',
    90,
    [vs('L', [400, 496, 500, 775, 800]), v('ctx', 1, 10)],
    ['abs(L)', 'abs(ctx)'],
    '1240/L',
    'risposta*L-1240',
    'Nel saggio alla fiamma il campione numero \\({{ctx}}\\) colora la fiamma con una riga a \\({{L}}\\) nanometri. Quanta energia porta ogni fotone, sapendo che \\(hc=1240\\ \\mathrm{eV\\cdot nm}\\)?',
    'Gli elettroni eccitati dal calore tornano ai livelli più bassi emettendo fotoni: \\(E=hc/\\lambda=1240/{{L}}={{risposta}}\\ \\mathrm{eV}\\).',
    format='\\({{valore}}\\ \\mathrm{eV}\\)',
    distractors=[
        ('2480/L', 'L’energia del fotone vale \\(hc/\\lambda\\), senza raddoppi.'),
        ('124/L', 'La costante vale 1240 eV per nanometro, e il fattore dieci manca.'),
        ('12400/L', 'La costante vale 1240 eV per nanometro, senza un fattore dieci in più.'),
        ('L/100', 'L’energia diminuisce quando la lunghezza d’onda cresce.'),
    ],
)

m(
    'pc04-ordini',
    'ordini di grandezza',
    [k('ordini di grandezza'), k('fotoni ed energia')],
    'alta',
    110,
    [vs('P', [1, 2, 5, 10, 20, 25, 40, 60, 75, 100]), vs('L', [400, 450, 500, 550, 600, 650, 700])],
    ['abs(P)', 'abs(L)'],
    'floor(log10(P*L*5.03e15))',
    'risposta-floor(log10(P*L*5.03e15))',
    'Una lampada emette \\({{P}}\\) watt di luce di \\({{L}}\\) nanometri. Qual è l’ordine di grandezza del numero di fotoni emessi in un secondo? (\\(hc=1{,}99\\cdot10^{-25}\\ \\mathrm{J\\cdot m}\\).)',
    'Un fotone porta \\(hc/\\lambda=1{,}99\\cdot10^{-25}/({{L}}\\cdot10^{-9})\\) joule; \\({{P}}\\) joule al secondo divisi per quel valore danno un numero dell’ordine di \\(10^{{{risposta}}}\\).',
    format='\\(10^{{{valore}}}\\)',
    distractors=[
        ('floor(log10(P*L*5.03e15))+1', 'Il conto va rifatto con la potenza e l’energia di un fotone.'),
        ('floor(log10(P*L*5.03e15))-1', 'Il conto va rifatto con la potenza e l’energia di un fotone.'),
        ('floor(log10(P*L*5.03e15))-9', 'La lunghezza d’onda va in metri, e il fattore \\(10^{-9}\\) è già nel conto.'),
        ('34', 'Quello è l’esponente della costante di Planck, cambiato di segno.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('chemistry-04')
