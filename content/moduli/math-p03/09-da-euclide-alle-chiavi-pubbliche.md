---
id: m09
titolo: Da Euclide alle chiavi pubbliche
sottotitolo: Come entrarono nella matematica le idee di questo pianeta; la catena di divisioni negli Elementi, un indovinello di resti in un manuale cinese, la lettera di Fermat e le prove di Euler, il simbolo di congruenza di Gauss, la radice di un numero negativo in Bombelli e il piano di Wessel, fino alle chiavi pubbliche e ai codici polinomiali del Novecento
tipo: scoperta
livello: base
minuti: 35
luogo: sito:spedizione
concetti: algoritmo di Euclide; teorema cinese del resto; teorema di Eulero e piccolo teorema di Fermat; congruenze e classi di resti; numeri complessi e piano complesso; RSA: correttezza e limiti; codici correttori di Reed–Solomon
fonti: Matematica di base, dispensa del corso, argomento avanzato P03 «Complessi, aritmetica e polinomi»; Euclide, Elementi, libro VII; Sunzi suanjing, problema dei resti 2, 3 e 2; lettera di P. de Fermat a B. Frénicle de Bessy del 18 ottobre 1640; L. Euler, dimostrazioni del 1736 e del 1763; C. F. Gauss, Disquisitiones arithmeticae (1801); R. Bombelli, L'Algebra (1572); C. Wessel, memoria presentata nel 1797 e pubblicata nel 1799; J.-R. Argand, Essai (1806); R. Rivest, A. Shamir e L. Adleman (1977); A. Shamir, «How to share a secret», Communications of the ACM 22 (1979); I. S. Reed e G. Solomon, «Polynomial codes over certain finite fields», Journal of SIAM 8 (1960)
---
## Le tracce di una spedizione {#campo}

Sedici anni fa nove persone vissero per alcuni mesi in un campo di moduli, a qualche distanza dal luogo dove oggi sorge la colonia {{colonia}}. Misurarono il suolo, l'acqua e la radiazione, e scelsero il sito della colonia. Del campo sopravvivono soltanto gli scafi dei moduli, deformati e sepolti a metà dalla polvere. Smeralda Ricciotti porta la classe al Castrum primae expeditionis e propone un paragone: anche le idee hanno avuto le loro prime spedizioni, e di alcune restano soltanto poche tracce scritte. Dalila Giacomazzi annota le date, e a ogni data chiede da quale documento provenga.

## Una catena di divisioni {#euclide}

Gli Elementi di Euclide, scritti in greco verso il 300 a.C., descrivono nel settimo libro il procedimento per trovare la più grande misura comune di due numeri: si toglie ripetutamente il minore dal maggiore, finché i due numeri diventano uguali o la sottrazione si ferma. È l'algoritmo che porta ancora il suo nome, ed è uno dei procedimenti di calcolo più antichi tuttora in uso. Smeralda nota che Euclide lo usa per decidere se due numeri sono primi fra loro, la stessa domanda che oggi serve per scegliere gli esponenti di una chiave RSA.

## Un indovinello di resti {#sunzi}

Il Sunzi suanjing, un manuale cinese di aritmetica scritto fra il terzo e il quinto secolo, contiene un problema rimasto famoso: c'è un certo numero di cose, ignoto; contate a tre a tre ne avanzano 2, a cinque a cinque ne avanzano 3, a sette a sette ne avanzano 2. Quante sono? Il manuale dà la risposta, 23, e anche il metodo. Per il resto modulo 3 si prende 70, che vale 1 modulo 3 ed è multiplo di 5 e di 7; per il resto modulo 5 si prende 21; per il resto modulo 7 si prende 15. Si calcola $2\cdot70+3\cdot21+2\cdot15=233$ e si toglie 210, il doppio di $3\cdot5\cdot7$, quante volte è possibile: resta 23.

Dalila riconosce i selettori della decifratura RSA attraverso due resti: ciascun numero vale 1 per un modulo e 0 per gli altri. Il risultato che il manuale applica a questo caso si chiama oggi teorema cinese del resto.

## Potenze, congruenze e un simbolo {#fermat}

Il 18 ottobre 1640 Pierre de Fermat scrisse all'amico Bernard Frénicle de Bessy una lettera con un'affermazione sui numeri primi, equivalente a quella che oggi si chiama piccolo teorema di Fermat. Come accadeva spesso, Fermat non mandò la dimostrazione. La prima dimostrazione pubblicata fu di Leonhard Euler, nel 1736, anche se una prova quasi uguale si trova in un manoscritto inedito di Gottfried Wilhelm Leibniz, di qualche decennio prima. Nel 1763 Euler estese il risultato ai moduli composti, con il teorema che porta il suo nome.

Fu Carl Friedrich Gauss a dare a queste idee una forma sistematica, nelle Disquisitiones arithmeticae del 1801. Vi definì la congruenza fra due numeri rispetto a un modulo e introdusse il simbolo $\equiv$, scelto, come spiegò in una nota, per la grande analogia fra uguaglianza e congruenza. Nella stessa opera compare anche la lettera $\varphi$ per il numero dei numeri minori di un modulo e primi con esso, la funzione che oggi porta il nome di Euler. Smeralda osserva che un simbolo ben scelto permette di trattare le congruenze quasi come equazioni, e Dalila aggiunge che proprio quel «quasi» ha prodotto gli errori del registro dell'Excubitorium Toar.

## La radice di un numero negativo {#bombelli}

Le radici quadrate dei numeri negativi comparvero nel Cinquecento, nelle formule per le equazioni di terzo grado. Rafael Bombelli, nella sua Algebra del 1572, studiò l'equazione $x^3=15x+4$, che ha la soluzione evidente $x=4$. La formula pubblicata da Cardano qualche decennio prima, però, scriveva la soluzione come somma di due radici cubiche, di $2+\sqrt{-121}$ e di $2-\sqrt{-121}$. Bombelli diede regole per calcolare con queste quantità, che chiamava «più di meno» e «meno di meno», e scoprì che $(2+\sqrt{-1})^3=2+\sqrt{-121}$. Dalila lo verifica con la notazione moderna: $(2+i)^2=3+4i$, e $(3+4i)(2+i)=2+11i$. Le due radici cubiche sono $2+i$ e $2-i$, e la loro somma è proprio 4.

Per più di due secoli questi numeri restarono strumenti di calcolo senza un'immagine. Il norvegese Caspar Wessel presentò nel 1797 una memoria, pubblicata nel 1799, in cui i numeri complessi diventavano segmenti orientati del piano, con il prodotto che compone le rotazioni. La memoria passò quasi inosservata, e la stessa idea fu proposta di nuovo da Jean-Robert Argand in un opuscolo del 1806 e poi da Gauss nel 1831.

Fra le due tappe si colloca Leonhard Euler. Nell'Introductio in analysin infinitorum del 1748 pubblicò la relazione fra l'esponenziale, il coseno e il seno che oggi porta il suo nome, e con essa i numeri complessi entrarono stabilmente nei calcoli dell'analisi, ancora prima di avere un'immagine geometrica. Dalila nota che l'ordine storico è l'inverso di quello seguito in classe all'Observatorium Mopa, dove le rotazioni del piano erano venute prima e la formula dopo.

## Chiavi pubbliche e codici polinomiali {#novecento}

Nel 1977 Ron Rivest, Adi Shamir e Leonard Adleman, al Massachusetts Institute of Technology, descrissero il metodo di cifratura che porta le loro iniziali, RSA. Nel 1997 il servizio britannico per le comunicazioni rese noto che un suo matematico, Clifford Cocks, aveva ideato un sistema equivalente già nel 1973, rimasto segreto. Due anni dopo RSA, nel 1979, Shamir pubblicò in un articolo di poche pagine la divisione di un segreto con un polinomio, e George Blakley propose nello stesso anno un metodo diverso con lo stesso scopo.

Già nel 1960 Irving Reed e Gustave Solomon avevano pubblicato un articolo di cinque pagine sui codici costruiti con i valori di un polinomio in un campo finito. I loro codici furono usati nel 1977 per le trasmissioni delle sonde Voyager, nel 1982 entrarono nei compact disc, e oggi proteggono anche i codici QR. Smeralda nota che la teoria precedette di quasi vent'anni le applicazioni.

## Che cosa resta {#bilancio}

L'algoritmo di Euclide ha più di duemila anni, il problema dei resti del Sunzi suanjing più di quindici secoli, il piccolo teorema di Fermat poco meno di quattro secoli; i numeri complessi nacquero da un'equazione di terzo grado e diventarono punti del piano due secoli dopo. Le applicazioni crittografiche e i codici correttori sono del secondo Novecento, e usano quasi soltanto idee molto più antiche. Dalila chiude il quaderno con un'osservazione: per molte di queste scoperte la data della prima idea e quella della sua pubblicazione differiscono, e la storia di Cocks mostra che possono differire di decenni.

## Domande di controllo {#controllo}

::: esercizio Il metodo del Sunzi suanjing [base]
Con lo stesso metodo, trova il numero più piccolo che diviso per 3, 5 e 7 lascia resti 1, 2 e 3.
>>> soluzione
$1\cdot70+2\cdot21+3\cdot15=157$, e $157-105=52$. Verifica: $52=17\cdot3+1=10\cdot5+2=7\cdot7+3$.
:::

::: esercizio Il calcolo di Bombelli [base]
Verifica che $x=4$ risolve $x^3=15x+4$ e che $(2-i)^3=2-11i$.
>>> soluzione
$64=60+4$. Poi $(2-i)^2=4-4i+i^2=3-4i$ e $(3-4i)(2-i)=6-3i-8i+4i^2=2-11i$.
:::

::: esercizio Il selettore del 7 [medio]
Perché il Sunzi suanjing usa 15 per il resto modulo 7?
>>> soluzione
15 è multiplo di 3 e di 5, e $15=2\cdot7+1$ vale 1 modulo 7: contribuisce soltanto al resto modulo 7.
:::

::: esercizio Il simbolo di Gauss [base]
Scrivi con il simbolo di Gauss le tre condizioni del problema del Sunzi suanjing e verifica che 128 le soddisfa.
>>> soluzione
$x\equiv2 \pmod 3$, $x\equiv3 \pmod 5$, $x\equiv2 \pmod 7$. Poiché $128=23+105$, lascia gli stessi resti di 23: $128=42\cdot3+2=25\cdot5+3=18\cdot7+2$.
:::
