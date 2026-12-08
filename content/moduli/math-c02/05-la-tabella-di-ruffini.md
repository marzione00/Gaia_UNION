---
id: m05
titolo: La tabella di Ruffini
sottotitolo: Laboratorio rapido fra le rovine di un faro radio, il cui oscillatore correggeva la frequenza con un polinomio, per imparare la regola di Ruffini, contare le operazioni che risparmia e usarla per cercare gli zeri razionali di un polinomio
tipo: laboratorio
livello: applica
minuti: 30
luogo: sito:faro
concetti: regola di Ruffini; teorema del resto; radici razionali di un polinomio; divisione fra polinomi
fonti: Matematica di base, dispensa del corso, capitolo «Algebra», paragrafo «Divisione tra polinomi e significato del resto»; P. Ruffini, Sopra la determinazione delle radici nelle equazioni numeriche di qualunque grado, Modena, 1804; W. G. Horner, A new method of solving numerical equations of all orders, by continuous approximation, Philosophical Transactions of the Royal Society 109, 1819
---
## Il cervello del faro {#faro}

Il Pharus Solpa guidava le navi della prima spedizione verso il luogo dove oggi sorge {{colonia}}. È crollato ventiquattro anni fa, quando la colonia ha acceso il proprio faro, e nessuno lo ha più riparato; i suoi impulsi radio raggiungevano la base, a seicento metri, in due microsecondi. Ermanno Castelvetro e Lucilla Arcangeli vi recuperano la scheda di controllo, che contiene un oscillatore al quarzo. La frequenza di un cristallo di quarzo tagliato nel modo usato per gli oscillatori cambia leggermente con la temperatura, secondo una curva che i costruttori descrivono con un polinomio di terzo grado. Il piccolo processore del faro calcolava quel polinomio più volte al secondo per correggere la frequenza, e doveva farlo con pochissime operazioni.

Ermanno propone a Lucilla di rifare a mano il lavoro del processore, con un metodo che porta il nome di un matematico modenese.

## Valutare con meno moltiplicazioni {#horner}

Prendiamo il polinomio $P(x)=2x^4-3x^3+x-5$ e calcoliamo $P(3)$. Sostituendo direttamente si calcolano $3^4$, $3^3$, poi i prodotti per i coefficienti, poi le somme: $2\cdot81-3\cdot27+3-5=162-81+3-5=79$. Contando le moltiplicazioni, comprese quelle nascoste nelle potenze, sono otto.

Il metodo alternativo riscrive il polinomio annidando le parentesi:
$$P(x)=\big(\big((2x-3)x+0\big)x+1\big)x-5.$$
Il termine in $x^2$ manca, e nella catena compare con coefficiente zero. Ora il calcolo procede dall'interno verso l'esterno: si parte dal coefficiente direttore 2, lo si moltiplica per 3 e si aggiunge il coefficiente successivo, e così via.

| coefficiente | 2 | −3 | 0 | 1 | −5 |
|---|---|---|---|---|---|
| prodotto per 3 | | 6 | 9 | 27 | 84 |
| somma | 2 | 3 | 9 | 28 | 79 |

Le moltiplicazioni sono quattro, una per ogni passo, e il risultato è lo stesso, 79. Per un polinomio di grado $n$ la sostituzione diretta richiede un numero di moltiplicazioni che cresce come $n^2$, lo schema annidato soltanto $n$. Il metodo fu pubblicato da Paolo Ruffini nel 1804 e da William Horner nel 1819, e nei paesi di lingua inglese porta il nome di quest'ultimo; un procedimento equivalente si trova già in un trattato cinese di Qin Jiushao del 1247.

## Dalla valutazione alla divisione {#divisione}

La tabella contiene più di quanto sembra. I numeri della riga delle somme, escluso l'ultimo, sono i coefficienti del quoziente della divisione di $P(x)$ per $x-3$, e l'ultimo è il resto:
$$2x^4-3x^3+x-5=(x-3)(2x^3+3x^2+9x+28)+79.$$
Lucilla controlla sviluppando il secondo membro e ritrova il polinomio iniziale. È la regola di Ruffini: un modo abbreviato di dividere un polinomio per un binomio $x-a$, lavorando soltanto sui coefficienti. La coincidenza fra il resto e $P(3)$ dipende da un risultato generale, il teorema del resto, che il modulo sulle dimostrazioni ricava con ogni passaggio. Se si divide per $x+2$, il numero da usare nella tabella è $-2$, perché $x+2=x-(-2)$.

## La ricerca degli zeri {#zeri}

Il teorema del resto ha una conseguenza utile: $P(a)=0$ se e solo se la divisione per $x-a$ ha resto zero, cioè se e solo se $x-a$ è un fattore di $P(x)$. Per scomporre un polinomio di terzo grado basta quindi trovare uno zero, dividere con Ruffini, e scomporre il quoziente di secondo grado.

Dove cercare lo zero? Per un polinomio a coefficienti interi vale un criterio: se una frazione ridotta $p/q$ è uno zero, allora $p$ divide il termine noto e $q$ divide il coefficiente direttore. Per $Q(x)=x^3-4x^2+x+6$ il coefficiente direttore è 1 e il termine noto 6, quindi gli unici candidati razionali sono $\pm1,\pm2,\pm3,\pm6$. Lucilla prova $x=1$ e trova $Q(1)=4$; prova $x=-1$ e trova $Q(-1)=0$. Divide con Ruffini:

| coefficiente | 1 | −4 | 1 | 6 |
|---|---|---|---|---|
| prodotto per −1 | | −1 | 5 | −6 |
| somma | 1 | −5 | 6 | 0 |

Il resto è zero, e il quoziente è $x^2-5x+6=(x-2)(x-3)$. Quindi
$$x^3-4x^2+x+6=(x+1)(x-2)(x-3).$$
Il criterio elimina in partenza infiniti numeri e lascia un elenco finito di candidati. Se nessun candidato funziona, il polinomio non ha zeri razionali; può comunque avere zeri reali irrazionali, che si cercano con altri metodi.

## Divisori che non cominciano con x {#divisori}

Ermanno pone a Lucilla un'ultima domanda: come si divide per $2x-1$, che non ha la forma $x-a$? La dispensa suggerisce un passaggio intermedio. Si scrive $2x-1=2\left(x-\tfrac12\right)$ e si divide prima per $x-\tfrac12$ con la regola di Ruffini, usando il numero $\tfrac12$ nella tabella. Il resto ottenuto è anche il resto della divisione per $2x-1$, perché i due divisori differiscono soltanto per il fattore numerico 2. Il quoziente invece va diviso per 2: se $P(x)=\left(x-\tfrac12\right)Q(x)+r$, allora $P(x)=(2x-1)\cdot\tfrac{Q(x)}{2}+r$.

Lucilla prova con $P(x)=4x^3-2x^2+6x-1$. La tabella con $\tfrac12$ dà la riga delle somme 4, 0, 6, 2: il quoziente per $x-\tfrac12$ è $4x^2+6$ e il resto 2. Diviso per 2, il quoziente per $2x-1$ diventa $2x^2+3$, e infatti $(2x-1)(2x^2+3)+2=4x^3-2x^2+6x-3+2$, che ricostruisce $P(x)$. Ermanno commenta che la regola di Ruffini è uno strumento stretto, fatto per un solo tipo di divisore, e proprio per questo veloce: per divisori di grado superiore resta la divisione in colonna, che funziona sempre ma richiede più scrittura.

## Il risultato del laboratorio {#risultato}

Alla fine Lucilla ha compilato sei tabelle: due valutazioni, due divisioni, due ricerche di zeri. Ermanno le chiede che cosa abbia imparato. Lucilla risponde in tre frasi: lo schema di Ruffini valuta un polinomio con il minimo di moltiplicazioni; la stessa tabella dà il quoziente e il resto della divisione per $x-a$; un resto zero rivela un fattore. La scheda del faro va al magazzino, e il quaderno di Lucilla alla scuola.

## Domande di controllo {#controllo}

::: esercizio Ruffini con un coefficiente nullo [medio]
Dividi $x^4-16$ per $x-2$ con la regola di Ruffini, e scrivi l'uguaglianza che ne risulta.
>>> soluzione
I coefficienti sono 1, 0, 0, 0, −16: i tre zeri vanno scritti, altrimenti la tabella sposta i gradi. Le somme sono 1, 2, 4, 8, 0. Il quoziente è $x^3+2x^2+4x+8$ e il resto è zero, quindi $x^4-16=(x-2)(x^3+2x^2+4x+8)$. Chi omette i coefficienti nulli ottiene un quoziente di grado sbagliato e un resto diverso da zero, contro il fatto evidente che $2^4-16=0$.
:::

::: esercizio I candidati [medio]
Elenca i candidati zeri razionali di $2x^3-3x^2-11x+6$ e trova quelli veri.
>>> soluzione
$p$ divide 6 e $q$ divide 2, quindi i candidati sono $\pm1,\pm2,\pm3,\pm6,\pm\tfrac12,\pm\tfrac32$. Provando si trova $P(3)=54-27-33+6=0$. Ruffini con 3 dà il quoziente $2x^2+3x-2=(2x-1)(x+2)$, e gli zeri sono 3, $\tfrac12$ e $-2$. Dimenticare i candidati frazionari avrebbe fatto perdere lo zero $\tfrac12$.
:::

::: esercizio Quante moltiplicazioni [medio]
Per un polinomio di grado 10, quante moltiplicazioni richiede lo schema di Ruffini? Perché la differenza con la sostituzione diretta conta per il processore di un faro?
>>> soluzione
Ne richiede 10, una per passo. La sostituzione diretta, calcolando ogni potenza da capo, ne richiederebbe circa $10+9+\dots+1=55$. Un processore lento che deve ripetere il calcolo molte volte al secondo risparmia così più dell'ottanta per cento del lavoro, e con esso tempo ed energia.
:::
