# Banca di biology-28 «Europa e gli oceani sotto il ghiaccio» (2.6.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('biology-28')
k = lambda *p: cerca(C, *p)
B = Banca('biology-28', 102, 'Biologia', 'base', 'Europa e gli oceani sotto il ghiaccio · modelli parametrici')
m = B.modello


def sci(x, d=2):
    return '{{' + f'{x}/pow(10,floor(log10({x})))|{d}' + '}}\\cdot10^{' + '{{' + f'floor(log10({x}))' + '}}' + '}'


m(
    'pb28-pressione',
    'la pressione nell’oceano',
    [k('pressione idrostatica')],
    'base',
    80,
    [v('rho', 1010, 1050, 10), vs('g', [0.113, 1.315, 1.428, 1.235]), v('h', 5, 200, 5)],
    ['abs(h)'],
    'rho*g*h*1000/1e6',
    'risposta-rho*g*h*1000/1e6',
    'Un oceano d’acqua salata di densità \\({{rho}}\\ \\mathrm{kg/m^3}\\) si trova su una luna con gravità \\({{g}}\\ \\mathrm{m/s^2}\\). Quale pressione c’è a \\({{h}}\\ \\mathrm{km}\\) di profondità, in megapascal?',
    'Con \\(p=\\rho gh={{rho}}\\cdot{{g}}\\cdot{{h}}\\cdot10^3\\ \\mathrm{Pa}\\simeq{{risposta|1}}\\ \\mathrm{MPa}\\). A parità di profondità la pressione è proporzionale alla gravità: su Europa circa sette volte e mezzo minore che sulla Terra.',
    format='\\({{valore|1}}\\ \\mathrm{MPa}\\)',
    distractors=[
        ('rho*9.81*h*1000/1e6', 'Va usata la gravità della luna.'),
        ('rho*g*h*1000/1e5', 'Quel valore è in bar.'),
        ('rho*g*h*1000/1e3', 'Quel valore è in kilopascal.'),
        ('917*g*h*1000/1e6', 'Conta la densità dell’acqua dell’oceano.'),
    ],
)

m(
    'pb28-profondita',
    'quanto in basso',
    [k('ghiaccio ad alta'), k('pressione idrostatica')],
    'media',
    90,
    [v('p', 20, 250, 5), vs('g', [0.113, 1.315, 1.428])],
    ['abs(p)'],
    'p*1e6/(1000*g)/1000',
    'risposta-p*1e6/(1000*g)/1000',
    'A quale profondità, in kilometri, si raggiungono \\({{p}}\\ \\mathrm{MPa}\\) in un oceano di densità 1000 kg/m³ su una luna con gravità \\({{g}}\\ \\mathrm{m/s^2}\\)?',
    'Da \\(p=\\rho gh\\) si ricava \\(h=p/(\\rho g)\\simeq{{risposta|1}}\\ \\mathrm{km}\\). Vicino a 250 K, oltre circa 210 MPa l’acqua che gela forma ghiaccio III, più denso del liquido, che si deposita sul fondo.',
    format='\\({{valore|1}}\\ \\mathrm{km}\\)',
    distractors=[
        ('p*1e6/(1000*9.81)/1000', 'Va usata la gravità della luna.'),
        ('p*1e6/(1000*g)', 'Quel valore è in metri.'),
        ('p*g', 'La profondità è la pressione divisa per \\(\\rho g\\).'),
        ('p*1e6/(917*g)/1000', 'La densità è quella dell’acqua dell’oceano.'),
    ],
)

m(
    'pb28-crosta',
    'il peso della crosta',
    [k('crosta di ghiaccio'), k('densità del ghiaccio')],
    'media',
    90,
    [v('d', 5, 40), vs('g', [1.315, 1.428, 1.235])],
    ['abs(d)'],
    '917*g*d*1000/1e6',
    'risposta-917*g*d*1000/1e6',
    'Quale pressione c’è alla base di una crosta di ghiaccio spessa \\({{d}}\\ \\mathrm{km}\\), di densità 917 kg/m³, su una luna con gravità \\({{g}}\\ \\mathrm{m/s^2}\\)?',
    'Si ha \\(p=\\rho gh=917\\cdot{{g}}\\cdot{{d}}\\cdot10^3\\ \\mathrm{Pa}\\simeq{{risposta|1}}\\ \\mathrm{MPa}\\). Il ghiaccio, meno denso dell’acqua, galleggia sull’oceano e lo isola dal freddo dello spazio.',
    format='\\({{valore|1}}\\ \\mathrm{MPa}\\)',
    distractors=[
        ('1000*g*d*1000/1e6', 'La crosta è di ghiaccio, di densità 917 kg/m³.'),
        ('917*9.81*d*1000/1e6', 'Va usata la gravità della luna.'),
        ('917*g*d*1000/1e5', 'Quel valore è in bar.'),
        ('917*g*d*1000/1e3', 'Quel valore è in kilopascal.'),
    ],
)

m(
    'pb28-galleggia',
    'quanto ghiaccio sta sotto',
    [k('densità del ghiaccio'), k('salamoia')],
    'base',
    80,
    [vs('ri', [910, 917, 920]), v('rw', 1020, 1120, 5)],
    ['abs(rw)'],
    '100*ri/rw',
    'risposta-100*ri/rw',
    'Un blocco di ghiaccio di densità \\({{ri}}\\ \\mathrm{kg/m^3}\\) galleggia in acqua salata di densità \\({{rw}}\\ \\mathrm{kg/m^3}\\). Quale percentuale del suo volume resta sommersa?',
    'Per il principio di Archimede la frazione sommersa è il rapporto fra le densità: \\({{ri}}/{{rw}}\\simeq{{risposta|1}}\\%\\). Nell’acqua salata, più densa, il ghiaccio galleggia un po’ di più.',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('100*(1-ri/rw)', 'Quella è la parte emersa.'),
        ('100*rw/ri', 'La frazione sommersa è minore di uno.'),
        ('100*ri/1000', 'Conta la densità dell’acqua salata.'),
        ('100*(rw-ri)/ri', 'La frazione sommersa è \\(\\rho_\\mathrm{ghiaccio}/\\rho_\\mathrm{acqua}\\).'),
    ],
)

m(
    'pb28-conduzione',
    'il calore attraverso il ghiaccio',
    [k('conduzione del calore'), k('flusso di calore')],
    'media',
    100,
    [v('kk', 2.0, 4.0, 0.1), v('Ts', 80, 120), v('Tb', 250, 273), v('d', 5, 40)],
    ['abs(d)'],
    'kk*(Tb-Ts)/d',
    'risposta-kk*(Tb-Ts)/d',
    'Una crosta di ghiaccio conduttiva spessa \\({{d}}\\ \\mathrm{km}\\), con conducibilità \\(k={{kk|1}}\\ \\mathrm{W/(m\\,K)}\\), è a \\({{Ts}}\\ \\mathrm K\\) in superficie e a \\({{Tb}}\\ \\mathrm K\\) alla base. Quale flusso di calore la attraversa, in milliwatt per metro quadrato?',
    'Si ha \\(q=k\\,\\Delta T/d={{kk|1}}\\cdot{{Tb-Ts}}/({{d}}\\cdot10^3)\\ \\mathrm{W/m^2}\\simeq{{risposta|1}}\\ \\mathrm{mW/m^2}\\). Più calore arriva dal basso, più sottile è il ghiaccio in equilibrio.',
    format='\\({{valore|1}}\\ \\mathrm{mW/m^2}\\)',
    distractors=[
        ('kk*Tb/d', 'Conta la differenza di temperatura fra base e superficie.'),
        ('kk*(Tb+Ts)/d', 'Conta la differenza di temperatura fra base e superficie.'),
        ('(Tb-Ts)/(kk*d)', 'La conducibilità moltiplica il gradiente di temperatura.'),
        ('kk*(Tb-Ts)/d*1000', 'Lo spessore va convertito in metri.'),
    ],
)

m(
    'pb28-potenza',
    'quanto calore esce dalla luna',
    [k('flusso di calore'), k('riscaldamento mareale')],
    'media',
    90,
    [v('q', 5, 150, 5)],
    ['abs(q)'],
    'q*1e-3*3.06e13',
    'risposta/(q*1e-3*3.06e13)-1',
    'Dalla superficie di Europa, di \\(3{,}06\\cdot10^{13}\\ \\mathrm{m^2}\\), esce in media un flusso di calore di \\({{q}}\\ \\mathrm{mW/m^2}\\). Quale potenza totale irradia la luna dal suo interno?',
    'Si ha \\(P={{q}}\\cdot10^{-3}\\cdot3{,}06\\cdot10^{13}\\simeq'
    + sci('risposta')
    + '\\ \\mathrm W\\), l’ordine di grandezza della potenza dissipata dalle maree di Giove, fra circa \\(5\\cdot10^{11}\\) e \\(5\\cdot10^{12}\\) W.',
    format='\\(' + sci('valore') + '\\ \\mathrm W\\)',
    distractors=[
        ('q*3.06e13', 'Il flusso è in milliwatt per metro quadrato.'),
        ('q*1e-3*3.06e13/4', 'La superficie data è già quella di tutta la sfera.'),
        ('q*1e-3*3.06e7', 'La superficie è in metri quadrati.'),
        ('q*1e-3*3.06e13*4', 'La superficie data è già quella di tutta la sfera.'),
    ],
)

m(
    'pb28-sinodico',
    'il campo che cambia direzione',
    [k('campo magnetico indotto')],
    'media',
    100,
    [v('P1', 9.0, 11.0, 0.05), v('P2', 40, 200, 5)],
    ['abs(P1)'],
    '1/(1/P1-1/P2)',
    'risposta-1/(1/P1-1/P2)',
    'Un pianeta ruota in \\({{P1|2}}\\) ore, e una sua luna compie un’orbita nello stesso verso in \\({{P2}}\\) ore. Con quale periodo la luna vede ripetersi l’orientazione del campo magnetico del pianeta?',
    'Il periodo sinodico segue da \\(1/T=1/P_1-1/P_2\\): \\(T\\simeq{{risposta|2}}\\) ore. Per Europa vale circa 11,2 ore: il campo di Giove cambia direzione, e induce correnti in un oceano salato.',
    format='\\({{valore|2}}\\) ore',
    distractors=[
        ('P1', 'Anche il moto della luna conta.'),
        ('1/(1/P1+1/P2)', 'La luna si muove nello stesso verso della rotazione, e le frequenze si sottraggono.'),
        ('P2-P1', 'Si sottraggono le frequenze, cioè gli inversi dei periodi.'),
        ('(P1+P2)/2', 'Si sottraggono le frequenze, cioè gli inversi dei periodi.'),
    ],
)

m(
    'pb28-penetrazione',
    'quanto penetra il campo',
    [k('conducibilità elettrica')],
    'alta',
    120,
    [v('s', 0.5, 5.0, 0.1), v('Th', 5.0, 24.0, 0.5)],
    ['abs(s)'],
    'sqrt(2/(4*pi*1e-7*s*2*pi/(Th*3600)))/1000',
    'risposta-sqrt(2/(4*pi*1e-7*s*2*pi/(Th*3600)))/1000',
    'Un campo magnetico che oscilla con periodo \\({{Th|1}}\\) ore penetra in acqua salata di conducibilità \\(\\sigma={{s|1}}\\ \\mathrm{S/m}\\) fino a circa \\(\\delta=\\sqrt{2/(\\mu_0\\sigma\\omega)}\\), con \\(\\mu_0=4\\pi\\cdot10^{-7}\\ \\mathrm{T\\,m/A}\\). Quanto vale \\(\\delta\\), in kilometri?',
    'Con \\(\\omega=2\\pi/({{Th|1}}\\cdot3600\\ \\mathrm s)\\simeq'
    + sci('2*pi/(Th*3600)')
    + '\\ \\mathrm{s^{-1}}\\) si ottiene \\(\\delta\\simeq{{risposta|1}}\\ \\mathrm{km}\\). Un oceano salato più profondo di \\(\\delta\\) risponde quasi come un conduttore perfetto, e produce un campo indotto forte.',
    format='\\({{valore|1}}\\ \\mathrm{km}\\)',
    distractors=[
        ('2/(4*pi*1e-7*s*2*pi/(Th*3600))/1e9', 'Serve la radice quadrata.'),
        ('sqrt(2/(4*pi*1e-7*s/(Th*3600)))/1000', 'La pulsazione è \\(2\\pi/T\\).'),
        ('sqrt(1/(4*pi*1e-7*s*2*pi/(Th*3600)))/1000', 'Nella formula compare il fattore 2.'),
        ('sqrt(2/(4*pi*1e-7*s*2*pi/Th))/1000', 'Il periodo va convertito in secondi.'),
    ],
    avanzato=True,
)

m(
    'pb28-risonanza',
    'la risonanza 1:2:4',
    [k('risonanza orbitale'), k('satelliti galileiani')],
    'base',
    70,
    [v('P', 1.50, 2.20, 0.01)],
    ['abs(P)'],
    '4*P',
    'risposta-4*P',
    'Tre lune in risonanza come Io, Europa e Ganimede hanno periodi nel rapporto 1:2:4. Se la più interna compie un’orbita in \\({{P|2}}\\) giorni, quanto dura l’orbita della più esterna?',
    'La più esterna ha periodo quattro volte quello della più interna: \\(4\\cdot{{P|2}}\\simeq{{risposta|2}}\\) giorni. Le lune si incontrano sempre negli stessi punti, e le spinte ripetute mantengono ellittiche le orbite.',
    format='\\({{valore|2}}\\) giorni',
    distractors=[
        ('2*P', 'Quello è il periodo della luna intermedia.'),
        ('P/4', 'Le lune più esterne sono più lente.'),
        ('3*P', 'Il rapporto è 1:2:4.'),
        ('8*P', 'Il rapporto fra la più esterna e la più interna è 4.'),
    ],
)

m(
    'pb28-marea',
    'eccentricità, distanza e calore',
    [k('eccentricità'), k('riscaldamento mareale')],
    'media',
    100,
    [v('x', 0.5, 3.0, 0.1), v('y', 0.80, 1.30, 0.05)],
    ['max(0,abs(x-1)-0.05)', 'max(0,abs(y-1)-0.02)'],
    'x*x/pow(y,6)',
    'risposta/(x*x/pow(y,6))-1',
    'La potenza dissipata dalle maree in una luna sincrona è proporzionale a \\(e^2/a^6\\), a parità del resto. Se l’eccentricità diventasse \\({{x|1}}\\) volte quella attuale e il raggio dell’orbita \\({{y|2}}\\) volte, per quale fattore cambierebbe la potenza?',
    'Si ha \\({{x|1}}^2/{{y|2}}^6\\simeq'
    + sci('risposta')
    + '\\). La sesta potenza della distanza rende le maree decisive soltanto vicino ai pianeti giganti; senza eccentricità una luna sincrona non si scalda.',
    format='\\(' + sci('valore') + '\\)',
    distractors=[
        ('x/pow(y,6)', 'La potenza va con il quadrato dell’eccentricità.'),
        ('x*x/pow(y,3)', 'La distanza compare alla sesta potenza.'),
        ('x*x*pow(y,6)', 'Allontanandosi la potenza diminuisce.'),
        ('x/y', 'La potenza va come \\(e^2/a^6\\).'),
    ],
)

m(
    'pb28-volume',
    'quanta acqua sotto il ghiaccio',
    [k('mondo oceanico')],
    'media',
    100,
    [v('c', 10, 40), v('D', 60, 140, 10)],
    ['abs(D)'],
    '4/3*pi*(pow(1560.8-c,3)-pow(1560.8-c-D,3))',
    'risposta/(4/3*pi*(pow(1560.8-c,3)-pow(1560.8-c-D,3)))-1',
    'Europa ha raggio 1560,8 km. Sotto una crosta di \\({{c}}\\ \\mathrm{km}\\) c’è un oceano profondo \\({{D}}\\ \\mathrm{km}\\). Quale volume ha l’oceano, calcolato come differenza fra due sfere?',
    'I raggi sono \\({{1560.8-c|1}}\\) e \\({{1560.8-c-D|1}}\\ \\mathrm{km}\\), e il volume è \\(\\frac43\\pi(r_1^3-r_2^3)\\simeq'
    + sci('risposta')
    + '\\ \\mathrm{km^3}\\): con 100 km di profondità, circa il doppio degli oceani terrestri, \\(1{,}34\\cdot10^9\\ \\mathrm{km^3}\\).',
    format='\\(' + sci('valore') + '\\ \\mathrm{km^3}\\)',
    distractors=[
        ('4/3*pi*pow(1560.8-c,3)', 'Va sottratta la sfera interna, di roccia.'),
        ('4/3*pi*(pow(1560.8,3)-pow(1560.8-c-D,3))', 'Va esclusa la crosta di ghiaccio.'),
        ('4/3*pi*pow(D,3)', 'L’oceano è un guscio sferico.'),
        ('4*pi*pow(1560.8-c,2)*D/3', 'Il volume del guscio è \\(\\frac43\\pi(r_1^3-r_2^3)\\).'),
    ],
)

m(
    'pb28-gravita',
    'la gravità di una luna',
    [k('satelliti galileiani')],
    'base',
    80,
    [v('M', 1.0, 15.0, 0.5), v('R', 1000, 3000, 50)],
    ['abs(M)'],
    '6.674e-11*M*1e22/pow(R*1000,2)',
    'risposta-6.674e-11*M*1e22/pow(R*1000,2)',
    'Una luna ha massa \\({{M|1}}\\cdot10^{22}\\ \\mathrm{kg}\\) e raggio \\({{R}}\\ \\mathrm{km}\\). Quale gravità ha alla superficie, con \\(G=6{,}674\\cdot10^{-11}\\ \\mathrm{N\\,m^2/kg^2}\\)?',
    'Si ha \\(g=GM/R^2\\simeq{{risposta|3}}\\ \\mathrm{m/s^2}\\). Europa, con \\(4{,}80\\cdot10^{22}\\ \\mathrm{kg}\\) e 1560,8 km, ha 1,315 m/s²: la gravità debole rende moderate le pressioni dei suoi oceani.',
    format='\\({{valore|3}}\\ \\mathrm{m/s^2}\\)',
    distractors=[
        ('6.674e-11*M*1e22/(R*1000)/1e6', 'Il raggio compare al quadrato.'),
        ('6.674e-11*M*1e22/pow(R*1000,2)*4', 'La gravità è \\(GM/R^2\\), senza fattori.'),
        ('6.674e-11*M*1e22/pow(R*1000,3)*1e6', 'Il raggio compare al quadrato.'),
        ('6.674e-11*M*1e22/pow(R*1000,2)/2', 'La gravità è \\(GM/R^2\\), senza fattori.'),
    ],
)

m(
    'pb28-pennacchio',
    'un pennacchio',
    [k('pennacchio')],
    'base',
    80,
    [v('Q', 500, 5000, 100), v('h', 1, 48)],
    ['abs(Q)'],
    'Q*h*3600/1000',
    'risposta-Q*h*3600/1000',
    'Un pennacchio espelle \\({{Q}}\\) kg di vapore al secondo per \\({{h}}\\) ore. Quanti metri cubi d’acqua corrispondono, con densità 1000 kg/m³?',
    'La massa è \\({{Q}}\\cdot{{h}}\\cdot3600\\ \\mathrm{kg}\\), cioè \\({{risposta|0}}\\ \\mathrm{m^3}\\) d’acqua. Se esistono, i pennacchi di Europa sono deboli o sporadici; quelli di Encelado sono costanti.',
    format='\\({{valore|0}}\\ \\mathrm{m^3}\\)',
    distractors=[
        ('Q*h*3600', 'Quel valore è in chilogrammi.'),
        ('Q*h*60/1000', 'Un’ora contiene 3600 secondi.'),
        ('Q*h*86400/1000', 'Un’ora contiene 3600 secondi.'),
        ('Q*3600/1000', 'Va moltiplicato per la durata in ore.'),
    ],
)

m(
    'pb28-indotto',
    'una prova magnetica',
    [k('campo magnetico indotto'), k('conducibilità elettrica')],
    'media',
    80,
    [v('Th', 10.5, 12.0, 0.05)],
    ['abs(Th)'],
    '1',
    '0',
    'Attorno a una luna di Giove un magnetometro misura un campo che si inverte con un periodo di circa \\({{Th|2}}\\) ore, seguendo la rotazione del campo del pianeta. Che cosa indica?',
    'Il campo variabile di Giove induce correnti in un conduttore, che producono un campo opposto alla variazione. Sotto il ghiaccio, il conduttore più plausibile è uno strato d’acqua salata: un oceano.',
    choices=[
        ('uno strato conduttore, come un oceano salato', None),
        (
            'un nucleo di ferro fuso che genera un campo proprio',
            'Un campo proprio non seguirebbe la rotazione di Giove.',
        ),
        ('ghiaccio puro, ottimo conduttore', 'Il ghiaccio puro conduce pochissimo.'),
        ('un errore dello strumento', 'Il segnale si ripete con il periodo atteso.'),
        ('un’atmosfera densa', 'Europa ha un’atmosfera tenuissima.'),
    ],
)

m(
    'pb28-momento',
    'il momento d’inerzia',
    [k('inerzia normalizzato')],
    'media',
    80,
    [v('c', 0.300, 0.390, 0.004)],
    ['abs(c)'],
    '1',
    '0',
    'Una luna ha momento d’inerzia normalizzato \\(C/MR^2={{c|3}}\\). Che cosa se ne deduce?',
    'Per una sfera omogenea il valore è 0,4: un valore minore indica massa concentrata verso il centro, come un nucleo denso sotto strati più leggeri. Per Europa, circa 0,346, i modelli danno nucleo metallico, mantello roccioso e uno strato d’acqua di 80-170 km.',
    choices=[
        ('che la massa è concentrata verso il centro', None),
        ('che la luna è omogenea', 'Una sfera omogenea ha 0,4.'),
        ('che la massa è concentrata in superficie', 'La massa in superficie alzerebbe il valore sopra 0,4.'),
        ('che la luna è cava', 'Un guscio cavo avrebbe un valore maggiore di 0,4.'),
        ('che la luna ruota velocemente', 'Il valore descrive la distribuzione della massa.'),
    ],
)

m(
    'pb28-ellittica',
    'perché l’orbita resta ellittica',
    [k('risonanza orbitale'), k('eccentricità')],
    'media',
    80,
    [v('e', 0.004, 0.012, 0.0004)],
    ['abs(e)'],
    '1',
    '0',
    'Una luna sincrona ha eccentricità \\({{e|4}}\\), che la marea tenderebbe ad annullare in tempi geologici brevi. Che cosa la mantiene?',
    'La risonanza orbitale con altre lune: incontrandosi sempre negli stessi punti, le lune si scambiano piccole spinte che mantengono le eccentricità, come le spinte date al momento giusto mantengono l’oscillazione di un’altalena.',
    choices=[
        ('la risonanza orbitale con altre lune', None),
        ('la pressione della luce del Sole', 'La pressione della luce è trascurabile.'),
        ('l’oceano interno', 'L’oceano rende la crosta più deformabile, e l’orbita dipende dalle altre lune.'),
        ('la rotazione sincrona', 'La rotazione sincrona, da sola, lascerebbe l’orbita diventare circolare.'),
        ('il vento solare', 'Il vento solare è troppo debole.'),
    ],
)

m(
    'pb28-circolare',
    'nessuna marea variabile',
    [k('eccentricità'), k('riscaldamento mareale')],
    'media',
    80,
    [v('a', 400, 2000, 50)],
    ['abs(a)'],
    '1',
    '0',
    'Una luna sincrona percorre un’orbita perfettamente circolare a \\({{a}}\\) mila km da un pianeta gigante. Quanto calore produce la marea?',
    'Quasi nessuno: la luna mostra sempre la stessa faccia, il rigonfiamento resta fisso e non dissipa energia. Il riscaldamento richiede un’orbita ellittica, che fa variare intensità e direzione della marea.',
    choices=[
        ('quasi nessuno, perché la deformazione resta fissa', None),
        ('molto, perché la luna è vicina', 'Una deformazione fissa dissipa poca energia.'),
        ('dipende soltanto dalla massa della luna', 'Serve una marea variabile.'),
        ('il massimo possibile', 'Senza eccentricità la marea resta costante.'),
        ('fonde la luna', 'Senza variazione la marea dissipa pochissimo.'),
    ],
)

m(
    'pb28-superficie',
    'una superficie giovane',
    [k('crosta di ghiaccio')],
    'base',
    70,
    [v('My', 20, 100, 4)],
    ['abs(My)'],
    '1',
    '0',
    'Una luna ghiacciata ha così pochi crateri che la sua superficie risulta in media di circa \\({{My}}\\) milioni di anni. Che cosa indica?',
    'La crosta viene rinnovata di continuo: creste, bande e terreni caotici mostrano ghiaccio nuovo e blocchi spostati. Sotto la superficie c’è materiale mobile, una delle tre prove dell’oceano.',
    choices=[
        ('che la crosta si rinnova, con materiale mobile sotto', None),
        ('che la luna si è formata da poco', 'Le lune di Giove hanno circa 4,5 miliardi di anni.'),
        ('che gli impatti non avvengono più', 'Gli impatti avvengono ancora.'),
        ('che il ghiaccio è troppo duro per i crateri', 'Anche il ghiaccio conserva i crateri.'),
        ('che l’atmosfera brucia i meteoriti', 'L’atmosfera è tenuissima.'),
    ],
)

m(
    'pb28-convezione',
    'ghiaccio che si muove',
    [k('convezione nel ghiaccio')],
    'media',
    80,
    [v('d', 10, 30)],
    ['abs(d)'],
    '1',
    '0',
    'Sotto uno strato di ghiaccio freddo e rigido spesso \\({{d}}\\ \\mathrm{km}\\), il ghiaccio più caldo vicino all’oceano può risalire lentamente per convezione. Perché interessa l’abitabilità?',
    'La convezione trasporta calore e materiali: può portare verso la superficie sali e sostanze dell’oceano, e trascinare verso il basso gli ossidanti prodotti dalla radiazione, collegando superficie e oceano.',
    choices=[
        ('collega superficie e oceano, scambiando materiali', None),
        ('raffredda l’oceano fino a congelarlo', 'La convezione trasporta il calore che arriva dal basso.'),
        ('produce ossigeno', 'L’ossigeno viene dalla radiolisi in superficie.'),
        ('rende la crosta impermeabile', 'Il movimento facilita gli scambi.'),
        ('genera il campo magnetico', 'Il campo indotto viene dall’oceano salato.'),
    ],
)

m(
    'pb28-radiolisi',
    'una superficie bombardata',
    [k('radiolisi'), k('ossidanti')],
    'base',
    70,
    [v('MeV', 1, 25)],
    ['abs(MeV)'],
    '1',
    '0',
    'Elettroni e ioni della magnetosfera di Giove, con energie di alcuni MeV, fino a \\({{MeV}}\\), colpiscono il ghiaccio di Europa. Che cosa producono?',
    'Rompono le molecole d’acqua, la radiolisi, e producono ossigeno molecolare, acqua ossigenata e altri ossidanti: possibili accettori di elettroni, se raggiungono l’oceano.',
    choices=[
        ('ossidanti come ossigeno e acqua ossigenata', None),
        ('molecole organiche complesse', 'La radiazione rompe le molecole.'),
        ('idrogeno e metano soltanto', 'Si producono soprattutto ossidanti.'),
        ('acqua liquida in superficie', 'A 100 K l’acqua resta ghiaccio.'),
        ('nuovi crateri', 'Le particelle agiscono a livello molecolare.'),
    ],
)

m(
    'pb28-torre',
    'energia sotto il ghiaccio',
    [k('donatore e accettore'), k('serpentinizzazione')],
    'media',
    80,
    [v('T', 1.0, 10.0, 0.4)],
    ['abs(T)'],
    '1',
    '0',
    'L’oceano di Europa, a circa \\({{T|1}}\\ ^\\circ\\mathrm C\\) sotto lo zero, è al buio. Da dove potrebbero venire donatori e accettori di elettroni per una vita chemiotrofa?',
    'Dal basso, la serpentinizzazione delle rocce del fondale libera idrogeno, un donatore; dall’alto, gli ossidanti prodotti dalla radiolisi in superficie possono scendere attraverso una crosta che si rinnova, come accettori.',
    choices=[
        ('donatori dal fondale per serpentinizzazione, accettori dalla superficie', None),
        ('entrambi dalla luce del Sole', 'Sotto il ghiaccio la luce non arriva.'),
        ('entrambi dal campo magnetico', 'Il campo magnetico trasporta soltanto cariche e correnti.'),
        (
            'donatori dalla superficie, accettori dal fondale',
            'Il fondale fornisce sostanze ridotte, la superficie ossidanti.',
        ),
        ('nessuna fonte possibile', 'Esistono vie plausibili per entrambi.'),
    ],
)

m(
    'pb28-salamoia',
    'acqua salata che gela',
    [k('salamoia')],
    'base',
    70,
    [v('g', 35, 150, 5)],
    ['abs(g)'],
    '1',
    '0',
    'Una soluzione con \\({{g}}\\) g di sale per litro viene raffreddata finché in parte gela. Che cosa accade al liquido rimasto?',
    'Il ghiaccio che si forma è quasi puro, e il sale si concentra nel liquido: diventa una salamoia, che gela a temperature più basse. Alla base della crosta di Europa lo stesso processo può arricchire l’oceano di sali e lasciare sacche di salamoia nel ghiaccio.',
    choices=[
        ('diventa più salato, una salamoia', None),
        ('diventa acqua dolce', 'Il sale resta nel liquido.'),
        ('gela tutto insieme', 'L’acqua salata gela a temperature più basse.'),
        ('il sale si trasforma in ghiaccio', 'Il sale resta disciolto.'),
        ('evapora completamente', 'Il raffreddamento fa gelare, e l’evaporazione è minima.'),
    ],
)

m(
    'pb28-galileo',
    'una sonda gettata in Giove',
    [k('protezione planetaria')],
    'base',
    70,
    [v('anni', 3, 25)],
    ['abs(anni)'],
    '1',
    '0',
    'Una sonda in orbita attorno a Giove da \\({{anni}}\\) anni ha quasi esaurito il propellente. Perché la si fa precipitare nell’atmosfera del pianeta, come accadde a Galileo nel 2003?',
    'Con il propellente quasi esaurito, un impatto accidentale su Europa avrebbe potuto contaminare l’oceano con spore terrestri sopravvissute al viaggio. Fu un’applicazione concreta della protezione planetaria.',
    choices=[
        ('per evitare di contaminare Europa', None),
        ('per studiare l’interno di Giove', 'Il motivo principale era la protezione di Europa.'),
        ('per recuperarla', 'Nessuna sonda è stata recuperata da Giove.'),
        ('per un guasto improvviso', 'La manovra fu pianificata.'),
        ('per liberare l’orbita a Juno', 'Juno arrivò anni dopo.'),
    ],
)

m(
    'pb28-abitabile',
    'abitabile non vuol dire abitato',
    [k('ambiente abitabile'), k('mondo oceanico')],
    'base',
    70,
    [v('n', 2, 25)],
    ['abs(n)'],
    '1',
    '0',
    'Fra \\({{n}}\\) possibili mondi oceanici del sistema solare, Europa ha probabilmente acqua salata, sali, energia chimica e contatto con il fondale roccioso. Che cosa si può affermare?',
    'Che l’oceano potrebbe essere abitabile: ha gli ingredienti che la vita terrestre richiede. Che ospiti la vita è un’altra domanda, a cui nessuna missione attuale è progettata per rispondere.',
    choices=[
        ('che potrebbe essere abitabile, e la vita resta da cercare', None),
        ('che è abitato', 'Gli ingredienti rendono la vita possibile.'),
        ('che la vita vi è impossibile', 'Le condizioni sono favorevoli.'),
        ('che è più abitabile della Terra', 'Il confronto manca di basi.'),
        ('che contiene pesci', 'Nessuna osservazione lo indica.'),
    ],
)

m(
    'pb28-altapressione',
    'ghiacci più densi dell’acqua',
    [k('ghiaccio ad alta')],
    'media',
    80,
    [v('km', 600, 1000, 20)],
    ['abs(km)'],
    '1',
    '0',
    'Ganimede ha uno strato d’acqua spesso circa \\({{km}}\\) km, e alla sua base la pressione supera molto i 210 MPa. Che cosa si forma sotto l’oceano?',
    'Oltre circa 210 MPa, vicino a 250 K, l’acqua che gela forma ghiaccio III, V o VI, più densi del liquido: si depositano sul fondo e possono separare l’oceano dalla roccia. Su Europa la pressione resta più bassa.',
    choices=[
        ('strati di ghiaccio di alta pressione, più densi dell’acqua', None),
        ('ghiaccio comune che galleggia', 'Il ghiaccio comune è stabile soltanto fino a circa 210 MPa.'),
        ('vapore', 'L’alta pressione favorisce le fasi dense.'),
        ('un nucleo di ferro liquido', 'Il nucleo è molto più in basso.'),
        ('nulla, perché l’acqua non gela sotto pressione', 'Sotto pressione l’acqua forma ghiacci densi.'),
    ],
)

m(
    'pb28-mondi',
    'che cos’è un mondo oceanico',
    [k('mondo oceanico')],
    'base',
    70,
    [v('n', 3, 30)],
    ['abs(n)'],
    '1',
    '0',
    'Un catalogo elenca \\({{n}}\\) corpi del sistema solare con possibili strati d’acqua liquida. Quale caratteristica definisce un mondo oceanico?',
    'Uno strato di acqua liquida stabile per tempi lunghi, anche se nascosto sotto il ghiaccio. Europa, Encelado e, con prove magnetiche, Ganimede e Callisto sono i candidati principali.',
    choices=[
        ('uno strato di acqua liquida stabile per tempi lunghi', None),
        ('una superficie coperta d’acqua liquida', 'L’oceano può essere sotto il ghiaccio.'),
        ('un’atmosfera di vapore', 'Conta l’acqua liquida.'),
        ('la presenza di vita', 'La definizione riguarda l’acqua.'),
        ('la vicinanza al Sole', 'I mondi oceanici più studiati sono lontani dal Sole.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('biology-28')
