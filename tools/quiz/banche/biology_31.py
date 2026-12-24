# Banca di biology-31 «Scoprire gli esopianeti» (2.6.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v

C = carta('biology-31')
k = lambda *p: cerca(C, *p)
B = Banca('biology-31', 105, 'Biologia', 'base', 'Scoprire gli esopianeti · modelli parametrici')
m = B.modello


def sci(x, d=2):
    return '{{' + f'{x}/pow(10,floor(log10({x})))|{d}' + '}}\\cdot10^{' + '{{' + f'floor(log10({x}))' + '}}' + '}'


KJ = '28.43*mJ*pow(M,-2/3)*pow(P/365.25,-1/3)'

m(
    'pb31-doppler',
    'uno spostamento minuscolo',
    [k('effetto Doppler'), k('velocità radiale')],
    'media',
    90,
    [v('L', 400, 700, 10), v('vv', 0.5, 100.0, 0.5)],
    ['abs(vv)'],
    'L*vv/300',
    'risposta/(L*vv/300)-1',
    'Una stella si allontana da noi a \\({{vv|1}}\\ \\mathrm{m/s}\\). Di quanto si sposta una sua riga di \\({{L}}\\ \\mathrm{nm}\\), in femtometri, con \\(\\Delta\\lambda=\\lambda v/c\\) e \\(c=3\\cdot10^8\\ \\mathrm{m/s}\\)?',
    'Si ha \\(\\Delta\\lambda={{L}}\\cdot10^{-9}\\cdot{{vv|1}}/(3\\cdot10^8)\\ \\mathrm m\\simeq'
    + sci('risposta')
    + '\\ \\mathrm{fm}\\). Per misurare spostamenti così piccoli servono spettrografi stabilissimi e migliaia di righe combinate.',
    format='\\(' + sci('valore') + '\\ \\mathrm{fm}\\)',
    distractors=[
        ('L*vv*300', 'Lo spostamento è \\(\\lambda v/c\\), con \\(c\\) al denominatore.'),
        ('L*vv/300*1000', 'Un femtometro vale \\(10^{-15}\\ \\mathrm m\\).'),
        ('L*vv/3e8', 'Il risultato va convertito in femtometri.'),
        ('L*3e8/vv', 'Lo spostamento è proporzionale alla velocità.'),
    ],
)

m(
    'pb31-semiampiezza',
    'quanto oscilla la stella',
    [k('semiampiezza'), k('velocità radiale')],
    'media',
    100,
    [v('mJ', 0.1, 5.0, 0.1), v('M', 0.50, 1.50, 0.05), v('P', 2, 1000)],
    ['max(0,abs(ln(P/365.25))-0.35)', 'max(0,abs(ln(P/19.1))-0.1)'],
    KJ,
    'risposta-' + KJ,
    'Un pianeta di massa minima \\({{mJ|1}}\\) masse di Giove orbita in \\({{P}}\\) giorni attorno a una stella di \\({{M|2}}\\) masse solari. Con \\(K=28{,}43\\ \\mathrm{m/s}\\cdot(m\\sin i/M_J)(M/M_\\odot)^{-2/3}(P/1\\ \\mathrm{anno})^{-1/3}\\), quanto oscilla la velocità radiale della stella?',
    'Si ha \\(K\\simeq28{,}43\\cdot{{mJ|1}}\\cdot{{pow(M,-2/3)|3}}\\cdot{{pow(P/365.25,-1/3)|3}}\\simeq{{risposta|1}}\\ \\mathrm{m/s}\\). Pianeti massicci e vicini alla stella danno i segnali più grandi: 51 Pegasi b circa 56 m/s, Giove al Sole 12,5 m/s.',
    format='\\({{valore|1}}\\ \\mathrm{m/s}\\)',
    distractors=[
        ('28.43*mJ*pow(M,-2/3)', 'Conta anche il periodo dell’orbita.'),
        ('28.43*mJ*pow(M,-2/3)*pow(P/365.25,1/3)', 'Un periodo più lungo riduce il segnale.'),
        ('28.43*mJ*pow(M,-2/3)*pow(P,-1/3)', 'Il periodo va espresso in anni.'),
        ('28.43*mJ*pow(M,-2/3)*pow(P/365.25,-1/2)', 'L’esponente del periodo è \\(-1/3\\).'),
    ],
)

m(
    'pb31-minima',
    'la massa minima',
    [k('massa minima')],
    'media',
    100,
    [v('K', 5, 200, 5), v('M', 0.50, 1.50, 0.05), v('P', 2, 1000)],
    ['max(0,abs(ln(P/365.25))-0.35)', 'max(0,abs(ln(pow(M,2/3)*pow(P/365.25,1/3)))-0.05)'],
    'K/(28.43*pow(M,-2/3)*pow(P/365.25,-1/3))',
    'risposta-K/(28.43*pow(M,-2/3)*pow(P/365.25,-1/3))',
    'Una stella di \\({{M|2}}\\) masse solari oscilla con semiampiezza \\({{K}}\\ \\mathrm{m/s}\\) e periodo \\({{P}}\\) giorni. Con \\(K=28{,}43\\ \\mathrm{m/s}\\cdot(m\\sin i/M_J)(M/M_\\odot)^{-2/3}(P/1\\ \\mathrm{anno})^{-1/3}\\), quale massa minima ha il pianeta, in masse di Giove?',
    'Si ha \\(m\\sin i\\simeq{{K}}/(28{,}43\\cdot{{pow(M,-2/3)|3}}\\cdot{{pow(P/365.25,-1/3)|3}})\\simeq{{risposta|2}}\\,M_J\\). Il metodo vede soltanto la componente del moto lungo la linea di vista: la massa vera è maggiore, se l’orbita non è vista di taglio.',
    format='\\({{valore|2}}\\,M_J\\)',
    distractors=[
        ('K/28.43', 'Contano anche la massa della stella e il periodo.'),
        ('K*28.43*pow(M,-2/3)*pow(P/365.25,-1/3)', 'La massa è la semiampiezza divisa per gli altri fattori.'),
        ('K/(28.43*pow(M,2/3)*pow(P/365.25,1/3))', 'Gli esponenti di massa stellare e periodo sono negativi.'),
        ('K/(28.43*pow(M,-2/3)*pow(P,-1/3))', 'Il periodo va espresso in anni.'),
    ],
)

m(
    'pb31-inclinazione',
    'massa minima e massa vera',
    [k('massa minima')],
    'base',
    80,
    [v('ms', 0.1, 5.0, 0.1), v('i', 20, 75, 1)],
    ['max(0,abs(i-45)-7)'],
    'ms/sin(i*pi/180)',
    'risposta-ms/sin(i*pi/180)',
    'Le velocità radiali danno \\(m\\sin i={{ms|1}}\\,M_J\\); un transito, o un’altra misura, rivela che l’orbita ha inclinazione \\(i={{i}}^\\circ\\). Quale massa vera ha il pianeta?',
    'Si ha \\(m={{ms|1}}/\\sin{{i}}^\\circ\\simeq{{risposta|2}}\\,M_J\\). La massa minima coincide con quella vera soltanto per orbite viste di taglio, \\(i=90^\\circ\\).',
    format='\\({{valore|2}}\\,M_J\\)',
    distractors=[
        ('ms*sin(i*pi/180)', 'La massa vera è maggiore della massa minima.'),
        ('ms/cos(i*pi/180)', 'Il metodo misura \\(m\\sin i\\).'),
        ('ms', 'Con un’orbita inclinata la massa vera supera la minima.'),
        ('ms/pow(sin(i*pi/180),2)', 'Il fattore di proiezione è \\(\\sin i\\), senza quadrato.'),
    ],
)

m(
    'pb31-profondita',
    'la profondità del transito',
    [k('profondità del transito')],
    'base',
    80,
    [v('Rp', 0.5, 12.0, 0.25), v('Rs', 0.10, 2.00, 0.05)],
    ['abs(Rp)'],
    'pow(Rp*6371/(Rs*695700),2)*1e6',
    'risposta/(pow(Rp*6371/(Rs*695700),2)*1e6)-1',
    'Un pianeta di \\({{Rp|2}}\\) raggi terrestri, 6371 km ciascuno, transita davanti a una stella di \\({{Rs|2}}\\) raggi solari, 695 700 km ciascuno. Quanto è profondo il transito, in parti per milione?',
    'Si ha \\(\\delta=(R_p/R_s)^2\\simeq'
    + sci('risposta')
    + '\\) parti per milione. La Terra davanti al Sole dà circa 84 ppm, Giove circa l’1%: raddoppiando il raggio la profondità quadruplica.',
    format='\\(' + sci('valore') + '\\) ppm',
    distractors=[
        (
            'Rp*6371/(Rs*695700)*1e6',
            'La profondità è il rapporto fra le aree, cioè il quadrato del rapporto fra i raggi.',
        ),
        ('pow(Rp/Rs,2)*1e6', 'I raggi vanno espressi nella stessa unità.'),
        ('pow(Rp*6371/(Rs*695700),2)*100', 'Quel valore è in percentuale.'),
        ('pow(Rp*6371/(Rs*695700),3)*1e6', 'Conta il rapporto fra le aree dei dischi.'),
    ],
)

m(
    'pb31-raggio',
    'il raggio dal transito',
    [k('profondità del transito'), k('transito')],
    'media',
    90,
    [v('d', 50, 20000, 50), v('Rs', 0.10, 2.00, 0.05)],
    ['abs(d)'],
    'Rs*695700*sqrt(d*1e-6)/6371',
    'risposta-Rs*695700*sqrt(d*1e-6)/6371',
    'Un transito davanti a una stella di \\({{Rs|2}}\\) raggi solari, 695 700 km ciascuno, è profondo \\({{d}}\\) parti per milione. Quale raggio ha il pianeta, in raggi terrestri di 6371 km?',
    'Da \\(\\delta=(R_p/R_s)^2\\) si ricava \\(R_p=R_s\\sqrt\\delta\\simeq{{risposta|2}}\\) raggi terrestri. La stessa profondità davanti a una stella più piccola indica un pianeta più piccolo.',
    format='\\({{valore|2}}\\,R_\\oplus\\)',
    distractors=[
        ('Rs*695700*d*1e-6/6371', 'Serve la radice quadrata della profondità.'),
        ('Rs*sqrt(d*1e-6)', 'Il risultato va espresso in raggi terrestri.'),
        ('Rs*695700*sqrt(d*1e-4)/6371', 'Una parte per milione vale \\(10^{-6}\\).'),
        ('695700*sqrt(d*1e-6)/6371', 'Va usato il raggio della stella.'),
    ],
)

m(
    'pb31-durata',
    'quanto dura un transito',
    [k('durata del transito')],
    'media',
    100,
    [v('P', 1, 400), v('Rs', 0.10, 2.00, 0.05), v('a', 0.01, 2.00, 0.01)],
    ['max(0,a-2*Rs*0.00465)'],
    'P*24/pi*Rs*0.00465/a',
    'risposta-P*24/pi*Rs*0.00465/a',
    'Un pianeta con periodo di \\({{P}}\\) giorni orbita a \\({{a|2}}\\ \\mathrm{UA}\\) da una stella di \\({{Rs|2}}\\) raggi solari, cioè \\({{Rs*0.00465|5}}\\ \\mathrm{UA}\\). Quanto dura, in ore, un transito centrale, con \\(T\\simeq(P/\\pi)(R_s/a)\\)?',
    'Si ha \\(T\\simeq({{P}}\\cdot24/\\pi)\\cdot{{Rs*0.00465/a|4}}\\simeq{{risposta|1}}\\) ore. Per la Terra davanti al Sole circa tredici ore, una volta all’anno.',
    format='\\({{valore|1}}\\) ore',
    distractors=[
        ('P*24*Rs*0.00465/a', 'Nella formula compare il fattore \\(1/\\pi\\).'),
        ('P*24/(2*pi)*Rs*0.00465/a', 'La durata è \\((P/\\pi)(R_s/a)\\).'),
        ('P*24/pi*Rs/a', 'Il raggio della stella va convertito in unità astronomiche.'),
        ('P*24/pi*a/(Rs*0.00465)', 'La durata è proporzionale a \\(R_s/a\\).'),
    ],
)

m(
    'pb31-quante',
    'quante stelle guardare',
    [k('probabilità di transito')],
    'media',
    90,
    [v('Rs', 0.10, 2.00, 0.05), v('a', 0.02, 2.00, 0.02)],
    ['max(0,a-3*Rs*0.00465)', 'max(0,abs(Rs-1)-0.1)'],
    'a/(Rs*0.00465)',
    'risposta-a/(Rs*0.00465)',
    'Un tipo di pianeta orbita a \\({{a|2}}\\ \\mathrm{UA}\\) da stelle di \\({{Rs|2}}\\) raggi solari, \\({{Rs*0.00465|5}}\\ \\mathrm{UA}\\). Con probabilità di transito \\(R_s/a\\), quante stelle con un pianeta così bisogna osservare, in media, per vederne uno in transito?',
    'La probabilità è \\({{Rs*0.00465/a|4}}\\), cioè una stella ogni \\('
    + sci('risposta')
    + '\\) circa. Per la Terra attorno al Sole, una ogni 215: per trovare molti pianeti con i transiti bisogna osservare moltissime stelle.',
    format='\\(' + sci('valore') + '\\)',
    distractors=[
        ('a*215', 'Va usato il raggio della stella data.'),
        ('a/Rs', 'Il raggio della stella va convertito in unità astronomiche.'),
        ('a/(Rs*0.00465)/2', 'Il numero di stelle è l’inverso della probabilità \\(R_s/a\\).'),
        ('pow(a/(Rs*0.00465),2)', 'La probabilità è \\(R_s/a\\), senza quadrati.'),
    ],
)

m(
    'pb31-densita',
    'di che cosa è fatto',
    [k('densità media'), k('super-Terra')],
    'media',
    90,
    [v('Mp', 0.5, 20.0, 0.5), v('Rp', 0.8, 4.0, 0.1)],
    ['max(0,abs(Rp-1)-0.05)'],
    '5.51*Mp/pow(Rp,3)',
    'risposta-5.51*Mp/pow(Rp,3)',
    'Un pianeta ha massa \\({{Mp|1}}\\) masse terrestri, dalle velocità radiali, e raggio \\({{Rp|1}}\\) raggi terrestri, dal transito. Con la densità terrestre di 5,51 g/cm³, quale densità media ha?',
    'La densità è proporzionale alla massa divisa per il cubo del raggio: \\(5{,}51\\cdot{{Mp|1}}/{{Rp|1}}^3\\simeq{{risposta|2}}\\ \\mathrm{g/cm^3}\\). Valori bassi indicano un involucro di gas o molta acqua; valori vicini a quello terrestre, un pianeta roccioso.',
    format='\\({{valore|2}}\\ \\mathrm{g/cm^3}\\)',
    distractors=[
        ('5.51*Mp/pow(Rp,2)', 'Il volume va con il cubo del raggio.'),
        ('5.51*Mp/Rp', 'Il volume va con il cubo del raggio.'),
        ('5.51*pow(Rp,3)/Mp', 'La densità è massa diviso volume.'),
        ('Mp/pow(Rp,3)', 'Va moltiplicato per la densità terrestre.'),
    ],
)

m(
    'pb31-angolo',
    'angoli piccolissimi',
    [k('immagine diretta')],
    'base',
    80,
    [v('a', 0.5, 50.0, 0.5), v('d', 2, 100)],
    ['abs(a)'],
    'a/d',
    'risposta/(a/d)-1',
    'Un’unità astronomica vista da un parsec sottende un secondo d’arco. Quale angolo separa una stella da un pianeta a \\({{a|1}}\\ \\mathrm{UA}\\), visti da \\({{d}}\\) parsec?',
    'L’angolo è \\({{a|1}}/{{d}}\\simeq'
    + sci('risposta')
    + '\\) secondi d’arco. La Terra vista da 10 parsec è a 0,1″ dal Sole: un telescopio la risolverebbe, ma la luce della stella la sommerge.',
    format='\\(' + sci('valore') + '\\)″',
    distractors=[
        ('d/a', 'L’angolo è la separazione divisa per la distanza.'),
        ('a*d', 'Più lontano è il sistema, più piccolo è l’angolo.'),
        ('a/(d*3.26)', 'La distanza è già in parsec.'),
        ('a/d*1000', 'Quel valore è in millesimi di secondo d’arco.'),
    ],
)

m(
    'pb31-astrometria',
    'il cerchietto della stella',
    [k('astrometria')],
    'media',
    100,
    [v('ap', 0.5, 10.0, 0.5), v('mJ', 0.1, 10.0, 0.1), v('M', 0.5, 1.5, 0.1), v('d', 5, 50)],
    ['abs(ap)'],
    'ap*9.55e-4*mJ/M/d*1000',
    'risposta/(ap*9.55e-4*mJ/M/d*1000)-1',
    'Un pianeta di \\({{mJ|1}}\\) masse di Giove, con \\(m_J/M_\\odot=9{,}55\\cdot10^{-4}\\), orbita a \\({{ap|1}}\\ \\mathrm{UA}\\) da una stella di \\({{M|1}}\\) masse solari, a \\({{d}}\\) parsec. Di quanti millesimi di secondo d’arco si sposta la stella attorno al centro di massa?',
    'La stella descrive un cerchio di raggio \\(a_\\star=a_p\\,m/M\\simeq'
    + sci('ap*9.55e-4*mJ/M')
    + '\\ \\mathrm{UA}\\), che da \\({{d}}\\) parsec sottende circa \\('
    + sci('risposta')
    + '\\) millesimi di secondo d’arco. Gaia misura spostamenti di questo ordine.',
    format='\\(' + sci('valore') + '\\ \\mathrm{mas}\\)',
    distractors=[
        ('ap/d*1000', 'Quello è l’angolo del pianeta, e la stella si muove molto meno.'),
        ('ap*9.55e-4*mJ/M/d', 'Quel valore è in secondi d’arco.'),
        ('ap*9.55e-4*mJ*M/d*1000', 'Una stella più massiccia si muove meno.'),
        ('ap*9.55e-4*mJ/M*d*1000', 'L’angolo diminuisce con la distanza.'),
    ],
)

m(
    'pb31-orbita',
    'l’orbita di un gioviano caldo',
    [k('gioviano caldo')],
    'media',
    90,
    [v('M', 0.3, 2.0, 0.05), v('P', 1, 10, 0.05)],
    ['max(0,abs(M-1)-0.1)'],
    'pow(M*pow(P/365.25,2),1/3)',
    'risposta-pow(M*pow(P/365.25,2),1/3)',
    'Un pianeta gigante compie un’orbita in \\({{P|2}}\\) giorni attorno a una stella di \\({{M|2}}\\) masse solari. Con la terza legge di Keplero, \\(a^3=MP^2\\) in unità solari, anni e UA, a quale distanza orbita?',
    'Si ha \\(a=({{M|2}}\\cdot({{P|2}}/365{,}25)^2)^{1/3}\\simeq{{risposta|3}}\\ \\mathrm{UA}\\): un gioviano caldo, molto più vicino alla stella di quanto Mercurio sia al Sole. 51 Pegasi b orbita a circa 0,053 UA.',
    format='\\({{valore|3}}\\ \\mathrm{UA}\\)',
    distractors=[
        ('pow(M*P*P,1/3)', 'Il periodo va espresso in anni.'),
        ('pow(P/365.25,2/3)', 'Conta anche la massa della stella.'),
        ('pow(M*pow(P/365.25,2),1/2)', 'Il semiasse è la radice cubica.'),
        ('pow(pow(P/365.25,2)/M,1/3)', 'La massa della stella sta al numeratore.'),
    ],
)

m(
    'pb31-contrasto',
    'una lucciola accanto a un faro',
    [k('contrasto')],
    'media',
    100,
    [v('Ag', 0.10, 0.50, 0.02), v('Rp', 0.5, 12.0, 0.5), v('a', 0.05, 10.0, 0.05)],
    ['abs(Ag)'],
    'Ag*pow(Rp*6371/(a*1.496e8),2)',
    'risposta/(Ag*pow(Rp*6371/(a*1.496e8),2))-1',
    'Il rapporto fra la luce riflessa da un pianeta e quella della stella vale circa \\(A_g(R_p/a)^2\\). Quanto vale per un pianeta di \\({{Rp|1}}\\) raggi terrestri, 6371 km, con albedo \\({{Ag|2}}\\), a \\({{a|2}}\\ \\mathrm{UA}\\), \\(1{,}496\\cdot10^8\\ \\mathrm{km}\\) ciascuna?',
    'Si ha \\({{Ag|2}}\\cdot({{Rp*6371|0}}/{{a*1.496e8|0}})^2\\simeq'
    + sci('risposta')
    + '\\). Per la Terra circa \\(10^{-10}\\): il problema principale delle immagini dirette è il contrasto, più che la risoluzione.',
    format='\\(' + sci('valore') + '\\)',
    distractors=[
        ('Ag*Rp*6371/(a*1.496e8)', 'Conta il quadrato del rapporto fra raggio e distanza.'),
        ('Ag*pow(Rp/a,2)', 'Raggio e distanza vanno espressi nella stessa unità.'),
        ('pow(Rp*6371/(a*1.496e8),2)', 'Va moltiplicato per l’albedo.'),
        ('Ag*pow(Rp*6371/(a*1.496e8),2)*1e6', 'Il rapporto è adimensionale.'),
    ],
)

m(
    'pb31-conteggio',
    'quanti pianeti in transito',
    [k('preferenze di un metodo'), k('probabilità di transito')],
    'media',
    90,
    [v('N', 20000, 200000, 10000), v('f', 0.05, 0.50, 0.05), v('a', 0.2, 2.0, 0.1)],
    ['abs(N)'],
    'N*f*0.00465/a',
    'risposta-N*f*0.00465/a',
    'Una missione osserva \\({{N}}\\) stelle simili al Sole. Se il \\({{100*f|0}}\\%\\) ha un pianeta a \\({{a|1}}\\ \\mathrm{UA}\\), con probabilità di transito \\(R_\\odot/a=0{,}00465/a\\), quanti pianeti in transito ci si aspetta?',
    'Si ha \\({{N}}\\cdot{{f|2}}\\cdot{{0.00465/a|5}}\\simeq{{risposta|0}}\\). I pianeti trovati sono una piccola parte di quelli esistenti: per stimare le frequenze reali si corregge per la probabilità di transito.',
    format='\\({{valore|0}}\\)',
    distractors=[
        ('N*f', 'Soltanto una piccola frazione delle orbite è allineata.'),
        ('N*0.00465/a', 'Soltanto una parte delle stelle ha un pianeta di quel tipo.'),
        ('N*f*a/0.00465', 'La probabilità è \\(R_\\odot/a\\).'),
        ('N*f*0.00465*a', 'La probabilità diminuisce allontanandosi dalla stella.'),
    ],
)

m(
    'pb31-gioviani',
    'i primi pianeti trovati',
    [k('gioviano caldo'), k('preferenze di un metodo')],
    'media',
    80,
    [v('p', 3.0, 6.0, 0.15)],
    ['abs(p)'],
    '1',
    '0',
    'I primi esopianeti scoperti con le velocità radiali avevano quasi tutti massa gioviana e periodi di circa \\({{p|1}}\\) giorni. Perché, se i gioviani caldi girano attorno a circa l’1% delle stelle simili al Sole?',
    'Sono i più facili da vedere: massicci e vicinissimi alla stella, producono le oscillazioni più grandi. Ogni metodo favorisce alcuni pianeti, e i cataloghi vanno corretti per queste preferenze.',
    choices=[
        ('perché producono i segnali più grandi e sono i più facili da trovare', None),
        ('perché sono i pianeti più comuni', 'Sono rari: abbondano nei cataloghi per la facilità di scoperta.'),
        ('perché i pianeti piccoli non esistono', 'I pianeti più comuni sono più piccoli di Nettuno.'),
        ('perché il metodo vede soltanto pianeti lontani', 'Le velocità radiali favoriscono pianeti vicini.'),
        (
            'perché i gioviani caldi sono i più luminosi',
            'Il metodo misura il moto della stella, ignorando la luce del pianeta.',
        ),
    ],
)

m(
    'pb31-falso',
    'un segnale che inganna',
    [k('falso positivo')],
    'media',
    80,
    [v('ppm', 50, 900, 40)],
    ['abs(ppm)'],
    '1',
    '0',
    'Una missione vede in una stella un calo periodico di \\({{ppm}}\\) parti per milione. Quale causa senza pianeti può imitare il segnale?',
    'Una binaria a eclisse più lontana che cade nello stesso pixel: la sua luce, diluita da quella della stella, imita un transito poco profondo. Anche eclissi di striscio, stelle piccole o nane brune danno segnali simili. Per questo un calo è soltanto un candidato.',
    choices=[
        ('una binaria a eclisse lontana nello stesso pixel', None),
        ('il rumore dell’atmosfera terrestre', 'Le missioni dei transiti osservano dallo spazio.'),
        ('una macchia che non ruota con la stella', 'Le macchie ruotano con la stella.'),
        ('l’effetto Doppler', 'L’effetto Doppler sposta le righe, senza ridurre la luce.'),
        ('nessuna: ogni calo periodico è un pianeta', 'Molti candidati si rivelano falsi positivi.'),
    ],
)

m(
    'pb31-validazione',
    'confermare senza velocità radiali',
    [k('validazione statistica'), k('falso positivo')],
    'media',
    80,
    [v('n', 100, 1000, 40)],
    ['abs(n)'],
    '1',
    '0',
    'Per \\({{n}}\\) candidati troppo deboli per le velocità radiali, gli astronomi calcolano che la probabilità di un falso positivo è minore di un centesimo. Come si chiama questa procedura?',
    'È la validazione statistica: si confrontano la forma del calo, i colori, l’immagine ad alta risoluzione e le statistiche delle stelle per stimare la probabilità che il segnale sia un pianeta. Kepler ha validato così molti suoi pianeti.',
    choices=[
        ('validazione statistica', None),
        ('microlente gravitazionale', 'La microlente è un altro metodo di scoperta.'),
        ('astrosismologia', 'L’astrosismologia studia le oscillazioni delle stelle.'),
        ('immagine diretta', 'L’immagine diretta fotografa il pianeta.'),
        ('conferma per velocità radiale', 'La procedura sostituisce le velocità radiali quando sono impossibili.'),
    ],
)

m(
    'pb31-bordo',
    'un fondo curvo',
    [k('oscuramento al bordo'), k('curva di luce')],
    'media',
    80,
    [v('h', 2, 20, 0.75)],
    ['abs(h)'],
    '1',
    '0',
    'La curva di luce di un transito di \\({{h|1}}\\) ore ha un fondo curvo, più profondo a metà. Perché?',
    'Il disco della stella è più brillante al centro che al bordo, per l’oscuramento al bordo: il pianeta blocca più luce quando passa davanti al centro. L’ingresso e l’uscita sono graduali perché il disco del pianeta entra ed esce dal bordo.',
    choices=[
        ('per l’oscuramento al bordo della stella', None),
        ('perché il pianeta cambia dimensione', 'Il pianeta resta lo stesso durante il transito.'),
        ('per l’atmosfera terrestre', 'Il fenomeno si vede anche dallo spazio.'),
        ('perché il pianeta rallenta', 'La forma dipende dalla brillanza del disco stellare.'),
        ('per l’effetto Doppler', 'La curva di luce misura la luminosità.'),
    ],
)

m(
    'pb31-microlente',
    'una lente fatta di gravità',
    [k('microlente')],
    'media',
    80,
    [v('g', 10, 60, 2)],
    ['abs(g)'],
    '1',
    '0',
    'Una stella di sfondo si illumina per circa \\({{g}}\\) giorni mentre un’altra le passa davanti, e un picco breve di poche ore si aggiunge alla curva. Quali pianeti trova meglio questo metodo?',
    'La microlente gravitazionale è sensibile a pianeti a qualche unità astronomica dalla loro stella, anche a migliaia di anni luce, verso il centro della Galassia: proprio quelli che transiti e velocità radiali vedono peggio.',
    choices=[
        ('pianeti a qualche unità astronomica, anche lontanissimi', None),
        ('soltanto gioviani caldi', 'Quelli sono favoriti da transiti e velocità radiali.'),
        ('pianeti giovani e caldi', 'Quelli sono favoriti dalle immagini dirette.'),
        ('soltanto pianeti del sistema solare', 'Il metodo trova pianeti di altre stelle.'),
        ('pianeti con atmosfere dense', 'Il metodo dipende dalla massa, indipendentemente dall’atmosfera.'),
    ],
)

m(
    'pb31-coronografo',
    'oscurare la stella',
    [k('coronografo'), k('immagine diretta')],
    'base',
    70,
    [v('mm', 1, 9), v('e', 4, 8)],
    ['abs(e)'],
    '1',
    '0',
    'Per fotografare un pianeta giovane, circa \\({{mm}}\\cdot10^{ {{e}} }\\) volte meno luminoso della sua stella nell’infrarosso, un telescopio usa un coronografo. A che cosa serve?',
    'Il coronografo oscura la luce della stella, e le ottiche adattive correggono la turbolenza: così si separa la debole luce del pianeta. Il metodo funziona meglio per pianeti giovani, caldi e lontani dalla stella.',
    choices=[
        ('a oscurare la luce della stella', None),
        ('a ingrandire il pianeta', 'Il problema è il contrasto, più che la dimensione.'),
        ('a misurare la velocità radiale', 'Quella si misura con gli spettrografi.'),
        ('a contare i crateri', 'Il pianeta resta un punto di luce.'),
        ('a raffreddare il rivelatore', 'Il coronografo agisce sulla luce della stella.'),
    ],
)

m(
    'pb31-valle',
    'la valle dei raggi',
    [k('valle dei raggi')],
    'media',
    80,
    [v('r', 1.5, 2.0, 0.025)],
    ['abs(r)'],
    '1',
    '0',
    'Fra i pianeti di Kepler sono scarsi quelli con raggio di circa \\({{r|2}}\\) raggi terrestri. Che cosa separa questa valle?',
    'Separa due popolazioni: pianeti rocciosi più piccoli, che hanno perso l’involucro di gas, e sub-Nettuni più grandi, che lo conservano. Fulton e collaboratori la misurarono nel 2017 con raggi stellari precisi.',
    choices=[
        ('pianeti rocciosi da pianeti con involucro di gas', None),
        ('pianeti caldi da pianeti freddi', 'La valle riguarda la composizione dedotta dal raggio.'),
        ('pianeti con lune da pianeti senza lune', 'La valle riguarda il raggio dei pianeti.'),
        ('pianeti giovani da pianeti vecchi', 'La valle riguarda soprattutto l’involucro di gas.'),
        ('errori di misura da pianeti veri', 'La valle è una caratteristica reale della popolazione.'),
    ],
)

m(
    'pb31-superterre',
    'i pianeti più comuni',
    [k('super-Terra')],
    'base',
    70,
    [v('P', 1, 100, 4)],
    ['abs(P)'],
    '1',
    '0',
    'Fra i pianeti con periodi di meno di \\({{P}}\\) giorni, quali sono i più comuni attorno alle stelle simili al Sole?',
    'Le super-Terre e i sub-Nettuni, con raggi fra una e quattro volte quello terrestre: una categoria assente nel sistema solare. I gioviani caldi, i primi scoperti, riguardano circa l’1% delle stelle simili al Sole.',
    choices=[
        ('super-Terre e sub-Nettuni, fra uno e quattro raggi terrestri', None),
        ('gioviani caldi', 'Sono rari, circa l’1% delle stelle.'),
        ('pianeti come Saturno', 'I giganti sono meno comuni.'),
        ('pianeti come Mercurio', 'I pianeti più piccoli sono difficili da vedere, e la loro frequenza è incerta.'),
        ('nane brune', 'Le nane brune sono oggetti di massa stellare bassa, rari attorno a stelle come il Sole.'),
    ],
)

m(
    'pb31-sismologia',
    'stelle che vibrano',
    [k('astrosismologia')],
    'media',
    80,
    [v('mi', 3, 30)],
    ['abs(mi)'],
    '1',
    '0',
    'Le oscillazioni della luce di una stella, con periodi di circa \\({{mi}}\\) minuti, rivelano onde che la attraversano. Perché la missione PLATO le misura?',
    'Con l’astrosismologia si ricavano raggio, massa ed età della stella; il raggio del pianeta, dalla profondità del transito, e la sua massa, dalle velocità radiali, si conoscono soltanto con la precisione con cui si conosce la stella.',
    choices=[
        ('per ricavare raggio, massa ed età della stella', None),
        ('per scoprire pianeti con le microlenti', 'Le microlenti sono un altro metodo.'),
        ('per misurare la composizione dell’atmosfera del pianeta', 'L’astrosismologia studia l’interno della stella.'),
        ('per correggere la turbolenza dell’atmosfera terrestre', 'PLATO osserva dallo spazio.'),
        ('per contare i pianeti in transito', 'Le oscillazioni riguardano la stella.'),
    ],
)

m(
    'pb31-zona',
    'nella zona abitabile non basta',
    [k('zona abitabile')],
    'base',
    70,
    [v('S', 0.40, 1.00, 0.02)],
    ['abs(S)'],
    '1',
    '0',
    'Un pianeta roccioso appena scoperto riceve \\({{S|2}}\\) volte il flusso terrestre, dentro la zona abitabile della sua stella. Che cosa si sa della sua abitabilità?',
    'La zona abitabile indica dove un pianeta con un’atmosfera adatta potrebbe avere acqua liquida in superficie. Massa, atmosfera, attività della stella e storia decidono il resto, e per un esopianeta sono quasi sempre ignote.',
    choices=[
        ('che è un candidato, e l’abitabilità resta da verificare', None),
        ('che ha acqua liquida', 'L’acqua liquida richiede un’atmosfera adatta, da verificare.'),
        ('che è abitato', 'La zona abitabile indica una possibilità.'),
        ('che è troppo freddo', 'Il flusso è dentro la zona abitabile.'),
        ('che ha un’atmosfera come quella terrestre', 'L’atmosfera è ignota.'),
    ],
)

m(
    'pb31-hubble',
    'risoluzione e contrasto',
    [k('contrasto'), k('immagine diretta')],
    'media',
    80,
    [v('d', 3.0, 15.0, 0.5)],
    ['abs(d)'],
    '1',
    '0',
    'Il telescopio Hubble separerebbe in linea di principio la Terra dal Sole a \\({{d|1}}\\) parsec, eppure non potrebbe fotografarla. Perché?',
    'Il limite principale è il contrasto: la Terra è circa dieci miliardi di volte meno luminosa del Sole nel visibile, e la luce della stella diffusa nell’ottica la sommerge anche quando la separazione angolare basterebbe.',
    choices=[
        ('perché la luce del Sole diffusa nell’ottica sommerge quella della Terra', None),
        ('perché la Terra è troppo piccola per essere risolta', 'La separazione angolare sarebbe sufficiente.'),
        ('perché la Terra non riflette luce', 'La Terra riflette circa il 30% della luce che riceve.'),
        ('perché Hubble osserva soltanto nell’ultravioletto', 'Hubble osserva anche nel visibile.'),
        ('perché l’atmosfera terrestre disturba Hubble', 'Hubble è nello spazio.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('biology-31')
