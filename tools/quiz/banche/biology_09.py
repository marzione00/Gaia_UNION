# Banca di biology-09 «Sorgenti idrotermali e metabolismo primordiale» (2.6.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('biology-09')
k = lambda *p: cerca(C, *p)
B = Banca('biology-09', 83, 'Biologia', 'base', 'Sorgenti idrotermali e metabolismo primordiale · modelli parametrici')
m = B.modello


def sci(x, d=2):
    return '{{' + f'{x}/pow(10,floor(log10({x})))|{d}' + '}}\\cdot10^{' + '{{' + f'floor(log10({x}))' + '}}' + '}'


m(
    'pb09-pressione',
    'acqua liquida a 350 gradi',
    [k('fumarole nere')],
    'base',
    80,
    [v('h', 500, 4000, 50)],
    ['abs(h)'],
    '1025*9.81*h/1e5',
    'risposta-1025*9.81*h/1e5',
    'Una fumarola nera si trova a \\({{h}}\\ \\mathrm m\\) di profondità, in acqua di mare di densità \\(1025\\ \\mathrm{kg/m^3}\\). Quale pressione idrostatica, in bar, tiene liquido il suo fluido a centinaia di gradi?',
    'Con \\(p=\\rho g h\\): \\(1025\\cdot9{,}81\\cdot{{h}}\\ \\mathrm{Pa}\\simeq{{risposta|0}}\\ \\mathrm{bar}\\). A 200 bar l’acqua pura bolle a circa 366 °C.',
    format='\\({{valore|0}}\\ \\mathrm{bar}\\)',
    distractors=[
        ('1025*9.81*h/1e3', 'Un bar vale \\(10^5\\ \\mathrm{Pa}\\).'),
        ('1025*h/1e5', 'La pressione idrostatica contiene l’accelerazione di gravità.'),
        ('1025*9.81*h/1e5/2', 'Conta tutta la colonna d’acqua sopra la sorgente.'),
        ('1025*9.81*h/1e4', 'Il risultato in pascal va diviso per \\(10^5\\).'),
    ],
)

m(
    'pb09-fumarole',
    'il fumo delle fumarole',
    [k('fumarole nere')],
    'base',
    70,
    [v('T', 340, 410, 2)],
    ['abs(T)'],
    '1',
    '0',
    'Il fluido di una fumarola nera esce a \\({{T}}\\ ^\\circ\\mathrm C\\) e in pochi centimetri si raffredda a contatto con l’acqua del fondale a circa 2 °C. Di che cosa è fatta la nube nera?',
    'Il fluido acido, arricchito dal basalto di ferro, rame, zinco e acido solfidrico, si raffredda di colpo e i metalli precipitano come solfuri finissimi: pirite, pirrotite, calcopirite, sfalerite. Le stesse particelle costruiscono i camini.',
    choices=[
        ('di particelle finissime di solfuri metallici', None),
        ('di fuliggine di materia organica bruciata', 'Il nero viene dai solfuri di ferro, rame e zinco.'),
        ('di carbonato di calcio', 'Il carbonato forma i camini bianchi di Lost City.'),
        ('di vapore acqueo', 'Il fluido resta liquido per la pressione dell’acqua sovrastante.'),
        ('di microrganismi', 'La nube è minerale; la vita sta nelle pareti più fresche.'),
    ],
)

m(
    'pb09-lostcity',
    'camini alcalini',
    [k('camini alcalini')],
    'media',
    80,
    [v('h', 1, 15, 0.5)],
    ['abs(h)'],
    '1',
    '0',
    'Un campo idrotermale lontano dall’asse della dorsale emette fluidi con \\({{h|1}}\\ \\mathrm{mmol/kg}\\) di idrogeno. Quali altre caratteristiche lo identificano come camino alcalino, simile a Lost City?',
    'I camini alcalini sono alimentati dalla serpentinizzazione: fluidi fra 40 e 90 °C, con pH fra 9 e 11, ricchi di idrogeno e metano, poveri di metalli, e camini bianchi di carbonato e idrossidi.',
    choices=[
        ('fluidi a 40–90 °C con pH 9–11 e camini di carbonato', None),
        ('fluidi a 380 °C con pH 3 e camini di solfuri', 'Quelle sono le fumarole nere.'),
        ('fluidi ricchissimi di ferro e rame', 'I fluidi alcalini sono poveri di metalli.'),
        ('acqua dolce e fredda', 'Il fluido è caldo, basico e ricco di gas disciolti.'),
        ('magma che sgorga sul fondale', 'L’energia viene da reazioni chimiche fra acqua e rocce.'),
    ],
)

FA, MG = 203.77, 231.53
m(
    'pb09-magnetite',
    'olivina e magnetite',
    [k('olivina'), k('magnetite')],
    'media',
    100,
    [v('g', 10, 1000, 10)],
    ['abs(g)'],
    f'g/{FA}*2/3*{MG}',
    f'risposta-g/{FA}*2/3*{MG}',
    'Nella serpentinizzazione la fayalite, l’olivina di ferro, reagisce secondo \\(3\\,\\mathrm{Fe_2SiO_4}+2\\,\\mathrm{H_2O}\\to2\\,\\mathrm{Fe_3O_4}+3\\,\\mathrm{SiO_2}+2\\,\\mathrm H_2\\). Quanti grammi di magnetite, \\(231{,}53\\ \\mathrm{g/mol}\\), si formano da \\({{g}}\\ \\mathrm g\\) di fayalite, \\(203{,}77\\ \\mathrm{g/mol}\\)?',
    'Le moli di fayalite sono \\({{g/'
    + str(FA)
    + '|3}}\\); ogni tre ne danno due di magnetite, \\({{g/'
    + str(FA)
    + '*2/3|3}}\\ \\mathrm{mol}\\), cioè \\({{risposta|1}}\\ \\mathrm g\\). Il ferro passa in parte da +2 a +3, e gli elettroni ceduti producono idrogeno.',
    format='\\({{valore|1}}\\ \\mathrm g\\)',
    distractors=[
        (f'g/{FA}*{MG}', 'Il rapporto fra le moli è due a tre.'),
        (f'g/{FA}*3/2*{MG}', 'Da tre moli di fayalite se ne formano due di magnetite.'),
        ('g*2/3', 'Le masse si convertono con le masse molari.'),
        (f'g/{MG}*2/3*{FA}', 'Le masse molari sono scambiate.'),
    ],
)

m(
    'pb09-idrogeno',
    'la serpentinizzazione produce idrogeno',
    [k('serpentinizzazione')],
    'media',
    90,
    [v('kg', 0.5, 50.0, 0.5)],
    ['abs(kg)'],
    f'kg*1000/{FA}*2/3',
    f'risposta-kg*1000/{FA}*2/3',
    'Con \\(3\\,\\mathrm{Fe_2SiO_4}+2\\,\\mathrm{H_2O}\\to2\\,\\mathrm{Fe_3O_4}+3\\,\\mathrm{SiO_2}+2\\,\\mathrm H_2\\), quante moli di idrogeno libera la serpentinizzazione di \\({{kg|1}}\\ \\mathrm{kg}\\) di fayalite, \\(203{,}77\\ \\mathrm{g/mol}\\)?',
    'Le moli di fayalite sono \\({{kg*1000/'
    + str(FA)
    + '|1}}\\), e ogni tre ne liberano due di idrogeno: \\({{risposta|1}}\\ \\mathrm{mol}\\). Ovunque l’acqua incontri rocce del mantello si forma idrogeno, il cibo dei metanogeni.',
    format='\\({{valore|1}}\\ \\mathrm{mol}\\)',
    distractors=[
        (f'kg*1000/{FA}', 'Il rapporto fra le moli è due a tre.'),
        (f'kg*1000/{FA}*3/2', 'Da tre moli di fayalite se ne formano due di idrogeno.'),
        (f'kg*1000/{FA}*2/3/2', 'Ogni tre moli di fayalite danno due moli di idrogeno.'),
        (f'kg*1000/{FA}*2/3*2.016', 'Si chiedono moli, e quella è la massa in grammi.'),
    ],
)

FO, BR = 140.69, 58.32
m(
    'pb09-brucite',
    'la brucite rende basico il fluido',
    [k('brucite')],
    'media',
    90,
    [v('g', 10, 1000, 10)],
    ['abs(g)'],
    f'g/{FO}/2*{BR}',
    f'risposta-g/{FO}/2*{BR}',
    'La forsterite reagisce secondo \\(2\\,\\mathrm{Mg_2SiO_4}+3\\,\\mathrm{H_2O}\\to\\mathrm{Mg_3Si_2O_5(OH)_4}+\\mathrm{Mg(OH)_2}\\). Quanti grammi di brucite, \\(58{,}32\\ \\mathrm{g/mol}\\), si formano da \\({{g}}\\ \\mathrm g\\) di forsterite, \\(140{,}69\\ \\mathrm{g/mol}\\)?',
    'Due moli di forsterite danno una mole di brucite: \\({{g/'
    + str(FO)
    + '|3}}/2\\ \\mathrm{mol}\\), cioè \\({{risposta|1}}\\ \\mathrm g\\). L’idrossido di magnesio rende basico il fluido dei camini alcalini.',
    format='\\({{valore|1}}\\ \\mathrm g\\)',
    distractors=[
        (f'g/{FO}*{BR}', 'Due moli di forsterite danno una sola mole di brucite.'),
        (f'g/{FO}*2*{BR}', 'Il rapporto è due moli di forsterite per una di brucite.'),
        ('g/2', 'Le masse si convertono con le masse molari.'),
        (f'g/{BR}/2*{FO}', 'Le masse molari sono scambiate.'),
    ],
)

m(
    'pb09-peridotite',
    'peridotite e olivina',
    [k('peridotite')],
    'base',
    70,
    [v('km', 2, 40)],
    ['abs(km)'],
    '1',
    '0',
    'Sotto un massiccio oceanico, a \\({{km}}\\ \\mathrm{km}\\) dall’asse di una dorsale, affiorano rocce verdi del mantello che reagiscono con l’acqua. Di quale roccia si tratta, e qual è il suo minerale principale?',
    'Le rocce del mantello sono peridotiti, fatte soprattutto di olivina, \\((\\mathrm{Mg,Fe})_2\\mathrm{SiO_4}\\). Con l’acqua l’olivina diventa serpentino, brucite e magnetite, e libera idrogeno.',
    choices=[
        ('peridotite, ricca di olivina', None),
        ('basalto, ricco di quarzo', 'Il basalto è la roccia della crosta; il mantello è peridotite.'),
        ('granito, ricco di feldspati', 'Il granito è una roccia dei continenti.'),
        ('calcare, ricco di calcite', 'Il calcare è una roccia sedimentaria.'),
        ('pirite, ricca di zolfo', 'La pirite è un minerale delle fumarole nere.'),
    ],
)

m(
    'pb09-riftia',
    'chemiosintesi e chemioautotrofi',
    [k('chemiosintesi'), k('chemioautotrofi')],
    'base',
    70,
    [v('l', 0.5, 2.0, 0.05)],
    ['abs(l)'],
    '1',
    '0',
    'Il verme tubicolo \\(\\textit{Riftia}\\), lungo fino a \\({{l|2}}\\ \\mathrm m\\), è privo di bocca e di intestino. Come si nutre?',
    'Nel suo trofosoma vivono batteri chemioautotrofi, che ossidano l’acido solfidrico con l’ossigeno e usano l’energia per fissare il diossido di carbonio: è la chemiosintesi. Il verme porta loro le materie prime e riceve molecole organiche.',
    choices=[
        ('grazie a batteri chemioautotrofi che ossidano l’acido solfidrico', None),
        ('con la fotosintesi delle sue branchie', 'Sul fondale manca la luce.'),
        ('filtrando plancton dalla superficie', 'Senza bocca né intestino il verme non può filtrare.'),
        ('assorbendo calore dalla fumarola', 'Il calore non fornisce carbonio.'),
        ('digerendo i minerali del camino', 'I minerali non sono cibo; servono reazioni chimiche.'),
    ],
)

m(
    'pb09-redox',
    'donatori e accettori di elettroni',
    [k('donatore di elettroni'), k('accettore di elettroni')],
    'media',
    100,
    [vs('n', [2, 4, 8]), v('Ed', -0.60, 0.0, 0.01), v('Ea', -0.30, 0.90, 0.01)],
    ['max(0,Ea-Ed-0.05)'],
    '-n*96.485*(Ea-Ed)',
    'risposta+n*96.485*(Ea-Ed)',
    'Un metabolismo trasferisce \\({{n}}\\) moli di elettroni da un donatore con potenziale \\({{Ed|2}}\\ \\mathrm V\\) a un accettore con potenziale \\({{Ea|2}}\\ \\mathrm V\\). Quanto vale \\(\\Delta G\\)?',
    'Con \\(\\Delta G=-nF(E_\\mathrm{acc}-E_\\mathrm{don})\\) e \\(F=96{,}485\\ \\mathrm{kJ/(V\\,mol)}\\): \\({{risposta|1}}\\ \\mathrm{kJ/mol}\\). Più l’accettore è in alto nella scala e il donatore in basso, più energia si libera.',
    format='\\({{valore|1}}\\ \\mathrm{kJ/mol}\\)',
    distractors=[
        ('n*96.485*(Ea-Ed)', 'Una reazione che libera energia ha \\(\\Delta G\\) negativo.'),
        ('-96.485*(Ea-Ed)', 'L’energia è proporzionale al numero di elettroni trasferiti.'),
        ('-n*96.485*Ea', 'Conta la differenza fra i due potenziali.'),
        ('-n*96485*(Ea-Ed)', 'La costante di Faraday in kilojoule vale 96,485.'),
    ],
)

m(
    'pb09-ruoli',
    'chi cede e chi accetta',
    [k('donatore di elettroni'), k('metanogenesi')],
    'base',
    70,
    [v('p', 1, 99)],
    ['abs(p)'],
    '1',
    '0',
    'Un metanogeno vive in un sedimento con \\({{p}}\\) nanomoli per litro di idrogeno e molto diossido di carbonio, e produce metano. Qual è il donatore di elettroni e quale l’accettore?',
    'Nella metanogenesi, \\(\\mathrm{CO_2+4\\,H_2\\to CH_4+2\\,H_2O}\\), l’idrogeno si ossida cedendo elettroni ed è il donatore; il diossido di carbonio li accetta e si riduce a metano.',
    choices=[
        ('donatore l’idrogeno, accettore il diossido di carbonio', None),
        ('donatore il diossido di carbonio, accettore l’idrogeno', 'L’idrogeno si ossida e il carbonio si riduce.'),
        ('donatore l’idrogeno, accettore l’ossigeno', 'Nei sedimenti dei metanogeni l’ossigeno manca.'),
        ('donatore il metano, accettore l’acqua', 'Il metano è un prodotto della reazione.'),
        (
            'nessuno, perché la reazione è priva di ossidoriduzioni',
            'Ogni reazione di un chemioautotrofo è un’ossidoriduzione.',
        ),
    ],
)

MET = '-130.6+5.708*r+4*5.708*e'
m(
    'pb09-metanogenesi',
    'la metanogenesi fuori dallo standard',
    [k('energia di Gibbs in condizioni non standard'), k('metanogenesi')],
    'alta',
    120,
    [v('e', 1.0, 6.0, 0.5), vs('r', [-2, -1, 0, 1, 2])],
    ['max(0,abs(-130.6+5.708*r+4*5.708*e)-2)'],
    MET,
    'risposta-(' + MET + ')',
    'Per la metanogenesi \\(\\Delta G^\\circ=-130{,}6\\ \\mathrm{kJ/mol}\\) a 25 °C, e \\(RT\\ln10=5{,}71\\ \\mathrm{kJ/mol}\\). Quanto vale \\(\\Delta G\\) con \\(p_\\mathrm{H_2}=10^{-{{e|1}}}\\ \\mathrm{bar}\\) e \\(p_\\mathrm{CH_4}/p_\\mathrm{CO_2}=10^{ {{r}} }\\)?',
    'Con \\(Q=p_\\mathrm{CH_4}/(p_\\mathrm{CO_2}p_\\mathrm{H_2}^4)\\): \\(\\Delta G=-130{,}6+5{,}71\\cdot({{r}})+4\\cdot5{,}71\\cdot{{e|1}}\\simeq{{risposta|1}}\\ \\mathrm{kJ/mol}\\). L’idrogeno compare alla quarta potenza: ogni fattore dieci in meno costa 22,8 kJ/mol.',
    format='\\({{valore|1}}\\ \\mathrm{kJ/mol}\\)',
    distractors=[
        ('-130.6+5.708*r+5.708*e', 'L’idrogeno compare alla quarta potenza nel quoziente.'),
        ('-130.6+5.708*r-4*5.708*e', 'Con poco idrogeno la reazione diventa meno favorevole.'),
        ('-130.6-5.708*r+4*5.708*e', 'Il metano sta al numeratore del quoziente.'),
        ('-130.6+5.708*r+2*5.708*e', 'Il quoziente contiene \\(p_\\mathrm{H_2}^4\\).'),
    ],
    avanzato=True,
)

m(
    'pb09-calore',
    'la temperatura cambia il favore',
    [k('metanogenesi')],
    'media',
    90,
    [v('t', 0, 320, 5)],
    ['max(0,abs(-253.0+(t+273.15)*0.4104)-2)'],
    '-253.0+(t+273.15)*0.4104',
    'risposta-(-253.0+(t+273.15)*0.4104)',
    'Per la metanogenesi \\(\\Delta H^\\circ\\simeq-253{,}0\\ \\mathrm{kJ/mol}\\) e \\(\\Delta S^\\circ\\simeq-410{,}4\\ \\mathrm{J/(mol\\,K)}\\). Supponendoli costanti, quanto vale \\(\\Delta G^\\circ\\) a \\({{t}}\\ ^\\circ\\mathrm C\\)?',
    'Con \\(\\Delta G^\\circ=\\Delta H^\\circ-T\\Delta S^\\circ\\) e \\(T={{t+273.15|2}}\\ \\mathrm K\\): \\({{risposta|1}}\\ \\mathrm{kJ/mol}\\). Cinque molecole di gas diventano una: il termine \\(-T\\Delta S^\\circ\\) cresce con la temperatura, e verso 343 °C la reazione smette di essere favorevole.',
    format='\\({{valore|1}}\\ \\mathrm{kJ/mol}\\)',
    distractors=[
        (
            '-253.0-(t+273.15)*0.4104',
            'Con \\(\\Delta S^\\circ\\) negativo il termine \\(-T\\Delta S^\\circ\\) è positivo.',
        ),
        ('-253.0+t*0.4104', 'La temperatura va in kelvin.'),
        ('-253.0+(t+273.15)*410.4', 'L’entropia va in kilojoule.'),
        ('-130.6', 'Quello è il valore standard a 25 °C.'),
    ],
)

m(
    'pb09-acetogenesi',
    'l’acetogenesi',
    [k('acetogenesi')],
    'base',
    70,
    [v('c', 1, 40)],
    ['abs(c)'],
    '1',
    '0',
    'In un sedimento senza ossigeno, con \\({{c}}\\ \\mathrm{mmol/L}\\) di diossido di carbonio, un batterio usa idrogeno e diossido di carbonio senza produrre metano. Che cosa produce?',
    'Gli acetogeni usano gli stessi gas dei metanogeni, idrogeno e diossido di carbonio, e producono acido acetico, \\(\\mathrm{2\\,CO_2+4\\,H_2\\to CH_3COOH+2\\,H_2O}\\), ricavandone energia con la via dell’acetil-CoA.',
    choices=[
        ('acido acetico', None),
        ('glucosio', 'Il glucosio è prodotto dalla fotosintesi.'),
        ('ossigeno', 'L’ossigeno viene dalla fotosintesi ossigenica.'),
        ('acido solfidrico', 'Quello è il prodotto della riduzione del solfato.'),
        ('ammoniaca', 'L’ammoniaca richiede una fonte di azoto.'),
    ],
)

m(
    'pb09-henry',
    'la legge di Henry',
    [k('legge di Henry')],
    'media',
    90,
    [v('a', 1.0, 9.9, 0.1), v('b', 3, 7)],
    ['abs(a)'],
    '0.78*a*pow(10,-b)*1e6',
    'risposta-0.78*a*pow(10,-b)*1e6',
    'A 25 °C un litro d’acqua in equilibrio con idrogeno a \\(1\\ \\mathrm{bar}\\) ne contiene \\(0{,}78\\ \\mathrm{mmol}\\). Quale concentrazione di idrogeno disciolto corrisponde a una pressione parziale di \\({{a|1}}\\cdot10^{-{{b}}}\\ \\mathrm{bar}\\)?',
    'Per la legge di Henry la concentrazione è proporzionale alla pressione: \\(0{,}78\\ \\mathrm{mmol/L}\\cdot{{a|1}}\\cdot10^{-{{b}}}\\simeq{{risposta|1}}\\ \\mathrm{nmol/L}\\). Nei sedimenti dei metanogeni l’idrogeno resta attorno a dieci nanomoli per litro.',
    format='\\({{valore|1}}\\ \\mathrm{nmol/L}\\)',
    distractors=[
        ('0.78*a*pow(10,-b+1)*1e6', 'La pressione vale \\(a\\cdot10^{-b}\\) bar.'),
        ('a*pow(10,-b)/0.78*1e6', 'La concentrazione è la costante per la pressione.'),
        ('0.78*a*pow(10,-b)*1e9', 'La costante è in millimoli per litro.'),
        (
            '0.78*a*pow(10,-b)*4*1e6',
            'La legge di Henry vale molecola per molecola, senza il coefficiente della reazione.',
        ),
    ],
)

m(
    'pb09-soglia',
    'la soglia energetica minima',
    [k('soglia energetica')],
    'alta',
    120,
    [v('g', 8, 30), vs('r', [-2, -1, 0, 1, 2])],
    ['abs(g)'],
    '(-130.6+g+5.708*r)/22.832',
    'risposta-(-130.6+g+5.708*r)/22.832',
    'Un metanogeno sfrutta reazioni con \\(\\Delta G\\) fino a \\(-{{g}}\\ \\mathrm{kJ/mol}\\). Con \\(\\Delta G^\\circ=-130{,}6\\ \\mathrm{kJ/mol}\\), \\(RT\\ln10=5{,}708\\ \\mathrm{kJ/mol}\\) e \\(p_\\mathrm{CH_4}/p_\\mathrm{CO_2}=10^{ {{r}} }\\), quanto vale \\(\\log_{10}p_\\mathrm{H_2}\\) alla soglia?',
    'Serve \\(-130{,}6+5{,}708\\cdot({{r}})-22{,}832\\log_{10}p_\\mathrm{H_2}=-{{g}}\\), da cui \\(\\log_{10}p_\\mathrm{H_2}\\simeq{{risposta|2}}\\). Sotto questa pressione l’idrogeno non basta a fabbricare ATP.',
    format='\\({{valore|2}}\\)',
    distractors=[
        (
            '(-130.6-g+5.708*r)/22.832',
            'Alla soglia \\(\\Delta G\\) vale \\(-g\\), e il termine va spostato con il segno giusto.',
        ),
        ('(-130.6+g+5.708*r)/5.708', 'L’idrogeno compare alla quarta potenza: il fattore è \\(4\\cdot5{,}708\\).'),
        ('(-130.6+g-5.708*r)/22.832', 'Il metano sta al numeratore del quoziente.'),
        ('(130.6-g-5.708*r)/22.832', 'Una pressione minore di un bar ha logaritmo negativo.'),
    ],
    avanzato=True,
)

m(
    'pb09-sintrofia',
    'la sintrofia',
    [k('sintrofia')],
    'media',
    80,
    [v('n', 1, 30)],
    ['abs(n)'],
    '1',
    '0',
    'Un batterio fermenta acidi grassi liberando idrogeno, ma ricava energia soltanto se l’idrogeno resta sotto \\({{n}}\\) nanomoli per litro. Accanto a lui vive un metanogeno. Come si chiama la collaborazione?',
    'Il metanogeno consuma l’idrogeno e mantiene piccolo il quoziente di reazione del fermentatore, rendendo esoergonica la sua reazione; in cambio ricava il proprio nutrimento. È una sintrofia.',
    choices=[
        ('sintrofia', None),
        ('parassitismo', 'Entrambi gli organismi ne traggono vantaggio.'),
        ('competizione', 'I due organismi usano risorse diverse e si aiutano.'),
        ('endosimbiosi', 'Nessuno dei due vive dentro l’altro.'),
        ('predazione', 'Nessuno dei due mangia l’altro.'),
    ],
)

m(
    'pb09-pirite',
    'il mondo a ferro e zolfo',
    [k('mondo a ferro')],
    'media',
    90,
    [v('g', 5, 500, 5)],
    ['abs(g)'],
    'g/87.91*2.016',
    'risposta-g/87.91*2.016',
    'Nell’ipotesi di Wächtershäuser l’energia viene dalla reazione \\(\\mathrm{FeS+H_2S\\to FeS_2+H_2}\\), con \\(\\Delta G^\\circ\\simeq-38{,}7\\ \\mathrm{kJ/mol}\\). Quanti grammi di idrogeno libera la trasformazione in pirite di \\({{g}}\\ \\mathrm g\\) di solfuro di ferro, \\(87{,}91\\ \\mathrm{g/mol}\\)?',
    'Una mole di FeS libera una mole di idrogeno, \\(2{,}016\\ \\mathrm g\\): \\({{g/87.91|3}}\\ \\mathrm{mol}\\), cioè \\({{risposta|2}}\\ \\mathrm g\\). L’idrogeno è il riducente che potrebbe trasformare il diossido di carbonio.',
    format='\\({{valore|2}}\\ \\mathrm g\\)',
    distractors=[
        ('g/87.91', 'Quelle sono le moli: per la massa si moltiplica per 2,016.'),
        ('g/87.91*32.06', 'Si libera idrogeno, e lo zolfo resta nella pirite.'),
        ('g/119.98*2.016', 'Il reagente è il solfuro FeS, e la pirite è il prodotto.'),
        ('g*2.016', 'La massa va divisa per la massa molare di FeS.'),
    ],
)

m(
    'pb09-cluster',
    'cluster ferro-zolfo',
    [k('cluster ferro-zolfo')],
    'media',
    80,
    [v('n', 50, 120, 2)],
    ['abs(n)'],
    '1',
    '0',
    'Una ferredossina, una piccola proteina di circa \\({{n}}\\) amminoacidi, trasporta elettroni con un gruppo di atomi di ferro e zolfo. Perché questo gruppo interessa chi studia l’origine del metabolismo?',
    'I cluster ferro-zolfo dei centri attivi di molti enzimi antichi hanno una struttura simile a quella di alcuni solfuri minerali: suggeriscono che la catalisi biologica abbia ereditato i catalizzatori minerali delle sorgenti idrotermali.',
    choices=[
        ('somiglia ai solfuri minerali che avrebbero catalizzato le prime reazioni', None),
        ('contiene il codice genetico della proteina', 'Il codice genetico sta negli acidi nucleici.'),
        ('produce ossigeno', 'La ferredossina trasporta elettroni.'),
        ('è fatto di RNA', 'Il cluster è inorganico, di ferro e zolfo.'),
        ('compare soltanto negli animali', 'Le ferredossine si trovano in quasi tutti gli organismi.'),
    ],
)

m(
    'pb09-mitchell',
    'la teoria chemiosmotica',
    [k('teoria chemiosmotica')],
    'media',
    80,
    [v('n', 100, 5000, 100)],
    ['abs(n)'],
    '1',
    '0',
    'La membrana di un batterio contiene circa \\({{n}}\\) ATP sintasi, e ciascuna produce un ATP ogni tre o quattro protoni che la attraversano. Secondo la teoria chemiosmotica di Mitchell, da dove viene il flusso di protoni?',
    'Le ossidoriduzioni della catena di trasporto degli elettroni pompano protoni attraverso una membrana; il loro ritorno attraverso l’ATP sintasi produce ATP. L’energia passa per un gradiente di concentrazione e di carica.',
    choices=[
        ('da un gradiente creato pompando protoni con l’energia delle ossidoriduzioni', None),
        (
            'dall’idrolisi diretta del glucosio nell’ATP sintasi',
            'L’energia passa per un gradiente attraverso la membrana.',
        ),
        ('dalla luce che colpisce l’ATP sintasi', 'Anche nella fotosintesi la luce serve a creare il gradiente.'),
        ('da protoni prodotti dall’ATP stesso', 'L’ATP è il prodotto finale.'),
        ('dalla gravità', 'Il gradiente è chimico ed elettrico.'),
    ],
)

m(
    'pb09-gradiente',
    'gradienti di protoni',
    [k('gradiente di protoni')],
    'media',
    100,
    [v('d', 0.5, 4.5, 0.1), vs('T', [278, 298, 310, 343, 363])],
    ['abs(d)'],
    '8.314*T*ln(10)/1000*d',
    'risposta-8.314*T*ln(10)/1000*d',
    'Una mole di protoni passa da un fluido acido a uno con pH più alto di \\({{d|1}}\\) unità, senza differenza di potenziale elettrico, a \\({{T}}\\ \\mathrm K\\). Quanta energia libera?',
    'Con \\(\\Delta G=-RT\\ln10\\,\\Delta\\mathrm{pH}\\) si liberano \\({{8.314*T*ln(10)/1000|2}}\\ \\mathrm{kJ/mol}\\) per unità di pH: in tutto \\({{risposta|1}}\\ \\mathrm{kJ/mol}\\). Fra pH 6,5 e 10, a 25 °C, si ottengono circa 20 kJ/mol.',
    format='\\({{valore|1}}\\ \\mathrm{kJ/mol}\\)',
    distractors=[
        ('8.314*T/1000*d', 'Il pH è un logaritmo decimale: serve il fattore \\(\\ln10\\).'),
        ('8.314*T*ln(10)*d', 'Il risultato in joule va diviso per mille.'),
        ('8.314*T*ln(10)/1000*pow(10,d)/10', 'L’energia è proporzionale alla differenza di pH.'),
        ('8.314*298*ln(10)/1000', 'Quella è l’energia per una sola unità di pH a 25 °C.'),
    ],
)

m(
    'pb09-protonmotrice',
    'la forza protonmotrice',
    [k('forza protonmotrice')],
    'media',
    90,
    [v('psi', 60, 180, 5), v('d', 0.2, 2.0, 0.1)],
    ['max(0,abs(d-1)-0.15)'],
    'psi+59.16*d',
    'risposta-psi-59.16*d',
    'Una membrana mantiene, nello stesso verso, una differenza di potenziale elettrico di \\({{psi}}\\ \\mathrm{mV}\\) e una differenza di pH di \\({{d|1}}\\) unità. Quanto vale la forza protonmotrice a 25 °C?',
    'Ogni unità di pH equivale a circa \\(59\\ \\mathrm{mV}\\) a 25 °C: \\({{psi}}+59{,}16\\cdot{{d|1}}\\simeq{{risposta|0}}\\ \\mathrm{mV}\\). Le cellule moderne lavorano attorno a 150–200 mV.',
    format='\\({{valore|0}}\\ \\mathrm{mV}\\)',
    distractors=[
        ('psi+59.16', 'Il gradiente vale \\(59\\ \\mathrm{mV}\\) per ogni unità di pH.'),
        ('59.16*d', 'Va sommata la differenza di potenziale elettrico.'),
        ('psi+590*d', 'In millivolt ogni unità di pH vale circa 59 mV.'),
        ('psi-59.16*d', 'I due contributi hanno lo stesso verso e si sommano.'),
    ],
)

m(
    'pb09-potenziale',
    'il pH cambia il potere riducente',
    [k('gradiente di protoni'), k('donatore di elettroni')],
    'alta',
    100,
    [v('pH', 5.0, 11.5, 0.1)],
    ['max(0,abs(pH-7)-0.4)'],
    '-0.41-0.059*(pH-7)',
    'risposta+0.41+0.059*(pH-7)',
    'A pH 7 la coppia \\(\\mathrm{H^+/H_2}\\) ha potenziale \\(-0{,}41\\ \\mathrm V\\), e il potenziale scende di \\(0{,}059\\ \\mathrm V\\) per ogni unità di pH. Quanto vale a pH \\({{pH|1}}\\)?',
    'Si ha \\(E=-0{,}41-0{,}059\\cdot({{pH|1}}-7)\\simeq{{risposta|3}}\\ \\mathrm V\\). A pH alto l’idrogeno è un riducente più forte: a pH 10 riduce il diossido di carbonio a formiato, che a pH 7 ha un potenziale quasi uguale, \\(-0{,}43\\ \\mathrm V\\).',
    format='\\({{valore|3}}\\ \\mathrm V\\)',
    distractors=[
        ('-0.41+0.059*(pH-7)', 'Il potenziale scende al crescere del pH.'),
        ('-0.41-0.0059*(pH-7)', 'Ogni unità di pH vale 0,059 V.'),
        ('-0.41-0.59*(pH-7)', 'Ogni unità di pH vale 0,059 V.'),
        ('-0.41-0.059*pH', 'Il riferimento \\(-0{,}41\\ \\mathrm V\\) vale a pH 7.'),
    ],
)

m(
    'pb09-acetilcoa',
    'la via dell’acetil-CoA',
    [k('acetil-CoA')],
    'media',
    80,
    [v('l', 0.5, 5.0, 0.1)],
    ['abs(l)'],
    '1',
    '0',
    'Un acetogeno lungo \\({{l|1}}\\ \\mathrm{\\mu m}\\) fissa il diossido di carbonio con la via dell’acetil-CoA. Fra le almeno sei vie biologiche note, perché questa è considerata la più antica?',
    'Con l’idrogeno come riducente è nel complesso esoergonica: fissa il carbonio e insieme fornisce energia. È breve e lineare, usa enzimi con ferro, nichel e cobalto, e la condividono batteri acetogeni e archei metanogeni.',
    choices=[
        ('fissa il carbonio fornendo energia, ed è condivisa da batteri e archei', None),
        ('consuma più ATP delle altre', 'Il ciclo di Calvin consuma molto ATP; questa via ne produce.'),
        ('richiede ossigeno', 'La via funziona senza ossigeno.'),
        ('si trova soltanto nelle piante', 'La usano acetogeni e metanogeni.'),
        ('produce glucosio direttamente dalla luce', 'La via usa idrogeno e diossido di carbonio, al buio.'),
    ],
)

m(
    'pb09-luca',
    'LUCA',
    [k('LUCA')],
    'media',
    80,
    [v('f', 300, 400, 5)],
    ['abs(f)'],
    '1',
    '0',
    'Uno studio del 2016 attribuisce all’ultimo antenato comune circa \\({{f}}\\) famiglie di proteine. Che organismo descrivono le loro funzioni?',
    'Le funzioni descrivono un organismo anaerobico, che fissava il diossido di carbonio con la via dell’acetil-CoA, dipendeva dall’idrogeno, usava molti enzimi con ferro, zolfo e nichel e viveva probabilmente ad alta temperatura: un abitante plausibile di un camino idrotermale.',
    choices=[
        ('anaerobico, dipendente dall’idrogeno, ricco di enzimi ferro-zolfo', None),
        ('aerobico, che respirava ossigeno', 'L’ossigeno libero comparve molto più tardi.'),
        ('fotosintetico, con clorofilla', 'Le famiglie indicano un chemioautotrofo.'),
        ('un eucariote con nucleo e mitocondri', 'Gli eucarioti comparvero molto più tardi.'),
        ('un virus privo di metabolismo', 'Le famiglie descrivono un metabolismo completo.'),
    ],
)

m(
    'pb09-termoforesi',
    'pori che concentrano',
    [k('termoforesi')],
    'media',
    80,
    [v('dT', 5, 60)],
    ['abs(dT)'],
    '1',
    '0',
    'Il poro di un camino è attraversato da un gradiente di \\({{dT}}\\ ^\\circ\\mathrm C\\). Quale risposta danno i sostenitori dei camini all’obiezione che in acqua le molecole si diluiscono?',
    'Un gradiente di temperatura in una fessura sottile spinge le molecole verso la parte fredda, per termoforesi e convezione; nel 2007 un gruppo di Monaco mostrò che pori di questo tipo accumulano nucleotidi e piccoli acidi nucleici di molti ordini di grandezza.',
    choices=[
        ('la termoforesi accumula le molecole nella parte fredda dei pori', None),
        ('il calore distrugge le molecole in eccesso', 'Il gradiente concentra le molecole.'),
        ('le molecole evaporano e si condensano altrove', 'Il fenomeno avviene in acqua liquida.'),
        ('i camini sono privi di acqua', 'I pori sono pieni di fluido.'),
        ('la pressione schiaccia le molecole insieme', 'Conta il gradiente di temperatura.'),
    ],
)

m(
    'pb09-encelado',
    'abitabilità',
    [k('abitabilità')],
    'media',
    90,
    [v('G', 30, 150, 5), v('g', 10, 25)],
    ['abs(G)'],
    'G/g',
    'risposta-G/g',
    'Dai gas dei pennacchi di Encelado si stima che la metanogenesi nell’oceano liberi circa \\({{G}}\\ \\mathrm{kJ}\\) per mole di metano. Quante volte supera l’energia minima di \\({{g}}\\ \\mathrm{kJ/mol}\\) che un metanogeno riesce a usare?',
    'Il rapporto è \\({{G}}/{{g}}\\simeq{{risposta|1}}\\). L’energia disponibile rende l’oceano abitabile, cioè capace di sostenere un metanogeno; resta da stabilire se vi sia vita, che va cercata con indicatori diversi.',
    format='\\({{valore|1}}\\)',
    distractors=[
        ('g/G', 'Il rapporto è rovesciato.'),
        ('G-g', 'Si chiede quante volte, cioè un rapporto.'),
        ('G/g/2', 'Il confronto è fra i due valori, senza altri fattori.'),
        ('G/(4*g)', 'L’energia minima si riferisce già a una mole di metano.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('biology-09')
