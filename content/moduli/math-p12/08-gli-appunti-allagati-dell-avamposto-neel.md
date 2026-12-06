---
id: m08
titolo: Gli appunti allagati dell'avamposto Neel
sottotitolo: Sette errori frequenti sulle oscillazioni e sulle loro conseguenze, ritrovati nei quaderni rimasti in un avamposto invaso dall'acqua; frequenza e pulsazione, il massimo della risonanza, il fattore di qualità con unità mescolate, il conteggio dei modi, il dipolo permanente, la lettura della funzione d'onda e la sovrapposizione scambiata per una miscela
tipo: errore
livello: base
minuti: 30
luogo: sito:abbandonato
concetti: oscillazioni forzate e risonanza; larghezza del picco e fattore di qualità; conteggio dei modi vibrazionali; attività infrarossa e derivata del dipolo; densità di probabilità e regola di Born; sovrapposizione di stati e fase temporale
fonti: Matematica di base, dispensa del corso, argomento avanzato P12 «Oscillazioni, molecole e quantizzazione», paragrafi «Smorzamento e forza periodica», «La larghezza del massimo», «Coordinate interne e frequenze», «Il dipolo seleziona le vibrazioni visibili nell'infrarosso» e «La fase temporale e l'interferenza fra stati»; i quaderni dell'avamposto e il loro contenuto sono di fantasia
---
## Quaderni sotto il sale {#quaderni}

L'avamposto Neel fu abbandonato dopo che una mareggiata ne allagò i piani bassi. Il sale ha rovinato gli impianti, mentre molti strumenti sono rimasti dove erano, e in un armadio del piano superiore Clementina Bertolini ha trovato una pila di quaderni di esercizi, con le pagine incollate e le righe in parte sbiadite. Chi li ha scritti studiava le oscillazioni, e fra i calcoli corretti compaiono alcuni errori che Clementina conosce bene, perché li ritrova ogni anno nei compiti della scuola della colonia {{colonia}}. Ha deciso di raccoglierli in un elenco. Per ciascuno indica il sintomo, cioè il risultato che dovrebbe insospettire, la causa, e un controllo che permette di accorgersene prima di consegnare.

## Primo errore: frequenza al posto della pulsazione {#pulsazione}

Una pagina calcola il periodo di una piattaforma galleggiante come $1/\sqrt{k/m}$ e ottiene 0,22 secondi, mentre la piattaforma dondola in poco più di un secondo. La quantità $\sqrt{k/m}$ è una pulsazione, misurata in radianti al secondo; la frequenza si ottiene dividendola per $2\pi$, e il periodo è $2\pi\sqrt{m/k}$. Il controllo più rapido è un confronto con l'esperienza: un fattore sei di differenza dovrebbe insospettire. Clementina consiglia di scrivere sempre l'unità accanto al simbolo, radianti al secondo per $\omega$ e hertz per $f$.

## Secondo errore: il massimo sempre nella pulsazione naturale {#massimo}

Un altro esercizio afferma che lo spostamento di un oscillatore forzato è massimo quando la forza ha la pulsazione naturale $\omega_0$. È vero per l'ampiezza della velocità, e per lo spostamento soltanto in assenza di attrito. Con lo smorzamento il massimo dello spostamento si sposta in $\sqrt{\omega_0^2-2\gamma^2}$, e scompare del tutto se l'attrito è abbastanza forte. Il quaderno usava proprio un oscillatore fortemente smorzato, con massa di un chilogrammo, costante di 36 newton al metro e attrito di 9 chilogrammi al secondo: il quadrato dell'attrito, 81, supera $2mk=72$, e lo spostamento forzato decresce al crescere della pulsazione senza alcun massimo. Il quaderno indicava invece un picco a 6 radianti al secondo, inesistente. La regola è chiedersi sempre di quale grandezza si cerchi il massimo: spostamento, velocità, potenza o carica.

## Terzo errore: unità mescolate nel fattore di qualità {#qualita}

Una pagina corrosa calcola il fattore di qualità di un circuito dividendo la pulsazione naturale, $1{,}58\cdot10^6$ radianti al secondo, per la larghezza del picco misurata in hertz, 4000. Il risultato, circa 400, è sei volte troppo grande. Numeratore e denominatore devono avere la stessa unità: o frequenza su larghezza in hertz, o pulsazione su larghezza in radianti al secondo. Con le unità coerenti il fattore vale circa 63, e coincide con $\tfrac1R\sqrt{L/C}$. Un secondo controllo, indipendente dalle unità, consiste nel contare le oscillazioni libere dopo lo spegnimento del generatore: in un tempo in cui l'ampiezza si riduce di un fattore $e$ il circuito ne compie circa $Q/\pi$, una ventina, e un fattore di qualità di 400 ne richiederebbe più di cento.

## Quarto errore: i modi di una molecola lineare {#modi}

Un esercizio conta i modi vibrazionali dell'anidride carbonica come $3\cdot3-6=3$. La molecola è lineare: le rotazioni attorno all'asse non spostano i nuclei, e i modi sono $3N-5=4$. L'errore si accompagna spesso a un secondo: dimenticare che i due piegamenti hanno la stessa frequenza e compaiono nello spettro come una sola banda. Contare le bande e contare i modi sono operazioni diverse, e le bande possono essere meno dei modi.

## Quinto errore: il dipolo permanente come criterio {#dipolo}

Una frase sottolineata due volte dice che l'anidride carbonica è trasparente all'infrarosso perché la molecola non ha un dipolo permanente. Lo spettro della stazione Vapa mostra il contrario: due bande intense, a 667 e a 2349 onde per centimetro. Il criterio per un fondamentale riguarda la derivata del dipolo rispetto alla coordinata del modo. Lo stiramento simmetrico lascia il dipolo nullo ed è inattivo; lo stiramento antisimmetrico e i piegamenti lo fanno oscillare e assorbono. Al contrario, possedere un dipolo permanente non garantisce che ogni modo sia attivo.

## Sesto errore: la funzione d'onda come probabilità {#born}

L'ultimo quaderno scrive che nello stato fondamentale di una scatola la probabilità di trovare la particella nel punto $x$ vale $\sqrt{2/L}\sin(\pi x/L)$. Sono due errori in uno. La funzione d'onda può essere negativa o complessa, e la regola di Born attribuisce il significato di densità di probabilità al suo modulo al quadrato. In più, per una variabile continua la probabilità di un singolo punto è nulla, e ha senso soltanto la probabilità di un intervallo, ottenuta integrando la densità. Nella stessa pagina la densità viene disegnata come il percorso della particella che rimbalza fra le pareti: anche questa lettura va scartata, perché la densità descrive la distribuzione dei risultati di molte misure ripetute su sistemi preparati allo stesso modo.

## Settimo errore: sovrapposizione e miscela {#miscela}

L'ultima pagina leggibile tratta una particella preparata nella sovrapposizione dei primi due livelli della scatola, con coefficienti uguali, come se fosse una particella che si trova per metà delle volte nel primo livello e per metà nel secondo. Per le misure di energia le due descrizioni danno gli stessi risultati: un mezzo per ciascun valore. Per la posizione, invece, differiscono. Nella sovrapposizione la densità contiene un termine incrociato che dipende dalla fase relativa dei due stati e oscilla nel tempo, spostando la probabilità da una metà della scatola all'altra; nella miscela la densità è la media delle due densità stazionarie e resta ferma. Il controllo consiste nel calcolare la densità a due istanti diversi.

Rosolino Landolfi, che ha sfogliato i quaderni insieme a Clementina, nota che tutti e sette gli errori hanno un tratto in comune: nascono da una formula ricordata senza la domanda a cui risponde.

::: esercizio Trova l'errore nel periodo [base]
Un compito calcola la frequenza di un pendolo lungo 1,0 metri, con $g=10{,}4$ metri al secondo quadrato, come $\sqrt{g/\ell}\approx3{,}2$ hertz. Correggi il risultato.
>>> soluzione
$\sqrt{g/\ell}\approx3{,}2$ è la pulsazione in radianti al secondo. La frequenza è $3{,}2/(2\pi)\approx0{,}51$ hertz e il periodo circa 1,95 secondi.
:::

::: esercizio Bande e modi [base]
Una molecola lineare di quattro nuclei ha due coppie di piegamenti degeneri. Quanti modi possiede, e quante frequenze distinte al massimo?
>>> soluzione
I modi sono $3\cdot4-5=7$. Due coppie degeneri riducono le frequenze distinte a $7-2=5$ al massimo.
:::

::: esercizio Un intervallo invece di un punto [medio]
Nello stato fondamentale di una scatola di lunghezza $L$, la probabilità di trovare la particella nella metà sinistra è maggiore, minore o uguale a $1/2$? Giustifica con la simmetria e senza calcolare integrali.
>>> soluzione
La densità $\frac2L\sin^2(\pi x/L)$ è simmetrica rispetto al centro della scatola, quindi le due metà hanno la stessa probabilità, cioè $1/2$.
:::
