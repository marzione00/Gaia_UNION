# Banca di chemistry-16 «Termochimica e calorimetria» (2.4.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('chemistry-16')
k = lambda *p: cerca(C, *p)

B = Banca('chemistry-16', 65, 'Chimica', 'base', 'Termochimica e calorimetria · modelli parametrici')
m = B.modello

m(
    'pc16-sistema',
    'sistema e ambiente',
    [k('sistema e ambiente')],
    'base',
    60,
    [v('V', 100, 1000, 50), v('t', 40, 95, 5)],
    ['abs(V)'],
    '1',
    '0',
    'Un thermos ben chiuso contiene \\({{V}}\\ \\mathrm{mL}\\) di tè a \\({{t}}\\ ^\\circ\\mathrm{C}\\), e per qualche ora la temperatura quasi non cambia. Come si classifica, in prima approssimazione, il sistema formato dal tè?',
    'Il tappo impedisce lo scambio di materia e le pareti isolanti quasi annullano quello di calore: in prima approssimazione il sistema è isolato.',
    choices=[
        ('isolato: non scambia né materia né energia', None),
        ('aperto: scambia materia ed energia', 'Il tappo impedisce lo scambio di materia.'),
        ('chiuso: scambia energia ma non materia', 'Le pareti isolanti rendono quasi nullo lo scambio di calore.'),
        ('aperto, perché il tè è un liquido', 'Lo stato fisico non decide il tipo di sistema.'),
        ('isolato, perché il tè è caldo', 'Conta che cosa attraversa le pareti.'),
    ],
)

m(
    'pc16-calore',
    'capacità termica e calore specifico',
    [k('calore specifico')],
    'base',
    80,
    [v('mg', 50, 1000, 50), vs('c', [4.18, 0.90, 0.385, 0.45, 2.44, 0.13]), v('dT', 5, 60, 5)],
    ['abs(mg)'],
    'mg*c*dT/1000',
    'risposta*1000-mg*c*dT',
    'Quanto calore serve per scaldare di \\({{dT}}\\ ^\\circ\\mathrm{C}\\) un campione di \\({{mg}}\\ \\mathrm g\\) con calore specifico \\({{c}}\\ \\mathrm{J/(g\\,K)}\\)?',
    'Il calore vale \\(q=mc\\,\\Delta T={{mg}}\\cdot{{c}}\\cdot{{dT}}\\ \\mathrm J\\simeq{{risposta|2}}\\ \\mathrm{kJ}\\).',
    format='\\({{valore|2}}\\ \\mathrm{kJ}\\)',
    distractors=[
        ('mg*c*dT', 'Quel valore è in joule.'),
        ('mg*dT/c/1000', 'Il calore specifico moltiplica massa e variazione di temperatura.'),
        ('mg*c/1000', 'Manca la variazione di temperatura.'),
        ('mg*c*(dT+273.15)/1000', 'Una variazione di un grado Celsius vale un kelvin.'),
    ],
)

m(
    'pc16-mescolamento',
    'equilibrio termico',
    [k('calore specifico'), k('calore e lavoro')],
    'media',
    110,
    [
        v('m1', 50, 300, 50),
        vs('c1', [0.385, 0.45, 0.90, 0.13]),
        v('T1', 80, 200, 10),
        v('m2', 100, 500, 50),
        v('T2', 10, 25),
    ],
    ['abs(m1)'],
    '(m1*c1*T1+m2*4.18*T2)/(m1*c1+m2*4.18)',
    'risposta*(m1*c1+m2*4.18)-(m1*c1*T1+m2*4.18*T2)',
    'Un blocco metallico di \\({{m1}}\\ \\mathrm g\\), calore specifico \\({{c1}}\\ \\mathrm{J/(g\\,K)}\\), a \\({{T1}}\\ ^\\circ\\mathrm{C}\\) viene immerso in \\({{m2}}\\ \\mathrm g\\) di acqua a \\({{T2}}\\ ^\\circ\\mathrm{C}\\), con calore specifico \\(4{,}18\\). Quale temperatura raggiungono, trascurando le perdite?',
    'Il calore ceduto dal metallo è uguale a quello acquistato dall’acqua: \\(T_f=(m_1c_1T_1+m_2c_2T_2)/(m_1c_1+m_2c_2)\\simeq{{risposta|1}}\\ ^\\circ\\mathrm{C}\\).',
    format='\\({{valore|1}}\\ ^\\circ\\mathrm{C}\\)',
    distractors=[
        ('(T1+T2)/2', 'Le due temperature pesano secondo le capacità termiche.'),
        ('(m1*T1+m2*T2)/(m1+m2)', 'Le masse vanno moltiplicate per i calori specifici.'),
        ('(m1*c1*T2+m2*4.18*T1)/(m1*c1+m2*4.18)', 'Ogni temperatura va con la capacità termica del proprio corpo.'),
        ('T2', 'Il blocco caldo scalda l’acqua.'),
    ],
)

m(
    'pc16-lavoro',
    'lavoro di espansione',
    [k('lavoro di espansione')],
    'media',
    90,
    [v('P', 1, 5), v('dV', 0.5, 10.0, 0.5)],
    ['abs(dV)'],
    '-P*dV*100',
    'risposta+P*dV*100',
    'Un gas si espande di \\({{dV}}\\ \\mathrm L\\) contro una pressione esterna costante di \\({{P}}\\ \\mathrm{bar}\\). Quanto vale il lavoro scambiato dal sistema, con la convenzione per cui è positivo il lavoro ricevuto?',
    'Il lavoro vale \\(w=-P_\\mathrm{est}\\Delta V\\), e \\(1\\ \\mathrm{L\\,bar}=100\\ \\mathrm J\\): \\(w=-{{P}}\\cdot{{dV}}\\cdot100={{risposta}}\\ \\mathrm J\\). In un’espansione il sistema cede energia.',
    format='\\({{valore}}\\ \\mathrm J\\)',
    distractors=[
        ('P*dV*100', 'In un’espansione il sistema compie lavoro sull’ambiente e perde energia: il segno è negativo.'),
        ('-P*dV', 'Un litro per bar vale cento joule.'),
        ('-P*dV*1000', 'Un litro per bar vale cento joule.'),
        ('-P*dV*10', 'Un litro per bar vale cento joule.'),
    ],
)

m(
    'pc16-primo',
    'primo principio',
    [k('primo principio'), k('calore e lavoro')],
    'base',
    80,
    [v('q', 50, 900, 10), v('w', 20, 600, 10)],
    ['abs(q-w)'],
    'q-w',
    'risposta-q+w',
    'Un gas assorbe \\({{q}}\\ \\mathrm J\\) di calore e, espandendosi, compie sull’ambiente un lavoro di \\({{w}}\\ \\mathrm J\\). Di quanto varia la sua energia interna?',
    'Con la convenzione del sistema ciò che entra è positivo: \\(q=+{{q}}\\ \\mathrm J\\), \\(w=-{{w}}\\ \\mathrm J\\), e \\(\\Delta U=q+w={{risposta}}\\ \\mathrm J\\).',
    format='\\({{valore}}\\ \\mathrm J\\)',
    distractors=[
        ('q+w', 'Il lavoro compiuto dal gas sull’ambiente gli sottrae energia.'),
        ('w-q', 'Il calore assorbito aumenta l’energia del gas.'),
        ('-q-w', 'Il calore assorbito è positivo.'),
        ('q', 'Una parte dell’energia ricevuta esce come lavoro.'),
    ],
)

m(
    'pc16-primo-compressione',
    'primo principio',
    [k('primo principio'), k('calore e lavoro')],
    'base',
    80,
    [v('q', 50, 900, 10), v('w', 20, 600, 10)],
    ['abs(q-w)'],
    'w-q',
    'risposta-w+q',
    'Un gas viene compresso: l’ambiente compie su di esso un lavoro di \\({{w}}\\ \\mathrm J\\), e intanto il gas cede all’ambiente \\({{q}}\\ \\mathrm J\\) di calore. Di quanto varia la sua energia interna?',
    'Con la convenzione del sistema: \\(w=+{{w}}\\ \\mathrm J\\), \\(q=-{{q}}\\ \\mathrm J\\), e \\(\\Delta U=q+w={{risposta}}\\ \\mathrm J\\).',
    format='\\({{valore}}\\ \\mathrm J\\)',
    distractors=[
        ('q+w', 'Il calore ceduto sottrae energia al gas.'),
        ('q-w', 'Il lavoro ricevuto aumenta l’energia del gas, il calore ceduto la diminuisce.'),
        ('-q-w', 'Il lavoro ricevuto è positivo.'),
        ('w', 'Una parte dell’energia ricevuta esce come calore.'),
    ],
)

m(
    'pc16-entalpia',
    'entalpia e variazione di entalpia',
    [k('entalpia e variazione')],
    'media',
    100,
    [v('dU', -900, -100, 10), v('dn', -3, 3), v('T', 280, 400, 10)],
    ['abs(dn)'],
    'dU+dn*8.314*T/1000',
    'risposta-dU-dn*8.314*T/1000',
    'Una reazione a \\({{T}}\\ \\mathrm K\\) ha \\(\\Delta U={{dU}}\\ \\mathrm{kJ}\\) e fa variare le moli di gas di \\(\\Delta n_\\mathrm{gas}={{dn}}\\). Quanto vale \\(\\Delta H\\), con \\(R=8{,}314\\ \\mathrm{J/(mol\\,K)}\\)?',
    'Per i gas ideali \\(\\Delta H=\\Delta U+\\Delta n_\\mathrm{gas}RT={{dU}}+({{dn}})\\cdot8{,}314\\cdot{{T}}/1000\\simeq{{risposta|2}}\\ \\mathrm{kJ}\\).',
    format='\\({{valore|2}}\\ \\mathrm{kJ}\\)',
    distractors=[
        ('dU', 'La variazione delle moli di gas cambia il lavoro di espansione.'),
        ('dU-dn*8.314*T/1000', 'Il termine si somma: \\(\\Delta H=\\Delta U+\\Delta n_\\mathrm{gas}RT\\).'),
        ('dU+dn*8.314*T', 'Il prodotto \\(RT\\) è in joule e va portato in kilojoule.'),
        ('dU+dn*8.314*(T-273.15)/1000', 'La temperatura va in kelvin.'),
    ],
)

m(
    'pc16-esotermica',
    'reazioni esotermiche ed endotermiche',
    [k('esotermiche ed endotermiche')],
    'base',
    70,
    [v('dH', 20, 900, 10)],
    ['abs(dH)'],
    '1',
    '0',
    'Una reazione in soluzione ha \\(\\Delta H=-{{dH}}\\ \\mathrm{kJ/mol}\\). Che cosa accade alla soluzione mentre la reazione avviene in un recipiente isolato?',
    'Un \\(\\Delta H\\) negativo indica una reazione esotermica: l’entalpia del sistema chimico diminuisce, il calore passa alla soluzione e la sua temperatura sale.',
    choices=[
        ('si scalda, perché la reazione cede calore', None),
        ('si raffredda, perché la reazione assorbe calore', 'Un ΔH negativo indica che la reazione cede calore.'),
        (
            'resta alla stessa temperatura, perché il recipiente è isolato',
            'Il calore resta dentro il recipiente e scalda la soluzione.',
        ),
        ('si scalda, perché l’entalpia dei prodotti è maggiore', 'I prodotti hanno entalpia minore dei reagenti.'),
        ('congela', 'La reazione cede calore alla soluzione.'),
    ],
)

m(
    'pc16-tazza',
    'calorimetro a pressione costante',
    [k('pressione costante')],
    'media',
    120,
    [v('ms', 50, 200, 10), v('dT', -10.0, 10.0, 0.5), v('n', 0.05, 0.5, 0.05)],
    ['abs(dT)'],
    '-ms*4.18*dT/n/1000',
    'risposta*n*1000+ms*4.18*dT',
    'In un calorimetro a tazza \\({{n}}\\ \\mathrm{mol}\\) di un sale si sciolgono in acqua, e i \\({{ms}}\\ \\mathrm g\\) di soluzione, con calore specifico \\(4{,}18\\ \\mathrm{J/(g\\,K)}\\), cambiano temperatura di \\({{dT}}\\ ^\\circ\\mathrm{C}\\). Quanto vale l’entalpia di soluzione per mole di sale, trascurando la capacità termica del calorimetro?',
    'Il calore della dissoluzione è l’opposto di quello acquistato dalla soluzione: \\(q=-{{ms}}\\cdot4{,}18\\cdot({{dT}})\\ \\mathrm J\\), che diviso per le moli dà \\({{risposta|1}}\\ \\mathrm{kJ/mol}\\).',
    format='\\({{valore|1}}\\ \\mathrm{kJ/mol}\\)',
    distractors=[
        ('ms*4.18*dT/n/1000', 'Se la soluzione si scalda, la dissoluzione ha ceduto calore: il segno si inverte.'),
        ('-ms*4.18*dT/1000', 'Il calore va diviso per le moli di sale.'),
        ('-ms*4.18*dT*n/1000', 'Il calore va diviso per le moli di sale.'),
        ('-ms*dT/n/1000', 'Manca il calore specifico della soluzione.'),
    ],
)

m(
    'pc16-bomba',
    'bomba calorimetrica',
    [k('bomba calorimetrica')],
    'media',
    110,
    [
        v('Cc', 5.0, 12.0, 0.1),
        v('dT', 1.0, 5.0, 0.05),
        v('mg', 0.2, 1.5, 0.05),
        vs('M', [46.07, 32.04, 180.16, 122.12, 16.04, 58.08]),
    ],
    ['abs(mg)'],
    '-Cc*dT/(mg/M)',
    'risposta*mg/M+Cc*dT',
    'In una bomba calorimetrica, di capacità termica \\({{Cc}}\\ \\mathrm{kJ/K}\\), brucia \\({{mg}}\\ \\mathrm g\\) di una sostanza di massa molare \\({{M}}\\ \\mathrm{g/mol}\\), e la temperatura sale di \\({{dT}}\\ \\mathrm K\\). Quanto vale \\(\\Delta U\\) di combustione per mole?',
    'A volume costante il calore misurato è \\(\\Delta U\\): \\(q=-{{Cc}}\\cdot{{dT}}\\ \\mathrm{kJ}\\) per \\({{mg}}/{{M}}\\) moli, cioè \\({{risposta|0}}\\ \\mathrm{kJ/mol}\\).',
    format='\\({{valore|0}}\\ \\mathrm{kJ/mol}\\)',
    distractors=[
        ('Cc*dT/(mg/M)', 'La combustione cede calore alla bomba: il segno è negativo.'),
        ('-Cc*dT', 'Quello è il calore del campione; va riferito a una mole.'),
        ('-Cc*dT/mg', 'Quello è il valore per grammo.'),
        ('-Cc*dT*M', 'Il calore si divide per le moli bruciate, cioè per la massa divisa per la massa molare.'),
    ],
)

m(
    'pc16-hess',
    'legge di Hess',
    [k('legge di Hess')],
    'media',
    110,
    [v('H1', -500, 300, 10), v('H2', -500, 300, 10), vs('a', [2, 3]), vs('b', [-2, -1])],
    ['abs(H1)', 'abs(H2)'],
    'a*H1+b*H2',
    'risposta-a*H1-b*H2',
    'La reazione cercata si ottiene sommando la reazione 1, con \\(\\Delta H_1={{H1}}\\ \\mathrm{kJ}\\), moltiplicata per \\({{a}}\\), e la reazione 2, con \\(\\Delta H_2={{H2}}\\ \\mathrm{kJ}\\), moltiplicata per \\({{b}}\\) (un fattore negativo significa che va scritta al contrario). Quanto vale il suo \\(\\Delta H\\)?',
    'Per la legge di Hess le entalpie si combinano come le equazioni: \\({{a}}\\cdot({{H1}})+({{b}})\\cdot({{H2}})={{risposta}}\\ \\mathrm{kJ}\\).',
    format='\\({{valore}}\\ \\mathrm{kJ}\\)',
    distractors=[
        ('H1+H2', 'Ogni entalpia va moltiplicata per il suo fattore, con il segno.'),
        ('a*H1+abs(b)*H2', 'Una reazione scritta al contrario cambia segno all’entalpia.'),
        ('a*H1', 'Anche la reazione 2 entra nella somma.'),
        ('H1+b*H2', 'Anche la reazione 1 va moltiplicata per il suo fattore.'),
    ],
)

m(
    'pc16-formazione',
    'entalpie standard di formazione',
    [k('entalpie standard di formazione')],
    'media',
    120,
    [v('fA', -300, 100, 10), v('fC', -500, -50, 10), v('fD', -300, -50, 10)],
    ['abs(fA)'],
    'fC+2*fD-fA',
    'risposta-fC-2*fD+fA',
    'Per la reazione \\(\\mathrm A+2\\,\\mathrm{O_2}\\to\\mathrm C+2\\,\\mathrm D\\) le entalpie standard di formazione valgono \\({{fA}}\\) per A, \\({{fC}}\\) per C e \\({{fD}}\\ \\mathrm{kJ/mol}\\) per D. Quanto vale \\(\\Delta_\\mathrm rH^\\circ\\)?',
    'Si sommano le entalpie di formazione dei prodotti, ciascuna per il suo coefficiente, e si tolgono quelle dei reagenti; quella dell’ossigeno, elemento nel suo stato standard, è zero: \\({{fC}}+2\\cdot({{fD}})-({{fA}})={{risposta}}\\ \\mathrm{kJ}\\).',
    format='\\({{valore}}\\ \\mathrm{kJ}\\)',
    distractors=[
        ('fC+fD-fA', 'Il prodotto D ha coefficiente due.'),
        ('fA-fC-2*fD', 'L’ordine è prodotti meno reagenti.'),
        ('fC+2*fD+fA', 'Le entalpie dei reagenti si sottraggono.'),
        ('fC+2*fD', 'Anche il reagente A ha la sua entalpia di formazione.'),
    ],
)

m(
    'pc16-legami',
    'entalpie di legame',
    [k('entalpie di legame')],
    'media',
    110,
    [v('nr', 1, 4), v('Er', 150, 500, 10), v('nf', 1, 4), v('Ef', 150, 500, 10)],
    ['abs(nr*Er-nf*Ef)', 'abs(nr-nf)+abs(Er-Ef)'],
    'nr*Er-nf*Ef',
    'risposta-nr*Er+nf*Ef',
    'In una reazione in fase gassosa si rompono legami da \\({{Er}}\\ \\mathrm{kJ/mol}\\), in numero di \\({{nr}}\\), e se ne formano da \\({{Ef}}\\ \\mathrm{kJ/mol}\\), in numero di \\({{nf}}\\). Quanto vale la stima di \\(\\Delta_\\mathrm rH\\) dalle entalpie di legame?',
    'Rompere legami costa energia, formarli ne libera: \\(\\Delta_\\mathrm rH\\simeq{{nr}}\\cdot{{Er}}-{{nf}}\\cdot{{Ef}}={{risposta}}\\ \\mathrm{kJ}\\).',
    format='\\({{valore}}\\ \\mathrm{kJ}\\)',
    distractors=[
        ('nf*Ef-nr*Er', 'Il segno è invertito: i legami rotti costano energia.'),
        ('Er-Ef', 'Ogni energia va moltiplicata per il numero di legami.'),
        ('nr*Er+nf*Ef', 'La formazione dei legami libera energia.'),
        ('nr*Er', 'Anche i legami formati entrano nel bilancio.'),
    ],
)

DH = '(890*E0+1367*E1+2220*E2+2878*E3+5470*E4+726*E5+286*E6)'
MM = '(16.04*E0+46.07*E1+44.10*E2+58.12*E3+114.23*E4+32.04*E5+2.016*E6)'
for _i in range(7):
    DH = DH.replace(f'E{_i}', f'(1-min(1,abs(i-{_i})))')
    MM = MM.replace(f'E{_i}', f'(1-min(1,abs(i-{_i})))')
m(
    'pc16-combustibile',
    'potere calorifico',
    [k('potere calorifico')],
    'base',
    90,
    [v('i', 0, 6), v('mg', 1, 50)],
    ['abs(mg)'],
    f'mg*{DH}/{MM}',
    f'risposta*{MM}-mg*{DH}',
    'Un combustibile ha entalpia di combustione di \\(-'
    + '{{'
    + DH
    + '}}'
    + '\\ \\mathrm{kJ/mol}\\) e massa molare \\('
    + '{{'
    + MM
    + '}}'
    + '\\ \\mathrm{g/mol}\\). Quanto calore libera la combustione completa di \\({{mg}}\\ \\mathrm g\\)?',
    'Il potere calorifico è \\('
    + '{{'
    + f'{DH}/{MM}|2'
    + '}}'
    + '\\ \\mathrm{kJ/g}\\), il calore per mole diviso per la massa molare; per \\({{mg}}\\ \\mathrm g\\) il calore è \\({{risposta|1}}\\ \\mathrm{kJ}\\).',
    format='\\({{valore|1}}\\ \\mathrm{kJ}\\)',
    distractors=[
        (f'mg*{DH}', 'L’entalpia è per mole: servono le moli bruciate.'),
        (f'{DH}/{MM}', 'Quello è il calore per grammo; va moltiplicato per la massa.'),
        (f'mg*{MM}/{DH}', 'Il potere calorifico è il calore per mole diviso per la massa molare.'),
        (f'mg*{DH}/{MM}/1000', 'Il risultato è già in kilojoule.'),
    ],
)

m(
    'pc16-acqua-vapore',
    'entalpia dei cambiamenti di stato',
    [k('cambiamenti di stato')],
    'media',
    100,
    [v('dH', -3000, -200, 10), v('nw', 1, 6)],
    ['abs(dH)'],
    'dH+nw*44.0',
    'risposta-dH-nw*44.0',
    'Una combustione produce \\({{nw}}\\ \\mathrm{mol}\\) di acqua per mole di combustibile, e con acqua liquida ha \\(\\Delta H={{dH}}\\ \\mathrm{kJ/mol}\\). Quanto vale se l’acqua resta vapore, sapendo che la vaporizzazione dell’acqua a \\(25\\ ^\\circ\\mathrm{C}\\) richiede \\(44{,}0\\ \\mathrm{kJ/mol}\\)?',
    'Producendo vapore invece di liquido il calore di condensazione resta nel vapore: \\({{dH}}+{{nw}}\\cdot44{,}0={{risposta}}\\ \\mathrm{kJ/mol}\\), meno calore liberato.',
    format='\\({{valore}}\\ \\mathrm{kJ/mol}\\)',
    distractors=[
        ('dH-nw*44.0', 'Con acqua vapore la reazione libera meno calore.'),
        ('dH+44.0', 'Si vaporizzano tutte le moli di acqua prodotte.'),
        ('dH', 'Lo stato dell’acqua cambia il calore liberato.'),
        ('dH+2*nw*44.0', 'Ogni mole di acqua vaporizzata trattiene 44,0 kJ, una volta.'),
    ],
)

m(
    'pc16-ordini',
    'ordini di grandezza',
    [k('ordini di grandezza'), k('potere calorifico')],
    'media',
    90,
    [vs('pc', [10, 20, 30, 45, 50, 55, 120, 142]), vs('mg', [0.001, 0.01, 0.1, 1, 10, 100, 1000])],
    ['abs(pc)'],
    'floor(log10(pc*1000*mg*1000))',
    'risposta-floor(log10(pc*1000*mg*1000))',
    'Un combustibile ha potere calorifico di \\({{pc}}\\ \\mathrm{kJ/g}\\). Qual è l’ordine di grandezza, in joule, del calore liberato bruciando \\({{mg}}\\ \\mathrm{kg}\\)?',
    'Si passa ai grammi e ai joule: \\({{pc}}\\cdot10^3\\cdot{{mg}}\\cdot10^3\\ \\mathrm J\\), dell’ordine di \\(10^{{{risposta}}}\\ \\mathrm J\\).',
    format='\\(10^{{{valore}}}\\ \\mathrm J\\)',
    distractors=[
        ('floor(log10(pc*1000*mg*1000))-3', 'I chilogrammi vanno portati in grammi.'),
        ('floor(log10(pc*1000*mg*1000))+3', 'Il potere calorifico è riferito al grammo.'),
        ('floor(log10(pc*1000*mg*1000))-1', 'Il conto va rifatto con i dati.'),
        ('floor(log10(pc*1000*mg*1000))+1', 'Il conto va rifatto con i dati.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('chemistry-16')
