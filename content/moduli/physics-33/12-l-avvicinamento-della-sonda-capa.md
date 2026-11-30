---
id: m12
titolo: L'avvicinamento della sonda Capa
sottotitolo: Dati registrati dal magnetometro della sonda Capa durante il suo avvicinamento al pianeta, prima della discesa in cui andò perduta, per riconoscere il passaggio attraverso la magnetopausa, verificare che dentro la magnetosfera il campo cala con il cubo della distanza, ricavare il campo all'equatore e il momento di dipolo del pianeta e trovare dove il dipolo semplice smette di bastare
tipo: dati
livello: applica
minuti: 35
luogo: sito:sonda
concetti: campo di dipolo; campi e magnetosfere dei pianeti; dinamo planetaria; campo del pianeta e variazione secolare
fonti: Libro della galassia, capitolo «Correnti, dipoli e dinamo dei pianeti», paragrafi «Spire e dipoli magnetici», «I campi degli altri pianeti» e «La magnetopausa»; i dati della sonda sono di fantasia
c-mus: 34.1e-6*(R*1000)^3/1e-7/1e22
---
## La sonda sulla piana {#sonda}

La sonda Capa fu mandata dal pianeta d'origine dei coloni anni prima della fondazione di {{colonia}}, per studiare il pianeta dall'orbita e poi posarsi sulla piana. La discesa finì male: i resti della sonda giacciono ancora in un avvallamento a sud del borgo, con un'antenna piegata che spunta dalla sabbia. La sua memoria, però, aveva già trasmesso i dati dell'avvicinamento. Sigrun Vatne li porta a Edoardo Caprioli proprio accanto ai resti della sonda, con una domanda: si può ricavare dai soli dati del magnetometro il momento di dipolo del pianeta?

## I dati {#dati}

La sonda si avvicinò al pianeta quasi nel piano dell'equatore magnetico, dal lato rivolto alla stella. La tabella riporta il modulo del campo misurato a varie distanze dal centro, in raggi planetari.

| Distanza (raggi planetari) | Campo (nT) |
|---|---|
| 8,0 | 68 |
| 7,0 | 74 |
| 6,0 | 205 |
| 5,0 | 301 |
| 4,0 | 552 |
| 3,0 | 1270 |
| 2,5 | 2190 |
| 2,0 | 4262 |
| 1,5 | 10 080 |

Nelle note di volo è registrato che, fra 7,0 e 6,0 raggi, il campo cambiò bruscamente direzione e intensità, e che da lì in poi le fluttuazioni rapide sparirono.

## Il confine {#confine}

Edoardo guarda le prime due righe: circa 70 nanotesla, quasi costanti, con fluttuazioni rapide. È il campo trasportato dal vento della stella, che vicino al pianeta vale qualche decina di nanotesla. Fra 7 e 6 raggi il campo salta a duecento nanotesla e diventa regolare: la sonda ha attraversato la magnetopausa ed è entrata nella magnetosfera, dove il campo è quello del pianeta. Sigrun ricorda la previsione del capitolo sulla dinamo: con il vento tipico della stella la magnetopausa dovrebbe trovarsi a circa 6,4 raggi planetari. La sonda l'ha incontrata proprio lì.

## La legge del cubo {#cubo}

Dentro la magnetosfera il campo all'equatore di un dipolo vale $B_0(R_p/r)^3$. Edoardo calcola il prodotto $Br^3$, con $r$ in raggi planetari, per ogni riga interna:

| Distanza | $Br^3$ (nT) |
|---|---|
| 6,0 | 44 280 |
| 5,0 | 37 625 |
| 4,0 | 35 330 |
| 3,0 | 34 290 |
| 2,5 | 34 220 |
| 2,0 | 34 100 |
| 1,5 | 34 020 |

Fra 1,5 e 3 raggi il prodotto è quasi costante, intorno a 34 100 nanotesla: il campo cala proprio con il cubo della distanza, e il campo all'equatore sulla superficie vale circa 34,1 microtesla. Con la pendenza del grafico logaritmico Edoardo verifica la stessa cosa: fra 1,5 e 3 raggi il campo diminuisce di un fattore 7,94 su un raddoppio della distanza, una pendenza di −2,99.

## Il momento del pianeta {#momento}

Dal campo equatoriale si ricava il momento di dipolo,

$$\mu = \frac{4\pi B_0R_p^3}{\mu_0},$$

e con 34,1 microtesla e il raggio del pianeta Edoardo ottiene circa {{mus|2}} × 10²² ampere per metro quadrato. Sigrun conferma che il valore concorda con quello ricavato dalle stazioni al suolo, e aggiunge che la misura della sonda ha un vantaggio: lontano dalla superficie le irregolarità della crosta, le rocce magnetizzate come quelle del cratere di Becor, contano pochissimo, perché i loro campi calano molto più in fretta di quello del dipolo.

## Il confronto con il suolo {#suolo}

Edoardo vuole controllare il risultato con un dato indipendente. La stazione del borgo misura al suolo, a 40 gradi di latitudine magnetica, un campo di circa 51 microtesla. Per un dipolo il campo in superficie vale $B_0\sqrt{1 + 3\sin^2\lambda}$, e a 40 gradi il fattore vale circa 1,50: il campo equatoriale che ne risulta è di circa 34,1 microtesla, lo stesso valore ricavato dalla sonda a migliaia di chilometri di distanza. Sigrun aggiunge che l'accordo non è scontato. Al suolo il campo risente delle rocce della crosta e dei termini oltre il dipolo, e una sola stazione potrebbe ingannare; la sonda, lontana, vede soltanto il dipolo. Il fatto che i due valori coincidano dice che, nella regione del borgo, il campo del pianeta è descritto molto bene da un dipolo inclinato.

## Dove il dipolo non basta {#scarti}

Le righe a 4, 5 e 6 raggi si allontanano dalla legge del cubo: il prodotto $Br^3$ cresce del 4, del 10 e del 30 per cento. Edoardo chiede se il magnetometro fosse difettoso. Sigrun gli mostra che lo scarto ha una spiegazione fisica. Sulla magnetopausa scorrono correnti, prodotte dal vento della stella che preme sul campo, e il loro campo si somma a quello del pianeta all'interno della magnetosfera, rafforzandolo; appena dentro il confine, il campo totale arriva quasi al doppio di quello del dipolo. Più ci si allontana dalla magnetopausa, verso il pianeta, più il contributo delle correnti diventa piccolo rispetto al dipolo, che cresce come l'inverso del cubo della distanza. A 6 raggi, a poca distanza dal confine, il campo misurato supera il dipolo di circa il 30 per cento.

## L'equilibrio delle pressioni {#pressioni}

Sigrun propone un controllo finale. Appena dentro la magnetopausa, a 6,4 raggi, il campo raddoppiato del dipolo vale circa $2\times34\,100/6{,}4^3 \approx 260$ nanotesla, e la sua pressione $B^2/(2\mu_0)$ circa 27 nanopascal. Il vento della stella, con un centinaio di protoni per centimetro cubo a 400 chilometri al secondo, ha una pressione dinamica di circa 27 nanopascal. Le due pressioni coincidono, come deve essere sul confine. Edoardo nota che lo stesso numero, 6,4 raggi, è venuto fuori da due strade diverse: dalla formula delle pressioni e dal salto nei dati della sonda.

## Riassunto {#riassunto}

I dati della sonda Capa mostrano fuori dalla magnetosfera un campo di circa 70 nanotesla, fluttuante, portato dal vento della stella, e un salto attraverso la magnetopausa fra 7 e 6 raggi planetari. Dentro la magnetosfera il prodotto $Br^3$ resta costante fra 1,5 e 3 raggi, a circa 34 100 nanotesla: il campo è quello di un dipolo, con un campo equatoriale di 34,1 microtesla e un momento di circa {{mus|1}} × 10²² A·m². Vicino alla magnetopausa il campo misurato supera il dipolo per effetto delle correnti che scorrono sul confine, e sul confine la pressione del campo uguaglia quella del vento.

## Domande di controllo {#controllo}

::: esercizio La previsione a 10 raggi [base]
Quale campo produrrebbe il dipolo, con 34,1 µT all'equatore, a 10 raggi planetari? Perché la sonda non poteva misurarlo?
>>> soluzione
$34\,100/1000 \approx 34$ nT. A 10 raggi la sonda era fuori dalla magnetosfera, nel vento della stella, e il campo del pianeta resta confinato dentro la magnetopausa.
:::

::: esercizio La pendenza [medio]
Calcola la pendenza del grafico logaritmico fra 2,0 e 4,0 raggi. Perché è un poco meno ripida di −3?
>>> soluzione
$\ln(552/4262)/\ln2 \approx -2{,}044/0{,}693 \approx -2{,}95$. A 4 raggi il campo è già rafforzato dalle correnti della magnetopausa, e la retta risulta meno ripida.
:::

::: esercizio Il tempo dell'avvicinamento [avanzato]
La sonda viaggiava a circa 5 km/s. Quanto tempo impiegò ad andare dalla magnetopausa, a 6,4 raggi, fino a 1,5 raggi? Di quanto cambiò il campo in quel tempo?
>>> soluzione
La distanza vale $4{,}9\times6244 \approx 30\,600$ km, e il tempo circa $30\,600/5 \approx 6100$ s, poco meno di due ore. Il campo passò da circa 260 nT a circa 10 000 nT, quasi quaranta volte di più.
:::
