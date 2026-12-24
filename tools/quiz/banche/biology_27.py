# Banca di biology-27 «Cercare la vita su Marte» (2.6.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('biology-27')
k = lambda *p: cerca(C, *p)
B = Banca('biology-27', 101, 'Biologia', 'base', 'Cercare la vita su Marte · modelli parametrici')
m = B.modello


def sci(x, d=2):
    return '{{' + f'{x}/pow(10,floor(log10({x})))|{d}' + '}}\\cdot10^{' + '{{' + f'floor(log10({x}))' + '}}' + '}'


m(
    'pb27-decadimento',
    'un gas senza sorgenti',
    [k('tempo di vita'), k('metano')],
    'media',
    90,
    [v('c0', 1, 50), v('tau', 100, 600, 50), v('t', 50, 2000, 50)],
    ['max(0,t/tau-0.2)', 'max(0,5-t/tau)'],
    'c0*exp(-t/tau)',
    'risposta/(c0*exp(-t/tau))-1',
    'Nell’atmosfera di un pianeta il metano, senza sorgenti, decade con tempo di vita \\(\\tau={{tau}}\\) anni. Partendo da \\({{c0}}\\) parti per miliardo, quanto ne resta dopo \\({{t}}\\) anni?',
    'Si ha \\(c=c_0e^{-t/\\tau}={{c0}}\\cdot e^{-{{t/tau|2}}}\\simeq'
    + sci('risposta')
    + '\\) parti per miliardo. Dopo un tempo di vita resta il 37%: su pochi anni il metano dovrebbe comportarsi come un gas stabile e ben mescolato.',
    format='\\(' + sci('valore') + '\\) ppb',
    distractors=[
        (
            'c0*pow(2,-t/tau)',
            'Il tempo di vita riduce di un fattore \\(e\\), e il dimezzamento richiede \\(\\tau\\ln2\\).',
        ),
        ('c0*exp(-tau/t)', 'All’esponente compare \\(t/\\tau\\).'),
        ('c0*pow(10,-t/tau)', 'Il tempo di vita è definito con il fattore \\(e\\).'),
        ('c0*tau/t', 'La diminuzione è esponenziale.'),
    ],
)

m(
    'pb27-dimezzamento',
    'tempo di vita e dimezzamento',
    [k('tempo di vita')],
    'base',
    70,
    [v('tau', 50, 1000, 10)],
    ['abs(tau)'],
    'tau*ln(2)',
    'risposta-tau*ln(2)',
    'Un gas ha tempo di vita \\(\\tau={{tau}}\\) anni. Dopo quanti anni la sua concentrazione si dimezza, in assenza di sorgenti?',
    'Si ha \\(t_{1/2}=\\tau\\ln2\\simeq0{,}693\\cdot{{tau}}\\simeq{{risposta|0}}\\) anni. Dopo un tempo di vita resta il 37%, dopo un dimezzamento il 50%: confondere i due tempi sbaglia le stime di circa un terzo.',
    format='\\({{valore|0}}\\) anni',
    distractors=[
        ('tau/2', 'Il dimezzamento vale \\(\\tau\\ln2\\).'),
        ('tau', 'Dopo un tempo di vita resta il 37%.'),
        ('tau/ln(2)', 'Il fattore \\(\\ln2\\) moltiplica il tempo di vita.'),
        ('tau*ln(10)', 'Quello è il tempo per una riduzione di dieci volte.'),
    ],
)

m(
    'pb27-uno-per-cento',
    'quanto resta e quando',
    [k('tempo di vita'), k('metano')],
    'media',
    90,
    [v('tau', 100, 600, 25), vs('p', [1, 5, 10, 25])],
    ['abs(tau)'],
    'tau*ln(100/p)',
    'risposta-tau*ln(100/p)',
    'Con tempo di vita \\(\\tau={{tau}}\\) anni, dopo quanto tempo resta il \\({{p}}\\%\\) del metano iniziale?',
    'Si impone \\(e^{-t/\\tau}={{p/100}}\\), cioè \\(t=\\tau\\ln({{100/p|0}})\\simeq{{risposta|0}}\\) anni.',
    format='\\({{valore|0}}\\) anni',
    distractors=[
        ('tau*log10(100/p)', 'La legge esponenziale richiede il logaritmo naturale.'),
        ('tau*100/p', 'Serve il logaritmo del rapporto.'),
        ('tau*(1-p/100)', 'La diminuzione è esponenziale.'),
        ('tau*ln(100/p)/ln(2)', 'All’esponente compare \\(t/\\tau\\), senza fattori di dimezzamento.'),
    ],
)

m(
    'pb27-stagioni',
    'un tempo di vita dalle stagioni',
    [k('tempo di vita'), k('metano')],
    'alta',
    110,
    [v('c0', 0.40, 1.00, 0.05), v('c', 0.10, 0.35, 0.01), v('t', 100, 400, 10)],
    ['max(0,c0/c-1.2)'],
    't/ln(c0/c)',
    'risposta-t/ln(c0/c)',
    'In un cratere il metano scende da \\({{c0|2}}\\) a \\({{c|2}}\\) parti per miliardo in \\({{t}}\\) giorni, senza sorgenti apparenti. Quale tempo di vita implica la legge esponenziale?',
    'Da \\(c=c_0e^{-t/\\tau}\\) si ricava \\(\\tau=t/\\ln(c_0/c)={{t}}/\\ln{{c0/c|2}}\\simeq{{risposta|0}}\\) giorni, centinaia di volte meno del tempo di vita fotochimico di circa trecento anni: servirebbe un pozzo sconosciuto.',
    format='\\({{valore|0}}\\) giorni',
    distractors=[
        ('t/(c0/c)', 'Serve il logaritmo del rapporto.'),
        ('t*ln(c0/c)', 'Il tempo di vita è il tempo diviso per il logaritmo.'),
        ('t/log10(c0/c)', 'La legge esponenziale richiede il logaritmo naturale.'),
        ('t/ln(c0/c)*ln(2)', 'La domanda chiede il tempo di vita; il dimezzamento è un altro tempo.'),
    ],
    avanzato=True,
)

m(
    'pb27-produzione',
    'quanto produrre per mantenere un gas',
    [k('tempo di vita')],
    'media',
    90,
    [v('Q', 100, 9900, 100), v('tau', 100, 600, 50)],
    ['abs(Q)'],
    'Q/tau',
    'risposta-Q/tau',
    'Un’atmosfera contiene \\({{Q}}\\) tonnellate di metano, con tempo di vita di \\({{tau}}\\) anni. Quale produzione annua mantiene costante la quantità?',
    'In stato stazionario la produzione bilancia la distruzione: \\(Q/\\tau={{Q}}/{{tau}}\\simeq{{risposta|1}}\\) tonnellate all’anno. La Terra ne emette circa 580 milioni di tonnellate all’anno.',
    format='\\({{valore|1}}\\) t/anno',
    distractors=[
        ('Q*tau', 'Il flusso è la quantità divisa per il tempo di vita.'),
        ('Q/(tau*ln(2))', 'Il flusso usa il tempo di vita, senza fattori di dimezzamento.'),
        ('2*Q/tau', 'Basta rimpiazzare ciò che si distrugge, \\(Q/\\tau\\) all’anno.'),
        ('Q*ln(2)/tau', 'Il flusso è semplicemente \\(Q/\\tau\\).'),
    ],
)

m(
    'pb27-metano-totale',
    'tutto il metano di Marte',
    [k('metano')],
    'media',
    110,
    [v('Ma', 2.0, 3.0, 0.1), v('x', 0.02, 10.0, 0.02)],
    ['abs(x)'],
    'Ma*1e16/0.04334*x*1e-9*16.04/1e6',
    'risposta/(Ma*1e16/0.04334*x*1e-9*16.04/1e6)-1',
    'L’atmosfera di Marte ha massa \\({{Ma|1}}\\cdot10^{16}\\ \\mathrm{kg}\\) e massa molare media 43,34 g/mol. Quante tonnellate di metano, 16,04 g/mol, contiene con una frazione molare di \\({{x|2}}\\) parti per miliardo?',
    'Le moli di gas sono \\({{Ma|1}}\\cdot10^{16}/0{,}04334\\simeq'
    + sci('Ma*1e16/0.04334')
    + '\\); quelle di metano \\({{x|2}}\\cdot10^{-9}\\) volte tanto. La massa è circa \\('
    + sci('risposta')
    + '\\) tonnellate.',
    format='\\(' + sci('valore') + '\\ \\mathrm t\\)',
    distractors=[
        ('Ma*1e16/0.04334*x*1e-9*16.04/1e3', 'Quel valore è in chilogrammi.'),
        ('Ma*1e16*x*1e-9/1e3', 'La frazione è molare: servono le masse molari.'),
        ('Ma*1e16/0.04334*x*1e-9*16.04', 'Quel valore è in grammi.'),
        ('Ma*1e16/43.34*x*1e-9*16.04/1e6', 'La massa molare va in chilogrammi per mole.'),
    ],
)

m(
    'pb27-isotopi',
    'carbonio leggero',
    [k('frazionamento isotopico')],
    'media',
    90,
    [v('d', -140, -20, 5)],
    ['abs(d)'],
    '11.113*(1+d/1000)',
    'risposta-11.113*(1+d/1000)',
    'Con \\(\\delta^{13}\\mathrm C=(R/R_\\mathrm{VPDB}-1)\\cdot1000\\) ‰ e \\(R_\\mathrm{VPDB}=0{,}011113\\), quale rapporto \\(R\\) fra carbonio-13 e carbonio-12 ha un metano con \\(\\delta^{13}\\mathrm C={{d}}\\) ‰?',
    'Si ha \\(R=0{,}011113\\cdot(1{{d/1000|3}})\\simeq{{risposta|3}}\\cdot10^{-3}\\). Valori fortemente negativi indicano carbonio leggero, tipico sulla Terra del metano dei microrganismi, ma producibile anche senza vita.',
    format='\\({{valore|3}}\\cdot10^{-3}\\)',
    distractors=[
        ('11.113*(1-d/1000)', 'Un \\(\\delta\\) negativo indica meno carbonio-13 del riferimento.'),
        ('1.1113*(1+d/1000)', '\\(R_\\mathrm{VPDB}\\) vale 0,011113.'),
        ('11.113+d/1000', 'Il \\(\\delta\\) è relativo: moltiplica \\(R_\\mathrm{VPDB}\\).'),
        ('0.011113*(1+d/1000)', 'Il risultato va espresso in unità di \\(10^{-3}\\).'),
    ],
)

m(
    'pb27-perclorato',
    'ossigeno dal perclorato',
    [k('perclorati'), k('ossidanti del suolo')],
    'media',
    100,
    [v('mk', 0.1, 5.0, 0.1), v('w', 0.20, 1.00, 0.05)],
    ['abs(mk)'],
    'mk*1000*w/100/99.45*2',
    'risposta-mk*1000*w/100/99.45*2',
    'Un suolo contiene lo \\({{w|2}}\\%\\) in massa di perclorato, 99,45 g/mol. Quante moli di ossigeno libera la decomposizione \\(\\mathrm{ClO_4^-}\\rightarrow\\mathrm{Cl^-}+2\\,\\mathrm{O_2}\\) in \\({{mk|1}}\\ \\mathrm{kg}\\) di suolo scaldato?',
    'Il perclorato è \\({{mk*1000*w/100|1}}\\ \\mathrm g\\), cioè \\({{mk*1000*w/100/99.45|3}}\\ \\mathrm{mol}\\); ogni mole libera due moli di ossigeno: \\({{risposta|3}}\\ \\mathrm{mol}\\). A caldo quell’ossigeno brucia le tracce di molecole organiche del campione.',
    format='\\({{valore|3}}\\ \\mathrm{mol}\\)',
    distractors=[
        ('mk*1000*w/100/99.45', 'Ogni mole di perclorato libera due moli di ossigeno.'),
        ('mk*1000*w/100/99.45*4', 'Le moli di ossigeno molecolare sono due per mole di perclorato.'),
        ('mk*1000*w/100/99.45*2*32', 'Quel valore è in grammi.'),
        ('mk*w/99.45*2', 'La massa del suolo va in grammi.'),
    ],
)

m(
    'pb27-dose',
    'quanto dura una dose decimale',
    [k('dose assorbita'), k('dose decimale')],
    'media',
    100,
    [vs('d10', [0.3, 2, 5, 10]), v('r', 0.15, 0.30, 0.01)],
    ['abs(r)'],
    'd10*1e6/(r*365.25)',
    'risposta/(d10*1e6/(r*365.25))-1',
    'Alla superficie di Marte la dose assorbita è circa \\({{r|2}}\\ \\mathrm{mGy}\\) al giorno. Quanti anni di esposizione accumulano una dose decimale di \\({{d10}}\\ \\mathrm{kGy}\\), senza riparazione dei danni?',
    'La dose annua è \\({{r|2}}\\cdot365{,}25\\ \\mathrm{mGy}\\simeq{{r*0.36525|3}}\\ \\mathrm{Gy}\\), e servono \\({{d10}}\\cdot10^3/{{r*0.36525|3}}\\simeq'
    + sci('risposta')
    + '\\) anni. Per gli organismi dormienti la superficie è inospitale su tempi geologici.',
    format='\\(' + sci('valore') + '\\) anni',
    distractors=[
        ('d10*1e6/r', 'Quel valore è in giorni.'),
        ('d10*1000/(r*365.25)', 'La dose giornaliera è in milligray.'),
        ('d10*1e9/(r*365.25)', 'Un kilogray vale \\(10^6\\ \\mathrm{mGy}\\).'),
        ('d10*1e6*r/365.25', 'Il tempo è la dose divisa per la dose annua.'),
    ],
)

m(
    'pb27-esposizione',
    'l’età di esposizione',
    [k('età di esposizione'), k('dose decimale')],
    'media',
    100,
    [v('r', 0.15, 0.30, 0.01), v('T', 1, 100), vs('d10', [2, 5, 10])],
    ['abs(T)'],
    'r*365.25*T/d10',
    'risposta-r*365.25*T/d10',
    'Una roccia marziana ha un’età di esposizione di \\({{T}}\\) milioni di anni, con \\({{r|2}}\\ \\mathrm{mGy}\\) al giorno in superficie. Quante dosi decimali di \\({{d10}}\\ \\mathrm{kGy}\\) ha accumulato?',
    'La dose è \\({{r|2}}\\cdot10^{-3}\\cdot365{,}25\\cdot{{T}}\\cdot10^6\\ \\mathrm{Gy}\\simeq'
    + sci('r*365.25*T*1000')
    + '\\ \\mathrm{Gy}\\), cioè circa \\('
    + sci('risposta')
    + '\\) dosi decimali, e una frazione sopravvissuta di \\(10\\) elevato a meno quel numero: per organismi dormienti la superficie è inospitale su tempi geologici, e le molecole organiche si conservano soprattutto nelle rocce rimaste sepolte.',
    format='\\(' + sci('valore') + '\\)',
    distractors=[
        ('r*365.25*T/d10*1000', 'La dose decimale è in kilogray.'),
        ('r*T/d10', 'La dose giornaliera va moltiplicata per i giorni dell’anno.'),
        ('r*365.25*T/d10/1000', 'L’età è in milioni di anni.'),
        ('r*365.25*T*d10', 'Il numero di dosi decimali è la dose divisa per la dose decimale.'),
    ],
)

m(
    'pb27-riassorbito',
    'il gas della seconda iniezione',
    [k('rilascio marcato')],
    'base',
    80,
    [v('n', 10, 40), v('p', 10, 40)],
    ['max(0,abs(n-p)-2)'],
    'n*(1-p/100)',
    'risposta-n*(1-p/100)',
    'Nel rilascio marcato di un Viking si liberarono \\({{n}}\\) nanomoli di gas marcato; dopo una seconda iniezione il suolo bagnato ne riassorbì il \\({{p}}\\%\\). Quanto gas restò nella camera?',
    'Si riassorbirono \\({{n}}\\cdot{{p/100|2}}\\simeq{{n*p/100|1}}\\) nanomoli, e ne restarono \\({{risposta|1}}\\). Una popolazione che cresce avrebbe risposto al nuovo pasto liberando altro gas.',
    format='\\({{valore|1}}\\ \\mathrm{nmol}\\)',
    distractors=[
        ('n*p/100', 'Quella è la parte riassorbita.'),
        ('n-p', 'La percentuale va applicata alla quantità di gas.'),
        ('n*(1+p/100)', 'Il gas riassorbito si sottrae.'),
        ('n*(1-2*p/100)', 'Il riassorbimento si applica una sola volta.'),
    ],
)

m(
    'pb27-scambio',
    'ossigeno appena bagnato',
    [k('scambio gassoso'), k('ossidanti del suolo')],
    'media',
    80,
    [v('t', 1, 30)],
    ['abs(t)'],
    '1',
    '0',
    'Nell’esperimento di scambio gassoso, entro \\({{t}}\\) minuti dall’umidificazione del suolo, ancora prima del contatto con i nutrienti, la camera si riempie di ossigeno; il rilascio non si ripete e avviene anche in campioni scaldati. Come si interpreta?',
    'Una reazione chimica: composti ossidanti del suolo, come perossidi e superossidi, liberano ossigeno a contatto con l’acqua. Un metabolismo avrebbe richiesto i nutrienti e sarebbe stato fermato dal calore.',
    choices=[
        ('ossidanti del suolo che reagiscono con l’acqua', None),
        ('fotosintesi di alghe marziane', 'Il rilascio avviene anche nei campioni scaldati.'),
        ('respirazione di microrganismi', 'La respirazione consuma ossigeno.'),
        ('una perdita dello strumento', 'Il rilascio dipende dall’umidificazione del suolo.'),
        ('metabolismo dei nutrienti aggiunti', 'L’ossigeno compare prima del contatto con i nutrienti.'),
    ],
)

m(
    'pb27-seconda',
    'una seconda iniezione',
    [k('rilascio marcato'), k('esperimento di controllo')],
    'media',
    80,
    [v('g', 2, 25)],
    ['abs(g)'],
    '1',
    '0',
    'Nel rilascio marcato, \\({{g}}\\) giorni dopo la prima, una seconda iniezione di nutrienti lascia invariata la quantità di gas, o la riduce. Che cosa suggerisce?',
    'Una popolazione che cresce risponderebbe di nuovo a un nuovo pasto; una reazione chimica che ha consumato un ossidante limitato si esaurisce dopo la prima volta. Il comportamento parla di chimica.',
    choices=[
        ('una reazione chimica con un ossidante esaurito', None),
        ('una popolazione in crescita esponenziale', 'Una popolazione in crescita risponderebbe al nuovo pasto.'),
        ('organismi che preferiscono il digiuno', 'L’ipotesi ignora il comportamento tipico dei microrganismi.'),
        ('un errore del contatore radioattivo', 'Il risultato si ripeté nei due siti.'),
        ('la presenza di fotosintesi', 'L’esperimento misurava il gas liberato dai nutrienti.'),
    ],
)

m(
    'pb27-controllo',
    'il controllo col calore',
    [k('esperimento di controllo')],
    'media',
    80,
    [v('T', 120, 180, 3)],
    ['abs(T)'],
    '1',
    '0',
    'Nel rilascio marcato un campione tenuto tre ore a \\({{T}}\\ ^\\circ\\mathrm C\\) resta inerte. Perché questo controllo, da solo, lascia aperta la scelta fra vita e chimica?',
    'Il calore uccide gli organismi, ma distrugge anche molti ossidanti instabili, come l’ipoclorito prodotto dalla radiazione sui perclorati. Un controllo distingue soltanto le ipotesi che prevedono risultati diversi.',
    choices=[
        ('anche gli ossidanti instabili vengono distrutti dal calore', None),
        ('il calore rende il suolo più reattivo', 'Il campione scaldato non rispose.'),
        ('il controllo era sbagliato', 'Il controllo era ben fatto, ma ambiguo.'),
        (
            'gli organismi resistono a quella temperatura',
            'Pochissimi organismi resistono a tre ore a quelle temperature.',
        ),
        ('il calore produce molecole organiche', 'Il punto riguarda la distruzione degli ossidanti.'),
    ],
)

m(
    'pb27-pirolitico',
    'cercare chi fissa il carbonio',
    [k('rilascio pirolitico')],
    'media',
    80,
    [v('h', 2, 24)],
    ['abs(h)'],
    '1',
    '0',
    'Nel rilascio pirolitico il suolo veniva incubato \\({{h}}\\) ore sotto una lampada con monossido e anidride carbonica marcati, poi scaldato ad alta temperatura. Che cosa cercava l’esperimento?',
    'Organismi capaci di fissare il carbonio, con la fotosintesi o la chemiosintesi: il carbonio marcato incorporato nella materia organica sarebbe stato liberato dalla pirolisi. I segnali furono deboli e attribuiti a reazioni sulle superfici dei minerali.',
    choices=[
        ('organismi che fissano il carbonio nella materia organica', None),
        ('organismi che consumano nutrienti organici', 'Quello era il rilascio marcato.'),
        ('ossigeno liberato dall’acqua', 'Quello era lo scambio gassoso.'),
        ('molecole organiche portate dai meteoriti', 'L’esperimento cercava carbonio fissato durante l’incubazione.'),
        ('metano atmosferico', 'L’esperimento analizzava il suolo.'),
    ],
)

m(
    'pb27-gcms',
    'molecole organiche bruciate',
    [k('gascromatografia'), k('perclorati')],
    'media',
    80,
    [v('ppb', 5, 40)],
    ['abs(ppb)'],
    '1',
    '0',
    'Il gascromatografo-spettrometro di massa dei Viking, scaldando il suolo a 500 °C, trovò soltanto circa \\({{ppb}}\\) parti per miliardo di clorometano. Come si rilegge oggi il risultato?',
    'Il suolo contiene perclorati: scaldati, liberano ossigeno e cloro che bruciano quasi tutte le molecole organiche, e una piccola parte diventa clorometano e diclorometano. Gli stessi composti si ottengono scaldando con perclorato un suolo terrestre ricco di sostanze organiche.',
    choices=[
        ('il perclorato ha bruciato le molecole organiche durante il riscaldamento', None),
        ('il suolo marziano è privo di carbonio', 'Anche i meteoriti portano molecole organiche.'),
        ('il clorometano è un prodotto della vita', 'Si forma per reazione con il cloro durante il riscaldamento.'),
        ('lo strumento era guasto', 'Lo strumento funzionava e rivelava parti per miliardo.'),
        ('il clorometano viene dall’atmosfera', 'Il composto venne liberato scaldando il suolo.'),
    ],
)

m(
    'pb27-meteorite',
    'rocce venute da Marte',
    [k('meteorite marziano')],
    'base',
    70,
    [v('n', 100, 400, 15)],
    ['abs(n)'],
    '1',
    '0',
    'Fra le circa \\({{n}}\\) meteoriti marziane note, come si dimostra che una roccia caduta in Antartide viene da Marte?',
    'I gas intrappolati nei vetri formati durante l’impatto hanno la composizione chimica e isotopica dell’atmosfera di Marte misurata dai Viking; anche gli isotopi dell’ossigeno della roccia sono diversi da quelli terrestri.',
    choices=[
        ('dai gas intrappolati, identici all’atmosfera marziana', None),
        ('dal colore rosso della roccia', 'Molte rocce terrestri sono rosse.'),
        ('dalla presenza di fossili', 'Nessuna meteorite marziana contiene fossili riconosciuti.'),
        (
            'dalla traiettoria osservata durante la caduta',
            'Quasi tutte le meteoriti vengono raccolte molto dopo la caduta.',
        ),
        ('dalla radioattività', 'La prova viene dai gas e dagli isotopi.'),
    ],
)

m(
    'pb27-alh',
    'la lezione di ALH84001',
    [k('biofirma potenziale'), k('falso positivo')],
    'media',
    80,
    [v('y', 5, 26)],
    ['abs(y)'],
    '1',
    '0',
    'Nel 1996 il meteorite ALH84001 fu proposto come prova di vita sulla base di alcuni indizi, ciascuno ambiguo, che nei \\({{y}}\\) anni seguenti trovarono spiegazioni senza vita. Che cosa insegna il caso?',
    'Un insieme di indizi ciascuno ambiguo resta ambiguo, se ognuno ha una spiegazione abiotica plausibile; la forza della conclusione dipende dall’indizio più debole. Erano biofirme potenziali, e l’annuncio un falso positivo.',
    choices=[
        ('che indizi ambigui, sommati, restano ambigui', None),
        ('che più indizi deboli fanno una prova forte', 'Ogni indizio aveva una spiegazione senza vita.'),
        ('che i meteoriti non contengono materia organica', 'ALH84001 contiene materia organica, di origine abiotica.'),
        ('che la vita su Marte è esclusa', 'Il caso riguarda soltanto quel meteorite.'),
        ('che le magnetiti sono sempre biologiche', 'Le magnetiti si formano anche senza vita.'),
    ],
)

m(
    'pb27-cherogene',
    'una materia organica antica',
    [k('cherogene')],
    'media',
    80,
    [v('T', 300, 800, 25)],
    ['abs(T)'],
    '1',
    '0',
    'Scaldando argilliti di tre miliardi di anni, Curiosity libera tiofeni, benzene e toluene soltanto oltre \\({{T}}\\ ^\\circ\\mathrm C\\). Che cosa indica?',
    'I frammenti vengono da una materia organica macromolecolare e insolubile, simile al cherogene delle rocce sedimentarie terrestri, conservata per miliardi di anni anche grazie allo zolfo che ne lega le molecole.',
    choices=[
        ('una materia organica macromolecolare simile al cherogene', None),
        ('organismi vivi nella roccia', 'Le molecole sono frammenti di materia organica antica.'),
        ('contaminazione dei reagenti', 'Le quantità superano quelle dei reagenti.'),
        ('molecole volatili dell’atmosfera', 'Le molecole escono soltanto ad alta temperatura dalla roccia.'),
        ('perclorati puri', 'I perclorati sono sali inorganici.'),
    ],
)

m(
    'pb27-alcani',
    'pari e dispari',
    [k('molecole organiche'), k('biofirma')],
    'media',
    80,
    [v('n', 10, 30)],
    ['abs(n)'],
    '1',
    '0',
    'In un’argillite si trovano catene di acidi grassi da 8 a \\({{n}}\\) atomi di carbonio. Quale distribuzione delle lunghezze sarebbe una biofirma chimica?',
    'Gli organismi costruiscono gli acidi grassi aggiungendo due atomi di carbonio alla volta: una prevalenza di catene con numero pari sarebbe una biofirma. I processi abiotici producono catene di tutte le lunghezze, con abbondanze che calano regolarmente.',
    choices=[
        ('una prevalenza di catene con numero pari di atomi', None),
        ('abbondanze che calano regolarmente con la lunghezza', 'Quella è la firma dei processi abiotici.'),
        ('catene tutte della stessa lunghezza dispari', 'La vita favorisce le catene pari.'),
        ('la sola presenza di carbonio', 'Il carbonio organico si forma anche senza vita.'),
        ('catene molto corte', 'Conta la regolarità pari e dispari.'),
    ],
)

m(
    'pb27-serpentino',
    'metano senza vita',
    [k('serpentinizzazione'), k('metano')],
    'media',
    80,
    [v('T', 100, 400, 15)],
    ['abs(T)'],
    '1',
    '0',
    'Nella crosta di Marte l’acqua circola a circa \\({{T}}\\ ^\\circ\\mathrm C\\) in rocce ricche di olivina. Perché questo rende ambiguo il metano misurato in atmosfera?',
    'La serpentinizzazione trasforma l’olivina in serpentino e magnetite liberando idrogeno, che su catalizzatori minerali riduce l’anidride carbonica a metano: una sorgente geologica, che il metano da solo non distingue da quella dei metanogeni.',
    choices=[
        ('la serpentinizzazione produce idrogeno e metano senza vita', None),
        ('l’olivina distrugge il metano', 'L’olivina alterata contribuisce a produrlo.'),
        ('il calore uccide i metanogeni a qualunque temperatura', 'Molti metanogeni sono termofili.'),
        ('l’acqua calda è priva di carbonio', 'L’anidride carbonica disciolta fornisce il carbonio.'),
        ('il metano geologico ha un colore diverso', 'Il metano è lo stesso gas qualunque sia la sorgente.'),
    ],
)

m(
    'pb27-cheyava',
    'le macchie di leopardo',
    [k('ossidoriduzione nei sedimenti')],
    'alta',
    100,
    [v('mm', 0.5, 5.0, 0.2)],
    ['abs(mm)'],
    '1',
    '0',
    'Una roccia del cratere Jezero mostra macchie di \\({{mm|1}}\\ \\mathrm{mm}\\) con un bordo di vivianite, un fosfato di ferro ferroso, e noduli di greigite, un solfuro di ferro, accanto a carbonio organico. Quale reazione suggeriscono?',
    'Qualcosa ha ridotto il ferro ferrico e il solfato: il donatore di elettroni disponibile era la materia organica. Nei sedimenti terrestri queste ossidoriduzioni, a bassa temperatura, sono svolte soprattutto da batteri; senza vita avvengono di solito a temperature più alte. È una biofirma potenziale.',
    choices=[
        ('materia organica che riduce ferro ferrico e solfato', None),
        ('ossidazione del ferro da parte dell’ossigeno atmosferico', 'Vivianite e greigite contengono forme ridotte.'),
        ('fotosintesi in superficie', 'Le reazioni avvennero nel sedimento.'),
        ('evaporazione di acqua salata', 'L’evaporazione lascia invariato lo stato di ossidazione del ferro.'),
        ('un impatto meteoritico', 'Le macchie sono fronti di reazione chimica.'),
    ],
)

m(
    'pb27-scala',
    'la scala di confidenza',
    [k('scala di confidenza')],
    'media',
    80,
    [v('y', 1, 25)],
    ['abs(y)'],
    '1',
    '0',
    'Un segnale compatibile con la vita, misurato \\({{y}}\\) anni fa, è al primo dei sette livelli della scala proposta da Green e collaboratori. Che cosa resta da fare per arrivare al livello più alto?',
    'I livelli successivi chiedono di escludere la contaminazione e le sorgenti non biologiche, trovare un secondo segnale indipendente e infine confermare con osservazioni indipendenti una previsione fatta dall’ipotesi biologica.',
    choices=[
        ('escludere le alternative e confermare con osservazioni indipendenti', None),
        ('niente: ogni livello è già una scoperta', 'Il primo livello indica soltanto un segnale compatibile.'),
        ('ripetere la stessa misura con lo stesso strumento', 'Servono segnali e osservazioni indipendenti.'),
        ('pubblicare un comunicato stampa', 'La scala separa il possibile dal dimostrato.'),
        ('cercare un segnale più intenso', 'L’intensità non elimina le spiegazioni alternative.'),
    ],
)

m(
    'pb27-negativo',
    'assenza di prove',
    [k('falso negativo')],
    'media',
    80,
    [v('cm', 2, 22)],
    ['abs(cm)'],
    '1',
    '0',
    'I Viking analizzarono il suolo dei primi \\({{cm}}\\) centimetri, in due siti, con terreni pensati per i microrganismi del suolo terrestre. Perché un risultato negativo avrebbe lasciato aperta la vita su Marte?',
    'Un risultato negativo vale soltanto per ciò che lo strumento poteva vedere: organismi diversi, più profondi o in altri luoghi sarebbero sfuggiti. È il rischio del falso negativo.',
    choices=[
        ('vale soltanto per ciò che lo strumento poteva rivelare', None),
        ('perché i Viking non funzionavano', 'Gli strumenti lavorarono come previsto.'),
        ('perché il suolo era contaminato', 'Il punto riguarda i limiti della ricerca.'),
        ('perché Marte è troppo lontano', 'La distanza è irrilevante per l’interpretazione.'),
        ('perché la vita non lascia tracce', 'La vita lascia tracce, se si sa dove e come cercarle.'),
    ],
)

m(
    'pb27-testimoni',
    'i tubi testimoni',
    [k('contaminazione')],
    'base',
    70,
    [v('N', 30, 50)],
    ['abs(N)'],
    '1',
    '0',
    'Fra i \\({{N}}\\) tubi usati da un rover, alcuni sono «testimoni»: tubi aperti senza campione. A che cosa servono?',
    'Registrano la contaminazione portata dal rover stesso: molecole e microrganismi terrestri che potrebbero imitare un segnale marziano. Confrontandoli con i campioni si riconosce ciò che viene dalla Terra.',
    choices=[
        ('a registrare la contaminazione portata dal rover', None),
        ('a raccogliere l’atmosfera', 'Un altro tubo è dedicato all’atmosfera.'),
        ('a portare semi sulla Terra', 'I tubi raccolgono campioni o contaminanti.'),
        ('a misurare la radiazione', 'Servono a riconoscere la contaminazione.'),
        ('come pezzi di ricambio', 'Sono parte del controllo della contaminazione.'),
    ],
)

m(
    'pb27-protezione',
    'non portare la Terra su Marte',
    [k('protezione planetaria'), k('contaminazione')],
    'base',
    70,
    [v('n', 100, 1000, 40)],
    ['abs(n)'],
    '1',
    '0',
    'Prima del lancio un lander destinato a cercare la vita viene trattato per ridurre a meno di \\({{n}}\\) le spore batteriche a bordo. Perché?',
    'Per la protezione planetaria: organismi terrestri potrebbero contaminare Marte e, trovati dagli strumenti, produrre falsi positivi. Proteggere il pianeta protegge anche la ricerca.',
    choices=[
        ('per evitare contaminazioni e falsi positivi', None),
        ('per proteggere gli astronauti', 'Il lander è automatico.'),
        ('per ridurre il peso', 'La massa delle spore è trascurabile.'),
        ('per migliorare le comunicazioni', 'La sterilizzazione riguarda gli organismi.'),
        ('perché le spore danneggiano i pannelli solari', 'Il motivo è biologico.'),
    ],
)

m(
    'pb27-biofirme',
    'che cos’è una biofirma',
    [k('biofirma')],
    'base',
    70,
    [v('n', 2, 25)],
    ['abs(n)'],
    '1',
    '0',
    'In \\({{n}}\\) campioni di rocce antiche si osservano strati ondulati come quelli delle stromatoliti. Di quale famiglia di biofirme si tratta?',
    'Le stromatoliti sono biofirme morfologiche: forme e tessiture lasciate da tappeti microbici. Le biofirme chimiche sono molecole o configurazioni, quelle isotopiche rapporti fra isotopi; nessuna famiglia, da sola, è sicura.',
    choices=[
        ('morfologica', None),
        ('isotopica', 'Le biofirme isotopiche sono rapporti fra isotopi.'),
        ('atmosferica', 'Le stromatoliti sono strutture delle rocce.'),
        ('chimica', 'Le biofirme chimiche sono molecole o loro configurazioni.'),
        ('tecnologica', 'Le stromatoliti sono costruite da microrganismi.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('biology-27')
