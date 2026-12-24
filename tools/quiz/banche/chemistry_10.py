# Banca di chemistry-10 «Gas e stato aeriforme» (2.4.0).
# Il cammino libero medio sta in un approfondimento e l'equazione di van der Waals chiede calcoli da corso universitario: quei modelli sono avanzati.
# Con R = 8,314 i risultati hanno molte cifre: le alternative si scrivono arrotondate, come in una prova vera.
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('chemistry-10')
k = lambda *p: cerca(C, *p)

B = Banca('chemistry-10', 59, 'Chimica', 'base', 'Gas e stato aeriforme · modelli parametrici')
m = B.modello

GAS = [2, 4, 16, 18, 28, 32, 40, 44, 64, 71]

m(
    'pc10-unita',
    'unità di pressione',
    [k('pressione e sue unità')],
    'base',
    80,
    [v('mm', 600, 800, 5)],
    ['abs(mm-760)'],
    'mm*101.325/760',
    'risposta*760-mm*101.325',
    'Un barometro segna \\({{mm}}\\ \\mathrm{mmHg}\\). Quanto vale la pressione in kilopascal, con \\(1\\ \\mathrm{atm}=760\\ \\mathrm{mmHg}=101{,}325\\ \\mathrm{kPa}\\)?',
    'Si passa per le atmosfere: \\({{mm}}/760\\cdot101{,}325\\simeq{{risposta|1}}\\ \\mathrm{kPa}\\).',
    format='\\({{valore|1}}\\ \\mathrm{kPa}\\)',
    distractors=[
        ('mm/760', 'Quella è la pressione in atmosfere.'),
        ('mm*100/760', 'Un’atmosfera vale 101,325 kPa; cento kilopascal fanno un bar.'),
        ('mm*101.325', 'Prima si divide per 760, per avere le atmosfere.'),
        ('mm*760/101.325', 'Il rapporto fra le unità è rovesciato.'),
    ],
)

m(
    'pc10-boyle',
    'legge di Boyle',
    [k('legge di Boyle')],
    'base',
    90,
    [v('P1', 80, 300, 10), v('V1', 1, 20), v('P2', 80, 400, 10)],
    ['abs(P1-P2)'],
    'P1*V1/P2',
    'risposta*P2-P1*V1',
    'Un gas occupa \\({{V1}}\\ \\mathrm{L}\\) a \\({{P1}}\\ \\mathrm{kPa}\\). A temperatura costante la pressione diventa \\({{P2}}\\ \\mathrm{kPa}\\). Quale volume occupa?',
    'A temperatura costante \\(PV\\) resta lo stesso: \\(V_2={{P1}}\\cdot{{V1}}/{{P2}}\\simeq{{risposta|2}}\\ \\mathrm{L}\\).',
    format='\\({{valore|2}}\\ \\mathrm{L}\\)',
    distractors=[
        ('P2*V1/P1', 'Volume e pressione sono inversamente proporzionali.'),
        ('V1', 'Il volume cambia con la pressione.'),
        ('abs(P1*V1/P2-V1)', 'Quella è la variazione del volume; si chiede il volume finale.'),
        ('P1/P2', 'Il rapporto delle pressioni va moltiplicato per il volume iniziale.'),
    ],
)

m(
    'pc10-charles',
    'legge di Charles',
    [k('legge di Charles')],
    'base',
    90,
    [v('V1', 1, 10), v('t1', 5, 40, 5), v('t2', 50, 200, 10)],
    ['abs(V1)'],
    'V1*(t2+273.15)/(t1+273.15)',
    'risposta*(t1+273.15)-V1*(t2+273.15)',
    'Un gas occupa \\({{V1}}\\ \\mathrm{L}\\) a \\({{t1}}\\ ^\\circ\\mathrm{C}\\). A pressione costante viene scaldato a \\({{t2}}\\ ^\\circ\\mathrm{C}\\). Quale volume occupa?',
    'A pressione costante il volume è proporzionale alla temperatura assoluta: \\({{V1}}\\cdot{{t2+273.15}}/{{t1+273.15}}\\simeq{{risposta|2}}\\ \\mathrm{L}\\).',
    format='\\({{valore|2}}\\ \\mathrm{L}\\)',
    distractors=[
        ('V1*t2/t1', 'La proporzionalità vale con la temperatura assoluta, in kelvin.'),
        ('V1*(t1+273.15)/(t2+273.15)', 'Scaldando a pressione costante il gas si espande.'),
        ('V1', 'Il volume cresce con la temperatura.'),
        ('V1*(t2-t1)/(t1+273.15)', 'Quella è la variazione del volume; si chiede il volume finale.'),
    ],
)

m(
    'pc10-avogadro',
    'volume molare',
    [k('legge di Avogadro')],
    'base',
    90,
    [v('mg', 1, 50), vs('M', GAS)],
    ['abs(mg-M)'],
    'mg/M*24.79',
    'risposta*M-mg*24.79',
    'Quale volume occupano \\({{mg}}\\ \\mathrm{g}\\) di un gas di massa molare \\({{M}}\\ \\mathrm{g/mol}\\) a \\(25\\ ^\\circ\\mathrm{C}\\) e \\(1\\ \\mathrm{bar}\\), dove il volume molare vale \\(24{,}79\\ \\mathrm{L/mol}\\)?',
    'Le moli sono \\({{mg}}/{{M}}\\); per il volume molare danno \\({{risposta|2}}\\ \\mathrm{L}\\).',
    format='\\({{valore|2}}\\ \\mathrm{L}\\)',
    distractors=[
        ('mg/M*22.41', 'Il volume di 22,41 litri vale a 0 °C e 1 atm.'),
        ('mg*24.79', 'Prima si trovano le moli, dividendo per la massa molare.'),
        ('M/mg*24.79', 'Le moli sono la massa divisa per la massa molare.'),
        ('mg/M', 'Quelle sono le moli; vanno moltiplicate per il volume molare.'),
    ],
)

m(
    'pc10-stato',
    'equazione di stato',
    [k('equazione di stato')],
    'media',
    110,
    [v('P', 50, 300, 10), v('V', 1, 50), v('t', 5, 200, 5)],
    ['abs(P)'],
    'P*V/(8.314*(t+273.15))',
    'risposta*8.314*(t+273.15)-P*V',
    'Un recipiente di \\({{V}}\\ \\mathrm{L}\\) contiene un gas a \\({{P}}\\ \\mathrm{kPa}\\) e \\({{t}}\\ ^\\circ\\mathrm{C}\\). Quante moli contiene, con \\(R=8{,}314\\ \\mathrm{J/(mol\\,K)}\\)?',
    'Un kilopascal per litro vale un joule: \\(n=PV/(RT)={{P}}\\cdot{{V}}/(8{,}314\\cdot{{t+273.15}})\\simeq{{risposta|3}}\\ \\mathrm{mol}\\).',
    format='\\({{valore|3}}\\ \\mathrm{mol}\\)',
    distractors=[
        ('P*V/(8.314*t)', 'La temperatura va in kelvin.'),
        ('P*V*1000/(8.314*(t+273.15))', 'Il prodotto di kilopascal e litri dà già joule.'),
        ('8.314*(t+273.15)/(P*V)', 'Dall’equazione \\(PV=nRT\\) si ricava \\(n=PV/(RT)\\).'),
        ('P*V/(0.08314*(t+273.15))', 'Con \\(R=0{,}08314\\) la pressione va in bar.'),
    ],
)

m(
    'pc10-densita',
    'densità e massa molare',
    [k('densità e massa molare')],
    'media',
    110,
    [v('rho', 0.2, 4.0, 0.1), v('t', 5, 150, 5), v('P', 80, 200, 10)],
    ['abs(rho)'],
    'rho*8.314*(t+273.15)/P',
    'risposta*P-rho*8.314*(t+273.15)',
    'Un gas ha densità \\({{rho}}\\ \\mathrm{g/L}\\) a \\({{t}}\\ ^\\circ\\mathrm{C}\\) e \\({{P}}\\ \\mathrm{kPa}\\). Quanto vale la sua massa molare, con \\(R=8{,}314\\ \\mathrm{J/(mol\\,K)}\\)?',
    'Da \\(PV=nRT\\) con \\(n=m/M\\) si ricava \\(M=\\rho RT/P={{rho}}\\cdot8{,}314\\cdot{{t+273.15}}/{{P}}\\simeq{{risposta|1}}\\ \\mathrm{g/mol}\\).',
    format='\\({{valore|1}}\\ \\mathrm{g/mol}\\)',
    distractors=[
        ('rho*8.314*t/P', 'La temperatura va in kelvin.'),
        ('rho*22.41', 'Il volume molare di 22,41 litri vale soltanto a 0 °C e 1 atm.'),
        ('rho*0.08314*(t+273.15)/P', 'Con \\(R=0{,}08314\\) la pressione va in bar.'),
        ('P/(rho*8.314*(t+273.15))*1000', 'La massa molare è proporzionale alla densità.'),
    ],
)

m(
    'pc10-elettrolisi',
    'stechiometria dei gas',
    [k('stechiometria dei gas')],
    'media',
    110,
    [v('mg', 2, 100)],
    ['abs(mg)'],
    'mg/18.02/2*24.79',
    'risposta*18.02*2-mg*24.79',
    'L’elettrolisi decompone \\({{mg}}\\ \\mathrm{g}\\) di acqua secondo \\(2\\,\\mathrm{H_2O}\\to2\\,\\mathrm{H_2}+\\mathrm{O_2}\\). Quale volume di ossigeno si raccoglie a \\(25\\ ^\\circ\\mathrm{C}\\) e \\(1\\ \\mathrm{bar}\\), con volume molare \\(24{,}79\\ \\mathrm{L/mol}\\) e \\(M(\\mathrm{H_2O})=18{,}02\\ \\mathrm{g/mol}\\)?',
    'Le moli di acqua sono \\({{mg}}/18{,}02\\); l’ossigeno è la metà: \\({{risposta|2}}\\ \\mathrm{L}\\).',
    format='\\({{valore|2}}\\ \\mathrm{L}\\)',
    distractors=[
        ('mg/18.02*24.79', 'Quello è il volume dell’idrogeno; l’ossigeno è la metà.'),
        ('mg/18.02*1.5*24.79', 'Quello è il volume di tutto il gas prodotto.'),
        ('mg/32*24.79', 'La massa data è quella dell’acqua.'),
        ('mg/18.02/2*22.41', 'A 25 °C e 1 bar il volume molare vale 24,79 litri.'),
    ],
)

m(
    'pc10-volumi',
    'rapporti fra volumi',
    [k('stechiometria dei gas'), k('legge di Avogadro')],
    'base',
    80,
    [v('V', 1, 60)],
    ['abs(V)'],
    '2*V',
    'risposta-2*V',
    'Il metano brucia secondo \\(\\mathrm{CH_4}+2\\,\\mathrm{O_2}\\to\\mathrm{CO_2}+2\\,\\mathrm{H_2O}\\). Quanti litri di ossigeno servono per bruciare \\({{V}}\\ \\mathrm{L}\\) di metano, misurati alla stessa temperatura e pressione?',
    'Alla stessa temperatura e pressione volumi uguali contengono lo stesso numero di molecole, e i volumi stanno come i coefficienti: \\(2\\cdot{{V}}={{risposta}}\\ \\mathrm{L}\\).',
    format='\\({{valore}}\\ \\mathrm{L}\\)',
    distractors=[
        ('V', 'Per ogni molecola di metano servono due molecole di ossigeno.'),
        ('3*V', 'Si chiede il solo ossigeno.'),
        ('4*V', 'Il coefficiente dell’ossigeno è due.'),
        ('V+2', 'I volumi stanno come i coefficienti: si moltiplica.'),
    ],
)

m(
    'pc10-parziali',
    'pressioni parziali',
    [k('pressioni parziali')],
    'media',
    100,
    [v('n1', 0.5, 5, 0.5), v('n2', 0.5, 5, 0.5), v('P', 80, 300, 10)],
    ['abs(n1-n2)'],
    'P*n1/(n1+n2)',
    'risposta*(n1+n2)-P*n1',
    'Una miscela contiene \\({{n1}}\\ \\mathrm{mol}\\) di azoto e \\({{n2}}\\ \\mathrm{mol}\\) di ossigeno alla pressione totale di \\({{P}}\\ \\mathrm{kPa}\\). Quanto vale la pressione parziale dell’azoto?',
    'La frazione molare dell’azoto è \\({{n1}}/{{n1+n2}}\\), e la pressione parziale è la frazione per la pressione totale: \\({{risposta|1}}\\ \\mathrm{kPa}\\).',
    format='\\({{valore|1}}\\ \\mathrm{kPa}\\)',
    distractors=[
        ('P*n2/(n1+n2)', 'Quella è la pressione parziale dell’ossigeno.'),
        ('P/2', 'Le pressioni parziali stanno come le moli, che qui sono diverse.'),
        ('P*n1/n2', 'La frazione molare divide per le moli totali.'),
        ('P', 'Quella è la pressione totale.'),
    ],
)

m(
    'pc10-vapore',
    'gas raccolto su acqua',
    [k('pressioni parziali')],
    'media',
    90,
    [v('P', 95, 105, 0.2)],
    ['abs(P)'],
    'P-3.17',
    'risposta-P+3.17',
    'Un gas raccolto su acqua a \\(25\\ ^\\circ\\mathrm{C}\\) è alla pressione totale di \\({{P}}\\ \\mathrm{kPa}\\); la tensione di vapore dell’acqua vale \\(3{,}17\\ \\mathrm{kPa}\\). Quanto vale la pressione parziale del gas?',
    'Il recipiente contiene anche vapore acqueo: \\({{P}}-3{,}17={{risposta|2}}\\ \\mathrm{kPa}\\).',
    format='\\({{valore|2}}\\ \\mathrm{kPa}\\)',
    distractors=[
        ('P', 'Una parte della pressione è dovuta al vapore acqueo.'),
        ('P+3.17', 'Il vapore acqueo si toglie dalla pressione totale.'),
        ('P*3.17/100', 'Si sottrae la tensione di vapore.'),
        ('P-31.7', 'La tensione di vapore vale 3,17 kPa.'),
    ],
)

m(
    'pc10-cinetica',
    'modello cinetico e temperatura',
    [k('modello cinetico')],
    'media',
    90,
    [v('t', 0, 300, 5)],
    ['abs(t+273.15)'],
    '1.5*8.314*(t+273.15)/1000',
    'risposta*1000-1.5*8.314*(t+273.15)',
    'Quanto vale l’energia cinetica media di traslazione di una mole di un gas qualsiasi a \\({{t}}\\ ^\\circ\\mathrm{C}\\), con \\(R=8{,}314\\ \\mathrm{J/(mol\\,K)}\\)?',
    'Il modello cinetico dà \\(E_\\mathrm{c}=\\tfrac32RT=1{,}5\\cdot8{,}314\\cdot{{t+273.15}}\\ \\mathrm{J}\\simeq{{risposta|2}}\\ \\mathrm{kJ/mol}\\), la stessa per tutti i gas.',
    format='\\({{valore|2}}\\ \\mathrm{kJ/mol}\\)',
    distractors=[
        ('8.314*(t+273.15)/1000', 'Il fattore è tre mezzi.'),
        ('1.5*8.314*t/1000', 'La temperatura va in kelvin.'),
        ('3*8.314*(t+273.15)/1000', 'Il fattore è tre mezzi.'),
        ('0.5*8.314*(t+273.15)/1000', 'Ognuna delle tre direzioni del moto contribuisce con \\(\\tfrac12RT\\).'),
    ],
)

m(
    'pc10-velocita',
    'velocità molecolari',
    [k('velocità molecolari')],
    'media',
    110,
    [vs('M', GAS), v('t', 10, 200, 10)],
    ['abs(M)'],
    'sqrt(3*8.314*(t+273.15)/(M/1000))',
    'risposta*risposta*M/1000-3*8.314*(t+273.15)',
    'Quanto vale la velocità quadratica media delle molecole di un gas di massa molare \\({{M}}\\ \\mathrm{g/mol}\\) a \\({{t}}\\ ^\\circ\\mathrm{C}\\)?',
    'Con la massa molare in chilogrammi alla mole, \\(v_\\mathrm{qm}=\\sqrt{3RT/M}\\simeq{{risposta|0}}\\ \\mathrm{m/s}\\).',
    format='\\({{valore|0}}\\ \\mathrm{m/s}\\)',
    distractors=[
        ('sqrt(3*8.314*(t+273.15)/M)', 'La massa molare va in chilogrammi alla mole.'),
        ('sqrt(8.314*(t+273.15)/(M/1000))', 'Sotto la radice c’è \\(3RT\\).'),
        ('sqrt(3*8.314*(t+273.15)/(M/1000))*2', 'La formula è \\(\\sqrt{3RT/M}\\), senza fattori in più.'),
        ('sqrt(3*8.314*t/(M/1000))', 'La temperatura va in kelvin.'),
    ],
)

m(
    'pc10-graham',
    'legge di Graham',
    [k('legge di Graham')],
    'media',
    90,
    [vs('MA', GAS), vs('MB', GAS)],
    ['max(0,MB-MA)'],
    'sqrt(MB/MA)',
    'risposta*risposta*MA-MB',
    'Due gas effondono dallo stesso forellino nelle stesse condizioni. Le masse molari sono \\({{MA}}\\) e \\({{MB}}\\ \\mathrm{g/mol}\\). Quante volte il primo effonde più velocemente del secondo?',
    'Per la legge di Graham il rapporto delle velocità è la radice del rapporto inverso delle masse: \\(\\sqrt{{{MB}}/{{MA}}}\\simeq{{risposta|2}}\\).',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('MB/MA', 'Le velocità stanno come la radice del rapporto delle masse.'),
        ('sqrt(MA/MB)', 'Il gas più leggero effonde più in fretta.'),
        ('MA/MB', 'Il gas più leggero effonde più in fretta, con la radice del rapporto.'),
        ('sqrt(MB/MA)/2', 'Il rapporto è la sola radice, senza fattori.'),
    ],
)

m(
    'pc10-cammino',
    'cammino libero medio',
    [k('cammino libero medio')],
    'alta',
    130,
    [v('T', 200, 500, 25), v('d', 250, 450, 25), vs('P', [1000, 10000, 100000])],
    ['abs(T)'],
    '1.381e-23*T/(1.4142136*3.1415927*d*d*1e-24*P)*1e9',
    'risposta-1.381e-23*T/(1.4142136*3.1415927*d*d*1e-24*P)*1e9',
    'Un gas ha molecole di diametro \\({{d}}\\ \\mathrm{pm}\\), alla temperatura di \\({{T}}\\ \\mathrm{K}\\) e alla pressione di \\({{P}}\\ \\mathrm{Pa}\\). Quanto vale il cammino libero medio \\(\\lambda=kT/(\\sqrt2\\,\\pi d^2P)\\), con \\(k=1{,}381\\cdot10^{-23}\\ \\mathrm{J/K}\\)?',
    'Con il diametro in metri, \\(\\lambda\\simeq{{risposta|0}}\\ \\mathrm{nm}\\): inversamente proporzionale alla pressione, cresce quando il gas si rarefà.',
    format='\\({{valore|0}}\\ \\mathrm{nm}\\)',
    distractors=[
        ('1.381e-23*T/(3.1415927*d*d*1e-24*P)*1e9', 'Nella formula c’è il fattore \\(\\sqrt2\\).'),
        (
            '1.381e-23*T/(1.4142136*3.1415927*d*d*1e-24*P)*1e9*10',
            'Il conto va rifatto con il diametro in metri: \\(1\\ \\mathrm{pm}=10^{-12}\\ \\mathrm{m}\\).',
        ),
        ('1.381e-23*T/(1.4142136*3.1415927*d*d*1e-24*P)*1e9*2', 'Il fattore \\(\\sqrt2\\) sta al denominatore.'),
        (
            '1.381e-23*T/(1.4142136*3.1415927*d*d*1e-24*P)*1e9/10',
            'Il conto va rifatto con il diametro in metri: \\(1\\ \\mathrm{pm}=10^{-12}\\ \\mathrm{m}\\).',
        ),
    ],
    avanzato=True,
)

m(
    'pc10-z',
    'fattore di compressibilità',
    [k('fattore di compressibilità')],
    'media',
    110,
    [v('P', 10, 200, 10), v('V', 0.1, 2.0, 0.1), v('T', 250, 500, 10)],
    [
        'min(1,max(0,(P*V/(0.08314*T)-0.5)*100))',
        'min(1,max(0,(1.5-P*V/(0.08314*T))*100))',
        'abs(P*V/(0.08314*T)-1)*100',
    ],
    'P*V/(0.08314*T)',
    'risposta*0.08314*T-P*V',
    'Una mole di gas occupa \\({{V}}\\ \\mathrm{L}\\) a \\({{P}}\\ \\mathrm{bar}\\) e \\({{T}}\\ \\mathrm{K}\\). Quanto vale il fattore di compressibilità \\(Z=PV/(nRT)\\), con \\(R=0{,}08314\\ \\mathrm{L\\,bar/(mol\\,K)}\\)?',
    'Si calcola \\(Z={{P}}\\cdot{{V}}/(0{,}08314\\cdot{{T}})\\simeq{{risposta|3}}\\): un valore minore di uno indica che prevalgono le attrazioni, maggiore di uno il volume proprio delle molecole.',
    format='\\({{valore|3}}\\)',
    distractors=[
        ('0.08314*T/(P*V)', 'Il fattore è \\(PV/(nRT)\\).'),
        ('1', 'Uno è il valore del gas ideale; qui si calcola il valore misurato.'),
        ('P*V/(8.314*T)', 'Con pressione in bar e volume in litri si usa \\(R=0{,}08314\\).'),
        ('P*V/(0.08314*(T-273.15))', 'La temperatura data è già in kelvin.'),
    ],
)

m(
    'pc10-z-significato',
    'fattore di compressibilità',
    [k('fattore di compressibilità')],
    'base',
    80,
    [v('z', 0.80, 0.98, 0.01), vs('gas', [1, 2, 3])],
    ['abs(z)'],
    '1',
    '0',
    'Un gas, a una pressione moderata (esempio \\({{gas}}\\)), ha fattore di compressibilità \\(Z={{z}}\\). Che cosa indica il valore?',
    'Con \\(Z<1\\) il gas occupa meno volume di un gas ideale: le attrazioni fra le molecole le tengono più vicine.',
    choices=[
        ('prevalgono le attrazioni fra le molecole', None),
        ('prevale il volume proprio delle molecole', 'Il volume proprio rende \\(Z\\) maggiore di uno.'),
        ('il gas si comporta come un gas ideale', 'Per un gas ideale \\(Z\\) vale esattamente uno.'),
        ('le molecole si respingono a distanza', 'Una repulsione allontanerebbe le molecole e alzerebbe \\(Z\\).'),
        ('il gas è sopra la sua temperatura critica', 'Il fattore di compressibilità non dice questo.'),
    ],
)

R = '0.08314'
m(
    'pc10-van-der-waals',
    'equazione di van der Waals',
    [k('van der Waals')],
    'alta',
    140,
    [v('a', 1.0, 5.0, 0.5), vs('b', [0.03, 0.04, 0.05]), v('V', 1, 5), v('T', 250, 400, 25)],
    ['abs(a)'],
    f'{R}*T/(V-b)-a/(V*V)',
    f'risposta-{R}*T/(V-b)+a/(V*V)',
    'Per una mole di gas con \\(a={{a}}\\ \\mathrm{L^2\\,bar/mol^2}\\) e \\(b={{b}}\\ \\mathrm{L/mol}\\), in \\({{V}}\\ \\mathrm{L}\\) a \\({{T}}\\ \\mathrm{K}\\), quale pressione dà l’equazione di van der Waals, con \\(R=0{,}08314\\ \\mathrm{L\\,bar/(mol\\,K)}\\)?',
    'Si scrive \\(P=RT/(V-b)-a/V^2\\simeq{{risposta|2}}\\ \\mathrm{bar}\\).',
    format='\\({{valore|2}}\\ \\mathrm{bar}\\)',
    distractors=[
        (f'{R}*T/V', 'Quella è la pressione del gas ideale.'),
        (f'{R}*T/(V-b)', 'Manca il termine delle attrazioni, \\(-a/V^2\\).'),
        (f'{R}*T/V-a/(V*V)', 'Manca la correzione del volume escluso, \\(V-b\\).'),
        (f'{R}*T/(V-b)+a/(V*V)', 'Le attrazioni abbassano la pressione.'),
    ],
    avanzato=True,
)

m(
    'pc10-critica',
    'temperatura critica',
    [k('temperatura critica')],
    'base',
    80,
    [v('tc', -150, 150, 10), v('dT', 5, 60, 5)],
    ['abs(dT)'],
    '1',
    '0',
    'Una sostanza ha temperatura critica di \\({{tc}}\\ ^\\circ\\mathrm{C}\\). Il suo vapore, a \\({{tc+dT}}\\ ^\\circ\\mathrm{C}\\), viene compresso a pressioni sempre più alte. Che cosa accade?',
    'Sopra la temperatura critica l’energia termica è troppo grande: nessuna compressione produce un liquido distinto dal gas.',
    choices=[
        ('il gas si addensa, senza formare un liquido distinto', None),
        (
            'il gas condensa in un liquido appena la pressione basta',
            'La condensazione per compressione richiede una temperatura minore di quella critica.',
        ),
        ('il gas solidifica direttamente', 'La compressione sopra la temperatura critica non separa nessuna fase.'),
        ('la pressione resta costante durante la compressione', 'Senza condensazione la pressione cresce comprimendo.'),
        ('le molecole si spezzano', 'La compressione avvicina le molecole senza spezzarle.'),
    ],
)

m(
    'pc10-ordini',
    'ordini di grandezza',
    [k('ordini di grandezza')],
    'media',
    100,
    [vs('P', [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000]), v('t', -50, 300, 25)],
    ['abs(t+273.15)'],
    'floor(log10(P*1000*1e-6/(1.381e-23*(t+273.15))))',
    'risposta-floor(log10(P*1000*1e-6/(1.381e-23*(t+273.15))))',
    'Qual è l’ordine di grandezza del numero di molecole in un centimetro cubo di gas a \\({{P}}\\ \\mathrm{kPa}\\) e \\({{t}}\\ ^\\circ\\mathrm{C}\\), con \\(k=1{,}381\\cdot10^{-23}\\ \\mathrm{J/K}\\)?',
    'Il numero di molecole è \\(N=PV/(kT)\\), con la pressione in pascal e il volume in metri cubi: in un centimetro cubo ce ne sono circa \\(10^{{{risposta}}}\\).',
    format='\\(10^{{{valore}}}\\)',
    distractors=[
        ('floor(log10(P*1000*1e-6/(1.381e-23*(t+273.15))))+3', 'Quello è il numero in un litro.'),
        ('floor(log10(P*1000*1e-6/(1.381e-23*(t+273.15))))+6', 'Quello è il numero in un metro cubo.'),
        ('floor(log10(P*1000*1e-6/(1.381e-23*(t+273.15))))-1', 'Il conto va rifatto con la pressione in pascal.'),
        (
            'floor(log10(P*1000*1e-6/(1.381e-23*(t+273.15))))-3',
            'La pressione va in pascal: un kilopascal vale mille pascal.',
        ),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('chemistry-10')
