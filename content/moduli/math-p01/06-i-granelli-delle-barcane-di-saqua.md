---
id: m06
titolo: I granelli delle barcane di Saqua
sottotitolo: Quante domande con risposta sì o no servono per individuare un solo granello in una duna? Una stima del numero dei granelli con le potenze di dieci, il logaritmo in base 2 che riduce un'incertezza enorme a poche domande, il tempo delle torri di Hanoi con sessantaquattro dischi e la crescita dei numeri di Catalan
tipo: stima
livello: applica
minuti: 35
luogo: raro:barcane
concetti: albero delle decisioni e limite inferiore; ricerca binaria e ordine di grandezza del costo; torri di Hanoi e ottimalità; numeri di Catalan
fonti: Matematica di base, dispensa del corso, argomento avanzato P01 «Ragionamento, conteggio e infinito», paragrafi «Trovare un numero con poche domande» e «Parentesi, cammini e alberi: i numeri di Catalan», con il sottoparagrafo «Una regola ricorsiva può contenere un'intera famiglia»; le misure della duna sono stime arrotondate
---
## Un granello fra tutti {#domanda}

Alle Barcane di Saqua sei dune a forma di mezzaluna, alte da 2,8 a 6,5 m, avanzano lentamente spinte dal vento, che qui soffia quasi sempre da sud. Taoni gioca con la sabbia della duna più alta e propone alla classe un indovinello: se lei sceglie in segreto un granello della duna, quante domande con risposta sì o no servono, al più, per trovarlo?

Cesira Bellincioni ricorda il risultato dell'avamposto Vaten: con $k$ domande si distinguono al più $2^k$ possibilità, e dividendo a metà a ogni domanda si raggiunge questo limite. Il numero di domande è quindi il più piccolo $k$ con $2^k$ almeno uguale al numero di granelli. Resta da stimare quanti granelli contenga una duna.

## Il volume della duna {#volume}

La duna più alta misura 6,5 m nel punto più elevato. Taoni la percorre a passi e trova che la base occupa grosso modo un quadrato di 60 m di lato, corna comprese. Lo spessore della sabbia va da zero ai bordi a 6,5 m sulla cresta; come spessore medio la classe sceglie un terzo dell'altezza massima, circa 2 m, che è quello di un mucchio a forma di cono. Il volume è dunque circa $60\cdot60\cdot2=7200$ m³.

Nessuno di questi numeri è preciso. La base potrebbe essere di 40 m come di 70 m, lo spessore medio di 1,5 m come di 3 m. Cesira propone di tenere conto dell'incertezza alla fine, con un fattore complessivo.

## I granelli in un metro cubo {#granelli}

La sabbia delle dune ha granelli di circa un quarto di millimetro. Un granello sferico di diametro $0{,}25$ mm ha un volume di circa $\tfrac{\pi}{6}\,(0{,}25\cdot10^{-3})^3\approx8\cdot10^{-12}$ m³. Fra un granello e l'altro restano dei vuoti, e in una sabbia sciolta i granelli occupano circa il 60% del volume. In un metro cubo ci sono quindi circa $0{,}6/(8\cdot10^{-12})\approx7\cdot10^{10}$ granelli, settanta miliardi.

La duna intera ne contiene circa $7200\cdot7\cdot10^{10}\approx5\cdot10^{14}$, cinquecentomila miliardi. Taoni ripete il conto per le sei dune insieme, più piccole della prima, e arriva a qualche milione di miliardi di granelli in tutto il campo di dune.

## Quarantanove domande {#domande}

Per individuare un granello fra $5\cdot10^{14}$ servono $k$ domande con $2^k\ge5\cdot10^{14}$. La classe usa la regola $2^{10}\approx10^3$: $2^{40}\approx10^{12}$, $2^{48}\approx2{,}8\cdot10^{14}$, $2^{49}\approx5{,}6\cdot10^{14}$. Bastano 49 domande. Una ricerca che chiedesse «è questo?» granello per granello richiederebbe, nel caso peggiore, cinquecentomila miliardi di domande.

Ora Cesira torna sull'incertezza. Il volume della duna può essere sbagliato di un fattore 3, il diametro dei granelli di un fattore che, elevato al cubo, cambia il conteggio di un fattore 8. Combinando le due incertezze, la stima più bassa e quella più alta del numero dei granelli differiscono di un fattore 24 circa. Sembra un'incertezza enorme, ma sul numero di domande pesa poco: un fattore 24 corrisponde a $\log_2 24\approx4{,}6$ domande. La risposta sta fra 47 e 52 domande, e 49 è la stima centrale.

Taoni osserva che il logaritmo comprime l'incertezza: sbagliare di un fattore 10 il numero dei granelli cambia la risposta di poco più di tre domande. Per questo il costo della ricerca binaria si stima bene anche quando la dimensione del problema è nota soltanto come ordine di grandezza.

## Domande sulle coordinate {#coordinate}

Per rendere concreta la strategia, la classe immagina di dividere la duna con piani immaginari. La prima domanda chiede se il granello sta nella metà nord o nella metà sud, la seconda se sta nella metà est o in quella ovest del pezzo rimasto, la terza se sta nella metà superiore o inferiore, e così via, alternando le tre direzioni. Ogni domanda dimezza il volume in cui il granello può trovarsi. Dopo 49 domande il volume rimasto è circa $7200/2^{49}$ m³, cioè circa $1{,}3\cdot10^{-11}$ m³, appena più grande di un granello: le domande hanno ridotto la duna a una sola cella con un solo granello dentro.

## Le cifre di un numero {#cifre}

Nazzareno Pagliarani aggiunge un altro modo di leggere lo stesso risultato. Per numerare tutti i granelli della duna in base 2 servono numeri di 49 cifre binarie, perché un numero intero positivo $N$ ha $\lfloor\log_2N\rfloor+1$ cifre binarie. Le 49 domande non sono altro che le 49 cifre del numero del granello, chieste una alla volta. Scritti in base dieci, gli stessi numeri hanno 15 cifre.

Nazzareno porta poi un confronto che riguarda i calcolatori. Un programma che esegue un'operazione per ciascun numero da 1 a $N$ compie $N$ passi; se l'ingresso è il numero $N$ scritto con $k$ cifre binarie, quei passi sono circa $2^k$, una quantità esponenziale nella lunghezza dell'ingresso. Un programma che chiede le cifre una alla volta compie invece $k$ passi.

## Sessantaquattro dischi {#hanoi}

Il discorso sulle potenze di 2 porta la classe alle torri di Hanoi. Con 64 dischi il procedimento ricorsivo richiede $2^{64}-1$ mosse, e il modulo all'osservatorio dimostra che nessun procedimento può fare meglio. Con la regola $2^{10}\approx10^3$ si ha $2^{64}=2^4\cdot2^{60}\approx16\cdot10^{18}$; il valore esatto è circa $1{,}8\cdot10^{19}$.

A una mossa al secondo, senza mai fermarsi, servirebbero $1{,}8\cdot10^{19}$ secondi. Un anno terrestre ha circa $3{,}16\cdot10^7$ secondi, quindi il gioco durerebbe circa $5{,}8\cdot10^{11}$ anni terrestri, quasi seicento miliardi di anni, più di quaranta volte l'età dell'universo, stimata in circa 13,8 miliardi di anni. Sul pianeta, dove un anno dura {{year|0}} giorni, gli anni sarebbero più di novecento miliardi. Taoni nota il contrasto con la duna: 49 domande bastano per un granello fra cinquecentomila miliardi, perché ogni domanda dimezza i casi; 64 dischi bastano per un gioco che non finirebbe mai, perché ogni disco in più raddoppia le mosse.

## Quanto crescono i numeri di Catalan {#catalan}

Ai numeri di Catalan, che contano i telai delle serre di Rilo, Cesira applica lo stesso sguardo. Per $n$ grande una buona stima è $C_n\approx4^n/(n\sqrt{\pi n})$. Per $n=10$ la stima dà circa 18 700 contro il valore esatto di 16 796, l'11% in più; per $n=20$ dà circa $6{,}9\cdot10^9$ contro $6{,}56\cdot10^9$, il 6% in più. L'errore relativo diminuisce al crescere di $n$. I numeri di Catalan crescono quasi come $4^n$: ogni coppia di parentesi in più moltiplica le scritture per poco meno di quattro.

## Che cosa resta {#bilancio}

Il numero di domande con risposta sì o no necessarie per individuare un oggetto fra $N$ è il più piccolo $k$ con $2^k\ge N$, circa $\log_2N$. Il logaritmo comprime l'incertezza: un errore di un fattore 10 su $N$ cambia la risposta di poco più di tre domande, e una stima per ordini di grandezza basta. Le potenze di 2 lavorano anche nell'altra direzione, e le mosse delle torri di Hanoi raddoppiano a ogni disco aggiunto. Taoni rimette nella duna il granello che aveva scelto, e nessuno lo ritroverà con meno di 47 domande.

## Domande di controllo {#controllo}

::: esercizio Un granello di sabbia fine [medio]
Se i granelli avessero un diametro di 0,125 mm, metà di quello stimato, come cambierebbe il numero dei granelli? E il numero delle domande?
>>> soluzione
Il volume di un granello si divide per 8, quindi i granelli diventano 8 volte di più, circa $4\cdot10^{15}$. Le domande aumentano di $\log_2 8=3$, e diventano 52.
:::

::: esercizio Un milione di provette [medio]
Quante domande servono per individuare un oggetto fra un milione? E fra un miliardo?
>>> soluzione
$2^{19}=524\,288<10^6\le2^{20}$: 20 domande. Per un miliardo, $2^{30}\approx1{,}07\cdot10^9$: 30 domande.
:::

::: esercizio Trenta dischi [medio]
Quanto durerebbe il gioco delle torri di Hanoi con trenta dischi, a una mossa al secondo?
>>> soluzione
$2^{30}-1\approx1{,}07\cdot10^9$ mosse, cioè circa $1{,}07\cdot10^9$ secondi: circa 34 anni terrestri.
:::
