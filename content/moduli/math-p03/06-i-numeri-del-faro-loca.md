---
id: m06
titolo: I numeri del Pharus Loca
sottotitolo: Stima degli ordini di grandezza in una chiave RSA vera; quanti primi esistono con trecento cifre, quanto costerebbe cercare un divisore provandoli tutti, quanto poco costa invece cifrare e decifrare con le potenze per quadrati, e perché la distanza fra queste due fatiche sostiene il metodo
tipo: stima
livello: applica
minuti: 40
luogo: sito:faro
concetti: RSA: correttezza e limiti; potenze per quadrati successivi; algoritmo di Euclide; teorema di Eulero e piccolo teorema di Fermat
fonti: Matematica di base, dispensa del corso, argomento avanzato P03 «Complessi, aritmetica e polinomi», paragrafi «Il MCD attraverso una catena di resti», «Potenze grandi attraverso pochi quadrati», «Correttezza algebrica e protezione dei dati» e «Un ritorno delle potenze non certifica la primalità»; teorema di Lamé (1844) sul numero di passi dell'algoritmo di Euclide; teorema dei numeri primi per la loro densità; fattorizzazione di RSA-250 completata il 28 febbraio 2020 da F. Boudot, P. Gaudry, A. Guillevic, N. Heninger, E. Thomé e P. Zimmermann
---
## Un faro che dovrà firmare {#faro}

Il Pharus Loca guidava con un segnale radio le navi della prima spedizione verso il luogo dove sarebbe nata la colonia {{colonia}}. È crollato ventinove anni fa, dopo che la colonia aveva acceso il proprio faro, e nessuno lo ha più riparato. Dalle sue rovine alla colonia c'è poco più di un chilometro, che le onde radio percorrono in meno di quattro milionesimi di secondo. Remigio Castagnoli propone di installare sulle vecchie fondamenta un ripetitore, e vorrebbe che i suoi messaggi alle navi fossero firmati: una nave deve poter verificare che il segnale viene davvero dalla colonia. La firma si costruisce con la stessa aritmetica di RSA, e Remigio chiede alla classe di Smeralda Ricciotti di stimare la grandezza dei numeri in gioco.

Le chiavi usate oggi hanno di solito un modulo di 2048 cifre binarie, cioè circa 617 cifre decimali, prodotto di due primi di circa 309 cifre ciascuno. Le stime che seguono hanno un solo scopo: capire gli ordini di grandezza, cioè il numero di cifre dei risultati.

## Quanti primi ci sono {#quanti}

Dalila Giacomazzi teme che i primi di 309 cifre siano pochi, e che qualcuno possa elencarli tutti. Smeralda introduce il teorema dei numeri primi: vicino a un numero grande $x$, un intero su circa $\ln x$ è primo. Per $x=10^{309}$ si ha $\ln x=309\cdot\ln10\approx309\cdot2{,}30\approx711$. Fra i numeri di 309 cifre, quindi, circa uno su 711 è primo, e circa uno su 356 fra i soli dispari.

I numeri di 309 cifre sono $10^{309}-10^{308}=9\cdot10^{308}$. Dividendo per 711 si ottengono circa $1{,}3\cdot10^{306}$ primi. Dalila confronta con il numero di atomi dell'universo osservabile, che si stima intorno a $10^{80}$: i primi di 309 cifre sono più di $10^{226}$ volte tanti. Nessun elenco potrà mai contenerli.

La stessa densità dice quanto costa trovarne uno. Scegliendo a caso numeri dispari di 309 cifre e controllando se sono primi, servono in media circa 356 tentativi. Il controllo si fa con test basati sulle potenze, come il piccolo teorema di Fermat; Smeralda ricorda però che un singolo ritorno delle potenze è un indizio e una certificazione ancora no, come mostra 341, composto e capace di superare la prova con base 2. I test usati in pratica ripetono la verifica con molte basi e con condizioni più forti.

Dalila stima anche il costo di questa ricerca. Ogni prova richiede una potenza modulo il candidato, cioè qualche migliaio di moltiplicazioni fra numeri di 309 cifre, e i candidati da provare sono in media alcune centinaia. Per eliminare subito i candidati divisibili per i primi piccoli, come 3, 5, 7 o 11, bastano poche divisioni, e molti candidati cadono così prima della prova più costosa. Il totale resta dell'ordine di qualche milione di moltiplicazioni, che un calcolatore esegue in un tempo breve. Costruire una chiave è dunque facile, e la stima seguente mostra quanto sia difficile, invece, ricostruirla partendo dal modulo.

## Provare tutti i divisori {#forza}

Chi intercetta la chiave pubblica conosce il modulo $n$, di 617 cifre. Per ricavare l'esponente privato basterebbe trovare i due primi, e il metodo più semplice prova i divisori uno dopo l'altro. Un numero composto ha sempre un divisore primo non più grande della sua radice quadrata, e la radice di un numero di 617 cifre ne ha circa 309. I primi da provare sono quindi circa $10^{308{,}5}$ diviso $\ln10^{308{,}5}\approx710$, cioè circa $4\cdot10^{305}$.

Smeralda concede all'attaccante una macchina immaginaria capace di mille miliardi di divisioni al secondo, $10^{12}$. Il tempo richiesto sarebbe di circa $4\cdot10^{293}$ secondi. L'età dell'universo è di circa 13,8 miliardi di anni, poco più di $4\cdot10^{17}$ secondi: la ricerca durerebbe circa $10^{276}$ volte l'età dell'universo. Dalila osserva che anche una macchina un milione di volte più veloce toglierebbe soltanto sei cifre a un esponente di 276.

Remigio aggiunge una precisazione importante. Esistono metodi di fattorizzazione molto più efficienti della prova dei divisori. Nel 2020 un gruppo di sei ricercatori francesi e statunitensi fattorizzò un numero di 250 cifre, noto come RSA-250, con un calcolo equivalente a circa 2700 anni di lavoro di un singolo processore. Il numero era molto più corto delle 617 cifre di una chiave attuale, e la difficoltà cresce rapidamente con la lunghezza. La sicurezza di RSA poggia sul fatto che nessuno conosce un metodo rapido per fattorizzare numeri di quella grandezza; è una constatazione sullo stato delle conoscenze, e nessun teorema la garantisce.

## Quanto costa usare la chiave {#uso}

Ora la stima nella direzione opposta: quanto lavoro serve a chi possiede la chiave? L'esponente privato ha al più 2048 cifre binarie, e il calcolo per quadrati successivi richiede al più 2047 quadrati e 2047 altri prodotti, circa quattromila moltiplicazioni modulo $n$. Ogni moltiplicazione di due numeri di 617 cifre, eseguita con il metodo imparato a scuola, richiede circa $617^2\approx380\,000$ prodotti fra cifre, seguiti da una riduzione di costo simile. Il totale è dell'ordine di qualche miliardo di operazioni elementari, che un calcolatore moderno svolge in una frazione di secondo.

Anche la costruzione della chiave è rapida. L'esponente privato si ricava con l'algoritmo di Euclide, e Gabriel Lamé dimostrò nel 1844 che il numero di divisioni non supera cinque volte il numero di cifre del più piccolo dei due numeri. Con numeri di 617 cifre servono al più circa tremila divisioni.

## La distanza fra due fatiche {#distanza}

Smeralda riassume i numeri alla lavagna. Usare la chiave costa qualche miliardo di operazioni, cioè un numero di dieci cifre. Romperla provando i divisori costerebbe circa $4\cdot10^{305}$ divisioni, un numero di più di trecento cifre. La differenza fra le due fatiche cresce con la lunghezza della chiave: raddoppiando le cifre del modulo, il costo delle potenze cresce di circa otto volte, mentre il numero dei divisori da provare si eleva al quadrato. Dalila nota che la potenza per quadrati e l'algoritmo di Euclide crescono con il numero delle cifre, mentre la prova dei divisori cresce con il numero stesso.

## Che cosa resta {#bilancio}

Fra i numeri di 309 cifre circa uno su 711 è primo, e i primi di quella lunghezza sono circa $10^{306}$: trovarne uno a caso richiede poche centinaia di tentativi, elencarli tutti è impossibile. Provare i divisori di un modulo di 617 cifre richiederebbe un tempo pari a $10^{276}$ volte l'età dell'universo, mentre cifrare e decifrare richiedono qualche migliaio di moltiplicazioni. I metodi di fattorizzazione migliori sono molto più rapidi della prova dei divisori, e la sicurezza del metodo dipende da ciò che oggi si sa calcolare.

## Domande di controllo {#controllo}

::: esercizio Primi di cento cifre [base]
Circa quanti numeri consecutivi vicini a $10^{100}$ bisogna aspettarsi di attraversare per incontrare un primo?
>>> soluzione
$\ln10^{100}=100\cdot\ln10\approx230$: circa uno su 230, e circa uno su 115 fra i dispari.
:::

::: esercizio Il costo di un esponente più lungo [medio]
Con un esponente di 4096 cifre binarie e numeri di circa 1233 cifre decimali, di quanto cresce il costo della decifratura rispetto alla stima per 2048 cifre binarie?
>>> soluzione
Le moltiplicazioni raddoppiano, circa 8190, e ciascuna costa circa $(1233/617)^2\approx4$ volte di più: in tutto circa otto volte.
:::

::: esercizio Euclide su numeri lunghi [base]
Quante divisioni al più richiede l'algoritmo di Euclide applicato a due numeri, il più piccolo dei quali ha 309 cifre?
>>> soluzione
Per il teorema di Lamé, al più $5\cdot309=1545$ divisioni.
:::
