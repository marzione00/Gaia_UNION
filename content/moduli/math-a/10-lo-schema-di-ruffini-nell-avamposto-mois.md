---
id: m10
titolo: Lo schema di Ruffini nell'avamposto Mois
sottotitolo: Il registratore dell'avamposto che studia l'erosione converte ogni lettura di torbidità in concentrazione di sedimenti con un polinomio di quarto grado; lo schema di Ruffini lo valuta con quattro moltiplicazioni invece di dieci, fornisce insieme il quoziente, controlla gli zeri candidati e riduce gli errori di arrotondamento
tipo: strumento
livello: applica
minuti: 35
luogo: sito:avamposto
concetti: regola di Ruffini; teorema del resto; zeri di un polinomio; fattorizzazione e zeri; criterio delle radici razionali
fonti: Matematica di base, dispensa del corso, approfondimento «Dagli zeri alla struttura di un polinomio», esercizio svolto A.10; capitolo «Algebra», paragrafi sul teorema del resto e sulla regola di Ruffini; William George Horner, A new method of solving numerical equations of all orders, Philosophical Transactions, 1819; il polinomio di taratura è di fantasia
---
## Il registratore dei sedimenti {#registratore}

L'Excubitorium Mois sorge a 1,9 km dalla base di {{colonia}}, e i sei ricercatori che vi lavorano studiano l'erosione dei versanti, il trasporto dei sedimenti e la specie endemica Hexaponeella collina. Nel torrente che scende dalle colline Tiberio Sangalli ha installato una sonda che misura la torbidità dell'acqua, cioè quanto l'acqua diffonde la luce, dieci volte al secondo. La grandezza che interessa è un'altra: la concentrazione dei sedimenti sospesi, in grammi per litro. In laboratorio Tiberio ha tarato la sonda, e ha trovato che una buona relazione fra la lettura $T$ della sonda e la concentrazione $C$ è un polinomio di quarto grado:
$$C(T)=0{,}002\,T^4-0{,}05\,T^3+0{,}4\,T^2+1{,}2\,T+0{,}5.$$
Il registratore dell'avamposto è vecchio e lento, e deve convertire ogni lettura prima che arrivi la successiva. Ilde Vaccari, in visita con Graziella Ingrassia, chiede come faccia a starci dentro.

## Contare le operazioni {#operazioni}

Valutare il polinomio nel modo più ovvio significa calcolare le potenze di $T$, moltiplicarle per i coefficienti e sommare. Calcolando ogni potenza da capo, $T^4$ richiede tre moltiplicazioni, $T^3$ due, $T^2$ una, e poi servono quattro moltiplicazioni per i coefficienti: dieci in tutto, più quattro somme. Conservando le potenze già calcolate si scende a sette moltiplicazioni. Il registratore ne fa quattro.

Il trucco sta nel raccogliere: 
$$C(T)=\Big(\big((0{,}002\,T-0{,}05)\,T+0{,}4\big)\,T+1{,}2\Big)\,T+0{,}5.$$
Si parte dal coefficiente principale, si moltiplica per $T$, si somma il coefficiente successivo, e si ripete. Sono esattamente i passi della regola di Ruffini, dove il numero per cui si moltiplica è il valore di $T$. Per un polinomio di grado $n$ servono $n$ moltiplicazioni e $n$ somme.

## Un esempio con la sonda {#esempio}

Con una lettura $T=10$, la tabella di Ruffini con i coefficienti 0,002, $-0{,}05$, 0,4, 1,2 e 0,5 dà:

| | 0,002 | $-0{,}05$ | 0,4 | 1,2 | 0,5 |
|---|---|---|---|---|---|
| $T=10$ | | 0,02 | $-0{,}3$ | 1 | 22 |
| | 0,002 | $-0{,}03$ | 0,1 | 2,2 | 22,5 |

L'ultimo numero è il valore: $C(10)=22{,}5$ g/L. Ilde controlla con le potenze: $0{,}002\cdot10\,000-0{,}05\cdot1000+0{,}4\cdot100+12+0{,}5=20-50+40+12+0{,}5=22{,}5$. Lo stesso numero, con più fatica. Graziella fa notare che il risultato è il resto della divisione di $C(T)$ per $T-10$, come dice il teorema del resto, e che i numeri intermedi della riga, 0,002, $-0{,}03$, 0,1 e 2,2, sono i coefficienti del quoziente.

## Meno errori di arrotondamento {#arrotondamenti}

Il registratore lavora con poche cifre, e ogni operazione arrotonda il risultato. Il metodo delle potenze somma numeri grandi di segno opposto, come 20, $-50$ e 40, per ottenere un risultato più piccolo di ciascuno: gli errori di arrotondamento sui numeri grandi pesano molto sul risultato. Lo schema di Ruffini mantiene i numeri intermedi più piccoli, e fa meno operazioni, quindi accumula meno errori. Tiberio ha confrontato le due strade sul registratore, con quattro cifre significative: lo schema dà sempre il valore corretto alla terza cifra, le potenze sbagliano a volte la seconda per letture alte.

## Lo strumento per cercare gli zeri {#zeri}

Lo stesso schema serve per provare i candidati di uno zero. Tiberio, per un altro modello, quello del volume di sedimento depositato in un bacino in funzione del tempo, deve risolvere $t^3-6t^2+11t-6=0$. Il criterio delle radici razionali dà i candidati $\pm1,\pm2,\pm3,\pm6$. Lo schema con $t=1$, sui coefficienti 1, $-6$, 11, $-6$, produce 1, $-5$, 6 e resto 0: $t=1$ è uno zero, e il quoziente è $t^2-5t+6=(t-2)(t-3)$. Il polinomio si scompone in $(t-1)(t-2)(t-3)$ con una sola tabella e una scomposizione di secondo grado. Ogni candidato provato costa tre moltiplicazioni, e quando il resto è zero lascia in mano il quoziente pronto per il passo successivo.

## Lo schema ripetuto {#ripetuto}

Tiberio mostra un uso meno noto dello schema. Le letture della sonda, nei giorni normali, restano vicine a 10, e gli interessa sapere come cambia la concentrazione per piccoli scarti da quel valore. Si riparte dal quoziente appena trovato, 0,002, $-0{,}03$, 0,1, 2,2, e lo si divide di nuovo per $T-10$: la riga dà 0,002, $-0{,}01$, 0, e resto 2,2. Dividendo ancora il nuovo quoziente si ottiene il resto 0,1, poi il resto 0,03, e resta il coefficiente principale 0,002. I resti successivi sono i coefficienti del polinomio scritto nelle potenze di $T-10$:
$$C(T)=22{,}5+2{,}2\,(T-10)+0{,}1\,(T-10)^2+0{,}03\,(T-10)^3+0{,}002\,(T-10)^4.$$
Ilde controlla con $T=11$: $22{,}5+2{,}2+0{,}1+0{,}03+0{,}002=24{,}832$, e con le potenze si ottiene lo stesso numero. La nuova forma dice subito che, vicino a 10, ogni unità di lettura in più vale circa 2,2 g/L, e che gli altri termini contano poco finché lo scarto è piccolo: per $T=10{,}5$ i termini dopo il secondo sommano a circa 0,03 g/L. È lo stesso polinomio, riscritto attorno al punto che interessa, con quattro tabelle di Ruffini.

## Due controlli rapidi {#controlli}

Tiberio usa due controlli che non richiedono tabelle. Il valore in 1 è la somma dei coefficienti: per la taratura della sonda, $C(1)=0{,}002-0{,}05+0{,}4+1{,}2+0{,}5=2{,}052$, e lo schema con $T=1$ deve dare lo stesso numero. Il valore in $-1$ è la somma dei coefficienti con i segni alternati a partire dal termine noto. Se la somma dei coefficienti di un polinomio è zero, 1 è uno zero, e il fattore $x-1$ si estrae subito: è il caso di $t^3-6t^2+11t-6$, la cui somma dei coefficienti è $1-6+11-6=0$. Ilde aggiunge il controllo alla sua lista: prima di provare i candidati con lo schema, guardare la somma dei coefficienti.

## Lo schema e la tabella dei segni {#tabella}

Per gli intervalli in cui la concentrazione supera una soglia, Tiberio può evitare di risolvere equazioni di quarto grado, perché lo schema calcola in pochi istanti cento valori della taratura, uno per ogni lettura possibile della sonda, e la tabella dei segni di $C(T)-s$, con $s$ la soglia, si legge direttamente dai valori. Dove due valori consecutivi hanno segni opposti c'è uno zero, e lì il registratore infittisce i calcoli. Ilde osserva che lo schema, nato per dividere, è diventato uno strumento per esplorare: valutare è il primo passo di ogni ricerca di zeri.

## Una storia doppia {#storia}

Ilde ha letto alla colonia che lo schema si chiama in modi diversi a seconda dei paesi. Paolo Ruffini lo descrisse nel 1804, in una memoria sulla determinazione delle radici delle equazioni numeriche; William George Horner lo presentò alla Royal Society nel 1819, come parte di un metodo per approssimare le radici. Procedimenti equivalenti erano noti secoli prima ai matematici cinesi, che li usavano per estrarre radici di equazioni numeriche. Lo strumento è nato più volte per la stessa ragione: chi calcolava a mano voleva fare meno operazioni possibile.

## Che cosa resta {#bilancio}

Lo schema di Ruffini valuta un polinomio di grado $n$ con $n$ moltiplicazioni e $n$ somme, raccogliendo la variabile a partire dal coefficiente principale. L'ultimo numero della riga è il valore del polinomio, cioè il resto della divisione per $x-r$, e gli altri sono i coefficienti del quoziente. Il metodo è rapido, riduce gli errori di arrotondamento e serve a provare gli zeri candidati lasciando il quoziente pronto. Il registratore dell'avamposto continua a convertire dieci letture al secondo, quattro moltiplicazioni alla volta.

## Domande di controllo {#controllo}

::: esercizio Valutare con lo schema [medio]
Valuta $P(x)=2x^4-3x^3+x-5$ in $x=2$ con lo schema di Ruffini, e scrivi il quoziente della divisione per $x-2$.
>>> soluzione
Coefficienti 2, $-3$, 0, 1, $-5$. Riga: 2, 1, 2, 5, resto 5. $P(2)=5$; quoziente $2x^3+x^2+2x+5$.
:::

::: esercizio Contare le moltiplicazioni [medio]
Quante moltiplicazioni servono per valutare un polinomio di grado 10 con lo schema, e quante calcolando ogni potenza da capo?
>>> soluzione
Con lo schema 10. Da capo, le potenze richiedono $9+8+\dots+1=45$ moltiplicazioni, più 10 per i coefficienti: 55.
:::

::: esercizio Uno zero fra i candidati [medio]
Scomponi $x^3-2x^2-5x+6$ provando i candidati con lo schema.
>>> soluzione
Candidati $\pm1,\pm2,\pm3,\pm6$. Con 1: riga 1, $-1$, $-6$, resto 0. Quoziente $x^2-x-6=(x-3)(x+2)$. Scomposizione $(x-1)(x-3)(x+2)$.
:::

::: esercizio La somma dei coefficienti [medio]
Senza tabelle, decidi se 1 o $-1$ sono zeri di $2x^4-3x^3-x^2+3x-1$.
>>> soluzione
Somma dei coefficienti $2-3-1+3-1=0$: 1 è uno zero. Con $-1$: $2+3-1-3-1=0$: anche $-1$ è uno zero.
:::
