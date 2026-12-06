---
id: m08
titolo: I registri dell'avamposto Isli
sottotitolo: Sei errori trovati nei registri di un avamposto abbandonato, ciascuno con la correzione; una serie di giorni limpidi creduta capace di chiamare la polvere, due sensori trattati come indipendenti, una disuguaglianza di Chebyshev usata dove non dice nulla, un codice ambiguo, una parola corta assegnata al messaggio sbagliato e una stima Monte Carlo con troppe cifre
tipo: errore
livello: base
minuti: 35
luogo: sito:abbandonato
concetti: catene di Markov e distribuzione stazionaria; varianza e indipendenza; disuguaglianza di Chebyshev; codici prefissi e algoritmo di Huffman; metodo Monte Carlo
fonti: Matematica di base, dispensa del corso, argomento avanzato P07 «Probabilità, informazione e fenomeni collettivi», paragrafi «Valore atteso e varianza come medie del modello», «Una disuguaglianza che controlla le frequenze», «Dipendere soltanto dallo stato presente», «Decodificare senza separatori» e «Calcolare un'area mediante punti casuali»; i registri e gli errori sono di fantasia
---
## Strumenti sotto la polvere {#avamposto}

L'avamposto Isli fu abbandonato ventuno anni fa, dopo che uno sciame di meteoroidi aveva forato due dei suoi moduli: l'aria sottile del pianeta frena poco i corpi in arrivo, e riparare i moduli sarebbe costato più che costruire un avamposto nuovo. Gli strumenti sono rimasti al loro posto, coperti dalla polvere della salina. Speranza Cavalcanti ottiene dalla colonia {{colonia}} il permesso di recuperare i registri cartacei, e Feliciano Zambelli accompagna la classe per controllare i calcolatori rimasti. Nei quaderni si trovano previsioni del cielo, calcoli sui sensori e prove di codifica per il ponte radio. Speranza propone di leggerli come un esercizio: individuare gli errori, capirne l'origine e correggerli.

## Primo errore: la polvere che si fa attendere {#giocatore}

Una pagina riporta sei giorni limpidi consecutivi, seguiti dall'annotazione: «la polvere manca da troppo tempo, domani è quasi certa». L'avamposto usava un modello del cielo simile a quello delle serre di Isca, in cui il giorno successivo dipende soltanto da quello presente: dopo un giorno limpido, il successivo è limpido con probabilità 0,8. Secondo quel modello la serie dei sei giorni non cambia nulla, e la probabilità di un giorno polveroso resta 0,2.

Zelinda Rocchetti riconosce l'errore che si commette al tavolo da gioco, quando si crede che una moneta uscita molte volte testa debba rimediare con una croce. Speranza aggiunge una precisazione. Se un ricercatore avesse avuto buone ragioni per credere che le serie limpide lunghe terminino più spesso di quelle brevi, avrebbe dovuto costruire un modello diverso, con stati che contano i giorni trascorsi; la previsione del registro contraddice il modello che l'avamposto stesso usava.

## Secondo errore: due sensori sullo stesso pannello {#sensori}

Per misurare la temperatura di un pannello i ricercatori avevano montato due sensori uno accanto all'altro, ciascuno con un errore di deviazione standard 0,4 gradi. Nel registro la media delle due letture è accompagnata da una deviazione standard di $0{,}4/\sqrt2\approx0{,}28$ gradi. Il calcolo vale per errori indipendenti, che si compensano in parte. Feliciano scopre però che i due sensori erano alimentati dallo stesso circuito e tarati nello stesso giorno, quindi i loro errori tendono a muoversi insieme.

Speranza scrive la formula completa: la varianza della somma contiene il termine $2\operatorname{Cov}(X,Y)$, che si annulla soltanto per errori scorrelati. Nel caso estremo di errori identici, la media di due letture ha lo stesso errore di una sola lettura, 0,4 gradi. La correzione richiede di stimare la covarianza, per esempio confrontando i due sensori con un terzo, indipendente.

## Terzo errore: una disuguaglianza che tace {#chebyshev}

Un ricercatore voleva sapere quanto spesso l'evaporazione giornaliera si scostasse dalla media di almeno 1 millimetro, sapendo che la deviazione standard era di 1,6 millimetri. Applicando Chebyshev aveva ottenuto $1{,}6^2/1^2=2{,}56$, e aveva scritto: «probabilità del 256 per cento, il modello è sbagliato».

Il modello era innocente. La disuguaglianza dà un limite superiore, e un limite superiore maggiore di 1 è vero ma privo di contenuto, perché ogni probabilità è già al massimo 1. Chebyshev dice qualcosa soltanto per scarti più grandi della deviazione standard: per uno scarto di 4 millimetri, per esempio, il limite è $2{,}56/16=0{,}16$. Per gli scarti piccoli serve una conoscenza più precisa della distribuzione, oppure un conteggio diretto dei giorni nel registro.

## Quarto errore: un codice che si legge in due modi {#ambiguo}

Per trasmettere tre stati della crosta, asciutta, umida e fratturata, un quaderno propone le parole 0, 1 e 01, scelte perché sono le più corte possibili. Quando arriva il messaggio 01, il ricevitore della colonia resta incerto fra una crosta asciutta seguita da una umida e una crosta fratturata. La parola 0 è l'inizio della parola 01, e il codice manca della proprietà del prefisso. La disuguaglianza di Kraft lo conferma: le lunghezze 1, 1, 2 danno $\frac12+\frac12+\frac14>1$, e nessun codice prefisso le può avere. Una scelta corretta è 0, 10, 11.

## Quinto errore: la parola più corta al messaggio raro {#allarme}

Un altro quaderno assegna la parola di una cifra all'allarme di frattura, il messaggio più importante, e parole di due e tre cifre agli stati frequenti. Con le probabilità $\frac12$, $\frac14$, $\frac18$ e $\frac18$ per asciutta, umida, pozza e frattura, il codice del quaderno, con lunghezze 3, 2, 3 e 1, ha lunghezza media $\frac32+\frac12+\frac38+\frac18=2{,}5$ bit, più dei 2 bit di un codice di lunghezza fissa e molto più dei $\frac74$ bit di Huffman.

Feliciano osserva che l'intenzione era ragionevole: si voleva che l'allarme arrivasse in fretta. Speranza distingue i due obiettivi. La lunghezza media minima si ottiene assegnando le parole corte agli esiti probabili, indipendentemente dalla loro importanza. Se conta il ritardo dell'allarme, conviene trattarlo a parte, per esempio con un canale riservato o con una priorità di trasmissione, e codificare il resto secondo le frequenze.

## Sesto errore: cifre che il campione non conosce {#cifre}

L'ultima pagina riporta la superficie di un tratto di salina, misurata con il metodo Monte Carlo: su 200 punti generati a caso in un rettangolo di 50 metri quadrati, 87 cadevano nel tratto, e il registro scrive «area 21,750 metri quadrati». La frequenza $0{,}435$ ha però una deviazione standard di circa $\sqrt{0{,}435\cdot0{,}565/200}\approx0{,}035$, cioè circa 1,8 metri quadrati sull'area. Il risultato onesto è circa 22 metri quadrati, con un'incertezza di 2: le cifre dopo la virgola sono rumore del campione. Per una cifra decimale affidabile servirebbe un'incertezza venti volte minore, quindi circa quattrocento volte più punti.

## Da dove vengono gli errori {#origine}

Zelinda raccoglie gli errori in due famiglie. Il primo, il secondo e il sesto nascono da un modello probabilistico applicato a metà: si dimentica l'ipotesi di Markov, l'indipendenza, la dimensione del campione. Il terzo, il quarto e il quinto nascono da una formula usata fuori dal suo scopo: un limite superiore letto come un valore, la brevità scambiata per decodificabilità, l'importanza scambiata per probabilità. Speranza aggiunge che i registri furono scritti in fretta, da persone che lavoravano con strumenti difficili in un luogo esposto, e che rileggerli serve a riconoscere gli stessi passaggi nel proprio lavoro.

## Domande di controllo {#controllo}

::: esercizio Il giorno dopo la serie [base]
Con il modello delle serre, se oggi è limpido dopo sei giorni limpidi, qual è la probabilità che domani sia limpido? E se oggi fosse polveroso dopo sei giorni limpidi?
>>> soluzione
Conta soltanto il giorno presente: 0,8 nel primo caso, 0,3 nel secondo.
:::

::: esercizio Sensori scorrelati [base]
Con due sensori indipendenti, ciascuno con deviazione standard 0,4 gradi, quale deviazione standard ha la media? E con quattro sensori indipendenti?
>>> soluzione
$0{,}4/\sqrt2\approx0{,}28$ gradi con due sensori, $0{,}4/\sqrt4=0{,}2$ gradi con quattro.
:::

::: esercizio La lunghezza media corretta [medio]
Con le probabilità $\frac12$, $\frac14$, $\frac18$, $\frac18$, quale lunghezza media ha il codice 0, 10, 11 per i primi tre stati con la frattura unita alla pozza in un solo messaggio? Perché il confronto con $\frac74$ è scorretto?
>>> soluzione
I tre messaggi hanno probabilità $\frac12$, $\frac14$, $\frac14$ e lunghezze 1, 2, 2: la media è $1{,}5$ bit. Il codice trasmette meno informazione, perché confonde pozza e frattura, e quindi non è confrontabile con un codice che le distingue.
:::
