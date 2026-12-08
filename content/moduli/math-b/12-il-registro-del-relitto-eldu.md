---
id: m12
titolo: Il registro del relitto Eldu
sottotitolo: Nella memoria di un corriere precipitato, il registro dei dodici passi di bisezione con cui il computer di guida calcolò l'istante di accensione dei motori; un valore con il segno sbagliato, la metà sbagliata conservata per otto passi, e i controlli che permettono di trovare l'errore e di correggerlo usando soltanto i dati registrati
tipo: dati
livello: applica
minuti: 35
luogo: sito:relitto
concetti: metodo di bisezione; intervallo che contiene la radice; monotonia dimostrata senza derivate; unicità e monotonia stretta; certificazione di un'approssimazione; controllo nelle equazioni di partenza
fonti: Matematica di base, dispensa del corso, approfondimento «Esistenza, unicità e approssimazione», paragrafi «Esistenza e unicità sono risultati distinti» e «Bisezione: un intervallo che certifica la risposta», ed esercizi svolti B.02 e B.04; il registro e i dati di volo sono di fantasia
---
## La memoria del corriere {#memoria}

Il Naufragium Eldu è ciò che resta di un corriere precipitato sette anni fa mentre scendeva verso la colonia {{colonia}}. Con un'aria così rada la frenata dipendeva tutta dai motori, e i motori si guastarono. La commissione d'inchiesta recuperò la memoria del computer di guida, che conserva i registri di ogni calcolo dell'ultima discesa. Quirino Lazzarini ne porta una copia a scuola, perché uno di quei registri contiene un errore che il computer stesso scoprì e corresse, pochi secondi prima di accendere i motori.

Il calcolo riguardava l'istante di accensione. Il corriere scendeva in caduta libera, a 3000 m di quota e a 100 m/s verso il basso nell'istante preso come zero; acceso il motore, avrebbe frenato con una decelerazione netta di 12 m/s². L'accensione all'istante $t$ è corretta se la quota a quel momento è uguale allo spazio necessario per fermarsi:
$$F(t)=3000-100\,t-\frac{g\,t^2}{2}-\frac{(100+g\,t)^2}{2\cdot12}=0,$$
con $g={{g|2}}$ m/s². Il primo termine dopo 3000 è la quota persa scendendo, il secondo quella persa per l'accelerazione di gravità, l'ultimo lo spazio di frenata alla velocità raggiunta. L'equazione è di secondo grado e ha una formula, ma il computer usa la bisezione per tutte le equazioni, perché la procedura è sempre la stessa e il suo errore è sempre garantito.

## I dati {#dati}

Il registro riporta, per ogni passo, l'intervallo corrente $[a;b]$, il punto medio $m$ e il valore di $F(m)$ calcolato, in metri. L'intervallo iniziale era $[0;20]$ s, con $F(0)\approx2583{,}3$ e $F(20)\approx-3796{,}8$.

| passo | $a$ | $b$ | $m$ | $F(m)$ registrato |
|---|---|---|---|---|
| 1 | 0 | 20 | 10 | 130,3 |
| 2 | 10 | 20 | 15 | −1649,0 |
| 3 | 10 | 15 | 12,5 | −713,2 |
| 4 | 10 | 12,5 | 11,25 | 279,9 |
| 5 | 11,25 | 12,5 | 11,875 | −493,7 |
| 6 | 11,875 | 12,5 | 12,1875 | −602,8 |
| 7 | 12,1875 | 12,5 | 12,34375 | −657,8 |
| 8 | 12,34375 | 12,5 | 12,421875 | −685,5 |
| 9 | 12,421875 | 12,5 | 12,4609375 | −699,4 |
| 10 | 12,4609375 | 12,5 | 12,48046875 | −706,3 |
| 11 | 12,48046875 | 12,5 | 12,490234375 | −709,8 |
| 12 | 12,490234375 | 12,5 | 12,4951171875 | −711,5 |

Dopo dodici passi l'intervallo era $[12{,}4951;12{,}5]$ e il punto medio, 12,4976 s, era la proposta di accensione.

## Primo controllo: l'intervallo finale {#finale}

Iacopo Testoni guarda gli ultimi valori. Il registro dà $F(12{,}4951)\approx-711{,}5$, e $F(12{,}5)\approx-713{,}2$ era già stato calcolato al terzo passo. I due estremi dell'intervallo finale hanno lo stesso segno, mentre la bisezione dovrebbe conservare a ogni passo estremi di segno opposto. Inoltre i valori sono enormi: una radice dentro un intervallo lungo cinque millesimi di secondo richiederebbe che $F$ passasse da $-711$ a zero in quel tratto, mentre nei passi precedenti $F$ cambiava di qualche decina di metri ogni decimo di secondo.

Il computer fece proprio questo controllo prima di accendere: rilesse i valori agli estremi, trovò segni uguali e rifece il calcolo da capo. Iacopo vuole capire dove il registro abbia sbagliato, usando soltanto i dati.

## Secondo controllo: la monotonia {#monotonia}

Nerina Orlandini suggerisce di dimostrare prima come deve comportarsi $F$. Per $t>0$ ogni termine variabile diminuisce quando $t$ cresce: $-100\,t$ ha coefficiente negativo, $-g\,t^2/2$ diminuisce perché $t^2$ cresce, e $-(100+g\,t)^2/24$ diminuisce perché $100+g\,t$ è positivo e crescente. La funzione $F$ è quindi strettamente decrescente su $[0;20]$. Ha una sola radice, e i valori registrati, ordinati secondo $m$, devono diminuire.

Iacopo li ordina: $F(10)=130{,}3$, $F(11{,}25)=279{,}9$, $F(11{,}875)=-493{,}7$, $F(12{,}1875)=-602{,}8$, e così via. Il secondo valore è più grande del primo, benché $11{,}25>10$. È impossibile per una funzione decrescente. L'errore sta nel quarto passo.

## Terzo controllo: il valore atteso {#atteso}

Quanto avrebbe dovuto valere $F(11{,}25)$? Iacopo osserva che $F$ è un polinomio di secondo grado, e tre suoi valori corretti lo determinano: per esempio quelli in 10, 12,5 e 15, calcolati ai primi tre passi. Il polinomio di secondo grado che passa per $(10;\,130{,}3)$, $(12{,}5;\,-713{,}2)$ e $(15;\,-1649{,}0)$ vale in 11,25 circa $-279{,}9$. Il valore registrato ha la grandezza giusta e il segno opposto.

Quirino conosce la causa. Il pianeta è privo di un campo magnetico e ha un'aria sottile, e le particelle energetiche arrivano fino al suolo e attraversano l'elettronica di bordo. Una di esse può invertire un singolo bit in memoria. Nei numeri in virgola mobile il primo bit indica il segno, e la sua inversione cambia il segno del valore lasciandone intatta la grandezza. Con il segno sbagliato, il computer conservò $[11{,}25;12{,}5]$, una metà in cui la radice era assente, e da quel momento ogni punto medio diede un valore negativo e l'intervallo scivolò verso l'estremo destro.

Quirino aggiunge che i calcolatori di bordo si difendono da queste inversioni in più modi. Il più semplice è ripetere ogni calcolo critico e confrontare i risultati; un altro, usato su molti veicoli spaziali, è affidare lo stesso calcolo a tre unità indipendenti e accettare il risultato su cui almeno due concordano. Il corriere aveva una sola unità di guida e il controllo finale dei segni: un'inversione ogni tanto era attesa, e la procedura era stata scritta per accorgersene.

## La correzione {#correzione}

Ripartendo dal quarto passo con il segno corretto, si conserva $[10;11{,}25]$. I passi successivi danno $F(10{,}625)\approx-71{,}9$, $F(10{,}3125)\approx29{,}9$, $F(10{,}46875)\approx-20{,}8$, $F(10{,}390625)\approx4{,}6$, e dopo il dodicesimo passo l'intervallo è $[10{,}4004;10{,}4053]$. Agli estremi i segni sono opposti, e il punto medio, 10,4028 s, ha un errore inferiore a 0,0025 s. È il valore con cui il computer accese i motori.

Iacopo calcola che cosa avrebbe significato il valore sbagliato. Accendendo a 12,4976 s, il corriere si sarebbe trovato a circa 1079 m di quota a 207 m/s, e per fermarsi con 12 m/s² avrebbe avuto bisogno di circa 1790 m. Il controllo dei segni agli estremi, che costa due valutazioni di $F$, aveva evitato un errore di due secondi.

## Che cosa resta {#bilancio}

Un registro di bisezione si controlla con i suoi stessi numeri. Gli estremi dell'intervallo finale devono avere segni opposti; i valori registrati devono rispettare le proprietà dimostrate della funzione, come la monotonia; un valore sospetto si confronta con quello atteso da altri valori corretti. Un solo segno sbagliato fa conservare la metà sbagliata, e da quel momento l'intervallo si allontana dalla radice senza che la procedura se ne accorga. Un errore nei primi passi pesa molto più di uno negli ultimi. Il controllo dei segni agli estremi, prima di usare il risultato, costa poco e intercetta l'errore.

## Domande di controllo {#controllo}

::: esercizio La formula al posto della bisezione [medio]
Scrivi $F(t)$ nella forma $c_2t^2+c_1t+c_0$ con $g=8{,}591$ e verifica con la formula risolutiva che la radice positiva è circa 10,40 s.
>>> soluzione
$c_2=-g/2-g^2/24\approx-7{,}3707$, $c_1=-100-100\,g/12\approx-171{,}59$, $c_0=3000-10\,000/24\approx2583{,}33$. La radice positiva è $\dfrac{-c_1-\sqrt{c_1^2-4c_2c_0}}{2c_2}\approx10{,}405$ s.
:::

::: esercizio Un controllo a ogni passo [medio]
Proponi un controllo da eseguire a ogni passo, invece che alla fine, che avrebbe scoperto l'errore già al quarto passo. Quanto costa in calcoli?
>>> soluzione
Poiché $F$ è decrescente, ogni nuovo valore $F(m)$ deve stare fra i valori agli estremi dell'intervallo corrente: al quarto passo $279{,}9$ supera $F(10)=130{,}3$. Il controllo richiede un confronto per passo e nessuna nuova valutazione di $F$.
:::

::: esercizio Un errore all'ultimo passo [medio]
Se il bit si fosse invertito al dodicesimo passo invece che al quarto, quanto sarebbe stato grande l'errore sull'istante di accensione?
>>> soluzione
Al dodicesimo passo l'intervallo è lungo $20/2^{11}\approx0{,}0098$ s; scegliere la metà sbagliata porta a un intervallo lungo circa 0,005 s adiacente a quello giusto, con un errore inferiore a 0,01 s, trascurabile. Un errore all'inizio pesa molto più di uno alla fine.
:::
