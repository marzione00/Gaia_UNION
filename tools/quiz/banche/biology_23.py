# Banca di biology-23 «Atmosfere, effetto serra e clima» (2.6.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('biology-23')
k = lambda *p: cerca(C, *p)
B = Banca('biology-23', 97, 'Biologia', 'base', 'Atmosfere, effetto serra e clima · modelli parametrici')
m = B.modello


def sci(x, d=2):
    return '{{' + f'{x}/pow(10,floor(log10({x})))|{d}' + '}}\\cdot10^{' + '{{' + f'floor(log10({x}))' + '}}' + '}'


m(
    'pb23-pressione',
    'il peso dell’atmosfera',
    [k('pressione atmosferica')],
    'media',
    100,
    [v('Ma', 0.5, 9.5, 0.5), v('g', 3.0, 12.0, 0.5), v('R', 3000, 8000, 100)],
    ['abs(Ma)'],
    'Ma*g/(4*pi*R*R)*1e7',
    'risposta-Ma*g/(4*pi*R*R)*1e7',
    'Un pianeta di raggio \\({{R}}\\ \\mathrm{km}\\), con gravità \\({{g|1}}\\ \\mathrm{m/s^2}\\), ha un’atmosfera di massa \\({{Ma|1}}\\cdot10^{18}\\ \\mathrm{kg}\\). Quale pressione c’è alla superficie, in bar?',
    'La pressione è il peso della colonna diviso per la superficie: \\(p_0=M_\\mathrm{atm}g/(4\\pi R^2)\\simeq{{risposta*1e5|0}}\\ \\mathrm{Pa}\\), cioè circa \\({{risposta|3}}\\ \\mathrm{bar}\\). La Terra, con circa \\(5\\cdot10^{18}\\ \\mathrm{kg}\\), ha 1,013 bar.',
    format='\\(' + sci('valore') + '\\ \\mathrm{bar}\\)',
    distractors=[
        ('Ma*g/(pi*R*R)*1e7', 'L’atmosfera grava su tutta la sfera, di area \\(4\\pi R^2\\).'),
        ('Ma/(4*pi*R*R)*1e7', 'Conta il peso dell’atmosfera, massa per gravità.'),
        ('Ma*g/(4*pi*R*R)*1e12', 'Quel valore è in pascal: un bar vale \\(10^5\\ \\mathrm{Pa}\\).'),
        ('Ma*g/(4*pi*R*R)*1e13', 'Il raggio va convertito in metri.'),
    ],
)

m(
    'pb23-scala',
    'l’altezza di scala',
    [k('pressione atmosferica'), k('composizione atmosferica')],
    'media',
    100,
    [v('T', 150, 750, 10), vs('Mm', [0.002, 0.028, 0.029, 0.044]), v('g', 3.0, 12.0, 0.5)],
    ['max(0,abs(T-273)-30)'],
    '8.314*T/(Mm*g)/1000',
    'risposta-8.314*T/(Mm*g)/1000',
    'Un’atmosfera a \\({{T}}\\ \\mathrm K\\) è fatta di un gas con massa molare \\({{Mm}}\\ \\mathrm{kg/mol}\\), su un pianeta con gravità \\({{g|1}}\\ \\mathrm{m/s^2}\\). Quanto vale l’altezza di scala \\(H=RT/(\\mathcal Mg)\\), in kilometri?',
    'Si ha \\(H=8{,}314\\cdot{{T}}/({{Mm}}\\cdot{{g|1}})\\ \\mathrm m\\simeq{{risposta|1}}\\ \\mathrm{km}\\): salendo di \\(H\\) la pressione si riduce di un fattore \\(e\\). Molecole leggere e temperature alte danno atmosfere più estese.',
    format='\\({{valore|1}}\\ \\mathrm{km}\\)',
    distractors=[
        ('8.314*T/(Mm*g)', 'Quel valore è in metri.'),
        ('8.314*(T-273.15)/(Mm*g)/1000', 'La temperatura va in kelvin.'),
        (
            '8.314*T/(Mm*g)/1000*0.693',
            'A quella quota la pressione si dimezza; l’altezza di scala la riduce di un fattore \\(e\\).',
        ),
        ('8.314*T*Mm/g', 'La massa molare sta al denominatore.'),
    ],
)

m(
    'pb23-quota',
    'la pressione in quota',
    [k('pressione atmosferica')],
    'media',
    90,
    [vs('p0', [0.006, 1.013, 92]), v('H', 5.0, 20.0, 0.5), v('z', 1, 60)],
    ['abs(z)'],
    'p0*exp(-z/H)',
    'risposta/(p0*exp(-z/H))-1',
    'Un’atmosfera isoterma ha \\({{p0}}\\ \\mathrm{bar}\\) al suolo e altezza di scala \\({{H|1}}\\ \\mathrm{km}\\). Quale pressione c’è a \\({{z}}\\ \\mathrm{km}\\) di quota?',
    'Si ha \\(p=p_0e^{-z/H}={{p0}}\\cdot e^{-{{z/H|2}}}\\simeq'
    + sci('risposta')
    + '\\ \\mathrm{bar}\\). Ogni altezza di scala riduce la pressione di un fattore \\(e\\simeq2{,}72\\).',
    format='\\(' + sci('valore') + '\\ \\mathrm{bar}\\)',
    distractors=[
        ('p0*exp(-H/z)', 'All’esponente compare \\(z/H\\).'),
        ('p0*pow(10,-z/H)', 'Ogni altezza di scala riduce la pressione di un fattore \\(e\\).'),
        ('p0*exp(z/H)', 'La pressione diminuisce salendo.'),
        ('p0*exp(-z/H)/2', 'La formula è \\(p_0e^{-z/H}\\).'),
    ],
)

m(
    'pb23-dipolo',
    'quali gas trattengono il calore',
    [k('composizione atmosferica'), k('effetto serra')],
    'base',
    70,
    [v('x', 50, 95)],
    ['abs(x)'],
    '1',
    '0',
    'Un pianeta ha un’atmosfera con il \\({{x}}\\%\\) di azoto molecolare. Perché questo gas contribuisce pochissimo all’effetto serra?',
    'Una molecola assorbe l’infrarosso quando una sua vibrazione fa oscillare il momento di dipolo. Le molecole fatte di due atomi uguali, come l’azoto e l’ossigeno, vibrano in modo simmetrico e restano senza dipolo; anidride carbonica e acqua invece hanno vibrazioni che lo creano.',
    choices=[
        ('vibra senza far oscillare il dipolo elettrico', None),
        ('è troppo leggero per assorbire', 'L’assorbimento dipende dal dipolo, e la massa conta poco.'),
        ('assorbe soltanto la luce visibile', 'L’azoto è trasparente anche al visibile.'),
        ('si trova soltanto negli strati alti', 'L’azoto è ben mescolato in tutta l’atmosfera.'),
        ('riflette l’infrarosso verso lo spazio', 'L’azoto è trasparente all’infrarosso.'),
    ],
)

m(
    'pb23-beer',
    'la legge di Beer e Lambert',
    [k('Beer'), k('profondità ottica')],
    'base',
    80,
    [v('tau', 0.30, 3.00, 0.05)],
    ['max(0,abs(tau-0.693)-0.05)'],
    '100*exp(-tau)',
    'risposta-100*exp(-tau)',
    'Uno strato ha profondità ottica \\(\\tau={{tau|2}}\\). Quale percentuale della radiazione lo attraversa?',
    'Con la legge di Beer e Lambert \\(I/I_0=e^{-\\tau}\\simeq{{risposta|2}}\\%\\). Con \\(\\tau=1\\) passa il 37%, con \\(\\tau=5\\) meno dell’1%.',
    format='\\({{valore|2}}\\%\\)',
    distractors=[
        ('100*(1-exp(-tau))', 'Quella è la frazione assorbita.'),
        ('100*pow(10,-tau)', 'La profondità ottica usa l’esponenziale naturale.'),
        ('100/(1+tau)', 'L’attenuazione è esponenziale.'),
        ('100*exp(-2*tau)', 'L’esponente è la profondità ottica, senza fattori.'),
    ],
)

m(
    'pb23-fogli',
    'misurare una profondità ottica',
    [k('profondità ottica')],
    'media',
    90,
    [v('n', 2, 10), v('r', 0.05, 0.80, 0.01)],
    ['abs(r)'],
    'abs(ln(r))/n',
    'risposta-abs(ln(r))/n',
    'Sotto \\({{n}}\\) fogli di carta da forno il sensore di un telefono legge il \\({{100*r|0}}\\%\\) della luce misurata senza fogli. Quale profondità ottica ha un singolo foglio?',
    'Le profondità ottiche si sommano: \\(n\\tau_1=-\\ln(I/I_0)=-\\ln{{r|2}}\\simeq{{abs(ln(r))|3}}\\), e \\(\\tau_1\\simeq{{risposta|3}}\\).',
    format='\\({{valore|3}}\\)',
    distractors=[
        ('abs(ln(r))', 'Quella è la profondità ottica di tutti i fogli insieme.'),
        ('abs(log10(r))/n', 'La legge usa il logaritmo naturale.'),
        ('(1-r)/n', 'L’attenuazione è esponenziale: serve il logaritmo.'),
        ('r/n', 'Conta la frazione assorbita, attraverso il suo logaritmo.'),
    ],
)

m(
    'pb23-emissivita',
    'profondità ottica ed emissività',
    [k('emissività'), k('profondità ottica')],
    'media',
    80,
    [v('tau', 0.30, 4.00, 0.05)],
    ['max(0,abs(tau-0.693)-0.05)', 'max(0,abs(exp(-tau)-tau/(1+tau))-0.02)', 'max(0,abs(exp(-tau)-min(tau,1)/2)-0.02)'],
    '1-exp(-tau)',
    'risposta-1+exp(-tau)',
    'Uno strato isotermo di atmosfera ha profondità ottica infrarossa \\(\\tau={{tau|2}}\\). Quanto vale la sua emissività \\(\\varepsilon=1-e^{-\\tau}\\)?',
    'Lo strato assorbe, e quindi emette, la frazione \\(1-e^{-{{tau|2}}}\\simeq{{risposta|3}}\\) della radiazione di corpo nero. Le superfici naturali hanno invece emissività infrarossa quasi sempre vicina a uno.',
    format='\\({{valore|3}}\\)',
    distractors=[
        ('exp(-tau)', 'Quella è la frazione trasmessa.'),
        ('tau/(1+tau)', 'La relazione è esponenziale.'),
        ('1-pow(10,-tau)', 'La profondità ottica usa l’esponenziale naturale.'),
        ('min(tau,1)/2', 'L’emissività è uguale all’assorbimento dello strato.'),
    ],
)

m(
    'pb23-grigia',
    'l’atmosfera grigia',
    [k('atmosfera grigia')],
    'media',
    100,
    [v('Te', 180, 300, 5), v('tau', 0.6, 8.0, 0.2)],
    ['abs(tau)'],
    'Te*pow(1+0.75*tau,0.25)',
    'risposta-Te*pow(1+0.75*tau,0.25)',
    'Un pianeta ha temperatura di equilibrio \\({{Te}}\\ \\mathrm K\\) e un’atmosfera grigia con profondità ottica infrarossa \\(\\tau={{tau|1}}\\). Quale temperatura ha la superficie?',
    'Con la formula di Eddington \\(T_s=T_\\mathrm{eq}(1+\\frac34\\tau)^{1/4}={{Te}}\\cdot({{1+0.75*tau|2}})^{1/4}\\simeq{{risposta|0}}\\ \\mathrm K\\). Per atmosfere molto opache la temperatura cresce come la radice quarta di \\(\\tau\\).',
    format='\\({{valore|0}}\\ \\mathrm K\\)',
    distractors=[
        ('Te*pow(1+tau,0.25)', 'Nella formula compare \\(\\frac34\\tau\\).'),
        ('Te*(1+0.75*tau)', 'Serve la radice quarta.'),
        ('Te*pow(1+0.75*tau,0.5)', 'La potenza emessa va con \\(T^4\\): serve la radice quarta.'),
        ('Te*pow(1+0.75*tau,0.25)-273.15', 'La risposta è richiesta in kelvin.'),
    ],
)

m(
    'pb23-tau',
    'quanto è opaca un’atmosfera',
    [k('atmosfera grigia'), k('effetto serra')],
    'media',
    100,
    [v('Te', 180, 280, 5), v('dT', 5, 120, 5)],
    ['abs(dT)'],
    '4/3*(pow((Te+dT)/Te,4)-1)',
    'risposta-4/3*(pow((Te+dT)/Te,4)-1)',
    'Un pianeta ha temperatura di equilibrio \\({{Te}}\\ \\mathrm K\\) e superficie a \\({{Te+dT}}\\ \\mathrm K\\). Quale profondità ottica infrarossa gli attribuisce il modello di atmosfera grigia?',
    'Da \\((T_s/T_\\mathrm{eq})^4=1+\\frac34\\tau\\) si ricava \\(\\tau=\\frac43[({{(Te+dT)/Te|3}})^4-1]\\simeq{{risposta|2}}\\). Per la Terra si ottiene circa 0,84, per Venere quasi 150.',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('pow((Te+dT)/Te,4)-1', 'Va moltiplicato per 4/3.'),
        ('4/3*((Te+dT)/Te-1)', 'Il rapporto fra le temperature va elevato alla quarta.'),
        ('3/4*(pow((Te+dT)/Te,4)-1)', 'Il fattore è 4/3, inverso di quello nella formula.'),
        ('4/3*(pow((Te+dT)/Te,2)-1)', 'La potenza emessa va con \\(T^4\\).'),
    ],
)

m(
    'pb23-emissione',
    'il livello di emissione',
    [k('livello di emissione'), k('gradiente termico')],
    'media',
    90,
    [v('Te', 200, 280, 5), v('G', 5.0, 9.5, 0.1), v('ze', 2.0, 8.0, 0.5)],
    ['max(0,abs(9.8-G)*ze-6)'],
    'Te+G*ze',
    'risposta-Te-G*ze',
    'Un pianeta irraggia nello spazio come un corpo a \\({{Te}}\\ \\mathrm K\\) da un livello di emissione a \\({{ze|1}}\\ \\mathrm{km}\\). Con un gradiente termico verticale di \\({{G|1}}\\ \\mathrm{K/km}\\), quale temperatura ha la superficie?',
    'Scendendo di \\({{ze|1}}\\ \\mathrm{km}\\) la temperatura cresce di \\({{G|1}}\\cdot{{ze|1}}\\simeq{{G*ze|1}}\\ \\mathrm K\\): la superficie è a circa \\({{risposta|0}}\\ \\mathrm K\\). Un gas serra in più alza il livello di emissione e sposta tutto il profilo verso temperature più alte.',
    format='\\({{valore|0}}\\ \\mathrm K\\)',
    distractors=[
        ('Te-G*ze', 'Nella troposfera la temperatura cresce scendendo verso il suolo.'),
        ('G*ze', 'L’aumento va aggiunto alla temperatura del livello di emissione.'),
        ('Te+9.8*ze', 'Il gradiente è quello dato, \\({{G|1}}\\ \\mathrm{K/km}\\).'),
        ('Te', 'La superficie è più in basso del livello di emissione, e quindi più calda.'),
    ],
)

m(
    'pb23-adiabatico',
    'il gradiente adiabatico',
    [k('gradiente adiabatico')],
    'media',
    90,
    [v('g', 3.0, 25.0, 0.5), vs('cp', [735, 850, 1004, 14300])],
    ['abs(g)'],
    'g/cp*1000',
    'risposta-g/cp*1000',
    'Un’atmosfera secca ha calore specifico a pressione costante \\({{cp}}\\ \\mathrm{J/(kg\\,K)}\\), su un pianeta con gravità \\({{g|1}}\\ \\mathrm{m/s^2}\\). Di quanti gradi per kilometro si raffredda una massa d’aria che sale senza scambiare calore?',
    'Il gradiente adiabatico secco è \\(g/c_p={{g|1}}/{{cp}}\\ \\mathrm{K/m}\\simeq{{risposta|2}}\\ \\mathrm{K/km}\\). Sulla Terra vale circa 9,8 K/km; l’aria umida si raffredda più lentamente, perché il vapore condensando libera calore latente.',
    format='\\({{valore|2}}\\ \\mathrm{K/km}\\)',
    distractors=[
        ('cp/g', 'Il gradiente è \\(g/c_p\\).'),
        ('1000/cp', 'Il gradiente contiene la gravità.'),
        ('g/cp*1000*0.66', 'Quel valore imita il gradiente medio dell’aria umida, e la domanda riguarda l’aria secca.'),
        ('g/cp*100', 'Un kilometro contiene mille metri.'),
    ],
)

m(
    'pb23-convezione',
    'convezione e profilo termico',
    [k('convezione'), k('gradiente termico')],
    'base',
    70,
    [v('z', 1.0, 11.0, 0.5)],
    ['abs(z)'],
    '1',
    '0',
    'Salendo a \\({{z|1}}\\ \\mathrm{km}\\) nella troposfera terrestre l’aria è molto più fredda che al suolo. Perché?',
    'L’aria scaldata dal suolo sale per convezione, si espande perché la pressione diminuisce e si raffredda senza scambiare calore: in media di circa 6,5 gradi per kilometro, meno dei 9,8 dell’aria secca perché il vapore condensando libera calore latente.',
    choices=[
        ('l’aria che sale si espande e si raffredda', None),
        ('in quota ci si allontana dal Sole', 'Pochi kilometri sono trascurabili rispetto alla distanza dal Sole.'),
        ('l’ozono assorbe il calore', 'L’ozono riscalda la stratosfera, più in alto.'),
        ('l’aria in quota è fatta di gas diversi', 'Nella troposfera l’aria è ben mescolata.'),
        ('il calore si accumula soltanto nelle nubi', 'Il profilo dipende dall’espansione dell’aria che sale.'),
    ],
)

m(
    'pb23-forzante',
    'la forzante dell’anidride carbonica',
    [k('sensibilità climatica'), k('bilancio radiativo')],
    'media',
    90,
    [vs('C0', [180, 280, 420]), v('r', 1.1, 4.0, 0.1)],
    ['abs(r)'],
    '5.35*ln(r)',
    'risposta-5.35*ln(r)',
    'L’anidride carbonica passa da \\({{C0}}\\) a \\({{C0*r|0}}\\) parti per milione. Quale forzante radiativa produce, con \\(\\Delta F\\simeq5{,}35\\ln(C/C_0)\\ \\mathrm{W/m^2}\\)?',
    'Si ha \\(\\Delta F\\simeq5{,}35\\ln{{r|1}}\\simeq{{risposta|2}}\\ \\mathrm{W/m^2}\\). La dipendenza è logaritmica perché il centro della banda a 15 micrometri è già saturo: ogni raddoppio aggiunge circa 3,7 W/m².',
    format='\\({{valore|2}}\\ \\mathrm{W/m^2}\\)',
    distractors=[
        ('5.35*log10(r)', 'La formula usa il logaritmo naturale.'),
        ('5.35*(r-1)', 'La forzante cresce con il logaritmo della concentrazione.'),
        ('5.35*r', 'Serve il logaritmo del rapporto fra le concentrazioni.'),
        ('5.35*ln(r)/3.2', 'Quello è il riscaldamento senza retroazioni, in kelvin.'),
    ],
)

m(
    'pb23-sensibilita',
    'retroazioni e sensibilità climatica',
    [k('sensibilità climatica'), k('retroazione del vapore')],
    'alta',
    110,
    [v('lp', 3.0, 3.8, 0.1), v('fp', 0.0, 2.4, 0.1)],
    ['max(0,lp-fp-0.6)', 'abs(fp)'],
    '3.7/(lp-fp)',
    'risposta-3.7/(lp-fp)',
    'Per un raddoppio dell’anidride carbonica la forzante è 3,7 W/m². La retroazione di Planck vale \\({{lp|1}}\\ \\mathrm{W/(m^2\\,K)}\\), le retroazioni positive di vapore, ghiaccio e nubi insieme \\({{fp|1}}\\ \\mathrm{W/(m^2\\,K)}\\). Di quanto si riscalda il pianeta all’equilibrio?',
    'Le retroazioni positive riducono la capacità netta di disperdere energia: \\(\\Delta T=3{,}7/({{lp|1}}-{{fp|1}})\\simeq{{risposta|2}}\\ \\mathrm K\\). Senza di esse il riscaldamento sarebbe \\(3{,}7/{{lp|1}}\\simeq{{3.7/lp|2}}\\ \\mathrm K\\).',
    format='\\({{valore|2}}\\ \\mathrm K\\)',
    distractors=[
        ('3.7/lp', 'Le retroazioni positive amplificano il riscaldamento.'),
        ('3.7/(lp+fp)', 'Le retroazioni positive si sottraggono a quella di Planck.'),
        ('3.7*(lp-fp)', 'Il riscaldamento è la forzante divisa per la retroazione netta.'),
        ('3.7/fp', 'Conta la retroazione netta, Planck meno le positive.'),
    ],
    avanzato=True,
)

m(
    'pb23-planck',
    'la retroazione di Planck',
    [k('Stefan')],
    'alta',
    100,
    [v('T', 150, 750, 10)],
    ['abs(T)'],
    '4*5.67e-8*pow(T,3)',
    'risposta-4*5.67e-8*pow(T,3)',
    'Di quanti watt per metro quadrato cresce l’irraggiamento di un corpo nero a \\({{T}}\\ \\mathrm K\\) per ogni kelvin in più, cioè quanto vale la derivata \\(4\\sigma T^3\\)?',
    'Derivando \\(\\sigma T^4\\) si ottiene \\(4\\sigma T^3=4\\cdot5{,}67\\cdot10^{-8}\\cdot{{T}}^3\\simeq{{risposta|2}}\\ \\mathrm{W/(m^2\\,K)}\\). A 255 K vale circa 3,8: è la retroazione di Planck, che stabilizza il clima.',
    format='\\({{valore|2}}\\ \\mathrm{W/(m^2\\,K)}\\)',
    distractors=[
        ('5.67e-8*pow(T,3)', 'La derivata di \\(T^4\\) porta il fattore 4.'),
        ('4*5.67e-8*pow(T,4)', 'Quella è quattro volte la potenza emessa.'),
        ('3*5.67e-8*pow(T,3)', 'La derivata di \\(T^4\\) è \\(4T^3\\).'),
        ('2*5.67e-8*pow(T,3)', 'La derivata di \\(T^4\\) è \\(4T^3\\).'),
    ],
    avanzato=True,
)

m(
    'pb23-vapore',
    'la retroazione del vapore acqueo',
    [k('retroazione del vapore')],
    'media',
    90,
    [v('dT', 3.0, 10.0, 0.25)],
    ['abs(dT)'],
    '100*(pow(1.07,dT)-1)',
    'risposta-100*(pow(1.07,dT)-1)',
    'Un’atmosfera più calda contiene circa il 7% di vapore in più per ogni grado. Di quanto aumenta il vapore acqueo, in percentuale, con un riscaldamento di \\({{dT|1}}\\) gradi?',
    'Gli aumenti si compongono: \\(1{,}07^{ {{dT|1}} }-1\\simeq{{risposta|1}}\\%\\). Il vapore è un gas serra, e amplifica il riscaldamento iniziale: è una retroazione positiva.',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('7*dT', 'Gli aumenti del 7% si moltiplicano, grado dopo grado.'),
        ('7', 'Il 7% vale per un solo grado.'),
        ('100*pow(1.07,dT)', 'La domanda chiede l’aumento, cioè il fattore meno uno.'),
        ('0.7*dT', 'Ogni grado aggiunge il 7%.'),
    ],
)

m(
    'pb23-ghiaccio',
    'ghiaccio e albedo',
    [k('ghiaccio e dell')],
    'base',
    70,
    [v('lat', 30, 60)],
    ['abs(lat)'],
    '1',
    '0',
    'In un pianeta che si raffredda i ghiacci avanzano fino a \\({{lat}}^\\circ\\) di latitudine. Perché il raffreddamento tende ad accelerare?',
    'Il ghiaccio riflette molta più luce dell’oceano e della terra: l’albedo cresce, il pianeta assorbe meno energia e si raffredda ancora. È la retroazione del ghiaccio e dell’albedo, positiva.',
    choices=[
        ('il ghiaccio aumenta l’albedo, e il pianeta assorbe meno luce', None),
        ('il ghiaccio emette più infrarosso', 'Il raffreddamento dipende dalla luce riflessa.'),
        ('il ghiaccio libera anidride carbonica', 'Il ghiaccio trattiene i gas, e il clima dipende dall’albedo.'),
        ('il ghiaccio rallenta la rotazione', 'La rotazione resta la stessa.'),
        ('il ghiaccio aumenta il vapore acqueo', 'Un clima più freddo contiene meno vapore.'),
    ],
)

m(
    'pb23-equilibri',
    'due climi per lo stesso Sole',
    [k('equilibri multipli')],
    'media',
    80,
    [v('f', 0.90, 1.10, 0.01)],
    ['abs(f)'],
    '1',
    '0',
    'Un modello del clima, con \\({{f|2}}\\) volte il flusso solare attuale, trova due stati stabili: un pianeta temperato e uno interamente ghiacciato. Che cosa rende possibile la doppia soluzione?',
    'La retroazione del ghiaccio e dell’albedo: un pianeta ghiacciato riflette tanta luce da restare freddo, un pianeta senza ghiaccio ne assorbe abbastanza da restare caldo. Sono equilibri multipli, e lo stato raggiunto dipende dalla storia del clima.',
    choices=[
        ('la retroazione del ghiaccio e dell’albedo', None),
        ('un errore numerico del modello', 'La doppia soluzione segue dalla fisica del ghiaccio.'),
        ('la retroazione di Planck', 'La retroazione di Planck stabilizza, ed è presente in entrambi gli stati.'),
        ('la variazione della luminosità del Sole', 'Il flusso è lo stesso nei due stati.'),
        ('la rotazione del pianeta', 'I due stati differiscono per il ghiaccio e l’albedo.'),
    ],
)

m(
    'pb23-pallaneve',
    'uscire dalla palla di neve',
    [k('carbonati')],
    'media',
    80,
    [v('My', 1, 25)],
    ['abs(My)'],
    '1',
    '0',
    'Durante una Terra a palla di neve i vulcani continuano a emettere anidride carbonica per circa \\({{My}}\\) milioni di anni. Perché il gas si accumula fino a fondere il ghiaccio?',
    'Con la superficie ghiacciata l’alterazione delle rocce silicatiche quasi si ferma, e l’anidride carbonica dei vulcani resta nell’aria. Il ciclo dei carbonati e dei silicati, rallentato, lascia crescere l’effetto serra fino a vincere l’albedo del ghiaccio.',
    choices=[
        ('l’alterazione dei silicati, sotto il ghiaccio, quasi si ferma', None),
        ('il ghiaccio produce anidride carbonica', 'Il gas viene dai vulcani.'),
        ('gli oceani gelati assorbono più gas', 'Il ghiaccio riduce gli scambi fra oceano e aria.'),
        ('la fotosintesi accelera', 'Sotto il ghiaccio la fotosintesi rallenta.'),
        ('il Sole diventa improvvisamente più luminoso', 'La luminosità del Sole cresce lentissimamente.'),
    ],
)

m(
    'pb23-termostato',
    'il termostato geologico',
    [k('carbonati')],
    'media',
    80,
    [v('dT', 1, 24)],
    ['abs(dT)'],
    '1',
    '0',
    'Su tempi di centinaia di migliaia di anni il clima di un pianeta con oceani e rocce silicatiche si riscalda di \\({{dT}}\\) gradi. Come risponde il ciclo dei carbonati e dei silicati?',
    'Con il clima caldo piove di più e l’alterazione dei silicati accelera: l’anidride carbonica viene sottratta all’aria e immagazzinata nei carbonati, e il clima si raffredda. È una retroazione negativa, lenta.',
    choices=[
        ('accelera l’alterazione delle rocce e sottrae anidride carbonica', None),
        ('libera anidride carbonica dalle rocce', 'In un clima caldo il ciclo sottrae gas all’aria.'),
        ('si ferma', 'L’alterazione accelera con il caldo.'),
        ('compensa il riscaldamento in pochi anni', 'Il termostato agisce su centinaia di migliaia di anni.'),
        ('aumenta l’albedo dei continenti', 'Il termostato agisce sull’anidride carbonica.'),
    ],
)

m(
    'pb23-tempi',
    'un termostato lento',
    [k('carbonati')],
    'media',
    90,
    [v('X', 100, 2000, 100), v('w', 0.11, 0.29, 0.02)],
    ['abs(X)'],
    'X/w',
    'risposta-X/w',
    'L’alterazione dei silicati sottrae all’aria circa \\({{w|2}}\\) miliardi di tonnellate di carbonio all’anno. In quanti anni, con questo solo processo, sottrarrebbe \\({{X}}\\) miliardi di tonnellate in eccesso?',
    'Si ha \\({{X}}/{{w|2}}\\simeq'
    + sci('risposta')
    + '\\) anni, una stima grezza che ignora oceani e biosfera. Le emissioni umane, circa dieci miliardi di tonnellate all’anno, sono decine di volte più rapide del termostato geologico.',
    format='\\(' + sci('valore') + '\\) anni',
    distractors=[
        ('X*w', 'Il tempo è la quantità divisa per il ritmo.'),
        ('X/w/1000', 'Le due grandezze sono già in miliardi di tonnellate.'),
        ('X/10', 'Dieci miliardi di tonnellate all’anno è il ritmo delle emissioni.'),
        ('X/(2*w)', 'Il ritmo è quello dato, senza fattori aggiuntivi.'),
    ],
)

m(
    'pb23-giovane',
    'quanto effetto serra serviva',
    [k('temperatura di equilibrio'), k('atmosfera grigia')],
    'media',
    100,
    [v('f', 0.70, 0.86, 0.005)],
    ['abs(f)'],
    '4/3*(pow(288/(255*pow(f,0.25)),4)-1)',
    'risposta-4/3*(pow(288/(255*pow(f,0.25)),4)-1)',
    'Quando il Sole aveva il \\({{100*f|0}}\\%\\) della luminosità attuale, la Terra, con l’albedo di oggi, aveva temperatura di equilibrio \\(255\\cdot{{f|2}}^{1/4}\\ \\mathrm K\\). Quale profondità ottica serviva, nel modello di atmosfera grigia, per una superficie a 288 K?',
    'La temperatura di equilibrio era \\({{255*pow(f,0.25)|1}}\\ \\mathrm K\\), e \\(\\tau=\\frac43[(288/{{255*pow(f,0.25)|1}})^4-1]\\simeq{{risposta|2}}\\), contro 0,84 di oggi. È il paradosso del Sole giovane e debole: serviva un effetto serra più forte.',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('4/3*(pow(288/255,4)-1)', 'Quella è la profondità ottica di oggi.'),
        ('pow(288/(255*pow(f,0.25)),4)-1', 'Va moltiplicato per 4/3.'),
        ('4/3*(288/(255*pow(f,0.25))-1)', 'Il rapporto fra le temperature va elevato alla quarta.'),
        ('4/3*(pow(288/(255*f),4)-1)', 'La temperatura di equilibrio segue la radice quarta della luminosità.'),
    ],
)

m(
    'pb23-albedo',
    'albedo e temperatura',
    [k('albedo'), k('temperatura di equilibrio')],
    'media',
    90,
    [v('T1', 240, 270), v('A1', 0.20, 0.40, 0.02), v('A2', 0.42, 0.80, 0.02)],
    ['max(0,0.85-(1-A2)/(1-A1))', 'max(0,abs(A2/A1-(1-A1)/(1-A2))-0.25)'],
    'T1*pow((1-A2)/(1-A1),0.25)',
    'risposta-T1*pow((1-A2)/(1-A1),0.25)',
    'Un pianeta con albedo \\({{A1|2}}\\) ha temperatura di equilibrio \\({{T1}}\\ \\mathrm K\\). Quale temperatura di equilibrio avrebbe, con lo stesso flusso, se l’albedo salisse a \\({{A2|2}}\\)?',
    'La potenza assorbita è proporzionale a \\(1-A\\), e la temperatura alla sua radice quarta: \\({{T1}}\\cdot({{(1-A2)/(1-A1)|3}})^{1/4}\\simeq{{risposta|0}}\\ \\mathrm K\\).',
    format='\\({{valore|0}}\\ \\mathrm K\\)',
    distractors=[
        ('T1*(1-A2)/(1-A1)', 'La temperatura segue la radice quarta della potenza assorbita.'),
        ('T1*pow(A2/A1,0.25)', 'Il pianeta assorbe la frazione \\(1-A\\).'),
        ('T1*pow((1-A1)/(1-A2),0.25)', 'Un’albedo più alta raffredda il pianeta.'),
        ('T1*sqrt((1-A2)/(1-A1))', 'Serve la radice quarta.'),
    ],
)

m(
    'pb23-zona',
    'il clima e la zona abitabile',
    [k('zona abitabile')],
    'media',
    80,
    [v('f', 0.35, 0.80, 0.02)],
    ['abs(f)'],
    '1',
    '0',
    'Un pianeta con oceani, rocce silicatiche e vulcani riceve \\({{f|3}}\\) volte il flusso terrestre. Perché può restare temperato nonostante la poca luce?',
    'Al freddo l’alterazione delle rocce rallenta e l’anidride carbonica dei vulcani si accumula: l’effetto serra cresce e compensa la luce scarsa. Il compenso si esaurisce al massimo effetto serra dell’anidride carbonica, che fissa il bordo esterno della zona abitabile.',
    choices=[
        ('il ciclo dei carbonati accumula anidride carbonica e rafforza l’effetto serra', None),
        ('il ghiaccio, aumentando l’albedo, lo riscalda', 'Il ghiaccio raffredda il pianeta.'),
        ('la poca luce riduce l’irraggiamento', 'L’irraggiamento dipende dalla temperatura del pianeta.'),
        ('l’azoto trattiene il calore', 'L’azoto è trasparente all’infrarosso.'),
        ('l’ozono assorbe l’infrarosso della superficie', 'L’ozono assorbe soprattutto l’ultravioletto.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('biology-23')
