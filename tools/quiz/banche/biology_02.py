# Banca di biology-02 «Cellule, scala e superficie» (2.6.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('biology-02')
k = lambda *p: cerca(C, *p)
B = Banca('biology-02', 76, 'Biologia', 'base', 'Cellule, scala e superficie · modelli parametrici')
m = B.modello


def sci(x, d=2):
    """Un numero in notazione scientifica, con la mantissa a `d` decimali."""
    return '{{' + f'{x}/pow(10,floor(log10({x})))|{d}' + '}}\\cdot10^{' + '{{' + f'floor(log10({x}))' + '}}' + '}'


m(
    'pb02-teoria',
    'teoria cellulare',
    [k('teoria cellulare')],
    'base',
    70,
    [v('V', 5, 100, 5)],
    ['abs(V)'],
    '1',
    '0',
    'In \\({{V}}\\ \\mathrm{mL}\\) di brodo sterilizzato e chiuso compaiono cellule soltanto dopo l’aggiunta di una goccia di coltura. Quale affermazione della teoria cellulare spiega il risultato?',
    'Il terzo punto della teoria cellulare, fissato da Remak e Virchow, dice che ogni cellula viene da un’altra cellula: le cellule nuove nascono per divisione di cellule già presenti.',
    choices=[
        ('ogni cellula deriva da una cellula preesistente', None),
        (
            'le cellule nascono spontaneamente dalla materia del brodo',
            'L’esperimento mostra l’opposto: senza cellule iniziali il brodo resta sterile.',
        ),
        ('soltanto le piante sono fatte di cellule', 'Schwann estese la teoria agli animali già nel 1839.'),
        ('le cellule nascono dal calore della sterilizzazione', 'La sterilizzazione uccide le cellule presenti.'),
        (
            'i virus sono le unità di base dei viventi',
            'L’unità di base è la cellula; i virus si moltiplicano dentro le cellule.',
        ),
    ],
)

m(
    'pb02-componenti',
    'componenti di ogni cellula',
    [k('membrana plasmatica'), k('citoplasma'), k('materiale genetico')],
    'base',
    70,
    [v('d', 1, 30)],
    ['abs(d)'],
    '1',
    '0',
    'Si confrontano un batterio di \\(2\\ \\mathrm{\\mu m}\\) e una cellula animale di \\({{d}}0\\ \\mathrm{\\mu m}\\). Quale elenco contiene soltanto parti presenti in entrambe?',
    'Ogni cellula ha una membrana plasmatica che la delimita, un citoplasma acquoso, un materiale genetico di DNA e ribosomi che costruiscono le proteine; nucleo, mitocondri e cloroplasti sono propri degli eucarioti.',
    choices=[
        ('membrana plasmatica, citoplasma, DNA e ribosomi', None),
        ('nucleo, mitocondri e ribosomi', 'Il nucleo e i mitocondri mancano nei batteri.'),
        ('parete cellulare, cloroplasti e DNA', 'La cellula animale è priva di parete e di cloroplasti.'),
        ('membrana plasmatica, nucleo e vacuolo', 'Il nucleo e il grande vacuolo mancano nei batteri.'),
        ('citoplasma, flagello e cloroplasti', 'Flagello e cloroplasti mancano in molte cellule.'),
    ],
)

m(
    'pb02-ribosomi',
    'ribosomi',
    [k('ribosomi')],
    'base',
    70,
    [v('d', 12, 40)],
    ['abs(d)'],
    '1',
    '0',
    'Al microscopio elettronico un batterio mostra migliaia di granuli di circa \\({{d}}\\ \\mathrm{nm}\\), fatti per due terzi di RNA. Che funzione hanno?',
    'Sono ribosomi: leggono le istruzioni copiate nell’RNA messaggero e costruiscono le proteine, in ogni cellula conosciuta.',
    choices=[
        ('leggono l’RNA messaggero e costruiscono le proteine', None),
        ('producono ATP respirando', 'L’ATP si produce sulle membrane, o nei mitocondri degli eucarioti.'),
        ('conservano il DNA della cellula', 'Il DNA sta nel nucleoide, separato dai ribosomi.'),
        ('catturano la luce per la fotosintesi', 'La luce si cattura con pigmenti nelle membrane, o nei cloroplasti.'),
        (
            'sono virus che hanno infettato la cellula',
            'Virus di quella misura esistono, ma i granuli descritti sono strutture della cellula.',
        ),
    ],
)

m(
    'pb02-acqua',
    'molecole d’acqua in una cellula',
    [k('citoplasma'), k('ordini di grandezza')],
    'media',
    110,
    [v('V', 0.2, 5.0, 0.2), vs('f', [0.6, 0.65, 0.7, 0.75, 0.8])],
    ['abs(V)'],
    'V*f*1e-12/18.015*6.022e23',
    'risposta/(V*f*1e-12/18.015*6.022e23)-1',
    'Un batterio ha un volume di \\({{V}}\\ \\mathrm{\\mu m^3}\\), e l’acqua ne occupa la frazione \\({{f}}\\). Quante molecole d’acqua contiene, con densità \\(1\\ \\mathrm{g/cm^3}\\) e \\(M=18{,}015\\ \\mathrm{g/mol}\\)?',
    'Il volume d’acqua è \\({{V*f}}\\ \\mathrm{\\mu m^3}={{V*f}}\\cdot10^{-12}\\ \\mathrm{cm^3}\\), cioè altrettanti grammi; diviso per la massa molare e moltiplicato per il numero di Avogadro dà \\('
    + sci('risposta')
    + '\\) molecole.',
    format='\\(' + sci('valore') + '\\)',
    distractors=[
        ('V*1e-12/18.015*6.022e23', 'Soltanto una parte del volume è acqua.'),
        ('V*f*1e-9/18.015*6.022e23', 'Un micrometro cubo vale \\(10^{-12}\\ \\mathrm{cm^3}\\).'),
        ('V*f*1e-12*6.022e23', 'I grammi vanno divisi per la massa molare.'),
        ('V*f*1e-12/18.015', 'Quelle sono moli: servono le molecole.'),
    ],
)

m(
    'pb02-procarioti',
    'procarioti ed eucarioti',
    [k('procarioti'), k('eucarioti')],
    'base',
    70,
    [v('d', 0.5, 5.0, 0.2)],
    ['abs(d)'],
    '1',
    '0',
    'Al microscopio elettronico una cellula di \\({{d}}\\ \\mathrm{\\mu m}\\) mostra il DNA raccolto direttamente nel citoplasma e nessun compartimento interno circondato da membrane. Che cellula è?',
    'Il DNA libero in un nucleoide e l’assenza di grandi compartimenti interni sono i caratteri dei procarioti, batteri e archei; negli eucarioti il DNA sta dentro il nucleo.',
    choices=[
        ('una cellula procariote, di un batterio o di un archeo', None),
        ('una cellula eucariote animale', 'Negli eucarioti il DNA è racchiuso nel nucleo.'),
        ('una cellula eucariote vegetale', 'Le cellule vegetali hanno nucleo, cloroplasti e vacuolo.'),
        ('un virus', 'Un virus è privo di citoplasma e di ribosomi.'),
        ('un mitocondrio isolato', 'Un mitocondrio è un compartimento di una cellula eucariote.'),
    ],
)

m(
    'pb02-compartimenti',
    'compartimentazione',
    [k('compartimentazione'), k('eucarioti')],
    'base',
    70,
    [v('d', 10, 100, 4)],
    ['abs(d)'],
    '1',
    '0',
    'Una cellula eucariote di \\({{d}}\\ \\mathrm{\\mu m}\\) è piena di compartimenti delimitati da membrane: nucleo, mitocondri, reticolo endoplasmatico. Che vantaggio le danno?',
    'I compartimenti separano reazioni incompatibili e concentrano molecole e enzimi in piccoli volumi, dove la diffusione è rapida; con il trasporto attivo permettono a una cellula grande di funzionare.',
    choices=[
        ('separano le reazioni e concentrano le molecole in volumi piccoli', None),
        ('riducono la superficie totale delle membrane', 'Le membrane interne aumentano molto la superficie totale.'),
        ('rendono inutile la membrana plasmatica', 'La membrana plasmatica resta il confine con l’esterno.'),
        ('rendono la cellula più piccola di un batterio', 'Le cellule eucariote sono di solito molto più grandi.'),
        ('sostituiscono il materiale genetico', 'Il DNA resta nel nucleo e nei mitocondri.'),
    ],
)

m(
    'pb02-ecoli',
    'quanti batteri in una cellula umana',
    [k('ordini di grandezza')],
    'media',
    90,
    [v('d', 10, 40, 2), vs('ve', [1.0, 1.31, 0.6, 2.0])],
    ['abs(d)'],
    'pi*d*d*d/6/ve',
    'risposta-pi*d*d*d/6/ve',
    'Quanti batteri di volume \\({{ve}}\\ \\mathrm{\\mu m^3}\\) entrerebbero, in volume, in una cellula umana sferica di \\({{d}}\\ \\mathrm{\\mu m}\\) di diametro?',
    'Il volume della sfera è \\(\\tfrac{\\pi}{6}d^3\\simeq{{pi*d*d*d/6|0}}\\ \\mathrm{\\mu m^3}\\); diviso per quello del batterio dà circa \\({{risposta|0}}\\). Un fattore dieci nel diametro diventa un fattore mille nel volume.',
    format='\\({{valore|0}}\\)',
    distractors=[
        ('d/ve', 'Il volume cresce con il cubo del diametro.'),
        ('pi*d*d*d/6', 'Va diviso per il volume del batterio.'),
        ('4/3*pi*d*d*d/ve', 'Con il diametro la formula del volume è \\(\\pi d^3/6\\).'),
        ('pi*d*d/ve', 'Si confrontano volumi, che crescono con il cubo.'),
    ],
)

m(
    'pb02-sv',
    'rapporto superficie e volume',
    [k('rapporto fra superficie e volume')],
    'base',
    80,
    [v('d', 0.5, 40.0, 0.5)],
    ['abs(d)'],
    '6/d',
    'risposta*d-6',
    'Quanto vale il rapporto fra superficie e volume di una cellula sferica di \\({{d}}\\ \\mathrm{\\mu m}\\) di diametro?',
    'Per una sfera \\(S/V=4\\pi r^2/(\\tfrac43\\pi r^3)=3/r=6/d\\), quindi \\(6/{{d}}\\simeq{{risposta|2}}\\ \\mathrm{\\mu m^{-1}}\\): raddoppiando il diametro il rapporto si dimezza.',
    format='\\({{valore|2}}\\ \\mathrm{\\mu m^{-1}}\\)',
    distractors=[
        ('3/d', 'Con il diametro il rapporto vale \\(6/d\\); \\(3/r\\) usa il raggio.'),
        ('d/6', 'Il rapporto è inversamente proporzionale al diametro.'),
        ('4/d', 'Per una sfera di diametro \\(d\\) valgono \\(S=\\pi d^2\\) e \\(V=\\pi d^3/6\\).'),
        ('12/d', 'Con il diametro il rapporto vale \\(6/d\\).'),
    ],
)

m(
    'pb02-cubi',
    'tagliare un cubo',
    [k('rapporto fra superficie e volume')],
    'base',
    80,
    [v('L', 2, 15), vs('l', [1, 2, 3])],
    ['max(0,L-l)', '1-min(1,abs(L-l*round(L/l)))'],
    'L/l',
    'risposta-L/l',
    'Un cubo di gelatina di lato \\({{L}}\\ \\mathrm{cm}\\) viene tagliato in cubetti di lato \\({{l}}\\ \\mathrm{cm}\\). Di quante volte cresce la superficie totale?',
    'Il volume resta lo stesso; i cubetti sono \\(({{L}}/{{l}})^3={{risposta*risposta*risposta}}\\) e la superficie totale cresce di \\({{L}}/{{l}}={{risposta}}\\) volte, come il rapporto \\(S/V=6/\\ell\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('pow(L/l,3)', 'Quello è il numero dei cubetti.'),
        ('pow(L/l,2)', 'Ogni cubetto ha superficie \\(6\\ell^2\\): il conto totale cresce come il rapporto dei lati.'),
        ('6*L/l', 'Il fattore sei compare in entrambe le superfici e si semplifica.'),
        ('L-l', 'Si chiede un rapporto fra superfici.'),
    ],
)

m(
    'pb02-globulo',
    'forme che aumentano la superficie',
    [k('forme che aumentano la superficie')],
    'media',
    110,
    [v('V', 60, 120, 5), v('S', 110, 170, 5)],
    ['max(0,S-4*pi*pow(3*V/(4*pi),2/3)-5)', 'max(0,abs(S/V-S/(4*pi*pow(3*V/(4*pi),2/3)))-0.04)'],
    'S/(4*pi*pow(3*V/(4*pi),2/3))',
    'risposta-S/(4*pi*pow(3*V/(4*pi),2/3))',
    'Un globulo rosso ha volume \\({{V}}\\ \\mathrm{\\mu m^3}\\) e superficie \\({{S}}\\ \\mathrm{\\mu m^2}\\). Quante volte la superficie di una sfera con lo stesso volume?',
    'La sfera ha raggio \\((3V/4\\pi)^{1/3}\\) e superficie \\({{4*pi*pow(3*V/(4*pi),2/3)|1}}\\ \\mathrm{\\mu m^2}\\): il disco ne ha \\({{risposta|2}}\\) volte tanta. La forma appiattita moltiplica la superficie a parità di volume.',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('S/V', 'Quello è il rapporto fra superficie e volume del globulo.'),
        ('4*pi*pow(3*V/(4*pi),2/3)/S', 'Il rapporto è rovesciato: il globulo va al numeratore.'),
        ('S/(4*pi*3*V/(4*pi))', 'Il raggio della sfera si ottiene con la radice cubica.'),
        ('S/(pi*pow(3*V/(4*pi),2/3))', 'La superficie della sfera è \\(4\\pi r^2\\).'),
    ],
)

m(
    'pb02-diffusione',
    'tempo di diffusione',
    [k('diffusione')],
    'media',
    90,
    [v('x', 1, 100), vs('D', [2000, 500, 100, 8])],
    ['abs(x)'],
    'x*x/(6*D)',
    'risposta/(x*x/(6*D))-1',
    'Con \\(t\\simeq x^2/(6D)\\), quanto tempo impiega per diffusione una molecola con \\(D={{D}}\\ \\mathrm{\\mu m^2/s}\\) a percorrere \\({{x}}\\ \\mathrm{\\mu m}\\)?',
    'Si ha \\(t\\simeq{{x}}^2/(6\\cdot{{D}})\\simeq'
    + sci('risposta')
    + '\\ \\mathrm s\\). Il tempo cresce con il quadrato della distanza: dieci volte più lontano, cento volte più tempo.',
    format='\\(' + sci('valore') + '\\ \\mathrm s\\)',
    distractors=[
        ('x/(6*D)', 'Il tempo cresce con il quadrato della distanza.'),
        ('x*x/D', 'In tre dimensioni \\(\\langle r^2\\rangle=6Dt\\).'),
        ('6*D/(x*x)', 'La formula è rovesciata.'),
        ('x*x*x/(6*D)', 'Il tempo cresce con il quadrato della distanza.'),
    ],
)

m(
    'pb02-fick',
    'legge di Fick',
    [k('legge di Fick')],
    'media',
    100,
    [v('dc', 0.05, 0.30, 0.01), v('dx', 1, 50)],
    ['abs(dc)'],
    '2.1e3*dc/dx',
    'risposta-2.1e3*dc/dx',
    'L’ossigeno, con \\(D=2{,}1\\cdot10^{-9}\\ \\mathrm{m^2/s}\\), attraversa uno strato d’acqua spesso \\({{dx}}\\ \\mathrm{\\mu m}\\) fra due concentrazioni che differiscono di \\({{dc}}\\ \\mathrm{mol/m^3}\\). Quanto vale il flusso secondo la legge di Fick, in micromoli per metro quadrato al secondo?',
    'Il flusso è \\(J=D\\,\\Delta c/\\Delta x=2{,}1\\cdot10^{-9}\\cdot{{dc}}/({{dx}}\\cdot10^{-6})\\ \\mathrm{mol/(m^2\\,s)}\\), cioè \\({{risposta|1}}\\ \\mathrm{\\mu mol/(m^2\\,s)}\\): metà dello spessore, doppio flusso.',
    format='\\({{valore|1}}\\ \\mathrm{\\mu mol/(m^2\\,s)}\\)',
    distractors=[
        ('2.1e3*dc/dx*10', 'Lo spessore va in metri: un micrometro vale \\(10^{-6}\\ \\mathrm m\\).'),
        ('2.1e3*dc*dx', 'Il gradiente è la differenza di concentrazione divisa per lo spessore.'),
        ('2.1e3*dc/(dx*dx)', 'Il flusso dipende dal gradiente, che contiene lo spessore una volta.'),
        ('1e6*dc/dx', 'Il gradiente va moltiplicato per il coefficiente di diffusione.'),
    ],
)

m(
    'pb02-krogh',
    'raggio critico di Krogh',
    [k('raggio critico di Krogh'), k('limite di dimensione')],
    'alta',
    110,
    [vs('c', [0.13, 0.2, 0.26]), v('q', 1.0, 9.0, 0.5)],
    ['abs(q)'],
    'sqrt(6*2e-9*c/(q*1e-3))*1000',
    'risposta-sqrt(6*2e-9*c/(q*1e-3))*1000',
    'Un organismo sferico consuma ossigeno al ritmo \\(q={{q}}\\cdot10^{-3}\\ \\mathrm{mol/(m^3\\,s)}\\) e lo riceve soltanto per diffusione, con \\(D=2\\cdot10^{-9}\\ \\mathrm{m^2/s}\\) e concentrazione esterna \\({{c}}\\ \\mathrm{mol/m^3}\\). Qual è il raggio massimo?',
    'Con \\(R_\\mathrm{max}=\\sqrt{6Dc_0/q}\\) si ottiene \\({{risposta|2}}\\ \\mathrm{mm}\\). Un organismo più grande ha bisogno di una circolazione o di una forma sottile.',
    format='\\({{valore|2}}\\ \\mathrm{mm}\\)',
    distractors=[
        ('2*sqrt(6*2e-9*c/(q*1e-3))*1000', 'Quello è il diametro massimo; si chiede il raggio.'),
        ('sqrt(2e-9*c/(q*1e-3))*1000', 'In tre dimensioni compare il fattore sei.'),
        ('sqrt(6*2e-9*c/(q*1e-3))*100', 'Un metro vale mille millimetri.'),
        ('sqrt(6*2e-9*q*1e-3/c)*1000', 'Il consumo va al denominatore: chi consuma di più deve essere più piccolo.'),
    ],
)

m(
    'pb02-centro',
    'limite di dimensione',
    [k('limite di dimensione'), k('diffusione')],
    'base',
    70,
    [v('f', 2, 25)],
    ['abs(f)'],
    'f*f',
    'risposta-f*f',
    'Una cellula diventa \\({{f}}\\) volte più larga. Quante volte più tempo serve a una molecola, per sola diffusione, per arrivare dalla membrana al centro?',
    'Il tempo di diffusione cresce con il quadrato della distanza: \\({{f}}^2={{risposta}}\\) volte. Per questo le cellule grandi hanno bisogno di trasporto attivo e di compartimenti.',
    format='\\({{valore}}\\)',
    distractors=[
        ('f', 'Il tempo di diffusione cresce con il quadrato della distanza.'),
        ('f*f*f', 'Il cubo riguarda il volume; il tempo segue il quadrato della distanza.'),
        ('2*f', 'Il tempo cresce con il quadrato: raddoppia per una distanza 1,41 volte maggiore.'),
        ('f*f*2', 'Il tempo cresce esattamente come il quadrato della distanza.'),
    ],
)

m(
    'pb02-thiomargarita',
    'cellule giganti',
    [k('cellule giganti')],
    'base',
    70,
    [v('d', 0.10, 0.75, 0.025)],
    ['abs(d)'],
    '1',
    '0',
    'Il batterio Thiomargarita namibiensis forma cellule sferiche fino a \\({{d}}\\ \\mathrm{mm}\\) di diametro. Come aggira il limite imposto dalla diffusione?',
    'Quasi tutto il volume è occupato da un grande vacuolo pieno di nitrato: il citoplasma resta uno strato sottile vicino alla membrana, dove la diffusione è rapida.',
    choices=[
        ('un grande vacuolo riempie il volume e il citoplasma resta uno strato sottile', None),
        ('ha un sistema circolatorio interno', 'Un batterio è privo di vasi e di cuore.'),
        (
            'la diffusione è più veloce nelle cellule grandi',
            'Il tempo di diffusione cresce con il quadrato della distanza.',
        ),
        ('il suo citoplasma riempie la sfera ed è molto diluito', 'Il citoplasma occupa soltanto uno strato sottile.'),
        ('vive soltanto pochi secondi', 'Le cellule giganti vivono a lungo nei sedimenti.'),
    ],
)

m(
    'pb02-genoma',
    'dimensione minima di una cellula',
    [k('dimensione minima')],
    'alta',
    120,
    [v('n', 300, 1500, 50), v('d', 100, 400, 20)],
    ['abs(n)'],
    'n*1000*650/6.022e23/1.7*1e12/(pi*pow(d/1000,3)/6)*100',
    'risposta-n*1000*650/6.022e23/1.7*1e12/(pi*pow(d/1000,3)/6)*100',
    'Un genoma di \\({{n}}\\) migliaia di coppie di basi (650 g/mol per coppia, densità \\(1{,}7\\ \\mathrm{g/cm^3}\\)) sta in una cellula sferica di \\({{d}}\\ \\mathrm{nm}\\). Quale percentuale del volume occupa?',
    'Il genoma ha massa \\({{n}}\\cdot10^3\\cdot650/6{,}022\\cdot10^{23}\\ \\mathrm g\\) e volume \\({{n*1000*650/6.022e23/1.7*1e12*1e4|2}}\\cdot10^{-4}\\ \\mathrm{\\mu m^3}\\); la cellula ne ha \\({{pi*pow(d/1000,3)/6|4}}\\ \\mathrm{\\mu m^3}\\). Il genoma ne occupa il \\({{risposta|1}}\\%\\): in una cellula troppo piccola non resterebbe spazio per ribosomi e proteine.',
    format='\\({{valore|2}}\\%\\)',
    distractors=[
        (
            'n*1000*650/6.022e23/1.7*1e12/(pi*pow(d/1000,3)/6)',
            'Quella è la frazione: in percentuale va moltiplicata per cento.',
        ),
        ('n*1000*650/6.022e23*1e12/(pi*pow(d/1000,3)/6)*100', 'La massa va divisa per la densità per avere il volume.'),
        (
            'n*1000*650/6.022e23/1.7*1e12/(4/3*pi*pow(d/1000,3))*100',
            'Con il diametro il volume della sfera è \\(\\pi d^3/6\\).',
        ),
        (
            'n*1000*330/6.022e23/1.7*1e12/(pi*pow(d/1000,3)/6)*100',
            'Una coppia di basi pesa circa \\(650\\ \\mathrm{g/mol}\\), due nucleotidi.',
        ),
    ],
    avanzato=True,
)

m(
    'pb02-risoluzione',
    'potere risolutivo',
    [k('microscopia ottica'), k('potere risolutivo')],
    'media',
    90,
    [v('l', 400, 700, 10), vs('NA', [0.25, 0.5, 0.75, 0.95, 1.25, 1.4])],
    ['abs(l)'],
    'l/(2*NA)',
    'risposta-l/(2*NA)',
    'Qual è il potere risolutivo di un microscopio ottico con luce di \\({{l}}\\ \\mathrm{nm}\\) e obiettivo di apertura numerica \\({{NA}}\\)?',
    'Con \\(d=\\lambda/(2\\,\\mathrm{NA})\\) si ottiene \\({{risposta|0}}\\ \\mathrm{nm}\\): due punti più vicini si confondono in uno solo. Un batterio si vede; un ribosoma, di 20 nm, no.',
    format='\\({{valore|0}}\\ \\mathrm{nm}\\)',
    distractors=[
        ('l/NA', 'La formula contiene il fattore due.'),
        ('2*NA*l', 'La lunghezza d’onda va divisa per l’apertura numerica.'),
        ('l*NA/2', 'Una apertura numerica maggiore migliora la risoluzione, cioè la riduce.'),
        ('l/2', 'L’apertura numerica dell’obiettivo entra nella formula.'),
    ],
)

m(
    'pb02-elettronico',
    'microscopia elettronica',
    [k('microscopia elettronica'), k('potere risolutivo')],
    'base',
    70,
    [v('s', 20, 150, 5)],
    ['abs(s)'],
    '1',
    '0',
    'Nel meteorite marziano ALH84001 si osservano strutture allungate di circa \\({{s}}\\ \\mathrm{nm}\\). Con quale strumento si possono vedere?',
    'Il microscopio ottico risolve al meglio circa \\(0{,}2\\ \\mathrm{\\mu m}\\), cioè 200 nm: strutture più piccole si vedono soltanto al microscopio elettronico, che mostra forma e superficie ma poco della chimica.',
    choices=[
        ('con il microscopio elettronico', None),
        ('con un microscopio ottico con luce verde', 'La luce visibile non risolve dettagli sotto circa 200 nm.'),
        ('a occhio nudo, con una buona illuminazione', 'L’occhio risolve circa un decimo di millimetro.'),
        ('con una lente d’ingrandimento', 'Una lente ingrandisce poche volte.'),
        ('con un microscopio ottico a luce rossa', 'La luce rossa, più lunga, risolve ancora meno.'),
    ],
)

m(
    'pb02-alh',
    'troppo piccole per essere cellule',
    [k('dimensione minima'), k('limite di dimensione')],
    'media',
    80,
    [v('s', 20, 120, 5)],
    ['abs(s)'],
    '1',
    '0',
    'Nel 1996 si propose che le strutture di \\({{s}}\\ \\mathrm{nm}\\) del meteorite ALH84001 fossero batteri fossili. Quale argomento pesa di più contro questa ipotesi?',
    'Le stime del diametro minimo di una cellula libera stanno fra circa 0,25 e 0,30 µm: in una struttura di poche decine di nanometri mancherebbe lo spazio per il genoma, i ribosomi e le proteine necessarie.',
    choices=[
        ('sono più piccole del diametro minimo stimato per una cellula, fra 0,25 e 0,30 µm', None),
        ('sono troppo grandi per essere batteri', 'I batteri misurano di solito più di qualche decimo di micrometro.'),
        ('i batteri fossili non contengono carbonio', 'I resti di batteri contengono carbonio.'),
        ('il meteorite viene dalla Luna', 'ALH84001 viene da Marte.'),
        (
            'le strutture si vedono al microscopio ottico',
            'Strutture così piccole richiedono il microscopio elettronico.',
        ),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('biology-02')
