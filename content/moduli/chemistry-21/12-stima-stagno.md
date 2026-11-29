---
id: m12
titolo: Un masso per uno stagno
sottotitolo: Stima di Fermi del calcare necessario a neutralizzare una pozza acida
tipo: stima
livello: base
minuti: 20
luogo: minore:affioramento
concetti: neutralizzazione e stechiometria; pH e pOH; acidi e basi forti; equilibri dei carbonati e precipitazione del calcare
fonti: Libro della galassia, capitoli «Acidi, basi e pH» e «Stechiometria e reagente limitante»; densità del calcare compatto da tabelle di geologia applicata (circa 2,7 tonnellate per metro cubo); le dimensioni della pozza sono ipotesi dichiarate
c-ar: 300
c-dp: 1.2
c-vol: ar*dp*1000
c-hp: 10^(-2.5)
c-tot: 2*hp*vol
c-ncc: tot/2
c-mkg: ncc*100.09/1000
c-mrock: 2700
c-nb: mrock/mkg
c-tot2: 2*10^(-2.2)*vol
c-mkg2: tot2/2*100.09/1000
c-vc: mkg/mrock
c-lato: vc^(1/3)
c-ab: 6*lato^2
c-ag: 6*vc/0.001
c-rg: round(ag/ab/10)*10
---
## La domanda {#domanda}

Accanto a un affioramento di calcare grigio, a mezz'ora di cammino dalla colonia, un giovane tecnico guarda una pozza giallastra che fuma nell'aria calda. È una delle pozze acide della zona, con pH 2,5. Si chiede se basterebbe spaccare un masso dell'affioramento e gettarlo nella pozza per neutralizzarla. Nessuno ha mai misurato la pozza con precisione; una stima di Fermi dirà se si parla di un sasso, di un masso o di una cava.

## Le ipotesi {#ipotesi}

1. La pozza è larga circa 15 metri e lunga circa 20: un'area di circa {{ar}} metri quadrati.
2. La profondità media è di circa {{dp|1}} metri. Il volume è quindi di circa {{vol|0}} litri.
3. Il pH di 2,5 corrisponde a una concentrazione di ione ossonio libero di circa {{hp|4}} moli per litro. Come nel caso della miniera abbandonata, una parte dell'acidità è nascosta negli ioni metallici disciolti; si suppone che l'acidità totale sia il doppio di quella libera.
4. Il calcare dell'affioramento è carbonato di calcio quasi puro, con massa molare 100 grammi per mole e densità di circa {{mrock}} chilogrammi per metro cubo.
5. Tutto il carbonato reagisce. È un'ipotesi ottimistica, che correggeremo alla fine.

## Il calcolo {#calcolo}

L'acidità totale della pozza è

$$n_{\mathrm{H^+}} = 2 \times {{hp|4}}\ \mathrm{mol/L} \times {{vol|0}}\ \mathrm{L} \approx {{tot|0}}\ \mathrm{mol}.$$

Ogni mole di carbonato di calcio neutralizza due moli di ione ossonio, secondo la reazione

$$\mathrm{CaCO_3} + 2\,\mathrm{H_3O^+} \rightarrow \mathrm{Ca^{2+}} + \mathrm{CO_2} + 3\,\mathrm{H_2O} ,$$

quindi servono circa {{ncc|0}} moli di carbonato, cioè circa {{mkg|0}} chilogrammi. Un metro cubo di calcare pesa circa {{mrock}} chilogrammi: un masso di un metro cubo contiene circa {{nb|0}} volte il calcare necessario. La risposta, a prima vista, è che un masso basta e avanza.

## Che cosa dice la stima {#conclusione}

Il risultato ha due aspetti, uno rassicurante e uno ingannevole. Quello rassicurante è che la quantità di base necessaria è modesta: un centinaio di chilogrammi, il carico di una carriola. Quello ingannevole è l'idea che basti gettare il masso nella pozza. Le ipotesi 5 e 1 meritano una revisione.

Un masso intero espone all'acqua soltanto la sua superficie esterna, pochi metri quadrati. La reazione avviene su quella superficie e rallenta quando la superficie si copre di gesso e di idrossidi, come accade ai granuli dei canali di calcare. Per neutralizzare la pozza in un tempo ragionevole il calcare va frantumato in ghiaia o in polvere, e distribuito su tutta la pozza; anche così, una parte resterà inutilizzata.

C'è poi un problema più profondo. La pozza è acida perché è alimentata continuamente dai gas che salgono dal sottosuolo, ricchi di acido solfidrico che si ossida ad acido solforico. Neutralizzare il contenuto attuale della pozza è come svuotare con un secchio una barca che fa acqua: se la falla resta aperta, l'acido si riforma. La stima ha risposto alla domanda posta, cioè quanto calcare serve per l'acido presente oggi. La domanda utile sarebbe un'altra: quanto acido entra ogni giorno nella pozza. Per stimarlo servirebbe misurare la velocità con cui il pH si riabbassa dopo un trattamento.

## Un masso o un sacco di ghiaia {#superficie}

Una seconda stima rende quantitativo il problema del masso. I {{mkg|0}} chilogrammi di calcare necessari occupano un volume di circa {{vc|3}} metri cubi. Raccolti in un solo blocco cubico, avrebbero un lato di circa {{lato|2}} metri e una superficie esterna di circa {{ab|1}} metri quadrati. Frantumati in granuli di un millimetro, la loro superficie totale sale a circa {{ag|0}} metri quadrati, perché la superficie di un insieme di granuli è circa sei volte il volume diviso per il diametro dei granuli.

La velocità con cui il calcare reagisce è proporzionale alla superficie esposta. Lo stesso calcare, in granuli di un millimetro, reagisce quindi circa {{rg|0}} volte più in fretta che in un blocco unico. È la ragione per cui gli impianti di neutralizzazione usano ghiaia o polvere, e per cui le pastiglie effervescenti si sciolgono più in fretta se si frantumano. La stessa idea, che la superficie conta quanto la quantità, ricompare in tutta la chimica delle reazioni fra un solido e una soluzione.

## Quanto pesano gli errori {#errori}

Gli errori sulle dimensioni della pozza si propagano in modo lineare: una pozza profonda il doppio richiede il doppio del calcare. Gli errori sul pH pesano di più, perché il pH è un logaritmo. Se il pH vero fosse 2,2 invece di 2,5, l'acido sarebbe il doppio, e servirebbero circa {{mkg2|0}} chilogrammi invece di {{mkg|0}}. Tre decimi di unità di pH valgono quanto raddoppiare la profondità. In una stima di questo tipo conviene quindi misurare il pH con cura e accettare un'incertezza maggiore sulle dimensioni.

## Domande di controllo {#controllo}

::: esercizio La pozza più acida [base]
Ripeti la stima per una pozza delle stesse dimensioni con pH 1,9, mantenendo le altre ipotesi. Di quanto cresce la massa di calcare?
>>> soluzione
La concentrazione di ione ossonio libero passa da $10^{-2{,}5}$ a $10^{-1{,}9}$, cioè cresce di $10^{0{,}6} \approx 4$ volte. Anche la massa di calcare cresce di circa quattro volte, a circa 450 chilogrammi.
:::

::: esercizio Il secchio e la falla [medio]
Dopo il trattamento il pH della pozza torna da 6 a 2,5 in circa venti giorni del pianeta. Stima quanto calcare servirebbe ogni giorno per tenerla neutra.
>>> soluzione
In venti giorni rientra tutta l'acidità neutralizzata, quindi ogni giorno entra circa un ventesimo dell'acido calcolato. Servono circa ${{mkg|0}}/20 \approx 6$ chilogrammi di calcare al giorno, distribuiti in modo che possano reagire.
:::
