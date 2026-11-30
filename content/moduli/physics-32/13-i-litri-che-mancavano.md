---
id: m13
titolo: I litri che mancavano
sottotitolo: Caso nelle serre di Moora, dove i misuratori di portata, che contano l'acqua con un campo magnetico e due elettrodi, cominciano a segnare meno litri di quelli che passano proprio quando le serre passano all'acqua pura di un nuovo condensatore d'umidità, per capire come la forza di Lorentz separa gli ioni dell'acqua in moto e perché una tensione che non dipende dagli ioni si legge male quando gli ioni sono pochi
tipo: caso
livello: applica
minuti: 35
luogo: sito:serre
concetti: forza di Lorentz; selettore di velocità; effetto Hall
fonti: Libro della galassia, capitolo «Particelle cariche nei campi magnetici», paragrafi «Il campo magnetico e la forza di Lorentz», «Campi incrociati: l'elettrone di Thomson» e «L'effetto Hall»
c-vf: 8e-3*1.2*0.04*1e3
---
## Le radici fradice {#radici}

Le serre di Moora coprono un pendio terrazzato a monte di {{colonia}}, e producono buona parte delle verdure della base. Morena Castellazzi, che le dirige, si accorge che in tre serre su cinque le piante di pomodoro hanno le foglie gialle e le radici fradice, coperte da una muffa bianca. Le piante ricevono troppa acqua. Eppure il sistema di irrigazione, secondo i registri, distribuisce esattamente i litri programmati. Morena chiama Ascanio Ferrucci, e Ascanio porta con sé Leandro Bassetti.

## Un misuratore senza parti mobili {#misuratore}

Ogni serra ha sul tubo principale un misuratore di portata elettromagnetico: un tratto di tubo di plastica di quattro centimetri di diametro, con due bobine sopra e sotto che producono un campo magnetico verticale di circa 8 millitesla, e due piccoli elettrodi di acciaio a destra e a sinistra, a contatto con l'acqua. Ascanio spiega a Leandro come funziona. L'acqua delle serre contiene sali disciolti, cioè ioni positivi e negativi. Quando scorre lungo il tubo con velocità $v$, gli ioni si muovono nel campo e subiscono la forza di Lorentz $q\,\vec v\times\vec B$, orizzontale e perpendicolare al tubo. Gli ioni positivi vengono spinti verso un elettrodo, quelli negativi verso l'altro.

Ascanio aggiunge che l'idea è antica. Nel 1832 Michael Faraday tentò di misurare la tensione che il Tamigi, scorrendo nel campo magnetico terrestre, avrebbe dovuto produrre fra due lastre di metallo calate dal ponte di Waterloo, una per riva. Il segnale atteso era piccolo, e i disturbi chimici degli elettrodi lo coprirono. Lo stesso principio, con strumenti migliori, misura oggi le correnti marine dalle tensioni indotte nei cavi sottomarini.

## La stessa condizione di Thomson {#equilibrio}

Le cariche che si accumulano sulle pareti creano un campo elettrico trasversale, che si oppone a ulteriori accumuli. L'equilibrio si raggiunge quando la forza elettrica bilancia quella magnetica,

$$qE = qvB, \qquad E = vB,$$

la stessa condizione del selettore di velocità e dell'effetto Hall. Fra i due elettrodi, a distanza $D$, compare la tensione

$$V = BvD.$$

Leandro nota subito la cosa più sorprendente: la tensione dipende dalla velocità dell'acqua, dal campo e dal diametro, mentre la carica degli ioni e il loro numero sono assenti dalla formula. Ascanio conferma. È il motivo per cui questi misuratori si usano per acque molto diverse, dal latte alle acque di scarico. Con una velocità di 1,2 metri al secondo, la tensione vale circa {{vf|2}} millivolt, e la portata, data dalla velocità per la sezione del tubo, circa 1,5 litri al secondo.

## L'indizio {#indizio}

Morena racconta che i guai sono cominciati tre settimane prima. In quei giorni la base ha messo in funzione un impianto che condensa l'umidità dell'aria delle serre e la recupera, e da allora le tre serre servite dal nuovo impianto ricevono acqua di condensa, quasi pura, mentre le altre due continuano a ricevere l'acqua della cisterna, già arricchita di nutrienti. Le serre malate sono proprio le tre della condensa. Leandro misura con un conduttimetro le due acque: la soluzione della cisterna conduce circa 1,5 millisiemens per centimetro, l'acqua di condensa circa 2 microsiemens per centimetro, settecentocinquanta volte meno.

## La causa {#causa}

Ascanio smonta il coperchio dell'elettronica di un misuratore. Il segnale fra gli elettrodi arriva a un amplificatore che ha una resistenza d'ingresso di circa cinque milioni di ohm. La tensione $BvD$ esiste sempre, anche con acqua quasi pura, perché anche pochi ioni bastano a crearla. Per misurarla, però, l'amplificatore deve prelevare dagli elettrodi una piccola corrente, e la corrente deve attraversare l'acqua. L'acqua fra gli elettrodi si comporta come una resistenza in serie, che con elettrodi di sei millimetri vale circa $1/(\sigma d)$, con $\sigma$ conducibilità e $d$ diametro degli elettrodi.

Leandro fa il conto. Con la soluzione della cisterna, $\sigma = 0{,}15$ siemens al metro, la resistenza dell'acqua vale circa 1100 ohm, trascurabile rispetto a cinque milioni. Con l'acqua di condensa, $\sigma = 2\times10^{-4}$ siemens al metro, vale circa 830 mila ohm. Il partitore formato dall'acqua e dall'amplificatore lascia arrivare all'amplificatore soltanto la frazione

$$\frac{5{,}0}{5{,}0 + 0{,}83} \approx 0{,}86$$

della tensione vera. Il misuratore legge circa il 14 per cento in meno, e il regolatore, per raggiungere i litri programmati, tiene aperte le valvole più a lungo: le piante ricevono circa un sesto di acqua in più. Le letture, inoltre, oscillano, perché con una resistenza così alta il rumore elettrico degli elettrodi e dei cavi pesa di più. Molti misuratori elettromagnetici dichiarano infatti una conducibilità minima, di qualche microsiemens per centimetro: l'acqua di condensa sta proprio al limite.

## La conferma {#conferma}

Per verificare la diagnosi, Ascanio e Leandro riempiono una vasca da duecento litri con l'acqua di condensa e la fanno passare attraverso il misuratore. Il misuratore conta 172 litri. Poi sciolgono nella vasca una piccola dose di nutrienti, portando la conducibilità a 1 millisiemens per centimetro, e ripetono la prova: il misuratore conta 199 litri. La differenza fra le due prove corrisponde al calcolo del partitore, entro gli errori. Morena osserva che la fisica del misuratore era giusta e che l'errore stava nel modo di leggerlo.

## I rimedi {#rimedi}

Le soluzioni proposte sono tre. La più semplice è aggiungere i nutrienti all'acqua di condensa prima del misuratore anziché dopo, come si faceva per comodità: l'acqua arriva alle piante con gli stessi sali, e il misuratore la legge correttamente. La seconda è sostituire l'amplificatore con uno a resistenza d'ingresso molto più alta, di migliaia di milioni di ohm, che preleva una corrente trascurabile anche dall'acqua quasi pura. La terza è usare per l'acqua di condensa un misuratore di altro tipo, a ultrasuoni o a turbina, che non ha bisogno di ioni. Il consiglio sceglie la prima, che non costa nulla, e Morena fa togliere le piante malate e ridurre l'irrigazione finché le radici non si asciugano.

## Riassunto {#riassunto}

Nell'acqua che scorre in un campo magnetico la forza di Lorentz spinge gli ioni positivi e negativi verso pareti opposte, finché il campo elettrico che ne risulta bilancia la forza magnetica, $E = vB$, come nel selettore di velocità e nell'effetto Hall. Fra due elettrodi a distanza $D$ compare la tensione $BvD$, proporzionale alla velocità e indipendente dalla carica e dal numero degli ioni. Per leggerla l'amplificatore preleva una corrente che attraversa l'acqua: con acqua quasi pura la resistenza dell'acqua diventa confrontabile con quella dell'amplificatore, e il misuratore legge meno del vero.

## Domande di controllo {#controllo}

::: esercizio La tensione del misuratore [base]
Quale tensione compare fra gli elettrodi di un tubo di 4,0 cm, con un campo di 8,0 mT e acqua a 0,50 m/s?
>>> soluzione
$V = BvD = 8{,}0\times10^{-3}\times0{,}50\times0{,}040 = 1{,}6\times10^{-4}$ V, cioè 0,16 mV.
:::

::: esercizio La portata [medio]
Con quale portata, in litri al minuto, il misuratore dell'esercizio precedente segna 0,16 mV?
>>> soluzione
La sezione del tubo vale $\pi\times0{,}020^2 \approx 1{,}26\times10^{-3}$ m², e la portata $0{,}50\times1{,}26\times10^{-3} \approx 6{,}3\times10^{-4}$ m³/s, circa 38 litri al minuto.
:::

::: esercizio L'amplificatore migliore [avanzato]
Con l'acqua di condensa, resistenza dell'acqua 0,83 MΩ, quale resistenza d'ingresso dovrebbe avere l'amplificatore perché l'errore scenda sotto lo 0,1 per cento?
>>> soluzione
Serve $R/(R + 0{,}83) > 0{,}999$, cioè $R > 0{,}999\times0{,}83/0{,}001 \approx 830$ MΩ: circa un miliardo di ohm.
:::
