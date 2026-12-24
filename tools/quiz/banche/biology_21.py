# Banca di biology-21 «Crescita delle popolazioni microbiche» (2.6.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('biology-21')
k = lambda *p: cerca(C, *p)
B = Banca('biology-21', 95, 'Biologia', 'base', 'Crescita delle popolazioni microbiche · modelli parametrici')
m = B.modello


def sci(x, d=2):
    return '{{' + f'{x}/pow(10,floor(log10({x})))|{d}' + '}}\\cdot10^{' + '{{' + f'floor(log10({x}))' + '}}' + '}'


m(
    'pb21-generazioni',
    'la scissione binaria',
    [k('scissione binaria'), k('crescita esponenziale')],
    'media',
    90,
    [vs('N0', [1, 10, 100, 1000]), vs('g', [17, 22, 23, 26, 28, 33, 35, 38, 41, 43, 47]), v('t', 1, 8)],
    ['abs(g)'],
    'N0*pow(2,t*60/g)',
    'risposta/(N0*pow(2,t*60/g))-1',
    'Un brodo riceve \\({{N0}}\\) cellule di un batterio che si divide per scissione binaria ogni \\({{g}}\\) minuti. Quante cellule ci sono dopo \\({{t}}\\) ore, se la crescita resta esponenziale?',
    'Le generazioni sono \\({{t}}\\cdot60/{{g}}\\simeq{{t*60/g|2}}\\), e la popolazione vale \\({{N0}}\\cdot2^{ {{t*60/g|2}} }\\simeq'
    + sci('risposta')
    + '\\). Ogni cellula figlia si divide a sua volta: per questo la crescita è esponenziale.',
    format='\\(' + sci('valore') + '\\)',
    distractors=[
        ('N0*2*t*60/g', 'Le cellule raddoppiano a ogni generazione: la crescita è esponenziale.'),
        ('N0*pow(2,t/g)', 'Il tempo va espresso in minuti, come il tempo di raddoppio.'),
        ('N0*exp(t*60/g)', 'A ogni generazione il fattore è 2, perché ogni cellula si divide in due.'),
        ('pow(2,t*60/g)', 'Va moltiplicato per il numero iniziale di cellule.'),
    ],
)

m(
    'pb21-raddoppio',
    'dal grafico al tempo di raddoppio',
    [k('tempo di raddoppio')],
    'media',
    90,
    [v('e1', 2, 5), v('de', 1, 6), v('t', 2, 12)],
    ['abs(de)'],
    't*60*0.30103/de',
    'risposta-t*60*0.30103/de',
    'In una coltura la densità passa da \\(10^{ {{e1}} }\\) a \\(10^{ {{e1+de}} }\\) cellule per millilitro in \\({{t}}\\) ore. Quanto vale il tempo di raddoppio, in minuti?',
    'Un fattore \\(10^{ {{de}} }\\) contiene \\({{de}}/\\log_{10}2\\simeq{{de/0.30103|2}}\\) raddoppi; il tempo di raddoppio è \\({{t*60}}/{{de/0.30103|2}}\\simeq{{risposta|1}}\\) minuti.',
    format='\\({{valore|1}}\\ \\mathrm{min}\\)',
    distractors=[
        ('t*60/de', 'Un fattore dieci contiene circa 3,32 raddoppi.'),
        ('t*60*0.693/de', 'I raddoppi in un fattore dieci sono \\(\\log_2 10\\simeq3{,}32\\).'),
        ('t*0.30103/de', 'La risposta va data in minuti.'),
        ('t*60/(de*3)', 'Un fattore dieci contiene \\(\\log_2 10\\simeq3{,}32\\) raddoppi.'),
    ],
)

m(
    'pb21-tasso',
    'il tasso specifico di crescita',
    [k('tasso specifico')],
    'base',
    80,
    [v('g', 10, 120, 5)],
    ['max(0,abs(g-50)-1)'],
    '0.693*60/g',
    'risposta-0.693*60/g',
    'Un batterio ha tempo di raddoppio di \\({{g}}\\) minuti. Quanto vale il suo tasso specifico di crescita \\(r=\\ln2/g\\), all’ora?',
    'Si ha \\(r=0{,}693/{{g}}\\ \\mathrm{min^{-1}}\\), cioè \\(0{,}693\\cdot60/{{g}}\\simeq{{risposta|3}}\\) all’ora. Con \\(N=N_0e^{rt}\\) la popolazione si moltiplica per \\(e\\) ogni \\(1/r\\) ore.',
    format='\\({{valore|3}}\\ \\mathrm{h^{-1}}\\)',
    distractors=[
        ('0.693/g', 'Quel valore è al minuto.'),
        ('60/g', 'Quello è il numero di generazioni all’ora: il tasso contiene \\(\\ln2\\).'),
        ('0.301*60/g', 'Il tasso usa il logaritmo naturale di 2.'),
        ('g/(0.693*60)', 'Il tasso è inversamente proporzionale al tempo di raddoppio.'),
    ],
)

m(
    'pb21-pendenza',
    'la scala semilogaritmica',
    [k('scala semilogaritmica')],
    'media',
    90,
    [v('s', 0.10, 2.00, 0.05)],
    ['abs(s)'],
    '0.30103/s*60',
    'risposta-0.30103/s*60',
    'Su un grafico con il logaritmo decimale della densità in ordinata, la fase esponenziale di una coltura è una retta con pendenza \\({{s|2}}\\) all’ora. Quanto vale il tempo di raddoppio, in minuti?',
    'Un raddoppio corrisponde a \\(\\log_{10}2\\simeq0{,}301\\) in ordinata: \\(g=0{,}301/{{s|2}}\\ \\mathrm h\\simeq{{risposta|1}}\\ \\mathrm{min}\\). Sulla scala semilogaritmica la crescita esponenziale è una retta.',
    format='\\({{valore|1}}\\ \\mathrm{min}\\)',
    distractors=[
        ('60/s', 'La pendenza è in ordini di grandezza: un raddoppio vale 0,301.'),
        ('0.693/s*60', 'In ordinata c’è il logaritmo decimale.'),
        ('0.30103/s', 'Quel valore è in ore.'),
        ('s*0.30103*60', 'Il tempo di raddoppio è inversamente proporzionale alla pendenza.'),
    ],
)

m(
    'pb21-latenza',
    'la fase di latenza',
    [k('fase di latenza')],
    'base',
    70,
    [v('w', 1, 20)],
    ['abs(w)'],
    '1',
    '0',
    'Cellule conservate \\({{w}}\\) settimane in frigorifero vengono trasferite in brodo fresco a 37 °C. Per qualche ora il loro numero resta costante. Che cosa sta accadendo?',
    'È la fase di latenza: le cellule si adattano al nuovo ambiente, sintetizzano gli enzimi per il nutrimento disponibile e riparano i danni. È lunga per cellule a digiuno, al freddo o danneggiate, breve per cellule prese da una coltura in crescita.',
    choices=[
        ('le cellule si adattano, sintetizzano enzimi e riparano danni', None),
        ('le cellule sono morte', 'Dopo la latenza la coltura cresce.'),
        ('il nutrimento è già esaurito', 'Il brodo è fresco e ricco di nutrimento.'),
        (
            'le cellule si dividono e muoiono allo stesso ritmo',
            'Quella descrizione si adatta meglio alla fase stazionaria.',
        ),
        ('è la fase di morte', 'Nella fase di morte il numero di cellule vive diminuisce.'),
    ],
)

m(
    'pb21-esponenziale',
    'quando misurare',
    [k('fase esponenziale')],
    'base',
    70,
    [v('V', 50, 490, 20)],
    ['abs(V)'],
    '1',
    '0',
    'Da una coltura di \\({{V}}\\ \\mathrm{mL}\\) si vuole misurare il tempo di raddoppio di un ceppo. In quale tratto della curva semilogaritmica conviene prelevare i campioni?',
    'Nella fase esponenziale le cellule si dividono al ritmo massimo permesso da quel terreno, sono più uniformi, e il grafico semilogaritmico è una retta la cui pendenza dà il tempo di raddoppio.',
    choices=[
        ('nel tratto rettilineo della fase esponenziale', None),
        ('durante la latenza iniziale', 'Nella latenza le cellule quasi non si dividono.'),
        ('nella fase stazionaria', 'Nella fase stazionaria il numero è costante.'),
        ('nella fase di morte', 'Nella fase di morte le cellule vive diminuiscono.'),
        ('in un tratto qualsiasi, con lo stesso risultato', 'La pendenza cambia da una fase all’altra.'),
    ],
)

m(
    'pb21-stazionaria',
    'la fase stazionaria',
    [k('fase stazionaria')],
    'base',
    70,
    [v('h', 6, 30)],
    ['abs(h)'],
    '1',
    '0',
    'Dopo \\({{h}}\\) ore una coltura discontinua smette di crescere; il glucosio del terreno è esaurito e il pH è sceso. In quale fase si trova?',
    'È la fase stazionaria: il nutrimento limitante è finito o i prodotti del metabolismo hanno reso l’ambiente sfavorevole. Molte cellule rallentano il metabolismo, rinforzano la parete e producono proteine protettive; alcune formano spore.',
    choices=[
        ('fase stazionaria', None),
        ('fase di latenza', 'La latenza precede la crescita.'),
        ('fase esponenziale', 'La crescita si è fermata.'),
        ('fase di morte', 'Nella fase di morte il numero di cellule vive diminuisce.'),
        ('diauxia', 'La diauxia è una pausa fra due zuccheri, con la crescita che poi riprende.'),
    ],
)

m(
    'pb21-morte',
    'la fase di morte',
    [k('fase di morte')],
    'media',
    90,
    [v('a', 7, 9), v('d', 1, 5), v('t', 2, 30)],
    ['abs(d)'],
    't*0.30103/d',
    'risposta-t*0.30103/d',
    'Nella fase di morte le cellule vive di una coltura scendono da \\(10^{ {{a}} }\\) a \\(10^{ {{a-d}} }\\) per millilitro in \\({{t}}\\) giorni, lungo una retta del grafico semilogaritmico. In quanto tempo si dimezzano?',
    'La diminuzione è esponenziale: \\({{d}}\\) ordini di grandezza in \\({{t}}\\) giorni, e un dimezzamento vale 0,301 ordini. Il tempo di dimezzamento è \\({{t}}\\cdot0{,}301/{{d}}\\simeq{{risposta|2}}\\) giorni.',
    format='\\({{valore|2}}\\) giorni',
    distractors=[
        ('t/d', 'Quello è il tempo per un fattore dieci.'),
        ('t*0.693/d', 'In ordinata c’è il logaritmo decimale.'),
        ('t*0.30103*d', 'Più ordini di grandezza nello stesso tempo significano dimezzamenti più rapidi.'),
        ('t/(2*d)', 'Un dimezzamento vale 0,301 ordini di grandezza.'),
    ],
)

m(
    'pb21-piastra',
    'il conteggio su piastra',
    [k('conteggio su piastra'), k('unità formanti')],
    'media',
    90,
    [v('c', 30, 300), vs('V', [0.1, 0.2, 0.5, 1]), v('d', 3, 8)],
    ['abs(c)'],
    'c/V*pow(10,d)',
    'risposta/(c/V*pow(10,d))-1',
    'Un campione è diluito fino a \\(10^{-{{d}}}\\). Stendendo \\({{V}}\\ \\mathrm{mL}\\) dell’ultima diluizione crescono \\({{c}}\\) colonie. Quale concentrazione aveva il campione?',
    'Si divide per il volume e si moltiplica per il fattore di diluizione: \\({{c}}/{{V}}\\cdot10^{ {{d}} }\\simeq'
    + sci('risposta')
    + '\\) UFC/mL.',
    format='\\(' + sci('valore') + '\\ \\mathrm{UFC/mL}\\)',
    distractors=[
        ('c*V*pow(10,d)', 'Le colonie vanno divise per il volume steso.'),
        ('c/V*10*d', 'Ogni diluizione divide per dieci, e i fattori si moltiplicano.'),
        ('c*pow(10,d)', 'Va considerato il volume steso sulla piastra.'),
        ('c/V*pow(10,d-1)', 'Il fattore di diluizione complessivo è \\(10^{ {{d}} }\\).'),
    ],
)

m(
    'pb21-ufc',
    'unità formanti colonia',
    [k('unità formanti')],
    'base',
    70,
    [v('c', 30, 300, 10)],
    ['abs(c)'],
    '1',
    '0',
    'Una piastra mostra \\({{c}}\\) colonie. Perché il risultato si esprime in unità formanti colonia, invece che in cellule?',
    'Ogni colonia nasce da un’unità capace di dividersi, che può essere una cellula isolata o un gruppetto di cellule unite; inoltre il metodo conta soltanto le cellule che crescono su quel terreno.',
    choices=[
        ('una colonia può nascere da un gruppetto di cellule unite', None),
        ('ogni colonia contiene una sola cellula', 'Una colonia visibile contiene milioni di cellule.'),
        ('le cellule morte formano colonie più piccole', 'Le cellule morte restano incapaci di dividersi.'),
        ('il conteggio include le spore inattive', 'Contano soltanto le unità che germinano e si dividono.'),
        ('è soltanto un’unità di misura del volume', 'L’unità esprime un numero di colonie.'),
    ],
)

m(
    'pb21-anomalia',
    'la grande anomalia del conteggio su piastra',
    [k('grande anomalia')],
    'media',
    90,
    [v('a', 8, 10), v('e', 4, 7), v('c', 1.0, 9.5, 0.5)],
    ['max(0,a-e-1.5)'],
    'pow(10,a-e)/c',
    'risposta/(pow(10,a-e)/c)-1',
    'Un grammo di suolo contiene, al microscopio, \\(10^{ {{a}} }\\) cellule; sulle piastre crescono \\({{c|1}}\\cdot10^{ {{e}} }\\) UFC. Quante volte più numerose sono le cellule viste al microscopio?',
    'Il rapporto è \\(10^{ {{a}} }/({{c|1}}\\cdot10^{ {{e}} })\\simeq'
    + sci('risposta')
    + '\\). Molte cellule sono vive ma crescono troppo lentamente o richiedono condizioni assenti dal terreno di laboratorio: è la grande anomalia del conteggio su piastra.',
    format='\\(' + sci('valore') + '\\)',
    distractors=[
        ('c*pow(10,e-a)', 'Il rapporto richiesto mette il conteggio al microscopio al numeratore.'),
        ('pow(10,a-e)', 'Va considerato anche il fattore \\({{c|1}}\\).'),
        ('c*pow(10,a-e)', 'Il fattore \\({{c|1}}\\) sta al denominatore.'),
        ('(a-e)/c', 'Gli esponenti indicano ordini di grandezza: il rapporto è una potenza di dieci.'),
    ],
)

m(
    'pb21-torbidita',
    'la torbidità',
    [k('torbidità')],
    'media',
    80,
    [v('f', 10, 98, 4)],
    ['abs(f)'],
    '1',
    '0',
    'Una coltura entra nella fase di morte: le cellule vive calano di \\({{f}}\\) volte, ma l’assorbanza a 600 nm resta quasi costante. Perché?',
    'La torbidità misura la luce diffusa dalla biomassa, viva o morta. Le cellule morte restano intatte a lungo e intorbidiscono ancora il terreno: un metodo che conta tutte le cellule mostra una fase di morte molto più lenta.',
    choices=[
        ('le cellule morte restano intatte e diffondono ancora la luce', None),
        (
            'le cellule morte assorbono più luce di quelle vive',
            'La torbidità tratta allo stesso modo cellule vive e morte.',
        ),
        ('lo spettrofotometro conta soltanto le cellule vive', 'La torbidità misura la biomassa complessiva.'),
        ('il terreno si colora durante la fase di morte', 'La misura dipende dalle cellule sospese.'),
        ('la coltura sta ancora crescendo', 'Le cellule vive diminuiscono.'),
    ],
)

m(
    'pb21-logistica',
    'la crescita logistica',
    [k('crescita logistica'), k('capacità portante')],
    'media',
    110,
    [v('K', 100, 1000, 50), vs('N0', [5, 10, 20]), v('r', 0.10, 0.60, 0.05), v('t', 2, 30)],
    ['max(0,0.9*K-K/(1+(K/N0-1)*exp(-r*t)))', 'max(0,K/(1+(K/N0-1)*exp(-r*t))-2*N0)', 'max(0,8.5-r*t)'],
    'K/(1+(K/N0-1)*exp(-r*t))',
    'risposta-K/(1+(K/N0-1)*exp(-r*t))',
    'Una popolazione cresce in modo logistico con capacità portante \\(K={{K}}\\), tasso intrinseco \\(r={{r|2}}\\) per unità di tempo e \\(N_0={{N0}}\\). Quanti individui ci sono a \\(t={{t}}\\)?',
    'Con \\(N(t)=K/(1+(K/N_0-1)e^{-rt})\\) si ottiene \\({{K}}/(1+{{K/N0-1|0}}\\cdot e^{-{{r*t|2}}})\\simeq{{risposta|0}}\\). Il fattore \\(1-N/K\\) frena la crescita man mano che la popolazione si avvicina alla capacità portante.',
    format='\\({{valore|0}}\\)',
    distractors=[
        ('N0*exp(r*t)', 'Il fattore \\(1-N/K\\) rallenta la crescita.'),
        ('K*(1-exp(-r*t))', 'La curva logistica parte con un tratto esponenziale.'),
        ('K/2', 'Metà della capacità si raggiunge soltanto al punto di flesso.'),
        ('r*K/4', 'Quella è la velocità massima di crescita; la domanda chiede il numero di individui.'),
    ],
)

m(
    'pb21-flesso',
    'il punto di flesso',
    [k('punto di flesso')],
    'media',
    100,
    [v('K', 100, 2000, 100), v('N0', 2, 50), v('r', 0.05, 1.00, 0.05)],
    ['max(0,K/N0-3)', 'max(0,20-K/N0)'],
    'ln(K/N0-1)/r',
    'risposta-ln(K/N0-1)/r',
    'Una popolazione logistica parte da \\(N_0={{N0}}\\), con capacità portante \\(K={{K}}\\) e tasso intrinseco \\(r={{r|2}}\\). Dopo quanto tempo cresce più in fretta?',
    'La crescita è massima a metà della capacità, al punto di flesso: \\(t^*=\\ln(K/N_0-1)/r=\\ln{{K/N0-1|2}}/{{r|2}}\\simeq{{risposta|2}}\\). In quel momento la velocità vale \\(rK/4\\).',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('ln(K/N0)/r', 'Nella formula compare \\(K/N_0-1\\).'),
        ('ln(K/(2*N0))/r', 'Il punto di flesso segue da \\(\\ln(K/N_0-1)/r\\).'),
        ('(K/N0-1)/r', 'Serve il logaritmo naturale.'),
        ('ln(K/N0-1)*r', 'Il tempo è inversamente proporzionale al tasso.'),
    ],
)

m(
    'pb21-vmax',
    'la velocità massima',
    [k('capacità portante'), k('punto di flesso')],
    'base',
    80,
    [v('r', 0.10, 1.00, 0.05), v('K', 100, 2000, 50)],
    ['abs(r)'],
    'r*K/4',
    'risposta-r*K/4',
    'Una popolazione logistica ha tasso intrinseco \\(r={{r|2}}\\) per giorno e capacità portante \\(K={{K}}\\). Quanti individui al giorno aggiunge, al massimo?',
    'La velocità \\(rN(1-N/K)\\) è una parabola in \\(N\\) con il massimo a \\(N=K/2\\), dove vale \\(rK/4={{r|2}}\\cdot{{K}}/4\\simeq{{risposta|1}}\\) individui al giorno.',
    format='\\({{valore|1}}\\)',
    distractors=[
        ('r*K/2', 'A metà capacità il fattore \\(1-N/K\\) vale 1/2, e \\(N=K/2\\).'),
        ('r*K', 'Quella velocità richiederebbe la capacità piena senza freno.'),
        ('K/4', 'Va moltiplicato per il tasso intrinseco.'),
        ('K/2', 'La velocità massima contiene il tasso intrinseco.'),
    ],
)

m(
    'pb21-monod',
    'l’equazione di Monod',
    [k('equazione di Monod'), k('tasso massimo')],
    'media',
    90,
    [v('mm', 0.20, 1.50, 0.05), v('Ks', 0.5, 10.0, 0.5), v('S', 0.2, 20.0, 0.2)],
    ['max(0,S/Ks-0.05)', 'max(0,abs(S-Ks)-0.1*Ks)', 'max(0,30*Ks-S)'],
    'mm*S/(Ks+S)',
    'risposta-mm*S/(Ks+S)',
    'Un batterio ha \\(\\mu_\\mathrm{max}={{mm|2}}\\) all’ora e costante di semisaturazione \\(K_s={{Ks|1}}\\ \\mathrm{mg/L}\\). Quale tasso specifico di crescita raggiunge con \\({{S|1}}\\ \\mathrm{mg/L}\\) di nutrimento?',
    'Con l’equazione di Monod \\(\\mu={{mm|2}}\\cdot{{S|1}}/({{Ks|1}}+{{S|1}})\\simeq{{risposta|3}}\\) all’ora. La forma è quella di Michaelis e Menten: lineare a bassa concentrazione, satura ad alta.',
    format='\\({{valore|3}}\\ \\mathrm{h^{-1}}\\)',
    distractors=[
        ('mm*S/Ks', 'La crescita si satura: al denominatore compare \\(K_s+S\\).'),
        ('mm/2', 'Metà del massimo si ottiene soltanto con \\(S=K_s\\).'),
        ('mm*Ks/(Ks+S)', 'Al numeratore va la concentrazione del nutrimento.'),
        ('mm', 'Il massimo si raggiunge soltanto con concentrazioni molto maggiori di \\(K_s\\).'),
    ],
)

m(
    'pb21-ks',
    'la costante di semisaturazione',
    [k('costante di semisaturazione'), k('tasso massimo')],
    'media',
    100,
    [v('mm', 0.50, 1.50, 0.05), v('mu', 0.05, 1.40, 0.05), v('S', 0.5, 20.0, 0.5)],
    ['max(0,mm-mu-0.05)'],
    'S*(mm-mu)/mu',
    'risposta-S*(mm-mu)/mu',
    'Un ceppo con \\(\\mu_\\mathrm{max}={{mm|2}}\\) all’ora cresce con tasso \\({{mu|2}}\\) all’ora in un terreno con \\({{S|1}}\\ \\mathrm{mg/L}\\) di nutrimento. Quanto vale la sua costante di semisaturazione \\(K_s\\)?',
    'Da \\(\\mu=\\mu_\\mathrm{max}S/(K_s+S)\\) si ricava \\(K_s=S(\\mu_\\mathrm{max}-\\mu)/\\mu={{S|1}}\\cdot{{mm-mu|2}}/{{mu|2}}\\simeq{{risposta|2}}\\ \\mathrm{mg/L}\\). Un \\(K_s\\) piccolo indica grande affinità per il nutrimento.',
    format='\\({{valore|2}}\\ \\mathrm{mg/L}\\)',
    distractors=[
        ('S*mu/(mm-mu)', 'La formula è \\(S(\\mu_\\mathrm{max}-\\mu)/\\mu\\).'),
        ('S*(mm-mu)/mm', 'Al denominatore va il tasso misurato.'),
        ('S/2', 'Il tasso misurato è diverso da metà del massimo.'),
        ('S*mm/mu', 'Al numeratore va la differenza fra massimo e tasso misurato.'),
    ],
)

m(
    'pb21-resa',
    'il rendimento di crescita',
    [k('rendimento di crescita')],
    'base',
    80,
    [v('Y', 0.30, 0.60, 0.05), v('S0', 1, 20)],
    ['abs(Y)'],
    'Y*S0',
    'risposta-Y*S0',
    'Una coltura discontinua parte con \\({{S0}}\\ \\mathrm{g/L}\\) di glucosio, il nutrimento limitante. Con un rendimento di \\({{Y|2}}\\) grammi di biomassa per grammo di glucosio, quale biomassa finale si attende?',
    'La biomassa finale vale circa \\(Y\\cdot S_0={{Y|2}}\\cdot{{S0}}\\simeq{{risposta|2}}\\ \\mathrm{g/L}\\): il rendimento fissa la capacità portante della coltura.',
    format='\\({{valore|2}}\\ \\mathrm{g/L}\\)',
    distractors=[
        ('S0/Y', 'Il rendimento moltiplica il nutrimento consumato.'),
        ('S0', 'Soltanto una parte del glucosio diventa biomassa.'),
        ('Y*S0/2', 'Tutto il nutrimento limitante viene consumato.'),
        ('Y+S0', 'Il rendimento è un fattore di conversione.'),
    ],
)

m(
    'pb21-chemostato',
    'il chemostato',
    [k('rendimento di crescita'), k('equazione di Monod')],
    'alta',
    120,
    [
        v('mm', 0.50, 1.20, 0.05),
        v('Ks', 1, 5),
        v('D', 0.10, 0.60, 0.05),
        v('Y', 0.30, 0.60, 0.05),
        v('S0', 50, 200, 10),
    ],
    ['max(0,mm-D-0.05)', 'max(0,S0-Ks*D/(mm-D)-1)', 'max(0,Ks*D/(mm-D)-0.03*S0)'],
    'Y*(S0-Ks*D/(mm-D))',
    'risposta-Y*(S0-Ks*D/(mm-D))',
    'Un chemostato riceve terreno con \\(S_0={{S0}}\\ \\mathrm{mg/L}\\) a tasso di diluizione \\(D={{D|2}}\\) all’ora. Il ceppo ha \\(\\mu_\\mathrm{max}={{mm|2}}\\) all’ora, \\(K_s={{Ks}}\\ \\mathrm{mg/L}\\) e rendimento \\(Y={{Y|2}}\\). Quale biomassa c’è all’equilibrio?',
    'All’equilibrio \\(\\mu=D\\), quindi \\(S^*=K_sD/(\\mu_\\mathrm{max}-D)\\simeq{{Ks*D/(mm-D)|2}}\\ \\mathrm{mg/L}\\), e \\(X^*=Y(S_0-S^*)\\simeq{{risposta|1}}\\ \\mathrm{mg/L}\\). La concentrazione del nutrimento resta bassissima, vicina a \\(K_s\\).',
    format='\\({{valore|1}}\\ \\mathrm{mg/L}\\)',
    distractors=[
        ('Y*S0', 'Una parte del nutrimento resta nel chemostato, \\(S^*\\).'),
        ('(S0-Ks*D/(mm-D))/Y', 'Il rendimento moltiplica il nutrimento consumato.'),
        ('Y*Ks*D/(mm-D)', 'Quella è la biomassa ottenibile dal nutrimento residuo.'),
        ('Y*S0/2', 'La biomassa dipende dal nutrimento consumato, \\(S_0-S^*\\).'),
    ],
    avanzato=True,
)

m(
    'pb21-oligotrofo',
    'oligotrofi e affinità',
    [k('oligotrofo'), k('costante di semisaturazione')],
    'alta',
    110,
    [v('S', 0.001, 0.010, 0.001), v('a', 0.005, 0.030, 0.005), v('b', 2, 10)],
    ['abs(b)'],
    '1',
    '0',
    'In acque oceaniche con \\({{S|3}}\\ \\mu\\mathrm M\\) di nutrimento competono A, con \\(K_s={{a|3}}\\ \\mu\\mathrm M\\) e \\(\\mu_\\mathrm{max}=0{,}2\\) all’ora, e B, con \\(K_s={{b}}\\ \\mu\\mathrm M\\) e \\(\\mu_\\mathrm{max}=2\\) all’ora. Chi cresce più in fretta?',
    'Con Monod \\(\\mu_A\\simeq{{0.2*S/(a+S)|4}}\\) e \\(\\mu_B\\simeq{{2*S/(b+S)|4}}\\) all’ora. A basse concentrazioni conta l’affinità: l’oligotrofo A, con \\(K_s\\) piccolo, batte B, che prevale soltanto con nutrimento abbondante.',
    choices=[
        ('A, grazie alla sua grande affinità per il nutrimento', None),
        ('B, perché ha il tasso massimo più alto', 'Il tasso massimo conta soltanto con nutrimento abbondante.'),
        ('crescono alla stessa velocità', 'Le affinità sono molto diverse.'),
        ('nessuno dei due può crescere', 'Entrambi crescono, a velocità diverse.'),
        ('B, perché ha \\(K_s\\) più grande', 'Un \\(K_s\\) grande indica bassa affinità.'),
    ],
)

m(
    'pb21-arrhenius',
    'crescere al freddo',
    [k('tempo di raddoppio')],
    'alta',
    120,
    [vs('g1', [0.5, 1.5, 2, 3]), v('Ea', 60, 140, 5), v('t2', -25, -1)],
    ['abs(Ea)'],
    'g1*exp(Ea*1000/8.314*(1/(t2+273.15)-1/278.15))',
    'risposta/(g1*exp(Ea*1000/8.314*(1/(t2+273.15)-1/278.15)))-1',
    'Una comunità del permafrost raddoppia in \\({{g1|1}}\\) giorni a 5 °C. Con energia di attivazione apparente \\({{Ea}}\\ \\mathrm{kJ/mol}\\), quale tempo di raddoppio prevede Arrhenius a \\({{t2}}\\ ^\\circ\\mathrm C\\)?',
    'Si ha \\(g_2=g_1\\exp[\\frac{E_a}{R}(\\frac1{T_2}-\\frac1{T_1})]\\), con \\(T_1=278{,}15\\ \\mathrm K\\) e \\(T_2={{t2+273.15|2}}\\ \\mathrm K\\): \\(g_2\\simeq{{risposta|1}}\\) giorni. Vicino allo zero pochi gradi decidono fra crescita apprezzabile e stasi.',
    format='\\({{valore|1}}\\) giorni',
    distractors=[
        ('g1*Ea*1000/8.314*(1/(t2+273.15)-1/278.15)', 'Il rapporto fra i tempi è l’esponenziale di quell’espressione.'),
        ('g1*exp(Ea/8.314*(1/(t2+273.15)-1/278.15))', 'L’energia di attivazione va in joule per mole.'),
        ('g1*pow(2,(5-t2)/10)', 'Vicino allo zero il fattore per dieci gradi è molto maggiore di 2.'),
        ('g1*(5-t2)', 'La dipendenza dalla temperatura è esponenziale.'),
    ],
    avanzato=True,
)

m(
    'pb21-rallentatore',
    'la vita al rallentatore',
    [k('vita al rallentatore')],
    'media',
    90,
    [v('y', 100, 5000, 100)],
    ['abs(y)'],
    '1.015e8/y',
    'risposta-1.015e8/y',
    'Nei sedimenti profondi del Pacifico meridionale, deposti fino a 101,5 milioni di anni fa, alcune cellule sono ancora capaci di dividersi. Se una cellula si fosse divisa ogni \\({{y}}\\) anni, quante divisioni avrebbe compiuto la sua linea dal deposito più antico?',
    'Si ha \\(1{,}015\\cdot10^8/{{y}}\\simeq'
    + sci('risposta')
    + '\\) divisioni. Nei sedimenti profondi la biomassa si rinnova in centinaia o migliaia di anni, con potenze metaboliche centomila volte inferiori alla media della biosfera.',
    format='\\(' + sci('valore') + '\\)',
    distractors=[
        ('1.3e7/y', 'Il deposito più antico ha 101,5 milioni di anni.'),
        ('1.015e5/y', 'Un milione di anni contiene \\(10^6\\) anni.'),
        ('1.015e8*y', 'Il numero di divisioni è il tempo diviso per l’intervallo fra due divisioni.'),
        ('1.015e6/y', 'Un milione di anni contiene \\(10^6\\) anni.'),
    ],
)

m(
    'pb21-speciale',
    'regioni speciali su Marte',
    [k('protezione planetaria')],
    'media',
    80,
    [v('T', -27, -5), v('a', 0.52, 0.95, 0.01)],
    ['abs(T)'],
    '1',
    '0',
    'Una zona del sottosuolo marziano raggiunge \\({{T}}\\ ^\\circ\\mathrm C\\) per qualche ora all’anno, con attività dell’acqua \\({{a|2}}\\). Come la classifica la politica di protezione planetaria del COSPAR?',
    'Supera entrambe le soglie, −28 °C e 0,5 di attività dell’acqua: è una regione speciale, in cui un organismo terrestre potrebbe replicarsi. Le soglie sono più larghe dei limiti osservati, −15 °C e circa 0,6, per prudenza.',
    choices=[
        ('regione speciale, da proteggere da organismi terrestri', None),
        ('zona sicura, perché è sotto lo zero', 'Le soglie sono −28 °C e 0,5 di attività dell’acqua.'),
        ('zona sicura, perché l’acqua è troppo salata', 'L’attività dell’acqua supera 0,5.'),
        ('zona abitata da vita marziana', 'La classificazione riguarda le condizioni, e la vita resta da cercare.'),
        (
            'regione speciale soltanto se si trovano fossili',
            'La definizione dipende da temperatura e attività dell’acqua.',
        ),
    ],
)

m(
    'pb21-salamoie',
    'sopravvivere e crescere',
    [k('protezione planetaria')],
    'media',
    80,
    [v('T', -75, -50), v('a', 0.50, 0.70, 0.01)],
    ['abs(T)'],
    '1',
    '0',
    'Una salamoia di perclorati resta liquida sulla superficie di Marte a \\({{T}}\\ ^\\circ\\mathrm C\\), con attività dell’acqua \\({{a|2}}\\). Un organismo terrestre potrebbe moltiplicarsi al suo interno?',
    'È improbabile: la temperatura è molto sotto la soglia di −28 °C e il limite documentato di divisione, −15 °C. Molte spore possono sopravvivere al freddo; la crescita richiede che tutte le condizioni siano favorevoli nello stesso momento.',
    choices=[
        ('è improbabile, perché la temperatura è molto sotto i limiti noti di crescita', None),
        (
            'sì, perché l’acqua è liquida',
            'Essere liquida basta a definire una salamoia, e la crescita richiede temperature più alte.',
        ),
        ('sì, perché le spore sopravvivono al freddo', 'Sopravvivere e moltiplicarsi sono cose diverse.'),
        (
            'sì, perché i perclorati sono un nutrimento',
            'Alcuni batteri li usano come accettori, a temperature molto più alte.',
        ),
        ('no, perché l’attività dell’acqua è zero', 'L’attività dell’acqua è quella data nel testo.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('biology-21')
