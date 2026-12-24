# Banca di biology-24 «Abitabilità attorno alle nane rosse» (2.6.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v

C = carta('biology-24')
k = lambda *p: cerca(C, *p)
B = Banca('biology-24', 98, 'Biologia', 'base', 'Abitabilità attorno alle nane rosse · modelli parametrici')
m = B.modello


def sci(x, d=2):
    return '{{' + f'{x}/pow(10,floor(log10({x})))|{d}' + '}}\\cdot10^{' + '{{' + f'floor(log10({x}))' + '}}' + '}'


m(
    'pb24-keplero',
    'anni di pochi giorni',
    [k('terza legge di Keplero'), k('periodo orbitale')],
    'media',
    90,
    [v('a', 0.010, 0.200, 0.005), v('M', 0.08, 0.60, 0.01)],
    ['abs(a)'],
    '365.25*sqrt(a*a*a/M)',
    'risposta-365.25*sqrt(a*a*a/M)',
    'Un pianeta orbita a \\({{a|3}}\\ \\mathrm{UA}\\) da una nana rossa di \\({{M|2}}\\) masse solari. Quanto dura il suo anno, in giorni?',
    'Con la terza legge di Keplero \\(P=365{,}25\\sqrt{a^3/M}=365{,}25\\sqrt{ {{a|3}}^3/{{M|2}} }\\simeq{{risposta|1}}\\) giorni. Proxima b, a 0,0485 UA da una stella di 0,122 masse solari, compie un’orbita in circa 11,2 giorni.',
    format='\\({{valore|1}}\\) giorni',
    distractors=[
        ('365.25*pow(a,1.5)', 'Una stella meno massiccia attrae meno: conta anche la sua massa.'),
        ('365.25*sqrt(a*a*a*M)', 'La massa della stella sta al denominatore.'),
        ('365.25*sqrt(a/M)', 'Il quadrato del periodo è proporzionale al cubo del semiasse.'),
        ('365.25*sqrt(a*a*a/M)*24', 'Quel valore è in ore.'),
    ],
)

m(
    'pb24-semiasse',
    'periodo e distanza',
    [k('periodo orbitale'), k('flusso stellare')],
    'base',
    80,
    [v('kk', 1.5, 9.0, 0.25)],
    ['abs(kk)'],
    'pow(kk,1.5)',
    'risposta-pow(kk,1.5)',
    'Attorno alla stessa stella un pianeta ha semiasse maggiore \\({{kk|2}}\\) volte quello di un altro. Quante volte più lungo è il suo periodo orbitale?',
    'Con \\(P^2\\propto a^3\\) il periodo cresce come \\(a^{3/2}\\): \\({{kk|2}}^{3/2}\\simeq{{risposta|2}}\\). Il flusso ricevuto, invece, cala di \\({{kk*kk|2}}\\) volte.',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('kk', 'Il periodo cresce più rapidamente della distanza.'),
        ('kk*kk', 'Quello è il fattore di riduzione del flusso.'),
        ('pow(kk,3)', 'Il cubo del semiasse è proporzionale al quadrato del periodo.'),
        ('sqrt(kk)', 'L’esponente della legge di Keplero è 3/2.'),
    ],
)

m(
    'pb24-flusso',
    'il flusso di una nana rossa',
    [k('flusso stellare'), k('zona abitabile')],
    'base',
    80,
    [v('L', 0.0005, 0.0500, 0.0005), v('a', 0.010, 0.200, 0.005)],
    ['max(0,L/(a*a)-0.02)', 'max(0,50-L/(a*a))'],
    'L/(a*a)',
    'risposta-L/(a*a)',
    'Un pianeta orbita a \\({{a|3}}\\ \\mathrm{UA}\\) da una nana rossa di \\({{L|4}}\\) luminosità solari. Quanto flusso riceve, in unità del flusso terrestre?',
    'Si ha \\(S/S_\\oplus=L/a^2={{L|4}}/{{a|3}}^2\\simeq{{risposta|3}}\\). Con i flussi efficaci conservativi, fra 1,01 e 0,34, il pianeta è nella zona abitabile se il valore cade in quell’intervallo.',
    format='\\({{valore|3}}\\)',
    distractors=[
        ('L/a', 'Il flusso decresce con il quadrato della distanza.'),
        ('a*a/L', 'Il flusso è proporzionale alla luminosità.'),
        ('sqrt(L)/a', 'Quella espressione è la radice del flusso.'),
        ('L/(a*a*a)', 'Il flusso decresce con il quadrato della distanza.'),
    ],
)

m(
    'pb24-bordo',
    'quanto dura l’anno al bordo interno',
    [k('zona abitabile'), k('terza legge di Keplero')],
    'alta',
    120,
    [v('L', 0.0005, 0.0400, 0.0005), v('M', 0.08, 0.50, 0.01)],
    ['abs(L)'],
    '365.25*sqrt(pow(L/1.01,1.5)/M)',
    'risposta-365.25*sqrt(pow(L/1.01,1.5)/M)',
    'Una nana rossa ha \\({{L|4}}\\) luminosità solari e \\({{M|2}}\\) masse solari. Quanto dura l’anno di un pianeta al bordo interno della sua zona abitabile, dove il flusso è 1,01 volte quello terrestre?',
    'Il bordo è a \\(a=\\sqrt{L/1{,}01}\\simeq{{sqrt(L/1.01)|4}}\\ \\mathrm{UA}\\); con Keplero \\(P=365{,}25\\sqrt{a^3/M}\\simeq{{risposta|2}}\\) giorni. Per le nane rosse più piccole l’anno dura pochi giorni.',
    format='\\({{valore|2}}\\) giorni',
    distractors=[
        ('365.25*sqrt(pow(L/1.01,3)/M)', 'La distanza del bordo è \\(\\sqrt{L/S_\\mathrm{eff}}\\).'),
        ('365.25*pow(L/1.01,0.75)', 'Conta anche la massa della stella.'),
        ('365.25*sqrt(pow(L/1.01,1.5)*M)', 'La massa sta al denominatore.'),
        ('sqrt(pow(L/1.01,1.5)/M)', 'Quel valore è in anni.'),
    ],
)

m(
    'pb24-sincronizzazione',
    'il tempo di sincronizzazione',
    [k('tempo di sincronizzazione'), k('forze di marea')],
    'media',
    100,
    [v('a', 0.010, 0.200, 0.005), v('M', 0.08, 0.60, 0.01)],
    ['abs(a)'],
    'pow(a,6)/(M*M)',
    'risposta/(pow(a,6)/(M*M))-1',
    'Il tempo per raggiungere la rotazione sincrona è proporzionale ad \\(a^6/M^2\\). Rispetto a un pianeta uguale alla Terra a 1 UA dal Sole, quanto è più breve per uno a \\({{a|3}}\\ \\mathrm{UA}\\) da una stella di \\({{M|2}}\\) masse solari?',
    'Il rapporto vale \\({{a|3}}^6/{{M|2}}^2\\simeq'
    + sci('risposta')
    + '\\). La sesta potenza della distanza rende i pianeti vicini alle nane rosse sincroni in tempi brevi rispetto all’età della stella.',
    format='\\(' + sci('valore') + '\\)',
    distractors=[
        ('pow(a,6)*M*M', 'Una stella più massiccia sincronizza più in fretta: la massa sta al denominatore.'),
        ('pow(a,3)/(M*M)', 'La distanza compare alla sesta potenza.'),
        ('pow(a,6)/M', 'La massa compare al quadrato.'),
        ('pow(a,6)', 'Conta anche la massa della stella.'),
    ],
)

m(
    'pb24-sincrona',
    'una faccia sempre alla stella',
    [k('rotazione sincrona')],
    'base',
    70,
    [v('P', 2.0, 20.0, 0.5)],
    ['abs(P)'],
    '1',
    '0',
    'Un pianeta in rotazione sincrona compie un’orbita in \\({{P|1}}\\) giorni. Quale affermazione è corretta?',
    'Il pianeta ruota su se stesso una volta per orbita, cioè in \\({{P|1}}\\) giorni: rotazione e rivoluzione si compensano, e la stella resta ferma nel suo cielo. Come la Luna con la Terra, mostra sempre la stessa faccia.',
    choices=[
        ('ruota su se stesso una volta per orbita, e la stella resta ferma nel suo cielo', None),
        ('non ruota affatto su se stesso', 'Senza rotazione mostrerebbe alla stella tutte le facce.'),
        ('ruota una volta al giorno terrestre', 'Il periodo di rotazione è uguale a quello orbitale.'),
        ('la stella sorge e tramonta ogni orbita', 'Su un pianeta sincrono la stella non tramonta.'),
        ('ha due giorni di luce per orbita', 'Quel comportamento descrive una risonanza diversa.'),
    ],
)

m(
    'pb24-marea',
    'perché i pianeti si sincronizzano',
    [k('forze di marea')],
    'media',
    80,
    [v('a', 0.02, 0.08, 0.002)],
    ['abs(a)'],
    '1',
    '0',
    'Un pianeta a \\({{a|3}}\\ \\mathrm{UA}\\) da una nana rossa ruota più in fretta di quanto orbita. Che cosa lo porta, col tempo, alla rotazione sincrona?',
    'La gravità della stella deforma il pianeta in un rigonfiamento; la rotazione lo trascina in avanti, la stella lo tira indietro, e l’attrito interno dissipa energia di rotazione finché il rigonfiamento resta fermo rispetto alla stella.',
    choices=[
        ('le maree, che dissipano energia di rotazione con l’attrito interno', None),
        ('il vento stellare, che frena l’atmosfera', 'Il meccanismo è gravitazionale.'),
        ('i brillamenti, che spingono il pianeta', 'I brillamenti agiscono sull’atmosfera.'),
        ('il campo magnetico della stella', 'La sincronizzazione dipende dalle maree.'),
        (
            'la luce della stella, che scalda un solo emisfero',
            'Il riscaldamento segue la sincronizzazione, e la causa è la marea.',
        ),
    ],
)

m(
    'pb24-giorno',
    'il giorno solare',
    [k('rotazione sincrona'), k('periodo orbitale')],
    'alta',
    110,
    [v('P', 3.0, 30.0, 0.5), v('f', 0.30, 0.90, 0.01)],
    ['max(0,abs(f-0.5)-0.01)'],
    'f*P/(1-f)',
    'risposta-f*P/(1-f)',
    'Un pianeta con periodo orbitale \\({{P|1}}\\) giorni ruota su se stesso, nello stesso verso, con periodo \\({{f|2}}\\cdot P\\). Quanto dura il suo giorno solare, \\(T=P_\\mathrm{rot}P/(P-P_\\mathrm{rot})\\)?',
    'Con \\(P_\\mathrm{rot}={{f*P|2}}\\) giorni si ottiene \\(T={{f*P|2}}\\cdot{{P|1}}/{{P-f*P|2}}\\simeq{{risposta|1}}\\) giorni. Per un pianeta sincrono \\(P_\\mathrm{rot}=P\\), il denominatore si annulla e la stella non tramonta mai.',
    format='\\({{valore|1}}\\) giorni',
    distractors=[
        ('f*P', 'Quello è il periodo di rotazione: il giorno solare dipende anche dall’orbita.'),
        ('P/(1-f)', 'Al numeratore compare \\(P_\\mathrm{rot}P\\).'),
        ('f*P/(1+f)', 'Al denominatore compare \\(P-P_\\mathrm{rot}\\).'),
        ('P-f*P', 'Il giorno solare è \\(P_\\mathrm{rot}P/(P-P_\\mathrm{rot})\\).'),
    ],
    avanzato=True,
)

m(
    'pb24-transito',
    'la probabilità di un transito',
    [k('nana rossa')],
    'media',
    90,
    [v('Rs', 0.10, 0.60, 0.01), v('a', 0.010, 0.200, 0.005)],
    ['abs(a)'],
    'Rs*0.00465/a*100',
    'risposta-Rs*0.00465/a*100',
    'Un pianeta orbita a \\({{a|3}}\\ \\mathrm{UA}\\) da una nana rossa di \\({{Rs|2}}\\) raggi solari, cioè \\({{Rs*0.00465|5}}\\ \\mathrm{UA}\\). Con quale probabilità, circa \\(R_\\star/a\\), lo vediamo transitare?',
    'La probabilità è \\({{Rs*0.00465|5}}/{{a|3}}\\simeq{{risposta|2}}\\%\\). Per la Terra vista da lontano è circa lo 0,5%: i pianeti vicini alle nane rosse transitano molto più spesso.',
    format='\\({{valore|2}}\\%\\)',
    distractors=[
        ('Rs*0.0465/a*100', 'Un raggio solare vale 0,00465 UA.'),
        ('Rs/a', 'Il raggio della stella va convertito in unità astronomiche.'),
        ('Rs*0.00465/a*100/2', 'La probabilità è circa \\(R_\\star/a\\), senza altri fattori.'),
        ('a/(Rs*0.00465)', 'La probabilità è il raggio della stella diviso per la distanza.'),
    ],
)

m(
    'pb24-profondita',
    'quanta luce oscura un pianeta',
    [k('nana rossa'), k('massa stellare')],
    'media',
    90,
    [v('Rp', 0.5, 2.0, 0.05), v('Rs', 0.10, 0.60, 0.01)],
    ['abs(Rp)'],
    'pow(Rp*6371/(Rs*695700),2)*100',
    'risposta-pow(Rp*6371/(Rs*695700),2)*100',
    'Un pianeta di \\({{Rp|2}}\\) raggi terrestri, 6371 km ciascuno, transita davanti a una nana rossa di \\({{Rs|2}}\\) raggi solari, 695 700 km ciascuno. Quale percentuale della luce della stella oscura?',
    'La frazione è il rapporto fra le aree dei dischi: \\((R_p/R_\\star)^2\\simeq'
    + sci('risposta')
    + '\\%\\). Davanti al Sole un pianeta come la Terra ne oscura appena lo 0,008%.',
    format='\\(' + sci('valore') + '\\%\\)',
    distractors=[
        ('Rp*6371/(Rs*695700)*100', 'Conta il rapporto fra le aree, cioè il quadrato del rapporto fra i raggi.'),
        ('pow(Rp/Rs,2)*100', 'I raggi vanno espressi nella stessa unità.'),
        ('pow(Rp*6371/(Rs*695700),3)*100', 'Conta il rapporto fra le aree dei dischi.'),
        ('pow(Rp*6371/(Rs*695700),2)', 'Va espressa in percentuale.'),
    ],
)

m(
    'pb24-superbrillamento',
    'l’energia di un superbrillamento',
    [k('superbrillamento'), k('luminosità')],
    'media',
    100,
    [v('Em', 1.0, 9.5, 0.5), v('Ee', 24, 27), v('L', 0.0005, 0.0500, 0.0005)],
    ['abs(L)'],
    'Em*pow(10,Ee)/(L*3.83e26)',
    'risposta/(Em*pow(10,Ee)/(L*3.83e26))-1',
    'Un superbrillamento libera \\({{Em|1}}\\cdot10^{ {{Ee}} }\\ \\mathrm J\\) su una nana rossa di \\({{L|4}}\\) luminosità solari, con \\(L_\\odot=3{,}83\\cdot10^{26}\\ \\mathrm W\\). Per quanti secondi la stella dovrebbe brillare normalmente per emettere la stessa energia?',
    'La luminosità della stella è \\({{L|4}}\\cdot3{,}83\\cdot10^{26}\\ \\mathrm W\\), e il tempo è energia diviso potenza: \\('
    + sci('risposta')
    + '\\ \\mathrm s\\). Un brillamento concentra quell’energia in pochi minuti, soprattutto in ultravioletto e raggi X.',
    format='\\(' + sci('valore') + '\\ \\mathrm s\\)',
    distractors=[
        ('Em*pow(10,Ee)/3.83e26', 'Va usata la luminosità della nana rossa.'),
        ('Em*pow(10,Ee)*L*3.83e26', 'Il tempo è l’energia divisa per la potenza.'),
        ('L*3.83e26/(Em*pow(10,Ee))', 'Il tempo è l’energia divisa per la potenza.'),
        ('Em*pow(10,Ee)/(L*3.83e26)/60', 'Quel valore è in minuti.'),
    ],
)

m(
    'pb24-xuv',
    'la frazione di alta energia',
    [k('raggi X'), k('radiazione ultravioletta')],
    'media',
    90,
    [v('S', 0.3, 1.5, 0.05), v('Fx', 0.05, 1.00, 0.01)],
    ['abs(S)'],
    'Fx/(S*1361)',
    'risposta/(Fx/(S*1361))-1',
    'Un pianeta riceve \\({{S|2}}\\) volte il flusso terrestre, 1361 W/m², e \\({{Fx|2}}\\ \\mathrm{W/m^2}\\) in raggi X e ultravioletto estremo. Quale frazione del suo flusso è radiazione di alta energia?',
    'Il flusso totale è \\({{S*1361|0}}\\ \\mathrm{W/m^2}\\), e la frazione \\({{Fx|2}}/{{S*1361|0}}\\simeq'
    + sci('risposta')
    + '\\). Per la Terra è circa \\(4\\cdot10^{-6}\\): attorno alle nane rosse la parte di alta energia è decine di volte più grande.',
    format='\\(' + sci('valore') + '\\)',
    distractors=[
        ('Fx/1361', 'Il flusso totale è \\({{S|2}}\\) volte quello terrestre.'),
        ('Fx/S', 'Il flusso totale va espresso in watt per metro quadrato.'),
        ('S*1361/Fx', 'La frazione è il flusso di alta energia diviso per quello totale.'),
        ('Fx*S/1361', 'Il flusso totale sta al denominatore.'),
    ],
)

m(
    'pb24-fuga',
    'la fuga limitata dall’energia',
    [k('fuga idrodinamica'), k('perdita atmosferica')],
    'alta',
    120,
    [v('eps', 0.05, 0.30, 0.05), v('F', 0.05, 1.00, 0.05), v('R', 0.8, 1.5, 0.05), v('Mp', 0.5, 2.0, 0.1)],
    ['abs(F)'],
    'eps*pi*F*pow(R*6.371e6,3)/(6.674e-11*Mp*5.972e24)',
    'risposta/(eps*pi*F*pow(R*6.371e6,3)/(6.674e-11*Mp*5.972e24))-1',
    'Nella fuga limitata dall’energia la perdita di massa vale \\(\\dot M=\\varepsilon\\pi F_\\mathrm{XUV}R^3/(GM)\\). Quanto vale, in kg/s, per un pianeta di \\({{R|2}}\\) raggi e \\({{Mp|1}}\\) masse terrestri, con \\(F_\\mathrm{XUV}={{F|2}}\\ \\mathrm{W/m^2}\\) ed efficienza \\(\\varepsilon={{eps|2}}\\)?',
    'Con \\(R={{R*6.371|3}}\\cdot10^6\\ \\mathrm m\\) e \\(M={{Mp*5.972|2}}\\cdot10^{24}\\ \\mathrm{kg}\\) si ottiene \\(\\dot M\\simeq'
    + sci('risposta')
    + '\\ \\mathrm{kg/s}\\). Un pianeta piccolo e denso trattiene meglio l’atmosfera; la radiazione di alta energia la scalda e la fa sfuggire.',
    format='\\(' + sci('valore') + '\\ \\mathrm{kg/s}\\)',
    distractors=[
        ('eps*pi*F*pow(R*6.371e6,2)/(6.674e-11*Mp*5.972e24)', 'Il raggio compare al cubo.'),
        ('eps*F*pow(R*6.371e6,3)/(6.674e-11*Mp*5.972e24)', 'Nella formula compare \\(\\pi\\).'),
        ('eps*pi*F*pow(R*6.371e6,3)/(6.674e-11*Mp)', 'La massa va convertita in chilogrammi.'),
        ('pi*F*pow(R*6.371e6,3)/(6.674e-11*Mp*5.972e24)', 'Va moltiplicato per l’efficienza.'),
    ],
    avanzato=True,
)

m(
    'pb24-oceani',
    'quanti oceani in un miliardo di anni',
    [k('perdita atmosferica')],
    'media',
    100,
    [v('Md', 1.0, 9.5, 0.5), v('t', 0.1, 5.0, 0.1)],
    ['abs(t)'],
    'Md*1e4*t*3.156e16/1.4e21',
    'risposta-Md*1e4*t*3.156e16/1.4e21',
    'Un pianeta perde \\({{Md|1}}\\cdot10^4\\ \\mathrm{kg/s}\\) di gas. Quante masse degli oceani terrestri, \\(1{,}4\\cdot10^{21}\\ \\mathrm{kg}\\), perde in \\({{t|1}}\\) miliardi di anni, con \\(3{,}156\\cdot10^{16}\\ \\mathrm s\\) per miliardo di anni?',
    'La massa persa è \\({{Md|1}}\\cdot10^4\\cdot{{t|1}}\\cdot3{,}156\\cdot10^{16}\\simeq'
    + sci('Md*1e4*t*3.156e16')
    + '\\ \\mathrm{kg}\\), cioè circa \\('
    + sci('risposta')
    + '\\) oceani. Nella giovinezza della stella la radiazione era più intensa e la perdita maggiore.',
    format='\\(' + sci('valore') + '\\)',
    distractors=[
        ('Md*1e4*t*3.156e16/1.4e24', 'La massa degli oceani è \\(1{,}4\\cdot10^{21}\\ \\mathrm{kg}\\).'),
        ('Md*1e4*3.156e16/1.4e21', 'Va moltiplicato per la durata in miliardi di anni.'),
        ('1.4e21/(Md*1e4*t*3.156e16)', 'Il numero di oceani è la massa persa divisa per la massa di un oceano.'),
        ('Md*1e4*t*3.156e16/1.4e20', 'La massa degli oceani è \\(1{,}4\\cdot10^{21}\\ \\mathrm{kg}\\).'),
    ],
)

m(
    'pb24-vita',
    'una stella che non muore',
    [k('tempo di permanenza')],
    'media',
    90,
    [v('M', 0.08, 0.60, 0.01), v('L', 0.0005, 0.0500, 0.0005)],
    ['max(0,L/M-0.002)', 'max(0,0.08-L/M)'],
    '10*M/L',
    'risposta-10*M/L',
    'Con la stima \\(t\\simeq10\\) miliardi di anni per \\((M/M_\\odot)/(L/L_\\odot)\\), quanto dura sulla sequenza principale una nana rossa di \\({{M|2}}\\) masse solari e \\({{L|4}}\\) luminosità solari?',
    'Si ha \\(10\\cdot{{M|2}}/{{L|4}}\\simeq'
    + sci('risposta')
    + '\\) miliardi di anni, molte volte l’età dell’universo. La vita reale è ancora più lunga, perché una nana rossa completamente convettiva brucia quasi tutto il suo idrogeno.',
    format='\\(' + sci('valore') + '\\) miliardi di anni',
    distractors=[
        ('10*L/M', 'Il combustibile è la massa, il consumo la luminosità.'),
        ('10*M', 'Il consumo dipende dalla luminosità.'),
        ('10/L', 'Il combustibile è proporzionale alla massa.'),
        ('M/L', 'La stima parte da dieci miliardi di anni per il Sole.'),
    ],
)

m(
    'pb24-convettiva',
    'convezione completa',
    [k('convezione completa')],
    'media',
    80,
    [v('M', 0.08, 0.34, 0.01)],
    ['abs(M)'],
    '1',
    '0',
    'Una nana rossa di \\({{M|2}}\\) masse solari vive più a lungo della stima \\(10\\,M/L\\) miliardi di anni. Perché?',
    'Sotto circa 0,35 masse solari la stella è completamente convettiva: il gas è rimescolato dal nucleo alla superficie, e quasi tutto l’idrogeno arriva al nucleo e viene bruciato. Il Sole consuma invece soltanto l’idrogeno del nucleo.',
    choices=[
        ('è completamente convettiva e brucia quasi tutto il suo idrogeno', None),
        ('non brucia idrogeno', 'Le nane rosse bruciano idrogeno come il Sole.'),
        ('riceve idrogeno dai pianeti', 'L’idrogeno è quello della stella.'),
        ('la sua luminosità cresce con il tempo', 'La stima riguarda il consumo di combustibile.'),
        ('è già una stella morta', 'Le nane rosse sono stelle di sequenza principale.'),
    ],
)

m(
    'pb24-nanabruna',
    'il limite inferiore delle stelle',
    [k('massa stellare'), k('nana rossa')],
    'base',
    70,
    [v('M', 0.020, 0.075, 0.0025)],
    ['abs(M)'],
    '1',
    '0',
    'Un oggetto formato come una stella ha \\({{M|4}}\\) masse solari. Che cos’è?',
    'Sotto circa 0,08 masse solari pressione e temperatura nel nucleo restano insufficienti per accendere stabilmente la fusione dell’idrogeno, e l’oggetto è una nana bruna. Le nane rosse vanno da circa 0,08 a 0,6 masse solari.',
    choices=[
        ('una nana bruna, che non brucia stabilmente idrogeno', None),
        ('una nana rossa', 'Le nane rosse hanno almeno circa 0,08 masse solari.'),
        ('una nana bianca', 'Una nana bianca è il resto di una stella evoluta.'),
        ('una stella simile al Sole', 'Il Sole ha più di dieci volte quella massa.'),
        ('un pianeta roccioso', 'L’oggetto è gassoso e molto più massiccio di un pianeta roccioso.'),
    ],
)

m(
    'pb24-tipo',
    'il colore delle nane rosse',
    [k('tipo spettrale')],
    'base',
    70,
    [v('T', 2300, 3900, 50)],
    ['abs(T)'],
    '1',
    '0',
    'Una stella di tipo spettrale M ha una superficie a \\({{T}}\\ \\mathrm K\\). Da che cosa dipende il suo colore rosso?',
    'Il tipo spettrale classifica le stelle per temperatura superficiale, fissata dalla massa: una nana rossa è rossa perché è fredda. È una stella di sequenza principale, giovane o vecchia che sia; nessuna nana rossa ha ancora finito il suo idrogeno.',
    choices=[
        ('dalla bassa temperatura superficiale, fissata dalla piccola massa', None),
        (
            'dalla vecchiaia della stella',
            'Il colore dipende dalla temperatura; le nane rosse vivono più a lungo di tutte.',
        ),
        ('dalla polvere che la circonda', 'Il colore è quello della sua emissione termica.'),
        ('dall’allontanamento della stella da noi', 'Lo spostamento verso il rosso delle stelle vicine è minimo.'),
        ('dall’idrogeno esaurito', 'Le nane rosse bruciano ancora idrogeno.'),
    ],
)

m(
    'pb24-luminosita',
    'luminosità da raggio e temperatura',
    [k('luminosità')],
    'media',
    100,
    [v('Rs', 0.10, 0.60, 0.01), v('T', 2300, 3900, 50)],
    ['abs(Rs)'],
    'Rs*Rs*pow(T/5772,4)',
    'risposta/(Rs*Rs*pow(T/5772,4))-1',
    'Una nana rossa ha raggio \\({{Rs|2}}\\) volte quello del Sole e temperatura superficiale \\({{T}}\\ \\mathrm K\\), contro i 5772 K del Sole. Quale luminosità ha, in unità solari?',
    'La luminosità è proporzionale alla superficie e a \\(T^4\\): \\(L/L_\\odot={{Rs|2}}^2({{T}}/5772)^4\\simeq'
    + sci('risposta')
    + '\\).',
    format='\\(' + sci('valore') + '\\)',
    distractors=[
        ('Rs*Rs*pow(T/5772,2)', 'La potenza emessa cresce con la quarta potenza della temperatura.'),
        ('Rs*pow(T/5772,4)', 'La luminosità è proporzionale alla superficie, cioè al quadrato del raggio.'),
        ('pow(Rs*T/5772,4)', 'Il raggio compare al quadrato.'),
        ('Rs*Rs*T/5772', 'La potenza emessa cresce con la quarta potenza della temperatura.'),
    ],
)

m(
    'pb24-presequenza',
    'una giovinezza troppo luminosa',
    [k('presequenza'), k('perdita atmosferica')],
    'media',
    80,
    [v('My', 100, 900, 40)],
    ['abs(My)'],
    '1',
    '0',
    'Una nana rossa resta \\({{My}}\\) milioni di anni in fase di presequenza principale. Che cosa rischia un pianeta oggi nella sua zona abitabile?',
    'In quella fase la stella è molto più luminosa: il pianeta riceve un flusso oltre il bordo interno, entra in serra galoppante, e il vapore scisso dall’ultravioletto perde l’idrogeno nello spazio. L’ossigeno lasciato indietro può accumularsi senza vita.',
    choices=[
        ('perdere gran parte dell’acqua per la serra galoppante', None),
        ('congelare completamente', 'In gioventù la stella è più luminosa.'),
        ('essere inghiottito dalla stella', 'La stella si contrae, e il pianeta resta in orbita.'),
        ('acquisire acqua dalla stella', 'L’acqua viene persa.'),
        (
            'restare intatto, perché la stella è debole',
            'Nella presequenza la stella è molto più luminosa che in seguito.',
        ),
    ],
)

m(
    'pb24-ossigeno',
    'ossigeno senza vita',
    [k('perdita atmosferica'), k('radiazione ultravioletta')],
    'media',
    80,
    [v('p', 0.1, 3.0, 0.1)],
    ['abs(p)'],
    '1',
    '0',
    'Su un pianeta di una nana rossa si misurano \\({{p|1}}\\) bar di ossigeno. Perché il dato, da solo, è una prova debole di vita?',
    'Nella giovinezza della stella l’ultravioletto scinde il vapore acqueo e l’idrogeno sfugge nello spazio: l’ossigeno rimasto si accumula senza vita. È un possibile falso positivo per una delle biofirme più cercate.',
    choices=[
        ('l’ossigeno può restare dopo la fuga dell’idrogeno dell’acqua', None),
        ('l’ossigeno si forma soltanto con la fotosintesi', 'Esistono vie abiotiche, come la scissione dell’acqua.'),
        ('l’ossigeno impedisce la vita', 'Il punto è che può formarsi senza vita.'),
        ('l’ossigeno viene dalla stella', 'L’ossigeno viene dall’acqua del pianeta.'),
        ('l’ossigeno è invisibile a ogni telescopio', 'L’ossigeno ha bande misurabili.'),
    ],
)

m(
    'pb24-campo',
    'difendere l’atmosfera',
    [k('campo magnetico'), k('attività stellare')],
    'media',
    80,
    [v('n', 3, 30)],
    ['abs(n)'],
    '1',
    '0',
    'Una nana rossa produce in media \\({{n}}\\) grandi brillamenti all’anno. Quali caratteristiche aiutano un suo pianeta a conservare l’atmosfera?',
    'Un’atmosfera densa e un forte campo magnetico planetario riducono le perdite: il campo devia le particelle cariche, e un’atmosfera densa sopporta meglio l’erosione. L’attività delle nane rosse più piccole dura miliardi di anni.',
    choices=[
        ('un’atmosfera densa e un forte campo magnetico del pianeta', None),
        ('un’orbita più vicina alla stella', 'Più vicino, la radiazione di alta energia è più intensa.'),
        ('una massa più piccola', 'Un pianeta piccolo trattiene peggio l’atmosfera.'),
        ('l’assenza di acqua', 'L’acqua è irrilevante per la protezione dalle particelle.'),
        ('la rotazione sincrona', 'La rotazione sincrona agisce sul clima, e lascia esposta l’atmosfera.'),
    ],
)

m(
    'pb24-brillamento',
    'i brillamenti',
    [k('brillamento'), k('attività stellare')],
    'base',
    70,
    [v('mi', 2, 30)],
    ['abs(mi)'],
    '1',
    '0',
    'In \\({{mi}}\\) minuti la luminosità di una nana rossa cresce bruscamente, soprattutto nell’ultravioletto e nei raggi X, poi cala lentamente. Che cosa è accaduto?',
    'È un brillamento: l’energia accumulata nei campi magnetici, intrecciati dalla convezione, si libera all’improvviso. I più grandi portano anche particelle cariche ed espulsioni di massa coronale.',
    choices=[
        ('un brillamento, con rilascio di energia magnetica', None),
        ('l’accensione della fusione nel nucleo', 'La fusione è stabile da miliardi di anni.'),
        ('il transito di un pianeta', 'Un transito riduce la luce, e di poco.'),
        ('l’esplosione della stella', 'Dopo il brillamento la stella torna normale.'),
        ('l’urto di una cometa', 'L’energia viene dal campo magnetico della stella.'),
    ],
)

m(
    'pb24-roccia',
    'roccia nuda o atmosfera',
    [k('flusso stellare'), k('perdita atmosferica')],
    'alta',
    120,
    [v('T', 2300, 3900, 50), v('Rs', 0.10, 0.60, 0.01), v('a', 0.005, 0.050, 0.0005)],
    ['abs(a)'],
    'T*sqrt(Rs*6.957e8/(a*1.496e11))*pow(2/3,0.25)',
    'risposta-T*sqrt(Rs*6.957e8/(a*1.496e11))*pow(2/3,0.25)',
    'Una nana rossa ha \\(T_\\star={{T}}\\ \\mathrm K\\) e \\(R_\\star={{Rs|2}}\\) raggi solari. Quale temperatura ha l’emisfero diurno di una roccia nuda e scura a \\({{a|4}}\\ \\mathrm{UA}\\), \\(T_\\star\\sqrt{R_\\star/a}\\,(2/3)^{1/4}\\), con \\(R_\\odot=6{,}957\\cdot10^8\\ \\mathrm m\\) e 1 UA \\(=1{,}496\\cdot10^{11}\\ \\mathrm m\\)?',
    'Si ha \\(\\sqrt{R_\\star/a}\\simeq{{sqrt(Rs*6.957e8/(a*1.496e11))|3}}\\) e \\(T\\simeq{{risposta|0}}\\ \\mathrm K\\). Un’atmosfera che trasporta calore verso la notte abbasserebbe la temperatura del giorno, fino al fattore \\((1/4)^{1/4}\\) per una ridistribuzione completa.',
    format='\\({{valore|0}}\\ \\mathrm K\\)',
    distractors=[
        (
            'T*sqrt(Rs*6.957e8/(a*1.496e11))*pow(0.25,0.25)',
            'Quella è la temperatura con il calore ridistribuito su tutto il pianeta.',
        ),
        ('T*sqrt(Rs*6.957e8/(a*1.496e11))', 'Manca il fattore \\((2/3)^{1/4}\\).'),
        ('T*Rs*6.957e8/(a*1.496e11)*pow(2/3,0.25)', 'Serve la radice quadrata di \\(R_\\star/a\\).'),
        ('T*sqrt(Rs/a)*pow(2/3,0.25)', 'Raggio e distanza vanno espressi nella stessa unità.'),
    ],
    avanzato=True,
)

m(
    'pb24-ultravioletto',
    'proteggersi dall’ultravioletto',
    [k('radiazione ultravioletta')],
    'base',
    70,
    [v('f', 10, 100, 4)],
    ['abs(f)'],
    '1',
    '0',
    'Un pianeta di una nana rossa riceve durante i brillamenti \\({{f}}\\) volte l’ultravioletto della Terra. Dove potrebbero vivere al riparo eventuali organismi?',
    'L’ultravioletto danneggia il DNA, ma viene assorbito da uno strato di ozono o da qualche metro d’acqua; anche il sottosuolo offre riparo. Sulla Terra primitiva, senza ozono, i microrganismi si proteggevano allo stesso modo.',
    choices=[
        ('sotto qualche metro d’acqua o nel sottosuolo', None),
        ('sulle cime delle montagne', 'In quota l’ultravioletto è più intenso.'),
        ('nell’alta atmosfera', 'L’alta atmosfera riceve tutta la radiazione.'),
        ('sull’emisfero illuminato, al punto substellare', 'Lì l’ultravioletto è più intenso.'),
        ('in nessun luogo', 'Acqua, rocce e ozono assorbono l’ultravioletto.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('biology-24')
