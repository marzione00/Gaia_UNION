---
id: m14
titolo: Dove le radici si inceppano
sottotitolo: Il registratore di dati di un avamposto abbandonato mostra che cosa succede ai radicali quando le cifre sono finite, quando il radicando diventa negativo e quando una legge di scala viene usata fuori dal suo campo
tipo: limiti
livello: approfondisci
minuti: 35
luogo: sito:abbandonato
concetti: razionalizzazione; approssimazione e cifre significative; indice pari e indice dispari; leggi di scala; numeri irrazionali
fonti: Matematica di base, dispensa del corso, capitolo «Radicali», paragrafi «Razionalizzare: usare una forma equivalente», «Dalla forma esatta a una misura» e «Ripasso e collegamenti»; Rafael Bombelli, L'Algebra, Bologna 1572; Galileo Galilei, Discorsi e dimostrazioni matematiche intorno a due nuove scienze, Leida 1638; norma IEEE 754 per l'aritmetica in virgola mobile
c-gh: (R/(R+100))^2
---
## Il registratore dell'avamposto {#rira}

L'Excubitorium Rira è stato abbandonato ventotto anni fa. Il ghiaccio sotto il suolo, l'unica riserva d'acqua del sito, si è esaurito, e da allora l'acqua avrebbe dovuto arrivare da {{colonia}}. Gli strumenti sono ancora al loro posto, coperti dalla polvere dell'hamada, la distesa pietrosa che circonda il sito.

Elena Castagnola e Nora Buscaglia recuperano il registratore di dati della stazione, un modello vecchio che lavora con numeri a sette cifre significative. Nelle ultime settimane di attività l'apparecchio calcolava una correzione di taratura come differenza fra due radici, $\sqrt{x+1}-\sqrt x$, con $x$ uguale a una lettura grezza del sensore. Nel registro compaiono valori ragionevoli per le letture piccole e una lunga colonna di zeri per quelle grandi. I tecnici dell'epoca avevano annotato «sensore guasto», ma il sensore funzionava: a guastarsi era l'aritmetica.

## Primo limite: le cifre finite {#cifre}

Un calcolatore rappresenta i numeri con un numero fissato di cifre. La norma IEEE 754, usata da quasi tutti i processori, prevede formati a precisione singola, circa sette cifre decimali, e a precisione doppia, circa sedici. Un numero irrazionale come $\sqrt2$ ha infinite cifre senza periodo, e il calcolatore ne conserva soltanto un'approssimazione. In precisione doppia il quadrato della radice di 2 calcolata dà 2,0000000000000004; in precisione singola dà 1,9999999. Nessuno dei due risultati è sbagliato per il calcolatore, che ha arrotondato correttamente a ogni passo; è sbagliato chi controlla l'uguaglianza fra i due numeri come se fossero esatti.

La conseguenza pratica è una regola di programmazione: due numeri ottenuti da calcoli con radici si confrontano con una tolleranza, controllando che la differenza sia piccola rispetto alla loro grandezza, e mai chiedendo che siano identici.

## Secondo limite: la cancellazione {#cancellazione}

Il guasto del registratore ha una causa più seria. Quando $x$ è grande, $\sqrt{x+1}$ e $\sqrt x$ sono quasi uguali, e la loro differenza è molto più piccola di ciascuno dei due. Con sette cifre significative, le cifre comuni ai due numeri si cancellano nella sottrazione e restano soltanto quelle meno precise. Nora ripete il calcolo in precisione singola per tre valori:

| $x$ | differenza diretta | valore esatto |
|---|---|---|
| $10^4$ | 0,0049973 | 0,0049999 |
| $10^6$ | 0,00048828 | 0,00050000 |
| $10^8$ | 0 | 0,00005000 |

Per $x=10^4$ l'errore è circa lo 0,05%; per $x=10^6$ supera il 2%; per $x=10^8$ il registratore non distingue più $10^8+1$ da $10^8$, perché a quella grandezza i numeri rappresentabili distano 8 unità l'uno dall'altro, e la differenza esce nulla.

La cura è la razionalizzazione, letta al contrario rispetto all'uso scolastico. Moltiplicando e dividendo per la somma delle due radici si ottiene
$$\sqrt{x+1}-\sqrt x=\frac{1}{\sqrt{x+1}+\sqrt x}.$$
A destra la sottrazione è scomparsa: si sommano due numeri positivi, operazione che conserva le cifre. In precisione singola la forma razionalizzata dà 0,004999875, 0,00049999985 e 0,00005, tutti corretti alla precisione della macchina. La stessa espressione, scritta in due forme algebricamente equivalenti, produce in un caso un risultato inutile e nell'altro un risultato esatto fino all'ultima cifra disponibile. L'equivalenza delle forme è una proprietà dei numeri reali, e la scelta della forma diventa una questione di precisione quando si calcola con cifre finite.

## Terzo limite: il radicando negativo {#negativi}

Fra i numeri reali la radice quadrata di un numero negativo non esiste, perché ogni quadrato è positivo o nullo. Per secoli i matematici si fermarono qui. Nel Cinquecento la formula per le equazioni di terzo grado, pubblicata da Gerolamo Cardano nel 1545, li costrinse a riconsiderare il divieto. Applicata all'equazione $x^3=15x+4$, la formula dà
$$x=\sqrt[3]{2+\sqrt{-121}}+\sqrt[3]{2-\sqrt{-121}},$$
con la radice di un numero negativo in mezzo ai calcoli, mentre l'equazione ha la soluzione reale $x=4$, come si verifica subito: $64=60+4$.

Rafael Bombelli, nell'Algebra pubblicata a Bologna nel 1572, decise di calcolare con quelle radici come se fossero numeri, seguendo regole coerenti. Scoprì che $(2+\sqrt{-1})^3=2+\sqrt{-121}$, e che quindi la prima radice cubica vale $2+\sqrt{-1}$ e la seconda $2-\sqrt{-1}$; sommandole, le parti con $\sqrt{-1}$ si cancellano e resta 4. Il limite dei radicali reali aprì la strada ai numeri complessi, nei quali ogni numero, anche negativo, ha radici quadrate. Le regole di calcolo però cambiano: la proprietà $\sqrt a\cdot\sqrt b=\sqrt{ab}$, vera per $a$ e $b$ positivi o nulli, smette di valere quando entrambi sono negativi.

## Quarto limite: le leggi di scala hanno un campo {#scala}

Le formule con le radici che compaiono in questo percorso sono quasi tutte approssimazioni valide entro certi limiti. La distanza dell'orizzonte $d\approx\sqrt{2Rh}$ trascura $h^2$: per un osservatore in orbita a un'altezza pari al raggio del pianeta la formula esatta dà $\sqrt3\,R$, l'approssimazione $\sqrt2\,R$, con un errore di circa il 18%. Il tempo di caduta $t=\sqrt{2h/g}$ suppone $g$ costante: a 100 km di quota la gravità del pianeta è già scesa a circa {{gh|3}} volte quella al suolo, e su altezze di quell'ordine la formula va corretta.

Galileo, nei Discorsi del 1638, discusse il limite più famoso delle leggi di scala. Se si ingrandisce una struttura mantenendone la forma, con un fattore $k$ sulle lunghezze, il peso cresce come $k^3$ e la sezione delle travi, che ne determina la resistenza, soltanto come $k^2$. Lo sforzo cresce dunque come $k$, e oltre una certa grandezza la struttura cede sotto il proprio peso. Galileo disegnò l'osso di un animale gigantesco, sproporzionatamente spesso, per mostrare che la natura non può ingrandire gli animali a forma costante. In termini di radici, se una massa deve crescere di un fattore $m$ a forma costante, le lunghezze crescono come $m^{1/3}$ e le sezioni come $m^{2/3}$, e le due crescite divergono.

## Le radici nei processori {#processori}

Oggi la radice quadrata è un'operazione elementare dei processori, eseguita da un circuito dedicato. La norma IEEE 754 la tratta come la somma e la divisione: il risultato deve essere il numero rappresentabile più vicino al valore esatto, cioè correttamente arrotondato. Gli errori del registratore di Rira, quindi, venivano dalla sottrazione successiva e dalla scarsità di cifre, e la radice in sé era calcolata nel modo migliore possibile.

Quando la velocità contava più della precisione, i programmatori hanno usato anche scorciatoie. La più famosa compare nel codice del videogioco Quake III Arena, pubblicato nel 1999: per calcolare l'inverso della radice quadrata, necessario a normalizzare i vettori della grafica tridimensionale, il programma ricava una prima stima manipolando direttamente i bit del numero con una costante esadecimale, e poi la migliora con un solo passo del metodo di Newton. Il risultato ha un errore di qualche millesimo, sufficiente per uno schermo e insufficiente per un calcolo scientifico.

## Che cosa resta {#bilancio}

I radicali funzionano senza problemi dentro le loro ipotesi: numeri reali positivi o nulli, calcoli esatti, formule usate nel campo per cui sono state ricavate. Il registratore di Rira, la formula di Cardano e l'osso di Galileo mostrano tre modi in cui le ipotesi possono saltare. In ciascun caso il rimedio è nato dalla matematica stessa: una forma equivalente più stabile, un'estensione dei numeri, una legge di scala che dichiara il proprio limite.

## Domande di controllo {#controllo}

::: esercizio Una differenza di radici [avanzato]
Riscrivi $\sqrt{x^2+1}-x$, per $x>0$ grande, in una forma che eviti la cancellazione, e stima il suo valore per $x=1000$.
>>> soluzione
Moltiplicando e dividendo per $\sqrt{x^2+1}+x$ si ottiene $1/(\sqrt{x^2+1}+x)$. Per $x=1000$ il denominatore vale circa 2000, quindi il valore è circa 0,0005. La forma originale sottrae due numeri vicini a 1000 e perde quasi tutte le cifre significative.
:::

::: esercizio Il calcolo di Bombelli [avanzato]
Verifica che $(2+\sqrt{-1})^3=2+\sqrt{-121}$, usando $(\sqrt{-1})^2=-1$ e $\sqrt{-121}=11\sqrt{-1}$.
>>> soluzione
Con $i=\sqrt{-1}$: $(2+i)^3=8+3\cdot4\cdot i+3\cdot2\cdot i^2+i^3=8+12i-6-i=2+11i$, e $11i=\sqrt{-121}$ secondo la convenzione indicata. Il calcolo funziona trattando $i$ come una lettera con la sola regola $i^2=-1$.
:::

::: esercizio Il limite di un gigante [avanzato]
Un modello in scala di un ponte regge bene il proprio peso. Se il ponte vero ha lunghezze 50 volte maggiori, di quanto aumentano il peso, la sezione delle travi e lo sforzo su di esse?
>>> soluzione
Il peso cresce di $50^3=125\,000$ volte, la sezione di $50^2=2500$ volte, e lo sforzo, rapporto fra peso e sezione, di 50 volte. Per questo un ponte vero richiede proporzioni e materiali diversi da quelli del modello.
:::
