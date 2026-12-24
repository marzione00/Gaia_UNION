# Banca di biology-05 «Meteoriti, comete e campioni di asteroidi» (2.6.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('biology-05')
k = lambda *p: cerca(C, *p)
B = Banca('biology-05', 79, 'Biologia', 'base', 'Meteoriti, comete e campioni di asteroidi · modelli parametrici')
m = B.modello


def sci(x, d=2):
    return '{{' + f'{x}/pow(10,floor(log10({x})))|{d}' + '}}\\cdot10^{' + '{{' + f'floor(log10({x}))' + '}}' + '}'


m(
    'pb05-neve',
    'la linea della neve',
    [k('disco protoplanetario')],
    'media',
    90,
    [v('T', 140, 185)],
    ['abs(T)'],
    'pow(278/T,2)',
    'risposta-pow(278/T,2)',
    'La temperatura di un corpo nero a distanza \\(d\\) dal Sole vale circa \\(278\\ \\mathrm K\\cdot(d/1\\ \\mathrm{UA})^{-1/2}\\). A quale distanza scende a \\({{T}}\\ \\mathrm K\\), la temperatura a cui il ghiaccio d’acqua si conserva?',
    'Da \\(278/\\sqrt d={{T}}\\) si ricava \\(\\sqrt d={{278/T|3}}\\), cioè \\(d\\simeq{{risposta|2}}\\ \\mathrm{UA}\\): la linea della neve cade nella parte esterna dell’attuale fascia degli asteroidi.',
    format='\\({{valore|2}}\\ \\mathrm{UA}\\)',
    distractors=[
        ('278/T', 'Quella è la radice della distanza: va elevata al quadrato.'),
        ('pow(T/278,2)', 'Il rapporto è rovesciato.'),
        ('sqrt(278/T)', 'La distanza cresce con il quadrato del rapporto fra le temperature.'),
        ('pow(278/T,2)*2', 'La formula dà la distanza in unità astronomiche, senza fattori.'),
    ],
)

m(
    'pb05-pianeti',
    'il disco protoplanetario',
    [k('disco protoplanetario')],
    'base',
    70,
    [v('d', 0.4, 1.9, 0.05)],
    ['abs(d)'],
    '1',
    '0',
    'Un planetesimo si forma nel disco protoplanetario a \\({{d|2}}\\ \\mathrm{UA}\\) dal Sole, dentro la linea della neve. Di che cosa è fatto?',
    'Dentro la linea della neve si condensano soltanto silicati e metalli: il planetesimo è di roccia e metallo, quasi privo di acqua e di composti volatili del carbonio. Da corpi così si formarono i pianeti rocciosi.',
    choices=[
        ('di roccia e metallo, quasi privo di acqua', None),
        ('soprattutto di ghiaccio d’acqua', 'Il ghiaccio si conserva oltre la linea della neve.'),
        ('di idrogeno ed elio', 'I gas leggeri restano nel disco o finiscono nei pianeti giganti.'),
        ('di materia organica e ghiaccio, come una cometa', 'Le comete si formarono nella zona dei pianeti giganti.'),
        ('di ferro puro', 'Silicati e metalli condensano insieme.'),
    ],
)

m(
    'pb05-condrule',
    'le condrule',
    [k('condrule')],
    'base',
    70,
    [v('d', 0.2, 2.0, 0.05)],
    ['abs(d)'],
    '1',
    '0',
    'In una condrite si osservano sferette di silicati di \\({{d|2}}\\ \\mathrm{mm}\\). Che cosa sono?',
    'Sono condrule: gocce di silicati fuse nella nebulosa solare nei primi milioni di anni, raffreddate in pochi minuti o ore. Danno il nome alle condriti, che dopo la loro formazione non hanno più fuso.',
    choices=[
        ('gocce fuse nella nebulosa solare e raffreddate in fretta', None),
        ('cellule fossili', 'Le condrule sono minerali, prive di qualunque struttura biologica.'),
        ('bolle di gas rimaste nella lava', 'Le condriti provengono da corpi mai fusi.'),
        ('cristalli di ghiaccio', 'Le condrule sono di silicati.'),
        ('frammenti di meteoriti ferrosi', 'Le condrule sono silicati, privi di leghe di ferro e nichel.'),
    ],
)

m(
    'pb05-accrezione',
    'l’accrezione',
    [k('accrezione')],
    'media',
    80,
    [v('c', 1, 99)],
    ['abs(c)'],
    '1',
    '0',
    'Nel disco, aggregati di \\({{c}}\\ \\mathrm{cm}\\) faticano a diventare corpi di un chilometro. Qual è il problema principale di questo stadio dell’accrezione?',
    'Corpi di quelle dimensioni rimbalzano invece di attaccarsi e derivano verso la stella; l’adesione funziona per le particelle piccole e la gravità per i corpi oltre il chilometro. Le ipotesi correnti invocano instabilità che concentrano le particelle in sciami che collassano per gravità propria.',
    choices=[
        ('rimbalzano invece di attaccarsi e derivano verso la stella', None),
        ('la gravità propria è già troppo forte', 'La gravità propria diventa dominante oltre il chilometro.'),
        ('il disco è privo di polvere', 'Il disco contiene polvere e condrule in abbondanza.'),
        ('si fondono subito per l’alluminio 26', 'La fusione riguarda corpi di centinaia di chilometri.'),
        ('vengono distrutti dal vento solare', 'Il problema è meccanico, legato agli urti e alla deriva.'),
    ],
)

m(
    'pb05-alluminio',
    'la fonte di calore degli asteroidi',
    [k('differenziazione'), k('datazione radiometrica')],
    'media',
    90,
    [v('t', 0.2, 6.0, 0.1)],
    ['max(0,abs(pow(0.5,t/0.717)*100-50)-3)'],
    'pow(0.5,t/0.717)*100',
    'risposta-pow(0.5,t/0.717)*100',
    'L’alluminio 26 ha un tempo di dimezzamento di \\(0{,}717\\) milioni di anni. Un planetesimo si forma \\({{t|1}}\\) milioni di anni dopo le prime particelle solide. Quale percentuale dell’alluminio 26 iniziale contiene ancora?',
    'Sono passati \\({{t/0.717|2}}\\) tempi di dimezzamento: resta \\(0{,}5^{ {{t/0.717|2}} }\\), cioè il \\({{risposta|1}}\\%\\). I corpi formati presto ne avevano abbastanza per fondere e differenziarsi.',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('exp(-t)*100', 'Il decadimento procede con un dimezzamento ogni 0,717 milioni di anni.'),
        ('pow(0.5,t)*100', 'Il tempo va misurato in tempi di dimezzamento.'),
        ('100-pow(0.5,t/0.717)*100', 'Quella è la frazione già decaduta.'),
        (
            'pow(0.5,t/0.717)*50',
            'Il numero di dimezzamenti è il tempo diviso per 0,717 milioni di anni, senza altri fattori.',
        ),
    ],
)

m(
    'pb05-differenziazione',
    'corpi fusi e corpi primitivi',
    [k('differenziazione'), k('meteoriti ferrose'), k('acondriti')],
    'base',
    70,
    [v('r', 100, 900, 20)],
    ['abs(r)'],
    '1',
    '0',
    'Un asteroide di \\({{r}}\\ \\mathrm{km}\\) fonde per il calore radioattivo e si separa in strati. Più tardi una collisione lo frantuma. Da quale parte vengono i meteoriti ferrosi?',
    'Nella differenziazione il ferro, più denso, sprofonda e forma un nucleo; i silicati restano sopra come mantello e crosta. I meteoriti ferrosi vengono dal nucleo, le acondriti dalla crosta o dal mantello, i meteoriti misti dal confine fra i due.',
    choices=[
        ('dal nucleo', None),
        ('dalla crosta', 'Dalla crosta vengono le acondriti.'),
        ('dal confine fra nucleo e mantello', 'Da lì vengono i meteoriti misti ferro-silicato.'),
        ('da regioni mai fuse', 'Le parti mai fuse danno le condriti.'),
        ('dal ghiaccio superficiale', 'Il ghiaccio fonde e circola nella roccia, senza formare meteoriti metallici.'),
    ],
)

m(
    'pb05-cadute',
    'classificare i meteoriti',
    [k('classificazione dei meteoriti'), k('condriti carbonacee')],
    'media',
    90,
    [v('N', 200, 5000, 100), vs('fc', [86, 85, 87]), vs('cc', [4, 5, 6])],
    ['abs(N)'],
    'N*fc/100*cc/100',
    'risposta-N*fc/100*cc/100',
    'Fra le cadute osservate le condriti sono l’\\({{fc}}\\%\\), e fra le condriti le carbonacee sono il \\({{cc}}\\%\\). Su \\({{N}}\\) cadute, quante condriti carbonacee ci si aspetta?',
    'Le due frazioni si moltiplicano: \\({{N}}\\cdot{{fc/100|2}}\\cdot{{cc/100|2}}\\simeq{{risposta|1}}\\). Le condriti carbonacee sono rare, e per questo ogni caduta è preziosa.',
    format='\\({{valore|1}}\\)',
    distractors=[
        ('N*cc/100', 'Il secondo valore è una frazione delle condriti.'),
        ('N*fc/100', 'Quelle sono tutte le condriti.'),
        ('N*(fc+cc)/100', 'Le frazioni si moltiplicano.'),
        ('N*fc/100*(100-cc)/100', 'Quelle sono le altre condriti.'),
    ],
)

m(
    'pb05-ordinarie',
    'condriti ordinarie e carbonacee',
    [k('condriti ordinarie'), k('condriti carbonacee')],
    'media',
    80,
    [v('p', 0.5, 6.0, 0.1)],
    ['abs(p)'],
    '1',
    '0',
    'Una condrite appena caduta contiene il \\({{p|1}}\\%\\) di carbonio in massa e minerali argillosi formati in acqua. A quale gruppo appartiene, con ogni probabilità?',
    'Le condriti ordinarie, le più comuni fra le cadute, hanno dallo 0,02 allo 0,1% di carbonio e quasi niente acqua; le carbonacee, molto più rare, fino a qualche per cento di carbonio e argille formate quando il ghiaccio dei loro corpi di origine fuse.',
    choices=[
        ('condriti carbonacee', None),
        ('condriti ordinarie', 'Le ordinarie contengono al massimo circa lo 0,1% di carbonio.'),
        ('meteoriti ferrosi', 'I ferrosi sono leghe di ferro e nichel.'),
        ('acondriti', 'Le acondriti sono rocce ignee, fuse e prive di argille.'),
        ('meteoriti marziani', 'I meteoriti marziani sono acondriti.'),
    ],
)

m(
    'pb05-acondriti',
    'rocce fuse da altri mondi',
    [k('acondriti')],
    'base',
    70,
    [v('m', 10, 900, 10)],
    ['abs(m)'],
    '1',
    '0',
    'Un meteorite di \\({{m}}\\ \\mathrm g\\), trovato in Antartide, è una roccia ignea con la composizione dei basalti di Marte. Come si classifica?',
    'È un’acondrite: una roccia formata dalla fusione del suo corpo di origine. Fra le acondriti ci sono i meteoriti lunari e marziani.',
    choices=[
        ('acondrite', None),
        ('condrite carbonacea', 'Le condriti non hanno mai fuso.'),
        ('condrite ordinaria', 'Le condriti non hanno mai fuso.'),
        ('meteorite ferroso', 'Un basalto è di silicati.'),
        ('micrometeorite', 'Le micrometeoriti misurano frazioni di millimetro.'),
    ],
)

m(
    'pb05-carbonio',
    'il carbonio di Murchison',
    [k('meteorite di Murchison')],
    'media',
    90,
    [v('f', 1.5, 2.5, 0.1), v('c', 20, 80, 2)],
    ['abs(f*1e4/c-round(f*1e4/c))'],
    'f/100/(c*1e-6)',
    'risposta-f/100/(c*1e-6)',
    'Murchison contiene circa il \\({{f|1}}\\%\\) in massa di carbonio e \\({{c}}\\) parti per milione di amminoacidi. Quante volte la massa del carbonio supera quella degli amminoacidi?',
    'Il rapporto è \\(({{f|1}}/100)/({{c}}\\cdot10^{-6})\\simeq{{risposta|0}}\\). Gli amminoacidi sono una frazione piccola della materia organica, che per la maggior parte è una materia macromolecolare insolubile.',
    format='\\({{valore|0}}\\)',
    distractors=[
        ('f*1e3/c', 'Un percento vale \\(10^{-2}\\).'),
        ('c/f', 'Il rapporto è rovesciato, e le unità vanno uniformate.'),
        ('f*1e6/c', 'La percentuale va divisa per cento.'),
        ('f*1e4', 'Il carbonio va confrontato con la massa degli amminoacidi.'),
    ],
)

m(
    'pb05-insolubile',
    'la materia organica di Murchison',
    [k('meteorite di Murchison')],
    'base',
    70,
    [v('g', 5, 200, 5)],
    ['abs(g)'],
    '1',
    '0',
    'Si estraggono \\({{g}}\\ \\mathrm g\\) di Murchison con acqua e solventi. Dove si trova la maggior parte del carbonio?',
    'La maggior parte del carbonio è in una materia macromolecolare insolubile, simile al cherogene, fatta di anelli aromatici uniti da ponti di carbonio, ossigeno, azoto e zolfo. Le molecole solubili sono una parte minore, ma variatissima.',
    choices=[
        ('in una materia macromolecolare insolubile', None),
        ('negli amminoacidi', 'Gli amminoacidi sono decine di parti per milione.'),
        ('nell’anidride carbonica intrappolata', 'Il carbonio è in gran parte organico e solido.'),
        ('in microrganismi fossili', 'Nessun microrganismo è stato trovato nel meteorite.'),
        ('nel ribosio', 'Il ribosio è presente in tracce.'),
    ],
)

m(
    'pb05-amminoacidi',
    'amminoacidi nei meteoriti',
    [k('amminoacidi nei meteoriti')],
    'base',
    70,
    [v('n', 70, 99)],
    ['abs(n)'],
    '1',
    '0',
    'In una condrite carbonacea si identificano \\({{n}}\\) amminoacidi diversi. Che cosa hanno di notevole?',
    'Soltanto una parte appartiene ai venti delle proteine; gli altri, come l’isovalina e l’acido α-amminoisobutirrico, sono rarissimi o assenti negli organismi. Le loro abbondanze calano al crescere del numero di atomi di carbonio, come in una sintesi chimica casuale.',
    choices=[
        ('molti sono assenti dalle proteine degli organismi', None),
        ('sono tutti amminoacidi delle proteine', 'La maggior parte non compare nelle proteine.'),
        ('sono tutti nella forma sinistra', 'Molti sono presenti nelle due forme in quantità uguali o quasi.'),
        ('formano proteine già complete', 'Si trovano come molecole libere.'),
        ('vengono tutti da una contaminazione', 'Composizione, chiralità e isotopi escludono la contaminazione.'),
    ],
)

RIF = '0.0111802'
m(
    'pb05-delta',
    'la firma isotopica',
    [k('contaminazione dei campioni')],
    'alta',
    110,
    [v('r', 108000, 117500, 25)],
    ['max(0,abs((r*1e-7/0.0111802-1)*1000)-5)'],
    f'(r*1e-7/{RIF}-1)*1000',
    f'risposta-(r*1e-7/{RIF}-1)*1000',
    'Il rapporto \\(^{13}\\mathrm C/^{12}\\mathrm C\\) di un amminoacido estratto da un meteorite vale \\({{r*1e-7|7}}\\), e quello del riferimento \\(0{,}0111802\\). Quanto vale \\(\\delta^{13}\\mathrm C=(R/R_\\mathrm{rif}-1)\\cdot1000\\)?',
    'Si ottiene \\(\\delta^{13}\\mathrm C\\simeq{{risposta|1}}\\,‰\\). La materia organica biologica sta fra \\(-20\\) e \\(-30\\,‰\\); valori positivi indicano una sintesi avvenuta fuori dalla Terra.',
    format='\\({{valore|1}}\\,‰\\)',
    distractors=[
        (f'({RIF}/(r*1e-7)-1)*1000', 'Il campione sta al numeratore.'),
        (f'(r*1e-7/{RIF}-1)*100', 'La notazione delta è in parti per mille.'),
        (f'(r*1e-7-{RIF})*1000', 'La differenza va divisa per il rapporto di riferimento.'),
        (f'(r*1e-7/{RIF}-1)*1000+10', 'La formula è proprio \\((R/R_\\mathrm{rif}-1)\\cdot1000\\).'),
    ],
)

m(
    'pb05-contaminazione',
    'come si esclude la contaminazione',
    [k('contaminazione dei campioni')],
    'media',
    80,
    [v('d', 10, 60)],
    ['abs(d)'],
    '1',
    '0',
    'Le basi azotate estratte da un meteorite hanno \\(\\delta^{13}\\mathrm C=+{{d}}\\,‰\\). Perché questo valore esclude una contaminazione terrestre?',
    'La vita terrestre preferisce l’isotopo leggero, e la sua materia organica ha in genere \\(\\delta^{13}\\mathrm C\\) fra \\(-20\\) e \\(-30\\,‰\\). Un valore positivo richiede una sintesi avvenuta fuori dalla Terra: è il più forte dei tre argomenti, insieme alla composizione e alla chiralità.',
    choices=[
        ('la materia organica terrestre ha valori negativi, fra −20 e −30 ‰', None),
        ('tutti i valori positivi sono errori di misura', 'Valori positivi sono stati misurati più volte.'),
        ('i batteri preferiscono il carbonio-13', 'La vita preferisce il carbonio-12, più leggero.'),
        ('il carbonio-13 è radioattivo', 'Entrambi gli isotopi sono stabili.'),
        (
            'il valore indica che il meteorite ospitava la vita',
            'L’arricchimento indica una sintesi chimica extraterrestre.',
        ),
    ],
)

m(
    'pb05-densita',
    'il nucleo cometario',
    [k('nucleo cometario')],
    'media',
    90,
    [v('M', 0.5, 20.0, 0.5), v('V', 5, 60)],
    ['max(0,M*1e4/V-200)*max(0,900-M*1e4/V)*abs(M*1e4/V-500)'],
    'M*1e13/(V*1e9)',
    'risposta-M*1e13/(V*1e9)',
    'Il nucleo di una cometa ha massa di \\({{M|1}}\\cdot10^{13}\\ \\mathrm{kg}\\) e volume di \\({{V}}\\ \\mathrm{km^3}\\). Quanto vale la sua densità?',
    'Un chilometro cubo vale \\(10^9\\ \\mathrm{m^3}\\): \\(\\rho={{risposta|0}}\\ \\mathrm{kg/m^3}\\). Per 67P Rosetta misurò circa \\(530\\ \\mathrm{kg/m^3}\\), metà della densità dell’acqua: un aggregato molto poroso di ghiaccio e polvere.',
    format='\\({{valore|0}}\\ \\mathrm{kg/m^3}\\)',
    distractors=[
        ('M*1e13/(V*1e6)', 'Un chilometro cubo vale un miliardo di metri cubi.'),
        ('M*1e12/(V*1e9)', 'La massa vale \\(M\\cdot10^{13}\\ \\mathrm{kg}\\).'),
        ('M*1e13/(4/3*pi*V*1e9)', 'Il volume è già dato, e la formula della sfera è superflua.'),
        ('1000-M*1e13/(V*1e9)', 'Quella è la differenza dalla densità dell’acqua.'),
    ],
)

m(
    'pb05-code',
    'le comete',
    [k('comete')],
    'base',
    70,
    [v('a', 0.3, 3.0, 0.1)],
    ['abs(a)'],
    '1',
    '0',
    'Una cometa passa a \\({{a|1}}\\ \\mathrm{UA}\\) dal Sole e sviluppa due code. Come è orientata la coda di ioni?',
    'La coda di ioni, dritta e bluastra, è spinta dal vento solare e punta sempre in direzione opposta al Sole. Quella di polvere, curva e chiara, segue in parte l’orbita.',
    choices=[
        ('in direzione opposta al Sole, dritta', None),
        ('lungo l’orbita, dietro la cometa', 'Così si comporta in parte la coda di polvere.'),
        ('verso il Sole', 'Il vento solare spinge gli ioni lontano dal Sole.'),
        ('verso la Terra', 'L’orientazione dipende dal Sole.'),
        ('in una direzione casuale', 'L’orientazione è fissata dal vento solare.'),
    ],
)

m(
    'pb05-serbatoi',
    'da dove vengono le comete',
    [k('comete')],
    'media',
    80,
    [v('P', 200, 9000, 100)],
    ['abs(P)'],
    '1',
    '0',
    'Una cometa ha un periodo orbitale di \\({{P}}\\) anni. Da quale serbatoio proviene, con ogni probabilità?',
    'Le comete di lungo periodo, oltre duecento anni, arrivano dalla nube di Oort, un serbatoio sferico a decine di migliaia di unità astronomiche; quelle di corto periodo vengono per lo più dalla fascia di Kuiper e dal disco disperso oltre Nettuno.',
    choices=[
        ('dalla nube di Oort', None),
        ('dalla fascia di Kuiper', 'Da lì vengono soprattutto le comete di corto periodo.'),
        ('dalla fascia principale degli asteroidi', 'Le comete si formarono nella zona dei pianeti giganti.'),
        ('da un’altra galassia', 'Le comete appartengono al sistema solare.'),
        ('dalla superficie di Giove', 'Giove le devia, senza produrle.'),
    ],
)

m(
    'pb05-ritorno',
    'riportare i campioni a Terra',
    [k('missioni di ritorno')],
    'base',
    70,
    [v('g', 5, 125)],
    ['abs(g)'],
    '1',
    '0',
    'Una sonda riporta a Terra \\({{g}}\\ \\mathrm g\\) di un asteroide carbonaceo, conservati in azoto puro. Che cosa permette di vedere, rispetto a un meteorite caduto?',
    'Un meteorite perde in poco tempo i sali più solubili, come carbonati e fosfati di sodio, e può essere contaminato. Un campione raccolto e sigillato conserva la composizione originale e ha una provenienza nota.',
    choices=[
        ('la composizione originale, con i sali solubili e senza contaminazione', None),
        ('microrganismi vivi', 'Nessun campione ha mostrato organismi.'),
        ('soltanto i minerali più resistenti al calore', 'I campioni conservano anche sali e molecole fragili.'),
        ('l’età dell’universo', 'I campioni raccontano la storia del sistema solare.'),
        ('acqua liquida in grande quantità', 'L’acqua è legata nei minerali.'),
    ],
)

m(
    'pb05-bennu',
    'i campioni di Bennu',
    [k('missioni di ritorno')],
    'media',
    80,
    [v('y', 2025, 2045)],
    ['abs(y)'],
    '1',
    '0',
    'Nel \\({{y}}\\) uno studente rilegge le prime analisi dei campioni di Bennu. Quale scoperta indica che il corpo di origine ha ospitato acqua salata in evaporazione?',
    'Nei campioni c’è una sequenza di carbonati, fosfati, solfati, cloruri e fluoruri di sodio, la stessa che si deposita quando una salamoia evapora. Gli stessi campioni contengono le cinque basi azotate e amminoacidi nelle due forme speculari.',
    choices=[
        ('una sequenza di sali di sodio tipica di una salamoia che evapora', None),
        ('fossili di alghe', 'Nessun organismo è stato trovato.'),
        ('ferro metallico puro', 'Il ferro metallico indica fusione, senza legame con la salamoia.'),
        ('soltanto amminoacidi sinistri', 'Gli amminoacidi compaiono nelle due forme in quantità quasi uguali.'),
        ('ghiaccio d’acqua ancora liquido', 'L’acqua è legata nei minerali.'),
    ],
)

m(
    'pb05-dh',
    'il rapporto D/H',
    [k('rapporto fra deuterio')],
    'media',
    90,
    [v('x', 1.2, 6.0, 0.02)],
    ['abs(5*x-round(5*x))'],
    'x*1e-4/2e-5',
    'risposta-x*1e-4/2e-5',
    'L’idrogeno della nebulosa solare aveva \\(\\mathrm{D/H}\\simeq2\\cdot10^{-5}\\). Un campione d’acqua di un corpo del sistema solare ha \\(\\mathrm{D/H}={{x|2}}\\cdot10^{-4}\\). Di quante volte è arricchito in deuterio?',
    'Il rapporto è \\({{x|2}}\\cdot10^{-4}/(2\\cdot10^{-5})\\simeq{{risposta|1}}\\). La chimica a bassa temperatura arricchisce l’acqua di deuterio; gli oceani, con \\(1{,}56\\cdot10^{-4}\\), sono circa otto volte più ricchi della nebulosa.',
    format='\\({{valore|1}}\\)',
    distractors=[
        ('x*1e-4/2e-4', 'La nebulosa aveva \\(2\\cdot10^{-5}\\).'),
        ('x*1e-4/2e-6', 'La nebulosa aveva \\(2\\cdot10^{-5}\\).'),
        ('x*1e-4/1.56e-4', 'Il confronto va fatto con l’idrogeno della nebulosa.'),
        ('(x*1e-4-2e-5)/2e-5', 'L’arricchimento è il rapporto fra i due valori.'),
    ],
)

m(
    'pb05-miscela',
    'l’origine dell’acqua',
    [k('origine dell')],
    'alta',
    110,
    [v('a', 1.30, 1.50, 0.02), v('c', 2.5, 5.5, 0.1)],
    ['abs(c-a)'],
    '(1.56-a)/(c-a)*100',
    'risposta-(1.56-a)/(c-a)*100',
    'Si supponga che l’acqua terrestre, \\(\\mathrm{D/H}=1{,}56\\cdot10^{-4}\\), sia una miscela di acqua asteroidale, \\({{a|2}}\\cdot10^{-4}\\), e di acqua di comete, \\({{c|1}}\\cdot10^{-4}\\). Quale percentuale viene dalle comete?',
    'Con una frazione \\(x\\) di acqua cometaria: \\(x\\,{{c|1}}+(1-x)\\,{{a|2}}=1{,}56\\), da cui \\(x=(1{,}56-{{a|2}})/({{c|1}}-{{a|2}})\\simeq{{risposta|1}}\\%\\). Le comete come 67P possono aver fornito al più una piccola frazione degli oceani.',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('(c-1.56)/(c-a)*100', 'Quella è la frazione di acqua asteroidale.'),
        ('1.56/c*100', 'Va considerata anche l’acqua asteroidale.'),
        ('(1.56-a)/c*100', 'Il denominatore è la differenza fra i due valori estremi.'),
        ('(1.56-a)/(c+a)*100', 'Il denominatore è la differenza fra i due valori estremi.'),
    ],
)

m(
    'pb05-oceani',
    'quanto materiale per gli oceani',
    [k('origine dell')],
    'media',
    90,
    [v('w', 3, 20, 0.2)],
    ['abs(w-10)'],
    '1.4e21/(w/100)/5.97e24*100',
    'risposta-1.4e21/(w/100)/5.97e24*100',
    'Gli oceani hanno massa \\(1{,}4\\cdot10^{21}\\ \\mathrm{kg}\\), la Terra \\(5{,}97\\cdot10^{24}\\ \\mathrm{kg}\\). Se l’acqua fosse arrivata con condriti carbonacee contenenti il \\({{w|1}}\\%\\) d’acqua, quale percentuale della massa terrestre servirebbe?',
    'Servono \\(1{,}4\\cdot10^{21}/{{w/100|2}}\\ \\mathrm{kg}\\) di materiale, cioè il \\({{risposta|2}}\\%\\) della massa della Terra: un contributo piccolo, compatibile con gli ultimi stadi dell’accrescimento.',
    format='\\({{valore|2}}\\%\\)',
    distractors=[
        ('1.4e21/5.97e24*100', 'Quella è la frazione dell’acqua stessa: il materiale ne contiene solo una parte.'),
        ('1.4e21/(w/100)/5.97e24*1000', 'Per la percentuale si moltiplica per cento.'),
        ('1.4e21/(w/100)/5.97e22*100', 'La massa della Terra vale \\(5{,}97\\cdot10^{24}\\ \\mathrm{kg}\\).'),
        ('5.97e24*(w/100)/1.4e21', 'Il rapporto è rovesciato.'),
    ],
)

m(
    'pb05-uranio',
    'la datazione radiometrica',
    [k('datazione radiometrica')],
    'alta',
    120,
    [v('q', 0.30, 1.20, 0.01)],
    ['max(0,abs(4.468*q-4.468/ln(2)*ln(1+q))-0.15)'],
    '4.468/ln(2)*ln(1+q)',
    'risposta-4.468/ln(2)*ln(1+q)',
    'In un minerale di un meteorite il rapporto fra piombo-206 radiogenico e uranio-238 vale \\({{q|2}}\\). Con un tempo di dimezzamento di \\(4{,}468\\) miliardi di anni e \\(t=\\frac{t_{1/2}}{\\ln2}\\ln(1+D/N)\\), quanti miliardi di anni ha il minerale?',
    'La costante di decadimento è \\(\\lambda=\\ln2/4{,}468\\) per miliardo di anni; \\(t=\\ln(1+{{q|2}})/\\lambda\\simeq{{risposta|2}}\\) miliardi di anni. I meteoriti più antichi danno \\(4{,}567\\) miliardi di anni.',
    format='\\({{valore|2}}\\) miliardi di anni',
    distractors=[
        ('4.468*q', 'Il prodotto cresce in modo esponenziale, e il tempo dipende dal logaritmo.'),
        (
            'ln(1+q)/4.468',
            'La costante di decadimento vale \\(\\ln2/t_{1/2}\\), e il tempo è \\(\\ln(1+D/N)/\\lambda\\).',
        ),
        ('4.468*ln(1+q)', 'Il tempo di dimezzamento va diviso per \\(\\ln2\\).'),
        ('4.468*log10(1+q)/log10(2)/2', 'La formula contiene \\(\\ln(1+D/N)/\\lambda\\).'),
    ],
    avanzato=True,
)

m(
    'pb05-micrometeoriti',
    'le micrometeoriti',
    [k('micrometeoriti')],
    'media',
    90,
    [v('F', 2000, 40000, 200)],
    ['abs(F/510-round(F/510))'],
    'F*1e6/5.1e8',
    'risposta-F*1e6/5.1e8',
    'Ogni anno raggiungono il suolo circa \\({{F}}\\) tonnellate di micrometeoriti, distribuite uniformemente sulla superficie terrestre, \\(5{,}1\\cdot10^{8}\\ \\mathrm{km^2}\\). Quanti grammi cadono ogni anno su un chilometro quadrato?',
    'Una tonnellata vale \\(10^6\\ \\mathrm g\\): \\({{F}}\\cdot10^6/5{,}1\\cdot10^8\\simeq{{risposta|1}}\\ \\mathrm g\\) per chilometro quadrato all’anno. Su un tetto se ne trovano poche, e vanno distinte dalle sferette industriali.',
    format='\\({{valore|1}}\\ \\mathrm g\\)',
    distractors=[
        ('F*1e6/5.1e8*10', 'La superficie vale \\(5{,}1\\cdot10^{8}\\ \\mathrm{km^2}\\), con esponente otto.'),
        ('F/5.1e8*1e9', 'Una tonnellata vale un milione di grammi.'),
        ('F*1e6/5.1e8/12', 'Quella sarebbe la quantità in un mese.'),
        ('F*1e6/5.1e6', 'La superficie della Terra vale \\(5{,}1\\cdot10^{8}\\ \\mathrm{km^2}\\).'),
    ],
)

m(
    'pb05-apporto',
    'l’apporto di materia organica',
    [k('apporto di materia organica')],
    'media',
    100,
    [v('F', 5, 50, 5), v('f', 2, 10), v('t', 50, 300, 25)],
    ['abs(F*f*t/550-round(F*f*t/550))'],
    'F*f*t/550',
    'risposta-F*f*t/550',
    'Un flusso di \\({{F}}\\cdot10^6\\ \\mathrm{kg}\\) all’anno di polvere e meteoriti, con il \\({{f}}\\%\\) di materia organica, continua per \\({{t}}\\) milioni di anni. A quale percentuale del carbonio di tutti gli organismi viventi di oggi, circa \\(5{,}5\\cdot10^{14}\\ \\mathrm{kg}\\), corrisponde la materia organica arrivata?',
    'Con \\(M=F\\,(f/100)\\,t\\) arrivano \\('
    + sci('F*f*t*1e10')
    + '\\ \\mathrm{kg}\\), cioè il \\({{risposta|2}}\\%\\) della biomassa attuale. Il flusso dei primi centinaia di milioni di anni era probabilmente molto più alto.',
    format='\\({{valore|2}}\\%\\)',
    distractors=[
        ('F*t/5.5', 'Soltanto una parte del flusso è materia organica.'),
        ('F*f*t/5.5', 'La percentuale di materia organica va divisa per cento.'),
        ('F*f*t/550/100', 'Il rapporto va espresso in percento.'),
        ('F*f/550', 'Il flusso annuo va moltiplicato per la durata.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('biology-05')
