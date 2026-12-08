---
id: m16
titolo: Una formula per dividere la spesa
sottotitolo: Scienza e società all'avamposto che studia le popolazioni delle isole, dove la colonia, i ricercatori e il villaggio vicino devono dividersi il costo di un nuovo ripetitore radio, per vedere come un'espressione algebrica scritta in un accordo rende una scelta trasparente, controllabile e modificabile
tipo: societa
livello: base
minuti: 25
luogo: sito:avamposto
concetti: polinomi e grado; raccoglimento totale e parziale; frazioni algebriche e dominio; operazioni fra frazioni algebriche
fonti: Matematica di base, dispensa del corso, capitolo «Algebra», paragrafi «Monomi e polinomi», «Scomporre: leggere la distributività al contrario» e «Frazioni algebriche e dominio»; la riunione e le cifre sono di fantasia
---
## Un'antenna dopo la tempesta {#antenna}

All'Excubitorium Lolo, a 1,7 chilometri dalla base, dieci ricercatori studiano come l'isolamento cambia le popolazioni delle isole della laguna, e una specie che vive soltanto qui, Octoluria insularis. I loro dati arrivano a {{colonia}} per ponte radio, attraverso l'antenna dell'avamposto. L'ultima tempesta l'ha piegata, e va sostituita con un ripetitore più alto, che coprirebbe anche il {{villaggio}}. Lì gli abitanti hanno chiesto da tempo di ricevere gli avvisi di tempesta della stazione meteorologica, che oggi arrivano soltanto alla colonia.

Il consiglio della colonia convoca una riunione all'avamposto. Partecipano Bianca Santamaria per i ricercatori, Gianmaria Tavernari per il magazzino della colonia, che tiene i conti, e Oromeni, che il {{villaggio}} ha incaricato di seguire la questione. Ludovica Braghieri presiede, e Lucilla Arcangeli scrive il verbale. La domanda è semplice da porre e difficile da risolvere: come dividere la spesa?

## Il costo come polinomio {#costo}

Gianmaria presenta i numeri. Il ripetitore ha un costo fisso, la torre e l'installazione, che indica con $F$. Ogni stazione ricevente collegata ha poi un costo, che indica con $r$. Se le stazioni sono $n$, il costo totale è
$$C=F+r\,n,$$
un polinomio di primo grado in $n$. La colonia vuole collegare $c$ stazioni, l'avamposto $a$, il villaggio $v$, e quindi $n=c+a+v$. Gianmaria scrive le lettere invece dei numeri di proposito: i preventivi cambieranno, e una formula resta valida con qualsiasi preventivo.

## Tre proposte {#proposte}

La prima proposta, del consiglio, è la più semplice: ciascuno dei tre paga un terzo del totale,
$$\frac{F+r(c+a+v)}{3}.$$
Bianca obietta che l'avamposto collega poche stazioni e la colonia molte: con la divisione in parti uguali, chi usa meno paga quanto chi usa di più.

La seconda proposta, di Bianca, divide tutto in proporzione alle stazioni. La quota della colonia è
$$\frac{c}{c+a+v}\,\big(F+r(c+a+v)\big)=\frac{c\,F}{c+a+v}+r\,c.$$
Lucilla nota che l'espressione è una frazione algebrica, definita soltanto se $c+a+v\neq0$, cioè se almeno una stazione viene collegata: una condizione ovvia nella pratica, ma da scrivere nell'accordo. Oromeni osserva che con questa proposta il villaggio, che collegherebbe una sola stazione nella sala comune, pagherebbe pochissimo della torre, anche se la torre serve soprattutto a raggiungerlo. Gli sembra poco equo per gli altri.

La terza proposta nasce dalla discussione, ed è proprio di Oromeni: la torre, che serve a tutti, si divide in parti uguali; le stazioni le paga chi le usa. La quota del villaggio è
$$\frac F3+r\,v,$$
e analogamente per gli altri. Sommando le tre quote si ritrova il totale: $\frac F3+rc+\frac F3+ra+\frac F3+rv=F+r(c+a+v)$. Il controllo è importante: una formula di divisione che non ricostruisce il totale lascia scoperta una parte della spesa, o la fa pagare due volte.

## Confrontare le proposte {#confronto}

Gianmaria vuole sapere per chi cambia qualcosa, passando dalla prima alla terza proposta. Per la colonia, la differenza fra la quota della prima e quella della terza è
$$\frac{F+r(c+a+v)}{3}-\Big(\frac F3+rc\Big)=\frac{r(c+a+v)}{3}-rc=\frac{r\,(a+v-2c)}{3}.$$
Il raccoglimento di $r/3$ rende la differenza leggibile. Se la colonia collega più stazioni della media degli altri due, cioè se $2c>a+v$, la differenza è negativa: con la terza proposta la colonia paga di più, ed è giusto, perché usa di più. Con i numeri del preventivo, $c=12$, $a=3$ e $v=1$, si ha $a+v-2c=-20$, e la colonia paga $20r/3$ in più rispetto alla divisione in parti uguali, mentre avamposto e villaggio pagano meno.

## Perché una formula {#formula}

Alla fine il consiglio approva la terza proposta, e l'accordo riporta la formula accanto alle cifre del preventivo. Ludovica spiega il perché nel verbale. Una formula scritta rende la divisione trasparente: chiunque può sostituire i propri numeri e controllare. La rende stabile: se il costo della torre cambia, o se il villaggio collega una seconda stazione, la regola resta la stessa, e nessuno deve ridiscutere tutto. E la rende discutibile nel senso migliore: una regola scritta con lettere si critica e si migliora, mentre una cifra concordata a voce si contesta soltanto.

Oromeni chiede di aggiungere una clausola: se fra dieci anni la torre andrà sostituita, la formula si applicherà di nuovo, con i numeri di allora. Bianca propone un'altra aggiunta: anche le spese di manutenzione annuali, che Gianmaria stima proporzionali al numero di stazioni, seguiranno la stessa logica, cioè la parte fissa in tre e la parte variabile secondo l'uso. La formula diventa
$$\frac{F+M}{3}+(r+m)\,v,$$
con $M$ la manutenzione fissa e $m$ quella per stazione. È ancora un polinomio di primo grado nel numero di stazioni, e la forma raccolta mostra a colpo d'occhio la parte comune e la parte individuale.

## Le quote arrotondate {#arrotondamenti}

Un dettaglio pratico occupa l'ultima mezz'ora. Le quote si pagano in crediti interi, e la formula produce numeri con i decimali. Se ciascuno arrotonda la propria quota all'intero più vicino, la somma degli arrotondamenti può differire dal totale di uno o due crediti. Gianmaria propone una regola semplice: si arrotondano tutte le quote per difetto, e la differenza rimasta si assegna, un credito alla volta, a chi aveva la parte decimale più grande. È un metodo noto in molti contesti, dalla ripartizione dei seggi nelle assemblee alla divisione delle spese condominiali.

Oromeni chiede se questa regola possa creare ingiustizie. Lucilla fa un conto: la differenza fra la quota esatta e quella arrotondata non supera mai un credito per partecipante, una frazione minima di una spesa di migliaia di crediti. L'assemblea approva anche questa regola, e la scrive nell'accordo accanto alla formula principale, perché anche un arrotondamento, se non è scritto, può diventare motivo di discussione.

## Che cosa resta {#bilancio}

La riunione ha trasformato un disaccordo in un confronto fra espressioni algebriche. Ogni proposta è una formula; il controllo con la somma delle quote verifica che ciascuna copra esattamente il totale; il raccoglimento rende evidente chi guadagna e chi perde passando da una regola all'altra; il dominio di una frazione ricorda una condizione da scrivere. L'accordo approvato contiene una formula che il {{villaggio}}, la colonia e l'avamposto possono applicare da soli anche in futuro. Lucilla chiude il verbale con la formula incorniciata e le firme dei presenti.

## Domande di controllo {#controllo}

::: esercizio La quota dell'avamposto [base]
Con la terza proposta, scrivi la quota dell'avamposto e calcolala con $F=9000$, $r=200$ e $a=3$.
>>> soluzione
La quota è $\frac F3+ra=3000+600=3600$. Chi divide per tre anche la parte variabile, scrivendo $\frac{F+ra}{3}=3200$, applica alla parte delle stazioni la regola che vale soltanto per la torre, e la somma delle quote non ricostruirebbe più il totale.
:::

::: esercizio Il controllo del totale [base]
Con la seconda proposta, verifica che le quote di colonia, avamposto e villaggio sommano al totale $F+r(c+a+v)$.
>>> soluzione
Le tre quote sono $\frac{cF}{c+a+v}+rc$, $\frac{aF}{c+a+v}+ra$, $\frac{vF}{c+a+v}+rv$. Le frazioni hanno lo stesso denominatore, e la loro somma è $\frac{(c+a+v)F}{c+a+v}=F$, purché $c+a+v\neq0$; le parti variabili sommano a $r(c+a+v)$. Il totale torna.
:::

::: esercizio Una seconda stazione [base]
Con la terza proposta, di quanto cresce la quota del villaggio se collega una seconda stazione? E le quote degli altri?
>>> soluzione
La quota del villaggio è $\frac F3+rv$, e passando da $v=1$ a $v=2$ cresce di $r$, il costo di una stazione. Le quote della colonia e dell'avamposto non cambiano, perché la parte fissa è divisa sempre in tre e le loro stazioni restano le stesse. È uno dei pregi della formula: un cambiamento di una parte non tocca le altre.
:::
