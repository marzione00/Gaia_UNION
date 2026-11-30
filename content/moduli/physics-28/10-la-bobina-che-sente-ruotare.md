---
id: m10
titolo: La bobina che sente ruotare
sottotitolo: Strumento descritto nella stazione di Mois, dove si tarano i giroscopi a fibra ottica che guidano i rover sulla piana senza bussola e senza satelliti, per capire come due fasci di luce che percorrono la stessa bobina in versi opposti accumulano una differenza di cammino quando la bobina ruota, quanto vale quella differenza per la rotazione lenta del pianeta e come la si misura con le frange
tipo: strumento
livello: applica
minuti: 35
luogo: sito:stazione
concetti: interferometro di Michelson; differenza di cammino; sovrapposizione e fase; misure di lunghezza con la luce; coerenza
fonti: Libro della galassia, capitolo «Interferenza e interferometri», paragrafi «Fase, cammino e coerenza» e «L'interferometro di Michelson»
c-om: 2*pi/(dayH*3600)
c-om6: 2*pi/(dayH*3600)*1e6
c-ph: 8*pi*25*om/(1.55e-6*3e8)*1e6
c-rl: 4*1*(2*pi/(dayH*3600))/633e-9
---
## Senza bussola {#bussola}

Sulla piana intorno al borgo di {{colonia}} i rover viaggiano per decine di chilometri fra i telescopi dell'interferometro, la miniera e i campi di pannelli, spesso di notte. Il pianeta non ha un campo magnetico utile per una bussola, e la colonia non ha ancora una rete di satelliti di navigazione. I rover si orientano con un giroscopio a fibra ottica, una scatola grande come un libro che misura le rotazioni del veicolo e, ferma, anche la rotazione del pianeta. Nella stazione di Mois, Galina Petrova li tara prima di ogni stagione, e mostra a Nicolò Arena com'è fatto l'interno.

## Due fasci nella stessa bobina {#bobina}

Dentro la scatola c'è una bobina avvolta con un chilometro di fibra ottica sottile come un capello, su un cilindro di dieci centimetri di diametro. Un laser a 1550 nanometri manda la sua luce in un divisore che la divide in due fasci, immessi nei due capi della fibra: un fascio percorre la bobina in senso orario, l'altro in senso antiorario. All'uscita i due fasci si ricombinano sullo stesso divisore e arrivano a un rivelatore. Poiché percorrono esattamente la stessa fibra, i loro cammini sono uguali, e se la bobina è ferma arrivano in fase.

## L'effetto Sagnac {#sagnac}

Se la bobina ruota, la simmetria si rompe. Mentre la luce percorre un giro, il punto d'arrivo della fibra si è spostato un poco nel verso della rotazione. Il fascio che gira nello stesso verso della bobina deve rincorrerlo e percorre un po' più di strada; quello che gira in verso opposto gli va incontro e ne percorre un po' meno. La differenza di tempo fra i due, per un anello che racchiude un'area $A$ e ruota con velocità angolare $\Omega$, vale

$$\Delta t = \frac{4A\Omega}{c^2},$$

e la differenza di fase corrispondente, per luce di lunghezza d'onda $\lambda$,

$$\Delta\varphi = \frac{8\pi A\Omega}{\lambda c}.$$

Con molte spire l'area efficace è la somma delle aree di tutte le spire, e l'effetto si moltiplica. Il fisico francese Georges Sagnac lo dimostrò nel 1913 con un interferometro su una piattaforma rotante.

## Quanto è grande l'effetto {#quanto}

La bobina di Galina ha circa tremila spire di dieci centimetri di diametro, con un'area efficace totale di circa venticinque metri quadrati. Il pianeta ruota con una velocità angolare di circa {{om6|0}} milionesimi di radiante al secondo. Una bobina ferma sul suolo, con l'asse parallelo all'asse del pianeta, accumula per effetto della sola rotazione del pianeta una differenza di fase di circa {{ph|0}} milionesimi di radiante: una frazione minuscola di frangia, meno di un decimillesimo. Gli strumenti elettronici del giroscopio modulano la fase dei fasci e confrontano le due uscite con una sensibilità di un decimilionesimo di radiante, e misurano senza difficoltà la rotazione del pianeta.

Un rover che curva lentamente, girando di un grado al secondo, ruota più di cento volte più in fretta del pianeta, e produce una differenza di fase proporzionalmente più grande.

## Trovare il nord {#nord}

La rotazione del pianeta serve anche a orientarsi. A rover fermo, il giroscopio misura la rotazione del pianeta lungo il proprio asse; ruotando la scatola, o usando tre giroscopi su tre assi perpendicolari, il calcolatore trova la direzione in cui la rotazione misurata è massima, che è la direzione dell'asse del pianeta, e da lì il nord geografico. È una bussola che funziona senza magneti, sfruttando la geometria della luce e la rotazione del mondo. Una volta trovato il nord, il giroscopio segue ogni curva del rover, e combinato con il contachilometri delle ruote ne ricostruisce il percorso.

## L'anello di luce {#anello}

Accanto alla bobina, Galina tiene un secondo tipo di giroscopio, più antico e ancora usato sugli aerei: il giroscopio ad anello laser. Qui la luce gira in un anello chiuso da specchi, un triangolo o un quadrato, che contiene il mezzo attivo di un laser. Il laser oscilla contemporaneamente nei due versi, e ciascuna onda deve contenere un numero intero di lunghezze d'onda lungo il giro. Quando l'anello ruota, il giro è un poco più lungo per l'onda che segue la rotazione e un poco più corto per l'altra, e le due onde oscillano a frequenze leggermente diverse. La differenza vale

$$\Delta f = \frac{4A\Omega}{\lambda P},$$

dove $P$ è il perimetro dell'anello. Facendo uscire un poco di luce e sovrapponendo le due onde si ottengono frange che scorrono con la frequenza $\Delta f$, e contarle significa misurare la rotazione.

Un anello quadrato di un metro di lato, con luce da 633 nanometri, fermo al polo del pianeta, conterebbe circa {{rl|0}} frange al secondo. Sulla Terra l'anello quadrato di quattro metri di lato dell'osservatorio geodetico di Wettzell, in Germania, ne conta per la rotazione terrestre circa 348 al secondo, e ne registra le piccole variazioni. Gli anelli piccoli hanno un difetto: a rotazioni lente la luce diffusa dagli specchi accoppia le due onde, che finiscono per oscillare alla stessa frequenza, e l'anello diventa cieco. Sugli aerei lo si evita facendo vibrare l'anello avanti e indietro di continuo, così che la rotazione apparente resti sempre fuori dalla zona cieca.

## La rotazione della Terra misurata con la luce {#terra}

Nel 1925 Albert Michelson, con Henry Gale e Fred Pearson, costruì nell'Illinois un interferometro di Sagnac enorme: un rettangolo di tubi a vuoto lungo più di seicento metri e largo più di trecento, in cui due fasci di luce giravano in versi opposti. Lo spostamento delle frange dovuto alla rotazione della Terra, circa un quarto di frangia, fu misurato e corrispondeva alla previsione. Oggi i giroscopi ad anello laser e a fibra ottica guidano aerei, navi, sottomarini e veicoli spaziali, e i grandi anelli laser sepolti negli osservatori geofisici misurano le piccole variazioni della rotazione terrestre e le rotazioni del suolo durante i terremoti.

## La taratura {#taratura}

Galina tara i giroscopi della colonia montandoli su una tavola rotante che gira a velocità note, misurate con un encoder ottico, e confrontando la differenza di fase misurata con quella prevista dalla formula. La stazione di Mois è il posto giusto: il suo pavimento poggia sulla roccia ed è lontano dalle vibrazioni del borgo. L'errore più insidioso è la deriva lenta della lettura a bobina ferma, dovuta alle variazioni di temperatura della fibra, che allungano in modo diverso le parti della bobina percorse dai due fasci in momenti diversi: per questo le bobine sono avvolte con schemi simmetrici e chiuse in contenitori termostatati.

## Riassunto {#riassunto}

Un giroscopio a fibra ottica manda due fasci di luce in versi opposti nella stessa bobina e li ricombina. Se la bobina ruota, il fascio che segue la rotazione percorre più strada di quello opposto, con una differenza di tempo $4A\Omega/c^2$ e di fase $8\pi A\Omega/(\lambda c)$, moltiplicata dal numero di spire: è l'effetto Sagnac, del 1913. Con venticinque metri quadrati d'area efficace, la sola rotazione del pianeta dà circa {{ph|0}} µrad, misurabili con l'elettronica moderna. Il giroscopio trova il nord cercando la direzione di massima rotazione e segue le curve dei rover. Michelson misurò nel 1925 la rotazione della Terra con un interferometro di Sagnac lungo più di seicento metri.

## Domande di controllo {#controllo}

::: esercizio L'area della bobina [base]
Un chilometro di fibra avvolto su un cilindro di 10 cm di diametro: quante spire si ottengono e quale area efficace?
>>> soluzione
Ogni spira è lunga $\pi \times 0{,}10 \approx 0{,}314$ m, quindi circa 3180 spire; ciascuna racchiude $\pi \times 0{,}05^2 \approx 7{,}9 \times 10^{-3}$ m², in tutto circa 25 m².
:::

::: esercizio La curva del rover [medio]
Quale differenza di fase produce la bobina di 25 m² con luce da 1550 nm, se il rover gira di un grado al secondo?
>>> soluzione
$\Omega = 0{,}0175$ rad/s e $\Delta\varphi = 8\pi \times 25 \times 0{,}0175/(1{,}55 \times 10^{-6} \times 3{,}00 \times 10^{8}) \approx 0{,}024$ rad.
:::

::: esercizio La differenza di tempo [medio]
Per un singolo anello di 1 m² che ruota alla velocità angolare della Terra, $7{,}3 \times 10^{-5}$ rad/s, quanto vale la differenza di tempo fra i due fasci?
>>> soluzione
$\Delta t = 4 \times 1 \times 7{,}3 \times 10^{-5}/(3{,}00 \times 10^{8})^2 \approx 3{,}2 \times 10^{-21}$ s.
:::
