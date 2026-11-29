---
id: m16
titolo: Il tempo della colonia
sottotitolo: Se gli orologi debbano seguire la rotazione del pianeta o il tempo degli atomi, discusso al campo della prima spedizione a partire dalla storia dei secondi intercalari, abbandonati sulla Terra con la decisione del 2026, e dal giorno di diciotto ore che la colonia vive
tipo: societa
livello: approfondisci
minuti: 45
luogo: sito:spedizione
concetti: rotazione del pianeta; posizione e velocità angolare; momento angolare; conservazione del momento angolare
fonti: Libro della galassia, capitolo «Rotazione e momento d'inerzia», paragrafo «Cinematica angolare e corpi rigidi»; Bureau international des poids et mesures, Risoluzione 4 della 27ª Conferenza generale dei pesi e delle misure (2022) e Risoluzione 5 della 28ª Conferenza generale (2026), sull'uso e sul futuro del tempo coordinato universale; C. A. Czeisler e altri, «Stability, precision, and near-24-hour period of the human circadian pacemaker», Science 284 (1999), 2177; F. R. Stephenson, L. V. Morrison, C. Y. Hohenkerk, Proceedings of the Royal Society A 472 (2016), 20160404
c-ds: dayH*3600
c-hm: (dayH-floor(dayH))*60
c-hf: floor(dayH)
c-lo: dayH*60/24
c-dr: 24-dayH
c-yd: year*24/dayH
c-nn: 24/(24-dayH)
c-ls: dayH*3600/24
---
## Gli orologi del campo {#campo}

Del campo della prima spedizione, sulla costa a nord di {{colonia}}, restano le fondamenta di tre baracche, un pennone e una cassetta di metallo con il diario di bordo. Il diario è scritto con le ore di un orologio terrestre: le annotazioni dicono «ore 14, tramonto», poi, il giorno dopo, «ore 8, tramonto». La spedizione aveva tenuto il tempo della nave, ventiquattro ore al giorno, e il sole del pianeta sorgeva e tramontava a ore sempre diverse. Il consiglio della colonia ha deciso di riaprire una questione che da allora si discute in ogni assemblea: quale tempo devono segnare gli orologi di {{colonia}}? Henrik Aalto, che deve programmare le turbine e le serre, ha chiesto alla scuola di preparare il dossier. Ravi Menon e la sua classe lo presentano al campo, accanto al pennone.

## Il giorno del pianeta {#giorno}

Il pianeta compie una rotazione rispetto alla stella in {{dayH|2}} ore, circa {{ds|0}} secondi: {{hf|0}} ore e {{hm|0}} minuti di orologio terrestre. Un orologio a ventiquattro ore resta indietro di circa {{dr|1}} ore a ogni giorno del pianeta, e il tramonto arriva ogni volta in un momento diverso dell'orologio. In un anno del pianeta i giorni sono circa {{yd|0}}.

## Come lo ha risolto la Terra {#terra}

Sulla Terra lo stesso problema, molto più piccolo, ha occupato i metrologi per mezzo secolo. Dal 1967 il secondo è definito dagli orologi atomici, ed è costante; la rotazione della Terra, invece, è irregolare e lentamente rallenta, frenata dalle maree, di circa 1,8 millesimi di secondo al secolo secondo le registrazioni delle eclissi antiche. Il tempo atomico e il tempo della rotazione si allontanano. Dal 1972 il tempo coordinato universale, quello degli orologi civili, è stato tenuto entro 0,9 secondi dalla rotazione terrestre aggiungendo, quando serviva, un secondo intercalare: ventisette volte, l'ultima il 31 dicembre 2016.

I secondi intercalari hanno creato problemi crescenti ai sistemi informatici, alle reti di telecomunicazione e ai sistemi di navigazione, che devono gestire un minuto di sessantuno secondi annunciato pochi mesi prima. Negli ultimi anni la Terra ha accelerato un poco la sua rotazione, e si è profilata per la prima volta la necessità di un secondo intercalare negativo, mai sperimentato. Nel 2022 la Conferenza generale dei pesi e delle misure decise di abbandonare i secondi intercalari entro il 2035; il 15 ottobre 2026, a Versailles, la conferenza successiva ha anticipato la scelta: dal 20 maggio 2027 il tempo coordinato universale scorrerà senza interruzioni, e potrà allontanarsi dalla rotazione terrestre fino a un'ora prima che si decida come correggerlo. La Terra ha scelto, per i propri orologi, il tempo degli atomi.

## Le proposte {#proposte}

Il dossier della classe presenta tre proposte, ciascuna con chi la sostiene.

La prima è il tempo della Terra. Gli orologi della colonia segnano il tempo coordinato universale, come sulle navi e nelle comunicazioni con la Terra; il giorno e la notte del pianeta scorrono sopra gli orologi senza legarsi a essi. La sostengono l'ufficio delle comunicazioni e gli equipaggi delle navi, che vogliono un solo tempo per tutti.

La seconda è il giorno del pianeta diviso in ventiquattro ore locali. Ogni ora locale dura circa {{lo|1}} minuti terrestri, e il mezzogiorno cade sempre a metà giornata. La sostengono i coltivatori delle serre e i genitori, che vogliono orari legati alla luce. Ha un difetto per la scuola di Ravi: un'ora locale è diversa dall'ora del sistema internazionale, e ogni formula con il tempo dovrebbe portarsi dietro un fattore di conversione.

La terza tiene il secondo del sistema internazionale e conta i secondi dall'alba, o dalla mezzanotte locale: gli orologi del pianeta segnano da zero a {{hf|0}} ore e {{hm|0}} minuti, poi ricominciano. È la proposta di Henrik, perché le turbine e i calcoli usano già il secondo internazionale. Richiede orologi costruiti apposta, e un calendario nuovo.

## Il corpo umano {#corpo}

La questione più difficile riguarda il sonno. L'orologio biologico umano ha un periodo proprio di poco superiore alle ventiquattro ore: misure fatte in laboratorio, con giorni artificiali di ventotto ore che costringono l'organismo a seguire il proprio ritmo, lo hanno stimato in circa 24 ore e 11 minuti. La luce del mattino lo riallinea ogni giorno al giorno solare, ma può spostarlo soltanto di poco. Un giorno di {{dayH|1}} ore è troppo lontano: chi vive nella colonia dorme secondo il proprio ritmo interno, e i turni vanno organizzati in modo che il sonno non dipenda dal sole. Le serre, invece, seguono la luce del pianeta, integrata dalle lampade nelle lunghe notti d'inverno.

Ne segue una conclusione che il dossier mette in evidenza. Nessuna proposta permette di vivere secondo il sole del pianeta: anche con orologi locali, le persone avranno bisogno di un tempo di lavoro e di sonno di circa ventiquattro ore, sfasato rispetto alla luce. La scelta degli orologi riguarda quindi il modo di coordinare persone, macchine e piante, e ogni proposta privilegia una parte.

## Il caso di Marte {#marte}

Sulla Terra il problema si è presentato davvero con Marte, il cui giorno dura 24 ore, 39 minuti e 35 secondi. Le squadre che hanno guidato i rover marziani hanno lavorato per mesi seguendo il giorno di Marte, spostando ogni giorno di quaranta minuti l'inizio del turno, perché i rover lavoravano con la luce del sole marziano. Con quaranta minuti di differenza al giorno l'organismo umano fatica ma si adatta; con quasi sei ore, come su {{pianeta}}, l'adattamento è impossibile.

## Una questione di fisica {#fisica}

Ravi aggiunge al dossier un paragrafo sulla fisica. Il giorno del pianeta dipende dal suo momento angolare, che soltanto le maree delle lune e della stella intaccano, e lentissimamente, e dal suo momento d'inerzia, che cambia di pochissimo: la rotazione è stabile per secoli. Se gli orologi seguissero il pianeta, prima o poi anche la colonia dovrebbe misurare con precisione le piccole irregolarità della rotazione, dovute ai venti, alle maree e ai movimenti dell'interno, e decidere se correggerle con secondi intercalari, come la Terra ha fatto per cinquant'anni prima di rinunciarvi.

## La discussione {#discussione}

L'assemblea non vota quel giorno. Henrik chiede alla classe di aggiungere al dossier le domande che restano aperte: chi deve adattarsi a chi, fra le persone, le macchine e le piante; quanto conta il legame con la Terra per una colonia che vuole diventare autonoma; se il tempo civile debba essere uno solo, oppure se la colonia possa vivere con due orologi, uno per la luce e uno per il resto. La classe si accorge che la fisica fornisce i numeri e lascia la scelta alla comunità.

## Domande di controllo {#controllo}

::: esercizio Lo sfasamento [base]
Di quanto anticipa il tramonto, sull'orologio a ventiquattro ore, da un giorno del pianeta al successivo? Dopo quanti giorni del pianeta lo sfasamento accumulato raggiunge un giorno intero di orologio?
>>> soluzione
Il tramonto anticipa ogni volta di $24 - {{dayH|2}}$ ore, circa {{dr|2}} ore. Le 24 ore si accumulano dopo circa $24/{{dr|2}}$, cioè {{nn|1}} giorni del pianeta.
:::

::: esercizio Il secondo intercalare [medio]
Se il giorno terrestre fosse più lungo di 2 millesimi di secondo rispetto agli 86 400 secondi atomici, dopo quanti giorni servirebbe un secondo intercalare?
>>> soluzione
Lo scarto si accumula al ritmo di 2 millesimi al giorno: un secondo dopo circa 500 giorni, poco meno di un anno e mezzo.
:::

::: esercizio L'ora locale [medio]
Con la seconda proposta, quanto dura un'ora locale in secondi? Come cambierebbe la formula della caduta libera scritta con il tempo in ore locali?
>>> soluzione
Circa {{ls|0}} secondi. Con il tempo in ore locali, la formula $h = \tfrac12 g t^2$ richiederebbe di convertire $t$ in secondi, moltiplicando per quel fattore, oppure di esprimere $g$ in metri per ora locale al quadrato.
:::
