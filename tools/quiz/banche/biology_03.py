# Banca di biology-03 «Membrane e protocellule» (2.6.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('biology-03')
k = lambda *p: cerca(C, *p)
B = Banca('biology-03', 77, 'Biologia', 'base', 'Membrane e protocellule · modelli parametrici')
m = B.modello


def sci(x, d=2):
    return '{{' + f'{x}/pow(10,floor(log10({x})))|{d}' + '}}\\cdot10^{' + '{{' + f'floor(log10({x}))' + '}}' + '}'


m(
    'pb03-anfifilo',
    'molecola anfifilica',
    [k('molecola anfifilica'), k('testa idrofilica'), k('coda idrofobica')],
    'base',
    70,
    [v('n', 6, 30)],
    ['abs(n)'],
    '1',
    '0',
    'Un acido grasso ha una catena di \\({{n}}\\) atomi di carbonio terminata da un gruppo carbossilico. Messo in acqua, come si dispone in una membrana?',
    'È una molecola anfifilica: il gruppo carbossilico, polare o carico, è la testa idrofilica e resta a contatto con l’acqua; la catena di carbonio è la coda idrofobica e si nasconde fra le code delle molecole vicine.',
    choices=[
        ('con il gruppo carbossilico verso l’acqua e la catena verso le altre catene', None),
        ('con la catena di carbonio verso l’acqua', 'La catena è apolare e l’acqua la esclude.'),
        (
            'del tutto sciolto fra le molecole d’acqua, senza orientarsi',
            'La coda idrofobica rende sfavorevole il contatto con l’acqua.',
        ),
        ('con il gruppo carbossilico al centro della membrana', 'Il gruppo carbossilico è polare e cerca l’acqua.'),
        ('legato all’acqua con legami covalenti', 'L’aggregazione avviene senza nuovi legami covalenti.'),
    ],
)

m(
    'pb03-idrofobico',
    'effetto idrofobico',
    [k('effetto idrofobico')],
    'media',
    80,
    [v('c', 1, 40)],
    ['abs(c)'],
    '1',
    '0',
    'In una soluzione con \\({{c}}\\ \\mathrm{mM}\\) di molecole anfifile, sopra la soglia di aggregazione, le code si raccolgono insieme senza formare legami fra loro. Che cosa spinge l’aggregazione?',
    'È l’effetto idrofobico: le molecole d’acqua intorno a una coda apolare sono costrette in disposizioni ordinate; raccogliendo le code insieme l’acqua torna libera, e l’entropia del sistema aumenta.',
    choices=[
        ('l’effetto idrofobico, che libera l’acqua ordinata intorno alle code', None),
        ('forti legami covalenti fra le code', 'Le code restano molecole separate, senza legami covalenti fra loro.'),
        ('l’attrazione elettrica fra le code cariche', 'Le code sono apolari e prive di carica.'),
        (
            'la gravità, che spinge le code verso il basso',
            'Le forze in gioco sono molecolari, la gravità è trascurabile.',
        ),
        ('un enzima che assembla la membrana', 'L’aggregazione è spontanea e avviene anche senza enzimi.'),
    ],
)

PV = '(k*(27.4+26.9*n))/(a*(1.5+1.265*n))'
m(
    'pb03-impaccamento',
    'parametro di impaccamento',
    [k('micella'), k('doppio strato')],
    'alta',
    110,
    [v('n', 8, 20), vs('k', [1, 2]), v('a', 50, 80, 2)],
    ['abs(n)'],
    PV,
    f'risposta-{PV}',
    'Una molecola anfifila ha \\(k={{k}}\\) catene idrofobe, ciascuna di \\(n={{n}}\\) atomi di carbonio, e una testa che occupa \\({{a}}\\ \\mathrm{Å^2}\\). Con \\(v=(27{,}4+26{,}9\\,n)\\ \\mathrm{Å^3}\\) per coda e \\(l_c=(1{,}5+1{,}265\\,n)\\ \\mathrm{Å}\\), quanto vale il parametro di impaccamento \\(p=v/(a_0l_c)\\)?',
    'Il volume idrofobo è \\({{'
    + '(k*(27.4+26.9*n))'
    + '|0}}\\ \\mathrm{Å^3}\\) e la lunghezza \\({{1.5+1.265*n|1}}\\ \\mathrm{Å}\\): \\(p\\simeq{{risposta|2}}\\). Sotto 1/3 si formano micelle sferiche, fra 1/2 e 1 doppi strati.',
    format='\\({{valore|2}}\\)',
    distractors=[
        (
            '(27.4+26.9*n)/(a*(1.5+1.265*n))*(3-k)',
            'Il volume idrofobo va moltiplicato per il numero effettivo di catene.',
        ),
        ('a*(1.5+1.265*n)/(k*(27.4+26.9*n))', 'Il rapporto è rovesciato: il volume va al numeratore.'),
        ('(k*(27.4+26.9*n))/(a*n)', 'La lunghezza della coda è \\(1{,}5+1{,}265\\,n\\) ångström.'),
        (f'{PV}/2', 'Il parametro si calcola senza fattori aggiuntivi.'),
    ],
    avanzato=True,
)

m(
    'pb03-aggregati',
    'micelle e vescicole',
    [k('vescicola'), k('liposoma'), k('micella')],
    'base',
    70,
    [v('d', 40, 400, 10)],
    ['abs(d)'],
    '1',
    '0',
    'Al microscopio elettronico compaiono sfere cave di \\({{d}}\\ \\mathrm{nm}\\), con una parete formata da due strati di fosfolipidi e acqua all’interno. Come si chiamano?',
    'Una sfera cava di doppio strato che racchiude acqua è una vescicola; quando è fatta di fosfolipidi si chiama liposoma. Una micella invece è piena: le code ne occupano l’interno, senza acqua.',
    choices=[
        ('vescicole, o liposomi perché di fosfolipidi', None),
        ('micelle', 'Una micella è piena di code, di pochi nanometri, senza acqua all’interno.'),
        ('coacervati', 'I coacervati sono gocce senza membrana.'),
        ('ribosomi', 'I ribosomi sono fatti di RNA e proteine, senza membrana.'),
        ('doppi strati piani', 'Il doppio strato qui si chiude su se stesso a formare una sfera.'),
    ],
)

m(
    'pb03-cmc',
    'concentrazione critica',
    [k('concentrazione micellare critica')],
    'media',
    90,
    [v('c', 25, 100, 5), v('s', 10, 24, 2)],
    ['max(0,c-s)'],
    '(c-s)/c*100',
    'risposta-(c-s)/c*100',
    'Una pozza contiene un acido grasso alla concentrazione totale di \\({{c}}\\ \\mathrm{mM}\\), e la sua concentrazione critica di aggregazione è \\({{s}}\\ \\mathrm{mM}\\). Quale percentuale delle molecole sta nelle vescicole?',
    'Sopra la soglia i monomeri restano a \\({{s}}\\ \\mathrm{mM}\\) e l’eccesso aggrega: \\(({{c}}-{{s}})/{{c}}\\) delle molecole, cioè il \\({{risposta|1}}\\%\\).',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('s/c*100', 'Quella è la percentuale delle molecole libere.'),
        ('(c-s)/s*100', 'La frazione si calcola sul totale delle molecole.'),
        ('c-s', 'Quella è la concentrazione aggregata in millimoli per litro.'),
        ('100', 'Una parte delle molecole resta libera alla concentrazione critica.'),
    ],
)

m(
    'pb03-diluizione',
    'diluire una pozza',
    [k('concentrazione micellare critica'), k('ambienti per')],
    'media',
    80,
    [v('c', 25, 100, 5), v('s', 10, 24, 2)],
    ['max(0,c-s)'],
    'c/s',
    'risposta-c/s',
    'Una pozza contiene un acido grasso a \\({{c}}\\ \\mathrm{mM}\\), con soglia di aggregazione \\({{s}}\\ \\mathrm{mM}\\). Di quante volte la pioggia può diluirla prima che le vescicole si sciolgano?',
    'Le vescicole resistono finché la concentrazione totale resta sopra la soglia: la diluizione massima è \\({{c}}/{{s}}\\simeq{{risposta|2}}\\) volte. Per questo le pozze soggette a evaporazione, che concentrano le molecole, sono ambienti favorevoli.',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('s/c', 'Il rapporto è rovesciato: si divide la concentrazione per la soglia.'),
        ('(c-s)/c', 'Quella è la frazione delle molecole nelle vescicole.'),
        ('c-s', 'La diluizione è un rapporto fra concentrazioni.'),
        ('2*c/s', 'Le vescicole si sciolgono appena la concentrazione scende sotto la soglia.'),
    ],
)

m(
    'pb03-fosfolipidi',
    'fosfolipidi e acidi grassi',
    [k('fosfolipidi'), k('acidi grassi')],
    'base',
    70,
    [v('n', 12, 24), v('T', 10, 40, 5)],
    ['abs(n)'],
    '1',
    '0',
    'A \\({{T}}\\ ^\\circ\\mathrm C\\) si confrontano fosfolipidi con due code di \\({{n}}\\) atomi di carbonio e acidi grassi con una coda sola e più corta, come quelli delle prime protocellule. Quale differenza conta di più per la stabilità delle membrane?',
    'Due code lunghe abbassano la concentrazione critica fino al nanomolare: i doppi strati di fosfolipidi restano stabili anche molto diluiti, mentre quelli di acidi grassi richiedono decine di millimoli per litro e si sciolgono facilmente.',
    choices=[
        ('due code lunghe abbassano la soglia di aggregazione fino al nanomolare', None),
        (
            'i fosfolipidi sono più solubili in acqua',
            'Due code rendono la molecola meno solubile, e per questo aggrega meglio.',
        ),
        ('gli acidi grassi formano soltanto micelle', 'Gli acidi grassi formano anche vescicole, vicino al loro pK.'),
        ('i fosfolipidi formano legami covalenti fra loro', 'Le molecole di una membrana restano separate.'),
        ('gli acidi grassi sono assenti nei meteoriti', 'Acidi carbossilici si trovano nei meteoriti carbonacei.'),
    ],
)

m(
    'pb03-conteggio',
    'quante molecole in una vescicola',
    [k('fosfolipidi'), k('vescicola')],
    'media',
    100,
    [v('D', 50, 400, 10), vs('a', [0.6, 0.64, 0.7])],
    ['abs(D)'],
    '(4*pi*pow(D/2,2)+4*pi*pow(D/2-4,2))/a',
    'risposta/((4*pi*pow(D/2,2)+4*pi*pow(D/2-4,2))/a)-1',
    'Quanti fosfolipidi servono per una vescicola di \\({{D}}\\ \\mathrm{nm}\\) di diametro, con un doppio strato spesso \\(4\\ \\mathrm{nm}\\) e \\({{a}}\\ \\mathrm{nm^2}\\) per molecola?',
    'Lo strato esterno ha raggio \\({{D/2}}\\ \\mathrm{nm}\\), quello interno \\({{D/2-4}}\\ \\mathrm{nm}\\); la somma delle due aree divisa per l’area di una molecola dà \\('
    + sci('risposta')
    + '\\) molecole.',
    format='\\(' + sci('valore') + '\\)',
    distractors=[
        ('4*pi*pow(D/2,2)/a', 'Il doppio strato ha due strati di molecole.'),
        ('(4*pi*pow(D,2)+4*pi*pow(D-4,2))/a', 'Il raggio è metà del diametro.'),
        ('(4*pi*pow(D/2,2)+4*pi*pow(D/2-4,2))*a', 'L’area totale va divisa per l’area di una molecola.'),
        ('4/3*pi*pow(D/2,3)/a', 'Le molecole stanno sulle superfici dei due strati.'),
    ],
)

m(
    'pb03-tau',
    'permeabilità della membrana',
    [k('permeabilità della membrana')],
    'alta',
    110,
    [v('r', 20, 5000, 20), vs('e', [3, 4, 8, 10, 12])],
    ['abs(r)'],
    'r*1e-7/(3*pow(10,-e))',
    'risposta/(r*1e-7/(3*pow(10,-e)))-1',
    'Una vescicola di raggio \\({{r}}\\ \\mathrm{nm}\\) è immersa in una soluzione di una sostanza con coefficiente di permeabilità \\(P=10^{-{{e}}}\\ \\mathrm{cm/s}\\). Quanto vale il tempo caratteristico di riempimento \\(\\tau=r/(3P)\\)?',
    'Con il raggio in centimetri, \\({{r}}\\cdot10^{-7}\\ \\mathrm{cm}\\), si ha \\(\\tau\\simeq'
    + sci('risposta')
    + '\\ \\mathrm s\\). Il tempo cresce con il raggio e cala con la permeabilità: l’acqua passa in millisecondi, gli ioni in giorni.',
    format='\\(' + sci('valore') + '\\ \\mathrm s\\)',
    distractors=[
        ('r*1e-9/(3*pow(10,-e))', 'Il coefficiente è in centimetri al secondo: il raggio va in centimetri.'),
        ('r*1e-7/pow(10,-e)', 'Per una sfera \\(V/A=r/3\\).'),
        ('3*pow(10,-e)/(r*1e-7)', 'La formula è rovesciata.'),
        ('r*r*1e-14/(3*pow(10,-e))', 'Il tempo è proporzionale al raggio, come il rapporto fra volume e superficie.'),
    ],
)

m(
    'pb03-flusso',
    'gradiente di concentrazione',
    [k('gradiente di concentrazione'), k('permeabilità della membrana')],
    'alta',
    110,
    [v('r', 50, 500, 25), v('c', 1, 50), vs('e', [10, 11, 12])],
    ['abs(r)'],
    'pow(10,-e)*c*4*pi*pow(r*1e-9,2)*6.022e23',
    'risposta/(pow(10,-e)*c*4*pi*pow(r*1e-9,2)*6.022e23)-1',
    'Una vescicola vuota di raggio \\({{r}}\\ \\mathrm{nm}\\) è immersa in una soluzione \\({{c}}\\ \\mathrm{mM}\\) di uno zucchero, con \\(P=10^{-{{e}}}\\ \\mathrm{m/s}\\). Quante molecole entrano al secondo, con \\(J=P\\,\\Delta c\\)?',
    'Con \\(\\Delta c={{c}}\\ \\mathrm{mol/m^3}\\) il flusso è \\(J=10^{-{{e}}}\\cdot{{c}}\\ \\mathrm{mol/(m^2\\,s)}\\); per la superficie \\(4\\pi r^2\\) e il numero di Avogadro si ottengono \\('
    + sci('risposta')
    + '\\) molecole al secondo.',
    format='\\(' + sci('valore') + '\\)',
    distractors=[
        (
            'pow(10,-e)*c*4*pi*pow(r*1e-9,2)',
            'Quelle sono moli al secondo: per le molecole serve il numero di Avogadro.',
        ),
        ('pow(10,-e)*c/1000*4*pi*pow(r*1e-9,2)*6.022e23', 'Una millimole per litro vale una mole per metro cubo.'),
        ('pow(10,-e)*c*4/3*pi*pow(r*1e-9,3)*6.022e23', 'Il flusso attraversa la superficie, che vale \\(4\\pi r^2\\).'),
        ('pow(10,-e)*c*4*pi*pow(r*1e-7,2)*6.022e23', 'Il raggio va in metri.'),
    ],
    avanzato=True,
)

m(
    'pb03-osmotica',
    'pressione osmotica',
    [k('pressione osmotica')],
    'media',
    90,
    [v('c', 2, 100, 2), vs('i', [1, 2, 3]), vs('T', [278, 288, 298, 310])],
    ['abs(c)'],
    'i*c*8.314*T/1000',
    'risposta-i*c*8.314*T/1000',
    'Una protocellula trattiene un soluto alla concentrazione di \\({{c}}\\ \\mathrm{mM}\\), che in soluzione si separa in \\({{i}}\\) particelle, ed è immersa in acqua pura a \\({{T}}\\ \\mathrm K\\). Quale pressione osmotica si sviluppa?',
    'Con \\(\\Pi=icRT\\) e \\(c\\) in \\(\\mathrm{mol/m^3}\\): \\({{i}}\\cdot{{c}}\\cdot8{,}314\\cdot{{T}}\\ \\mathrm{Pa}\\simeq{{risposta|1}}\\ \\mathrm{kPa}\\). Una membrana senza parete fatica a reggere pressioni del genere.',
    format='\\({{valore|1}}\\ \\mathrm{kPa}\\)',
    distractors=[
        ('c*8.314*T/1000', 'Il soluto si separa in più particelle, e conta ciascuna.'),
        ('i*c*8.314*(T-273)/1000', 'La temperatura va in kelvin.'),
        ('i*c*8.314*T', 'Quel valore è in pascal.'),
        (
            'i*c*0.08206*T',
            'Con \\(R=8{,}314\\) e la concentrazione in moli per metro cubo la pressione esce in pascal.',
        ),
    ],
)

m(
    'pb03-osmosi',
    'osmosi',
    [k('osmosi')],
    'base',
    70,
    [v('c', 5, 200, 5)],
    ['abs(c)'],
    '1',
    '0',
    'Una vescicola senza parete contiene \\({{c}}\\ \\mathrm{mM}\\) di nucleotidi, che la membrana trattiene, e finisce in acqua dolce. Che cosa accade?',
    'L’acqua attraversa la membrana verso la soluzione più concentrata: la vescicola si gonfia, la membrana si tende e può rompersi o perdere parte del contenuto.',
    choices=[
        ('l’acqua entra, la vescicola si gonfia e può rompersi', None),
        (
            'i nucleotidi escono finché le concentrazioni si eguagliano',
            'La membrana trattiene i nucleotidi: si muove l’acqua.',
        ),
        ('l’acqua esce e la vescicola si raggrinzisce', 'L’acqua va verso la soluzione più concentrata, cioè dentro.'),
        (
            'nulla, perché la membrana è impermeabile all’acqua',
            'L’acqua attraversa i doppi strati abbastanza in fretta.',
        ),
        (
            'la vescicola si divide subito in due',
            'Senza crescita della membrana la divisione richiede di perdere volume.',
        ),
    ],
)

m(
    'pb03-nernst',
    'equazione di Nernst',
    [k('Nernst')],
    'media',
    100,
    [vs('z', [1, 2]), vs('fu', [5, 12, 145, 2, 120]), vs('de', [150, 12, 5, 0.1, 140])],
    ['abs(fu-de)'],
    '61.5/z*log10(fu/de)',
    'risposta-61.5/z*log10(fu/de)',
    'A \\(37\\ ^\\circ\\mathrm C\\) uno ione di carica \\(+{{z}}\\) ha concentrazione \\({{fu}}\\ \\mathrm{mM}\\) fuori dalla cellula e \\({{de}}\\ \\mathrm{mM}\\) dentro. Quanto vale il suo potenziale di equilibrio, con \\(61{,}5/z\\ \\mathrm{mV}\\) per ogni fattore dieci?',
    'Con l’equazione di Nernst, \\(E=(61{,}5/z)\\log_{10}(c_\\text{est}/c_\\text{int})\\simeq{{risposta|1}}\\ \\mathrm{mV}\\): a quel potenziale il lavoro elettrico compensa la spinta della concentrazione.',
    format='\\({{valore|1}}\\ \\mathrm{mV}\\)',
    distractors=[
        ('61.5/z*log10(de/fu)', 'Nella formula la concentrazione esterna sta al numeratore.'),
        ('61.5*log10(fu/de)', 'Il fattore va diviso per la carica dello ione.'),
        ('61.5/z*ln(fu/de)', 'Con 61,5 mV per decade si usa il logaritmo decimale.'),
        ('61.5/z*(fu-de)/de', 'Il potenziale dipende dal logaritmo del rapporto.'),
    ],
)

m(
    'pb03-protocellula',
    'protocellula',
    [k('protocellula')],
    'base',
    70,
    [v('d', 1, 30)],
    ['abs(d)'],
    '1',
    '0',
    'In laboratorio vescicole di acidi grassi di \\({{d}}\\ \\mathrm{\\mu m}\\) racchiudono filamenti di RNA che si allungano per copiatura chimica. Come si chiama un sistema del genere?',
    'Una protocellula è un compartimento di membrana che racchiude molecole capaci di copiarsi, senza il macchinario di proteine di una cellula moderna; è un modello delle prime fasi della vita.',
    choices=[
        ('una protocellula', None),
        ('una cellula procariote', 'Un procariote ha ribosomi, proteine e un genoma di DNA.'),
        (
            'un virus',
            'Un virus è privo di membrana lipidica propria in molti casi, e si moltiplica soltanto nelle cellule.',
        ),
        ('una micella', 'Una micella è piena di code e non racchiude acqua.'),
        ('un coacervato', 'Un coacervato è una goccia senza membrana.'),
    ],
)

m(
    'pb03-divisione',
    'crescita e divisione',
    [k('crescita e divisione')],
    'alta',
    110,
    [v('g', 1.0, 2.4, 0.1), v('n', 2, 6)],
    ['abs(g)'],
    'pow(g,1.5)/sqrt(n)',
    'risposta-pow(g,1.5)/sqrt(n)',
    'Una vescicola sferica moltiplica l’area della membrana per \\({{g}}\\) senza cambiare volume, poi si divide in \\({{n}}\\) sfere uguali che si spartiscono la membrana. Quale frazione del volume della madre racchiudono in tutto le figlie?',
    'Ogni figlia ha area \\({{g}}A/{{n}}\\) e raggio \\(R\\sqrt{ {{g}}/{{n}} }\\); il volume totale è \\({{n}}({{g}}/{{n}})^{3/2}V\\simeq{{risposta|2}}\\,V\\). Una sfera che si divide senza crescere perde volume: per questo le vescicole crescono prima di dividersi.',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('g/n', 'Il volume di una sfera cresce con la potenza 3/2 della sua area.'),
        ('pow(g,1.5)/n', 'Ci sono \\(n\\) figlie, ciascuna con volume \\((g/n)^{3/2}V\\).'),
        ('g*g/sqrt(n)', 'Il volume cresce con la potenza 3/2 dell’area.'),
        ('pow(g,1.5)', 'Dividendosi in più sfere la membrana racchiude meno volume.'),
    ],
    avanzato=True,
)

m(
    'pb03-taglio',
    'divisione senza proteine',
    [k('crescita e divisione')],
    'base',
    70,
    [v('t', 4, 60, 2)],
    ['abs(t)'],
    '1',
    '0',
    'Vescicole di acido oleico, nutrite con micelle per \\({{t}}\\) minuti, diventano lunghi filamenti. Che cosa basta, negli esperimenti di Zhu e Szostak, perché si dividano in molte vescicole figlie?',
    'La membrana cresce più in fretta del volume e la vescicola si allunga; poi una debole agitazione del liquido, come quella di un ruscello, spezza i filamenti in vescicole figlie quasi senza perdere il contenuto.',
    choices=[
        ('una debole agitazione del liquido che spezza i filamenti', None),
        (
            'un apparato di proteine che le strozza nel mezzo',
            'Le protocellule non disponevano di proteine di divisione.',
        ),
        ('una forte scarica elettrica', 'Bastano forze meccaniche deboli.'),
        ('un congelamento rapido', 'Il congelamento romperebbe le vescicole in modo disordinato.'),
        ('l’aggiunta di DNA', 'La divisione riguarda la membrana, e avviene anche senza acidi nucleici.'),
    ],
)

m(
    'pb03-murchison',
    'il meteorite di Murchison',
    [k('Murchison')],
    'base',
    70,
    [v('g', 1, 30)],
    ['abs(g)'],
    '1',
    '0',
    'Dal meteorite di Murchison, caduto nel 1969 e ricco di carbonio organico, Deamer estrasse con un solvente la frazione apolare e ne mise \\({{g}}\\ \\mathrm{mg}\\) in acqua. Che cosa osservò?',
    'Dalla frazione apolare si formarono vescicole chiuse capaci di trattenere un colorante, dovute a molecole anfifile come acidi carbossilici a catena lunga: gli ingredienti per le membrane sono un prodotto comune della chimica cosmica.',
    choices=[
        ('formava vescicole chiuse capaci di trattenere un colorante', None),
        ('conteneva cellule fossili ancora vive', 'Nessuna cellula è stata trovata nel meteorite.'),
        ('formava cristalli di sale', 'L’estratto apolare conteneva molecole organiche anfifile.'),
        ('era privo di molecole organiche', 'Il meteorite contiene migliaia di molecole organiche.'),
        ('produceva ossigeno a contatto con l’acqua', 'L’esperimento cercava membrane, e trovò vescicole.'),
    ],
)

m(
    'pb03-ambienti',
    'ambienti per le prime membrane',
    [k('ambienti per')],
    'media',
    80,
    [v('s', 0.3, 0.8, 0.02)],
    ['abs(s)'],
    '1',
    '0',
    'Vescicole di acidi grassi messe in un’acqua con \\({{s}}\\ \\mathrm{mol/L}\\) di cloruro di sodio, magnesio e calcio si disfano. Quale ambiente favorisce invece le prime membrane, secondo Damer e Deamer?',
    'Il sale e gli ioni bivalenti destabilizzano le membrane di acidi grassi: le pozze delle sorgenti calde su terraferma, povere di sali e soggette a cicli di evaporazione e riempimento, concentrano le molecole e producono vescicole.',
    choices=[
        ('pozze di sorgenti calde su terraferma, povere di sali', None),
        ('l’oceano aperto', 'In acqua di mare nessuna delle miscele provate formò vescicole stabili.'),
        ('una salina ricca di magnesio', 'Magnesio e calcio fanno precipitare gli acidi grassi come saponi.'),
        ('il ghiaccio polare secco', 'Le membrane si formano in acqua liquida.'),
        ('l’atmosfera, sopra le nubi', 'La concentrazione delle molecole lì è troppo bassa.'),
    ],
)

m(
    'pb03-ph',
    'acidi grassi e pH',
    [k('acidi grassi')],
    'media',
    80,
    [v('n', 6, 26)],
    ['abs(n)'],
    '1',
    '0',
    'Un acido grasso di \\({{n}}\\) atomi di carbonio forma vescicole a pH vicino al suo pK; a pH molto alcalino forma soltanto micelle. Perché?',
    'A pH alcalino quasi tutte le teste sono carbossilati carichi, che si respingono e occupano più spazio: le molecole diventano coni e formano micelle. Vicino al pK, metà teste neutre e metà cariche si legano con legami a idrogeno e si impaccano in doppi strati.',
    choices=[
        ('le teste tutte cariche si respingono e favoriscono le micelle', None),
        ('a pH alcalino le code si spezzano', 'Le code restano intatte: cambia la carica delle teste.'),
        ('a pH alcalino le teste diventano apolari', 'A pH alcalino le teste perdono il protone e diventano cariche.'),
        ('le micelle si formano soltanto a pH acido', 'A pH acido le teste neutre formano gocce d’olio.'),
        ('il pH cambia la lunghezza delle catene', 'La lunghezza resta la stessa a ogni pH.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('biology-03')
