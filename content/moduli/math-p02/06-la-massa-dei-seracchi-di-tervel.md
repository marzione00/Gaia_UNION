---
id: m06
titolo: La massa dei seracchi di Tervel
sottotitolo: Quanto pesa una torre di ghiaccio misurata a occhio? Una stima con intervalli invece che con numeri, le regole per sommare e moltiplicare intervalli, l'allargamento che nasce quando la stessa grandezza compare due volte, il completamento del quadrato che lo elimina e una distanza di sicurezza scelta per il caso peggiore
tipo: stima
livello: applica
minuti: 35
luogo: raro:seracchi
concetti: aritmetica degli intervalli e scelte robuste; grandezze, unità e scale; disuguaglianza fra media aritmetica e media geometrica
fonti: Matematica di base, dispensa del corso, argomento avanzato P02 «Vettori, matrici, dati e vincoli», paragrafi «Misure incerte e calcoli con intervalli» e «Una scelta che resiste all'incertezza», e problemi AV-P02.07 e AV-P02.08; per la densità del ghiaccio compatto, circa 917 kg/m³, le tabelle di fisica; le misure dei seracchi sono stime di fantasia
---
## Torri di ghiaccio {#torri}

Ai Seracchi di Tervel il ghiacciaio, scendendo su un gradino della roccia, si spacca in sette torri, la più alta delle quali arriva a 17 m. Il colore azzurro viene dal ghiaccio stesso: in uno spessore di qualche metro l'acqua trattiene un poco del rosso, e la luce che ne esce è soprattutto blu. A {{Tc|0}} °C il ghiacciaio avanza lentissimo, deformandosi come un fluido molto denso, e nel giro di anni alcune torri cadono e altre si formano. Agenore Mancinelli, il responsabile della miniera di ghiaccio della colonia {{colonia}}, vuole sapere quanto pesa il seracco più alto, per decidere se valga la pena di estrarlo e a quale distanza tenere il cantiere.

Nessuno può misurare un seracco con un metro a nastro. Fosca Benvenuti e i compagni lo stimano da lontano, con un telemetro e qualche fotografia, e Romilda Ferracuti chiede di scrivere ogni misura come un intervallo che contiene sicuramente il valore vero.

## Le misure come intervalli {#intervalli}

L'altezza è fra 16 e 18 m, la larghezza fra 8 e 10 m, lo spessore fra 6 e 8 m. Il seracco è irregolare, e la classe lo approssima con un blocco, sapendo che questo è un'altra fonte di incertezza. Per la densità Lamberto Lucchesini suggerisce di partire dal ghiaccio compatto, circa 917 kg/m³, e di scendere a 900 per tenere conto di qualche bolla e di qualche fessura: la densità sta fra 900 e 920 kg/m³.

Romilda spiega che un intervallo tace su quale valore sia più probabile, e dice soltanto che il valore vero sta lì dentro. I calcoli con gli intervalli devono quindi dare intervalli che contengono tutti i risultati possibili.

## Sommare e moltiplicare intervalli {#regole}

Se $x$ sta in $[a;b]$ e $y$ in $[c;d]$, la somma $x+y$ sta in $[a+c;b+d]$: il più piccolo risultato possibile si ottiene sommando i due estremi inferiori, il più grande sommando i superiori. La differenza $x-y$ sta invece in $[a-d;b-c]$, perché il risultato più piccolo nasce dal $x$ più piccolo meno il $y$ più grande. Per il prodotto, se tutti i numeri sono positivi, l'intervallo va dal prodotto degli estremi inferiori a quello dei superiori.

Il volume del blocco sta quindi fra $16\cdot8\cdot6=768$ m³ e $18\cdot10\cdot8=1440$ m³, la massa fra $768\cdot900\approx6{,}9\cdot10^5$ kg e $1440\cdot920\approx1{,}32\cdot10^6$ kg. Il seracco pesa fra settecento e milletrecento tonnellate. Fosca nota che l'intervallo è largo: il valore più grande è quasi il doppio del più piccolo, benché ogni singola misura fosse incerta soltanto del 10–15%. Nel prodotto le incertezze relative si sommano, e tre misure incerte allargano molto il risultato.

Quando i segni possono cambiare, la regola del prodotto richiede più attenzione. Romilda propone un esempio: una variazione di temperatura compresa fra $-2$ e $3$ gradi, moltiplicata per un coefficiente fra 4 e 5. I quattro prodotti degli estremi valgono $-8$, $-10$, $12$ e $15$, e l'intervallo del prodotto va dal più piccolo al più grande: $[-10;15]$. Fissato uno dei due fattori, il prodotto varia linearmente con l'altro, e i suoi valori estremi stanno agli estremi dell'intervallo: basta quindi controllare i quattro vertici.

Lamberto aggiunge un'altra fonte di incertezza: il seracco non è un blocco. Le sue pareti sono irregolari, e il volume vero sta fra la metà e la totalità del volume del blocco che lo contiene. Moltiplicando per un fattore di forma fra 0,5 e 1, la massa scende a un intervallo fra circa 345 e 1320 tonnellate. Fosca osserva che questa incertezza pesa più di tutte le misure con il telemetro, e che misurare meglio l'altezza servirebbe a poco finché la forma resta così incerta. Per ridurre l'intervallo conviene fotografare il seracco da più lati e ricostruirne il profilo.

## Quando una grandezza compare due volte {#dipendenza}

Per la base dello scavo Agenore vuole un rettangolo con un perimetro di 20 m, già fissato dalle barriere disponibili. Un lato misura $x$, fra 4 e 6 m, e l'altro $10-x$. L'area è $x\,(10-x)$. Fosca applica le regole: $x$ sta in $[4;6]$, $10-x$ anche, e il prodotto sta in $[16;36]$.

Romilda chiede di controllare con qualche valore: con $x=4$ l'area è 24, con $x=5$ è 25, con $x=6$ di nuovo 24. Nessun valore si avvicina a 16 o a 36. L'intervallo di Fosca contiene i valori veri, ma è molto più largo del necessario. La ragione è che le regole trattano $x$ e $10-x$ come due grandezze indipendenti, mentre sono legate: quando un lato è il più piccolo possibile, l'altro è il più grande. Le regole considerano anche combinazioni impossibili, come entrambi i lati di 4 m.

La cura è riscrivere l'espressione in modo che $x$ compaia una volta sola. Completando il quadrato, $x\,(10-x)=25-(x-5)^2$. Con $x$ in $[4;6]$, $x-5$ sta in $[-1;1]$, il suo quadrato in $[0;1]$, e l'area in $[24;25]$: l'intervallo esatto. Fosca riconosce la disuguaglianza fra le medie: a perimetro fissato, l'area massima si ha con il quadrato di lato 5 m. Romilda ne trae la regola pratica: prima di calcolare con gli intervalli, conviene scrivere l'espressione con il minor numero possibile di ripetizioni della stessa grandezza.

## Una distanza per il caso peggiore {#sicurezza}

Resta la distanza del cantiere. Se il seracco crollasse, i blocchi potrebbero arrivare a una distanza paragonabile alla sua altezza. Agenore vuole una regola che sia sicura per qualunque altezza ammessa, e Romilda sottolinea la differenza fra due richieste. Chiedere che la distanza superi l'altezza per ogni valore dell'intervallo significa usare l'estremo superiore, 18 m. Chiedere che la superi per almeno un valore ammesso significherebbe accontentarsi di 16 m, e lasciare il cantiere esposto se il seracco fosse più alto. Una scelta che deve resistere all'incertezza si confronta con il caso più sfavorevole.

Agenore fissa la distanza a 25 m, con un margine ulteriore per i blocchi che rotolano, e scrive nel piano del cantiere sia la regola sia il numero da cui deriva. Quanto all'estrazione, settecento tonnellate di ghiaccio sono già abbastanza da giustificare il lavoro: anche l'estremo inferiore dell'intervallo basta alla decisione, e una misura più precisa la cambierebbe di poco.

## Che cosa resta {#bilancio}

Una misura incerta si scrive come un intervallo che contiene sicuramente il valore vero. La somma di intervalli si calcola dagli estremi corrispondenti, la differenza incrociandoli, il prodotto controllando i quattro prodotti degli estremi. Nei prodotti le incertezze relative si sommano. Quando la stessa grandezza compare più volte, le regole danno un intervallo troppo largo, e riscrivere l'espressione con una sola occorrenza, per esempio completando il quadrato, lo restringe. Una decisione robusta rispetta il vincolo per ogni valore ammesso, cioè nel caso peggiore. Il seracco pesa fra settecento e milletrecento tonnellate, e il cantiere sta a 25 m.

## Domande di controllo {#controllo}

::: esercizio Il seracco più piccolo [medio]
Un seracco ha altezza fra 10 e 11 m, larghezza fra 5 e 6 m e spessore fra 4 e 5 m. Fra quali valori sta il suo volume? E la sua massa, con densità fra 900 e 920 kg/m³?
>>> soluzione
Volume fra $10\cdot5\cdot4=200$ e $11\cdot6\cdot5=330$ m³. Massa fra $1{,}8\cdot10^5$ e circa $3{,}04\cdot10^5$ kg.
:::

::: esercizio Un prodotto con i segni [medio]
Calcola l'intervallo del prodotto $xy$ con $x$ in $[-3;1]$ e $y$ in $[2;4]$.
>>> soluzione
I prodotti degli estremi sono $-6$, $-12$, $2$, $4$: l'intervallo è $[-12;4]$.
:::

::: esercizio La stessa grandezza due volte [medio]
Per $x$ in $[1;2]$, calcola $x^2-3x+2$ con le regole degli intervalli, applicate separatamente a $x^2$ e a $3x$, e confronta con l'intervallo esatto ottenuto dalla scrittura $(x-\tfrac32)^2-\tfrac14$.
>>> soluzione
Con le regole: $x^2$ in $[1;4]$, $3x$ in $[3;6]$, quindi $[1-6+2;\,4-3+2]=[-3;3]$. Con il quadrato: $x-\tfrac32$ in $[-\tfrac12;\tfrac12]$, il quadrato in $[0;\tfrac14]$, l'espressione in $[-\tfrac14;0]$.
:::
