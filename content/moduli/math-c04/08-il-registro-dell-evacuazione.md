---
id: m08
titolo: Il registro dell'evacuazione
sottotitolo: Nell'Excubitorium Arne, abbandonato dopo una colata e una serie di scosse, il registro dei conti fatti in fretta durante l'evacuazione mostra sette errori frequenti nelle equazioni, ciascuno corretto in rosso da un collega con il controllo che lo scopre
tipo: errore
livello: base
minuti: 25
luogo: sito:abbandonato
concetti: trasformazioni equivalenti; equazioni frazionarie e dominio; insieme soluzione; equazioni con valore assoluto; sistemi lineari e posizione delle rette; equazioni con parametro
fonti: Matematica di base, dispensa del corso, capitolo «Equazioni e sistemi», paragrafi «Trasformazioni equivalenti», «Valori assoluti e radicali» ed «Equazioni lineari e parametri»
---
## Il registro {#registro}

L'Excubitorium Arne è stato abbandonato ventidue anni fa. Una colata di lava tagliò la strada verso {{colonia}}, e una serie di scosse incrinò le fondamenta. Gli strumenti sono ancora al loro posto, coperti dalla polvere dei coni vulcanici. In un armadio blindato Livia Righini trova il registro dell'ultima settimana: pagine di conti scritti in fretta, mentre i ricercatori decidevano quanta acqua portare, quanti viaggi fare con l'unico rover rimasto e quando partire.

Il registro ha una particolarità. Accanto ai conti di chi aveva fretta compaiono correzioni in inchiostro rosso, scritte da una ricercatrice che rileggeva ogni pagina prima che la decisione diventasse un ordine. Ortensia Balestrieri usa il registro per una lezione: gli errori sono quelli di sempre, e le correzioni mostrano quale controllo li avrebbe evitati.

## Primo errore: dividere per l'incognita {#divisione}

Per il carico del rover qualcuno aveva scritto l'equazione $x(x-4)=3x$ e l'aveva divisa per $x$, ottenendo $x-4=3$, cioè $x=7$. In rosso: «e se $x=0$?». Il valore zero annulla entrambi i membri, quindi è una soluzione, e la divisione l'ha fatta sparire. Il procedimento corretto porta tutto a sinistra e raccoglie: $x(x-4)-3x=x(x-7)=0$, con soluzioni 0 e 7. Nel problema il valore zero corrispondeva al caso «nessun carico», e la correttrice lo aveva sottolineato perché era proprio l'alternativa da considerare. Il controllo è semplice: si divide per un'espressione soltanto dopo aver separato il caso in cui si annulla.

## Secondo errore: il dominio dimenticato {#dominio}

In una pagina sul consumo d'acqua compare l'equazione
$$\frac{x+2}{x-3}=\frac{5}{x-3},$$
risolta moltiplicando per $x-3$: $x+2=5$, cioè $x=3$. La correzione in rosso è una sola parola, «impossibile». Il valore 3 annulla il denominatore, quindi era escluso fin dall'inizio, e l'equazione non ha soluzioni. Moltiplicare per $x-3$ è lecito soltanto dove $x-3$ è diverso da zero, e il risultato va confrontato con il dominio. Il controllo per sostituzione avrebbe mostrato subito una divisione per zero.

## Terzo errore: il segno dentro la parentesi {#segno}

Un conto sui tempi di partenza conteneva $12-(x-4)=2x$, riscritto come $12-x-4=2x$, da cui $8=3x$. Il segno meno davanti alla parentesi cambia il segno di tutti i termini al suo interno: $12-(x-4)=12-x+4$, e l'equazione corretta è $16-x=2x$, cioè $x=16/3$. L'errore è di distrazione, ma frequente, e in quel caso, con $x$ misurato in ore, spostava la partenza di quasi tre ore. Il controllo consiste nel sostituire il risultato nell'equazione di partenza, prima di ogni trasformazione: con $x=8/3$ il primo membro vale circa 13,3 e il secondo circa 5,3.

## Quarto errore: una sola radice {#radice}

Per la posizione di un deposito lungo la strada, misurata in chilometri da un incrocio con il segno, positiva verso la colonia e negativa verso le colate, qualcuno aveva scritto $x^2=16$ e concluso $x=4$. In rosso: «anche $-4$». Le soluzioni di $x^2=16$ sono due numeri opposti, e in quel problema entrambi avevano senso: due depositi, uno da ogni parte dell'incrocio, a quattro chilometri di distanza. La confusione nasce dal simbolo di radice, che indica il solo valore positivo; l'equazione invece chiede tutti i numeri il cui quadrato è 16. Il controllo è chiedersi se l'opposto del risultato soddisfa anche lui l'equazione.

## Quinto errore: un valore assoluto negativo {#assoluto}

Una pagina sugli scarti di temperatura contiene $|x-2|=-3$, risolta con le due alternative $x-2=3$ e $x-2=-3$, cioè $x=5$ oppure $x=-1$. La correzione: «un valore assoluto non è mai negativo». Il primo membro è positivo o nullo per ogni $x$, il secondo è negativo, e l'equazione è impossibile. Le due soluzioni trovate risolvono in realtà $|x-2|=3$. Il controllo per sostituzione lo mostra: $|5-2|=3$, diverso da $-3$. Prima di sciogliere un valore assoluto conviene guardare il segno dell'altro membro.

## Sesto errore: metà della verifica {#verifica}

L'ultima pagina riguarda un sistema per dividere l'acqua fra due gruppi, $x+y=30$ e $2x-y=12$. Chi aveva fretta aveva proposto $x=10$, $y=20$, controllando che la somma facesse 30. In rosso: «e la seconda?». Infatti $2\cdot10-20=0$, diverso da 12. Sommando le due equazioni si ottiene $3x=42$, quindi $x=14$ e $y=16$, e questa coppia soddisfa entrambe: $30$ e $28-16=12$. Una soluzione di un sistema deve soddisfare tutte le equazioni, e la verifica deve controllarle tutte.

## Settimo errore: il parametro diviso {#parametro}

Fra i conti dell'ultimo giorno compare un'equazione con un parametro, scritta per regolare la portata di una pompa: $(a-1)\,x=a-1$. Chi l'aveva risolta aveva diviso per $a-1$ e scritto $x=1$, «per ogni $a$». In rosso: «e per $a=1$?». Con $a=1$ l'equazione diventa $0\cdot x=0$, vera per ogni valore di $x$: l'insieme soluzione è l'intero dominio, e la risposta «$x=1$» ne coglie un solo elemento. Per $a\neq1$ la divisione è lecita e la soluzione è davvero $x=1$.

L'errore è parente del primo, perché divide per una quantità che può annullarsi; la differenza è che qui la quantità contiene soltanto il parametro e nessuna incognita. Il controllo è lo stesso: prima di dividere per un'espressione con lettere, si chiede per quali valori si annulla e si tratta a parte quel caso. Nella pompa dell'avamposto il valore $a=1$ corrispondeva alla valvola chiusa, quando qualunque regolazione dava lo stesso risultato: un caso fisico vero, che la formula aveva cancellato.

## Da dove vengono gli errori {#origine}

Ortensia raggruppa i sette errori. Il primo, il secondo e il settimo nascono da trasformazioni usate fuori dalle loro condizioni: dividere per una quantità che può essere zero, moltiplicare senza ricordare il dominio. Il terzo è un errore di calcolo, scoperto soltanto dalla verifica. Il quarto e il quinto confondono un'operazione con la sua inversa: la radice con la ricerca dei numeri che hanno un certo quadrato, il valore assoluto con un'espressione che può essere negativa. Il sesto è una verifica incompleta, che dà una falsa sicurezza.

La correttrice dell'Excubitorium Arne usava sempre gli stessi tre controlli: separare i casi prima di dividere, confrontare i risultati con il dominio, sostituire nell'equazione di partenza. Nessuno dei tre richiede più di un minuto.

## Che cosa resta {#bilancio}

Il registro mostra che gli errori nelle equazioni non dipendono dalla difficoltà del problema, e si moltiplicano quando si lavora in fretta. Mostra anche che bastano pochi controlli sistematici per scoprirli tutti. I ricercatori dell'avamposto partirono il giorno stabilito, con il carico calcolato correttamente, lungo una pista provvisoria aperta intorno alla colata.

## Domande di controllo {#controllo}

::: esercizio Non dividere [base]
Risolvi $2x^2=6x$ senza perdere soluzioni e indica la soluzione che perderebbe chi divide per $x$.
>>> soluzione
Si porta tutto a sinistra e si raccoglie: $2x(x-3)=0$, quindi $x=0$ oppure $x=3$. Chi divide per $x$ ottiene soltanto $x=3$ e perde $x=0$.
:::

::: esercizio Il dominio [base]
Risolvi $\dfrac{x}{x-1}=\dfrac{1}{x-1}$ e spiega il risultato.
>>> soluzione
Il dominio esclude $x=1$. Moltiplicando per $x-1$ si ottiene $x=1$, che è escluso: l'equazione è impossibile. La sostituzione di $x=1$ produrrebbe una divisione per zero.
:::

::: esercizio La verifica completa [base]
La coppia $x=5$, $y=3$ è soluzione del sistema $x+y=8$, $x-2y=1$? Controlla entrambe le equazioni.
>>> soluzione
La prima equazione è soddisfatta, $5+3=8$. La seconda dà $5-6=-1$, diverso da 1: la coppia è sbagliata. Sottraendo la seconda dalla prima si ottiene $3y=7$, quindi $y=7/3$ e $x=17/3$, e questa coppia soddisfa entrambe.
:::
