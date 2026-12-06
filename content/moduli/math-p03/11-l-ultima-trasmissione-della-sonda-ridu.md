---
id: m11
titolo: L'ultima trasmissione della Sonda Ridu
sottotitolo: Un dialogo sui valori perduti e su quelli alterati in un pacchetto protetto con un polinomio; perché una perdita in una posizione nota costa la metà di un errore in una posizione ignota, come si ricostruisce il messaggio contando le concordanze e quando la garanzia smette di valere
tipo: dialogo
livello: approfondisci
minuti: 35
luogo: sito:sonda
concetti: codici correttori di Reed–Solomon; interpolazione di Lagrange; MCD di polinomi e campi finiti; condivisione di un segreto
fonti: Matematica di base, dispensa del corso, argomento avanzato P03 «Complessi, aritmetica e polinomi», paragrafi «L'interpolazione sopravvive in un campo finito», «La stessa ridondanza può correggere un errore» e «Perdite note, alterazioni e ipotesi della garanzia»; il pacchetto della sonda è di fantasia, e il dialogo è di fantasia
---
## La scena {#scena}

La Sonda Ridu fu lanciata dalla colonia {{colonia}} per studiare il suolo e il vento della stella. Venticinque anni fa perse il contatto e scese con i soli retrorazzi, perché il pianeta non ha un'atmosfera capace di frenarla. Dal suolo continuò per qualche tempo a trasmettere misure, fra cui una temperatura media di {{Tc|0}} gradi, prima di tacere del tutto. Nell'archivio della colonia Remigio Castagnoli ha ritrovato l'ultimo pacchetto ricevuto, danneggiato. Ne discute nella sala comune con Ottavina Bartolozzi, Smeralda Ricciotti e Dalila Giacomazzi. Il pacchetto contiene sette simboli, i valori in $x=1,\dots,7$ di un polinomio di grado al più 2 con coefficienti in $\mathbb F_{17}$; i tre coefficienti sono il messaggio.

## Il dialogo {#dialogo}

**Remigio.** Ecco che cosa è arrivato: $8$, un simbolo mancante, $0$, $9$, $16$, un altro simbolo mancante, $5$. Il ricevitore segnala che le posizioni 2 e 6 sono andate perdute. Sulle altre cinque non dice niente.

**Dalila.** Allora abbiamo cinque valori, e per un polinomio di grado 2 ne bastano tre. Prendiamo i primi tre disponibili e interpoliamo.

**Smeralda.** Bastano tre valori corretti. Sai quali sono corretti?

**Dalila.** No. Se uno dei tre fosse alterato, troverei un polinomio sbagliato, e lo prenderei per buono.

**Remigio.** È la differenza fra una perdita e un'alterazione. Una perdita si vede, e la posizione è nota: si scarta. Un'alterazione si traveste da valore valido.

**Ottavina.** Allora proviamo tutte le terne e vediamo quale polinomio concorda con più valori ricevuti.

**Remigio.** Proviamo con le posizioni 1, 3 e 5, che hanno valori 8, 0 e 16. L'interpolazione dà $P(x)=4+x+3x^2$. Controllo: $P(1)=8$, $P(3)=34\equiv0$, $P(5)=84\equiv16$.

**Dalila.** E negli altri due punti ricevuti? $P(7)=4+7+147=158$, e $158-153=5$: coincide. $P(4)=4+4+48=56$, e $56-51=5$. Il valore ricevuto è 9.

**Ottavina.** Quindi il polinomio concorda con quattro dei cinque valori ricevuti, e il simbolo in posizione 4 è stato alterato.

**Smeralda.** Siamo sicuri che un altro polinomio non concordi altrettanto bene? Potrebbe esisterne uno che spiega quattro valori diversi.

**Dalila.** Due gruppi di quattro posizioni scelte fra cinque hanno almeno tre posizioni in comune. Se un secondo polinomio concordasse con quattro valori, coinciderebbe con $P$ in tre ascisse, e due polinomi di grado al più 2 che coincidono in tre ascisse sono uguali.

**Smeralda.** Esatto. E il conto generale lo conferma. Con $k=3$ coefficienti e $n=7$ valori, due parole valide differiscono in almeno $n-k+1=5$ posizioni. Abbiamo $s=2$ perdite note e $t=1$ alterazione. La garanzia chiede $2t+s<5$, e qui $2+2=4$.

**Ottavina.** Perché l'alterazione conta il doppio?

**Smeralda.** Togliendo le due posizioni perdute, due parole valide restano diverse in almeno tre delle cinque posizioni rimaste. La parola ricevuta, con un'alterazione, dista 1 dalla parola vera. Un'altra parola valida dovrebbe distare almeno $3-1=2$. Per essere sicuri di scegliere quella vera serve che la distanza dalla vera sia minore della distanza da ogni altra, e questo chiede che il doppio degli errori stia sotto la distanza residua.

**Remigio.** Con due alterazioni e due perdite avremmo $4+2=6$, oltre 5. Potrebbe esistere un polinomio sbagliato che concorda con tre dei cinque valori ricevuti quanto quello vero, e la scelta diventerebbe impossibile.

**Dalila.** Ma se le perdite fossero quattro e nessun valore alterato?

**Smeralda.** Allora $0+4<5$, e resterebbero tre valori corretti: basterebbe interpolare. Con sette valori si possono recuperare fino a quattro perdite, oppure correggere fino a due alterazioni, oppure una alterazione insieme a due perdite.

**Ottavina.** Non sarebbe stato più semplice ripetere tre volte ogni coefficiente? La sonda avrebbe trasmesso nove simboli.

**Remigio.** Con la ripetizione si corregge un'alterazione per ogni coefficiente, votando a maggioranza fra le tre copie. Se però due alterazioni cadono sulle copie dello stesso coefficiente, il voto sbaglia. Con sette simboli il codice polinomiale corregge due alterazioni qualunque, dovunque cadano, usando due simboli in meno.

**Ottavina.** Perché proprio le classi modulo 17?

**Remigio.** Servono almeno sette ascisse distinte, e per interpolare bisogna dividere per le loro differenze, quindi serve un campo: un modulo primo più grande del numero dei simboli. Diciassette è comodo per i calcoli a mano.

**Smeralda.** I sistemi veri usano di solito un campo con 256 elementi, costruito con i polinomi a coefficienti modulo 2 come il campo di quattro elementi visto in classe. Così ogni simbolo corrisponde a un byte, e un pacchetto può contenere fino a 255 simboli. Il codice usato nel 1977 per le sonde Voyager ne trasmetteva 255 per 223 simboli di messaggio, e correggeva fino a 16 errori.

**Dalila.** Con $n=255$ e $k=223$ la distanza è 33, e $2\cdot16=32$: torna.

**Dalila.** E il messaggio?

**Remigio.** I coefficienti sono 4, 1 e 3. Nel formato della sonda indicano un codice di stato e l'ultima lettura del sensore di vento. Lo confronteremo con le trasmissioni precedenti.

**Smeralda.** Un'ultima avvertenza. La correzione garantisce che il pacchetto ricostruito è la parola valida più vicina a ciò che è arrivato. Che quel pacchetto venga davvero dalla sonda, e che sia stato spedito proprio così, è un'altra proprietà, e va verificata con altri strumenti.

**Ottavina.** Come per la firma del faro.

**Smeralda.** Proprio così.

## Che cosa resta {#bilancio}

Un pacchetto formato dai valori di un polinomio di grado minore di $k$ in $n$ ascisse distinte di un campo finito protegge il messaggio con una distanza minima di $n-k+1$ fra parole valide. Le perdite in posizioni note si scartano e costano un'unità di distanza ciascuna; le alterazioni in posizioni ignote ne costano due. La correzione è garantita quando $2t+s<n-k+1$, e si può eseguire interpolando e contando le concordanze, un metodo trasparente con pochi simboli, che con pacchetti lunghi lascia il posto ad algoritmi più efficienti. La correzione restituisce la parola valida più vicina e lascia aperta la questione dell'autenticità.

## Domande di controllo {#controllo}

::: esercizio I simboli perduti [base]
Con $P(x)=4+x+3x^2$ in $\mathbb F_{17}$, ricostruisci i due simboli perduti nelle posizioni 2 e 6.
>>> soluzione
$P(2)=4+2+12=18\equiv1$ e $P(6)=4+6+108=118=6\cdot17+16\equiv16$. La parola inviata era $(8,1,0,5,16,16,5)$.
:::

::: esercizio Quante perdite [medio]
Un pacchetto trasporta i valori di un polinomio di grado al più 3 in dieci ascisse. Quante perdite note si possono recuperare? Quante alterazioni si possono correggere, senza perdite?
>>> soluzione
Con $k=4$ e $n=10$ la distanza minima è 7. Si recuperano fino a 6 perdite, perché ne restano 4 corrette; si correggono fino a 3 alterazioni, perché $2\cdot3=6<7$.
:::

::: esercizio La ripetizione che sbaglia [medio]
Con la ripetizione tripla dei tre coefficienti 4, 1 e 3, scrivi una ricezione con due alterazioni che il voto a maggioranza decodifica male.
>>> soluzione
Si inviano $(4,4,4,1,1,1,3,3,3)$. Se arriva $(4,4,4,7,7,1,3,3,3)$, il voto sul secondo coefficiente dà 7 invece di 1. Il codice polinomiale con sette simboli correggerebbe le stesse due alterazioni.
:::
