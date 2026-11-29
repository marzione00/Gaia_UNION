---
id: m09
titolo: Le gocce della grotta
sottotitolo: Un laboratorio rapido con un imbuto, un catino di metallo e un cronometro per misurare l'accelerazione di gravità contando gocce
tipo: laboratorio
livello: base
minuti: 30
luogo: minore:grotta
concetti: caduta libera e accelerazione di gravità; legge oraria del moto accelerato; moto uniformemente accelerato; piano inclinato e regola dei numeri dispari; grafico posizione-tempo parabolico
fonti: Libro della galassia, capitolo «Moto uniformemente accelerato», paragrafi «Moto verticale e caduta libera» e «Casi di studio e attività sperimentali»; il metodo delle gocce è un classico dei laboratori scolastici; i tempi sono di fantasia
c-tm: (30.4+30.8+30.5)/3
c-tg: tm/50
c-gm: 2*1.50/tg^2
---
## La domanda {#domanda}

Nella seconda grotta lungo il torrente, l'acqua filtra dal soffitto e gocciola con un ritmo regolare in una pozza. Il rumore delle gocce, nella penombra, scandisce il tempo come un metronomo. Bruno Ferraz porta lì il gruppo di scienze della scuola con un'idea: usare gocce d'acqua per misurare l'accelerazione di gravità del pianeta, senza fotocamere né sensori. Il soffitto della grotta è troppo irregolare per una misura accurata, e il gruppo costruisce un piccolo apparato che riproduce il fenomeno in condizioni controllate.

## Il principio {#principio}

Una goccia che si stacca da ferma e cade per un'altezza $h$ impiega un tempo $t = \sqrt{2h/g}$, se la resistenza dell'aria è trascurabile. Il trucco consiste nel regolare il gocciolamento in modo che ogni goccia si stacchi esattamente nell'istante in cui la precedente tocca il fondo. In quel caso l'intervallo fra due gocce successive è proprio il tempo di caduta. Contare molte gocce in un tempo lungo permette di misurare l'intervallo con grande precisione, perché l'errore del cronometro si divide per il numero di gocce. Dal tempo di caduta si ricava l'accelerazione:

$$ g = \frac{2h}{t^2} . $$

## Materiale e procedura {#procedura}

Servono un imbuto con un rubinetto a vite, un sostegno, un catino di metallo, un metro a nastro e un cronometro.

1. Si fissa l'imbuto al sostegno, in modo che la punta stia esattamente 1,50 m sopra il fondo del catino, misurati con il metro dalla punta al metallo.
2. Si riempie l'imbuto e si apre il rubinetto fino a ottenere un gocciolamento lento e regolare.
3. Si regola il rubinetto, guardando la punta dell'imbuto e ascoltando il catino, finché ogni goccia si stacca proprio nell'istante in cui si sente il tintinnio della precedente. La regolazione richiede qualche minuto di pazienza.
4. Si fa partire il cronometro su un tintinnio, contando zero, e lo si ferma al cinquantesimo tintinnio.
5. Si ripete tre volte, senza toccare il rubinetto.

Il catino di metallo è importante: l'arrivo della goccia si sente con un suono netto. Il suono percorre il metro e mezzo fino all'orecchio in pochi millesimi di secondo, un ritardo trascurabile.

## I risultati {#risultati}

Le tre misure danno 30,4 s, 30,8 s e 30,5 s per cinquanta gocce. La media vale circa {{tm|2}} s, e l'intervallo fra due gocce, cioè il tempo di caduta, vale circa {{tg|3}} s. Con $h = 1{,}50$ m l'accelerazione risulta

$$ g = \frac{2 \times 1{,}50}{{{tg|3}}^2}\ \mathrm{m/s^2} \approx {{gm|2}}\ \mathrm{m/s^2} , $$

in buon accordo con il valore della scheda del pianeta, {{g|3}} m/s².

## Le incertezze {#incertezze}

La dispersione delle tre misure, circa due decimi di secondo su trenta, viene soprattutto dalla regolazione imperfetta del rubinetto e dai riflessi di chi preme il cronometro. Divisa per cinquanta gocce, diventa un'incertezza di qualche millesimo di secondo sul tempo di caduta, meno dell'uno per cento. Poiché $g$ dipende dal quadrato del tempo, l'incertezza relativa su $g$ è il doppio di quella sul tempo, circa l'uno per cento.

L'altezza conta meno: un errore di due millimetri su un metro e mezzo pesa poco più di un decimo per cento. Pesano invece due effetti sistematici. Il primo è la regolazione: se ogni goccia si stacca un poco dopo l'arrivo della precedente, l'intervallo misurato è più lungo del tempo di caduta, e $g$ risulta sottostimata. Il secondo è l'aria, che frena le gocce: per gocce di qualche millimetro su un metro e mezzo l'effetto è piccolo, ma rende anch'esso il tempo un poco più lungo. Entrambi gli effetti spingono $g$ verso valori più bassi, e il gruppo annota che la misura è probabilmente un limite inferiore.

## Una seconda altezza {#seconda}

Una sola misura confronta il risultato con il modello in un solo punto. Il gruppo ripete allora l'esperimento con l'imbuto abbassato a 0,80 m e poi alzato a 2,00 m, regolando ogni volta il rubinetto finché le gocce si susseguono al ritmo giusto. I tempi di caduta, ottenuti contando cinquanta gocce, risultano di circa 0,447 s e 0,706 s.

Il modello prevede che l'altezza sia proporzionale al quadrato del tempo, $h = \tfrac12 g t^2$. Riportando le tre altezze in funzione dei quadrati dei tempi, i tre punti stanno quasi esattamente su una retta che passa per l'origine, con una pendenza di circa 4,01 m/s², la metà dell'accelerazione di gravità. Il grafico conferma due cose insieme: la legge oraria della caduta e il valore di $g$. Se l'aria frenasse le gocce in modo sensibile, il punto più alto, a due metri, starebbe sotto la retta, perché le gocce avrebbero avuto più tempo per risentire della resistenza; entro le incertezze, invece, sta sulla retta.

Il gruppo nota anche un vantaggio pratico delle altezze maggiori. A parità di errore sul tempo, un tempo di caduta più lungo dà un errore relativo più piccolo, e quindi una misura di $g$ più precisa. Il limite viene dall'altezza della grotta e dalla resistenza dell'aria, che su cadute lunghe smette di essere trascurabile.

## Una variante con più gocce in volo {#variante}

Un ragazzo propone una variante. Si apre un po' di più il rubinetto, in modo che fra una goccia e l'altra passi un terzo del tempo di caduta: in ogni istante ci sono allora tre gocce in volo. Quando una tocca il fondo, le altre due si trovano a distanze dalla punta che stanno fra loro come 1 e 4, cioè come i quadrati di 1 e 2, mentre quella che arriva ha percorso 9 unità. Gli spazi fra la punta e la prima goccia, fra la prima e la seconda, fra la seconda e il fondo stanno come 1, 3, 5: la regola dei numeri dispari, visibile in un solo istante. Con un lampo fotografico il gruppo la fotografa: le gocce, alla luce del lampo, sembrano perle sospese a distanze crescenti.

## Domande di controllo {#controllo}

::: esercizio La Terra con le gocce [base]
Con la stessa altezza di 1,50 m, quante gocce si conterebbero in 30 s sulla Terra, dove $g = 9{,}81$ m/s²?
>>> soluzione
Il tempo di caduta vale $\sqrt{2 \times 1{,}50/9{,}81} \approx 0{,}553$ s, e in 30 s si conterebbero circa 54 gocce.
:::

::: esercizio Un errore sull'altezza [medio]
Se l'altezza vera fosse 1,48 m invece di 1,50 m, di quanto cambierebbe il valore di $g$ calcolato con lo stesso tempo? È un errore casuale o sistematico?
>>> soluzione
$g$ è proporzionale all'altezza, e risulterebbe sovrastimato dell'1,35 per cento circa, perché si userebbe 1,50 invece di 1,48. L'errore è sistematico: si ripete identico in tutte le misure.
:::

::: esercizio Il grafico delle tre altezze [medio]
Con le tre misure del modulo, 0,80 m in 0,447 s, 1,50 m in 0,611 s e 2,00 m in 0,706 s, calcola per ciascuna il rapporto $h/t^2$. Che cosa ci si aspetta, e che cosa si ottiene?
>>> soluzione
Si ottengono circa 4,00; 4,02; 4,01 m/s². Il modello prevede un valore costante, uguale a $g/2$: i tre rapporti sono uguali entro l'incertezza, e danno $g \approx 8{,}0$ m/s².
:::
