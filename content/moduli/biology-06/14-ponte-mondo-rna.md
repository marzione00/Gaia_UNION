---
id: m14
titolo: Dal guanto alla replicazione
sottotitolo: Perché l'omochiralità è un prerequisito del mondo a RNA
tipo: ponte
livello: approfondisci
minuti: 40
luogo: raro:inselberg
concetti: inibizione incrociata degli enantiomeri; omochiralità; autocatalisi; vita speculare
fonti: G. F. Joyce et al., Nature 310, 602 (1984); J. W. Szostak, Journal of Systems Chemistry 3, 2 (2012); Libro della galassia, capitolo «Chiralità e omochiralità», sezione L'omochiralità della vita
c-gr: g/9.81
---

L'inselberg che domina la piana a sud di {{colonia}} è il punto da cui si vedono insieme il giacimento di cristalli, i crateri in ombra e l'osservatorio: i tre luoghi dove la colonia studia la chiralità.

Il modulo usa quella vista come struttura, perché collega la chiralità al problema successivo, cioè l'origine della replicazione.

## Che cosa il mondo a RNA richiede {#richiede}

L'ipotesi del mondo a RNA propone che prima delle proteine e del DNA esistessero molecole di RNA capaci insieme di portare informazione e di catalizzare reazioni, fra cui la propria copiatura.

Perché un sistema del genere parta servono quattro condizioni.

| Condizione | Stato della questione |
|---|---|
| sintesi prebiotica dei nucleotidi | dimostrata per alcune vie |
| polimerizzazione in catene lunghe | dimostrata su superfici minerali |
| copiatura non enzimatica di un filamento | parziale, catene corte |
| omochiralità degli zuccheri | necessaria, origine non spiegata |

L'ultima riga è il ponte che questo modulo costruisce.

## L'esperimento del 1984, in dettaglio {#esperimento}

Gerald Joyce e collaboratori prepararono un filamento stampo di D-nucleotidi e una soluzione di nucleotidi attivati, cioè resi reattivi in modo da potersi aggiungere spontaneamente a una catena in crescita.

Con i soli D-nucleotidi la catena cresceva fino a lunghezze utili.

Aggiungendo gli L-nucleotidi in quantità uguale, la crescita si fermava dopo pochi passi.

Il meccanismo è geometrico: un L-nucleotide si aggiunge, perché l'estremità reattiva è compatibile, e una volta aggiunto presenta al passo successivo un'estremità orientata male, che il nucleotide seguente non raggiunge.

| Composizione della soluzione | Lunghezza media raggiunta |
|---|---|
| soli D | oltre 10 nucleotidi |
| D con il 10 % di L | circa 6 |
| D con il 50 % di L | circa 2 |
| soli L su stampo D | nessuna crescita |

La terza riga quantifica il blocco, e la quarta mostra che il problema riguarda l'appaiamento con lo stampo.

## Il conto del blocco {#conto}

Il fenomeno si descrive con un conto semplice.

Se la frazione di L nella soluzione vale $x$, la probabilità che un passo aggiunga un D vale $1-x$, e la catena cresce finché non incorpora un L.

La lunghezza media prima del blocco vale allora

$$\langle n \rangle = \frac{1}{x} - 1 = \frac{1-x}{x} .$$

| x | ⟨n⟩ previsto | ⟨n⟩ misurato |
|---|---|---|
| 0,00 | infinito | oltre 10 |
| 0,10 | 9,0 | circa 6 |
| 0,50 | 1,0 | circa 2 |
| 0,90 | 0,11 | nessuna crescita |

L'accordo è qualitativo invece che quantitativo, e lo scarto si spiega con due effetti: l'incorporazione di un L è meno probabile di quella di un D, perché lo stampo è D, e il blocco si comporta come un forte rallentamento del passo successivo invece che come un arresto assoluto.

Il modulo usa questo scarto per mostrare come un modello troppo semplice resti utile: prevede l'andamento e sbaglia i numeri, quindi orienta la ricerca senza sostituirla.

## Perché la soluzione non è separare gli enantiomeri {#separare}

La conclusione ovvia sarebbe che il sistema prebiotico dovesse separare i due enantiomeri prima di replicare.

La separazione però richiede un agente chirale, cioè richiede già un'asimmetria, quindi sposta il problema invece di risolverlo.

Le vie d'uscita proposte sono tre.

**Prima via: la separazione è locale.** L'eccesso basta entro il compartimento dove la replicazione avviene, senza bisogno di essere globale, e il modulo sulla stima mostra che compartimenti piccoli hanno eccessi casuali apprezzabili.

**Seconda via: la replicazione tollera un poco di mescolanza.** Se il blocco rallenta invece di fermare, catene lunghe si formano comunque, con velocità ridotta, e la selezione fa il resto.

**Terza via: il primo replicante non era un acido nucleico.** Polimeri con scheletri achirali, come i peptidi con legami diversi o gli acidi nucleici peptidici, sono immuni dall'inibizione incrociata e potrebbero aver preceduto l'RNA.

| Via d'uscita | Che cosa richiede | Verificabile |
|---|---|---|
| separazione locale | compartimenti sotto il micrometro | sì, in laboratorio |
| tolleranza parziale | blocco incompleto | sì, misurando le velocità |
| precursore achirale | sintesi prebiotica di quel polimero | parzialmente |

La terza via è la più radicale e la meno esplorata, e la colonia non ha mezzi per studiarla.

## Che cosa la colonia può aggiungere {#aggiungere}

Il contributo di {{colonia}} alla questione è indiretto e preciso.

Misurare gli eccessi nei ghiacci non amplificati dice quanto eccesso l'ambiente cosmico consegna a un pianeta prima che qualunque biologia cominci.

Se quel valore fosse dell'ordine del dieci per cento, la prima via d'uscita diventerebbe superflua, perché l'eccesso arriverebbe già pronto.

Se fosse dell'ordine dello 0,1 per cento, come le misure nei crateri in ombra suggeriscono, servirebbe comunque un'amplificazione locale, e il problema resterebbe aperto.

Il dato attuale, 0,4 per cento nei ghiacci mai esposti, è dalla parte della seconda possibilità.

Questo è il motivo per cui la misura dell'eccesso in ambiente non amplificato vale per l'origine della replicazione quanto per l'origine della chiralità.

## Domande {#esercizi}

::: esercizio Il prerequisito [base]
Perché l'omochiralità compare fra le condizioni del mondo a RNA?
>>> soluzione
Perché la copiatura non enzimatica di un filamento si arresta in presenza di nucleotidi della forma opposta, come l'esperimento del 1984 mostra. Senza omochiralità locale la replicazione non produce catene abbastanza lunghe da portare informazione.
:::

::: esercizio Il problema della separazione [medio]
Perché proporre che il sistema prebiotico separasse gli enantiomeri non risolve nulla?
>>> soluzione
Perché separare due enantiomeri richiede un agente a sua volta chirale, cioè richiede un'asimmetria preesistente. Il problema viene spostato dalla molecola all'agente di separazione invece che risolto.
:::

::: esercizio Quale misura deciderebbe [avanzato]
Si vuole decidere fra la prima e la seconda via d'uscita. Quale esperimento di laboratorio e quale misura sui ghiacci servirebbero?
>>> soluzione
In laboratorio servirebbe misurare le velocità di crescita con frazioni di L molto piccole, fra lo 0,1 e il 5 per cento, per stabilire se il blocco sia totale o solo un rallentamento: se con lo 0,1 per cento di L si ottengono catene lunghe a velocità ridotta, la seconda via basta.
:::
