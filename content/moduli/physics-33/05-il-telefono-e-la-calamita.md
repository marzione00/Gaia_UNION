---
id: m05
titolo: Il telefono e la calamita
sottotitolo: Esperimento nell'avamposto di Tose, dove il magnetometro di un telefono e una piccola calamita al neodimio, spostata lungo un righello, bastano a verificare che il campo di un dipolo cala come l'inverso del cubo della distanza, a misurare il momento magnetico della calamita e a capire perché le misure vicine e quelle lontane sono le meno affidabili
tipo: esperimento
livello: applica
minuti: 40
luogo: sito:avamposto
concetti: campo di dipolo; momento magnetico e momento torcente; campo di un filo e di una spira
fonti: Libro della galassia, capitolo «Correnti, dipoli e dinamo dei pianeti», paragrafi «Il campo di una spira», «Spire e dipoli magnetici» e «Un'esperienza: la legge del dipolo con una calamita»
---
## Il tavolo di legno {#tavolo}

L'avamposto di Tose è una cupola pressurizzata ai margini di una pianura di ghiaia, a qualche ora di rover da {{colonia}}, dove i tecnici fanno turno per sorvegliare un'antenna. Edoardo Caprioli vi trascorre una settimana con Sigrun Vatne, e una sera, sul tavolo di legno della cucina, prepara l'esperimento che ha in mente da giorni. Ha un telefono con un'applicazione che mostra le tre componenti del campo magnetico misurate dal sensore interno, un righello di plastica e una calamita al neodimio a forma di disco, larga un centimetro e spessa tre millimetri. Sigrun gli fa togliere dal tavolo le posate di acciaio e il coltello, che deformerebbero il campo.

## Trovare il sensore {#sensore}

Il primo problema è sapere dove si trova il sensore dentro il telefono, perché tutte le distanze vanno misurate da lì. Edoardo fa scorrere lentamente un chiodo lungo i bordi del telefono e guarda la lettura: il campo cambia di più quando il chiodo passa vicino all'angolo superiore destro. Ripete la prova con la calamita, tenendola lontana, e segna con una matita la posizione del sensore sul retro. Poi allinea il righello con il sensore e con l'asse della calamita, in modo che la calamita, spostata lungo il righello, resti sempre sull'asse del proprio dipolo.

## Il fondo {#fondo}

Prima di avvicinare la calamita, Edoardo annota la componente del campo lungo il righello senza calamita: è la somma della componente del campo del pianeta e di un piccolo campo dovuto ai componenti del telefono stesso, e vale −18 microtesla. Questo è il fondo, da sottrarre a ogni misura. Sigrun gli fa notare che il fondo va misurato con il telefono esattamente nella posizione delle misure, perché basta ruotarlo di poco per cambiare la componente del campo del pianeta lungo il righello.

## Le misure {#misure}

Edoardo posa la calamita a 4 centimetri dal sensore, legge il campo, sottrae il fondo e ripete a distanze crescenti. Sigrun gli raccomanda di cominciare a qualche centimetro: troppo vicino, la calamita potrebbe saturare il sensore, che ha un fondo scala di qualche millitesla. Ecco le sue misure, già depurate dal fondo.

| Distanza (cm) | Campo lungo l'asse (µT) |
|---|---|
| 4 | 742 |
| 5 | 389 |
| 6 | 226 |
| 8 | 96 |
| 10 | 47 |
| 12 | 29 |
| 16 | 12,5 |

## La legge del cubo {#cubo}

Se il campo è quello di un dipolo, lungo l'asse vale

$$B = \frac{\mu_0\mu}{2\pi r^3},$$

e raddoppiando la distanza deve diventare otto volte più debole. Edoardo controlla subito: da 8 a 16 centimetri il campo passa da 96 a 12,5 microtesla, un fattore 7,7; da 5 a 10 da 389 a 47, un fattore 8,3. Per un controllo più completo riporta in un grafico il logaritmo del campo in funzione del logaritmo della distanza. Se $B$ è proporzionale a $r^{-3}$, i punti cadono su una retta di pendenza −3. La retta che passa meglio fra i punti ha una pendenza di −2,96, con un'incertezza di qualche centesimo. Per un filo, osserva Sigrun, la pendenza sarebbe −1, e per una carica puntiforme −2.

## Il momento della calamita {#momento}

Dalla formula si ricava il momento magnetico della calamita, $\mu = 2\pi r^3B/\mu_0$. A 6 centimetri si ha

$$\mu = \frac{2\pi\times(0{,}060)^3\times2{,}26\times10^{-4}}{4\pi\times10^{-7}}\ \text{A·m}^2 \approx 0{,}24\ \text{A·m}^2,$$

e dalle altre righe valori fra 0,23 e 0,26. Il momento di una spira vale $IA$, e Sigrun propone un confronto: per avere lo stesso momento, una spira grande quanto la calamita, con un centimetro di diametro, dovrebbe essere percorsa da circa tremila ampere. Edoardo ricorda che il campo di una calamita viene dagli elettroni dei suoi atomi: il neodimio magnetizzato ha un momento per unità di volume di circa un milione di ampere per metro, e il volume del disco, circa un quarto di centimetro cubo, dà proprio il valore misurato.

## La bobina al posto della calamita {#bobina}

Per convincersi che una calamita e una spira sono lo stesso dipolo, Edoardo avvolge venti spire di filo su un tappo di quattro centimetri di diametro e le collega a una pila con una resistenza, che lascia passare un ampere. Il momento della bobina vale $NIA = 20\times1{,}0\times\pi\times(0{,}020)^2$, circa 0,025 ampere per metro quadrato, un decimo di quello della calamita. Sul righello, a 10 centimetri dal sensore, il telefono segna circa 5 microtesla dopo la sottrazione del fondo, un decimo dei 47 della calamita alla stessa distanza; a 20 centimetri, otto volte meno. Poi Edoardo inverte i fili della pila, e il segno della lettura si rovescia: per ottenere lo stesso risultato con la calamita avrebbe dovuto girarla. La bobina ha un vantaggio, osserva Sigrun: il suo momento si regola con la corrente, ed è così che i satelliti del borgo usano le loro bobine.

## Le misure vicine e quelle lontane {#errori}

Sigrun chiede a Edoardo quali righe della tabella siano le meno affidabili. Edoardo pensa a quelle lontane, dove il campo è piccolo e il fondo pesa di più: a 16 centimetri un errore di un microtesla sul fondo è l'8 per cento del segnale. Sigrun aggiunge le righe vicine. La posizione del sensore dentro il telefono è nota con un'incertezza di un paio di millimetri, e poiché il campo va come $r^{-3}$, un errore relativo sulla distanza si triplica sul campo: a 4 centimetri due millimetri di errore danno il 15 per cento. A distanze molto piccole, inoltre, paragonabili alle dimensioni della calamita, il disco smette di comportarsi come un punto e la legge del dipolo cambia. L'intervallo utile sta nel mezzo, fra cinque e dodici centimetri, dove la legge del cubo si vede meglio. È lo stesso intervallo di distanze, in proporzione, in cui il campo di un pianeta si descrive bene con un dipolo: abbastanza lontano dalle irregolarità della sorgente, e abbastanza vicino da prevalere sui campi esterni.

## Le precauzioni {#precauzioni}

Prima di riporre la calamita in una scatola, Sigrun ricorda le precauzioni. Le calamite al neodimio vanno tenute lontane dalle carte magnetiche, dagli orologi meccanici e soprattutto dalle persone con dispositivi medici impiantati, come i pacemaker. Due calamite che si attraggono possono pizzicare le dita, e se cadono l'una sull'altra possono scheggiarsi. Il telefono non subisce danni, purché la calamita non resti a contatto con esso.

## Domande di controllo {#controllo}

::: esercizio La previsione a 20 cm [base]
Con il momento di 0,24 A·m², quale campo prevedi sull'asse della calamita a 20 cm?
>>> soluzione
$B = \mu_0\mu/(2\pi r^3) = 2\times10^{-7}\times0{,}24/0{,}0080 = 6{,}0\times10^{-6}$ T, cioè 6,0 µT, già confrontabile con le variazioni del fondo.
:::

::: esercizio Il piano equatoriale [medio]
Se Edoardo mettesse la calamita di lato, con il sensore sul piano equatoriale del dipolo a 8 cm, quale campo leggerebbe?
>>> soluzione
Sul piano equatoriale il campo è la metà di quello sull'asse alla stessa distanza: circa $96/2 = 48$ µT, con verso opposto al momento della calamita.
:::

::: esercizio La pendenza da due punti [avanzato]
Calcola la pendenza della retta nel grafico logaritmico usando soltanto le misure a 5 cm e a 12 cm. Quale momento ricavi dalla misura a 12 cm?
>>> soluzione
La pendenza vale $\ln(29/389)/\ln(12/5) \approx -2{,}596/0{,}875 \approx -2{,}97$. A 12 cm $\mu = (0{,}12)^3\times2{,}9\times10^{-5}/(2\times10^{-7}) \approx 0{,}25$ A·m².
:::
