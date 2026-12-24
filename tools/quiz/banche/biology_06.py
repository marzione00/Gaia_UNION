# Banca di biology-06 «Chiralità e omochiralità» (2.6.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('biology-06')
k = lambda *p: cerca(C, *p)
B = Banca('biology-06', 80, 'Biologia', 'base', 'Chiralità e omochiralità · modelli parametrici')
m = B.modello


def sci(x, d=2):
    return '{{' + f'{x}/pow(10,floor(log10({x})))|{d}' + '}}\\cdot10^{' + '{{' + f'floor(log10({x}))' + '}}' + '}'


m(
    'pb06-chirale',
    'molecole chirali',
    [k('chiralità'), k('centro stereogenico')],
    'base',
    70,
    [v('mg', 5, 300, 5)],
    ['abs(mg)'],
    '1',
    '0',
    'Un campione di \\({{mg}}\\ \\mathrm{mg}\\) contiene glicina, \\(\\mathrm{H_2N{-}CH_2{-}COOH}\\), alanina, \\(\\mathrm{H_2N{-}CH(CH_3){-}COOH}\\), etanolo e acido acetico. Quale di queste molecole è chirale?',
    'Una molecola è chirale quando un carbonio porta quattro gruppi tutti diversi, un centro stereogenico. Nell’alanina il carbonio centrale porta un gruppo amminico, uno carbossilico, un metile e un idrogeno; nella glicina i due idrogeni uguali rendono la molecola achirale.',
    choices=[
        ('l’alanina', None),
        ('la glicina', 'Il carbonio centrale della glicina porta due idrogeni uguali.'),
        ('l’etanolo', 'Nessun carbonio dell’etanolo porta quattro gruppi diversi.'),
        ('l’acido acetico', 'Il metile e il carbossile non bastano a creare un centro stereogenico.'),
        ('tutte e quattro', 'Soltanto una delle quattro ha un carbonio con quattro gruppi diversi.'),
    ],
)

m(
    'pb06-stereoisomeri',
    'quanti stereoisomeri',
    [k('centro stereogenico'), k('enantiomeri')],
    'media',
    80,
    [v('n', 3, 8), v('g', 1, 40)],
    ['abs(n)'],
    'pow(2,n)',
    'risposta-pow(2,n)',
    'Un laboratorio sintetizza \\({{g}}\\ \\mathrm g\\) di una molecola con \\({{n}}\\) centri stereogenici e nessuna simmetria interna. Quanti stereoisomeri può avere al massimo?',
    'Ogni centro ha due configurazioni indipendenti: \\(2^{ {{n}} }={{risposta}}\\) stereoisomeri, raccolti in \\({{risposta/2}}\\) coppie di enantiomeri. Il ribosio ad anello, con quattro centri, ne ha sedici.',
    format='\\({{valore}}\\)',
    distractors=[
        ('2*n', 'Le configurazioni dei centri si combinano fra loro: il numero si moltiplica per due a ogni centro.'),
        ('n*n', 'Il numero cresce come una potenza di due.'),
        ('pow(2,n-1)', 'Quello è il numero delle coppie di enantiomeri.'),
        ('pow(2,n+1)', 'Ogni centro raddoppia il numero, partendo da uno.'),
    ],
)

m(
    'pb06-dl',
    'notazione D e L',
    [k('notazione D e L')],
    'base',
    70,
    [v('n', 50, 900, 25)],
    ['abs(n)'],
    '1',
    '0',
    'Un ribosoma costruisce una proteina di \\({{n}}\\) amminoacidi, e il DNA che la codifica contiene desossiribosio. Quali forme usa la vita terrestre?',
    'Le proteine sono fatte di L-amminoacidi, gli acidi nucleici di D-zuccheri: D-ribosio nell’RNA, D-desossiribosio nel DNA. Le lettere confrontano la struttura con quella della gliceraldeide, secondo il sistema di Fischer.',
    choices=[
        ('L-amminoacidi e D-zuccheri', None),
        ('D-amminoacidi e L-zuccheri', 'Quella sarebbe la vita speculare.'),
        ('L-amminoacidi e L-zuccheri', 'Gli zuccheri degli acidi nucleici sono della serie D.'),
        ('miscele racemiche di entrambi', 'La vita usa una sola forma di ciascuna classe.'),
        ('D-amminoacidi e D-zuccheri', 'Le proteine dei ribosomi usano L-amminoacidi.'),
    ],
)

m(
    'pb06-rs',
    'notazione R e S',
    [k('notazione R e S')],
    'media',
    80,
    [v('z', 6, 35)],
    ['abs(z)'],
    '1',
    '0',
    'In un centro stereogenico il gruppo di priorità più alta contiene un atomo con numero atomico \\({{z}}\\). Su che cosa si basa la notazione R e S di Cahn, Ingold e Prelog?',
    'I quattro gruppi si ordinano per priorità secondo il numero atomico; si guarda la molecola con il gruppo di priorità più bassa lontano dall’osservatore, e la forma è R se gli altri tre si susseguono in senso orario, S se in senso antiorario.',
    choices=[
        ('sull’ordine dei gruppi per numero atomico, letto con il più basso lontano', None),
        (
            'sul verso in cui la sostanza ruota la luce',
            'Il verso della rotazione è il segno (+) o (−), indipendente da R e S.',
        ),
        ('sul confronto con la gliceraldeide', 'Quella è la notazione D e L di Fischer.'),
        ('sulla massa totale della molecola', 'Contano i numeri atomici degli atomi legati al centro.'),
        ('sulla temperatura di fusione', 'Gli enantiomeri hanno la stessa temperatura di fusione.'),
    ],
)

m(
    'pb06-proprieta',
    'proprietà degli enantiomeri',
    [k('proprietà degli enantiomeri')],
    'base',
    70,
    [v('T', 20, 200, 5)],
    ['abs(T)'],
    '1',
    '0',
    'L’R-carvone fonde e bolle alle stesse temperature dell’S-carvone, per esempio entrambi a \\({{T}}\\ ^\\circ\\mathrm C\\) sotto la stessa pressione, eppure il primo sa di menta e il secondo di cumino. Perché?',
    'Due enantiomeri hanno gli stessi legami, le stesse distanze e gli stessi angoli, e quindi le stesse proprietà fisiche ordinarie. Si distinguono soltanto interagendo con qualcosa di chirale, come i recettori del naso, fatti di L-amminoacidi.',
    choices=[
        ('i recettori del naso sono chirali e distinguono le due forme', None),
        ('le due forme hanno formule diverse', 'Gli enantiomeri hanno la stessa formula.'),
        ('una delle due forme è impura', 'Anche due campioni puri hanno odori diversi.'),
        ('l’S-carvone ha legami più deboli', 'I legami e le loro energie sono identici.'),
        ('il naso misura la temperatura di ebollizione', 'Le temperature di ebollizione sono uguali.'),
    ],
)

m(
    'pb06-luce',
    'luce polarizzata e attività ottica',
    [k('luce polarizzata'), k('attività ottica')],
    'base',
    70,
    [v('c', 0.02, 0.50, 0.01)],
    ['abs(c)'],
    '1',
    '0',
    'Una soluzione di \\({{c|2}}\\ \\mathrm{g/mL}\\) di una miscela racemica viene attraversata da luce polarizzata in un piano. Che cosa si osserva all’analizzatore?',
    'Il polarizzatore lascia passare la componente che vibra in un piano. Ciascun enantiomero ruota quel piano, di angoli uguali e opposti; in un racemo i due contributi si annullano e il piano resta com’era.',
    choices=[
        ('nessuna rotazione del piano di vibrazione', None),
        ('una rotazione verso destra', 'I contributi delle due forme si annullano.'),
        ('una rotazione verso sinistra', 'I contributi delle due forme si annullano.'),
        ('la luce diventa polarizzata circolarmente', 'Il fenomeno osservato riguarda la rotazione del piano.'),
        ('la luce viene assorbita del tutto', 'La soluzione resta trasparente.'),
    ],
)

m(
    'pb06-rotazione',
    'rotazione specifica',
    [k('rotazione specifica'), k('polarimetro')],
    'media',
    90,
    [v('a', -150.0, 150.0, 0.5), v('l', 0.5, 2.0, 0.5), v('c', 0.02, 0.40, 0.01)],
    ['max(0,abs(a*l*c)-0.5)'],
    'a*l*c',
    'risposta-a*l*c',
    'Una sostanza ha rotazione specifica \\([\\alpha]={{a|1}}^\\circ\\). Di quanto ruota il piano della luce una sua soluzione di \\({{c|2}}\\ \\mathrm{g/mL}\\) in un tubo lungo \\({{l|1}}\\ \\mathrm{dm}\\)?',
    'Da \\([\\alpha]=\\alpha/(l\\,c)\\): \\(\\alpha={{a|1}}\\cdot{{l|1}}\\cdot{{c|2}}\\simeq{{risposta|1}}^\\circ\\). Il segno dice il verso: positivo per una sostanza destrogira, negativo per una levogira.',
    format='\\({{valore|1}}^\\circ\\)',
    distractors=[
        ('a*l*c*10', 'Il tubo è già misurato in decimetri.'),
        ('a/(l*c)', 'La rotazione è il prodotto di rotazione specifica, lunghezza e concentrazione.'),
        ('-a*l*c', 'Il segno della rotazione è quello della rotazione specifica.'),
        ('a*l*c*100', 'La concentrazione è già in grammi per millilitro.'),
    ],
)

m(
    'pb06-specifica',
    'misurare con il polarimetro',
    [k('polarimetro'), k('rotazione specifica')],
    'media',
    90,
    [v('al', -30.0, 30.0, 0.1), v('lc', 10, 40, 5), v('c', 0.05, 0.50, 0.01)],
    ['max(0,abs(al)-1)', 'max(0,300-abs(al/(lc/10*c)))'],
    'al/(lc/10*c)',
    'risposta-al/(lc/10*c)',
    'In un polarimetro una soluzione di \\({{c|2}}\\ \\mathrm{g/mL}\\), in un tubo di \\({{lc}}\\ \\mathrm{cm}\\), ruota la luce di \\({{al|1}}^\\circ\\). Quanto vale la rotazione specifica della sostanza?',
    'Con la lunghezza in decimetri, \\(l={{lc/10|1}}\\ \\mathrm{dm}\\): \\([\\alpha]=\\alpha/(l\\,c)\\simeq{{risposta|1}}^\\circ\\). Un valore negativo indica una sostanza levogira.',
    format='\\({{valore|1}}^\\circ\\)',
    distractors=[
        ('al/(lc*c)', 'La lunghezza va in decimetri.'),
        ('al*lc/10*c', 'La rotazione va divisa per lunghezza e concentrazione.'),
        ('-al/(lc/10*c)', 'Il segno della rotazione specifica è quello della rotazione misurata.'),
        ('al/(lc/10)', 'La rotazione va divisa anche per la concentrazione.'),
    ],
)

m(
    'pb06-ee',
    'eccesso enantiomerico',
    [k('eccesso enantiomerico')],
    'base',
    80,
    [v('L', 10, 200, 2), v('D', 10, 200, 2)],
    ['max(0,abs(L-D)-3)'],
    '(L-D)/(L+D)*100',
    'risposta-(L-D)/(L+D)*100',
    'Un campione contiene \\({{L}}\\ \\mathrm{mg}\\) di L-alanina e \\({{D}}\\ \\mathrm{mg}\\) di D-alanina. Quanto vale l’eccesso enantiomerico \\(ee=(L-D)/(L+D)\\) a favore della forma L?',
    'Si ottiene \\(ee=({{L}}-{{D}})/({{L}}+{{D}})\\simeq{{risposta|1}}\\%\\). Un valore negativo indica che prevale la forma D; un racemo ha eccesso nullo.',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('(L-D)/L*100', 'L’eccesso si calcola sul totale delle due forme.'),
        ('L/(L+D)*100', 'Quella è la frazione della forma L.'),
        ('(L-D)/D*100', 'L’eccesso si calcola sul totale delle due forme.'),
        ('(D-L)/(L+D)*100', 'L’eccesso a favore di L ha \\(L-D\\) al numeratore.'),
    ],
)

m(
    'pb06-isovalina',
    'l’isovalina dei meteoriti',
    [k('isovalina'), k('eccesso enantiomerico')],
    'base',
    80,
    [v('ee', 1.0, 30.0, 0.1)],
    ['abs(ee)'],
    '(1+ee/100)/2*100',
    'risposta-(1+ee/100)/2*100',
    'L’isovalina di una condrite ha un eccesso enantiomerico del \\({{ee|1}}\\%\\) a favore della forma L. Quale percentuale delle molecole è L?',
    'La frazione L vale \\((1+ee)/2=(1+{{ee/100|3}})/2\\), cioè il \\({{risposta|2}}\\%\\). Si può pensare la miscela come un racemo più una piccola parte di forma L pura.',
    format='\\({{valore|2}}\\%\\)',
    distractors=[
        ('50+ee', 'La frazione L vale \\((1+ee)/2\\).'),
        ('ee', 'Quello è l’eccesso, la differenza fra le due forme.'),
        ('(1-ee/100)/2*100', 'Quella è la frazione della forma D.'),
        ('(1+ee)/2', 'L’eccesso va espresso come frazione prima di usarlo.'),
    ],
)

m(
    'pb06-purezza',
    'purezza ottica',
    [k('eccesso enantiomerico'), k('rotazione specifica')],
    'media',
    90,
    [v('r', 2.0, 62.0, 0.1)],
    ['max(0,abs(r-33.25)-1)'],
    '50+50*r/66.5',
    'risposta-50-50*r/66.5',
    'Il saccarosio puro ha rotazione specifica \\(+66{,}5^\\circ\\). Un campione mescolato con il suo enantiomero ha rotazione specifica \\(+{{r|1}}^\\circ\\). Quale percentuale del campione è nella forma naturale?',
    'L’eccesso è il rapporto fra le due rotazioni, \\({{r|1}}/66{,}5\\simeq{{r/66.5|3}}\\); la forma naturale è \\((1+ee)/2\\), cioè il \\({{risposta|1}}\\%\\).',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('r/66.5*100', 'Quello è l’eccesso enantiomerico.'),
        ('50-50*r/66.5', 'Quella è la percentuale della forma speculare.'),
        ('66.5/r', 'L’eccesso è la rotazione misurata divisa per quella della forma pura.'),
        ('r/66.5*50', 'La forma prevalente vale \\((1+ee)/2\\).'),
    ],
)

m(
    'pb06-invertito',
    'lo zucchero invertito',
    [k('rotazione specifica'), k('attività ottica')],
    'alta',
    100,
    [v('w', 10, 90)],
    ['abs(w-50)'],
    '(w*52.7-(100-w)*92.4)/100',
    'risposta-(w*52.7-(100-w)*92.4)/100',
    'Una miscela contiene il \\({{w}}\\%\\) in massa di glucosio, \\([\\alpha]=+52{,}7^\\circ\\), e il resto di fruttosio, \\([\\alpha]=-92{,}4^\\circ\\). Quale rotazione specifica ha la miscela, riferita alla massa totale?',
    'Le rotazioni si sommano pesate con le frazioni in massa: \\({{w/100|2}}\\cdot52{,}7-{{1-w/100|2}}\\cdot92{,}4\\simeq{{risposta|1}}^\\circ\\). Entrambi gli zuccheri sono della serie D, eppure ruotano la luce in versi opposti.',
    format='\\({{valore|1}}^\\circ\\)',
    distractors=[
        ('(52.7-92.4)/2', 'Quella media vale soltanto per masse uguali.'),
        ('(w*52.7+(100-w)*92.4)/100', 'Il fruttosio è levogiro: il suo contributo è negativo.'),
        ('((100-w)*52.7-w*92.4)/100', 'Le frazioni dei due zuccheri sono scambiate.'),
        ('w*52.7/100', 'Va aggiunto il contributo del fruttosio.'),
    ],
)

m(
    'pb06-omochiralita',
    'l’omochiralità della vita',
    [k('omochiralità')],
    'base',
    70,
    [v('n', 20, 600, 20)],
    ['abs(n)'],
    '1',
    '0',
    'Alcuni batteri contengono D-alanina nella parete cellulare. In una proteina di \\({{n}}\\) amminoacidi fabbricata dai loro ribosomi, quali forme si trovano?',
    'L’omochiralità significa che le proteine fabbricate dai ribosomi usano soltanto L-amminoacidi. I D-amminoacidi delle pareti batteriche, di alcuni antibiotici e di certi veleni sono prodotti da enzimi speciali, fuori dai ribosomi.',
    choices=[
        ('soltanto L-amminoacidi', None),
        ('L e D in parti uguali', 'Le proteine dei ribosomi sono omochirali.'),
        ('soltanto D-amminoacidi', 'I D-amminoacidi della parete vengono da enzimi speciali.'),
        ('L-amminoacidi con un D ogni dieci', 'Un D-amminoacido destabilizzerebbe l’elica alfa.'),
        ('una forma scelta a caso per ogni proteina', 'Tutta la vita terrestre usa la stessa forma.'),
    ],
)

m(
    'pb06-inibizione',
    'inibizione incrociata',
    [k('inibizione incrociata')],
    'media',
    80,
    [v('n', 5, 60)],
    ['abs(n)'],
    '1',
    '0',
    'Uno stampo di RNA fatto di D-nucleotidi viene copiato in una miscela racemica di nucleotidi attivati. Dopo circa \\({{n}}\\) tentativi di aggiunta, che cosa accade, secondo gli esperimenti di Joyce del 1984?',
    'Un L-nucleotide incorporato all’estremità della catena in crescita ne blocca l’allungamento: è l’inibizione incrociata degli enantiomeri. Un sistema di copiatura basato sugli acidi nucleici difficilmente nasce in una miscela racemica.',
    choices=[
        ('la copiatura si ferma presto, bloccata da un L-nucleotide', None),
        (
            'la copiatura procede con nucleotidi delle due forme',
            'Il nucleotide speculare impedisce l’aggiunta del successivo.',
        ),
        ('la catena si avvolge in un’elica sinistrorsa', 'La catena smette di crescere.'),
        ('gli L-nucleotidi vengono ignorati', 'Gli L-nucleotidi vengono incorporati e bloccano la catena.'),
        ('la catena diventa più stabile', 'La geometria sbagliata interrompe la copiatura.'),
    ],
)

m(
    'pb06-catena',
    'una proteina da una miscela',
    [k('omochiralità'), k('inibizione incrociata')],
    'alta',
    110,
    [v('ee', 0.80, 0.998, 0.002), v('n', 10, 150, 5)],
    [
        'max(0,pow((1+ee)/2,n)*100-10)',
        'max(0,abs(n*(1+ee)/2-pow((1+ee)/2,n)*100)-1.5)',
        'max(0,95-pow((1+ee)/2,n)*100)',
        'max(0,abs(pow((1+ee)/2,n)*100-50)-3)',
    ],
    'pow((1+ee)/2,n)*100',
    'risposta-pow((1+ee)/2,n)*100',
    'Una catena di \\({{n}}\\) amminoacidi si forma scegliendo a caso le unità da una miscela con eccesso enantiomerico del \\({{ee*100|1}}\\%\\) a favore della forma L. Qual è la probabilità che siano tutte L?',
    'Ogni unità è L con probabilità \\((1+ee)/2={{(1+ee)/2|3}}\\); per \\({{n}}\\) unità indipendenti la probabilità è \\({{(1+ee)/2|3}}^{ {{n}} }\\simeq{{risposta|1}}\\%\\). Soltanto eccessi vicini al cento per cento rendono comuni le catene omochirali.',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('pow(ee,n)*100', 'La probabilità che un’unità sia L è \\((1+ee)/2\\).'),
        ('(1+ee)/2*100', 'Quella è la probabilità per una sola unità.'),
        ('(1-pow((1+ee)/2,n))*100', 'Quella è la probabilità che almeno un’unità sia D.'),
        ('n*(1+ee)/2', 'Quello è il numero medio di unità L nella catena.'),
    ],
)

m(
    'pb06-specchio',
    'la vita speculare',
    [k('vita speculare')],
    'media',
    80,
    [v('n', 60, 400, 2)],
    ['abs(n)'],
    '1',
    '0',
    'Nel 1992 il gruppo di Kent sintetizzò la proteasi dell’HIV, lunga \\({{n}}\\) unità nella sua forma naturale, usando soltanto D-amminoacidi. Come si comportava l’enzima speculare?',
    'L’enzima era attivo e tagliava soltanto proteine speculari: le leggi della chimica sono simmetriche, e una vita fatta di D-amminoacidi e L-zuccheri funzionerebbe allo stesso modo. Per questo l’omochiralità sarebbe una biofirma, qualunque forma prevalga.',
    choices=[
        ('era attivo e tagliava soltanto proteine speculari', None),
        ('era del tutto inattivo', 'L’enzima speculare funzionava.'),
        (
            'tagliava le proteine naturali più in fretta',
            'Il riconoscimento è chirale: l’enzima speculare riconosce i substrati speculari.',
        ),
        ('si trasformava spontaneamente nella forma naturale', 'La configurazione dei centri resta stabile.'),
        ('tagliava indifferentemente entrambe le forme', 'Gli enzimi riconoscono una sola forma.'),
    ],
)

m(
    'pb06-caso',
    'la miscela racemica e il caso',
    [k('miscela racemica')],
    'alta',
    100,
    [v('kk', 2, 14), vs('q', [1, 2.5, 4, 6.4])],
    ['abs(kk)'],
    '100/sqrt(q*pow(10,kk))',
    'risposta/(100/sqrt(q*pow(10,kk)))-1',
    'Una reazione senza catalizzatori chirali forma \\({{q}}\\cdot10^{ {{kk}} }\\) molecole chirali, ciascuna L o D a caso. Lo scarto tipico fra le due forme è circa \\(\\sqrt N\\). Qual è l’eccesso enantiomerico tipico?',
    'L’eccesso vale circa \\(\\sqrt N/N=1/\\sqrt N\\), cioè \\('
    + sci('risposta')
    + '\\%\\). Una miscela grande è racemica con ottima approssimazione; le fluttuazioni contano soltanto in sistemi minuscoli.',
    format='\\(' + sci('valore') + '\\%\\)',
    distractors=[
        ('100/(q*pow(10,kk))', 'Lo scarto tipico è \\(\\sqrt N\\), e l’eccesso \\(\\sqrt N/N\\).'),
        ('1/sqrt(q*pow(10,kk))', 'In percentuale il valore va moltiplicato per cento.'),
        ('100/cbrt(q*pow(10,kk))', 'Lo scarto tipico cresce come la radice quadrata di \\(N\\).'),
        ('100/sqrt(q*pow(10,kk))*10', 'L’eccesso è \\(1/\\sqrt N\\), senza fattori.'),
    ],
)

m(
    'pb06-circolare',
    'luce polarizzata circolarmente',
    [k('luce polarizzata circolarmente')],
    'media',
    80,
    [v('p', 2, 17, 0.5)],
    ['abs(p)'],
    '1',
    '0',
    'Nella nebulosa di Orione la luce infrarossa è polarizzata circolarmente fino al \\({{p|1}}\\%\\). In che modo una luce così può creare un eccesso enantiomerico?',
    'Nella luce polarizzata circolarmente il campo elettrico ruota mentre l’onda avanza: è chirale, e distrugge un enantiomero un poco più in fretta dell’altro. In laboratorio produce eccessi di qualche per cento al massimo.',
    choices=[
        ('distrugge un enantiomero un poco più in fretta dell’altro', None),
        ('trasforma tutte le molecole nella forma L', 'Gli eccessi prodotti arrivano a qualche per cento.'),
        ('scalda la nube fino a fondere i grani', 'L’effetto è chimico e selettivo.'),
        ('crea nuovi atomi di carbonio', 'La luce modifica le molecole esistenti.'),
        ('ruota il piano della luce già polarizzata', 'Quella è l’attività ottica delle sostanze chirali.'),
    ],
)

m(
    'pb06-minerali',
    'superfici chirali dei minerali',
    [k('superfici chirali')],
    'media',
    80,
    [v('d', 1, 40)],
    ['abs(d)'],
    '1',
    '0',
    'Una pozza di \\({{d}}\\ \\mathrm m\\) ha il fondo ricoperto da cristalli di calcite con una sola faccia esposta. Come può favorire una forma di un amminoacido?',
    'Alcune facce dei cristalli sono chirali: certe facce della calcite adsorbono un enantiomero dell’acido aspartico più dell’altro, e il quarzo esiste in forme destrorse e sinistrorse. In una regione dove prevale una faccia, la superficie seleziona una forma.',
    choices=[
        ('adsorbendo un enantiomero più dell’altro sulla faccia chirale', None),
        ('sciogliendo tutti gli amminoacidi D', 'La selezione è parziale e avviene per adsorbimento.'),
        ('emettendo luce polarizzata', 'La calcite agisce come superficie, senza emettere luce.'),
        ('creando nuovi centri stereogenici', 'La superficie separa le forme già presenti.'),
        ('in nessun modo, perché i cristalli sono achirali', 'Molte facce cristalline sono chirali.'),
    ],
)

m(
    'pb06-debole',
    'la forza nucleare debole',
    [k('forza nucleare debole')],
    'alta',
    110,
    [v('g', 1, 200)],
    ['abs(g)'],
    'g/89.09*6.022e23*1e-17',
    'risposta/(g/89.09*6.022e23*1e-17)-1',
    'La forza nucleare debole darebbe all’equilibrio un eccesso enantiomerico di circa una parte su \\(10^{17}\\). In \\({{g}}\\ \\mathrm g\\) di alanina, \\(89{,}09\\ \\mathrm{g/mol}\\), quante molecole della forma favorita ci sarebbero in più?',
    'Le molecole sono \\({{g}}/89{,}09\\cdot6{,}022\\cdot10^{23}\\); la differenza fra le due forme è \\(ee\\cdot N\\simeq'
    + sci('risposta')
    + '\\). Su \\(10^{23}\\) molecole l’effetto è quasi invisibile, e molti lo considerano trascurabile.',
    format='\\(' + sci('valore') + '\\)',
    distractors=[
        ('g/89.09*6.022e23', 'Soltanto una parte su \\(10^{17}\\) è in eccesso.'),
        ('g*6.022e23*1e-17', 'La massa va divisa per la massa molare.'),
        ('g/89.09*6.022e23*1e-17/2', 'La differenza fra le due forme è \\(ee\\cdot N\\).'),
        ('g/89.09*6.022e23*1e-7', 'L’eccesso è una parte su \\(10^{17}\\).'),
    ],
)

m(
    'pb06-metil',
    'gli alfa-metil amminoacidi',
    [k('alfa-metil'), k('isovalina')],
    'media',
    80,
    [v('ee', 2.0, 18.5, 0.1)],
    ['abs(ee)'],
    '1',
    '0',
    'Cronin e Pizzarello misurarono un eccesso L del \\({{ee|1}}\\%\\) nell’isovalina di Murchison, un α-metil amminoacido. Perché scelsero proprio queste molecole?',
    'Gli α-metil amminoacidi hanno un metile al posto dell’idrogeno sul carbonio centrale: la vita terrestre li usa poco o niente, e quindi una contaminazione è improbabile; inoltre, privi di quell’idrogeno, si racemizzano molto lentamente in acqua.',
    choices=[
        ('sono estranei alla vita terrestre e si racemizzano molto lentamente', None),
        ('sono gli amminoacidi più comuni delle proteine', 'L’isovalina è rarissima negli organismi.'),
        ('ruotano la luce più di ogni altro amminoacido', 'La scelta riguarda contaminazione e stabilità.'),
        ('sono achirali', 'L’isovalina è chirale, e per questo ha un eccesso misurabile.'),
        ('si formano soltanto per opera della vita', 'Si formano nei corpi di origine dei meteoriti senza vita.'),
    ],
)

m(
    'pb06-racemizzazione',
    'la racemizzazione come termometro',
    [k('racemizzazione')],
    'alta',
    110,
    [v('a', 1.5, 20.0, 0.1), v('b', 0.2, 15.0, 0.1)],
    ['max(0,a-b-0.3)'],
    'ln(a/b)',
    'risposta-ln(a/b)',
    'In un campione l’isovalina, che quasi non si racemizza, ha eccesso del \\({{a|1}}\\%\\) e l’alanina del \\({{b|1}}\\%\\). Se i due eccessi iniziali erano uguali e quello dell’alanina decade come \\(ee_0\\,e^{-2kt}\\), quanto vale \\(2kt\\)?',
    'Da \\(e^{-2kt}={{b|1}}/{{a|1}}\\) si ricava \\(2kt=\\ln({{a|1}}/{{b|1}})\\simeq{{risposta|2}}\\). Con la costante di racemizzazione dell’alanina si ottiene il tempo passato in condizioni umide.',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('(a-b)/a', 'Quella è la frazione di eccesso perduta.'),
        ('log10(a/b)', 'L’esponenziale richiede il logaritmo naturale.'),
        ('a/b', 'Il tempo compare nell’esponente: serve il logaritmo.'),
        ('ln(a/b)*2', 'Il fattore due è già compreso in \\(2kt\\).'),
    ],
    avanzato=True,
)

FR = 'ee0*pow(g,n)/sqrt(1+ee0*ee0*(pow(g,2*n)-1))*100'
m(
    'pb06-frank',
    'il modello di Frank',
    [k('modello di Frank'), k('autocatalisi')],
    'alta',
    110,
    [vs('ee0', [0.001, 0.002, 0.005, 0.01, 0.02, 0.05, 0.1]), v('g', 1.5, 5.0, 0.5), v('n', 1, 10)],
    [
        'max(0,99-' + FR + ')',
        'max(0,' + FR + '-1)',
        'max(0,abs(ee0*pow(g,n)/(1+ee0*pow(g,n))*100-' + FR + ')-2)',
        'max(0,abs(ee0*pow(g,n)/(1+ee0*pow(g,n))-ee0*pow(g,n-1)/sqrt(1+ee0*ee0*(pow(g,2*n-2)-1)))*100-2)',
    ],
    FR,
    'risposta-' + FR,
    'Nel modello del laboratorio un sistema autocatalitico parte da un eccesso del \\({{ee0*100|1}}\\%\\) e lo amplifica con guadagno \\(g={{g|1}}\\) per ciclo, secondo \\(ee_n=ee_0g^n/\\sqrt{1+ee_0^2(g^{2n}-1)}\\). Quanto vale l’eccesso dopo \\({{n}}\\) cicli?',
    'Si ha \\(ee_0g^n\\simeq{{ee0*pow(g,n)|3}}\\), e il denominatore vale \\({{sqrt(1+ee0*ee0*(pow(g,2*n)-1))|3}}\\): \\(ee_{ {{n}} }\\simeq{{risposta|1}}\\%\\). Finché l’eccesso è piccolo cresce in modo esponenziale, poi si avvicina al cento per cento.',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('ee0*pow(g,n)/(1+ee0*pow(g,n))*100', 'Il denominatore è \\(\\sqrt{1+ee_0^2(g^{2n}-1)}\\).'),
        ('ee0*g*n*100', 'Il guadagno si moltiplica a ogni ciclo.'),
        ('ee0*100', 'L’eccesso iniziale viene amplificato a ogni ciclo.'),
        (
            'ee0*pow(g,n-1)/sqrt(1+ee0*ee0*(pow(g,2*n-2)-1))*100',
            'Il guadagno si applica in ciascuno degli \\(n\\) cicli.',
        ),
    ],
)

Y = 'ln((f/sqrt(1-f*f))/(ee0/sqrt(1-ee0*ee0)))/ln(g)'
m(
    'pb06-cicli',
    'quanti cicli servono',
    [k('autocatalisi'), k('modello di Frank')],
    'alta',
    120,
    [vs('ee0', [0.001, 0.002, 0.005, 0.01, 0.02]), v('g', 1.5, 5.0, 0.5), vs('f', [0.9, 0.95, 0.99])],
    ['abs(g)'],
    f'ceil({Y})',
    f'risposta-ceil({Y})',
    'Nel modello di Frank la grandezza \\(y=ee/\\sqrt{1-ee^2}\\) viene moltiplicata per \\(g={{g|1}}\\) a ogni ciclo. Partendo da \\(ee_0={{ee0*100|1}}\\%\\), quanti cicli servono per superare il \\({{f*100}}\\%\\)?',
    'Il valore richiesto è \\(y={{f/sqrt(1-f*f)|3}}\\), quello iniziale \\(y_0\\simeq{{ee0/sqrt(1-ee0*ee0)|4}}\\); serve \\(g^n\\ge y/y_0\\), cioè \\(n\\ge{{'
    + Y
    + '|2}}\\): \\({{risposta}}\\) cicli.',
    format='\\({{valore}}\\)',
    distractors=[
        (f'ceil({Y})+1', 'Basta il primo intero che supera il valore richiesto.'),
        (f'ceil({Y})-1', 'Con un ciclo in meno l’eccesso resta sotto la soglia.'),
        ('ceil(ln(f/ee0)/ln(g))', 'La grandezza amplificata è \\(y=ee/\\sqrt{1-ee^2}\\).'),
        (f'ceil({Y}*ln(g))', 'Il logaritmo del rapporto va diviso per \\(\\ln g\\).'),
    ],
    avanzato=True,
)

m(
    'pb06-soai',
    'la reazione di Soai',
    [k('reazione di Soai')],
    'media',
    80,
    [v('e', 0.1, 2.0, 0.05)],
    ['abs(e)'],
    '1',
    '0',
    'Nella reazione di Soai un eccesso iniziale dello \\({{e|2}}\\%\\) diventa, dopo alcuni cicli, superiore al \\(99\\%\\). Perché questa reazione dimostra il modello di Frank senza spiegare da sola le origini della vita?',
    'Un alcol chirale catalizza la formazione di altre molecole di se stesso con la stessa chiralità, e gli enantiomeri opposti si legano in coppie inattive: autocatalisi e inibizione, come nel modello di Frank. I suoi reagenti a base di zinco però reagiscono con l’acqua, e la rendono estranea alla chimica prebiotica.',
    choices=[
        ('realizza autocatalisi e inibizione, ma usa reagenti incompatibili con l’acqua', None),
        (
            'produce sempre la forma L, qualunque sia l’eccesso iniziale',
            'La forma che vince dipende dall’eccesso iniziale.',
        ),
        ('avviene soltanto nello spazio', 'È una reazione di laboratorio.'),
        ('richiede un enzima', 'Il catalizzatore è il prodotto stesso, una piccola molecola.'),
        ('riduce l’eccesso iniziale', 'La reazione amplifica l’eccesso.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('biology-06')
