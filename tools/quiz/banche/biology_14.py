# Banca di biology-14 «Deriva genetica» (2.6.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('biology-14')
k = lambda *p: cerca(C, *p)
B = Banca('biology-14', 88, 'Biologia', 'base', 'Deriva genetica · modelli parametrici')
m = B.modello


def sci(x, d=2):
    return '{{' + f'{x}/pow(10,floor(log10({x})))|{d}' + '}}\\cdot10^{' + '{{' + f'floor(log10({x}))' + '}}' + '}'


m(
    'pb14-sigma',
    'l’ampiezza della deriva',
    [k('varianza della frequenza'), k('deriva genetica')],
    'media',
    90,
    [v('p', 0.05, 0.95, 0.01), v('N', 10, 5000, 10)],
    ['abs(p-0.5)'],
    'sqrt(p*(1-p)/(2*N))*100',
    'risposta-sqrt(p*(1-p)/(2*N))*100',
    'In una popolazione diploide di \\({{N}}\\) individui un allele neutro ha frequenza \\(p={{p|2}}\\). Di quanti punti percentuali oscilla tipicamente la sua frequenza in una generazione, \\(\\sigma_p=\\sqrt{p(1-p)/(2N)}\\)?',
    'Le copie del gene sono \\(2N={{2*N}}\\), estratte a caso: \\(\\sigma_p=\\sqrt{ {{p|2}}\\cdot{{1-p|2}}/{{2*N}} }\\simeq{{risposta/100|4}}\\), cioè \\({{risposta|2}}\\) punti percentuali. La media resta \\(p\\); è la varianza, \\(p(1-p)/(2N)\\), a dare l’ampiezza della deriva.',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('sqrt(p*(1-p)*2*N)', 'Quella è l’oscillazione del numero di copie: per la frequenza va divisa per \\(2N\\).'),
        ('sqrt(p*(1-p)/N)*100', 'Le copie del gene sono \\(2N\\).'),
        ('sqrt(p/(2*N))*100', 'Nella varianza compare \\(p(1-p)\\).'),
        ('1/sqrt(2*N)*100', 'L’ampiezza dipende anche dalla frequenza.'),
    ],
)

m(
    'pb14-urna',
    'l’urna di Wright e Fisher',
    [k('urna di Wright e Fisher')],
    'base',
    70,
    [v('N', 5, 200)],
    ['abs(N)'],
    '1',
    '0',
    'Nel modello di Wright e Fisher una popolazione diploide di \\({{N}}\\) individui forma la generazione successiva estraendo a caso, con reinserimento, dalle \\({{2*N}}\\) copie di un gene. Che cosa accade in media alla frequenza di un allele neutro?',
    'Il numero di copie segue una binomiale con media \\(2Np\\): in media la frequenza resta \\(p\\), e la deriva non ha direzione. Cambia ogni generazione per il caso, con varianza \\(p(1-p)/(2N)\\).',
    choices=[
        ('resta la stessa in media, ma oscilla a caso', None),
        ('aumenta sempre', 'La deriva non ha una direzione preferita.'),
        ('diminuisce sempre', 'La deriva non ha una direzione preferita.'),
        ('resta esattamente costante', 'Le estrazioni a caso la fanno oscillare.'),
        ('va subito a zero', 'L’allele può anche fissarsi.'),
    ],
)

m(
    'pb14-eterozigosi',
    'la perdita di eterozigosi',
    [k('eterozigosi'), k('perdita di eterozigosi')],
    'media',
    90,
    [v('N', 10, 1000, 10), v('t', 10, 1000, 10)],
    ['max(0,pow(1-1/(2*N),t)*100-10)*max(0,85-pow(1-1/(2*N),t)*100)'],
    'pow(1-1/(2*N),t)*100',
    'risposta-pow(1-1/(2*N),t)*100',
    'In una popolazione di \\({{N}}\\) individui diploidi, senza mutazioni né migrazioni, quale percentuale dell’eterozigosi iniziale resta dopo \\({{t}}\\) generazioni?',
    'A ogni generazione due copie possono derivare dalla stessa copia con probabilità \\(1/(2N)\\): \\(H_t=H_0(1-1/(2N))^t\\simeq{{risposta|1}}\\%\\). Il tempo caratteristico è \\(2N\\) generazioni.',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('pow(1-1/N,t)*100', 'La probabilità che due copie abbiano lo stesso genitore è \\(1/(2N)\\).'),
        ('max(100-t/(2*N)*100,1)', 'La diminuzione è esponenziale.'),
        ('(1-pow(1-1/(2*N),t))*100', 'Quella è la frazione persa.'),
        (
            'pow(0.5,t/(2*N))*100',
            'Dopo \\(2N\\) generazioni l’eterozigosi scende a \\(1/e\\), e il dimezzamento richiede \\(2N\\ln2\\).',
        ),
    ],
)

m(
    'pb14-collo',
    'il collo di bottiglia',
    [k('collo di bottiglia')],
    'media',
    90,
    [v('n', 2, 50), v('g', 2, 10)],
    ['max(0,pow(1-1/(2*n),g)*100-10)*max(0,95-pow(1-1/(2*n),g)*100)'],
    'pow(1-1/(2*n),g)*100',
    'risposta-pow(1-1/(2*n),g)*100',
    'Una popolazione numerosa si riduce per \\({{g}}\\) generazioni a \\({{n}}\\) individui, poi torna a crescere. Quale percentuale dell’eterozigosi conserva dopo il collo di bottiglia?',
    'Ogni generazione ridotta moltiplica l’eterozigosi per \\(1-1/(2n)={{1-1/(2*n)|3}}\\): in tutto \\({{risposta|1}}\\%\\). La variabilità persa non si recupera tornando numerosi, se non con nuove mutazioni.',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('pow(1-1/n,g)*100', 'Le copie del gene sono \\(2n\\).'),
        ('(1-1/(2*n))*100', 'Il fattore si applica in ciascuna delle \\(g\\) generazioni.'),
        ('(1-pow(1-1/(2*n),g))*100', 'Quella è la frazione persa.'),
        ('pow(1-1/(2*n),g/2)*100', 'Il fattore si applica una volta in ogni generazione.'),
    ],
)

m(
    'pb14-fondatore',
    'l’effetto del fondatore',
    [k('effetto del fondatore')],
    'base',
    70,
    [v('n', 2, 40)],
    ['abs(n)'],
    '1',
    '0',
    'Un lago viene colonizzato da \\({{n}}\\) individui di una specie che altrove conta milioni di esemplari. Che cosa ci si aspetta per la variabilità della nuova popolazione?',
    'È l’effetto del fondatore: i colonizzatori portano soltanto una parte degli alleli della popolazione d’origine, con frequenze spostate dal caso. La nuova popolazione può crescere, ma resta povera di variabilità.',
    choices=[
        ('porta una parte degli alleli, con frequenze spostate dal caso', None),
        ('conserva tutta la variabilità d’origine', 'Pochi individui portano pochi alleli.'),
        (
            'diventa più variabile della popolazione d’origine',
            'Senza nuove mutazioni la variabilità può soltanto calare.',
        ),
        ('evolve per selezione direzionale', 'Il cambiamento descritto dipende dal caso del campionamento.'),
        ('torna subito alle frequenze d’origine', 'La deriva non ha memoria delle frequenze d’origine.'),
    ],
)

m(
    'pb14-armonica',
    'la media armonica',
    [k('media armonica'), k('popolazione efficace')],
    'media',
    100,
    [v('N', 500, 10000, 500), v('a', 10, 200, 10), v('n', 5, 100, 5), v('b', 1, 10)],
    ['max(0,N-n)'],
    '(a+b)/(a/N+b/n)',
    'risposta-(a+b)/(a/N+b/n)',
    'Una popolazione conta \\({{N}}\\) individui per \\({{a}}\\) generazioni e \\({{n}}\\) per \\({{b}}\\) generazioni. Quanto vale la sua dimensione efficace, la media armonica delle dimensioni?',
    'Con \\(1/N_e=\\frac1t\\sum1/N_k\\): \\(N_e=({{a}}+{{b}})/({{a}}/{{N}}+{{b}}/{{n}})\\simeq{{risposta|0}}\\). Le poche generazioni ridotte pesano più di tutte le altre.',
    format='\\({{valore|0}}\\)',
    distractors=[
        ('(a*N+b*n)/(a+b)', 'Quella è la media aritmetica.'),
        ('n', 'Le generazioni numerose contano anch’esse, poco.'),
        ('(a+b)/(b/n)', 'Vanno considerate anche le generazioni numerose.'),
        ('(N+n)/2', 'Le generazioni vanno pesate per la loro durata, con gli inversi.'),
    ],
)

m(
    'pb14-fissazione',
    'fissazione e perdita di una mutazione neutra',
    [k('fissazione'), k('perdita di un allele')],
    'base',
    80,
    [v('N', 10, 1000, 10)],
    ['abs(N)'],
    '100/(2*N)',
    'risposta-100/(2*N)',
    'In una popolazione di \\({{N}}\\) individui diploidi compare una mutazione neutra nuova, in una sola copia. Qual è la probabilità che finisca fissata?',
    'Ogni copia ha la stessa probabilità di diventare l’antenata di tutte: la mutazione si fissa con probabilità \\(1/(2N)\\simeq{{risposta|2}}\\%\\), e si perde nel restante \\({{100-risposta|2}}\\%\\) dei casi, di solito in poche generazioni.',
    format='\\({{valore|2}}\\%\\)',
    distractors=[
        ('100/N', 'Le copie del gene sono \\(2N\\).'),
        ('100-100/(2*N)', 'Quella è la probabilità di perderla.'),
        ('50', 'Il valore vale per un allele con frequenza 0,5.'),
        ('100/(4*N)', 'Le copie del gene sono \\(2N\\), e ciascuna ha la stessa probabilità.'),
    ],
)

m(
    'pb14-tempo',
    'il tempo di fissazione',
    [k('tempo di fissazione')],
    'alta',
    110,
    [v('p', 0.05, 0.95, 0.05), v('N', 10, 2000, 10)],
    ['max(0,abs(-2*(p*ln(p)+(1-p)*ln(1-p))-1)-0.03)'],
    '-4*N*(p*ln(p)+(1-p)*ln(1-p))',
    'risposta+4*N*(p*ln(p)+(1-p)*ln(1-p))',
    'In una popolazione di \\({{N}}\\) individui un allele neutro ha frequenza \\({{p|2}}\\). Dopo quante generazioni, in media, risulta fissato o perso, \\(\\bar t=-4N[p\\ln p+(1-p)\\ln(1-p)]\\)?',
    'Si ottiene \\(\\bar t\\simeq{{risposta|0}}\\) generazioni. Per \\(p=0{,}5\\) vale \\(4N\\ln2\\simeq2{,}8N\\): la deriva lavora su tempi dell’ordine della dimensione della popolazione.',
    format='\\({{valore|0}}\\)',
    distractors=[
        ('-2*N*(p*ln(p)+(1-p)*ln(1-p))', 'Il fattore è \\(4N\\).'),
        ('-4*N*(p*log10(p)+(1-p)*log10(1-p))', 'La formula usa il logaritmo naturale.'),
        ('4*N*p*(1-p)', 'La formula contiene i logaritmi delle frequenze.'),
        ('2*N', 'Quello è il tempo medio di coalescenza di due copie.'),
    ],
    avanzato=True,
)

m(
    'pb14-kimura',
    'il prodotto fra popolazione e coefficiente',
    [k('probabilità di fissazione'), k('prodotto fra popolazione')],
    'alta',
    120,
    [v('N', 10, 5000, 10), v('s', -0.002, 0.01, 0.0005)],
    ['max(0,abs(4*N*s)-0.2)', 'max(0,3-abs(4*N*s))'],
    '4*N*s/(1-exp(-4*N*s))',
    'risposta-4*N*s/(1-exp(-4*N*s))',
    'Una mutazione nuova ha coefficiente di selezione \\(s={{s*1000|1}}\\cdot10^{-3}\\) in una popolazione di \\({{N}}\\) individui. Di quante volte la sua probabilità di fissazione supera il valore neutro, \\(S/(1-e^{-S})\\) con \\(S=4Ns\\)?',
    'Il prodotto vale \\(S={{4*N*s|2}}\\), e il rapporto \\(S/(1-e^{-S})\\simeq{{risposta|2}}\\). Conta il prodotto \\(Ns\\): se \\(N|s|\\) è piccolo la mutazione si comporta quasi come neutra.',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('4*N*s', 'Il rapporto vale circa \\(S\\) soltanto per \\(S\\) grande e positivo.'),
        ('1', 'Il valore 1 vale per una mutazione neutra.'),
        ('1/(1-exp(-4*N*s))', 'Al numeratore compare \\(S\\).'),
        ('2*N*s/(1-exp(-2*N*s))', 'Il prodotto da usare è \\(S=4Ns\\).'),
    ],
    avanzato=True,
)

m(
    'pb14-haldane',
    'anche i vantaggi si perdono',
    [k('probabilità di fissazione')],
    'media',
    80,
    [v('s', 0.005, 0.10, 0.001)],
    ['abs(s)'],
    '2*s*100',
    'risposta-2*s*100',
    'Una mutazione nuova dà un vantaggio \\(s={{s|3}}\\) in una popolazione grande. Con l’approssimazione di Haldane, qual è la probabilità che si fissi?',
    'Per \\(Ns\\) grande la probabilità di fissazione è circa \\(2s\\), cioè \\({{risposta|1}}\\%\\): anche una mutazione vantaggiosa si perde quasi sempre, perché nelle prime generazioni il caso conta più del vantaggio.',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('s*100', 'La probabilità è circa \\(2s\\).'),
        ('(1-2*s)*100', 'Quella è la probabilità di perderla.'),
        ('s/2*100', 'L’approssimazione di Haldane dà \\(2s\\).'),
        ('4*s*100', 'L’approssimazione di Haldane dà \\(2s\\).'),
    ],
)

m(
    'pb14-quasineutro',
    'alleli quasi neutri',
    [k('allele quasi neutro')],
    'media',
    80,
    [v('N', 100, 10000, 100)],
    ['abs(N)'],
    '1',
    '0',
    'Una mutazione appena dannosa, con \\(s=-10^{-5}\\), compare in una specie con circa \\({{N}}\\) individui. Come si comporta?',
    'Il prodotto \\(N|s|\\) vale al massimo 0,1: la deriva domina e la mutazione si comporta quasi come neutra, e può fissarsi per caso. È la teoria quasi neutrale di Ohta: nelle specie piccole una parte delle mutazioni lievemente dannose si fissa.',
    choices=[
        ('quasi come neutra, perché \\(N|s|\\) è molto minore di uno', None),
        ('viene eliminata con certezza dalla selezione', 'Con \\(N|s|\\ll1\\) la selezione è quasi cieca.'),
        ('si fissa con certezza', 'La fissazione resta un evento casuale.'),
        ('si comporta come una mutazione molto vantaggiosa', 'Lo svantaggio è piccolo, e conta poco.'),
        ('blocca la deriva', 'La deriva agisce su ogni allele.'),
    ],
)

m(
    'pb14-coalescenza',
    'la coalescenza',
    [k('coalescenza'), k('antenato comune più recente')],
    'media',
    90,
    [v('N', 100, 20000, 100), v('n', 3, 20)],
    ['abs(n)'],
    '4*N*(1-1/n)',
    'risposta-4*N*(1-1/n)',
    'In una popolazione di \\({{N}}\\) individui diploidi si campionano \\({{n}}\\) copie di un gene neutro. Quante generazioni fa visse in media il loro antenato comune più recente, \\(4N(1-1/n)\\)?',
    'Risalendo le genealogie le linee coalescono fino all’antenato comune: \\(4\\cdot{{N}}\\cdot(1-1/{{n}})\\simeq{{risposta|0}}\\) generazioni. Per due copie si ottiene \\(2N\\); per un campione grande ci si avvicina a \\(4N\\).',
    format='\\({{valore|0}}\\)',
    distractors=[
        ('2*N', 'Quello è il tempo per due copie soltanto.'),
        ('4*N', 'Quello è il limite per un campione infinito.'),
        ('2*N*(1-1/n)', 'Il fattore è \\(4N\\).'),
        ('4*N/n', 'Il tempo cresce con il campione, verso \\(4N\\).'),
    ],
)

m(
    'pb14-eva',
    'l’antenato comune più recente',
    [k('antenato comune più recente')],
    'media',
    80,
    [v('a', 150, 200, 1)],
    ['abs(a)'],
    '1',
    '0',
    'Il DNA mitocondriale di tutti gli esseri umani discende da una donna vissuta in Africa circa \\({{a}}\\) mila anni fa, la «Eva mitocondriale». Che cosa significa?',
    'È l’antenata comune più recente delle linee mitocondriali, ereditate soltanto per via materna. Viveva in una popolazione con molte altre donne, le cui linee mitocondriali si sono estinte per caso, mentre i loro geni nucleari sono arrivati fino a noi.',
    choices=[
        ('è l’antenata comune più recente delle sole linee mitocondriali', None),
        ('era l’unica donna vivente', 'Viveva in una popolazione con molte altre donne.'),
        ('è l’antenata di tutti i nostri geni', 'Ogni gene ha la sua genealogia e il suo antenato.'),
        ('era la prima donna della specie', 'La coalescenza non segna l’origine della specie.'),
        (
            'ha trasmesso il DNA mitocondriale ai figli maschi e alle loro figlie',
            'Il DNA mitocondriale passa soltanto per via materna.',
        ),
    ],
)

m(
    'pb14-sostituzione',
    'il tasso di sostituzione',
    [k('tasso di sostituzione'), k('teoria neutrale')],
    'media',
    90,
    [v('N', 100, 100000, 100), v('u', 1.0, 9.0, 0.5)],
    ['abs(N)'],
    'u*1e-9',
    'risposta/(u*1e-9)-1',
    'In una specie di \\({{N}}\\) individui il tasso di mutazione neutra è \\({{u|1}}\\cdot10^{-9}\\) per sito per generazione. Quante sostituzioni neutre si fissano per sito per generazione, secondo la teoria neutrale?',
    'Compaiono \\(2N\\mu\\) mutazioni per generazione, e ciascuna si fissa con probabilità \\(1/(2N)\\): il tasso di sostituzione è \\(k=\\mu\\simeq'
    + sci('risposta')
    + '\\), indipendente da \\(N\\).',
    format='\\(' + sci('valore') + '\\)',
    distractors=[
        ('2*N*u*1e-9', 'Quelle sono le mutazioni nuove: ciascuna si fissa con probabilità \\(1/(2N)\\).'),
        ('u*1e-9/(2*N)', 'Va moltiplicato per le \\(2N\\) copie in cui la mutazione può comparire.'),
        ('4*N*u*1e-9', 'Mutazioni nuove e probabilità di fissazione si compensano.'),
        ('u*1e-9*2', 'Il tasso di sostituzione è uguale al tasso di mutazione.'),
    ],
)

m(
    'pb14-orologio',
    'l’orologio molecolare',
    [k('orologio molecolare'), k('divergenza')],
    'media',
    90,
    [v('d', 0.001, 0.300, 0.001), v('u', 0.5, 5.0, 0.1)],
    ['abs(d)'],
    'd/(2*u*1e-9)/1e6',
    'risposta-d/(2*u*1e-9)/1e6',
    'Due specie differiscono in \\(d={{d|3}}\\) sostituzioni per sito in un tratto neutro, con un tasso di \\({{u|1}}\\cdot10^{-9}\\) per sito per anno. Da quanti milioni di anni si sono separate?',
    'Ciascuna linea accumula \\(\\mu t\\) sostituzioni, e la divergenza è \\(d=2\\mu t\\): \\(t={{d|3}}/(2\\cdot{{u|1}}\\cdot10^{-9})\\simeq{{risposta|1}}\\) milioni di anni.',
    format='\\({{valore|1}}\\) milioni di anni',
    distractors=[
        ('d/(u*1e-9)/1e6', 'Le due linee accumulano sostituzioni entrambe: \\(d=2\\mu t\\).'),
        ('d/(2*u*1e-9)/1e3', 'Si chiedono milioni di anni, cioè \\(10^6\\) anni.'),
        ('2*d/(u*1e-9)/1e6', 'Il fattore 2 va al denominatore.'),
        ('d/(4*u*1e-9)/1e6', 'La divergenza è \\(2\\mu t\\).'),
    ],
)

m(
    'pb14-distanza',
    'la distanza genetica',
    [k('distanza genetica')],
    'base',
    80,
    [v('x', 1, 300), v('L', 500, 5000, 100)],
    ['abs(x)'],
    'x/L',
    'risposta-x/L',
    'Due sequenze allineate di \\({{L}}\\) siti differiscono in \\({{x}}\\) posizioni. Quanto vale la loro distanza genetica, in differenze per sito?',
    'La distanza è la frazione dei siti diversi: \\({{x}}/{{L}}\\simeq{{risposta|3}}\\). Con un orologio calibrato la distanza diventa un tempo di separazione.',
    format='\\({{valore|3}}\\)',
    distractors=[
        ('x/L*100', 'Si chiede una frazione per sito.'),
        ('x/(2*L)', 'La distanza conta le differenze sul numero di siti.'),
        ('(L-x)/L', 'Quella è la frazione dei siti uguali.'),
        ('2*x/L', 'Il fattore 2 compare quando si ricava il tempo.'),
    ],
)

m(
    'pb14-polimorfismo',
    'polimorfismo e mutazioni neutre',
    [k('polimorfismo'), k('mutazione neutra')],
    'alta',
    100,
    [v('N', 1000, 1000000, 1000), v('u', 1, 9), vs('b', [6, 7, 8])],
    ['max(0,4*N*u*pow(10,-b)/(1+4*N*u*pow(10,-b))-0.01)*max(0,0.97-4*N*u*pow(10,-b)/(1+4*N*u*pow(10,-b)))'],
    '4*N*u*pow(10,-b)/(1+4*N*u*pow(10,-b))',
    'risposta-4*N*u*pow(10,-b)/(1+4*N*u*pow(10,-b))',
    'In una popolazione di \\({{N}}\\) individui un gene riceve mutazioni neutre con tasso \\({{u}}\\cdot10^{-{{b}}}\\) per copia per generazione. Quale eterozigosi di equilibrio mantiene, \\(H=4N\\mu/(1+4N\\mu)\\)?',
    'Il prodotto vale \\(4N\\mu\\simeq{{4*N*u*pow(10,-b)|3}}\\), e l’eterozigosi \\(H\\simeq{{risposta|3}}\\): le mutazioni neutre nuove compensano la perdita per deriva e mantengono un polimorfismo.',
    format='\\({{valore|3}}\\)',
    distractors=[
        ('4*N*u*pow(10,-b)', 'L’eterozigosi resta minore di uno: \\(4N\\mu/(1+4N\\mu)\\).'),
        ('2*N*u*pow(10,-b)/(1+2*N*u*pow(10,-b))', 'Il prodotto da usare è \\(4N\\mu\\).'),
        ('1/(1+4*N*u*pow(10,-b))', 'Quella è la probabilità che due copie siano identiche.'),
        ('N*u*pow(10,-b)', 'Il prodotto da usare è \\(4N\\mu\\), e l’eterozigosi resta sotto uno.'),
    ],
    avanzato=True,
)

m(
    'pb14-linee',
    'linee parallele',
    [k('linee parallele')],
    'media',
    90,
    [v('K', 20, 400, 10), v('p', 0.1, 0.9, 0.05)],
    ['abs(p-0.5)'],
    'K*p',
    'risposta-K*p',
    'Si mantengono \\({{K}}\\) linee parallele di una popolazione piccola, tutte partite con un allele neutro alla frequenza \\({{p|2}}\\). Dopo moltissime generazioni ogni linea ha fissato o perso l’allele. In quante, in media, è fissato?',
    'La probabilità di fissazione di un allele neutro è la sua frequenza: \\({{K}}\\cdot{{p|2}}={{risposta|0}}\\) linee. Le singole linee divergono a caso, ma la media resta \\(p\\).',
    format='\\({{valore|0}}\\)',
    distractors=[
        ('K/2', 'La probabilità di fissazione è uguale alla frequenza iniziale.'),
        ('K*(1-p)', 'Quelle sono le linee che lo perdono.'),
        ('K', 'Molte linee perdono l’allele per caso.'),
        ('K*p*p', 'La probabilità di fissazione è \\(p\\).'),
    ],
)

m(
    'pb14-varianza',
    'linee che divergono',
    [k('linee parallele'), k('varianza della frequenza')],
    'alta',
    100,
    [v('N', 10, 200, 5), v('t', 5, 300, 5)],
    ['max(0,1-pow(1-1/(2*N),t)-0.05)*max(0,0.95-(1-pow(1-1/(2*N),t)))'],
    '0.25*(1-pow(1-1/(2*N),t))',
    'risposta-0.25*(1-pow(1-1/(2*N),t))',
    'Molte linee parallele di \\({{N}}\\) individui partono tutte da \\(p=0{,}5\\). La varianza delle loro frequenze dopo \\(t={{t}}\\) generazioni è \\(p(1-p)[1-(1-1/(2N))^t]\\). Quanto vale?',
    'Si ha \\((1-1/(2N))^t\\simeq{{pow(1-1/(2*N),t)|3}}\\), e la varianza \\(0{,}25\\cdot{{1-pow(1-1/(2*N),t)|3}}\\simeq{{risposta|3}}\\). Il valore massimo, 0,25, corrisponde a linee tutte fissate o perse.',
    format='\\({{valore|3}}\\)',
    distractors=[
        ('0.25*pow(1-1/(2*N),t)', 'La varianza cresce nel tempo, verso \\(p(1-p)\\).'),
        ('0.25*t/(2*N)', 'La crescita rallenta e si ferma a 0,25.'),
        ('0.5*(1-pow(1-1/(2*N),t))', 'Con \\(p=0{,}5\\) si ha \\(p(1-p)=0{,}25\\).'),
        ('0.25*(1-pow(1-1/N,t))', 'Le copie del gene sono \\(2N\\).'),
    ],
)

m(
    'pb14-neutrale',
    'la teoria neutrale',
    [k('teoria neutrale')],
    'base',
    70,
    [v('a', 1968, 2030)],
    ['abs(a)'],
    '1',
    '0',
    'Nel \\({{a}}\\) un manuale presenta la teoria neutrale di Kimura. Che cosa sostiene?',
    'Fra le mutazioni che si fissano, quelle neutre sono la maggioranza: la maggior parte delle differenze fra le sequenze di specie diverse è dovuta alla deriva. La selezione continua a eliminare le mutazioni dannose e a diffondere quelle vantaggiose.',
    choices=[
        ('che la maggior parte delle differenze fissate fra specie è neutra', None),
        ('che la selezione naturale non esiste', 'La teoria riconosce il ruolo della selezione.'),
        ('che tutte le mutazioni sono neutre', 'Molte mutazioni sono dannose e vengono eliminate.'),
        (
            'che le popolazioni grandi evolvono più in fretta',
            'Il tasso di sostituzione neutra è indipendente da \\(N\\).',
        ),
        ('che le mutazioni compaiono quando servono', 'Le mutazioni sono casuali.'),
    ],
)

m(
    'pb14-vescicola',
    'la deriva all’origine della vita',
    [k('deriva genetica')],
    'alta',
    100,
    [v('d', 0.5, 5.0, 0.1), v('c', 0.5, 50.0, 0.5)],
    ['abs(d)'],
    'pi*pow(d*1e-5,3)/6*c*1e-9*6.022e23',
    'risposta/(pi*pow(d*1e-5,3)/6*c*1e-9*6.022e23)-1',
    'Una vescicola sferica di \\({{d|1}}\\ \\mathrm{\\mu m}\\) di diametro contiene una sequenza di ribozima alla concentrazione di \\({{c|1}}\\ \\mathrm{nmol/L}\\). Quante molecole di quella sequenza contiene in media?',
    'Il volume è \\(\\pi d^3/6\\simeq'
    + sci('pi*pow(d*1e-5,3)/6')
    + '\\ \\mathrm L\\), con il diametro in decimetri; per la concentrazione e il numero di Avogadro si ottengono \\('
    + sci('risposta')
    + '\\) molecole. Popolazioni così piccole sono dominate dalla deriva.',
    format='\\(' + sci('valore') + '\\)',
    distractors=[
        ('pi*pow(d*1e-6,3)/6*c*1e-9*6.022e23', 'Il volume in litri richiede il diametro in decimetri.'),
        ('4/3*pi*pow(d*1e-5,3)*c*1e-9*6.022e23', 'Con il diametro il volume è \\(\\pi d^3/6\\).'),
        ('pi*pow(d*1e-5,3)/6*c*1e-6*6.022e23', 'Una nanomole vale \\(10^{-9}\\) moli.'),
        ('pi*pow(d*1e-5,3)/6*c*1e-9', 'Le moli vanno moltiplicate per il numero di Avogadro.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('biology-14')
