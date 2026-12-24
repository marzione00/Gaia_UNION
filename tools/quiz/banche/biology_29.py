# Banca di biology-29 «Encelado e i suoi pennacchi» (2.6.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('biology-29')
k = lambda *p: cerca(C, *p)
B = Banca('biology-29', 103, 'Biologia', 'base', 'Encelado e i suoi pennacchi · modelli parametrici')
m = B.modello


def sci(x, d=2):
    return '{{' + f'{x}/pow(10,floor(log10({x})))|{d}' + '}}\\cdot10^{' + '{{' + f'floor(log10({x}))' + '}}' + '}'


VF = 'R*1000*sqrt(8*pi*6.674e-11*rho/3)'

m(
    'pb29-fuga',
    'la velocità di fuga',
    [k('velocità di fuga')],
    'media',
    100,
    [v('R', 100, 2700, 50), v('rho', 1000, 3500, 50)],
    ['abs(R)'],
    VF,
    'risposta-' + VF,
    'Un satellite ha raggio \\({{R}}\\ \\mathrm{km}\\) e densità media \\({{rho}}\\ \\mathrm{kg/m^3}\\). Quale velocità di fuga ha, con \\(v_f=R\\sqrt{8\\pi G\\rho/3}\\) e \\(G=6{,}674\\cdot10^{-11}\\ \\mathrm{N\\,m^2/kg^2}\\)?',
    'Si ha \\(v_f\\simeq{{risposta|0}}\\ \\mathrm{m/s}\\). A densità fissata la velocità di fuga è proporzionale al raggio: per Encelado è circa 239 m/s, per Europa circa 2 km/s.',
    format='\\({{valore|0}}\\ \\mathrm{m/s}\\)',
    distractors=[
        (VF + '/sqrt(2)', 'Quella è la velocità orbitale vicino alla superficie.'),
        ('R*1000*sqrt(8*pi*6.674e-11*rho)', 'Nella formula compare il fattore 1/3.'),
        ('R*1000*sqrt(2*pi*6.674e-11*rho/3)', 'Nella formula compare \\(8\\pi\\).'),
        (VF + '*sqrt(2)', 'La formula dà direttamente la velocità di fuga.'),
    ],
)

m(
    'pb29-massa',
    'fuga da massa e raggio',
    [k('velocità di fuga')],
    'media',
    90,
    [v('M', 0.5, 9.5, 0.5), v('R', 150, 600, 10)],
    ['abs(M)'],
    'sqrt(2*6.674e-11*M*1e20/(R*1000))',
    'risposta-sqrt(2*6.674e-11*M*1e20/(R*1000))',
    'Una luna ghiacciata ha massa \\({{M|1}}\\cdot10^{20}\\ \\mathrm{kg}\\) e raggio \\({{R}}\\ \\mathrm{km}\\). Quale velocità di fuga ha, con \\(v_f=\\sqrt{2GM/R}\\)?',
    'Si ha \\(v_f=\\sqrt{2\\cdot6{,}674\\cdot10^{-11}\\cdot{{M|1}}\\cdot10^{20}/({{R}}\\cdot10^3)}\\simeq{{risposta|0}}\\ \\mathrm{m/s}\\). Un corpo così piccolo trattiene a fatica ciò che espelle.',
    format='\\({{valore|0}}\\ \\mathrm{m/s}\\)',
    distractors=[
        ('sqrt(6.674e-11*M*1e20/(R*1000))', 'Quella è la velocità orbitale; per sfuggire serve il fattore 2.'),
        ('sqrt(2*6.674e-11*M*1e20/R)', 'Il raggio va in metri.'),
        ('2*6.674e-11*M*1e20/(R*1000)', 'Serve la radice quadrata.'),
        ('sqrt(2*6.674e-11*M*1e20/(R*1000))/2', 'La velocità di fuga è \\(\\sqrt{2GM/R}\\).'),
    ],
)

m(
    'pb29-orbitale',
    'fuga e orbita',
    [k('velocità orbitale'), k('velocità di fuga')],
    'base',
    70,
    [v('vf', 100, 3000, 20)],
    ['abs(vf)'],
    'vf/sqrt(2)',
    'risposta-vf/sqrt(2)',
    'Un satellite ha velocità di fuga \\({{vf}}\\ \\mathrm{m/s}\\). Quale velocità serve per un’orbita circolare radente la superficie?',
    'La velocità orbitale vicino alla superficie è \\(\\sqrt{GM/R}\\), minore di quella di fuga di un fattore \\(\\sqrt2\\): \\({{vf}}/\\sqrt2\\simeq{{risposta|0}}\\ \\mathrm{m/s}\\). Per Encelado è circa 169 m/s.',
    format='\\({{valore|0}}\\ \\mathrm{m/s}\\)',
    distractors=[
        ('vf*sqrt(2)', 'Per restare in orbita basta meno della velocità di fuga.'),
        ('vf/2', 'Il fattore è \\(\\sqrt2\\).'),
        ('vf', 'Le due velocità differiscono di un fattore \\(\\sqrt2\\).'),
        ('vf/4', 'Il fattore è \\(\\sqrt2\\).'),
    ],
)

m(
    'pb29-scala',
    'stimare senza rifare il conto',
    [k('velocità di fuga')],
    'media',
    90,
    [v('R', 100, 800, 10), v('rho', 900, 2500, 50)],
    ['max(0,abs(R/252.1-1)-0.15)', 'max(0,abs(rho/1610-1)-0.1)'],
    '239*(R/252.1)*sqrt(rho/1610)',
    'risposta-239*(R/252.1)*sqrt(rho/1610)',
    'Encelado, con raggio 252,1 km e densità 1610 kg/m³, ha velocità di fuga di 239 m/s. Quale velocità di fuga ha un satellite di raggio \\({{R}}\\ \\mathrm{km}\\) e densità \\({{rho}}\\ \\mathrm{kg/m^3}\\)?',
    'La velocità di fuga è proporzionale a \\(R\\sqrt\\rho\\): \\(239\\cdot({{R}}/252{,}1)\\cdot\\sqrt{ {{rho}}/1610}\\simeq{{risposta|0}}\\ \\mathrm{m/s}\\).',
    format='\\({{valore|0}}\\ \\mathrm{m/s}\\)',
    distractors=[
        ('239*(R/252.1)*(rho/1610)', 'La densità entra sotto radice.'),
        ('239*sqrt(R/252.1*rho/1610)', 'Il raggio entra in modo lineare.'),
        ('239*(R/252.1)', 'Conta anche la densità.'),
        ('239*sqrt(rho/1610)*(252.1/R)', 'Un satellite più grande ha velocità di fuga maggiore.'),
    ],
)

m(
    'pb29-vapore',
    'il vapore di un anno',
    [k('pennacchio'), k('criovulcanismo')],
    'base',
    80,
    [v('Q', 100, 400, 10), v('a', 1, 10)],
    ['abs(Q)'],
    'Q*3.156e7*a/1000',
    'risposta-Q*3.156e7*a/1000',
    'I pennacchi di una luna espellono \\({{Q}}\\) kg di vapore al secondo. Quante tonnellate d’acqua espellono in \\({{a}}\\) anni, con \\(3{,}156\\cdot10^7\\ \\mathrm s\\) per anno?',
    'Si ha \\({{Q}}\\cdot3{,}156\\cdot10^7\\cdot{{a}}\\ \\mathrm{kg}\\simeq'
    + sci('risposta')
    + '\\ \\mathrm t\\). Per Encelado, circa sei milioni di tonnellate all’anno: poco rispetto all’oceano.',
    format='\\(' + sci('valore') + '\\ \\mathrm t\\)',
    distractors=[
        ('Q*3.156e7*a', 'Quel valore è in chilogrammi.'),
        ('Q*86400*a/1000', 'Un anno contiene \\(3{,}156\\cdot10^7\\ \\mathrm s\\).'),
        ('Q*3.156e7/1000', 'Va moltiplicato per il numero di anni.'),
        ('Q*3600*a/1000', 'Un anno contiene \\(3{,}156\\cdot10^7\\ \\mathrm s\\).'),
    ],
)

m(
    'pb29-polo',
    'il calore del polo sud',
    [k('strisce di tigre'), k('riscaldamento mareale')],
    'alta',
    110,
    [v('phi', 40, 75), v('P', 5, 30)],
    ['abs(P)'],
    'P*1e9/((1-sin(phi*pi/180))/2*4*pi*pow(252.1e3,2))',
    'risposta-P*1e9/((1-sin(phi*pi/180))/2*4*pi*pow(252.1e3,2))',
    'La regione di Encelado a sud di \\({{phi}}^\\circ\\) di latitudine copre la frazione \\((1-\\sin\\varphi)/2\\) di una sfera di 252,1 km di raggio, ed emette \\({{P}}\\) GW. Quale flusso medio di calore esce, in W/m²?',
    'L’area è \\({{(1-sin(phi*pi/180))/2|3}}\\cdot4\\pi(252{,}1\\cdot10^3)^2\\simeq'
    + sci('(1-sin(phi*pi/180))/2*4*pi*pow(252.1e3,2)')
    + '\\ \\mathrm{m^2}\\), e il flusso \\('
    + sci('risposta')
    + '\\ \\mathrm{W/m^2}\\): con 16 GW e 55°, circa 0,22 W/m², più del doppio della media terrestre.',
    format='\\(' + sci('valore') + '\\ \\mathrm{W/m^2}\\)',
    distractors=[
        ('P*1e9/(4*pi*pow(252.1e3,2))', 'Il calore esce dalla sola regione polare.'),
        (
            'P*1e9/((1+sin(phi*pi/180))/2*4*pi*pow(252.1e3,2))',
            'La calotta a sud di \\(\\varphi\\) ha frazione \\((1-\\sin\\varphi)/2\\).',
        ),
        ('P*1e9/((1-sin(phi*pi/180))/2*pi*pow(252.1e3,2))', 'La superficie della sfera è \\(4\\pi R^2\\).'),
        ('P*1e6/((1-sin(phi*pi/180))/2*4*pi*pow(252.1e3,2))', 'Un gigawatt vale \\(10^9\\ \\mathrm W\\).'),
    ],
)

m(
    'pb29-sublimare',
    'quanto calore porta il vapore',
    [k('criovulcanismo')],
    'media',
    90,
    [v('Q', 100, 400, 10), v('P', 8, 30)],
    ['abs(Q)'],
    'Q*2.83e6/(P*1e9)*100',
    'risposta-Q*2.83e6/(P*1e9)*100',
    'Sublimare un kilogrammo di ghiaccio richiede 2,83 MJ. Quale percentuale dei \\({{P}}\\) GW emessi dalla regione polare serve a produrre \\({{Q}}\\) kg di vapore al secondo?',
    'Servono \\({{Q}}\\cdot2{,}83\\cdot10^6\\ \\mathrm W\\simeq{{Q*2.83e6/1e9|2}}\\ \\mathrm{GW}\\), cioè il \\({{risposta|1}}\\%\\) circa. Il resto del calore esce come radiazione infrarossa.',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('Q*2.83e6/(P*1e6)*100', 'Un gigawatt vale \\(10^9\\ \\mathrm W\\).'),
        ('Q*2.26e6/(P*1e9)*100', 'Il ghiaccio sublima: servono 2,83 MJ/kg.'),
        ('P*1e9/(Q*2.83e6)', 'La percentuale è la potenza del vapore divisa per quella totale.'),
        ('Q*2.83e6/(P*1e9)*1000', 'Va espressa in percentuale, cioè in centesimi.'),
    ],
)

m(
    'pb29-evaporare',
    'sfuggire costa poco',
    [k('velocità di fuga')],
    'media',
    90,
    [v('vf', 100, 2500, 50)],
    ['abs(vf)'],
    'vf*vf/2/2.83e6*100',
    'risposta-vf*vf/2/2.83e6*100',
    'Un corpo ha velocità di fuga \\({{vf}}\\ \\mathrm{m/s}\\). Quale percentuale del calore di sublimazione del ghiaccio, 2,83 MJ/kg, è l’energia cinetica per kilogrammo, \\(v_f^2/2\\), necessaria a sfuggire?',
    'Si ha \\(v_f^2/2={{vf*vf/2|0}}\\ \\mathrm{J/kg}\\), cioè il \\({{risposta|2}}\\%\\) del calore di sublimazione. Su Encelado è molto più costoso far evaporare l’acqua che lanciarla nello spazio.',
    format='\\({{valore|2}}\\%\\)',
    distractors=[
        ('vf*vf/2.83e6*100', 'L’energia cinetica è \\(v^2/2\\).'),
        ('vf*vf/2/2.26e6*100', 'Il ghiaccio sublima: servono 2,83 MJ/kg.'),
        ('vf*vf/2/2.83e3*100', 'Un megajoule vale \\(10^6\\ \\mathrm J\\).'),
        ('vf*vf/2/2.83e6*1000', 'Va espressa in percentuale, cioè in centesimi.'),
    ],
)

m(
    'pb29-molecole',
    'molecole veloci',
    [k('pennacchio')],
    'media',
    90,
    [v('T', 180, 300, 5), vs('Mm', [0.002, 0.016, 0.018, 0.028, 0.044])],
    ['abs(T)'],
    'sqrt(3*8.314*T/Mm)',
    'risposta-sqrt(3*8.314*T/Mm)',
    'Quale velocità quadratica media, \\(\\sqrt{3RT/M}\\), hanno le molecole di un gas di massa molare \\({{Mm}}\\ \\mathrm{kg/mol}\\) a \\({{T}}\\ \\mathrm K\\)?',
    'Si ha \\(\\sqrt{3\\cdot8{,}314\\cdot{{T}}/{{Mm}}}\\simeq{{risposta|0}}\\ \\mathrm{m/s}\\). Per il vapore a 273 K, circa 615 m/s: più del doppio della velocità di fuga di Encelado.',
    format='\\({{valore|0}}\\ \\mathrm{m/s}\\)',
    distractors=[
        ('sqrt(8.314*T/Mm)', 'Sotto radice compare il fattore 3.'),
        ('sqrt(3*8.314*T/(Mm*1000))', 'La massa molare è già in kilogrammi per mole.'),
        ('sqrt(3*8.314*T*Mm)', 'La massa molare sta al denominatore.'),
        ('sqrt(3*8.314*T/Mm)/2', 'La velocità quadratica media è \\(\\sqrt{3RT/M}\\).'),
    ],
)

m(
    'pb29-idrogeno',
    'quanto idrogeno nel vapore',
    [k('spettrometria di massa')],
    'media',
    90,
    [v('x', 0.004, 0.014, 0.0005)],
    ['abs(x)'],
    '1000*x*2/((1-x)*18+x*2)',
    'risposta-1000*x*2/((1-x)*18+x*2)',
    'Lo spettrometro di massa misura nel vapore di un pennacchio una frazione molare di idrogeno molecolare \\({{1000*x|1}}\\) per mille. Quale frazione in massa ha, in parti per mille, considerando il resto acqua?',
    'Si ha \\(2x/[18(1-x)+2x]\\simeq{{risposta|3}}\\) per mille: l’idrogeno è leggerissimo, e la sua frazione in massa è circa nove volte minore di quella in moli.',
    format='\\({{valore|3}}\\) ‰',
    distractors=[
        ('1000*x', 'Quella è la frazione molare.'),
        ('1000*x*9', 'L’idrogeno è più leggero dell’acqua.'),
        ('1000*x*2', 'Va divisa per la massa media della miscela.'),
        ('1000*x/2', 'Conta il rapporto fra le masse molari, 2 e 18.'),
    ],
)

m(
    'pb29-potenza',
    'energia per i metanogeni',
    [k('metanogenesi'), k('energia libera di reazione')],
    'media',
    100,
    [v('n', 1.0, 9.0, 0.5), v('dG', 50, 120, 5)],
    ['abs(n)'],
    'n*1e9/4*dG*1000/3.156e7/1e6',
    'risposta-n*1e9/4*dG*1000/3.156e7/1e6',
    'Ogni anno \\({{n|1}}\\cdot10^9\\) moli di idrogeno potrebbero essere consumate nell’oceano dai metanogeni, con \\(\\mathrm{CO_2}+4\\,\\mathrm{H_2}\\rightarrow\\mathrm{CH_4}+2\\,\\mathrm{H_2O}\\) e \\({{dG}}\\) kJ per mole di metano. Quale potenza media, in megawatt, sarebbe disponibile?',
    'Le moli di metano sono un quarto di quelle di idrogeno, \\({{n/4|3}}\\cdot10^9\\); l’energia annua \\('
    + sci('n*1e9/4*dG*1000')
    + '\\ \\mathrm J\\), divisa per \\(3{,}156\\cdot10^7\\ \\mathrm s\\), dà circa \\({{risposta|2}}\\ \\mathrm{MW}\\): poco rispetto al calore della luna, abbastanza per una piccola biomassa.',
    format='\\({{valore|2}}\\ \\mathrm{MW}\\)',
    distractors=[
        ('n*1e9*dG*1000/3.156e7/1e6', 'Ogni mole di metano richiede quattro moli di idrogeno.'),
        ('n*1e9/4*dG/3.156e7/1e6*1000*1000', 'L’energia è in kilojoule, e il risultato in megawatt.'),
        ('n*1e9*4*dG*1000/3.156e7/1e6', 'Le moli di metano sono un quarto di quelle di idrogeno.'),
        ('n*1e9/4*dG*1000/86400/1e6', 'La quantità è annuale.'),
    ],
)

m(
    'pb29-deltag',
    'energia libera fuori dallo stato standard',
    [k('quoziente di reazione'), k('energia libera di reazione')],
    'alta',
    120,
    [v('g0', -150, -120, 2), v('T', 273, 373, 10), v('q', 5, 20)],
    ['abs(q)'],
    'g0+8.314e-3*T*q*ln(10)',
    'risposta-g0-8.314e-3*T*q*ln(10)',
    'Per la metanogenesi in un oceano a \\({{T}}\\ \\mathrm K\\) si ha \\(\\Delta G^\\circ={{g0}}\\ \\mathrm{kJ/mol}\\) e un quoziente di reazione \\(Q=10^{ {{q}} }\\). Quanto vale \\(\\Delta G=\\Delta G^\\circ+RT\\ln Q\\)?',
    'Si ha \\(RT\\ln Q=8{,}314\\cdot10^{-3}\\cdot{{T}}\\cdot{{q}}\\cdot2{,}303\\simeq{{8.314e-3*T*q*ln(10)|1}}\\ \\mathrm{kJ/mol}\\), e \\(\\Delta G\\simeq{{risposta|1}}\\ \\mathrm{kJ/mol}\\). Un valore negativo indica energia disponibile per i metanogeni.',
    format='\\({{valore|1}}\\ \\mathrm{kJ/mol}\\)',
    distractors=[
        ('g0-8.314e-3*T*q*ln(10)', 'Un quoziente grande riduce l’energia disponibile.'),
        ('g0+8.314e-3*T*q', 'Va usato \\(\\ln Q=q\\ln10\\).'),
        ('g0', 'Le concentrazioni reali spostano il valore standard.'),
        ('g0+8.314*T*q*ln(10)', '\\(R\\) va espressa in kilojoule, come \\(\\Delta G^\\circ\\).'),
    ],
    avanzato=True,
)

m(
    'pb29-svuotare',
    'svuotare l’oceano',
    [k('oceano globale')],
    'media',
    100,
    [v('r1', 220, 245), v('r2', 180, 200), v('Q', 100, 400, 10)],
    ['abs(Q)'],
    '4/3*pi*(pow(r1,3)-pow(r2,3))*1e9*1000/Q/3.156e7',
    'risposta/(4/3*pi*(pow(r1,3)-pow(r2,3))*1e9*1000/Q/3.156e7)-1',
    'Un oceano globale sta fra i raggi \\({{r2}}\\) e \\({{r1}}\\ \\mathrm{km}\\), con densità 1000 kg/m³. In quanti anni i pennacchi, con \\({{Q}}\\) kg/s, lo svuoterebbero senza ricambio?',
    'Il volume è \\(\\frac43\\pi(r_1^3-r_2^3)\\simeq'
    + sci('4/3*pi*(pow(r1,3)-pow(r2,3))')
    + '\\ \\mathrm{km^3}\\), la massa \\('
    + sci('4/3*pi*(pow(r1,3)-pow(r2,3))*1e12')
    + '\\ \\mathrm{kg}\\); il tempo è circa \\('
    + sci('risposta')
    + '\\) anni. I pennacchi sono una perdita piccola anche su tempi geologici.',
    format='\\(' + sci('valore') + '\\) anni',
    distractors=[
        ('4/3*pi*(pow(r1,3)-pow(r2,3))*1e9*1000/Q', 'Quel valore è in secondi.'),
        ('4/3*pi*(pow(r1,3)-pow(r2,3))*1e9/Q/3.156e7', 'Il volume va moltiplicato per la densità.'),
        ('4/3*pi*pow(r1,3)*1e9*1000/Q/3.156e7', 'Va sottratto il nucleo roccioso.'),
        ('4/3*pi*(pow(r1,3)-pow(r2,3))*1000/Q/3.156e7', 'Un km³ contiene \\(10^9\\ \\mathrm{m^3}\\).'),
    ],
)

m(
    'pb29-nucleo',
    'un nucleo poroso',
    [k('inerzia')],
    'alta',
    110,
    [v('rc', 170, 210)],
    [
        'max(0,abs((1.080e20-1000*4/3*pi*pow(252.1e3,3))/(4/3*pi*pow(rc*1e3,3))-1610)-50)',
        'max(0,abs(1.080e20/(4/3*pi*pow(rc*1e3,3))-3000)-60)',
    ],
    '(1.080e20-1000*4/3*pi*(pow(252.1e3,3)-pow(rc*1e3,3)))/(4/3*pi*pow(rc*1e3,3))',
    'risposta-(1.080e20-1000*4/3*pi*(pow(252.1e3,3)-pow(rc*1e3,3)))/(4/3*pi*pow(rc*1e3,3))',
    'Encelado, di massa \\(1{,}080\\cdot10^{20}\\ \\mathrm{kg}\\) e raggio 252,1 km, si modella come un nucleo di raggio \\({{rc}}\\ \\mathrm{km}\\) sotto uno strato d’acqua e ghiaccio di densità 1000 kg/m³. Quale densità ha il nucleo?',
    'Lo strato d’acqua ha massa \\('
    + sci('1000*4/3*pi*(pow(252.1e3,3)-pow(rc*1e3,3))')
    + '\\ \\mathrm{kg}\\); al nucleo resta il resto, e la densità è circa \\({{risposta|0}}\\ \\mathrm{kg/m^3}\\). Valori sotto i 3000 kg/m³ delle rocce compatte indicano un nucleo poroso, impregnato d’acqua, come suggeriscono gravità e momento d’inerzia.',
    format='\\({{valore|0}}\\ \\mathrm{kg/m^3}\\)',
    distractors=[
        ('1.080e20/(4/3*pi*pow(252.1e3,3))', 'Quella è la densità media della luna.'),
        ('1.080e20/(4/3*pi*pow(rc*1e3,3))', 'Va sottratta la massa dello strato d’acqua.'),
        (
            '(1.080e20-1000*4/3*pi*pow(252.1e3,3))/(4/3*pi*pow(rc*1e3,3))',
            'Lo strato d’acqua è il guscio esterno al nucleo.',
        ),
        ('3000', 'La densità segue dai dati, e quella delle rocce compatte è un confronto.'),
    ],
    avanzato=True,
)

m(
    'pb29-criovulcanismo',
    'vulcani di ghiaccio',
    [k('criovulcanismo')],
    'base',
    70,
    [v('T', 150, 220, 3)],
    ['abs(T)'],
    '1',
    '0',
    'Da fratture a circa \\({{T}}\\ \\mathrm K\\) escono getti di vapore e granelli di ghiaccio salato. Come si chiama questa attività?',
    'È criovulcanismo: l’espulsione di acqua, vapore o ghiaccio da un corpo ghiacciato. Il materiale è acqua dell’oceano, a poche centinaia di kelvin al massimo, ben diverso dalla roccia fusa dei vulcani terrestri.',
    choices=[
        ('criovulcanismo', None),
        ('vulcanismo di roccia fusa', 'Il materiale è acqua, molto più fredda della lava.'),
        ('sublimazione di anidride carbonica', 'I getti sono di vapore acqueo e ghiaccio.'),
        ('impatto meteoritico', 'I getti sono continui e legati alle fratture.'),
        ('tempesta di polvere', 'Manca un’atmosfera capace di sollevare polvere.'),
    ],
)

m(
    'pb29-strisce',
    'dove escono i getti',
    [k('strisce di tigre'), k('crosta di ghiaccio')],
    'base',
    70,
    [v('n', 50, 110, 3)],
    ['abs(n)'],
    '1',
    '0',
    'Cassini individua \\({{n}}\\) getti al polo sud di Encelado. Da dove escono, e perché proprio lì?',
    'Dalle strisce di tigre, quattro fratture parallele lunghe circa 130 km, calde fino a 190 K. Al polo sud la crosta di ghiaccio è sottilissima, meno di cinque chilometri, e l’oceano è più vicino alla superficie.',
    choices=[
        ('dalle strisce di tigre, dove la crosta è più sottile', None),
        ('dai crateri del polo nord', 'Il nord ha crateri antichi e inattivi.'),
        ('dall’equatore, dove fa più caldo', 'All’equatore la crosta è più spessa.'),
        ('da tutta la superficie in modo uniforme', 'I getti escono da punti caldi delle fratture.'),
        ('dagli anelli di Saturno', 'I getti escono dalla luna e alimentano l’anello E.'),
    ],
)

m(
    'pb29-valvole',
    'getti regolati dalla marea',
    [k('riscaldamento mareale'), k('pennacchio')],
    'media',
    80,
    [v('h', 0, 32, 1.6)],
    ['abs(h)+1'],
    '1',
    '0',
    'Il pennacchio di Encelado è più luminoso quando la luna è più lontana da Saturno, e l’orbita dura circa 33 ore; un’osservazione cade \\({{h|1}}\\) ore dopo il punto più vicino. Che cosa spiega la variazione?',
    'La marea apre le fratture quando la luna è lontana e le comprime quando è vicina: i getti sono valvole regolate dalla marea, che si aprono e si chiudono a ogni orbita.',
    choices=[
        ('la marea, che apre e chiude le fratture', None),
        ('la luce del Sole, che scalda il ghiaccio', 'La variazione segue la distanza da Saturno.'),
        ('le stagioni di Saturno', 'La variazione si ripete a ogni orbita.'),
        ('la rotazione di Saturno', 'Conta la posizione della luna sull’orbita.'),
        ('il passaggio di Dione', 'La modulazione segue la distanza da Saturno.'),
    ],
)

m(
    'pb29-librazione',
    'una crosta che oscilla',
    [k('librazione'), k('oceano globale')],
    'media',
    80,
    [v('a', 0.05, 0.25, 0.01)],
    ['abs(a)'],
    '1',
    '0',
    'Le immagini di Cassini mostrano che la rotazione di Encelado oscilla di circa \\({{a|2}}\\) gradi durante l’orbita, troppo per una luna solida fino al centro. Che cosa indica?',
    'Una librazione ampia indica una crosta separata dall’interno da uno strato liquido: un oceano globale, sotto una crosta media di una ventina di chilometri.',
    choices=[
        ('un oceano globale che separa la crosta dall’interno', None),
        ('una luna completamente solida', 'Una luna solida oscillerebbe molto meno.'),
        ('un nucleo di ferro fuso', 'L’ampiezza dipende dalla crosta libera di muoversi.'),
        ('un’atmosfera densa', 'Encelado è privo di un’atmosfera stabile.'),
        ('un errore delle immagini', 'L’oscillazione è stata misurata per sette anni.'),
    ],
)

m(
    'pb29-silice',
    'silice dal fondale',
    [k('silice colloidale'), k('attività idrotermale')],
    'media',
    80,
    [v('nm', 2, 9, 0.35)],
    ['abs(nm)'],
    '1',
    '0',
    'Fra le particelle espulse da Saturno compaiono nanoparticelle di silice di circa \\({{nm|1}}\\) nanometri, partite da Encelado. Che cosa indicano?',
    'Particelle così piccole si formano quando acqua alcalina, che ha sciolto silice ad almeno 90 °C, si raffredda rapidamente: sul fondale acqua calda circola nella roccia. Fu la prima prova di attività idrotermale fuori dalla Terra.',
    choices=[
        ('attività idrotermale, con acqua calda nella roccia', None),
        ('polvere interplanetaria', 'La silice viene da Encelado.'),
        ('vulcani di lava', 'La silice colloidale si forma in acqua calda che si raffredda.'),
        ('vita fotosintetica', 'Il fenomeno è geochimico.'),
        ('erosione del vento', 'Su Encelado manca il vento.'),
    ],
)

m(
    'pb29-sali',
    'granelli salati',
    [k('salinità')],
    'base',
    70,
    [v('s', 0.5, 2.0, 0.075)],
    ['abs(s)'],
    '1',
    '0',
    'Nei granelli dell’anello E i sali di sodio arrivano allo \\({{s|2}}\\%\\) in massa, e sono più abbondanti fra i granelli lenti, vicini alle sorgenti. Che cosa se ne deduce?',
    'I granelli salati vengono da gocce d’acqua dell’oceano congelate: l’acqua è stata liquida a lungo a contatto con le rocce e ne ha sciolto i sali. Il vapore che condensa direttamente forma invece granelli quasi puri.',
    choices=[
        ('che l’oceano è salato e a contatto con le rocce', None),
        ('che il ghiaccio superficiale è salato', 'I granelli salati vengono dalle gocce dell’oceano.'),
        ('che i sali vengono da Saturno', 'I sali sono più abbondanti vicino alle sorgenti.'),
        ('che l’oceano è acqua distillata', 'Un oceano privo di sali darebbe granelli puri.'),
        ('che i granelli sono meteoriti', 'I granelli vengono dai pennacchi.'),
    ],
)

m(
    'pb29-ph',
    'un oceano alcalino',
    [k('pH alcalino')],
    'media',
    80,
    [v('ph', 8.5, 11.5, 0.15)],
    ['abs(ph)'],
    '1',
    '0',
    'I modelli basati su sali, carbonati e bicarbonati dei granelli danno all’oceano di Encelado un pH di circa \\({{ph|2}}\\). Che cosa significa?',
    'L’oceano è alcalino, ricco di carbonati, simile all’acqua di alcune sorgenti idrotermali terrestri. In un’acqua così i minerali di fosfato si sciolgono più facilmente.',
    choices=[
        ('che l’oceano è alcalino, ricco di carbonati', None),
        ('che l’oceano è acido', 'Un pH sopra 7 indica un ambiente basico.'),
        ('che l’oceano è neutro come l’acqua pura', 'Il valore è sopra 7.'),
        ('che l’oceano è privo di sali', 'I carbonati sono sali.'),
        ('che la vita è impossibile', 'Molti organismi vivono in acque alcaline.'),
    ],
)

m(
    'pb29-fosfati',
    'il fosforo che non mancava',
    [k('fosfati'), k('elementi essenziali')],
    'media',
    80,
    [v('f', 100, 1000, 40)],
    ['abs(f)'],
    '1',
    '0',
    'Nei granelli salati di Encelado si trovano fosfati di sodio, con concentrazioni nell’oceano circa \\({{f}}\\) volte quelle degli oceani terrestri. Perché è un risultato notevole?',
    'Il fosforo è l’elemento essenziale più raro negli ambienti naturali, e i modelli lo prevedevano scarso. In un’acqua ricca di carbonati, però, i minerali di fosfato come l’apatite si sciolgono più facilmente.',
    choices=[
        ('il fosforo, essenziale e di solito scarso, è abbondante', None),
        ('i fosfati sono una prova di vita', 'I fosfati si sciolgono dalle rocce senza vita.'),
        ('il fosforo è tossico per la vita', 'Il fosforo è essenziale, nel DNA e nell’ATP.'),
        ('i fosfati vengono dai meteoriti di oggi', 'Vengono dall’oceano, attraverso i granelli.'),
        ('i fosfati rendono l’oceano acido', 'L’oceano resta alcalino.'),
    ],
)

m(
    'pb29-chnops',
    'gli elementi della vita',
    [k('elementi essenziali')],
    'base',
    70,
    [v('n', 3, 25)],
    ['abs(n)'],
    '1',
    '0',
    'Fra i \\({{n}}\\) composti identificati nei pennacchi di Encelado, quali degli elementi CHNOPS sono stati trovati con sicurezza?',
    'Carbonio, idrogeno, azoto, ossigeno e fosforo, in molecole e ioni disciolti; lo zolfo resta da identificare con certezza, pur atteso nelle rocce del nucleo.',
    choices=[
        ('carbonio, idrogeno, azoto, ossigeno e fosforo', None),
        ('tutti e sei, zolfo compreso', 'Lo zolfo resta da identificare con certezza.'),
        ('soltanto idrogeno e ossigeno', 'Sono stati trovati anche carbonio, azoto e fosforo.'),
        ('soltanto carbonio', 'Gli elementi trovati sono cinque.'),
        ('nessuno', 'I pennacchi contengono molti di questi elementi.'),
    ],
)

m(
    'pb29-serpentino',
    'da dove viene l’idrogeno',
    [k('serpentinizzazione')],
    'media',
    80,
    [v('x', 0.4, 1.4, 0.05)],
    ['abs(x)'],
    '1',
    '0',
    'Nel gas del pennacchio c’è idrogeno molecolare fino all’\\({{x|2}}\\%\\) in volume. Qual è la sua origine più probabile?',
    'Reazioni fra acqua e rocce ricche di ferro nel nucleo, come la serpentinizzazione, che libera idrogeno. Insieme all’anidride carbonica forma una miscela lontana dall’equilibrio chimico.',
    choices=[
        ('reazioni fra acqua e rocce ricche di ferro', None),
        ('l’atmosfera di Saturno', 'L’idrogeno esce con il vapore dell’oceano.'),
        ('la fotosintesi', 'Sotto il ghiaccio manca la luce.'),
        ('la decomposizione dell’ammoniaca', 'La spiegazione più semplice è la serpentinizzazione.'),
        ('il vento solare', 'L’idrogeno viene dall’interno.'),
    ],
)

m(
    'pb29-organiche',
    'ingredienti e vita',
    [k('molecole organiche')],
    'media',
    80,
    [v('u', 200, 500, 15)],
    ['abs(u)'],
    '1',
    '0',
    'Alcuni granelli contengono frammenti di molecole organiche con masse oltre \\({{u}}\\) unità di massa atomica. Che cosa si può concludere?',
    'L’oceano contiene una materia organica complessa: uno degli ingredienti della vita. Ingredienti e vita sono però cose diverse, e la presenza di organismi richiede biofirme che i dati di Cassini non possono fornire.',
    choices=[
        ('che l’oceano ha molecole organiche complesse, senza prova di vita', None),
        ('che l’oceano è abitato', 'Le molecole organiche si formano anche senza vita.'),
        ('che i granelli sono contaminati dalla sonda', 'Le molecole sono legate ai granelli del pennacchio.'),
        ('che si tratta di proteine', 'Sono frammenti di molecole ancora da identificare.'),
        ('che le molecole vengono dal Sole', 'Vengono dall’oceano.'),
    ],
)

m(
    'pb29-cda',
    'uno strumento per la polvere',
    [k('analizzatore di polvere'), k('spettrometria di massa')],
    'media',
    80,
    [v('vk', 2, 25)],
    ['abs(vk)'],
    '1',
    '0',
    'Su Cassini l’analizzatore di polvere CDA registrava gli spettri degli ioni prodotti dai granelli che lo colpivano a circa \\({{vk}}\\) km/s. Che cosa misurava, a differenza dello spettrometro di massa INMS?',
    'Il CDA analizzava i granelli di ghiaccio, con i loro sali, la silice, i fosfati e le molecole organiche; l’INMS analizzava il gas del pennacchio, come idrogeno, anidride carbonica e metano.',
    choices=[
        ('la composizione dei granelli, mentre l’INMS analizzava il gas', None),
        ('la temperatura delle strisce di tigre', 'Quella la misurava lo spettrometro a infrarossi.'),
        ('il campo magnetico', 'Quello lo misurava il magnetometro.'),
        ('la gravità della luna', 'Quella si ricavava dal moto della sonda.'),
        ('soltanto il vapore acqueo', 'Il vapore era analizzato dall’INMS.'),
    ],
)

m(
    'pb29-cassini',
    'la fine di Cassini',
    [k('protezione planetaria')],
    'base',
    70,
    [v('a', 5, 25)],
    ['abs(a)'],
    '1',
    '0',
    'Una sonda in orbita attorno a Saturno da \\({{a}}\\) anni ha quasi esaurito il propellente. Perché la si fa precipitare nell’atmosfera del pianeta, come accadde a Cassini nel 2017?',
    'Per evitare che, ormai incontrollabile, cada un giorno su Encelado o su Titano e li contamini con spore terrestri sopravvissute al viaggio: è la protezione planetaria.',
    choices=[
        ('per non contaminare Encelado e Titano', None),
        ('per misurare la gravità di Saturno', 'Il motivo principale era la protezione delle lune.'),
        ('per recuperare la sonda', 'Una sonda che cade in Saturno si disintegra.'),
        ('per un guasto improvviso', 'La manovra era pianificata.'),
        ('per alimentare gli anelli', 'La sonda si disintegra nell’atmosfera.'),
    ],
)

m(
    'pb29-risonanza',
    'una luna che non si ferma',
    [k('risonanza orbitale')],
    'media',
    80,
    [v('e', 0.003, 0.006, 0.00015)],
    ['abs(e)'],
    '1',
    '0',
    'L’orbita di Encelado ha eccentricità di circa \\({{e|4}}\\), e compie due giri mentre Dione ne compie uno. Perché la risonanza conta per l’oceano?',
    'La risonanza 2:1 con Dione mantiene ellittica l’orbita: le maree di Saturno continuano a flettere la luna a ogni giro, e il calore tiene liquido l’oceano. Senza risonanza l’orbita diventerebbe circolare e la luna si raffredderebbe.',
    choices=[
        ('mantiene l’eccentricità e quindi il riscaldamento mareale', None),
        ('rende l’orbita perfettamente circolare', 'La risonanza mantiene l’eccentricità.'),
        ('porta luce dal Sole', 'La risonanza è gravitazionale.'),
        ('rallenta la rotazione di Saturno', 'L’effetto sulla luna è mantenere l’eccentricità.'),
        ('fa ruotare Encelado più in fretta', 'Encelado resta in rotazione sincrona.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('biology-29')
