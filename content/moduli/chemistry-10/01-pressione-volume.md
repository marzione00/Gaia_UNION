---
id: m01
titolo: Pressione, volume e temperatura
sottotitolo: Che cos'è la pressione e come si misura sotto un'aria sedici volte più densa di quella terrestre, e come le leggi di Boyle, di Charles e di Avogadro si riuniscono nell'equazione di stato dei gas ideali, nelle camere stagne di {{colonia}}
tipo: capitolo
livello: base
minuti: 60
luogo: colonia
concetti: pressione e sue unità; legge di Boyle; legge di Charles e temperatura assoluta; legge di Avogadro e volume molare; equazione di stato dei gas ideali; ordini di grandezza
fonti: R. Boyle, A Defence of the Doctrine Touching the Spring and Weight of the Air, Londra, 1662; J. L. Gay-Lussac, Recherches sur la dilatation des gaz et des vapeurs, Annales de chimie 43 (1802) 137-175; A. Avogadro, Essai d'une manière de déterminer les masses relatives des molécules élémentaires des corps, Journal de physique 73 (1811) 58-76; R. H. Petrucci e altri, General Chemistry, 11ª edizione, Pearson, 2017, capitolo 6; Libro della galassia, capitolo «Gas e stato aeriforme», sezioni da «La pressione» a «L'equazione di stato dei gas ideali»
c-hg: pPa/(13595*g)
c-hw: pPa/(1000*g)
c-vm: 8.314*T/pPa*1000
c-rap: pBar/1.01325
---
## La camera stagna {#camera}

Ogni mattina, prima di uscire con la sua squadra, Hamid Rostami attraversa la camera stagna principale di {{colonia}}. È una stanza d'acciaio con due porte: una dà sui corridoi della colonia, dove la pressione è tenuta vicina a quella terrestre, l'altra sull'esterno, dove l'aria di {{pianeta}} preme con una pressione di circa {{pBar|1}} bar. Le due porte non si aprono mai insieme. Quando la squadra è dentro, chiusa nelle tute rigide che mantengono all'interno la pressione della colonia, un compressore porta lentamente la pressione della camera dal valore interno a quello esterno, in una ventina di minuti; al ritorno, una pompa la riporta indietro. Sul quadro della camera un manometro, un termometro e un contatore di volume registrano ogni passaggio nel registro delle camere stagne. Questo capitolo spiega le leggi che legano quei tre numeri.

## Che cos'è la pressione {#pressione}

La pressione è la forza esercitata perpendicolarmente su una superficie, divisa per l'area della superficie:

$$P = \frac{F}{A} .$$

Nel Sistema Internazionale si misura in pascal, un newton per metro quadrato, un'unità piccola. Nella pratica si usano il kilopascal e il bar, che vale centomila pascal e dal 1982 è la pressione standard della chimica. L'atmosfera standard, la pressione media dell'aria terrestre al livello del mare, vale 101 325 pascal, cioè 1,013 bar o 760 millimetri di mercurio.

La pressione di un gas nasce dagli urti delle sue molecole contro le pareti del recipiente. Sulla porta esterna della camera stagna, larga un metro e alta due, l'aria di {{pianeta}} preme con una forza di circa tre milioni di newton, il peso di trecento tonnellate sulla Terra. Per questo la porta si apre soltanto quando la pressione è la stessa dai due lati.

## Pressione assoluta e pressione relativa {#relativa}

Sul quadro della camera stagna ci sono due manometri, e i nuovi arrivati li confondono spesso. Il primo misura la pressione assoluta, rispetto al vuoto: segna circa un bar nei corridoi e circa {{pBar|0}} bar all'esterno. Il secondo misura la pressione relativa, cioè la differenza fra la pressione della camera e quella dei corridoi: segna zero quando la porta interna si può aprire, e circa {{pBar|0}} meno uno quando si può aprire quella esterna. Gli strumenti di tutti i giorni, come i manometri delle bombole e degli pneumatici, misurano quasi sempre la pressione relativa. Nelle leggi dei gas, però, serve sempre la pressione assoluta: un gas a pressione relativa zero ha la stessa pressione dell'ambiente, tutt'altro che nulla.

## Il barometro {#barometro}

Nel 1644 Evangelista Torricelli riempì di mercurio un tubo chiuso a un'estremità e lo capovolse in una bacinella di mercurio: la colonna scese e si fermò a circa 76 centimetri, sostenuta dalla pressione dell'aria sulla bacinella. La pressione di una colonna di liquido di densità $\rho$ e altezza $h$ vale $\rho g h$. Su {{pianeta}}, con una gravità di circa {{g|2}} metri al secondo quadrato e una pressione sedici volte maggiore, un barometro a mercurio avrebbe bisogno di una colonna di circa {{hg|1}} metri, e uno ad acqua di circa {{hw|0}} metri. La stazione meteorologica usa infatti barometri elettronici, con una sottile membrana di silicio che si deforma sotto la pressione.

::: figura libro-barometro
{"w":560,"h":336,"items":[{"t":"rect","p":[150,250,260,50],"c":"muted","r":4},{"t":"rect","p":[256,60,48,212],"c":"muted","r":2},{"t":"rect","p":[258,118,44,180],"c":"force2","r":1},{"t":"rect","p":[152,262,256,36],"c":"force2","r":2},{"t":"poly","pts":[[254,58],[306,58],[306,272],[254,272]],"close":true,"c":"ax","w":2},{"t":"text","p":[280,92],"s":"vuoto","c":"ax","size":12},{"t":"arrow","p":[370,196,370,256],"c":"force","w":2.4,"head":9},{"t":"text","p":[370,170],"s":"pressione","c":"force","size":12},{"t":"text","p":[370,186],"s":"atmosferica","c":"force","size":12},{"t":"line","p":[232,118,232,262],"c":"ax","w":1.4},{"t":"line","p":[224,118,240,118],"c":"ax","w":1.4},{"t":"line","p":[224,262,240,262],"c":"ax","w":1.4},{"t":"text","p":[222,182],"s":"760 mm","c":"ax","size":13,"a":"end"},{"t":"text","p":[222,200],"s":"al livello del mare","c":"muted","size":11,"a":"end"},{"t":"text","p":[280,322],"s":"mercurio","c":"force2","size":12}]}
---
Il barometro di Torricelli. La pressione dell'atmosfera sulla superficie del mercurio nella bacinella sostiene una colonna alta circa $760\un{mm}$; sopra la colonna resta il vuoto.
:::

## La legge di Boyle {#boyle}

Nel 1662 Robert Boyle studiò come varia il volume di una quantità fissa d'aria al variare della pressione. Trovò che, a temperatura costante, il volume è inversamente proporzionale alla pressione:

$$PV = \text{costante}, \qquad P_1V_1 = P_2V_2 .$$

Hamid ne vede gli effetti ogni giorno. Un sacchetto di plastica chiuso, pieno d'aria alla pressione della colonia, si affloscia quando la camera stagna sale alla pressione esterna: il suo volume si riduce di circa {{rap|0}} volte. Al ritorno, lo stesso sacchetto si gonfia di nuovo. Un sacchetto riempito all'esterno e portato dentro, invece, scoppia: per questo le squadre non riportano mai contenitori sigillati senza farli sfiatare.

## La legge di Charles e lo zero assoluto {#charles}

Un gas scaldato a pressione costante si espande. Verso il 1787 Jacques Charles, e nel 1802 Joseph Louis Gay-Lussac, misurarono che a pressione costante il volume cresce linearmente con la temperatura, e che le rette di tutti i gas, prolungate verso il basso, raggiungono il volume zero alla stessa temperatura, $-273{,}15$ gradi. Nessun gas ci arriva, perché prima condensa; ma quella temperatura ha un significato preciso: è lo zero assoluto. Nella scala Kelvin, proposta da William Thomson nel 1848, la temperatura si ottiene da quella Celsius aggiungendo 273,15, e la legge di Charles diventa una proporzionalità:

$$\frac{V}{T} = \text{costante} .$$

Allo stesso modo, a volume costante, la pressione è proporzionale alla temperatura assoluta. Le bombole delle squadre, lasciate al sole della stella bianca, si scaldano e la loro pressione sale; il registro lo prevede, e le valvole di sicurezza sono tarate di conseguenza. Lo stesso effetto si vede con i palloni sonda della stazione meteorologica: un pallone gonfiato al mattino, quando l'aria è fresca, si tende nelle ore più calde e si affloscia di sera. Fra 10 e 30 gradi la temperatura assoluta cresce di circa il 7 per cento, e di tanto cresce il volume del pallone, se la pressione resta la stessa.

::: figura libro-charles
{"w":640,"h":300,"items":[{"t":"line","p":[60,250,600,250],"c":"ax","w":1.6},{"t":"arrow","p":[360,262,360,40],"c":"ax","w":1.6,"head":9},{"t":"text","p":[368,46],"s":"volume (L)","c":"ax","size":12,"a":"start"},{"t":"text","p":[600,292],"s":"temperatura (°C)","c":"ax","size":13,"a":"end"},{"t":"line","p":[140.0,250,140.0,255],"c":"ax","w":1.2},{"t":"text","p":[140.0,270],"s":"−200","c":"muted","size":12},{"t":"line","p":[250.0,250,250.0,255],"c":"ax","w":1.2},{"t":"text","p":[250.0,270],"s":"−100","c":"muted","size":12},{"t":"line","p":[360.0,250,360.0,255],"c":"ax","w":1.2},{"t":"text","p":[360.0,270],"s":"0","c":"muted","size":12},{"t":"line","p":[470.0,250,470.0,255],"c":"ax","w":1.2},{"t":"text","p":[470.0,270],"s":"100","c":"muted","size":12},{"t":"line","p":[580.0,250,580.0,255],"c":"ax","w":1.2},{"t":"text","p":[580.0,270],"s":"200","c":"muted","size":12},{"t":"line","p":[355,204.0,360,204.0],"c":"ax","w":1.2},{"t":"text","p":[351,208.0],"s":"10","c":"muted","size":12,"a":"end"},{"t":"line","p":[355,158.0,360,158.0],"c":"ax","w":1.2},{"t":"text","p":[351,162.0],"s":"20","c":"muted","size":12,"a":"end"},{"t":"line","p":[355,112.0,360,112.0],"c":"ax","w":1.2},{"t":"text","p":[351,116.0],"s":"30","c":"muted","size":12,"a":"end"},{"t":"line","p":[355,66.0,360,66.0],"c":"ax","w":1.2},{"t":"text","p":[351,70.0],"s":"40","c":"muted","size":12,"a":"end"},{"t":"plot","o":[360,250],"sx":1.1,"sy":4.6,"pts":[[-50,18.5537233],[200,39.3398799]],"c":"force2","w":2.6},{"t":"plot","o":[360,250],"sx":1.1,"sy":4.6,"pts":[[-273.15,0],[-50,18.5537233]],"c":"force2","w":1.6,"dash":true},{"t":"text","p":[588.0,73.0],"s":"1 bar","c":"force2","size":12,"a":"start"},{"t":"plot","o":[360,250],"sx":1.1,"sy":4.6,"pts":[[-50,9.2768617],[200,19.6699399]],"c":"force3","w":2.6},{"t":"plot","o":[360,250],"sx":1.1,"sy":4.6,"pts":[[-273.15,0],[-50,9.2768617]],"c":"force3","w":1.6,"dash":true},{"t":"text","p":[588.0,163.5],"s":"2 bar","c":"force3","size":12,"a":"start"},{"t":"plot","o":[360,250],"sx":1.1,"sy":4.6,"pts":[[-50,4.6384308],[200,9.83497]],"c":"force","w":2.6},{"t":"plot","o":[360,250],"sx":1.1,"sy":4.6,"pts":[[-273.15,0],[-50,4.6384308]],"c":"force","w":1.6,"dash":true},{"t":"text","p":[588.0,208.8],"s":"4 bar","c":"force","size":12,"a":"start"},{"t":"circle","p":[59.5,250.0,5],"c":"force4"},{"t":"text","p":[59.5,270],"s":"−273,15","c":"force4","size":12},{"t":"text","p":[150,60],"s":"tratto continuo: misure","c":"muted","size":11},{"t":"text","p":[150,76],"s":"tratteggio: estrapolazione","c":"muted","size":11}]}
---
Volume di una mole di gas ideale in funzione della temperatura, a tre pressioni diverse. Le rette prolungate si incontrano tutte nello stesso punto, a $-273{,}15\,^\circ\mathrm{C}$; nessun gas reale arriva fin lì, perché prima condensa.
:::

## La legge di Avogadro {#avogadro}

Nel 1811 Amedeo Avogadro propose che volumi uguali di gas diversi, alla stessa temperatura e pressione, contengano lo stesso numero di molecole. Il volume di una mole di gas, il volume molare, è quindi lo stesso per tutti i gas ideali nelle stesse condizioni: 22,7 litri a zero gradi e un bar, 24,8 litri a 25 gradi e un bar. All'aperto su {{pianeta}}, alla temperatura media e alla pressione dell'aria, una mole di gas occupa appena {{vm|2}} litri. Lo stesso volume contiene lo stesso numero di molecole di idrogeno, di azoto o di anidride carbonica, anche se le loro masse sono diversissime: conta il numero delle particelle che urtano le pareti, e la loro natura chimica pesa pochissimo.

## Quanto pesa l'aria del pianeta {#peso}

Il volume molare così piccolo ha una conseguenza che le squadre sentono ogni volta che escono. In un metro cubo d'aria esterna ci sono circa seicentocinquanta moli di gas, sedici volte più che in un metro cubo d'aria terrestre. Se quell'aria fosse fatta soprattutto di azoto, come quella della Terra, un metro cubo peserebbe quasi diciannove chilogrammi: camminare all'aperto significa spostare un fluido sedici volte più denso dell'aria terrestre, e il vento, anche lento, spinge con la forza di una burrasca. Le piattaforme a foglia della colonia, larghe e sottili, sono progettate per sfruttare questa spinta.

## L'equazione di stato {#stato}

Le tre leggi si riuniscono in un'unica relazione. Il volume è proporzionale alla quantità e alla temperatura assoluta, e inversamente proporzionale alla pressione:

$$PV = nRT ,$$

con la costante dei gas $R = 8{,}314$ joule per mole e per kelvin, cioè 0,08314 litri per bar per mole e per kelvin. Un gas che obbedisce esattamente a questa equazione si chiama ideale. Nessun gas reale lo fa a ogni pressione e temperatura, ma a pressioni di qualche bar e a temperature ben superiori a quella di ebollizione gli scarti sono minori dell'uno per cento. A sedici bar, come nell'aria di {{pianeta}}, cominciano a farsi sentire, e il terzo capitolo ne parla.

Per una quantità fissa di gas che passa da uno stato a un altro, l'equazione dà

$$\frac{P_1V_1}{T_1} = \frac{P_2V_2}{T_2} ,$$

che contiene le tre leggi come casi particolari. È la relazione che Hamid usa più spesso.

## Un conto del registro {#registro}

Il registro di un giorno qualunque riporta un esempio. La camera stagna ha un volume di trenta metri cubi. All'inizio contiene aria della colonia a 1,0 bar e 20 gradi; il compressore la porta a 16,0 bar mescolandola con aria esterna filtrata, alla stessa temperatura. Quante moli di gas contiene la camera alla fine? Con $PV = nRT$, $n = 16{,}0\cdot10^5 \times 30/(8{,}314 \times 293) \approx 19\,700$ moli, sedici volte le 1230 iniziali. Durante la compressione, però, il termometro sale di qualche grado, perché comprimere un gas lo scalda; e la pressione si assesta soltanto quando la camera si è raffreddata. Per questo Hamid aspetta sempre due minuti prima di aprire la porta.

## Le unità nel registro {#unita}

Il registro usa il bar per tutte le pressioni, il kelvin per le temperature nei calcoli e i gradi Celsius per quelle lette sui termometri, il metro cubo per i volumi delle camere e il litro per quelli delle bombole. Hamid insiste con i nuovi tecnici su due conversioni, che risolvono quasi tutti gli errori: si aggiunge 273,15 ai gradi Celsius prima di usare una legge dei gas, e si ricorda che un bar vale cento kilopascal e che un metro cubo vale mille litri. Con la costante dei gas scritta come 0,08314 litri per bar per mole e per kelvin, pressioni in bar e volumi in litri si possono usare direttamente, senza passare dal pascal.

## Domande {#esercizi}

::: esercizio Il sacchetto [base]
Un sacchetto contiene 2,0 litri d'aria a 1,0 bar. Che volume occupa a 16,0 bar, alla stessa temperatura?
>>> soluzione
$V_2 = P_1V_1/P_2 = 1{,}0 \times 2{,}0/16{,}0 = 0{,}125$ litri, un ottavo di litro.
:::

::: esercizio La bombola al sole [base]
Una bombola a 200 bar e 20 gradi viene lasciata al sole e raggiunge 50 gradi. Che pressione raggiunge, se il volume non cambia?
>>> soluzione
$P_2 = 200 \times 323/293 \approx 220$ bar. La temperatura va sempre in kelvin.
:::
