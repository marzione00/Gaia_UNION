---
id: m14
titolo: Sei limiti sotto l'Arco di Zasa
sottotitolo: Sei punti in cui gli strumenti di questo pianeta smettono di garantire ciò che sembrano promettere; un messaggio che si riconosce senza decifrarlo, un cifrato modificabile, un fattore che sfugge, la funzione di Eulero che equivale alla chiave, una correzione sicura di sé e sbagliata, e un calcolatore che ancora manca
tipo: limiti
livello: approfondisci
minuti: 40
luogo: raro:arco
concetti: RSA: correttezza e limiti; codici correttori di Reed–Solomon; algoritmo di Euclide; teorema di Eulero e piccolo teorema di Fermat; condivisione di un segreto
fonti: Matematica di base, dispensa del corso, argomento avanzato P03 «Complessi, aritmetica e polinomi», paragrafi «Un messaggio particolare lascia riconoscere un divisore», «Correttezza algebrica e protezione dei dati», «Seguire una modifica attraverso la cifratura», «Ricavare i fattori dalla funzione di Eulero» e «Perdite note, alterazioni e ipotesi della garanzia»; P. W. Shor, algoritmo quantistico di fattorizzazione (1994)
---
## Un arco e la linea delle spinte {#arco}

L'Arco di Zasa è un ponte di roccia largo una trentina di metri e alto diciotto, scavato dalle escursioni di temperatura fra il giorno e la notte, che hanno sgretolato uno strato tenero sotto uno più resistente. La roccia dell'arco è compressa lungo la curva, come i conci di un arco di pietra, e resiste finché la sua forma segue la linea delle spinte. Su un pianeta con una gravità di {{gRel|2}} volte quella terrestre, un arco della stessa roccia e della stessa forma deve essere più piccolo di uno terrestre per reggersi. Smeralda Ricciotti porta la classe sotto l'arco e paragona la sua stabilità a quella degli strumenti studiati: ciascuno regge finché valgono le sue ipotesi. Annuncia sei limiti, e chiede a Dalila Giacomazzi di trovare per ciascuno l'ipotesi che manca.

## Primo limite: un messaggio che si riconosce {#deterministico}

Remigio Castagnoli usa ancora la chiave del laboratorio, $(187;7)$. Supponiamo che l'Avamposto Dumar debba rispondere soltanto «sì» o «no», codificati come 21 e 30. Un ascoltatore conosce la chiave pubblica e calcola da solo i due cifrati: $21^7\equiv98$ e $30^7\equiv123 \pmod{187}$. Quando intercetta 98, sa che la risposta è «sì», senza aver decifrato nulla. La correttezza di RSA garantisce che il destinatario ritrova il messaggio, e nessun teorema garantisce che l'ascoltatore non lo indovini. Il metodo elementare è deterministico: lo stesso messaggio dà sempre lo stesso cifrato, e un insieme piccolo di messaggi si può elencare. Ingrandire il modulo non cambia nulla. Gli schemi usati in pratica, come RSAES-OAEP, preparano il messaggio aggiungendo una parte casuale prima della potenza.

## Secondo limite: un cifrato che si modifica {#malleabile}

Il messaggio 42 dà il cifrato 15. Se un intruso moltiplica il cifrato per $2^7=128$, che può calcolare con la sola chiave pubblica, ottiene $15\cdot128=1920\equiv50$. Il destinatario decifra 50 e trova 84, il doppio del messaggio originale: $(2\cdot42)^7=2^7\cdot42^7$. La decifratura è corretta, perché restituisce esattamente la classe rappresentata dal cifrato ricevuto, e proprio per questo la modifica passa inosservata. Dalila trova l'ipotesi mancante: nessuna parte del metodo controlla che il cifrato sia arrivato intatto. L'integrità e l'autenticità richiedono costruzioni ulteriori.

## Terzo limite: un fattore che sfugge {#fattore}

Il messaggio 11 viene cifrato correttamente in 88, e decifrato correttamente in 11. Ma chi intercetta 88 può calcolare $\gcd(88,187)$ con l'algoritmo di Euclide: $187=2\cdot88+11$ e $88=8\cdot11$, e il massimo comun divisore è 11, uno dei due primi della chiave. Da lì segue 17, poi $\varphi(187)=160$ e infine l'esponente privato. In generale, se $c\equiv m^e \pmod{pq}$, ogni primo divide $c$ esattamente quando divide $m$, e quindi $\gcd(c,n)=\gcd(m,n)$. Fra i messaggi da 1 a 186 quelli che rivelano un fattore sono 26, i 16 multipli di 11 e i 10 multipli di 17. Con primi di trecento cifre la probabilità di incontrarne uno a caso è trascurabile, ma il limite resta: la trasformazione conserva la divisibilità per i primi del modulo, e un messaggio scelto male la rende visibile.

Dalila calcola la frazione dei messaggi pericolosi. Le classi prive di inverso sono $n-\varphi(n)=p+q-1$, e la loro frazione è circa $1/p+1/q$. Per la chiave del laboratorio vale $27/187$, quasi il 15%: un messaggio su sette rivelerebbe la chiave. Con due primi di 309 cifre la frazione è dell'ordine di $10^{-308}$, e un messaggio scelto a caso non la rivelerà praticamente mai. Il limite diventa pericoloso quando i messaggi non sono scelti a caso, per esempio quando un attaccante può far cifrare numeri scelti da lui.

## Quarto limite: la funzione di Eulero vale la chiave {#eulero}

Dalila chiede se si possa pubblicare $\varphi(n)$, per esempio per aiutare a controllare le chiavi. Smeralda risponde con un calcolo. Per $n=pq$ si ha $\varphi(n)=pq-p-q+1$, quindi $p+q=n+1-\varphi(n)$. Conoscendo la somma e il prodotto dei due primi, le relazioni fra radici e coefficienti dicono che $p$ e $q$ risolvono
$$X^2-\bigl(n+1-\varphi(n)\bigr)X+n=0.$$
Con $n=187$ e $\varphi(n)=160$ la somma è 28, il discriminante $28^2-4\cdot187=36$, e le radici $(28\pm6)/2$ sono 17 e 11. Per un modulo prodotto di due primi, conoscere $\varphi(n)$ equivale a conoscere la fattorizzazione, e quindi a possedere la chiave privata.

## Quinto limite: una correzione sicura di sé {#correzione}

Il codice della stazione Rava trasmette i valori in cinque ascisse di un polinomio di grado al più 2 in $\mathbb F_{17}$, e corregge un simbolo alterato. La parola inviata è $(10,2,15,15,2)$. Un'altra parola valida, data dal polinomio $P+(x-1)(x-2)$, è $(10,2,0,4,14)$, a distanza 3 dalla prima. Se due interferenze alterano le posizioni 4 e 5 e la colonia riceve $(10,2,15,4,14)$, la parola ricevuta dista 2 da quella vera e 1 dall'altra. Il decodificatore sceglie la più vicina e restituisce con sicurezza il messaggio sbagliato, senza alcun segnale d'allarme. La garanzia valeva per un solo errore; oltre quella soglia la correzione può peggiorare le cose. Dalila osserva che un controllo aggiuntivo, come una cifra di controllo sul messaggio, permetterebbe almeno di accorgersene.

## Sesto limite: un calcolatore che ancora manca {#quantistico}

L'ultimo limite riguarda il futuro. La sicurezza di RSA poggia sulla difficoltà di fattorizzare numeri di centinaia di cifre con i calcolatori esistenti. Nel 1994 Peter Shor descrisse un algoritmo che, su un calcolatore quantistico abbastanza grande e affidabile, fattorizzerebbe in un tempo che cresce soltanto come una potenza del numero di cifre. Finora nessun calcolatore quantistico costruito si è avvicinato alla fattorizzazione di moduli di quella grandezza, ma la possibilità ha spinto a sviluppare metodi a chiave pubblica fondati su problemi diversi. Remigio nota che un messaggio cifrato oggi e conservato da qualcuno potrebbe essere letto quando quel calcolatore esisterà, e che per i dati da proteggere a lungo la questione è già attuale.

Smeralda aggiunge che la condivisione di Shamir sfugge a questo limite: la sua riservatezza discende dalla casualità dei coefficienti e regge contro qualunque capacità di calcolo, quantistica compresa. Ha però altri limiti, come le parti false discusse per la Miniera Elto.

## Che cosa resta {#bilancio}

La correttezza di RSA garantisce che il destinatario ritrovi il messaggio e lascia aperte altre questioni: un insieme piccolo di messaggi si riconosce senza decifrare, un cifrato si può modificare in modo prevedibile, un messaggio multiplo di un primo rivela la chiave, e la funzione di Eulero vale quanto la fattorizzazione. Un codice correttore oltre la sua soglia corregge con sicurezza verso la parola sbagliata. La difficoltà della fattorizzazione dipende dai calcolatori disponibili, e un calcolatore quantistico abbastanza grande la cancellerebbe. Ogni strumento regge entro le sue ipotesi, come l'arco entro la linea delle spinte.

## Domande di controllo {#controllo}

::: esercizio Un terzo messaggio [base]
Con la chiave $(187;7)$, le risposte possibili sono «sì», «no» e «forse», codificate come 21, 30 e 63. Sapendo che $3^7\equiv130$, ricava il cifrato di «forse» da quello di «sì» senza calcolare $63^7$.
>>> soluzione
$63=3\cdot21$, quindi $63^7=3^7\cdot21^7\equiv130\cdot98=12740\equiv24 \pmod{187}$, perché $12740=68\cdot187+24$. Anche «forse» si riconosce dal suo cifrato.
:::

::: esercizio Un'altra chiave scoperta [medio]
Un modulo $n=221$ ha $\varphi(n)=192$. Ricava i due primi.
>>> soluzione
$p+q=221+1-192=30$. L'equazione $X^2-30X+221=0$ ha discriminante $900-884=16$ e radici $(30\pm4)/2$, cioè 17 e 13. Verifica: $13\cdot17=221$.
:::

::: esercizio Il fattore nascosto [medio]
Con $n=221=13\cdot17$ ed $e=5$, il messaggio 26 dà un cifrato $c$. Senza calcolarlo, che cosa vale $\gcd(c,221)$?
>>> soluzione
$\gcd(c,n)=\gcd(m,n)=\gcd(26,221)=13$: il cifrato rivela il primo 13.
:::

::: esercizio La frazione pericolosa [base]
Per un modulo $n=pq$ con $p=101$ e $q=103$, quanti messaggi fra 1 e $n-1$ rivelano un fattore, e quale frazione rappresentano?
>>> soluzione
Sono i multipli di 101 o di 103 fra 1 e $n-1=10\,402$: $102$ multipli di 101 e $100$ multipli di 103, in tutto $202=p+q-2$. La frazione è $202/10\,403\approx1{,}9\%$, vicina a $1/101+1/103$.
:::
