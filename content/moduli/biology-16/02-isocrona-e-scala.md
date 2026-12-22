---
id: m02
titolo: L'isocrona e la scala dei tempi
sottotitolo: Come si misura il figlio iniziale e come si ordina la storia di un pianeta
tipo: capitolo
livello: applica
minuti: 55
luogo: base
concetti: isocrona; rapporto isotopico; nuclide padre; nuclide figlio; sistema chiuso; datazione radiometrica; scala dei tempi geologici; zircone
fonti: G. Faure, T. M. Mensing, Isotopes: Principles and Applications, 3ª ed., capitoli 4-5; J. R. Morris et al., Biology: How Life Works, 2ª ed., §22.6; Libro della galassia, capitolo «Le prime tracce della vita e il tempo geologico», sezione Il metodo dell'isocrona
c-gr: g/9.81
c-dayh: dayH
---

La base dei rilievi geologici occupa un container sulla scarpata nord, e il quaderno delle età vi registra le isocrone prima che i campioni rientrino a {{colonia}}.

## Il problema del figlio iniziale {#problema}

| Situazione | Età ricavabile da un solo minerale |
|---|---|
| figlio iniziale assente | sì, dalla formula diretta |
| figlio iniziale noto | sì, sottraendolo |
| figlio iniziale ignoto | no |

La terza riga descrive la condizione abituale nelle rocce antiche, perché il minerale ha incorporato alla cristallizzazione una quantità di figlio proveniente dal magma, e nessuna misura attuale la distingue da quella prodotta dal decadimento.

| Sistema | Figlio iniziale |
|---|---|
| uranio-piombo negli zirconi | quasi assente, il reticolo rifiuta il piombo |
| potassio-argon nelle lave | assente, il gas sfugge alla solidificazione |
| rubidio-stronzio nelle rocce | presente e ignoto |

La terza riga è il caso che richiede l'isocrona, e il metodo lo risolve misurando più minerali della stessa roccia invece di uno solo.

## Il metodo {#metodo}

Si misurano, in minerali diversi della stessa roccia, il rapporto fra padre e un isotopo stabile del figlio, e il rapporto fra figlio radiogenico e lo stesso isotopo stabile. Vale

$$\left(\frac{^{87}\mathrm{Sr}}{^{86}\mathrm{Sr}}\right)_{\text{oggi}}=\left(\frac{^{87}\mathrm{Sr}}{^{86}\mathrm{Sr}}\right)_{0}+\frac{^{87}\mathrm{Rb}}{^{86}\mathrm{Sr}}\left(\mathrm e^{\lambda t}-1\right)$$

cioè l'equazione di una retta, con pendenza $m=\mathrm e^{\lambda t}-1$ e intercetta pari al rapporto iniziale.

| Elemento del grafico | Significato |
|---|---|
| ascissa | rapporto fra padre e isotopo stabile del figlio |
| ordinata | rapporto fra figlio e isotopo stabile del figlio |
| pendenza | cresce con l'età |
| intercetta | rapporto iniziale, uguale per tutti i minerali |

La quarta riga è il risultato che rende il metodo autosufficiente: il rapporto iniziale si legge dal grafico invece di essere ipotizzato.

L'età si ricava da

$$t=\frac{t_{1/2}}{\ln 2}\,\ln(1+m)$$

## Un'isocrona della scarpata nord {#esempio}

| Minerale | Rapporto rubidio su stronzio-86 | Rapporto stronzio-87 su stronzio-86 |
|---|---|---|
| plagioclasio | 0,12 | 0,70505 |
| roccia totale | 0,85 | 0,71264 |
| biotite fine | 1,60 | 0,72043 |
| biotite grossolana | 2,40 | 0,72875 |

I quattro punti giacciono su una retta, e questo allineamento è la prima verifica del metodo: minerali che hanno chiuso il sistema in momenti diversi si disporrebbero fuori dalla retta.

| Passo | Operazione | Risultato |
|---|---|---|
| pendenza | $(0{,}72875-0{,}70505)/(2{,}40-0{,}12)$ | 0,010395 |
| età | $(49{,}6/\ln 2)\ln(1{,}010395)$ | 0,740 miliardi di anni |
| intercetta | estrapolazione a ascissa nulla | 0,70380 |

La terza riga fornisce il rapporto iniziale dello stronzio nel magma di origine, un dato che interessa di per sé, perché dipende dalla provenienza del magma.

| Verifica | Esito |
|---|---|
| allineamento dei quattro punti | entro l'incertezza di misura |
| coerenza con la datazione potassio-argon | 740 contro 740 ± 12 milioni di anni |
| intercetta plausibile per un magma di mantello | sì |

La seconda riga è la verifica che il quaderno delle età richiede prima di accettare un'età: due sistemi indipendenti che concordano escludono le violazioni del sistema chiuso, perché agirebbero in modo diverso sui due orologi.

::: figura libro-isocrona
{"w":740,"h":305,"items":[{"t":"axes","o":[90,270],"x":[640,"rubidio-87 / stronzio-86"],"y":[250,"stronzio-87 / stronzio-86"],"sx":150,"sy":1100,"xt":[[0,"0"],[1,"1"],[2,"2"],[3,"3"]],"yt":[[0.02,"0,70"],[0.07,"0,75"],[0.12,"0,80"],[0.17,"0,85"]]},{"t":"plot","o":[90,270],"sx":150,"sy":1100,"pts":[[0,0.0205],[3.3,0.18583]],"c":"force2","w":2.4},{"t":"plot","o":[90,270],"sx":150,"sy":1100,"pts":[[0,0.0205],[3.3,0.0205]],"c":"muted","w":1.4,"dash":true},{"t":"circle","p":[105.0,247.5,4],"c":"muted"},{"t":"circle","p":[105.0,241.9,5],"c":"force2"},{"t":"circle","p":[240.0,247.5,4],"c":"muted"},{"t":"arrow","p":[240.0,241.5,240.0,200.3],"c":"force3","w":1.4,"head":6},{"t":"circle","p":[240.0,192.3,5],"c":"force2"},{"t":"circle","p":[540.0,247.5,4],"c":"muted"},{"t":"arrow","p":[540.0,241.5,540.0,90.1],"c":"force3","w":1.4,"head":6},{"t":"circle","p":[540.0,82.1,5],"c":"force2"},{"t":"text","p":[390.0,239.5],"s":"all'inizio","c":"muted","size":11},{"t":"text","p":[579.0,55.6],"s":"oggi","c":"force2","size":11,"a":"end"},{"t":"text","p":[378.0,123.2],"s":"pendenza = e^(λt) − 1","c":"force2","size":11,"a":"end"},{"t":"text","p":[100,264.5],"s":"intercetta: composizione iniziale","c":"force4","size":11,"a":"start"},{"t":"circle","p":[90,247.5,5],"c":"force4"}]}
---
Isocrona rubidio-stronzio di tre minerali della stessa roccia. Al momento della cristallizzazione i tre punti erano su una retta orizzontale; con il tempo ciascuno sale in proporzione al proprio rubidio, e la retta ruota attorno all'intercetta. La pendenza misura l'età.
:::

## La scala dei tempi {#scala}

| Elemento della scala | Definizione |
|---|---|
| eone, era, periodo | divisioni successive della storia geologica |
| limite fra divisioni | evento riconoscibile nelle rocce |
| età assoluta del limite | misurata per via radiometrica |
| correlazione fra località | per fossili, per strati guida, per datazioni |

La seconda riga porta la distinzione fra la scala relativa, costruita dall'ordine degli strati, e la scala assoluta, costruita dalle datazioni: la prima è più antica di un secolo e resta la struttura su cui le date si innestano.

Per rendere maneggevoli le durate, il programma riporta la storia di {{pianeta}} su un anno locale, che dura {{year|1}} giorni terrestri, cioè 33,7 giorni locali da {{dayh|1}} ore.

| Unità dell'analogia | Tempo reale |
|---|---|
| un anno locale | 4,55 miliardi di anni |
| un giorno locale | 135 milioni di anni |
| un'ora locale | 7,3 milioni di anni |

La terza riga dà la risoluzione dell'analogia: tutto ciò che è accaduto negli ultimi sette milioni di anni sta in un'ora dell'ultimo giorno.

| Evento datato dal programma | Posizione nell'anno locale |
|---|---|
| formazione del sistema planetario | primo istante |
| zircone dell'affioramento alto, 3,42 miliardi | giorno 8,4 |
| colata della scarpata nord, 740 milioni | giorno 28,2 |
| colata della pianura orientale, 14 milioni | giorno 33,6 |
| crosta carbonatica della riva, 9 400 anni | ultimo minuto |

L'ultima riga mostra l'effetto che l'analogia produce in aula: la crosta su cui la colonia cammina si è formata nell'ultimo minuto dell'anno, e la sua datazione con il carbonio-14 è precisa all'uno per cento.

## Che cosa l'isocrona verifica da sola {#verifica}

Il metodo fornisce tre informazioni invece di una, e il quaderno le riporta tutte e tre.

| Informazione | Da dove si legge |
|---|---|
| età | dalla pendenza |
| rapporto iniziale del figlio | dall'intercetta |
| rispetto del sistema chiuso | dall'allineamento dei punti |

La terza riga è la ragione per cui il programma preferisce l'isocrona anche quando il figlio iniziale sarebbe stimabile: il metodo contiene la verifica della propria ipotesi principale.

| Configurazione dei punti | Interpretazione |
|---|---|
| retta stretta, molti minerali | età affidabile |
| retta con due soli punti | età calcolabile, verifica assente |
| punti dispersi senza retta | sistema aperto, età non ricavabile |
| due rette distinte | due episodi di chiusura |

L'ultima riga si è presentata una volta sui campioni della miniera, dove minerali primari e minerali di alterazione hanno prodotto due allineamenti, e il programma ha depositato due età invece di mediarle.

| Numero di minerali misurati | Isocrone depositate dal programma |
|---|---|
| 2 | 4 |
| da 3 a 4 | 17 |
| da 5 a 8 | 11 |
| oltre 8 | 2 |

La prima riga raccoglie le isocrone che il quaderno marca come provvisorie, perché due punti definiscono sempre una retta e lasciano quindi il controllo senza materiale su cui esercitarsi. Il programma le deposita comunque, con la marcatura, perché un'età provvisoria orienta il campionamento della stagione successiva, e due delle quattro isocrone a due punti sono state completate l'anno dopo con minerali aggiuntivi dello stesso affioramento. In un caso la retta ha retto, nell'altro il terzo punto è caduto fuori e l'età è stata ritirata.

## L'intervallo fra due eventi {#intervallo}

| Grandezza | Valore per la scarpata nord |
|---|---|
| età della colata | 740 ± 12 milioni di anni |
| età dello zircone incluso nella colata | 3,42 ± 0,02 miliardi di anni |
| differenza | 2,68 miliardi di anni |

La terza riga misura il tempo trascorso fra la cristallizzazione dello zircone e l'eruzione che lo ha trasportato in superficie: lo zircone proviene da una roccia antica che il magma ha attraversato e in parte fuso.

| Incertezza sulla differenza | Calcolo |
|---|---|
| contributo dello zircone | ± 20 milioni di anni |
| contributo della colata | ± 12 milioni di anni |
| somma in quadratura | ± 23 milioni di anni |

L'ultima riga mostra come le incertezze si combinano: la radice della somma dei quadrati è inferiore alla somma semplice, perché gli errori delle due misure sono indipendenti.

Mbeki annota nel quaderno che i minerali ereditati sono la complicazione principale della geocronologia su questo pianeta, dove il vulcanismo attivo rimette in circolo di continuo materiale antico, e che la loro presenza è insieme un problema e la sola via per raggiungere le rocce più antiche, che in superficie non affiorano più.

## La scala relativa sul posto {#relativa}

Prima di qualunque datazione il programma ricostruisce l'ordine degli eventi con i criteri classici del rilevamento.

| Criterio | Enunciato |
|---|---|
| sovrapposizione | in una successione indisturbata lo strato inferiore è più antico |
| intersezione | ciò che taglia è più giovane di ciò che è tagliato |
| inclusione | un frammento incluso è più antico della roccia che lo contiene |
| continuità laterale | uno strato si estendeva in origine oltre i limiti attuali |

La terza riga è il criterio che ha permesso di riconoscere gli zirconi ereditati prima ancora di datarli, perché un cristallo incluso in una colata appartiene per forza a una roccia anteriore.

| Successione della scarpata nord | Ordine relativo |
|---|---|
| basamento con zirconi | il più antico |
| colata principale | taglia il basamento |
| filone che attraversa la colata | più giovane della colata |
| croste carbonatiche | depositate su tutto |

L'ordine ricavato dai quattro criteri è risultato coerente con le datazioni radiometriche in tutti i diciotto profili rilevati, e il quaderno riporta la coincidenza come controllo reciproco dei due metodi.

| Vantaggio della scala relativa | Contenuto |
|---|---|
| si ricava sul posto | nessuna analisi di laboratorio |
| copre anche rocce indatabili | argilliti, croste, depositi sciolti |
| vincola le datazioni | un'età fuori ordine segnala un errore |

La terza riga descrive l'uso che il programma ne fa in pratica: due età invertite rispetto all'ordine stratigrafico indicano un problema in una delle due misure, e il quaderno prescrive di ripetere entrambe prima di accettarle. Nei diciotto profili rilevati il caso si è presentato tre volte, e in tutti e tre la ripetizione ha individuato una contaminazione nella preparazione del campione più giovane.

## Domande {#esercizi}

::: esercizio Che cosa dà l'intercetta [base]
Che cosa rappresenta l'intercetta di un'isocrona?
>>> soluzione
Il rapporto isotopico iniziale del figlio, uguale in tutti i minerali della roccia al momento della chiusura del sistema.
:::

::: esercizio Calcolare un'età [medio]
Un'isocrona su rubidio e stronzio ha pendenza 0,0208. Calcola l'età.
>>> soluzione
$t=(49{,}6/\ln 2)\ln(1{,}0208)=71{,}55\cdot 0{,}020587=1{,}47$ miliardi di anni.
:::

::: esercizio Punti fuori dalla retta [avanzato]
Che cosa indica un punto che si discosta nettamente dalla retta?
>>> soluzione
Che quel minerale ha violato la condizione di sistema chiuso: ha perso o acquistato padre o figlio dopo la cristallizzazione, per esempio durante un riscaldamento successivo. L'isocrona rende visibile la violazione, che in una datazione su un solo minerale resterebbe invisibile e produrrebbe un'età sbagliata senza alcun segno.
:::
