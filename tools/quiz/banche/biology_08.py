# Banca di biology-08 «Energia, enzimi e catalisi» (2.6.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('biology-08')
k = lambda *p: cerca(C, *p)
B = Banca('biology-08', 82, 'Biologia', 'base', 'Energia, enzimi e catalisi · modelli parametrici')
m = B.modello


def sci(x, d=2):
    return '{{' + f'{x}/pow(10,floor(log10({x})))|{d}' + '}}\\cdot10^{' + '{{' + f'floor(log10({x}))' + '}}' + '}'


m(
    'pb08-anabolismo',
    'anabolismo',
    [k('metabolismo'), k('anabolismo')],
    'base',
    70,
    [v('n', 50, 1000, 25)],
    ['abs(n)'],
    '1',
    '0',
    'Una cellula unisce \\({{n}}\\) amminoacidi in una proteina consumando ATP. A quale parte del metabolismo appartiene il processo?',
    'Il metabolismo comprende il catabolismo, che demolisce molecole complesse ricavandone energia, e l’anabolismo, che costruisce molecole complesse consumando energia. Costruire una proteina con l’ATP è anabolismo.',
    choices=[
        ('all’anabolismo', None),
        ('al catabolismo', 'Il catabolismo demolisce molecole e ricava energia.'),
        ('alla fotosintesi', 'La fotosintesi cattura la luce; qui si consuma ATP.'),
        ('alla denaturazione', 'La denaturazione è la perdita della forma di una proteina.'),
        ('alla fermentazione', 'La fermentazione è una via del catabolismo.'),
    ],
)

m(
    'pb08-catabolismo',
    'catabolismo',
    [k('catabolismo')],
    'base',
    70,
    [v('g', 5, 180, 5)],
    ['abs(g)'],
    '1',
    '0',
    'Una cellula di lievito demolisce \\({{g}}\\ \\mathrm{mg}\\) di glucosio in molecole più piccole e intanto rigenera ATP. Come si chiama questa parte del metabolismo?',
    'Demolire molecole complesse ricavandone energia è il catabolismo; l’energia passa all’anabolismo attraverso poche molecole trasportatrici, come l’ATP e il NADH.',
    choices=[
        ('catabolismo', None),
        ('anabolismo', 'L’anabolismo costruisce molecole consumando energia.'),
        ('omeostasi', 'L’omeostasi è il mantenimento di condizioni interne stabili.'),
        ('fotosintesi', 'La fotosintesi costruisce zuccheri usando la luce.'),
        ('replicazione', 'La replicazione copia il DNA.'),
    ],
)

m(
    'pb08-fototrofi',
    'fototrofi e chemiotrofi',
    [k('fototrofi e chemiotrofi'), k('autotrofi ed eterotrofi')],
    'media',
    80,
    [v('d', 100, 4000, 100)],
    ['abs(d)'],
    '1',
    '0',
    'In una sorgente sul fondo dell’oceano, a \\({{d}}\\ \\mathrm m\\) di profondità e senza luce, un microrganismo ricava energia dalla reazione fra idrogeno e diossido di carbonio e costruisce le proprie molecole dal diossido di carbonio. Come si classifica?',
    'Ricava energia da reazioni chimiche, ed è quindi chemiotrofo; costruisce le sue molecole dal diossido di carbonio, ed è quindi autotrofo. I chemioautotrofi sono i candidati più citati come primi organismi.',
    choices=[
        ('chemioautotrofo', None),
        ('fotoautotrofo', 'Senza luce la sorgente di energia è chimica.'),
        ('chemioeterotrofo', 'Il carbonio viene dal diossido di carbonio.'),
        ('fotoeterotrofo', 'Né la luce né le molecole organiche servono a questo organismo.'),
        ('un virus', 'Un virus è privo di metabolismo proprio.'),
    ],
)

m(
    'pb08-eterotrofi',
    'autotrofi ed eterotrofi',
    [k('autotrofi ed eterotrofi')],
    'base',
    70,
    [v('l', 400, 700, 10)],
    ['abs(l)'],
    '1',
    '0',
    'Un’alga cresce in acqua con sali minerali e diossido di carbonio, illuminata da luce di \\({{l}}\\ \\mathrm{nm}\\). Un pesce la mangia. Come si classificano i due organismi?',
    'L’alga ricava energia dalla luce e il carbonio dal diossido di carbonio: è fotoautotrofa. Il pesce ricava energia e carbonio dalle molecole organiche del cibo: è chemioeterotrofo.',
    choices=[
        ('l’alga fotoautotrofa, il pesce chemioeterotrofo', None),
        ('entrambi fotoautotrofi', 'Il pesce usa molecole organiche già fatte.'),
        ('l’alga chemioautotrofa, il pesce fotoeterotrofo', 'L’alga usa la luce, il pesce il cibo.'),
        ('entrambi chemioeterotrofi', 'L’alga costruisce le sue molecole dal diossido di carbonio.'),
        ('l’alga eterotrofa, il pesce autotrofo', 'Le due etichette sono scambiate.'),
    ],
)

m(
    'pb08-potenza',
    'primo principio della termodinamica',
    [k('primo principio')],
    'base',
    80,
    [v('E', 5000, 15000, 100)],
    ['abs(E)'],
    'E*1000/86400',
    'risposta-E*1000/86400',
    'Una persona consuma \\({{E}}\\ \\mathrm{kJ}\\) di energia chimica dal cibo in una giornata. A quale potenza media corrisponde?',
    'L’energia si conserva e si trasforma, quasi tutta in calore: \\({{E}}\\cdot1000\\ \\mathrm J/86\\,400\\ \\mathrm s\\simeq{{risposta|1}}\\ \\mathrm W\\), come una lampadina a incandescenza.',
    format='\\({{valore|1}}\\ \\mathrm W\\)',
    distractors=[
        ('E/86400', 'L’energia va convertita in joule.'),
        ('E*1000/3600', 'Una giornata dura 86 400 secondi.'),
        ('E*1000/1440', 'La potenza si misura in joule al secondo.'),
        ('E*1000/86400*4.186', 'L’energia è già in kilojoule.'),
    ],
)

m(
    'pb08-entropia',
    'secondo principio ed entropia',
    [k('secondo principio'), k('entropia')],
    'media',
    80,
    [v('m', 1, 99)],
    ['abs(m)'],
    '1',
    '0',
    'Un seme di \\({{m}}\\ \\mathrm{mg}\\) diventa una pianta ordinatissima. Perché la crescita rispetta il secondo principio della termodinamica?',
    'L’entropia totale dell’universo aumenta in ogni trasformazione spontanea. La pianta è un sistema aperto: diminuisce la propria entropia cedendo all’ambiente calore e molecole semplici, e l’entropia dell’ambiente aumenta di più.',
    choices=[
        ('l’entropia dell’ambiente aumenta più di quanto diminuisca quella della pianta', None),
        ('nei viventi il secondo principio è sospeso', 'Il secondo principio vale per ogni sistema.'),
        ('la pianta crea energia dal nulla', 'Il primo principio esclude la creazione di energia.'),
        (
            'l’entropia della pianta aumenta mentre cresce',
            'L’ordine della pianta corrisponde a un’entropia propria minore.',
        ),
        ('l’entropia si conserva', 'Nelle trasformazioni spontanee l’entropia totale aumenta.'),
    ],
)

m(
    'pb08-gibbs',
    'energia di Gibbs',
    [k('energia di Gibbs')],
    'media',
    100,
    [v('dH', -200, 200, 5), v('dS', -300, 300, 5), vs('T', [273, 298, 310, 350, 373])],
    ['max(0,abs(dH-T*dS/1000)-2)', 'abs(dS)'],
    'dH-T*dS/1000',
    'risposta-dH+T*dS/1000',
    'Una reazione ha \\(\\Delta H={{dH}}\\ \\mathrm{kJ/mol}\\) e \\(\\Delta S={{dS}}\\ \\mathrm{J/(mol\\,K)}\\). Quanto vale \\(\\Delta G\\) a \\({{T}}\\ \\mathrm K\\)?',
    'Con \\(\\Delta G=\\Delta H-T\\Delta S\\) e l’entropia in kilojoule: \\({{dH}}-{{T}}\\cdot({{dS/1000|3}})\\simeq{{risposta|1}}\\ \\mathrm{kJ/mol}\\). Se il valore è negativo la reazione è spontanea a quella temperatura.',
    format='\\({{valore|1}}\\ \\mathrm{kJ/mol}\\)',
    distractors=[
        ('dH-T*dS', 'L’entropia è in joule: va divisa per mille.'),
        ('dH-(T-273)*dS/1000', 'La temperatura va in kelvin.'),
        ('dH+T*dS/1000', 'Il termine entropico si sottrae.'),
        ('T*dS/1000-dH', 'La formula è \\(\\Delta H-T\\Delta S\\).'),
    ],
)

m(
    'pb08-esoergonica',
    'reazione esoergonica',
    [k('reazione esoergonica')],
    'base',
    70,
    [v('g', -90.0, -3.0, 0.5)],
    ['abs(g)'],
    '1',
    '0',
    'Una reazione ha, nelle condizioni della cellula, \\(\\Delta G={{g|1}}\\ \\mathrm{kJ/mol}\\). Che cosa si può dire?',
    'Con \\(\\Delta G<0\\) la reazione è esoergonica: è spontanea e può fornire lavoro. Il segno non dice nulla sulla velocità, che dipende dall’energia di attivazione.',
    choices=[
        ('è esoergonica e può fornire lavoro, a una velocità ancora da stabilire', None),
        ('è endoergonica e richiede energia', 'Un \\(\\Delta G\\) negativo indica una reazione esoergonica.'),
        ('è all’equilibrio', 'All’equilibrio \\(\\Delta G=0\\).'),
        ('avviene di sicuro in pochi secondi', 'La spontaneità è indipendente dalla velocità.'),
        (
            'richiede un catalizzatore per essere spontanea',
            'Un catalizzatore cambia la velocità, lasciando invariato \\(\\Delta G\\).',
        ),
    ],
)

m(
    'pb08-endoergonica',
    'reazione endoergonica',
    [k('reazione endoergonica')],
    'media',
    80,
    [v('g', 3.0, 60.0, 0.5)],
    ['abs(g)'],
    '1',
    '0',
    'Una sintesi ha \\(\\Delta G^{\\circ\\prime}=+{{g|1}}\\ \\mathrm{kJ/mol}\\). In che modo una cellula riesce a far procedere la reazione?',
    'Una reazione endoergonica richiede lavoro. La cellula la accoppia a una reazione esoergonica, di solito l’idrolisi dell’ATP, attraverso un intermedio comune, così che la somma diventi esoergonica.',
    choices=[
        ('accoppiandola all’idrolisi dell’ATP con un intermedio comune', None),
        ('aggiungendo un catalizzatore, che la rende spontanea', 'Un catalizzatore lascia invariato l’equilibrio.'),
        ('aspettando abbastanza a lungo', 'Senza energia la reazione resta sfavorita all’equilibrio.'),
        ('abbassando la temperatura a zero', 'Così rallenterebbero tutte le reazioni.'),
        ('idrolizzando ATP in un altro punto della cellula', 'Senza un intermedio comune l’energia diventa calore.'),
    ],
)

RT = '8.314*310.15/1000'
m(
    'pb08-atp',
    'il quoziente di reazione',
    [k('quoziente di reazione'), k('idrolisi dell')],
    'alta',
    120,
    [v('a', 1.0, 10.0, 0.5), v('b', 0.1, 2.0, 0.1), v('c', 1.0, 10.0, 0.5)],
    ['abs(a)'],
    f'-30.5+{RT}*ln(b*c/a*1e-3)',
    f'risposta+30.5-{RT}*ln(b*c/a*1e-3)',
    'In una cellula a \\(37\\ ^\\circ\\mathrm C\\) ci sono \\({{a|1}}\\ \\mathrm{mmol/L}\\) di ATP, \\({{b|1}}\\ \\mathrm{mmol/L}\\) di ADP e \\({{c|1}}\\ \\mathrm{mmol/L}\\) di fosfato. Con \\(\\Delta G^{\\circ\\prime}=-30{,}5\\ \\mathrm{kJ/mol}\\), quanto vale \\(\\Delta G\\) per l’idrolisi dell’ATP?',
    'Il quoziente è \\(Q=[\\mathrm{ADP}][\\mathrm P_i]/[\\mathrm{ATP}]\\simeq'
    + sci('b*c/a*1e-3')
    + '\\), con le concentrazioni in moli per litro; \\(RT\\ln Q\\simeq{{'
    + RT
    + '*ln(b*c/a*1e-3)|1}}\\ \\mathrm{kJ/mol}\\), e \\(\\Delta G\\simeq{{risposta|1}}\\ \\mathrm{kJ/mol}\\).',
    format='\\({{valore|1}}\\ \\mathrm{kJ/mol}\\)',
    distractors=[
        (f'-30.5+{RT}*ln(b*c/a)', 'Le concentrazioni vanno in moli per litro.'),
        (f'{RT}*ln(b*c/a*1e-3)', 'Al termine \\(RT\\ln Q\\) va sommato \\(\\Delta G^{\\circ\\prime}\\).'),
        (f'-30.5-{RT}*ln(b*c/a*1e-3)', 'Il termine è \\(+RT\\ln Q\\).'),
        ('-30.5+8.314*310.15*ln(b*c/a*1e-3)', 'Il prodotto \\(RT\\) va espresso in kilojoule per mole.'),
    ],
    avanzato=True,
)

m(
    'pb08-equilibrio',
    'costante di equilibrio',
    [k('energia di Gibbs'), k('quoziente di reazione')],
    'alta',
    110,
    [v('g', -40.0, 40.0, 0.5)],
    ['max(0,abs(g)-1)'],
    'exp(-g*1000/(8.314*298.15))',
    'risposta/exp(-g*1000/(8.314*298.15))-1',
    'Una reazione ha \\(\\Delta G^\\circ={{g|1}}\\ \\mathrm{kJ/mol}\\). Quanto vale la sua costante di equilibrio a \\(25\\ ^\\circ\\mathrm C\\)?',
    'All’equilibrio \\(\\Delta G=0\\) e \\(Q=K\\), quindi \\(K=e^{-\\Delta G^\\circ/(RT)}\\): con \\(RT\\simeq2{,}479\\ \\mathrm{kJ/mol}\\) si ottiene \\(K\\simeq'
    + sci('risposta')
    + '\\).',
    format='\\(' + sci('valore') + '\\)',
    distractors=[
        ('exp(g*1000/(8.314*298.15))', 'L’esponente ha il segno meno.'),
        ('exp(-g/(8.314*298.15))', 'L’energia va in joule per mole.'),
        ('pow(10,-g*1000/(8.314*298.15))', 'La formula usa l’esponenziale naturale.'),
        ('exp(-g*1000/(8.314*25))', 'La temperatura va in kelvin.'),
    ],
    avanzato=True,
)

m(
    'pb08-accoppiamento',
    'accoppiamento energetico',
    [k('accoppiamento energetico')],
    'media',
    90,
    [v('x', 5.0, 150.0, 0.5)],
    ['abs(x/30.5-round(x/30.5))'],
    'ceil(x/30.5)',
    'risposta-ceil(x/30.5)',
    'Una sintesi ha \\(\\Delta G^{\\circ\\prime}=+{{x|1}}\\ \\mathrm{kJ/mol}\\). Quante molecole di ATP, ciascuna con \\(\\Delta G^{\\circ\\prime}=-30{,}5\\ \\mathrm{kJ/mol}\\), deve idrolizzare come minimo una reazione accoppiata perché la somma diventi esoergonica in condizioni standard?',
    'Serve \\({{x|1}}-30{,}5\\,n<0\\), cioè \\(n>{{x/30.5|2}}\\): almeno \\({{risposta}}\\) molecole di ATP. La glutammina, con \\(+14{,}2\\ \\mathrm{kJ/mol}\\), ne richiede una, e la somma vale \\(-16{,}3\\ \\mathrm{kJ/mol}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('floor(x/30.5)', 'Con un ATP in meno la somma resta positiva.'),
        ('ceil(x/30.5)+1', 'Basta il numero minimo che rende la somma negativa.'),
        ('ceil(x/14.2)', 'Ogni ATP idrolizzato fornisce 30,5 kJ/mol.'),
        ('ceil(x/30.5)*2', 'Ogni molecola di ATP si conta una volta.'),
    ],
)

m(
    'pb08-transizione',
    'lo stato di transizione',
    [k('stato di transizione'), k('energia di attivazione')],
    'base',
    70,
    [v('a', 2, 60)],
    ['abs(a)'],
    '1',
    '0',
    'Lo zucchero in una zuccheriera resta intatto per \\({{a}}\\) anni anche se la sua reazione con l’ossigeno libera circa 2870 kJ per mole. Perché?',
    'Fra reagenti e prodotti c’è una barriera, l’energia di attivazione: per reagire le molecole devono passare per lo stato di transizione, una configurazione ad alta energia in cui i legami vecchi si rompono e quelli nuovi si formano.',
    choices=[
        ('l’energia di attivazione rende lentissimo il passaggio per lo stato di transizione', None),
        ('la reazione è endoergonica', 'La combustione del glucosio libera energia.'),
        ('la reazione è all’equilibrio', 'Lo zucchero e l’ossigeno sono lontanissimi dall’equilibrio.'),
        ('lo zucchero è privo di legami da rompere', 'Il glucosio ha molti legami.'),
        ('l’ossigeno dell’aria è troppo poco', 'L’ossigeno è abbondante; manca l’energia per superare la barriera.'),
    ],
)

m(
    'pb08-arrhenius',
    'legge di Arrhenius',
    [k('legge di Arrhenius')],
    'alta',
    110,
    [v('Ea', 20, 120, 5), v('t1', 0, 40), v('dt', 5, 30)],
    ['max(0,abs(exp(Ea*1000/8.314*(1/(t1+273.15)-1/(t1+dt+273.15)))/pow(2,dt/10)-1)-0.03)'],
    'exp(Ea*1000/8.314*(1/(t1+273.15)-1/(t1+dt+273.15)))',
    'risposta-exp(Ea*1000/8.314*(1/(t1+273.15)-1/(t1+dt+273.15)))',
    'Una reazione ha energia di attivazione di \\({{Ea}}\\ \\mathrm{kJ/mol}\\). Di quante volte accelera passando da \\({{t1}}\\) a \\({{t1+dt}}\\ ^\\circ\\mathrm C\\)?',
    'Con \\(k=A\\,e^{-E_a/(RT)}\\) il rapporto vale \\(\\exp[\\frac{E_a}{R}(\\frac1{T_1}-\\frac1{T_2})]\\), con le temperature in kelvin: \\(\\simeq{{risposta|2}}\\). Con 50 kJ/mol, da 25 a 35 °C, la velocità quasi raddoppia.',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('exp(Ea/8.314*(1/(t1+273.15)-1/(t1+dt+273.15)))', 'L’energia va in joule per mole.'),
        (
            'exp(-Ea*1000/8.314*(1/(t1+273.15)-1/(t1+dt+273.15)))',
            'Scaldando la reazione accelera, e il rapporto supera uno.',
        ),
        ('(t1+dt+273.15)/(t1+273.15)', 'La dipendenza dalla temperatura è esponenziale.'),
        ('pow(2,dt/10)', 'Il raddoppio ogni dieci gradi è soltanto una regola approssimata.'),
    ],
    avanzato=True,
)

m(
    'pb08-accelerazione',
    'abbassare la barriera',
    [k('energia di attivazione'), k('catalizzatore')],
    'alta',
    110,
    [v('dE', 2, 60), vs('T', [273, 298, 310, 373])],
    ['abs(dE)'],
    'exp(dE*1000/(8.314*T))',
    'risposta/exp(dE*1000/(8.314*T))-1',
    'Un catalizzatore abbassa l’energia di attivazione di \\({{dE}}\\ \\mathrm{kJ/mol}\\). Di quante volte accelera la reazione a \\({{T}}\\ \\mathrm K\\)?',
    'Il fattore è \\(e^{\\Delta E_a/(RT)}\\), con \\(RT={{8.314*T/1000|3}}\\ \\mathrm{kJ/mol}\\): \\(\\simeq'
    + sci('risposta')
    + '\\). A 25 °C ogni 5,7 kJ/mol in meno moltiplicano la velocità per dieci.',
    format='\\(' + sci('valore') + '\\)',
    distractors=[
        ('exp(dE/(8.314*T))*10', 'L’energia va in joule per mole.'),
        ('pow(10,dE*1000/(8.314*T))', 'Il fattore è un esponenziale naturale.'),
        ('dE*1000/(8.314*T)', 'Quello è l’esponente, e il fattore vale \\(e\\) elevato a questo numero.'),
        ('exp(dE*1000/(8.314*T))/2', 'Il fattore è il rapporto fra le due costanti, senza altri divisori.'),
    ],
    avanzato=True,
)

m(
    'pb08-enzima',
    'quanto abbassa la barriera un enzima',
    [k('enzima')],
    'alta',
    110,
    [v('n', 3, 20), vs('T', [273, 283, 293, 298, 303, 310])],
    ['abs(n)'],
    '8.314*T*n*ln(10)/1000',
    'risposta-8.314*T*n*ln(10)/1000',
    'Un enzima accelera una reazione di \\(10^{ {{n}} }\\) volte a \\({{T}}\\ \\mathrm K\\). Di quanto abbassa l’energia di attivazione?',
    'Da \\(e^{\\Delta E_a/(RT)}=10^{ {{n}} }\\) si ricava \\(\\Delta E_a=RT\\cdot{{n}}\\ln10\\simeq{{risposta|1}}\\ \\mathrm{kJ/mol}\\): circa 5,7 kJ/mol per ogni fattore dieci.',
    format='\\({{valore|1}}\\ \\mathrm{kJ/mol}\\)',
    distractors=[
        ('8.314*T*n/1000', 'Va usato il logaritmo naturale di \\(10^n\\), cioè \\(n\\ln10\\).'),
        ('8.314*T*n*ln(10)', 'Il risultato in joule per mole va diviso per mille.'),
        ('8.314*T*ln(n)/1000', 'Il logaritmo si calcola sul fattore \\(10^n\\).'),
        ('8.314*T*n*ln(10)/1000*2', 'Il fattore è \\(e^{\\Delta E_a/(RT)}\\), senza altri fattori.'),
    ],
    avanzato=True,
)

m(
    'pb08-catalizzatore',
    'che cosa fa un catalizzatore',
    [k('catalizzatore')],
    'media',
    80,
    [v('K', 2, 900, 2)],
    ['abs(K)'],
    '1',
    '0',
    'Una reazione ha costante di equilibrio \\(K={{K}}\\). Che cosa cambia aggiungendo un buon catalizzatore?',
    'Il catalizzatore abbassa la barriera allo stesso modo nei due versi: accelera la reazione diretta e quella inversa e fa raggiungere prima l’equilibrio, lasciando invariati \\(K\\) e \\(\\Delta G\\).',
    choices=[
        ('si raggiunge prima l’equilibrio, con la stessa \\(K\\)', None),
        ('la costante di equilibrio aumenta', 'Il catalizzatore accelera entrambi i versi allo stesso modo.'),
        ('la reazione diventa più esoergonica', 'L’energia di Gibbs di reagenti e prodotti resta la stessa.'),
        ('il catalizzatore si consuma con i reagenti', 'Il catalizzatore torna come era a ogni ciclo.'),
        ('soltanto la reazione diretta accelera', 'La barriera si abbassa nei due versi.'),
    ],
)

m(
    'pb08-eterogenea',
    'catalisi omogenea ed eterogenea',
    [k('catalisi omogenea')],
    'base',
    70,
    [v('p', 100, 300, 10)],
    ['abs(p)'],
    '1',
    '0',
    'Nella sintesi industriale dell’ammoniaca, a \\({{p}}\\) atmosfere, l’azoto e l’idrogeno gassosi reagiscono sulla superficie di granuli di ferro. Che tipo di catalisi è?',
    'Il catalizzatore è in una fase diversa da quella dei reagenti, e le molecole reagiscono adsorbite sulla sua superficie: è catalisi eterogenea, come quella delle superfici minerali. Gli ioni disciolti e gli enzimi sono catalizzatori omogenei.',
    choices=[
        ('eterogenea', None),
        ('omogenea', 'Ferro solido e gas sono in fasi diverse.'),
        ('enzimatica', 'Il ferro metallico è un catalizzatore inorganico.'),
        ('autocatalisi', 'Il prodotto, l’ammoniaca, è diverso dal catalizzatore.'),
        ('nessuna, perché il ferro si consuma', 'Il ferro resta e accelera la reazione.'),
    ],
)

m(
    'pb08-sito',
    'il sito attivo',
    [k('sito attivo')],
    'media',
    80,
    [v('d', 1.0, 3.0, 0.05)],
    ['abs(d)'],
    '1',
    '0',
    'Il sito attivo di un enzima è una tasca di circa \\({{d|2}}\\ \\mathrm{nm}\\). Che cosa, secondo Pauling, gli permette di abbassare la barriera?',
    'Il sito attivo lega più fortemente lo stato di transizione che il substrato: stabilizzandolo, abbassa l’energia di attivazione. Molti enzimi cambiano forma legando il substrato, con un adattamento indotto.',
    choices=[
        ('lega lo stato di transizione più fortemente del substrato', None),
        (
            'lega il substrato in modo rigido, come una chiave nella serratura',
            'Molti enzimi cambiano forma legando il substrato.',
        ),
        ('fornisce calore al substrato', 'L’enzima abbassa la barriera senza scaldare.'),
        ('cambia il \\(\\Delta G\\) della reazione', 'Il \\(\\Delta G\\) resta lo stesso.'),
        ('consuma il substrato senza trasformarlo', 'Il substrato diventa prodotto.'),
    ],
)

m(
    'pb08-cofattore',
    'i cofattori',
    [k('cofattore')],
    'media',
    80,
    [v('a', 1976, 2030)],
    ['abs(a)'],
    '1',
    '0',
    'Nel \\({{a}}\\) una ricercatrice osserva che il NAD, il FAD e il coenzima A contengono un nucleotide che non partecipa alla reazione. Come interpretò Harold White questa osservazione nel 1976?',
    'I cofattori sono piccole molecole che aiutano gli enzimi portando elettroni o gruppi chimici. White propose che fossero fossili molecolari di un’epoca in cui i catalizzatori erano di RNA, e che il nucleotide servisse ad attaccarli all’RNA.',
    choices=[
        ('come fossili molecolari di un’epoca di catalizzatori a RNA', None),
        ('come errori di sintesi senza significato', 'Il nucleotide è presente in molti cofattori diversi.'),
        (
            'come prova che i cofattori sono proteine',
            'I cofattori sono piccole molecole, prive di catene di amminoacidi.',
        ),
        ('come sorgente di energia per la reazione', 'Il nucleotide resta estraneo alla chimica della reazione.'),
        ('come resti di virus', 'I cofattori sono molecole del metabolismo di ogni cellula.'),
    ],
)

MM = 'Vm*S/(Km+S)'
m(
    'pb08-michaelis',
    'equazione di Michaelis-Menten',
    [k('Michaelis-Menten')],
    'media',
    90,
    [v('Vm', 5, 30), v('Km', 0.5, 5.0, 0.5), v('S', 0.5, 20.0, 0.5)],
    ['abs(S-Km)'],
    MM,
    'risposta-' + MM,
    'Un enzima ha \\(V_\\mathrm{max}={{Vm}}\\ \\mathrm{\\mu mol/min}\\) e \\(K_m={{Km|1}}\\ \\mathrm{mmol/L}\\). Quale velocità iniziale raggiunge con \\([\\mathrm S]={{S|1}}\\ \\mathrm{mmol/L}\\)?',
    'Con \\(v=V_\\mathrm{max}[\\mathrm S]/(K_m+[\\mathrm S])\\): \\({{Vm}}\\cdot{{S|1}}/({{Km|1}}+{{S|1}})\\simeq{{risposta|2}}\\ \\mathrm{\\mu mol/min}\\). Per \\([\\mathrm S]=K_m\\) la velocità sarebbe metà del massimo.',
    format='\\({{valore|2}}\\ \\mathrm{\\mu mol/min}\\)',
    distractors=[
        ('Vm*S/Km', 'Quella approssimazione vale soltanto per \\([\\mathrm S]\\ll K_m\\).'),
        ('Vm*Km/(Km+S)', 'Al numeratore va la concentrazione del substrato.'),
        ('Vm', 'La velocità massima si raggiunge soltanto a saturazione.'),
        ('Vm/2', 'Metà del massimo si ha per \\([\\mathrm S]=K_m\\).'),
    ],
)

m(
    'pb08-saturazione',
    'quanto substrato serve',
    [k('Michaelis-Menten')],
    'media',
    90,
    [v('Km', 0.2, 8.0, 0.2), vs('f', [0.6, 0.75, 0.8, 0.9, 0.95, 0.99])],
    ['abs(Km)'],
    'Km*f/(1-f)',
    'risposta-Km*f/(1-f)',
    'Un enzima ha \\(K_m={{Km|1}}\\ \\mathrm{mmol/L}\\). Quale concentrazione di substrato serve per lavorare al \\({{f*100}}\\%\\) della velocità massima?',
    'Da \\(f=[\\mathrm S]/(K_m+[\\mathrm S])\\) si ricava \\([\\mathrm S]=K_m\\,f/(1-f)\\simeq{{risposta|2}}\\ \\mathrm{mmol/L}\\). Per il 90% serve \\(9K_m\\): l’avvicinamento alla saturazione è lento.',
    format='\\({{valore|2}}\\ \\mathrm{mmol/L}\\)',
    distractors=[
        ('Km*f', 'La velocità cresce meno che in proporzione al substrato.'),
        ('Km*(1+f)', 'La concentrazione cresce come \\(f/(1-f)\\).'),
        ('Km/f', 'Da \\(f=[\\mathrm S]/(K_m+[\\mathrm S])\\) si ricava \\([\\mathrm S]=K_m f/(1-f)\\).'),
        ('Km*f/(1-f)/2', 'La formula è \\(K_m f/(1-f)\\), senza altri fattori.'),
    ],
)

m(
    'pb08-turnover',
    'il numero di turnover',
    [k('numero di turnover')],
    'media',
    90,
    [v('Vm', 1, 200), v('E', 1, 100)],
    ['abs(Vm)'],
    'Vm*1000/E',
    'risposta-Vm*1000/E',
    'Una soluzione contiene \\({{E}}\\ \\mathrm{nmol/L}\\) di un enzima, che a saturazione trasforma \\({{Vm}}\\ \\mathrm{\\mu mol/(L\\,s)}\\) di substrato. Quanto vale il numero di turnover \\(k_\\mathrm{cat}\\)?',
    'Da \\(V_\\mathrm{max}=k_\\mathrm{cat}[\\mathrm E]\\): \\(k_\\mathrm{cat}={{Vm}}\\cdot10^{-6}/({{E}}\\cdot10^{-9})\\simeq{{risposta|1}}\\ \\mathrm{s^{-1}}\\). La catalasi arriva a milioni di reazioni al secondo.',
    format='\\({{valore|1}}\\ \\mathrm{s^{-1}}\\)',
    distractors=[
        ('Vm*10/E', 'Una micromole vale mille nanomoli.'),
        ('E/Vm*1000', 'Il rapporto è rovesciato.'),
        ('Vm*1e6/E', 'Una micromole vale mille nanomoli.'),
        ('Vm*1000/E*60', 'La velocità è già al secondo.'),
    ],
)

m(
    'pb08-efficienza',
    'efficienza catalitica',
    [k('efficienza catalitica')],
    'alta',
    100,
    [v('a', 1.0, 9.9, 0.1), v('b', 1, 6), v('Km', 1, 900)],
    ['abs(a)'],
    'a*pow(10,b)/(Km*1e-6)',
    'risposta/(a*pow(10,b)/(Km*1e-6))-1',
    'Un enzima ha \\(k_\\mathrm{cat}={{a|1}}\\cdot10^{ {{b}} }\\ \\mathrm{s^{-1}}\\) e \\(K_m={{Km}}\\ \\mathrm{\\mu mol/L}\\). Quanto vale la sua efficienza catalitica \\(k_\\mathrm{cat}/K_m\\)?',
    'Con \\(K_m\\) in moli per litro, \\({{Km}}\\cdot10^{-6}\\): \\(k_\\mathrm{cat}/K_m\\simeq'
    + sci('risposta')
    + '\\ \\mathrm{L/(mol\\,s)}\\). Fra \\(10^8\\) e \\(10^9\\) l’enzima è limitato soltanto dalla diffusione.',
    format='\\(' + sci('valore') + '\\ \\mathrm{L/(mol\\,s)}\\)',
    distractors=[
        ('a*pow(10,b)/Km', 'La costante di Michaelis va in moli per litro.'),
        ('a*pow(10,b)*Km*1e-6', 'L’efficienza è un rapporto.'),
        ('a*pow(10,b)/(Km*1e-3)', 'Una micromole vale \\(10^{-6}\\) moli.'),
        ('Km*1e-6/(a*pow(10,b))', 'Il rapporto è rovesciato.'),
    ],
)

m(
    'pb08-competitivo',
    'inibitore competitivo',
    [k('inibitore competitivo')],
    'alta',
    100,
    [v('Vm', 5, 30), v('Km', 0.5, 5.0, 0.5), v('S', 1.0, 20.0, 0.5), vs('al', [2, 3, 4, 5])],
    ['abs(S)'],
    'Vm*S/(al*Km+S)',
    'risposta-Vm*S/(al*Km+S)',
    'Un enzima ha \\(V_\\mathrm{max}={{Vm}}\\ \\mathrm{\\mu mol/min}\\) e \\(K_m={{Km|1}}\\ \\mathrm{mmol/L}\\). Un inibitore competitivo moltiplica per \\({{al}}\\) la costante di Michaelis apparente. Quale velocità si misura con \\([\\mathrm S]={{S|1}}\\ \\mathrm{mmol/L}\\)?',
    'L’inibitore competitivo occupa il sito attivo: la velocità massima resta la stessa e \\(K_m\\) apparente diventa \\({{al*Km|1}}\\ \\mathrm{mmol/L}\\). Si ottiene \\(v\\simeq{{risposta|2}}\\ \\mathrm{\\mu mol/min}\\).',
    format='\\({{valore|2}}\\ \\mathrm{\\mu mol/min}\\)',
    distractors=[
        ('Vm*S/(Km+S)', 'Quella è la velocità senza inibitore.'),
        ('Vm/al*S/(Km+S)', 'Così agisce un inibitore non competitivo.'),
        ('Vm*S/(Km+al*S)', 'L’inibitore moltiplica la costante di Michaelis.'),
        ('Vm*S/(al*Km+S)/al', 'La velocità massima resta invariata.'),
    ],
)

m(
    'pb08-noncompetitivo',
    'inibitore non competitivo',
    [k('inibitore non competitivo')],
    'media',
    80,
    [v('Vm', 5, 40)],
    ['abs(Vm)'],
    '1',
    '0',
    'Con un inibitore la velocità massima di un enzima scende da \\({{Vm}}\\) a \\({{Vm/2|1}}\\ \\mathrm{\\mu mol/min}\\), mentre la costante di Michaelis resta la stessa. Di che inibitore si tratta?',
    'Un inibitore non competitivo si lega fuori dal sito attivo e riduce la frazione di enzimi attivi: abbassa la velocità massima e lascia invariata \\(K_m\\). Un inibitore competitivo farebbe il contrario.',
    choices=[
        ('non competitivo', None),
        ('competitivo', 'Un competitivo aumenta \\(K_m\\) apparente e lascia invariata la velocità massima.'),
        ('un cofattore', 'Un cofattore aiuta l’enzima a lavorare.'),
        ('un substrato più abbondante', 'Il substrato aumenta la velocità.'),
        ('un catalizzatore minerale', 'Il fenomeno descritto è un’inibizione.'),
    ],
)

m(
    'pb08-denaturazione',
    'temperatura, pH e denaturazione',
    [k('denaturazione')],
    'base',
    70,
    [v('T', 50, 90)],
    ['abs(T)'],
    '1',
    '0',
    'Un enzima umano viene scaldato a \\({{T}}\\ ^\\circ\\mathrm C\\), ben sopra la sua temperatura ottimale, e la sua attività crolla. Perché?',
    'Il calore accelera le reazioni, ma oltre l’ottimo rompe i legami deboli che tengono ripiegata la proteina: l’enzima si denatura e perde la forma del sito attivo. Gli enzimi delle sorgenti calde resistono oltre gli 80 °C.',
    choices=[
        ('l’enzima si denatura e perde la forma del sito attivo', None),
        (
            'la legge di Arrhenius prevede un rallentamento al crescere della temperatura',
            'Secondo Arrhenius la velocità cresce con la temperatura.',
        ),
        ('il substrato evapora', 'L’attività cala per un cambiamento della proteina.'),
        ('l’enzima diventa un inibitore competitivo', 'La proteina perde la sua forma.'),
        ('il \\(\\Delta G\\) della reazione cambia segno', 'Il problema riguarda il catalizzatore.'),
    ],
)

m(
    'pb08-minerali',
    'catalizzatori minerali',
    [k('catalizzatori minerali')],
    'media',
    80,
    [v('T', 60, 140, 2)],
    ['abs(T)'],
    '1',
    '0',
    'Leghe naturali di nichel e ferro, con idrogeno e diossido di carbonio a \\({{T}}\\ ^\\circ\\mathrm C\\), producono molecole organiche senza enzimi. Quali, negli esperimenti del 2020 di un gruppo di Düsseldorf?',
    'Si formano formiato, acetato e piruvato, le stesse molecole della via con cui alcuni microrganismi fissano il carbonio. I solfuri di ferro e nichel ricordano anche i gruppi ferro-zolfo di molti enzimi antichi.',
    choices=[
        ('formiato, acetato e piruvato', None),
        ('proteine complete', 'Si formano piccole molecole organiche.'),
        ('RNA a doppio filamento', 'I prodotti contengono pochi atomi di carbonio.'),
        ('glucosio e saccarosio', 'I prodotti sono acidi carbossilici semplici.'),
        ('soltanto metano', 'Si formano anche acetato e piruvato.'),
    ],
)

m(
    'pb08-ribozimi',
    'i ribozimi',
    [k('ribozimi')],
    'base',
    70,
    [v('n', 50, 300, 10)],
    ['abs(n)'],
    '1',
    '0',
    'Nel ribosoma il legame peptidico fra due di \\({{n}}\\) amminoacidi viene formato da una parte fatta di RNA. Che cosa mostra questo fatto?',
    'Il cuore catalitico del ribosoma è un ribozima: l’RNA può catalizzare reazioni. Da qui l’ipotesi che nelle prime forme di vita l’RNA abbia svolto insieme il ruolo dei geni e quello degli enzimi.',
    choices=[
        ('che l’RNA può fare da catalizzatore, come un enzima', None),
        ('che tutti gli enzimi sono fatti di RNA', 'Quasi tutti gli enzimi sono proteine.'),
        ('che il ribosoma è privo di proteine', 'Il ribosoma contiene anche molte proteine.'),
        ('che le proteine sono più antiche dell’RNA', 'Il fatto suggerisce piuttosto il contrario.'),
        ('che l’RNA è un cofattore metallico', 'L’RNA è un polimero di nucleotidi.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('biology-08')
