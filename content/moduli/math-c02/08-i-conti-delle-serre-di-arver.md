---
id: m08
titolo: I conti delle Domus vitreae Arver
sottotitolo: Errore del colono ricostruito sul quaderno di calcolo di una serra abbandonata, dove cinque passaggi algebrici sbagliati avevano prodotto ordini d'acqua e di materiali sbagliati, per riconoscere il doppio prodotto dimenticato, la semplificazione degli addendi, il dominio perduto, il segno davanti alla parentesi e gli esponenti moltiplicati
tipo: errore
livello: base
minuti: 30
luogo: sito:serre-abbandonate
concetti: prodotti notevoli; frazioni algebriche e dominio; operazioni fra frazioni algebriche; operazioni fra monomi e polinomi; legge di annullamento del prodotto
fonti: Matematica di base, dispensa del corso, capitolo «Algebra», paragrafi «La distributività genera i prodotti», «Frazioni algebriche e dominio» e «Zeri e molteplicità»
---
## Il quaderno di Gustavo {#quaderno}

Le Domus vitreae Arver furono abbandonate diciassette anni fa. Un fungo parassita aveva rovinato tre raccolti consecutivi, e il costo dell'acqua, che arrivava con una conduttura lunga e fragile da {{colonia}}, superava ormai il valore del raccolto, anche se la luce della stella bastava alle colture. Fra i bancali vuoti Marisa Odescalchi ha ritrovato il quaderno di calcolo di Gustavo Fioravanti, l'ultimo responsabile, che oggi lavora all'officina del porto. Lo porta a Ludovica Braghieri, perché alcuni conti le sembrano strani, e con Lucilla Arcangeli i tre lo rileggono pagina per pagina.

Il quaderno contiene cinque errori di algebra. Nessuno è grave preso da solo, e ciascuno ha prodotto un ordine sbagliato al magazzino. Gustavo, interpellato via radio, ne ride: «Li facevo di sera, stanco».

## Primo errore: il quadrato dimenticato {#quadrato}

Gustavo voleva allargare le aiuole quadrate di lato $a$ di una striscia larga $b$ su due lati. Scrisse: «Nuova area $=(a+b)^2=a^2+b^2$». Con $a=3$ m e $b=1$ m ordinò terriccio per $9+1=10$ metri quadrati per aiuola, mentre l'area vera era $16$.

Il quadrato di un binomio contiene il doppio prodotto: $(a+b)^2=a^2+2ab+b^2$. I due rettangoli $a$ per $b$ lungo i lati sono proprio la parte dell'ampliamento che Gustavo dimenticava, e ne mancavano 6 metri quadrati per aiuola. L'errore è plausibile perché in un prodotto, $(ab)^2=a^2b^2$, la potenza si distribuisce davvero sui fattori; in una somma, invece, no. Un controllo con numeri piccoli lo avrebbe rivelato subito: $(1+1)^2=4$, mentre la regola di Gustavo darebbe 2.

## Secondo errore: gli addendi semplificati {#addendi}

Per calcolare il rapporto fra due consumi d'acqua, Gustavo scrisse:
$$\frac{x+3}{x}=3.$$
Aveva «semplificato» la $x$ del numeratore con quella del denominatore. Ma la $x$ al numeratore è un addendo, e semplificare si può soltanto fra fattori che moltiplicano l'intero numeratore e l'intero denominatore. La riscrittura corretta divide ciascun addendo per il denominatore:
$$\frac{x+3}{x}=\frac xx+\frac3x=1+\frac3x\qquad(x\neq0).$$
Con $x=6$ il rapporto vale 1,5 invece di 3. Un esempio basta a smascherare la semplificazione abusiva: $\frac{2+3}{2}=2{,}5$, mentre la regola di Gustavo darebbe 3.

## Terzo errore: il punto che sparisce {#dominio}

In una formula per la portata delle pompe compariva la frazione $\frac{x^2-4}{x-2}$. Gustavo la semplificò correttamente:
$$\frac{x^2-4}{x-2}=\frac{(x-2)(x+2)}{x-2}=x+2,$$
e poi la usò con $x=2$, ottenendo 4. Il guaio è che per $x=2$ la frazione di partenza è priva di valore, perché si annullano insieme il denominatore e il numeratore, e $0/0$ non è un numero. La semplificazione vale soltanto per $x\neq2$, e quella condizione andava scritta accanto al risultato:
$$\frac{x^2-4}{x-2}=x+2\qquad(x\neq2).$$
Il dominio di una frazione algebrica si determina prima di semplificare, e resta lo stesso anche dopo. Nel caso di Gustavo il valore $x=2$ corrispondeva a una pompa ferma, una situazione in cui la formula della portata perdeva significato, e il suo 4 era un numero privo di riscontro fisico.

## Quarto errore: il segno davanti alla parentesi {#segno}

Per il bilancio dell'acqua Gustavo scrisse: «Restano $20-(x-5)=20-x-5=15-x$ metri cubi». Il segno meno davanti alla parentesi cambia il segno di tutti i termini al suo interno, compreso il secondo:
$$20-(x-5)=20-x+5=25-x.$$
L'errore valeva 10 metri cubi a ogni conto. È l'errore algebrico più comune in assoluto, e si previene con una regola meccanica: prima di togliere una parentesi preceduta da un meno, si riscrive ogni termine con il segno cambiato, e soltanto dopo si riducono i simili.

## Quinto errore: gli esponenti {#esponenti}

L'ultima pagina riguarda il volume dei serbatoi cubici. Gustavo calcolò il volume di un serbatoio di lato $x^2$, scrivendo $(x^2)^3=x^5$, e il prodotto $x^2\cdot x^3=x^6$. Le due regole sono scambiate. Nel prodotto di potenze con la stessa base gli esponenti si sommano: $x^2\cdot x^3=x^5$, perché si contano $2+3$ fattori. Nella potenza di una potenza gli esponenti si moltiplicano: $(x^2)^3=x^2\cdot x^2\cdot x^2=x^6$. Scrivere i fattori per esteso, come fa Ludovica alla lavagna, è il controllo più sicuro quando la memoria vacilla.

## Da dove vengono gli errori {#origine}

Ludovica chiede alla classe perché proprio questi errori siano così frequenti, anche fra chi conosce le regole. Lucilla propone una spiegazione: ciascuno nasce da una regola vera, applicata fuori dal suo campo. La potenza di un prodotto si distribuisce sui fattori, $(ab)^2=a^2b^2$, e la mano la applica anche alla somma. La semplificazione dei fattori è legittima, e l'occhio la estende agli addendi. La semplificazione di $x-2$ è corretta, e la mente dimentica la condizione che la accompagnava. Il meno davanti a un numero si gestisce senza pensarci, e quello davanti a una parentesi viene trattato allo stesso modo.

Per questo la difesa migliore consiste nel ricordare da dove viene ogni regola, più che un elenco di divieti. Chi sa che il quadrato di un binomio è l'area di un quadrato con una cornice non dimentica i due rettangoli della cornice; chi sa che semplificare significa dividere numeratore e denominatore per lo stesso numero non divide soltanto un pezzo del numeratore. Gustavo, che ascolta via radio, aggiunge la sua regola personale: un conto fatto di sera si ricontrolla al mattino, con un numero comodo e la mente riposata.

## Che cosa resta {#bilancio}

Ludovica riassume le cinque correzioni sul retro della copertina del quaderno. Il quadrato di una somma ha il doppio prodotto. Si semplificano fattori, mai addendi. Il dominio di una frazione si scrive prima di semplificare e resta valido dopo. Il meno davanti a una parentesi cambia tutti i segni. Nel prodotto gli esponenti si sommano, nella potenza di potenza si moltiplicano. Ognuno di questi errori si scopre sostituendo un numero comodo e diverso da 0 e da 1, e Gustavo, sentita la lista, promette di adottare il controllo anche all'officina.

## Domande di controllo {#controllo}

::: esercizio Semplificare o no [base]
Quali di queste semplificazioni sono corrette? (a) $\frac{2x+6}{2}=x+3$; (b) $\frac{x+5}{x+2}=\frac52$; (c) $\frac{x^2-x}{x}=x-1$.
>>> soluzione
(a) è corretta: il 2 è un fattore comune a tutto il numeratore, $2(x+3)$. (b) è sbagliata: $x$ è un addendo, e per esempio con $x=1$ la frazione vale 2 invece di 2,5. (c) è corretta purché si aggiunga $x\neq0$: il numeratore è $x(x-1)$, e la $x$ è un fattore; senza la condizione, il risultato attribuirebbe alla frazione il valore $-1$ in un punto dove non è definita.
:::

::: esercizio Il segno e il quadrato [base]
Semplifica $(x+2)^2-(x^2-4)$ e controlla il risultato con $x=3$.
>>> soluzione
$(x+2)^2=x^2+4x+4$; togliendo la parentesi con i segni cambiati, $x^2+4x+4-x^2+4=4x+8$. Con $x=3$: a sinistra $25-5=20$, a destra $12+8=20$. Chi dimentica il doppio prodotto ottiene 8, e chi dimentica di cambiare il segno al 4 ottiene $4x$.
:::

::: esercizio Potenze e prodotti [base]
Semplifica $\dfrac{(x^2)^3\cdot x}{x^4}$ indicando il dominio.
>>> soluzione
$(x^2)^3=x^6$, perché nella potenza di potenza gli esponenti si moltiplicano; $x^6\cdot x=x^7$, perché nel prodotto si sommano; $x^7:x^4=x^3$, con $x\neq0$, perché il denominatore non può annullarsi. Chi scrive $(x^2)^3=x^5$ ottiene $x^2$, e chi dimentica il dominio attribuisce alla frazione un valore in zero, dove non è definita.
:::
