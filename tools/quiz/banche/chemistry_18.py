# Banca di chemistry-18 «Temperatura e attivazione» (2.4.0).
# I calcoli con l'equazione di Arrhenius, con esponenziali e logaritmi, sono avanzati; la regola dei dieci gradi, le barriere e la catalisi restano di base.
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('chemistry-18')
k = lambda *p: cerca(C, *p)

B = Banca('chemistry-18', 67, 'Chimica', 'base', 'Temperatura e attivazione · modelli parametrici')
m = B.modello


def sci(x='valore', d=2):
    return '{{' + f'{x}/pow(10,floor(log10({x})))|{d}' + '}}\\cdot10^{' + '{{' + f'floor(log10({x}))' + '}}' + '}'


m(
    'pc18-inversa',
    'barriera di energia',
    [k('barriera di energia')],
    'base',
    90,
    [v('Ea', 20, 250, 10), v('dH', -150, 150, 10)],
    ['abs(dH)', 'max(0,Ea-dH)', 'max(0,Ea-max(0,dH)+1)'],
    'Ea-dH',
    'risposta-Ea+dH',
    'Una reazione ha energia di attivazione \\({{Ea}}\\ \\mathrm{kJ/mol}\\) e \\(\\Delta H={{dH}}\\ \\mathrm{kJ/mol}\\). Quanto vale l’energia di attivazione della reazione inversa?',
    "La reazione inversa parte dai prodotti e deve salire fino allo stesso massimo: \\(E_\\mathrm a'=E_\\mathrm a-\\Delta H={{Ea}}-({{dH}})={{risposta}}\\ \\mathrm{kJ/mol}\\).",
    format='\\({{valore}}\\ \\mathrm{kJ/mol}\\)',
    distractors=[
        ('Ea+dH', 'La barriera inversa si misura dai prodotti: si toglie \\(\\Delta H\\).'),
        ('Ea', 'Le due reazioni partono da livelli diversi.'),
        ('abs(dH)', 'Quello è il dislivello fra reagenti e prodotti.'),
        ('-Ea', 'Un’energia di attivazione è positiva.'),
    ],
)

m(
    'pc18-profilo',
    'energia di attivazione',
    [k('energia di attivazione')],
    'base',
    80,
    [v('ER', 0, 100, 10), v('h', 30, 200, 10), v('d', -120, 80, 10)],
    ['abs(d)', 'max(0,h-max(0,d)-10)'],
    'h',
    'risposta-h',
    'In un profilo energetico i reagenti stanno a \\({{ER}}\\ \\mathrm{kJ/mol}\\), il massimo a \\({{ER+h}}\\ \\mathrm{kJ/mol}\\) e i prodotti a \\({{ER+d}}\\ \\mathrm{kJ/mol}\\). Quanto vale l’energia di attivazione della reazione diretta?',
    'L’energia di attivazione è il dislivello fra i reagenti e il massimo: \\({{ER+h}}-{{ER}}={{risposta}}\\ \\mathrm{kJ/mol}\\).',
    format='\\({{valore}}\\ \\mathrm{kJ/mol}\\)',
    distractors=[
        ('ER+h', 'Quella è la quota del massimo; l’attivazione è un dislivello.'),
        ('h-d', 'Quella è la barriera della reazione inversa.'),
        ('d', 'Quello è il \\(\\Delta H\\) della reazione.'),
        ('h+d', 'Si misura il dislivello fra reagenti e massimo.'),
    ],
)

m(
    'pc18-complesso',
    'complesso attivato',
    [k('complesso attivato')],
    'base',
    70,
    [v('Ea', 40, 200, 10), v('ctx', 1, 2)],
    ['abs(Ea)'],
    '1',
    '0',
    'Una reazione ha energia di attivazione di \\({{Ea}}\\ \\mathrm{kJ/mol}\\) (esempio \\({{ctx}}\\)). Che cos’è il complesso attivato?',
    'Il complesso attivato è la disposizione degli atomi nel massimo del profilo energetico: i legami vecchi sono in parte rotti e quelli nuovi in parte formati. Non si può isolare, perché dura il tempo di una vibrazione.',
    choices=[
        ('la disposizione di massima energia, con legami in parte rotti e in parte formati', None),
        (
            'un intermedio stabile che si può isolare',
            'Il complesso attivato sta in un massimo di energia e non si può isolare.',
        ),
        ('il catalizzatore legato ai reagenti', 'Esiste anche senza catalizzatore.'),
        ('il prodotto appena formato, ancora caldo', 'Il prodotto sta dopo il massimo, in una valle.'),
        ('l’insieme delle molecole con energia media', 'Il complesso attivato sta alla cima della barriera.'),
    ],
)

m(
    'pc18-distribuzione',
    'distribuzione delle energie',
    [k('distribuzione delle energie')],
    'base',
    70,
    [v('T1', 250, 350, 10), v('dT', 10, 100, 10)],
    ['abs(dT)'],
    '1',
    '0',
    'Un gas passa da \\({{T1}}\\) a \\({{T1+dT}}\\ \\mathrm K\\). Che cosa accade alla distribuzione delle energie molecolari?',
    'La curva si abbassa, si allarga e si sposta verso energie più alte; l’area resta la stessa, e cresce molto la coda oltre l’energia di attivazione, che decide la velocità.',
    choices=[
        ('si allarga verso energie alte, e cresce molto la frazione oltre l’energia di attivazione', None),
        (
            'si sposta tutta in alto, e tutte le molecole superano la barriera',
            'Le molecole sono distribuite: soltanto la coda supera la barriera.',
        ),
        (
            'l’energia di attivazione diminuisce',
            'L’energia di attivazione è una proprietà della reazione e resta la stessa.',
        ),
        ('aumenta il numero totale di molecole', 'L’area sotto la curva, il numero di molecole, resta la stessa.'),
        ('il massimo della curva si alza e si stringe', 'Scaldando il massimo si abbassa e la curva si allarga.'),
    ],
)

m(
    'pc18-frazione',
    'frazione di molecole oltre la barriera',
    [k('distribuzione delle energie')],
    'alta',
    120,
    [v('Ea', 20, 120, 5), v('T', 250, 500, 25)],
    ['abs(Ea)'],
    'exp(-Ea*1000/(8.314*T))',
    'risposta-exp(-Ea*1000/(8.314*T))',
    'Quale frazione di urti ha energia almeno pari a \\(E_\\mathrm a={{Ea}}\\ \\mathrm{kJ/mol}\\) a \\({{T}}\\ \\mathrm K\\), secondo \\(f=e^{-E_\\mathrm a/(RT)}\\)?',
    'Con \\(E_\\mathrm a\\) in joule, \\(E_\\mathrm a/(RT)\\simeq{{Ea*1000/(8.314*T)|2}}\\) e \\(f\\simeq'
    + sci('risposta')
    + '\\).',
    format='\\(' + sci() + '\\)',
    distractors=[
        ('exp(-Ea/(8.314*T))', 'L’energia di attivazione va in joule alla mole.'),
        ('exp(-Ea*1000/8.314/T)*2', 'La frazione è \\(e^{-E_\\mathrm a/(RT)}\\), senza fattori.'),
        ('exp(-Ea*1000/(8.314*T*10))', 'Il conto va rifatto: \\(E_\\mathrm a/(RT)\\) con R in J/(mol K).'),
        ('exp(-Ea*1000/(8.314*(T-273.15)))', 'La temperatura va in kelvin.'),
    ],
    avanzato=True,
)

m(
    'pc18-urti',
    'frequenza degli urti',
    [k('teoria degli urti')],
    'media',
    90,
    [v('T1', 250, 350, 10), v('dT', 10, 100, 10)],
    ['abs(dT)'],
    'sqrt((T1+dT)/T1)',
    'risposta*risposta*T1-T1-dT',
    'La frequenza degli urti in un gas cresce con la velocità media delle molecole, cioè come \\(\\sqrt T\\). Di quale fattore aumenta passando da \\({{T1}}\\) a \\({{T1+dT}}\\ \\mathrm K\\)?',
    'Il fattore vale \\(\\sqrt{{{T1+dT}}/{{T1}}}\\simeq{{risposta|3}}\\): un aumento di pochi per cento, molto minore dell’aumento della velocità di reazione, dovuto alla frazione di urti abbastanza energetici.',
    format='\\({{valore|3}}\\)',
    distractors=[
        ('(T1+dT)/T1', 'La frequenza va come la radice della temperatura.'),
        ('sqrt(dT/T1)', 'Il rapporto è fra le due temperature assolute.'),
        ('pow(2,dT/10)', 'Quello sarebbe l’aumento della velocità di reazione secondo la regola dei dieci gradi.'),
        ('sqrt(T1+dT)-sqrt(T1)', 'Il fattore è il rapporto delle radici delle temperature.'),
    ],
)

m(
    'pc18-arrhenius',
    'equazione di Arrhenius',
    [k('equazione di Arrhenius'), k('fattore preesponenziale')],
    'alta',
    130,
    [vs('A', [1e9, 1e10, 1e11, 1e12, 1e13]), v('Ea', 40, 150, 10), v('T', 280, 500, 20)],
    ['abs(Ea)'],
    'A*exp(-Ea*1000/(8.314*T))',
    'risposta/(A*exp(-Ea*1000/(8.314*T)))-1',
    'Una reazione del primo ordine ha fattore preesponenziale \\(A='
    + sci('A', 0)
    + '\\ \\mathrm{s^{-1}}\\) ed energia di attivazione \\({{Ea}}\\ \\mathrm{kJ/mol}\\). Quanto vale la costante di velocità a \\({{T}}\\ \\mathrm K\\)?',
    'Con l’equazione di Arrhenius, \\(k=Ae^{-E_\\mathrm a/(RT)}\\simeq' + sci('risposta') + '\\ \\mathrm{s^{-1}}\\).',
    format='\\(' + sci() + '\\ \\mathrm{s^{-1}}\\)',
    distractors=[
        ('A*exp(-Ea/(8.314*T))', 'L’energia di attivazione va in joule alla mole.'),
        ('exp(-Ea*1000/(8.314*T))', 'Manca il fattore preesponenziale.'),
        ('A*exp(Ea*1000/(8.314*T))', 'L’esponente è negativo: la barriera rallenta la reazione.'),
        ('A*exp(-Ea*1000/(8.314*T))*10', 'Il conto va rifatto con \\(k=Ae^{-E_\\mathrm a/(RT)}\\).'),
    ],
    avanzato=True,
)

m(
    'pc18-preesponenziale',
    'fattore preesponenziale',
    [k('fattore preesponenziale')],
    'base',
    70,
    [v('Ea', 30, 200, 10), v('ctx', 1, 2)],
    ['abs(Ea)'],
    '1',
    '0',
    'Nell’equazione di Arrhenius, \\(k=Ae^{-E_\\mathrm a/(RT)}\\), con \\(E_\\mathrm a={{Ea}}\\ \\mathrm{kJ/mol}\\) (esempio \\({{ctx}}\\)), che cosa rappresenta il fattore \\(A\\)?',
    'Il fattore preesponenziale riunisce la frequenza degli urti e la frazione con l’orientazione giusta: è la costante che si avrebbe se ogni urto ben orientato fosse efficace, senza barriera.',
    choices=[
        ('la costante che si avrebbe senza barriera, legata a frequenza e orientazione degli urti', None),
        ('l’energia di attivazione in altre unità', 'L’energia di attivazione sta nell’esponente.'),
        ('la frazione di urti con energia sufficiente', 'Quella frazione è il fattore esponenziale.'),
        ('la concentrazione del reagente', 'La concentrazione entra nella legge cinetica, fuori dalla costante.'),
        ('un numero puro sempre uguale a uno', 'Ha le stesse unità della costante di velocità.'),
    ],
)

m(
    'pc18-grafico',
    'grafico di Arrhenius',
    [k('grafico di Arrhenius')],
    'alta',
    110,
    [v('s', 2.0, 15.0, 0.5)],
    ['abs(s)'],
    's*8.314',
    'risposta-s*8.314',
    'In un grafico di Arrhenius, con \\(\\ln k\\) in ordinata e \\(1/T\\) in ascissa, la retta ha pendenza \\(-{{s}}\\cdot10^3\\ \\mathrm K\\). Quanto vale l’energia di attivazione?',
    'La pendenza vale \\(-E_\\mathrm a/R\\): \\(E_\\mathrm a={{s}}\\cdot10^3\\cdot8{,}314\\ \\mathrm{J/mol}\\simeq{{risposta|1}}\\ \\mathrm{kJ/mol}\\).',
    format='\\({{valore|1}}\\ \\mathrm{kJ/mol}\\)',
    distractors=[
        ('s/8.314', 'La pendenza va moltiplicata per R.'),
        ('s*8.314*1000', 'Il risultato in joule va portato in kilojoule.'),
        ('-s*8.314', 'L’energia di attivazione è positiva: la pendenza vale \\(-E_\\mathrm a/R\\).'),
        ('s*0.08314', 'Con la pendenza in kelvin si usa \\(R=8{,}314\\ \\mathrm{J/(mol\\,K)}\\).'),
    ],
    avanzato=True,
)

m(
    'pc18-due-temperature',
    'confronto fra due temperature',
    [k('due temperature')],
    'alta',
    130,
    [v('Ea', 30, 150, 10), v('T1', 280, 330, 10), v('dT', 5, 40, 5)],
    ['abs(Ea)'],
    'exp(Ea*1000/8.314*(1/T1-1/(T1+dT)))',
    'risposta-exp(Ea*1000/8.314*(1/T1-1/(T1+dT)))',
    'Una reazione ha energia di attivazione \\({{Ea}}\\ \\mathrm{kJ/mol}\\). Di quale fattore cresce la costante di velocità passando da \\({{T1}}\\) a \\({{T1+dT}}\\ \\mathrm K\\)?',
    'Da \\(\\ln(k_2/k_1)=\\tfrac{E_\\mathrm a}{R}\\left(\\tfrac1{T_1}-\\tfrac1{T_2}\\right)\\) si ottiene \\(k_2/k_1\\simeq{{risposta|2}}\\).',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('(T1+dT)/T1', 'La costante cresce molto più della temperatura assoluta.'),
        ('pow(2,dT/10)', 'La regola dei dieci gradi è un’approssimazione; qui si usa l’energia di attivazione.'),
        ('exp(Ea/8.314*(1/T1-1/(T1+dT)))', 'L’energia di attivazione va in joule alla mole.'),
        ('Ea*1000/8.314*(1/T1-1/(T1+dT))', 'Quello è il logaritmo del rapporto.'),
    ],
    avanzato=True,
)

m(
    'pc18-dieci-gradi',
    'regola dei dieci gradi',
    [k('dieci gradi')],
    'base',
    80,
    [vs('r', [2, 3]), v('n', 1, 5), v('ctx', 1, 4)],
    ['abs(n)'],
    'pow(r,n)',
    'risposta-pow(r,n)',
    'Una reazione (esempio \\({{ctx}}\\)) segue la regola dei dieci gradi e la sua velocità si moltiplica per \\({{r}}\\) ogni dieci gradi di aumento. Di quante volte accelera se la temperatura sale di \\({{10*n}}\\ ^\\circ\\mathrm{C}\\)?',
    'Ogni dieci gradi la velocità si moltiplica per \\({{r}}\\): con \\({{n}}\\) intervalli il fattore è \\({{r}}^{{{n}}}={{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('r*n', 'I fattori si moltiplicano a ogni intervallo, invece di sommarsi.'),
        ('r+n', 'I fattori si moltiplicano a ogni intervallo.'),
        ('pow(r,n+1)', 'Gli intervalli di dieci gradi sono \\({{n}}\\).'),
        ('pow(n,r)', 'Base ed esponente sono scambiati: il fattore è \\(r^n\\).'),
    ],
)

m(
    'pc18-dieci-gradi-tempo',
    'regola dei dieci gradi',
    [k('dieci gradi')],
    'base',
    80,
    [v('t0', 30, 600, 30), v('n', 1, 4)],
    ['abs(t0)'],
    't0/pow(2,n)',
    'risposta*pow(2,n)-t0',
    'Una reazione impiega \\({{t0}}\\) minuti a una certa temperatura. Se la velocità raddoppia ogni dieci gradi, quanto tempo impiega a una temperatura più alta di \\({{10*n}}\\ ^\\circ\\mathrm{C}\\)?',
    'La velocità si moltiplica per \\(2^{{{n}}}\\), e il tempo si divide per lo stesso fattore: \\({{t0}}/{{pow(2,n)}}={{risposta}}\\) minuti.',
    format='\\({{valore}}\\) minuti',
    distractors=[
        ('t0*pow(2,n)', 'Una reazione più veloce impiega meno tempo.'),
        ('t0/(2*n)', 'I raddoppi si moltiplicano: \\(2^n\\).'),
        ('t0-10*n', 'Il tempo si divide per il fattore di velocità.'),
        ('t0/2', 'Ogni dieci gradi la velocità raddoppia di nuovo.'),
    ],
)

m(
    'pc18-intermedi',
    'intermedi e stati di transizione',
    [k('intermedi e stati')],
    'media',
    100,
    [v('E1', 40, 150, 10), v('I', -30, 30, 10), v('E2', 20, 160, 10)],
    ['abs(E1-I-E2)', 'max(0,E1-I)', 'max(0,E2-I)', 'abs(E1-E2)'],
    'max(E1,E2)',
    'risposta-max(E1,E2)',
    'Una reazione in due passaggi ha un profilo con due massimi, a \\({{E1}}\\) e a \\({{E2}}\\ \\mathrm{kJ/mol}\\) sopra i reagenti, separati da una valle a \\({{I}}\\ \\mathrm{kJ/mol}\\), dove si trova l’intermedio. Quale barriera complessiva decide la velocità, misurata dai reagenti?',
    'Gli stati di transizione stanno nei massimi, l’intermedio nella valle. Decide la velocità lo stato di transizione più alto rispetto ai reagenti: \\({{risposta}}\\ \\mathrm{kJ/mol}\\).',
    format='\\({{valore}}\\ \\mathrm{kJ/mol}\\)',
    distractors=[
        ('min(E1,E2)', 'Decide il massimo più alto: la reazione deve superarli entrambi.'),
        ('E1+E2', 'I massimi si misurano dagli stessi reagenti, senza sommarli.'),
        ('E2-I', 'Quella è la barriera del secondo passaggio misurata dall’intermedio.'),
        ('I', 'Quella è la quota dell’intermedio.'),
    ],
)

m(
    'pc18-catalizzatore',
    'catalizzatori',
    [k('catalizzatori')],
    'base',
    90,
    [v('Ea', 60, 250, 10), v('x', 10, 50, 5), v('dH', -150, 100, 10)],
    ['abs(dH)', 'max(0,Ea-x-max(0,dH))'],
    'dH',
    'risposta-dH',
    'Una reazione ha \\(E_\\mathrm a={{Ea}}\\ \\mathrm{kJ/mol}\\) e \\(\\Delta H={{dH}}\\ \\mathrm{kJ/mol}\\). Un catalizzatore abbassa l’energia di attivazione di \\({{x}}\\ \\mathrm{kJ/mol}\\). Quanto vale \\(\\Delta H\\) della reazione catalizzata?',
    'Il catalizzatore offre un percorso con una barriera più bassa, ma lascia invariati i livelli di reagenti e prodotti: \\(\\Delta H\\) resta \\({{risposta}}\\ \\mathrm{kJ/mol}\\).',
    format='\\({{valore}}\\ \\mathrm{kJ/mol}\\)',
    distractors=[
        ('dH-x', 'Il catalizzatore cambia la barriera e lascia i livelli di partenza e di arrivo.'),
        ('dH+x', 'Il catalizzatore cambia la barriera e lascia i livelli di partenza e di arrivo.'),
        ('Ea-x', 'Quella è la nuova energia di attivazione.'),
        ('Ea-x-dH', 'Quella è la nuova barriera della reazione inversa.'),
    ],
)

m(
    'pc18-omogenea',
    'catalisi omogenea',
    [k('catalisi omogenea')],
    'base',
    70,
    [v('c', 1, 20), v('ctx', 1, 2)],
    ['abs(c)'],
    '1',
    '0',
    'Una soluzione acquosa di acqua ossigenata si decompone lentamente; aggiungendo \\({{c}}\\ \\mathrm{mL}\\) di una soluzione di ioduro (esempio \\({{ctx}}\\)) la decomposizione accelera molto. Perché si parla di catalisi omogenea?',
    'Catalizzatore e reagente stanno nella stessa fase, la soluzione: lo ioduro partecipa a un passaggio intermedio e viene rigenerato.',
    choices=[
        ('perché catalizzatore e reagente stanno nella stessa fase', None),
        ('perché il catalizzatore è un solido', 'Lo ioduro è disciolto nella soluzione.'),
        ('perché il catalizzatore si consuma completamente', 'Un catalizzatore viene rigenerato.'),
        (
            'perché la reazione avviene senza gas',
            'Si libera ossigeno; il nome riguarda le fasi di catalizzatore e reagente.',
        ),
        ('perché la temperatura resta la stessa', 'Il nome riguarda le fasi di catalizzatore e reagente.'),
    ],
)

m(
    'pc18-eterogenea',
    'catalisi eterogenea',
    [k('catalisi eterogenea')],
    'base',
    70,
    [v('T', 300, 800, 20), v('ctx', 1, 2)],
    ['abs(T)'],
    '1',
    '0',
    'In una marmitta catalitica i gas di scarico passano a \\({{T}}\\ ^\\circ\\mathrm{C}\\) su un sottile strato di platino e rodio (esempio \\({{ctx}}\\)). Dove avviene la reazione?',
    'È una catalisi eterogenea: le molecole dei gas si adsorbono sulla superficie del metallo, dove i loro legami si indeboliscono e reagiscono; poi i prodotti si staccano e liberano i siti.',
    choices=[
        ('sulla superficie del metallo, dove i gas si adsorbono', None),
        ('dentro il metallo, che si scioglie nei gas', 'Il metallo resta solido e lavora con la sua superficie.'),
        ('nel gas lontano dal metallo', 'Il catalizzatore agisce dove le molecole lo toccano.'),
        ('nel metallo, che si consuma reagendo', 'Il catalizzatore non si consuma.'),
        ('soltanto quando il metallo fonde', 'Il platino resta solido a queste temperature.'),
    ],
)

m(
    'pc18-enzimi',
    'enzimi',
    [k('enzimi')],
    'base',
    70,
    [v('t', 50, 80, 5), v('ctx', 1, 3)],
    ['abs(t)'],
    '1',
    '0',
    'Un enzima umano lavora al meglio verso \\(37\\ ^\\circ\\mathrm{C}\\). Portato a \\({{t}}\\ ^\\circ\\mathrm{C}\\) (esempio \\({{ctx}}\\)), la reazione che catalizza rallenta fino a fermarsi. Perché?',
    'Il calore distrugge la struttura tridimensionale della proteina, e con essa il sito attivo: l’enzima si denatura e perde la sua azione, anche se l’equazione di Arrhenius prevederebbe un’accelerazione.',
    choices=[
        ('l’enzima si denatura e perde la forma del sito attivo', None),
        ('l’energia di attivazione cresce con la temperatura', 'L’energia di attivazione non cresce scaldando.'),
        ('le molecole si muovono troppo piano', 'Scaldando le molecole si muovono più in fretta.'),
        ('il substrato evapora', 'A quelle temperature il substrato resta in soluzione.'),
        ('l’enzima diventa un catalizzatore eterogeneo', 'L’enzima resta disciolto; cambia la sua forma.'),
    ],
)

m(
    'pc18-ordini',
    'ordini di grandezza',
    [k('ordini di grandezza'), k('dieci gradi')],
    'media',
    90,
    [vs('r', [2, 3, 4, 5]), v('n', 2, 12)],
    ['abs(n*log10(r)-round(n*log10(r)))'],
    'floor(n*log10(r))',
    'risposta-floor(n*log10(r))',
    'Una reazione accelera di \\({{r}}\\) volte ogni dieci gradi. Qual è l’ordine di grandezza del fattore di accelerazione per un aumento di \\({{10*n}}\\ ^\\circ\\mathrm{C}\\)?',
    'Il fattore è \\({{r}}^{{{n}}}\\), dell’ordine di \\(10^{{{risposta}}}\\).',
    format='\\(10^{{{valore}}}\\)',
    distractors=[
        ('floor(n*log10(r))+1', 'Il conto va rifatto: il fattore è \\(r^n\\).'),
        ('floor(n*log10(r))-1', 'Il conto va rifatto: il fattore è \\(r^n\\).'),
        ('floor(log10(r*n))', 'I fattori si moltiplicano: \\(r^n\\).'),
        ('n', 'Quello è il numero di intervalli di dieci gradi.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('chemistry-18')
