---
id: m03
titolo: L'equazione di Drake e il paradosso di Fermi
sottotitolo: Scomporre una domanda e affrontare un'assenza
tipo: capitolo
livello: approfondisci
minuti: 75
luogo: base
concetti: equazione di Drake; paradosso di Fermi; durata di una civiltà; grande filtro; soluzione del paradosso; SETI
fonti: F. Drake, Project Ozma, Physics Today, 1961; M. H. Hart, An explanation for the absence of extraterrestrials on Earth, Quarterly Journal of the Royal Astronomical Society, 1975; registro dell'osservatorio di {{colonia}}, note di programma; Libro della galassia, capitolo «Tecnofirme, SETI ed equazione di Drake», sezione L'equazione di Drake
c-albp: 100*albedo
c-gr: g/9.81
---

La terza sessione del ciclo si tiene nella stessa sala di controllo, e Liesbeth Vermeer la apre con l'avvertenza che l'equazione di cui tratta non è una legge fisica.

## Che cosa l'equazione fa {#fa}

L'equazione di Drake scompone la domanda sul numero di civiltà rilevabili nella Galassia in un prodotto di fattori, ciascuno dei quali si può stimare o discutere separatamente:

$$N=R_*\cdot f_p\cdot n_e\cdot f_l\cdot f_i\cdot f_c\cdot L.$$

| Fattore | Significato |
|---|---|
| $R_*$ | numero di stelle che si formano ogni anno nella Galassia |
| $f_p$ | frazione di stelle con pianeti |
| $n_e$ | numero di pianeti per stella in condizioni adatte alla vita |
| $f_l$ | frazione di quei pianeti su cui la vita nasce |
| $f_i$ | frazione di quelli su cui compare l'intelligenza |
| $f_c$ | frazione di quelle che sviluppano comunicazioni rilevabili |
| $L$ | durata media del periodo in cui una civiltà resta rilevabile |

La funzione dell'equazione consiste nell'organizzare l'ignoranza invece di rimuoverla. Formulata da Frank Drake nel 1961 per la prima riunione sul tema, elenca ciò che occorre sapere e mostra quali parti siano questioni astronomiche e quali no.

::: figura libro-fattori
{"w":760,"h":294,"items":[{"t":"text","p":[216,38],"s":"R⋆, stelle/anno","c":"ax","size":11,"a":"end"},{"t":"rect","p":[455.7,28,6,12],"c":"force2","r":3},{"t":"circle","p":[441.6,34,5],"c":"force4"},{"t":"text","p":[470.7,38],"s":"oggi circa 3","c":"force4","size":10,"a":"start"},{"t":"text","p":[216,68],"s":"f_p, pianeti","c":"ax","size":11,"a":"end"},{"t":"rect","p":[360.7,58,55.5,12],"c":"force2","r":3},{"t":"circle","p":[426.0,64,5],"c":"force4"},{"t":"text","p":[438.0,68],"s":"oggi circa 1","c":"force4","size":10,"a":"start"},{"t":"text","p":[216,98],"s":"n_e, pianeti adatti","c":"ax","size":11,"a":"end"},{"t":"rect","p":[360.7,88,80.9,12],"c":"force2","r":3},{"t":"circle","p":[416.2,94,5],"c":"force4"},{"t":"text","p":[453.6,98],"s":"oggi 0,4-0,6","c":"force4","size":10,"a":"start"},{"t":"text","p":[216,128],"s":"f_l, vita","c":"ax","size":11,"a":"end"},{"t":"rect","p":[230.0,118,196.0,12],"c":"force2","r":3},{"t":"text","p":[216,158],"s":"f_i, intelligenza","c":"ax","size":11,"a":"end"},{"t":"rect","p":[230.0,148,186.2,12],"c":"force2","r":3},{"t":"text","p":[216,188],"s":"f_c, comunicazione","c":"ax","size":11,"a":"end"},{"t":"rect","p":[423.0,178,6,12],"c":"force2","r":3},{"t":"text","p":[216,218],"s":"L, anni","c":"ax","size":11,"a":"end"},{"t":"rect","p":[491.3,208,228.7,12],"c":"force2","r":3},{"t":"line","p":[230,244,720,244],"c":"ax","w":1.2},{"t":"line","p":[230.0,240,230.0,248],"c":"ax","w":1.2},{"t":"text","p":[230.0,262],"s":"10⁻⁶","c":"muted","size":10},{"t":"line","p":[328.0,240,328.0,248],"c":"ax","w":1.2},{"t":"text","p":[328.0,262],"s":"10⁻³","c":"muted","size":10},{"t":"line","p":[426.0,240,426.0,248],"c":"ax","w":1.2},{"t":"text","p":[426.0,262],"s":"10⁰","c":"muted","size":10},{"t":"line","p":[524.0,240,524.0,248],"c":"ax","w":1.2},{"t":"text","p":[524.0,262],"s":"10³","c":"muted","size":10},{"t":"line","p":[622.0,240,622.0,248],"c":"ax","w":1.2},{"t":"text","p":[622.0,262],"s":"10⁶","c":"muted","size":10},{"t":"line","p":[720.0,240,720.0,248],"c":"ax","w":1.2},{"t":"text","p":[720.0,262],"s":"10⁹","c":"muted","size":10},{"t":"text","p":[475.0,282],"s":"valore del fattore, scala logaritmica; barre: intervalli di Shaw","c":"muted","size":11}]}
---
Intervalli dei fattori dell'equazione di Drake proposti da Shaw, dalla scelta pessimistica a quella ottimistica, in scala logaritmica, e valori stimati oggi per i fattori astronomici. Le barre dei fattori biologici e della durata coprono da sei a sette ordini di grandezza ciascuna.
:::

::: figura libro-drake
{"w":760,"h":295,"items":[{"t":"axes","o":[90,255],"x":[640,"L, anni"],"y":[230,"N"],"sx":70,"sy":18,"xt":[[0,"10¹"],[2,"10³"],[4,"10⁵"],[6,"10⁷"],[8,"10⁹"]],"yt":[[0,"10⁻⁴"],[2,"10⁻²"],[4,"10⁰"],[6,"10²"],[8,"10⁴"],[10,"10⁶"],[12,"10⁸"]]},{"t":"plot","o":[90,255],"sx":70,"sy":18,"pts":[[0.0,5.0],[0.1,5.1],[0.2,5.2],[0.3,5.3],[0.4,5.4],[0.5,5.5],[0.6,5.6],[0.7,5.7],[0.8,5.8],[0.9,5.9],[1.0,6.0],[1.1,6.1],[1.2,6.2],[1.3,6.3],[1.4,6.4],[1.5,6.5],[1.6,6.6],[1.7,6.7],[1.8,6.8],[1.9,6.9],[2.0,7.0],[2.1,7.1],[2.2,7.2],[2.3,7.3],[2.4,7.4],[2.5,7.5],[2.6,7.6],[2.7,7.7],[2.8,7.8],[2.9,7.9],[3.0,8.0],[3.1,8.1],[3.2,8.2],[3.3,8.3],[3.4,8.4],[3.5,8.5],[3.6,8.6],[3.7,8.7],[3.8,8.8],[3.9,8.9],[4.0,9.0],[4.1,9.1],[4.2,9.2],[4.3,9.3],[4.4,9.4],[4.5,9.5],[4.6,9.6],[4.7,9.7],[4.8,9.8],[4.9,9.9],[5.0,10.0],[5.1,10.1],[5.2,10.2],[5.3,10.3],[5.4,10.4],[5.5,10.5],[5.6,10.6],[5.7,10.7],[5.8,10.8],[5.9,10.9],[6.0,11.0],[6.1,11.1],[6.2,11.2],[6.3,11.3],[6.4,11.4],[6.5,11.5],[6.6,11.6],[6.7,11.7],[6.8,11.8],[6.9,11.9],[7.0,12.0]],"c":"force4","w":2.3},{"t":"text","p":[450,83.0],"s":"una nuova civiltà all'anno","c":"force4","size":10,"a":"start"},{"t":"plot","o":[90,255],"sx":70,"sy":18,"pts":[[0.0,3.0],[0.1,3.1],[0.2,3.2],[0.3,3.3],[0.4,3.4],[0.5,3.5],[0.6,3.6],[0.7,3.7],[0.8,3.8],[0.9,3.9],[1.0,4.0],[1.1,4.1],[1.2,4.2],[1.3,4.3],[1.4,4.4],[1.5,4.5],[1.6,4.6],[1.7,4.7],[1.8,4.8],[1.9,4.9],[2.0,5.0],[2.1,5.1],[2.2,5.2],[2.3,5.3],[2.4,5.4],[2.5,5.5],[2.6,5.6],[2.7,5.7],[2.8,5.8],[2.9,5.9],[3.0,6.0],[3.1,6.1],[3.2,6.2],[3.3,6.3],[3.4,6.4],[3.5,6.5],[3.6,6.6],[3.7,6.7],[3.8,6.8],[3.9,6.9],[4.0,7.0],[4.1,7.1],[4.2,7.2],[4.3,7.3],[4.4,7.4],[4.5,7.5],[4.6,7.6],[4.7,7.7],[4.8,7.8],[4.9,7.9],[5.0,8.0],[5.1,8.1],[5.2,8.2],[5.3,8.3],[5.4,8.4],[5.5,8.5],[5.6,8.6],[5.7,8.7],[5.8,8.8],[5.9,8.9],[6.0,9.0],[6.1,9.1],[6.2,9.2],[6.3,9.3],[6.4,9.4],[6.5,9.5],[6.6,9.6],[6.7,9.7],[6.8,9.8],[6.9,9.9],[7.0,10.0],[7.1,10.1],[7.2,10.2],[7.3,10.3],[7.4,10.4],[7.5,10.5],[7.6,10.6],[7.7,10.7],[7.8,10.8],[7.9,10.9],[8.0,11.0]],"c":"force","w":2.3},{"t":"text","p":[450,119.0],"s":"una ogni cento anni","c":"force","size":10,"a":"start"},{"t":"plot","o":[90,255],"sx":70,"sy":18,"pts":[[0.0,1.0],[0.1,1.1],[0.2,1.2],[0.3,1.3],[0.4,1.4],[0.5,1.5],[0.6,1.6],[0.7,1.7],[0.8,1.8],[0.9,1.9],[1.0,2.0],[1.1,2.1],[1.2,2.2],[1.3,2.3],[1.4,2.4],[1.5,2.5],[1.6,2.6],[1.7,2.7],[1.8,2.8],[1.9,2.9],[2.0,3.0],[2.1,3.1],[2.2,3.2],[2.3,3.3],[2.4,3.4],[2.5,3.5],[2.6,3.6],[2.7,3.7],[2.8,3.8],[2.9,3.9],[3.0,4.0],[3.1,4.1],[3.2,4.2],[3.3,4.3],[3.4,4.4],[3.5,4.5],[3.6,4.6],[3.7,4.7],[3.8,4.8],[3.9,4.9],[4.0,5.0],[4.1,5.1],[4.2,5.2],[4.3,5.3],[4.4,5.4],[4.5,5.5],[4.6,5.6],[4.7,5.7],[4.8,5.8],[4.9,5.9],[5.0,6.0],[5.1,6.1],[5.2,6.2],[5.3,6.3],[5.4,6.4],[5.5,6.5],[5.6,6.6],[5.7,6.7],[5.8,6.8],[5.9,6.9],[6.0,7.0],[6.1,7.1],[6.2,7.2],[6.3,7.3],[6.4,7.4],[6.5,7.5],[6.6,7.6],[6.7,7.7],[6.8,7.8],[6.9,7.9],[7.0,8.0],[7.1,8.1],[7.2,8.2],[7.3,8.3],[7.4,8.4],[7.5,8.5],[7.6,8.6],[7.7,8.7],[7.8,8.8],[7.9,8.9],[8.0,9.0]],"c":"force2","w":2.3},{"t":"text","p":[450,155.0],"s":"una ogni diecimila anni","c":"force2","size":10,"a":"start"},{"t":"line","p":[90,183,650,183],"c":"muted","w":1.2,"dash":true},{"t":"text","p":[96,177],"s":"N = 1","c":"muted","size":10,"a":"start"}]}
---
Numero di civiltà comunicanti $N$ in funzione della durata $L$ della fase comunicante, in scala logaritmica, per tre ritmi di comparsa di nuove civiltà: una all'anno, una ogni cento anni e una ogni diecimila anni. Sotto la linea $N=1$ ci si aspetta di essere soli nella Galassia.
:::

## Che cosa sappiamo dei fattori {#sappiamo}

| Fattore | Stato della conoscenza nel 1961 | Stato oggi |
|---|---|---|
| $R_*$ | stimato a circa una stella all'anno | misurato, fra una e tre |
| $f_p$ | ignoto, stimato fra 0,2 e 0,5 | prossimo a uno, dai rilevamenti di transiti |
| $n_e$ | stimato fra uno e cinque | stimato attorno a 0,2, con ampio margine |
| $f_l$ | ignoto | ignoto |
| $f_i$ | ignoto | ignoto |
| $f_c$ | ignoto | ignoto |
| $L$ | ignoto | ignoto |

Le prime tre righe sono passate da congettura a misura nei sessant'anni successivi, risultato che il programma considera il contributo principale dell'astronomia a questa domanda; le ultime quattro restano dove erano.

Il prodotto dei tre fattori astronomici vale oggi fra 0,2 e 0,6 pianeti adatti per anno, valore vicino a quello che Drake stimava per ragioni diverse. La parte restante dell'equazione dipende da biologia, antropologia e storia, discipline che dispongono di un solo caso ciascuna, e questa asimmetria costituisce il limite dell'intera costruzione.

## Perché la durata domina {#durata}

Il fattore $L$ ha una proprietà che gli altri non hanno, perché compare come tempo invece che come frazione e può quindi variare di molti ordini di grandezza. Se i fattori biologici valessero tutti uno, cioè se la vita e l'intelligenza comparissero sempre, il numero di civiltà rilevabili coinciderebbe numericamente con la durata media espressa in anni moltiplicata per il tasso di formazione.

| Durata media | Civiltà rilevabili, con fattori biologici pari a uno |
|---|---|
| 100 anni | circa 40 |
| 10 000 anni | circa 4 000 |
| un milione di anni | circa 400 000 |
| cento milioni di anni | circa 40 milioni |

Le quattro righe coprono sei ordini di grandezza, e nessuna osservazione distingue fra loro: la domanda sul numero di civiltà si riduce quindi in larga parte alla domanda su quanto a lungo una civiltà tecnica duri.

La distanza media fra civiltà si ricava dal loro numero e dal volume del disco galattico, e fornisce il collegamento con la ricerca osservativa. Con quattromila civiltà distribuite in un disco di centomila anni luce di diametro e mille di spessore, la distanza tipica fra vicine raggiunge i milleduecentocinquanta anni luce, oltre la portata del telescopio della colonia per i fari di potenza moderata.

| Numero di civiltà | Distanza tipica fra vicine |
|---|---|
| 40 | 5 800 anni luce |
| 4 000 | 1 250 anni luce |
| 400 000 | 270 anni luce |
| 40 milioni | 60 anni luce |

L'ultima riga descrive l'unico caso in cui le ricerche attuali avrebbero buone probabilità di successo, perché sessanta anni luce rientrano nella portata degli strumenti anche per fari modesti, e corrisponde a una durata media di cento milioni di anni con tutti i fattori biologici pari a uno.

## Il paradosso di Fermi {#fermi}

Nel 1950, durante una conversazione a pranzo a Los Alamos, Enrico Fermi pose la domanda che da allora porta il suo nome: se le civiltà fossero numerose, dove sono tutti. L'argomento si articola in tre passi.

| Passo | Contenuto |
|---|---|
| 1 | la Galassia ha oltre dieci miliardi di anni, e molte stelle sono assai più antiche del Sole |
| 2 | il viaggio interstellare a velocità modeste permette di attraversarla in pochi milioni di anni |
| 3 | nessuna traccia di una presenza passata o attuale è mai stata osservata |

Il secondo passo merita il conto. A un centesimo della velocità della luce, velocità che non richiede fisica sconosciuta, attraversare centomila anni luce richiede dieci milioni di anni; aggiungendo pause per insediarsi e ripartire, le stime danno fra cinque e cinquanta milioni di anni per occupare la Galassia. Quel tempo vale meno di un millesimo dell'età della Galassia, quindi una sola civiltà antica avrebbe lasciato tracce ovunque.

| Grandezza | Valore |
|---|---|
| diametro del disco galattico | 100 000 anni luce |
| velocità di crociera ipotizzata | 0,01 volte quella della luce |
| tempo di attraversamento senza pause | 10 milioni di anni |
| tempo stimato con insediamenti successivi | da 5 a 50 milioni di anni |
| età della Galassia | oltre 10 miliardi di anni |
| rapporto fra le due ultime righe | oltre 200 |

L'ultima riga esprime la tensione: il tempo disponibile supera di oltre duecento volte quello necessario, e l'assenza di tracce richiede una spiegazione.

## Le soluzioni proposte {#soluzioni}

| Famiglia di soluzioni | Contenuto |
|---|---|
| sono rare | uno dei fattori biologici è piccolissimo, e noi siamo quasi soli |
| non durano | il fattore $L$ è breve, e le civiltà si estinguono o cessano di trasmettere |
| non si espandono | l'espansione interstellare non è desiderabile o possibile |
| ci sono e non le vediamo | cercano in modi diversi, o non usano la radio, o restano deliberatamente invisibili |
| ci sono state e non restano tracce | le tracce di una presenza antica non sopravvivono |

La prima riga comprende l'ipotesi del grande filtro, formulata da Robin Hanson nel 1998: esisterebbe un passaggio della sequenza fra chimica prebiotica e civiltà espansiva che quasi nessuno supera, e la questione aperta riguarda se quel passaggio sia dietro di noi o davanti.

La quarta riga raccoglie le soluzioni meno verificabili, e il programma le presenta con una riserva esplicita. Un'ipotesi che spieghi l'assenza di osservazioni postulando il comportamento di altri non si può verificare con osservazioni, quindi non guida la ricerca, e la sua funzione consiste nel mostrare che il paradosso ammette spiegazioni oltre a quelle pessimistiche.

| Soluzione | Conseguenza per la ricerca |
|---|---|
| sono rare | le ricerche falliranno, e il loro fallimento conferma l'ipotesi |
| non durano | conviene cercare segnali deboli e vicini invece di fari lontani |
| non si espandono | conviene cercare segnali invece di tracce |
| restano invisibili | nessuna ricerca può riuscire |
| non restano tracce | conviene cercare nei dati astronomici esistenti |

La seconda riga descrive la soluzione che ha più influenzato i programmi recenti, perché una durata breve implica che le civiltà rilevabili siano poche e vicine invece di numerose e lontane.

## Che cosa l'assenza stabilisce {#assenza}

| Risultato delle ricerche | Vincolo stabilito |
|---|---|
| nessun faro potente entro poche centinaia di anni luce | limite superiore alla densità di fari |
| nessun eccesso infrarosso nei sistemi vicini | limite superiore alle civiltà che usino energia su scala stellare |
| nessuna anomalia di transito confermata | limite superiore alle megastrutture |
| nessun impulso ottico ripetuto | limite superiore ai fari ottici |

Le quattro righe costituiscono il contenuto positivo di decenni di ricerche, e il programma insiste sulla loro natura: sono limiti superiori, cioè affermazioni su quanto le civiltà rilevabili possano essere frequenti al massimo, invece che affermazioni sulla loro assenza.

## Le critiche all'equazione {#critiche}

L'equazione riceve critiche che il programma presenta insieme alla formulazione, perché ciascuna illumina un aspetto del suo uso corretto.

| Critica | Contenuto | Risposta usuale |
|---|---|---|
| moltiplicare numeri ignoti dà un numero ignoto | il risultato non è più informativo dei fattori | l'equazione organizza la discussione invece di produrre previsioni |
| i fattori non sono indipendenti | la comparsa dell'intelligenza dipende dalle condizioni che favoriscono la vita | l'equazione vale come prima approssimazione |
| stima un valore medio su un processo con un solo esempio | la media di una distribuzione ignota resta ignota | la critica è fondata, e consiglia di esprimere i fattori come intervalli |
| presuppone uno stato stazionario | il tasso di formazione stellare è cambiato nel tempo | correggibile, con il tasso medio invece di quello attuale |

La terza riga costituisce la critica più seria dal punto di vista statistico, perché una stima basata su un solo caso non distingue fra un fenomeno frequente e uno rarissimo osservato per selezione.

L'argomento della selezione merita una formulazione precisa, e il programma lo presenta come esercizio di ragionamento. Noi osserviamo la nostra esistenza, quindi qualunque fattore biologico, per quanto piccolo, risulta compatibile con quanto osserviamo: una probabilità di dieci alla meno trentesima per la nascita della vita produrrebbe un universo in cui essa è nata in pochissimi luoghi, e in ciascuno di essi gli abitanti si porrebbero la stessa domanda. Il nostro caso non costituisce perciò un campione dal quale stimare la frequenza, e superare quel limite richiede un secondo caso invece di un ragionamento.

| Ipotesi sulla probabilità della nascita della vita | Compatibile con la nostra esistenza? | Compatibile con le ricerche? |
|---|---|---|
| prossima a uno su ogni pianeta adatto | sì | sì, se la durata è breve |
| una su un milione | sì | sì |
| una su dieci alla trentesima | sì | sì |
| esattamente zero | no | esclusa dalla prima colonna |

La tavola mostra che l'intera gamma delle ipotesi resta compatibile con quanto sappiamo, e il programma la usa per spiegare perché la scoperta di una seconda biosfera, anche microbica, varrebbe più di qualunque raffinamento delle stime.

Esther Kibaki aggiunge l'osservazione didattica con cui chiude sempre la sessione. L'equazione va presentata come un elenco di domande scritto in forma di prodotto, e il suo valore sta nel mostrare quali domande siano astronomiche, quali biologiche e quali storiche: i sessant'anni trascorsi dalla sua formulazione hanno risolto le prime e lasciato intatte le altre, e questo risultato parziale va contato come un successo invece che come una delusione.

## Le soluzioni esaminate una per una {#esaminate}

La sessione dedica l'ultima parte a un esame delle soluzioni principali, perché ciascuna comporta conseguenze verificabili diverse e il programma le presenta con quelle conseguenze accanto.

| Soluzione | Premessa che nega | Conseguenza verificabile |
|---|---|---|
| terra rara | la facilità con cui la vita complessa compare | poche biosfere complesse, molte microbiche |
| grande filtro dietro di noi | la frequenza di uno dei passaggi passati | nessuna seconda biosfera nelle vicinanze |
| grande filtro davanti a noi | la nostra durata futura | nessuna civiltà antica rilevabile |
| non si espandono | la convenienza dell'espansione interstellare | segnali senza tracce di insediamento |
| zoo o non interferenza | l'assenza di osservatori | nessuna, per costruzione |
| non restano tracce | la durata dei manufatti | tracce antiche sotto la soglia di rilevabilità |

L'ipotesi della terra rara, formulata da Peter Ward e Donald Brownlee nel 2000, merita una descrizione per la sua struttura argomentativa: elenca una serie di circostanze favorevoli della Terra, dalla presenza di una luna grande alla stabilità dell'asse di rotazione, e sostiene che la loro coincidenza sia rara. L'obiezione usuale osserva che ciascuna circostanza viene giudicata necessaria perché la vita terrestre ne ha beneficiato, ragionamento che l'unico caso disponibile non permette di verificare.

| Circostanza proposta come necessaria | Obiezione |
|---|---|
| luna grande che stabilizza l'asse | la stabilizzazione è parziale e la vita sopporta variazioni |
| pianeta gigante che devia gli impattori | l'effetto netto è dibattuto, può aumentare gli impatti |
| tettonica a placche attiva | necessaria per il ciclo del carbonio, forse non unica via |
| posizione nella Galassia favorevole | la definizione di zona abitabile galattica resta incerta |

Le quattro righe mostrano la difficoltà comune a tutto l'argomento, perché giudicare necessaria una circostanza richiede di conoscere le alternative e noi conosciamo un solo esito.

Il grande filtro merita infine la formulazione che ne rende evidente la posta. Se esistesse un passaggio che quasi nessuno supera, la sua posizione nella sequenza avrebbe conseguenze opposte per noi: un filtro dietro di noi significherebbe che il passaggio difficile è già superato, cioè che siamo rari e che il futuro resta aperto; un filtro davanti significherebbe che qualcosa impedisce alle civiltà tecniche di durare, e noi non vi siamo ancora arrivati. La scoperta di una seconda biosfera nelle vicinanze sposterebbe le probabilità verso la seconda possibilità, perché renderebbe comune il passaggio dalla chimica alla vita e lascerebbe il filtro più avanti nella sequenza.

| Scoperta | Effetto sulla posizione del filtro |
|---|---|
| nessuna seconda biosfera nelle vicinanze | filtro probabilmente dietro, nella nascita della vita |
| una seconda biosfera microbica | filtro spostato più avanti nella sequenza |
| una seconda biosfera complessa | filtro ancora più avanti, forse davanti a noi |
| tracce di una civiltà estinta | filtro davanti a noi |

L'ultima riga descrive la scoperta che il programma considera la più sgradevole fra quelle concepibili, e il registro la riporta per completezza dell'elenco invece che come previsione.

## Domande {#esercizi}

::: esercizio La funzione dell'equazione [base]
Che cosa l'equazione di Drake permette di fare?
>>> soluzione
Scomporre la domanda sul numero di civiltà rilevabili in fattori stimabili separatamente, mostrando quali siano questioni astronomiche ormai misurate e quali restino ignote.
:::

::: esercizio Il peso della durata [medio]
Perché il fattore sulla durata domina il risultato?
>>> soluzione
Perché compare come tempo invece che come frazione, quindi può variare di molti ordini di grandezza: da cento anni a cento milioni il numero di civiltà cambia di un milione di volte, e nessuna osservazione distingue fra quelle ipotesi.
:::

::: esercizio Il nodo del paradosso [avanzato]
Perché l'età della Galassia rende l'assenza di tracce un problema?
>>> soluzione
Perché il tempo disponibile supera enormemente quello necessario a occuparla. A un centesimo della velocità della luce, velocità che non richiede fisica sconosciuta, attraversare i centomila anni luce del disco richiede dieci milioni di anni, e le stime che includono le pause per insediarsi danno fra cinque e cinquanta milioni di anni per occuparla interamente. L'età della Galassia supera i dieci miliardi di anni, e molte stelle sono miliardi di anni più antiche del Sole: il rapporto fra tempo disponibile e tempo necessario supera quindi il fattore duecento, quindi una sola civiltà espansiva sorta in qualunque momento del passato avrebbe già lasciato tracce ovunque. L'assenza di tracce richiede allora che almeno una delle premesse cada, e le soluzioni proposte corrispondono ciascuna alla caduta di una premessa diversa.
:::

## Fonti {#fonti}

F. Drake, Project Ozma, Physics Today, 1961. M. H. Hart, An explanation for the absence of extraterrestrials on Earth, Quarterly Journal of the Royal Astronomical Society, 1975. Registro dell'osservatorio di {{colonia}}, note di programma. Libro della galassia, capitolo «Tecnofirme, SETI ed equazione di Drake», sezione L'equazione di Drake.
