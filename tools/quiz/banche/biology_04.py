# Banca di biology-04 «Elementi e molecole della vita nello spazio» (2.6.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('biology-04')
k = lambda *p: cerca(C, *p)
B = Banca('biology-04', 78, 'Biologia', 'base', 'Elementi e molecole della vita nello spazio · modelli parametrici')
m = B.modello


def sci(x, d=2):
    return '{{' + f'{x}/pow(10,floor(log10({x})))|{d}' + '}}\\cdot10^{' + '{{' + f'floor(log10({x}))' + '}}' + '}'


m(
    'pb04-classi',
    'le molecole della vita',
    [k('elementi della vita')],
    'base',
    70,
    [v('n', 20, 400, 10)],
    ['abs(n)'],
    '1',
    '0',
    'Una catena di \\({{n}}\\) unità, ciascuna con un gruppo amminico, un gruppo carbossilico e una catena laterale, si spezza per idrolisi. A quale classe di molecole appartiene?',
    'Le unità descritte sono amminoacidi, e le loro catene sono proteine. Proteine, acidi nucleici e polisaccaridi si formano per condensazione e si spezzano per idrolisi.',
    choices=[
        ('proteine', None),
        ('acidi nucleici', 'Un nucleotide contiene uno zucchero, un fosfato e una base azotata.'),
        ('lipidi', 'I lipidi sono un gruppo vario, privo di monomeri ripetuti di questo tipo.'),
        ('polisaccaridi', 'Gli zuccheri sono privi del gruppo amminico.'),
        ('steroli', 'Gli steroli sono lipidi formati da anelli di carbonio.'),
    ],
)

m(
    'pb04-condensazione',
    'condensazione e idrolisi',
    [k('elementi della vita'), k('molecole prebiotiche')],
    'media',
    90,
    [v('n', 3, 8), vs('M', [75.07, 89.09, 105.09, 117.15, 131.17])],
    ['abs(n)'],
    'n*M-(n-1)*18.02',
    'risposta-(n*M-(n-1)*18.02)',
    'Si uniscono per condensazione \\({{n}}\\) molecole di un amminoacido con \\(M={{M|2}}\\ \\mathrm{g/mol}\\) in un’unica catena lineare. Quanto vale la massa molare della catena, con \\(M_{\\mathrm{H_2O}}=18{,}02\\ \\mathrm{g/mol}\\)?',
    'Ogni legame libera una molecola d’acqua, e in una catena di \\({{n}}\\) unità i legami sono \\({{n-1}}\\): \\({{n}}\\cdot{{M|2}}-{{n-1}}\\cdot18{,}02\\simeq{{risposta|2}}\\ \\mathrm{g/mol}\\).',
    format='\\({{valore|2}}\\ \\mathrm{g/mol}\\)',
    distractors=[
        ('n*M', 'La condensazione libera acqua a ogni legame.'),
        ('n*M-n*18.02', 'In una catena lineare i legami sono uno meno delle unità.'),
        ('n*M+(n-1)*18.02', 'L’acqua viene liberata, e la sua massa va sottratta.'),
        ('n*M-(n-1)*18.02*2', 'Ogni legame libera una sola molecola d’acqua.'),
    ],
)

m(
    'pb04-primordiale',
    'nucleosintesi primordiale',
    [k('nucleosintesi primordiale')],
    'base',
    70,
    [v('d', 10, 500, 10)],
    ['abs(d)'],
    '1',
    '0',
    'Il gas di una galassia nana a \\({{d}}\\) milioni di anni luce, quasi privo di stelle, conserva la composizione lasciata dai primi minuti dopo il Big Bang. Quali nuclei produsse in quantità apprezzabile la nucleosintesi primordiale?',
    'Si formarono idrogeno, elio-4 per circa un quarto della massa, deuterio, elio-3 e tracce di litio. In natura mancano nuclei stabili con cinque o otto nucleoni, e nel poco tempo disponibile le reazioni capaci di superare quei vuoti erano troppo lente.',
    choices=[
        ('idrogeno, elio e tracce di litio', None),
        ('carbonio, azoto e ossigeno', 'Questi elementi vengono dalle stelle.'),
        ('tutti gli elementi fino al ferro', 'Il ferro si forma nei nuclei delle stelle massicce.'),
        ('soltanto idrogeno', 'Circa un quarto della massa divenne elio-4.'),
        ('fosforo e zolfo', 'Fosforo e zolfo si formano nelle stelle massicce e nelle supernove.'),
    ],
)

m(
    'pb04-potenza',
    'la fornace di idrogeno',
    [k('nucleosintesi stellare')],
    'media',
    100,
    [v('q', 0.5, 9.5, 0.1)],
    ['abs(q)'],
    'q*1e11*(4*1.007825-4.002602)/(4*1.007825)*pow(2.998e8,2)',
    'risposta/(q*1e11*(4*1.007825-4.002602)/(4*1.007825)*pow(2.998e8,2))-1',
    'Una stella trasforma in elio \\({{q}}\\cdot10^{11}\\ \\mathrm{kg}\\) di idrogeno al secondo. Con le masse atomiche \\(1{,}007825\\ \\mathrm u\\) per l’idrogeno e \\(4{,}002602\\ \\mathrm u\\) per l’elio-4, quale potenza emette?',
    'Quattro atomi di idrogeno perdono \\(0{,}028698\\ \\mathrm u\\), lo \\(0{,}712\\%\\) della massa iniziale. La potenza è \\(\\Delta m\\,c^2\\) al secondo: \\('
    + sci('risposta')
    + '\\ \\mathrm W\\). Il Sole, con circa \\(6\\cdot10^{11}\\ \\mathrm{kg/s}\\), emette circa \\(3{,}8\\cdot10^{26}\\ \\mathrm W\\).',
    format='\\(' + sci('valore') + '\\ \\mathrm W\\)',
    distractors=[
        ('q*1e11*pow(2.998e8,2)', 'In energia si trasforma soltanto la massa perduta.'),
        ('q*1e11*(4*1.007825-4.002602)/(4*1.007825)*2.998e8', 'L’energia vale \\(\\Delta m\\,c^2\\).'),
        ('q*1e11*(4*1.007825-4.002602)*pow(2.998e8,2)', 'La differenza di massa va divisa per la massa iniziale.'),
        (
            'q*1e11*(4*1.007825-4.002602)/(4*1.007825)*pow(2.998e8,2)/4',
            'La frazione dello 0,712% vale per tutta la massa di idrogeno trasformata.',
        ),
    ],
)

m(
    'pb04-trealfa',
    'il processo tre alfa',
    [k('nucleosintesi stellare')],
    'alta',
    110,
    [v('mc', 1, 99)],
    ['abs(mc)'],
    'mc*(3*4.002602-12)/12*pow(2.998e8,2)',
    'risposta/(mc*(3*4.002602-12)/12*pow(2.998e8,2))-1',
    'Il processo tre alfa unisce tre nuclei di elio-4, \\(4{,}002602\\ \\mathrm u\\), in un nucleo di carbonio-12, \\(12\\ \\mathrm u\\). Quanta energia si libera producendo \\({{mc}}\\ \\mathrm{kg}\\) di carbonio?',
    'Ogni reazione perde \\(0{,}007806\\ \\mathrm u\\), circa \\(7{,}27\\ \\mathrm{MeV}\\), su \\(12\\ \\mathrm u\\) di prodotto. Per \\({{mc}}\\ \\mathrm{kg}\\): \\(E={{mc}}\\cdot(0{,}007806/12)\\,c^2\\simeq'
    + sci('risposta')
    + '\\ \\mathrm J\\).',
    format='\\(' + sci('valore') + '\\ \\mathrm J\\)',
    distractors=[
        ('mc*pow(2.998e8,2)', 'In energia si trasforma soltanto la differenza di massa.'),
        ('mc*(3*4.002602-12)*pow(2.998e8,2)', 'La differenza va riferita ai 12 u del prodotto.'),
        ('mc*(4*1.007825-4.002602)/(4*1.007825)*pow(2.998e8,2)', 'Quella è la frazione della fusione dell’idrogeno.'),
        ('mc*(3*4.002602-12)/12*2.998e8', 'L’energia vale \\(\\Delta m\\,c^2\\).'),
    ],
)

m(
    'pb04-esplosiva',
    'supernove e fosforo',
    [k('nucleosintesi esplosiva')],
    'base',
    70,
    [v('f', 10, 100, 2)],
    ['abs(f)'],
    '1',
    '0',
    'Nel resto della supernova Cassiopea A alcune regioni mostrano un rapporto fra fosforo e ferro fino a \\({{f}}\\) volte superiore alla media della Galassia. Che cosa indica l’osservazione?',
    'Il fosforo si forma nelle stelle massicce, nelle ultime fasi di combustione e nell’esplosione finale, che lo disperde nello spazio. Il fosforo dei nucleotidi e dell’ATP viene da eventi di questo tipo.',
    choices=[
        ('il fosforo si forma nelle stelle massicce e viene disperso dalle supernove', None),
        ('il fosforo si è formato nel Big Bang', 'Il Big Bang produsse soltanto i nuclei più leggeri.'),
        ('il fosforo si forma nelle nane bianche', 'Le stelle come il Sole si fermano a carbonio e ossigeno.'),
        ('le supernove distruggono tutto il fosforo', 'L’osservazione mostra un arricchimento di fosforo.'),
        ('il fosforo viene dai pianeti rocciosi', 'I pianeti ereditano il fosforo dalla nube da cui nascono.'),
    ],
)

m(
    'pb04-logeps',
    'scala delle abbondanze',
    [k('abbondanze cosmiche')],
    'media',
    90,
    [v('e', 5.0, 9.4, 0.01)],
    ['abs(e)'],
    'pow(10,e-12)*1e6',
    'risposta/(pow(10,e-12)*1e6)-1',
    'Nel Sole un elemento ha abbondanza \\(\\log\\varepsilon={{e|2}}\\), nella scala in cui l’idrogeno vale \\(12\\). Quanti suoi atomi ci sono per ogni milione di atomi di idrogeno?',
    'Per ogni atomo di idrogeno ci sono \\(10^{\\log\\varepsilon-12}\\) atomi: per un milione, \\(10^{ {{e-6|2}} }\\simeq{{risposta|2}}\\).',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('pow(10,e-12)*1e5', 'Un milione è \\(10^6\\).'),
        ('e/12*1e6', 'La scala è logaritmica: ogni unità vale un fattore dieci.'),
        ('pow(10,12-e)', 'L’esponente è \\(\\log\\varepsilon-12\\), ed è negativo.'),
        ('exp(e-12)*1e6', 'La scala usa il logaritmo decimale.'),
    ],
)

m(
    'pb04-rapporto',
    'confrontare due elementi',
    [k('abbondanze cosmiche')],
    'media',
    90,
    [v('a', 7.0, 9.0, 0.02), v('b', 4.5, 7.6, 0.02)],
    ['a-b-0.4'],
    'pow(10,a-b)',
    'risposta/pow(10,a-b)-1',
    'Nel Sole l’elemento X ha \\(\\log\\varepsilon={{a|2}}\\) e l’elemento Y \\(\\log\\varepsilon={{b|2}}\\). Quanti atomi di X ci sono per ogni atomo di Y?',
    'Il rapporto è \\(10^{\\log\\varepsilon_X-\\log\\varepsilon_Y}=10^{ {{a-b|2}} }\\simeq{{risposta|1}}\\). Per carbonio e fosforo, \\(8{,}43\\) e \\(5{,}41\\), si ottiene circa \\(1050\\).',
    format='\\({{valore|1}}\\)',
    distractors=[
        ('a/b', 'Le abbondanze sono logaritmi: si confrontano le loro differenze.'),
        ('pow(10,a-b)/10', 'L’esponente è la differenza intera, senza correzioni.'),
        ('pow(10,a/b)', 'Si sottraggono i logaritmi, senza dividerli.'),
        ('exp(a-b)', 'La scala usa il logaritmo decimale.'),
    ],
)

m(
    'pb04-redfield',
    'il problema del fosforo',
    [k('elementi della vita'), k('abbondanze cosmiche')],
    'media',
    90,
    [v('r', 70, 180, 2)],
    ['abs(r)'],
    'pow(10,8.43-5.41)/r',
    'risposta-pow(10,8.43-5.41)/r',
    'Nel Sole \\(\\log\\varepsilon\\) vale \\(8{,}43\\) per il carbonio e \\(5{,}41\\) per il fosforo. In un’alga il rapporto fra atomi di carbonio e di fosforo è \\({{r}}:1\\). Di quante volte la vita concentra il fosforo rispetto al carbonio, in confronto alle proporzioni cosmiche?',
    'Nel Sole ci sono \\(10^{3{,}02}\\simeq1047\\) atomi di carbonio per uno di fosforo; nell’alga \\({{r}}\\). L’arricchimento è \\(1047/{{r}}\\simeq{{risposta|1}}\\): il fosforo serve agli acidi nucleici, all’ATP e ai fosfolipidi.',
    format='\\({{valore|1}}\\)',
    distractors=[
        ('r/pow(10,8.43-5.41)', 'Il rapporto è rovesciato.'),
        ('(8.43-5.41)*r/100', 'Le abbondanze sono logaritmi: serve la potenza di dieci.'),
        ('pow(10,8.43-5.41)/r/10', 'Il confronto è fra i due rapporti, senza fattori aggiuntivi.'),
        ('8.43/5.41*1000/r', 'La differenza dei logaritmi dà il rapporto.'),
    ],
)

m(
    'pb04-metalli',
    'una tonnellata di Sole',
    [k('abbondanze cosmiche'), k('elementi della vita')],
    'base',
    70,
    [v('X', 70.0, 76.0, 0.2), v('Y', 22.0, 28.0, 0.2), v('t', 1, 50)],
    ['max(0,100-X-Y-0.4)'],
    't*1000*(100-X-Y)/100',
    'risposta-t*1000*(100-X-Y)/100',
    'Una regione di una stella contiene, in massa, il \\({{X|1}}\\%\\) di idrogeno e il \\({{Y|1}}\\%\\) di elio. Quanti kilogrammi di elementi più pesanti ci sono in \\({{t}}\\ \\mathrm t\\) di gas?',
    'Gli altri elementi sono il \\({{100-X-Y|1}}\\%\\) della massa, cioè \\({{risposta|1}}\\ \\mathrm{kg}\\). Con queste poche percentuali si fanno i pianeti rocciosi e la vita.',
    format='\\({{valore|1}}\\ \\mathrm{kg}\\)',
    distractors=[
        ('t*1000*Y/100', 'Quella è la massa dell’elio.'),
        ('t*1000*(100-X)/100', 'Anche l’elio va escluso.'),
        ('t*(100-X-Y)', 'Una tonnellata vale mille kilogrammi.'),
        ('t*1000*(100-X-Y)', 'La percentuale va divisa per cento.'),
    ],
)

m(
    'pb04-velocita',
    'il mezzo interstellare',
    [k('mezzo interstellare')],
    'media',
    100,
    [v('T', 10, 100, 2), vs('M', [2, 16, 17, 18, 27, 28, 30, 44])],
    ['abs(T)'],
    'sqrt(8*1.381e-23*T/(pi*M*1.6605e-27))',
    'risposta-sqrt(8*1.381e-23*T/(pi*M*1.6605e-27))',
    'In una nube interstellare a \\({{T}}\\ \\mathrm K\\) si muovono molecole di massa \\({{M}}\\ \\mathrm u\\), con \\(1\\ \\mathrm u=1{,}6605\\cdot10^{-27}\\ \\mathrm{kg}\\). Quanto vale la loro velocità media \\(\\bar v=\\sqrt{8k_BT/(\\pi m)}\\)?',
    'Con \\(k_B=1{,}381\\cdot10^{-23}\\ \\mathrm{J/K}\\) e \\(m={{M}}\\cdot1{,}6605\\cdot10^{-27}\\ \\mathrm{kg}\\) si ottiene \\(\\bar v\\simeq{{risposta|0}}\\ \\mathrm{m/s}\\). A \\(10\\ \\mathrm K\\) l’idrogeno molecolare si muove a circa \\(324\\ \\mathrm{m/s}\\).',
    format='\\({{valore|0}}\\ \\mathrm{m/s}\\)',
    distractors=[
        ('sqrt(3*1.381e-23*T/(M*1.6605e-27))', 'Quella è la velocità quadratica media.'),
        ('sqrt(8*1.381e-23*T/(pi*M*1.6605e-24))', 'La massa va in kilogrammi.'),
        ('sqrt(1.381e-23*T/(M*1.6605e-27))', 'La formula contiene il fattore \\(8/\\pi\\).'),
        ('8*1.381e-23*T/(pi*M*1.6605e-27)/1000', 'Serve la radice quadrata.'),
    ],
)

m(
    'pb04-urti',
    'quanto spesso si urtano due molecole',
    [k('nube molecolare')],
    'alta',
    110,
    [vs('n', [1000, 3000, 10000, 30000, 100000]), v('T', 10, 30)],
    ['abs(T)'],
    '1/(n*1e-15*sqrt(8*1.381e-23*T/(pi*2*1.6605e-27))*100)/86400',
    'risposta-1/(n*1e-15*sqrt(8*1.381e-23*T/(pi*2*1.6605e-27))*100)/86400',
    'In una nube molecolare a \\({{T}}\\ \\mathrm K\\) ci sono \\({{n}}\\) molecole di idrogeno per centimetro cubo. Con una sezione d’urto di \\(10^{-15}\\ \\mathrm{cm^2}\\), dopo quanti giorni, in media, una molecola ne urta un’altra?',
    'La velocità media di \\(\\mathrm{H_2}\\) è \\({{sqrt(8*1.381e-23*T/(pi*2*1.6605e-27))|0}}\\ \\mathrm{m/s}\\); il numero di urti al secondo è \\(n\\sigma\\bar v\\) con \\(\\bar v\\) in centimetri al secondo, e il suo inverso vale \\({{risposta|1}}\\) giorni. Nell’aria gli urti sono miliardi al secondo.',
    format='\\({{valore|1}}\\) giorni',
    distractors=[
        (
            '1/(n*1e-15*sqrt(8*1.381e-23*T/(pi*2*1.6605e-27)))/86400',
            'La velocità va in centimetri al secondo, come la densità e la sezione d’urto.',
        ),
        ('1/(n*1e-15*sqrt(8*1.381e-23*T/(pi*2*1.6605e-27))*100)/3600', 'Un giorno dura 86 400 secondi.'),
        (
            '1/(n*1e-15*sqrt(8*1.381e-23*T/(pi*1.6605e-27))*100)/86400',
            'Una molecola di idrogeno ha massa \\(2\\ \\mathrm u\\).',
        ),
        (
            '1/(n*1e-15*sqrt(8*1.381e-23*T/(pi*2*1.6605e-27))*100)/86400*10',
            'Il tempo medio fra due urti è l’inverso della frequenza.',
        ),
    ],
)

m(
    'pb04-polvere',
    'i grani di polvere',
    [k('grani di polvere')],
    'base',
    70,
    [v('d', 0.05, 0.95, 0.02)],
    ['abs(d)'],
    '1',
    '0',
    'I grani di polvere di una nube molecolare, di circa \\({{d|2}}\\ \\mathrm{\\mu m}\\), sono appena l’uno per cento della massa. Quale ruolo svolgono nella chimica della nube?',
    'Assorbono la luce ultravioletta delle stelle, che altrimenti spezzerebbe le molecole, e offrono una superficie su cui gli atomi restano attaccati: lì si formano l’idrogeno molecolare, l’acqua e il metanolo.',
    choices=[
        ('schermano l’ultravioletto e offrono superfici su cui si formano molecole', None),
        ('scaldano la nube fino a migliaia di kelvin', 'L’interno delle nubi resta a circa 10 kelvin.'),
        ('producono gli elementi pesanti per fusione', 'Gli elementi si formano nelle stelle.'),
        ('distruggono le molecole urtandole', 'Le molecole aderiscono ai grani e reagiscono sulla loro superficie.'),
        ('sono troppo pochi per contare qualcosa', 'Bastano a schermare la luce e a ospitare la chimica dei ghiacci.'),
    ],
)

m(
    'pb04-lambda',
    'righe rotazionali',
    [k('spettroscopia rotazionale'), k('righe spettrali')],
    'media',
    100,
    [v('Bc', 10.0, 60.0, 0.02), v('J', 1, 4)],
    ['abs(Bc)'],
    '2.998e8/(2*Bc*1e9*J)*1000',
    'risposta-2.998e8/(2*Bc*1e9*J)*1000',
    'Una molecola lineare ha costante rotazionale \\(B={{Bc|2}}\\ \\mathrm{GHz}\\), con livelli \\(E_J=hB\\,J(J+1)\\). Quale lunghezza d’onda ha la riga della transizione dal livello \\(J={{J}}\\) al livello \\(J={{J-1}}\\)?',
    'La differenza di energia vale \\(2hBJ\\), quindi la frequenza è \\(\\nu=2BJ={{2*Bc*J|2}}\\ \\mathrm{GHz}\\) e \\(\\lambda=c/\\nu\\simeq{{risposta|2}}\\ \\mathrm{mm}\\): sono onde radio millimetriche. Per il CO, con \\(B\\simeq57{,}64\\ \\mathrm{GHz}\\), la prima riga cade a \\(2{,}6\\ \\mathrm{mm}\\).',
    format='\\({{valore|2}}\\ \\mathrm{mm}\\)',
    distractors=[
        ('2.998e8/(Bc*1e9*J)*1000', 'Fra i livelli \\(J\\) e \\(J-1\\) la frequenza vale \\(2BJ\\).'),
        ('2.998e8/(2*Bc*1e9*(J+1))*1000', 'La transizione parte dal livello \\(J\\) e scende a \\(J-1\\).'),
        ('2.998e8/(2*Bc*1e9*J)*100', 'Un metro contiene mille millimetri.'),
        ('2.998e8/(Bc*1e9*J*(J+1))*1000', 'La frequenza si ricava dalla differenza fra due livelli.'),
    ],
)

m(
    'pb04-livello',
    'transizioni molecolari',
    [k('transizioni molecolari')],
    'alta',
    110,
    [v('Bc', 10.0, 60.0, 0.02), v('J', 2, 6)],
    ['abs(Bc)'],
    '6.626e-34*Bc*1e9*J*(J+1)/1.381e-23',
    'risposta-6.626e-34*Bc*1e9*J*(J+1)/1.381e-23',
    'Una molecola lineare ha costante rotazionale \\(B={{Bc|2}}\\ \\mathrm{GHz}\\). A quale temperatura \\(E_J/k_B\\) corrisponde l’energia del livello \\(J={{J}}\\), con \\(E_J=hB\\,J(J+1)\\)?',
    'Con \\(h=6{,}626\\cdot10^{-34}\\ \\mathrm{J\\,s}\\) e \\(k_B=1{,}381\\cdot10^{-23}\\ \\mathrm{J/K}\\): \\(E_J/k_B\\simeq{{risposta|1}}\\ \\mathrm K\\). Per il CO il primo livello eccitato sta a \\(5{,}5\\ \\mathrm K\\), e gli urti lo popolano anche nelle nubi più fredde.',
    format='\\({{valore|1}}\\ \\mathrm K\\)',
    distractors=[
        ('6.626e-34*Bc*1e9*J*(J-1)/1.381e-23', 'Quella è l’energia del livello \\(J-1\\).'),
        ('6.626e-34*Bc*1e9*J*J/1.381e-23', 'L’energia contiene \\(J(J+1)\\).'),
        ('6.626e-34*Bc*1e9*(J+1)*(J+2)/1.381e-23', 'Quella è l’energia del livello \\(J+1\\).'),
        ('6.626e-34*Bc*1e9*J*(J+1)/(2*pi*1.381e-23)', 'La formula usa \\(h\\), senza dividere per \\(2\\pi\\).'),
    ],
    avanzato=True,
)

m(
    'pb04-dipolo',
    'molecole visibili e invisibili',
    [k('spettroscopia rotazionale')],
    'media',
    80,
    [v('T', 8, 40)],
    ['abs(T)'],
    '1',
    '0',
    'In una nube a \\({{T}}\\ \\mathrm K\\) l’idrogeno molecolare è di gran lunga la molecola più abbondante, eppure le nubi si mappano con il monossido di carbonio. Perché?',
    '\\(\\mathrm{H_2}\\) è simmetrico e leggero: privo di momento di dipolo, ha righe rotazionali debolissime e livelli troppo alti per essere popolati a quelle temperature. Il CO ha un dipolo e il primo livello a \\(5{,}5\\ \\mathrm K\\), e così emette continuamente.',
    choices=[
        ('l’idrogeno molecolare è privo di dipolo ed emette pochissimo', None),
        ('il CO è più abbondante dell’idrogeno', 'Il CO è la seconda molecola per abbondanza.'),
        (
            'l’idrogeno molecolare assorbe tutte le onde radio',
            'Il problema è l’emissione debolissima di \\(\\mathrm{H_2}\\).',
        ),
        ('il CO emette nel visibile', 'Le righe rotazionali del CO sono onde radio millimetriche.'),
        ('l’idrogeno si trova soltanto nei ghiacci', 'L’idrogeno molecolare forma quasi tutto il gas della nube.'),
    ],
)

m(
    'pb04-arrhenius',
    'chimica a dieci kelvin',
    [k('energia di attivazione'), k('chimica a bassa temperatura')],
    'alta',
    110,
    [v('Ea', 1.0, 10.0, 0.5), vs('T', [10, 20, 30, 50, 100, 150, 200, 300])],
    ['abs(Ea)'],
    '-Ea*1000/(8.314*T)/ln(10)',
    'risposta+Ea*1000/(8.314*T)/ln(10)',
    'Una reazione ha energia di attivazione \\({{Ea|1}}\\ \\mathrm{kJ/mol}\\). Quanto vale, alla temperatura di \\({{T}}\\ \\mathrm K\\), il logaritmo decimale della velocità relativa \\(k/A=\\mathrm e^{-E_a/(RT)}\\)?',
    'L’esponente vale \\(-E_a/(RT)\\simeq{{-Ea*1000/(8.314*T)|1}}\\); diviso per \\(\\ln10\\) dà \\(\\log_{10}(k/A)\\simeq{{risposta|1}}\\). A dieci kelvin anche barriere di pochi kilojoule fermano le reazioni.',
    format='\\({{valore|1}}\\)',
    distractors=[
        ('-Ea*1000/(8.314*T)', 'Quello è il logaritmo naturale: va diviso per \\(\\ln10\\).'),
        ('-Ea*1000/(8.314*T)*ln(10)', 'Per passare al logaritmo decimale si divide per \\(\\ln10\\).'),
        ('-Ea*1000/(8.314*(T+273))/ln(10)', 'La temperatura è già in kelvin.'),
        ('Ea*1000/(8.314*T)/ln(10)', 'La velocità relativa è minore di uno, e il suo logaritmo è negativo.'),
    ],
    avanzato=True,
)

m(
    'pb04-freddo',
    'reazioni senza barriera',
    [k('chimica a bassa temperatura')],
    'media',
    80,
    [v('E', 2, 30)],
    ['abs(E)'],
    '1',
    '0',
    'A \\(10\\ \\mathrm K\\) una reazione con barriera di \\({{E}}\\ \\mathrm{kJ/mol}\\) non avviene neanche una volta nell’età dell’universo. Quali reazioni costruiscono allora le molecole interstellari?',
    'Procedono le reazioni senza barriera: quelle fra ioni e molecole, avviate dai raggi cosmici, e quelle sulla superficie dei grani, dove gli atomi di idrogeno si spostano per effetto tunnel.',
    choices=[
        ('reazioni fra ioni e molecole e reazioni sulla superficie dei grani', None),
        (
            'reazioni con barriera, favorite dal freddo',
            'Secondo Arrhenius il freddo rallenta le reazioni con barriera.',
        ),
        ('reazioni nucleari', 'Le reazioni nucleari avvengono a milioni di kelvin.'),
        ('combustioni con l’ossigeno', 'Anche la combustione ha una barriera di attivazione.'),
        ('reazioni catalizzate da enzimi', 'Nello spazio gli enzimi sono assenti.'),
    ],
)

m(
    'pb04-ione',
    'reazioni ione-molecola',
    [k('reazioni ione-molecola')],
    'media',
    100,
    [vs('n', [300, 1000, 3000, 10000, 30000, 100000, 300000]), v('kk', 1.0, 4.0, 0.1)],
    ['abs(kk)'],
    '1/(kk*1e-9*n)/3600',
    'risposta-1/(kk*1e-9*n)/3600',
    'Uno ione reagisce con le molecole neutre con costante di velocità \\({{kk|1}}\\cdot10^{-9}\\ \\mathrm{cm^3/s}\\), in un gas con \\({{n}}\\) molecole per centimetro cubo. Dopo quante ore, in media, reagisce?',
    'La frequenza delle reazioni è \\(kn\\), e il tempo medio \\(1/(kn)\\simeq{{1/(kk*1e-9*n)|0}}\\ \\mathrm s\\), cioè \\({{risposta|1}}\\) ore. Senza barriera la reazione è rapida anche a dieci kelvin.',
    format='\\({{valore|1}}\\) ore',
    distractors=[
        ('1/(kk*1e-9*n)/60', 'Un’ora dura 3600 secondi.'),
        ('1/(kk*1e-9*n)', 'Il risultato in secondi va diviso per 3600.'),
        ('1/(kk*1e-9)/3600', 'La frequenza dipende anche dalla densità del gas.'),
        ('1/(kk*1e-9*n)/3600*2', 'Il tempo medio è \\(1/(kn)\\), senza fattori.'),
    ],
)

m(
    'pb04-h3',
    'la catena dello ione H3+',
    [k('reazioni ione-molecola')],
    'media',
    80,
    [v('n', 1, 40)],
    ['abs(n)'],
    '1',
    '0',
    'In una nube densa, schermata dalla luce stellare, si formano ogni secondo circa \\({{n}}\\) ioni per chilometro cubo. Che cosa avvia la catena di reazioni che porta all’acqua e alle molecole organiche?',
    'I raggi cosmici penetrano anche nelle nubi più dense e ionizzano l’idrogeno: \\(\\mathrm{H_2^+}\\) reagisce subito con \\(\\mathrm{H_2}\\) e forma \\(\\mathrm{H_3^+}\\), che cede un protone a ossigeno, CO, azoto e molte altre specie.',
    choices=[
        ('i raggi cosmici, che ionizzano l’idrogeno e producono \\(\\mathrm{H_3^+}\\)', None),
        ('la luce visibile delle stelle', 'Nelle nubi dense la polvere blocca la luce.'),
        ('il calore della nube', 'A dieci kelvin il calore è troppo poco.'),
        ('i fulmini nelle nubi', 'Le nubi interstellari sono prive di fulmini.'),
        ('il decadimento del carbonio-14', 'La catena parte dall’idrogeno ionizzato.'),
    ],
)

m(
    'pb04-ghiacci',
    'ghiacci interstellari',
    [k('ghiacci interstellari')],
    'base',
    70,
    [v('d', 400, 2000, 50)],
    ['abs(d)'],
    '1',
    '0',
    'Il telescopio James Webb misura nell’infrarosso i ghiacci sui grani di una nube densa a \\({{d}}\\) anni luce, spessi qualche centesimo di micrometro. Qual è il loro componente principale?',
    'Il componente principale è l’acqua, seguita da monossido e diossido di carbonio, metanolo, ammoniaca e metano. Irraggiati e poi scaldati, questi ghiacci producono in laboratorio amminoacidi e zuccheri.',
    choices=[
        ('acqua', None),
        ('idrogeno molecolare', 'L’idrogeno molecolare resta nel gas anche a dieci kelvin.'),
        ('ferro', 'Il ferro sta nei nuclei dei grani, sotto il ghiaccio.'),
        ('glicina', 'La glicina si forma in laboratorio da questi ghiacci, in piccole quantità.'),
        ('sale da cucina', 'I ghiacci sono fatti di molecole leggere e volatili.'),
    ],
)

m(
    'pb04-grani',
    'chimica sui grani',
    [k('ghiacci interstellari'), k('grani di polvere')],
    'media',
    80,
    [v('T', 6, 30)],
    ['abs(T)'],
    '1',
    '0',
    'A \\({{T}}\\ \\mathrm K\\) una molecola di monossido di carbonio, attaccata a un grano, riceve uno dopo l’altro quattro atomi di idrogeno. Quale molecola si forma alla fine?',
    'Gli atomi di idrogeno si spostano sulla superficie per effetto tunnel e si aggiungono uno alla volta: dal CO si passa al formile e alla formaldeide, e infine al metanolo, \\(\\mathrm{CH_3OH}\\).',
    choices=[
        ('metanolo', None),
        ('metano', 'L’ossigeno resta legato al carbonio.'),
        ('acqua', 'L’acqua si forma da un atomo di ossigeno e due di idrogeno.'),
        ('acido formico', 'Con quattro idrogeni e un solo ossigeno si ottiene il metanolo.'),
        ('glicina', 'La glicina contiene azoto, assente in questa sequenza.'),
    ],
)

m(
    'pb04-ipa',
    'idrocarburi aromatici',
    [k('idrocarburi policiclici aromatici')],
    'media',
    80,
    [v('d', 500, 9000, 250)],
    ['abs(d)'],
    '1',
    '0',
    'Una nebulosa a \\({{d}}\\) anni luce, illuminata da stelle calde, emette bande infrarosse a \\(3{,}3\\), \\(6{,}2\\), \\(7{,}7\\), \\(8{,}6\\) e \\(11{,}2\\ \\mathrm{\\mu m}\\). Che cosa permettono di dire?',
    'Le bande vengono dalle vibrazioni dei legami C–H e C–C degli idrocarburi policiclici aromatici, comuni a tutta la famiglia: rivelano la famiglia, che contiene dal dieci al venti per cento del carbonio interstellare, senza riconoscere le singole molecole.',
    choices=[
        ('che ci sono idrocarburi aromatici, senza dire quali', None),
        ('che c’è vita nella nebulosa', 'Gli idrocarburi aromatici si formano senza organismi.'),
        ('quali singole molecole aromatiche sono presenti', 'Le bande sono comuni a tutta la famiglia.'),
        ('che la nebulosa contiene glicina', 'Le bande riguardano legami C–H e C–C di anelli aromatici.'),
        ('la temperatura del nucleo delle stelle', 'Le bande vengono dalle molecole della nebulosa.'),
    ],
)

m(
    'pb04-prebiotiche',
    'mattoni prebiotici',
    [k('molecole prebiotiche')],
    'base',
    70,
    [v('n', 150, 350, 5)],
    ['abs(n)'],
    '1',
    '0',
    'Fra le circa \\({{n}}\\) molecole interstellari note compaiono la formaldeide e l’acido cianidrico. Che cosa producono nella chimica prebiotica di laboratorio?',
    'La formaldeide porta agli zuccheri; l’acido cianidrico alle basi azotate e agli amminoacidi. Molecole così semplici e diffuse sono fra i precursori più studiati.',
    choices=[
        ('la formaldeide gli zuccheri, l’acido cianidrico basi azotate e amminoacidi', None),
        ('entrambe soltanto lipidi', 'Gli acidi grassi richiedono lunghe catene di carbonio.'),
        ('la formaldeide le basi azotate, l’acido cianidrico gli zuccheri', 'Le due molecole sono scambiate.'),
        ('proteine già formate', 'Le proteine richiedono amminoacidi e condensazione.'),
        ('soltanto anidride carbonica', 'Le due molecole reagiscono formando molecole più complesse.'),
    ],
)

m(
    'pb04-omologhi',
    'amminoacidi nei meteoriti',
    [k('amminoacidi nei meteoriti')],
    'media',
    90,
    [v('n', 1, 7), v('q', 0.5, 5.0, 0.1)],
    ['abs(n)'],
    'q*(75.067+14.027*n)',
    'risposta-q*(75.067+14.027*n)',
    'Le condriti carbonacee contengono amminoacidi che le proteine non usano, come quello di formula \\(\\mathrm{C_{{{2+n}}}H_{{{5+2*n}}}NO_2}\\). Quanti milligrammi pesano \\({{q|1}}\\ \\mathrm{mmol}\\) di questo amminoacido, con C \\(12{,}011\\), H \\(1{,}008\\), N \\(14{,}007\\), O \\(15{,}999\\ \\mathrm{g/mol}\\)?',
    'Si sommano le masse: \\({{2+n}}\\cdot12{,}011+{{5+2*n}}\\cdot1{,}008+14{,}007+2\\cdot15{,}999\\simeq{{75.067+14.027*n|2}}\\ \\mathrm{g/mol}\\), e \\({{q|1}}\\ \\mathrm{mmol}\\) pesano \\({{risposta|1}}\\ \\mathrm{mg}\\). Ogni gruppo \\(\\mathrm{CH_2}\\) in più aggiunge \\(14{,}03\\ \\mathrm{g/mol}\\) alla glicina.',
    format='\\({{valore|1}}\\ \\mathrm{mg}\\)',
    distractors=[
        ('q*(75.067+14.027*n-14.007)', 'L’azoto fa parte della molecola.'),
        ('q*(75.067+14.027*n)/1000', 'Millimoli per grammi per mole danno milligrammi.'),
        ('(75.067+14.027*n)/q', 'La massa è il prodotto delle millimoli per la massa molare.'),
        ('q*((2+n)*12.011+(5+2*n)*1.008)', 'Vanno sommati anche azoto e ossigeno.'),
    ],
)

m(
    'pb04-contaminazione',
    'meteoriti e contaminazione',
    [k('amminoacidi nei meteoriti'), k('condriti carbonacee')],
    'media',
    80,
    [v('s', 60, 99)],
    ['abs(s)'],
    '1',
    '0',
    'In una condrite carbonacea si contano \\({{s}}\\) amminoacidi diversi, la maggior parte assenti dalle proteine terrestri. Perché questo esclude una contaminazione biologica?',
    'Una contaminazione terrestre porterebbe i venti amminoacidi delle proteine. Decine di specie che la biologia non usa indicano una sintesi chimica avvenuta nel corpo da cui il meteorite proviene.',
    choices=[
        ('una contaminazione porterebbe soltanto i venti amminoacidi delle proteine', None),
        ('i meteoriti sono sterili per definizione', 'Un meteorite caduto può contaminarsi, e va controllato.'),
        (
            'gli amminoacidi terrestri si distruggono al contatto con la roccia',
            'Gli amminoacidi resistono a lungo nelle rocce.',
        ),
        ('i meteoriti contengono soltanto glicina', 'Le specie sono decine.'),
        ('la varietà dimostra che il meteorite ospitava la vita', 'Le molecole organiche si formano anche senza vita.'),
    ],
)

m(
    'pb04-condriti',
    'quanta glicina in un frammento',
    [k('condriti carbonacee')],
    'media',
    100,
    [v('g', 1, 100), v('c', 10, 60, 2)],
    ['abs(g)'],
    'g*c/75.07',
    'risposta-g*c/75.07',
    'Un frammento di \\({{g}}\\ \\mathrm g\\) di condrite carbonacea contiene \\({{c}}\\) parti per milione in massa di amminoacidi. Se fossero tutti glicina, \\(75{,}07\\ \\mathrm{g/mol}\\), quante micromoli sarebbero?',
    'La massa di amminoacidi è \\({{g}}\\cdot{{c}}\\cdot10^{-6}\\ \\mathrm g\\); divisa per la massa molare dà \\({{risposta|2}}\\ \\mathrm{\\mu mol}\\), cioè circa \\('
    + sci('risposta*6.022e17')
    + '\\) molecole.',
    format='\\({{valore|2}}\\ \\mathrm{\\mu mol}\\)',
    distractors=[
        ('g*c/75.07*1000', 'Una parte per milione vale \\(10^{-6}\\).'),
        ('g*c*75.07/1000', 'La massa va divisa per la massa molare.'),
        ('g*c/12.011', 'Va usata la massa molare della glicina.'),
        ('g*c/75.07/100', 'Le parti per milione si riferiscono alla massa intera del frammento.'),
    ],
)

m(
    'pb04-censimento',
    'il censimento delle molecole',
    [k('censimento delle molecole interstellari')],
    'base',
    70,
    [v('N', 380, 600, 10), v('r', 12, 22)],
    ['abs(N)'],
    '(N-350)/r',
    'risposta-(N-350)/r',
    'Nel 2026 il censimento delle molecole interstellari e circumstellari ne contava circa \\(350\\). Se le scoperte procedono al ritmo di \\({{r}}\\) all’anno, fra quanti anni si arriverà a \\({{N}}\\)?',
    'Mancano \\({{N-350}}\\) molecole; al ritmo di \\({{r}}\\) all’anno servono circa \\({{risposta|1}}\\) anni. Ogni nuova identificazione richiede molte righe alle frequenze previste dal laboratorio.',
    format='\\({{valore|1}}\\) anni',
    distractors=[
        ('N/r', 'Le prime \\(350\\) sono già state scoperte.'),
        ('(N+350)/r', 'Le prime 350 molecole sono già state scoperte.'),
        ('(N-350)*r', 'Il tempo è il numero mancante diviso per il ritmo.'),
        ('(N-350)/r/2', 'Il ritmo è già annuale.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('biology-04')
