---
id: m12
titolo: Due metodi nelle serre di Elva
sottotitolo: Dieci bancali coltivati in terra e dieci in idroponica, assegnati per sorteggio nella stessa stagione; medie, mediane, mode e deviazioni standard confrontano i raccolti, due bancali falliti per un guasto comune spostano la media e allargano la dispersione, e la scelta fra i metodi dipende da che cosa si vuole proteggere
tipo: dati
livello: applica
minuti: 35
luogo: sito:serre
concetti: media, mediana e moda; varianza e deviazione standard; distribuzioni di frequenza e istogrammi; frequenza relativa e legge dei grandi numeri; conclusioni proporzionate ai dati
fonti: Matematica di base, dispensa del corso, capitolo «Combinatoria, probabilità e statistica», paragrafi «Raccolta e rappresentazione dei dati», «Centro e dispersione», «Probabilità teorica e frequenza osservata» e «Scegliere una conclusione proporzionata ai dati»; i raccolti sono di fantasia, arrotondati al decimo di chilogrammo
---
## Le serre e la prova {#serre}

Nelle Domus vitreae Elva nove coltivatori producono una parte del cibo di {{colonia}}. La stella, di tipo F2V, dà a questa distanza un flusso pari a {{flux|2}} volte quello che la Terra riceve dal Sole, e un anno del pianeta dura {{year|0}} giorni terrestri, con stagioni proprie. L'acqua arriva dalla colonia, e i coltivatori vorrebbero ridurne il consumo. Nell'ultima stagione hanno messo a confronto due metodi per la stessa varietà di ortaggio: la coltivazione in terra, usata finora, e l'idroponica a circuito chiuso, che ricicla la soluzione nutritiva e consuma circa un terzo dell'acqua.

I bancali vicini alle pareti di vetro ricevono più luce di quelli centrali. Per evitare che la posizione favorisse un metodo, i venti bancali sono stati assegnati per sorteggio: dieci alla terra, dieci all'idroponica. Annunziata Varchi ha ottenuto i dati del raccolto, e la classe deve dire al consiglio della colonia che cosa mostrano.

## I dati {#dati}

Raccolto per bancale, in chilogrammi.

| Bancale | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Terra | 4,2 | 4,8 | 5,1 | 4,5 | 4,9 | 5,3 | 4,6 | 5,0 | 4,7 | 4,9 |
| Idroponica | 5,9 | 3,1 | 6,2 | 5,7 | 6,0 | 2,8 | 5,8 | 6,1 | 5,5 | 6,4 |

Il registro annota che i bancali idroponici 2 e 6, vicini fra loro, condividevano la stessa pompa di ricircolo, che si è bloccata per nove giorni a metà stagione.

## Le tre misure di posizione {#posizione}

Per la terra la somma dei dieci raccolti è 48,0 kg, e la media 4,80 kg. In ordine crescente i valori sono 4,2, 4,5, 4,6, 4,7, 4,8, 4,9, 4,9, 5,0, 5,1, 5,3: la mediana è la media dei due valori centrali, $(4{,}8+4{,}9)/2=4{,}85$ kg, e la moda è 4,9 kg, l'unico valore che compare due volte. Le tre misure stanno entro un decimo di chilogrammo l'una dall'altra, segno di una distribuzione quasi simmetrica.

Per l'idroponica la somma è 53,5 kg, e la media 5,35 kg. In ordine: 2,8, 3,1, 5,5, 5,7, 5,8, 5,9, 6,0, 6,1, 6,2, 6,4. La mediana è $(5{,}8+5{,}9)/2=5{,}85$ kg, mezzo chilogrammo sopra la media; la moda manca, perché i valori sono tutti diversi. La distanza fra media e mediana rivela l'asimmetria: due valori bassi tirano giù la media, e lasciano la mediana dove sta la maggior parte dei bancali.

## La dispersione {#dispersione}

Per la terra gli scarti dalla media 4,80 sono $-0{,}6$, 0, 0,3, $-0{,}3$, 0,1, 0,5, $-0{,}2$, 0,2, $-0{,}1$, 0,1. La somma dei loro quadrati è 0,90, la varianza $0{,}90/10=0{,}090$ kg², la deviazione standard $\sqrt{0{,}090}\approx0{,}30$ kg.

Per l'idroponica la somma dei quadrati degli scarti dalla media 5,35 è 15,03, la varianza 1,50 kg², la deviazione standard circa 1,23 kg, quattro volte quella della terra. Quasi tutto viene dai due bancali della pompa guasta: i loro scarti, $-2{,}25$ e $-2{,}55$, hanno quadrati che sommano a 11,57, più di tre quarti del totale. Senza quei due bancali, gli otto rimasti hanno media 5,95 kg e deviazione standard circa 0,27 kg, simile a quella della terra.

## Frequenze e istogramma {#frequenze}

Un istogramma con classi larghe mezzo chilogrammo, da 2,5 a 6,5 kg, mostra le due distribuzioni. La terra occupa tre classi contigue: un bancale fra 4,0 e 4,5, sei fra 4,5 e 5,0, tre fra 5,0 e 5,5, contando ogni valore di confine nella classe superiore. L'idroponica ha due bancali fra 2,5 e 3,5, poi un vuoto, poi otto bancali fra 5,5 e 6,5. La forma a due gruppi separati dice più di qualsiasi numero singolo: i bancali idroponici o hanno funzionato bene o sono falliti, senza vie di mezzo.

La frequenza relativa dei bancali con almeno 5 kg è 3/10 per la terra e 8/10 per l'idroponica. La frequenza relativa dei fallimenti idroponici è 2/10. Dieci bancali sono pochi per stimare una probabilità di guasto: con la legge dei grandi numeri la frequenza si avvicina alla probabilità soltanto su molte prove, e due guasti su dieci sono compatibili con probabilità vere molto diverse.

## Un guasto condiviso {#guasto}

Se ogni bancale idroponico fallisse indipendentemente con probabilità 0,2, la probabilità che falliscano due bancali qualsiasi sarebbe $0{,}2^2=0{,}04$. Il registro però dice che i due bancali condividevano la pompa: i due fallimenti sono un evento solo, il blocco di una pompa, e vanno contati come un'unica prova fallita che ha colpito due bancali. Se ogni pompa serve due bancali, i dieci bancali dipendono da cinque pompe, e il dato dice che una pompa su cinque si è bloccata. Le conseguenze pratiche cambiano: una pompa di riserva, o un allarme che segnali il blocco entro un giorno, toglierebbe gran parte del rischio.

## Quanto pesa una sola stagione {#incertezza}

Leopoldo Cicognani, passato dalle serre per ritirare i registri, suggerisce di chiedersi quanto potrebbe cambiare il confronto ripetendo la prova. La media di $n$ raccolti varia da una stagione all'altra meno di un raccolto singolo, e la sua incertezza tipica è la deviazione standard divisa per $\sqrt n$. Per la terra vale $0{,}30/\sqrt{10}\approx0{,}09$ kg, per gli otto bancali idroponici funzionanti $0{,}27/\sqrt8\approx0{,}10$ kg; per la differenza fra le due medie, combinando le due incertezze come i lati di un triangolo rettangolo, circa 0,13 kg. La differenza osservata, 1,15 kg, è quasi nove volte più grande: il vantaggio dell'idroponica funzionante difficilmente nasce dal caso. Con tutti i dieci bancali idroponici la deviazione standard è 1,23 kg, l'incertezza della media sale a circa 0,39 kg, quella della differenza a circa 0,40 kg, e la differenza fra le medie, 0,55 kg, ne vale meno di una volta e mezza. Con i guasti inclusi una sola stagione lascia aperta la domanda.

## Che cosa dicono i dati {#bilancio}

Nei bancali che hanno funzionato, l'idroponica ha prodotto in media 5,95 kg contro 4,80, circa il 24% in più, con dispersione simile. Contando i fallimenti, la media idroponica supera quella della terra dell'11%, ma il raccolto peggiore scende da 4,2 a 2,8 kg. La terra è prevedibile; l'idroponica rende di più e dipende dalle pompe. La classe scrive al consiglio che una sola stagione, con dieci bancali per metodo, indica un vantaggio dell'idroponica quando il circuito funziona, e suggerisce di ripetere la prova per un'altra stagione con un allarme sulle pompe prima di convertire tutte le serre.

## Domande di controllo {#controllo}

::: esercizio La mediana degli otto bancali [medio]
Calcola la mediana degli otto bancali idroponici che hanno funzionato, e confrontala con la loro media.
>>> soluzione
In ordine: 5,5, 5,7, 5,8, 5,9, 6,0, 6,1, 6,2, 6,4. La mediana è $(5{,}9+6{,}0)/2=5{,}95$ kg, uguale alla media: la distribuzione degli otto bancali è simmetrica.
:::

::: esercizio La varianza degli otto [medio]
Verifica che la varianza degli otto bancali idroponici funzionanti è circa 0,073 kg².
>>> soluzione
Gli scarti da 5,95 sono $-0{,}05$, 0,25, $-0{,}25$, 0,05, $-0{,}15$, 0,15, $-0{,}45$, 0,45. I quadrati sommano a 0,58, e la varianza è $0{,}58/8\approx0{,}073$ kg², con deviazione standard circa 0,27 kg.
:::

::: esercizio Il raccolto atteso [medio]
Se ogni pompa si blocca con probabilità 0,2 e un bancale con la pompa bloccata produce in media 2,95 kg, mentre uno con la pompa funzionante ne produce 5,95, qual è il raccolto atteso per bancale?
>>> soluzione
$0{,}8\cdot5{,}95+0{,}2\cdot2{,}95=4{,}76+0{,}59=5{,}35$ kg, uguale alla media osservata dei dieci bancali.
:::

::: esercizio Il raccolto con l'allarme [medio]
Con un allarme la probabilità che una pompa resti bloccata a lungo scende a 0,05. Qual è il nuovo raccolto atteso per bancale? Di quanto supera la media della terra?
>>> soluzione
$0{,}95\cdot5{,}95+0{,}05\cdot2{,}95=5{,}6525+0{,}1475=5{,}80$ kg, un chilogrammo sopra la media della terra, circa il 21% in più.
:::
