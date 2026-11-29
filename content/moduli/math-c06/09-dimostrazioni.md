---
id: m09
titolo: Dimostrare le regole dei logaritmi
sottotitolo: Dalle proprietà delle potenze alle proprietà dei logaritmi, e perché il logaritmo di 2 non è una frazione
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:arco, raro:cristalli
concetti: definizione di logaritmo; proprietà dei logaritmi; cambiamento di base; proprietà delle potenze; equazioni esponenziali; numero e e crescita continua; tempo di raddoppio
fonti: Matematica di base, dispensa del corso (capitoli su potenze, logaritmi e numeri irrazionali); Euclide, Elementi, libro IX, proposizione 14 (unicità della scomposizione in fattori primi, nella forma antica)
c-lg2: log10(2)
---
## Che cosa si dimostra e perché {#scopo}

Il secondo capitolo di campo di questo pianeta ha presentato le proprietà dei logaritmi con un ragionamento informale: il logaritmo è un esponente, e quindi le sue proprietà sono quelle delle potenze lette al contrario. Questo modulo trasforma il ragionamento in dimostrazioni complete, con ogni passaggio giustificato, e aggiunge un risultato sorprendente: il logaritmo decimale di 2, il numero 0,30103 che compariva in tutte le tavole, è impossibile da scrivere come frazione. Le dimostrazioni usano soltanto la definizione di logaritmo, le proprietà delle potenze e un fatto dell'aritmetica che si studia nelle scuole: ogni numero intero maggiore di 1 si scompone in un solo modo come prodotto di numeri primi.

Nel seguito $a$ è una base positiva diversa da 1, e $x$, $y$ sono numeri positivi.

## Un fatto preliminare: l'esponenziale non si ripete {#iniettiva}

Tutte le dimostrazioni si appoggiano su un fatto: due potenze della stessa base con esponenti diversi sono diverse. In simboli, se $a^u = a^v$ allora $u = v$. Il fatto discende dalla monotonia: per $a > 1$ la funzione $a^x$ è strettamente crescente, perché se $u < v$ allora $a^v = a^u \cdot a^{v-u}$ e $a^{v-u} > 1$ quando l'esponente è positivo; per $0 < a < 1$ è strettamente decrescente per lo stesso motivo. Una funzione strettamente monotona non assume mai due volte lo stesso valore. Questo garantisce che il logaritmo sia ben definito: per ogni $x$ positivo esiste un solo esponente $u$ tale che $a^u = x$.

## Il logaritmo del prodotto {#prodotto}

::: legge Teorema
$\log_a(xy) = \log_a x + \log_a y$.
:::

*Dimostrazione.* Si pongano $u = \log_a x$ e $v = \log_a y$. Per la definizione di logaritmo, $a^u = x$ e $a^v = y$. Moltiplicando membro a membro, $xy = a^u \cdot a^v = a^{u+v}$, per la proprietà del prodotto di potenze con la stessa base. Quindi $u + v$ è un esponente a cui elevare $a$ per ottenere $xy$; poiché tale esponente è unico, $\log_a(xy) = u + v = \log_a x + \log_a y$. ∎

La dimostrazione mostra con chiarezza il ruolo dell'unicità. Senza di essa si potrebbe dire soltanto che $u + v$ è uno dei possibili esponenti; con essa si conclude che è l'unico, e quindi che coincide con il logaritmo.

## Il logaritmo del quoziente e della potenza {#quoziente}

::: legge Teorema
$\log_a\dfrac{x}{y} = \log_a x - \log_a y$ e, per ogni numero reale $k$, $\log_a x^k = k\log_a x$.
:::

*Dimostrazione.* Per il quoziente si procede come per il prodotto: con $u$ e $v$ definiti come prima, $x/y = a^u/a^v = a^{u-v}$, e per l'unicità $\log_a(x/y) = u - v$. Per la potenza: con $u = \log_a x$ si ha $x = a^u$, e quindi $x^k = (a^u)^k = a^{ku}$ per la proprietà della potenza di potenza; per l'unicità $\log_a x^k = ku = k\log_a x$. ∎

La proprietà della potenza vale per ogni esponente reale $k$, oltre che per gli interi, perché la proprietà $(a^u)^k = a^{uk}$ vale per esponenti reali, come ricordato nel primo capitolo di campo. In particolare, con $k = 1/n$ si ottiene $\log_a \sqrt[n]{x} = \frac1n \log_a x$: il logaritmo trasforma le radici in divisioni.

## Il cambiamento di base {#base}

::: legge Teorema
Per ogni base $c$ positiva e diversa da 1, $\log_a x = \dfrac{\log_c x}{\log_c a}$.
:::

*Dimostrazione.* Sia $u = \log_a x$, cioè $a^u = x$. Applicando a entrambi i membri il logaritmo in base $c$, che è ben definito perché entrambi i membri sono positivi, si ha $\log_c(a^u) = \log_c x$. Per la proprietà della potenza il primo membro è $u\log_c a$. Poiché $a \neq 1$, $\log_c a \neq 0$, e si può dividere: $u = \log_c x/\log_c a$. ∎

Il passaggio in cui si divide per $\log_c a$ contiene la ragione per cui la base 1 è esclusa: con $a = 1$ il denominatore sarebbe zero. Ancora una volta una condizione della definizione, che sembrava una formalità, è proprio ciò che serve perché il teorema valga.

## Il logaritmo di 2 non è una frazione {#irrazionale}

Le tavole di Briggs riportavano $\log_{10} 2 \approx {{lg2|5}}$, con quattordici cifre. Viene da chiedersi se, con abbastanza cifre, il numero finisca o si ripeta, come accade alle frazioni. La risposta è no, e la dimostrazione è un piccolo gioiello di ragionamento per assurdo.

::: legge Teorema
$\log_{10} 2$ è un numero irrazionale.
:::

*Dimostrazione.* Si supponga, per assurdo, che $\log_{10} 2$ sia razionale, cioè che esistano due interi positivi $p$ e $q$ con $\log_{10} 2 = p/q$. Il numero è positivo perché $2 > 1$, quindi $p$ e $q$ si possono prendere positivi. Per la definizione di logaritmo

$$10^{p/q} = 2 .$$

Elevando entrambi i membri alla potenza $q$ si ottiene $10^p = 2^q$, cioè $2^p \cdot 5^p = 2^q$. Il primo membro contiene il fattore primo 5, almeno una volta perché $p \geq 1$; il secondo membro è una potenza di 2 e non contiene il fattore 5. Due scomposizioni in fattori primi diverse dello stesso numero contraddicono l'unicità della scomposizione. L'ipotesi è quindi falsa, e $\log_{10} 2$ è irrazionale. ∎

Lo stesso ragionamento dimostra che sono irrazionali $\log_{10} 3$, $\log_2 3$ e, in generale, $\log_a b$ ogni volta che $a$ e $b$ sono interi maggiori di 1 che non sono potenze di uno stesso intero. Per esempio $\log_4 8 = 3/2$ è razionale, perché $4 = 2^2$ e $8 = 2^3$ sono potenze di 2.

## Una conseguenza musicale {#musica}

Il risultato ha un'applicazione inattesa nella musica. Un'ottava corrisponde a un rapporto di frequenze pari a 2, una quinta giusta a un rapporto di 3/2. Ci si può chiedere se, salendo per quinte giuste, si torni prima o poi esattamente su un'ottava di partenza. Servirebbero due interi $m$ e $n$ con $(3/2)^m = 2^n$, cioè $3^m = 2^{m+n}$, impossibile per l'unicità della scomposizione: un numero dispari non è mai una potenza di 2. In termini di logaritmi, $\log_2 \frac32$ è irrazionale. Salendo di dodici quinte si arriva vicinissimi a sette ottave, senza raggiungerle esattamente; la piccola differenza, nota ai musicisti come comma pitagorico, è la ragione per cui gli strumenti a tastiera moderni usano un temperamento che distribuisce l'errore su tutte le note.

## Una disuguaglianza e la regola del 70 {#disuguaglianza}

L'ultima dimostrazione del modulo spiega un fatto che si incontra nei problemi di ogni giorno: la regola del 70, usata per stimare il tempo di raddoppio, dà sempre un risultato un po' troppo breve quando il tasso è alto. La spiegazione richiede una disuguaglianza dimostrata da Jakob Bernoulli alla fine del Seicento e il principio di induzione.

::: legge Disuguaglianza di Bernoulli
Per ogni numero reale $y \geq -1$ e per ogni intero $n \geq 1$ vale $(1 + y)^n \geq 1 + ny$.
:::

Per $n = 1$ i due membri sono uguali. Si supponga la disuguaglianza vera per un certo $n$ e si moltiplichino entrambi i membri per $1 + y$, che è un numero positivo o nullo e quindi conserva il verso:

$$(1 + y)^{n+1} \geq (1 + ny)(1 + y) = 1 + (n + 1)y + ny^2 \geq 1 + (n + 1)y .$$

L'ultimo passaggio usa il fatto che $ny^2$ non è mai negativo. La disuguaglianza vale quindi anche per $n + 1$, e per induzione vale per ogni intero positivo.

Ora si scelga un numero reale $x$ e, per ogni $n$ abbastanza grande da avere $x/n \geq -1$, si ponga $y = x/n$. La disuguaglianza diventa $(1 + x/n)^n \geq 1 + x$. Il capitolo sul numero $e$ ha mostrato che il membro sinistro tende a $e^x$ quando $n$ cresce; una disuguaglianza fra i termini di una successione si conserva nel limite, quindi

$$e^x \geq 1 + x \qquad \text{per ogni } x .$$

Applicando il logaritmo naturale, che è crescente, si ottiene per ogni $x > -1$ la forma equivalente $\ln(1 + x) \leq x$, con l'uguaglianza soltanto per $x = 0$.

La conseguenza per il tempo di raddoppio è immediata. Con un tasso $r$ per intervallo il valore esatto è $\ln 2/\ln(1 + r)$, e il denominatore è minore di $r$: il tempo esatto è quindi sempre maggiore di $\ln 2/r \approx 0{,}693/r$. Con un tasso del 5% il valore esatto è di 14,2 intervalli, la stima $69{,}3/5$ dà 13,9 e la regola del 70 dà 14. Sostituire 69,3 con 70 compensa in parte la differenza per i tassi di qualche punto percentuale, i più comuni negli interessi bancari. Per le alghe delle serre, che crescono del 30% al giorno, la regola del 70 dà 2,3 giorni contro i 2,6 del calcolo esatto: lo scarto supera il dieci per cento, e la dimostrazione dice da quale parte sta l'errore.

## Domande di controllo {#controllo}

::: esercizio Dove serve l'unicità [medio]
Nella dimostrazione della proprietà del prodotto, quale passaggio richiede che la funzione esponenziale sia iniettiva? Che cosa si potrebbe concludere senza quel fatto?
>>> soluzione
Il passaggio finale, in cui da $a^{u+v} = xy$ si conclude $\log_a(xy) = u + v$. Senza l'iniettività si saprebbe soltanto che $u + v$ è uno degli esponenti che danno $xy$, e il logaritmo, definito come l'esponente, potrebbe essere un altro.
:::

::: esercizio Un logaritmo razionale [avanzato]
Dimostra che $\log_8 32$ è razionale e calcolalo; spiega perché la dimostrazione di irrazionalità del modulo non si applica.
>>> soluzione
$8 = 2^3$ e $32 = 2^5$, quindi $8^{5/3} = 2^5 = 32$ e $\log_8 32 = 5/3$. La dimostrazione per assurdo arriverebbe a $8^p = 32^q$, cioè $2^{3p} = 2^{5q}$, che è possibile con $3p = 5q$: le due basi sono potenze dello stesso primo e la contraddizione sui fattori primi scompare.
:::

::: esercizio Bernoulli senza calcolatrice [medio]
Usa la disuguaglianza di Bernoulli per dimostrare che $1{,}01^{100} \geq 2$. Che cosa dice il risultato su un capitale che rende l'1% all'anno?
>>> soluzione
Con $y = 0{,}01$ e $n = 100$ si ottiene $1{,}01^{100} \geq 1 + 100 \cdot 0{,}01 = 2$. Il capitale raddoppia quindi in non più di cento anni; il valore vero di $1{,}01^{100}$ è circa 2,70, e il raddoppio avviene dopo circa settanta anni, come prevede la regola del 70.
:::
