---
id: m02
titolo: Densità, reazioni e miscele di gas
sottotitolo: Come l'equazione di stato dà la densità di un gas e la sua massa molare, come entra nella stechiometria delle reazioni che producono gas e come descrive le miscele con le pressioni parziali, alla stazione meteorologica di {{pianeta}}
tipo: capitolo
livello: applica
minuti: 65
luogo: sito:stazione
concetti: densità e massa molare dei gas; stechiometria dei gas; pressioni parziali e frazioni molari; equazione di stato dei gas ideali; legge di Avogadro e volume molare; ordini di grandezza
fonti: J. Dalton, Experimental enquiry into the proportion of the several gases or elastic fluids, constituting the atmosphere, Memoirs of the Literary and Philosophical Society of Manchester 1 (1805) 244-258; Lord Rayleigh, W. Ramsay, Argon, a new constituent of the atmosphere, Philosophical Transactions of the Royal Society A 186 (1895) 187-241; R. H. Petrucci e altri, General Chemistry, 11ª edizione, Pearson, 2017, paragrafi 6-4 e 6-6; Libro della galassia, capitolo «Gas e stato aeriforme», sezioni da «Densità e massa molare» a «Le miscele di gas»
c-ra: pPa*(28.0*(1-co2)+44.0*co2)/1000/(8.314*T)
c-rhe: pPa*0.004/(8.314*T)
c-pco2: pBar*co2
c-co2p: 100*co2
---
## La stazione {#stazione}

La stazione meteorologica di {{pianeta}} sta su una collina a qualche chilometro da {{colonia}}, sopra la linea della costa. Ingibjörg Eiríksdóttir la dirige: ogni mattina lancia un pallone sonda che sale per decine di chilometri misurando pressione, temperatura, umidità e composizione dell'aria. Prima di ogni lancio deve fare tre conti: quanto gas mettere nel pallone, quanto pesa l'aria che il pallone sposterà, quali gas troverà salendo. Tutti e tre si fanno con l'equazione di stato dei gas ideali, applicata in modi diversi.

## La densità di un gas {#densita}

Poiché il numero di moli è la massa divisa per la massa molare, $n = m/M$, l'equazione di stato si può scrivere in funzione della densità $\rho = m/V$:

$$\rho = \frac{PM}{RT} .$$

La densità di un gas è proporzionale alla sua massa molare e alla pressione, e inversamente proporzionale alla temperatura assoluta. Sulla Terra, a 25 gradi e un bar, l'aria ha una densità di 1,17 grammi per litro, l'elio di 0,16. Su {{pianeta}}, alla pressione di circa {{pBar|1}} bar e alla temperatura media, l'elio ha una densità di circa {{rhe|2}} chilogrammi per metro cubo; l'aria, se il resto dei suoi gas fosse azoto come sulla Terra, di circa {{ra|1}}. Ogni metro cubo di elio nel pallone sposta un metro cubo d'aria che pesa sedici chilogrammi di più: un pallone di un metro cubo solleva il peso di una valigia.

## Dalla densità alla massa molare {#massa-molare}

Rovesciando la formula, $M = \rho RT/P$: misurando la densità di un gas a temperatura e pressione note se ne ricava la massa molare. Nell'Ottocento fu il metodo per determinare le masse molari di molte sostanze volatili. Nel 1894 Lord Rayleigh notò che l'azoto ricavato dall'aria, togliendone l'ossigeno, l'umidità e l'anidride carbonica, era più denso di circa mezzo per cento dell'azoto ottenuto da composti chimici come l'ammoniaca. Insieme a William Ramsay scoprì la causa: l'aria conteneva un gas sconosciuto, più pesante e inerte, che chiamarono argon. Una differenza di mezzo per cento in una densità aveva rivelato un nuovo elemento.

Ingibjörg usa lo stesso metodo per controllare i gas raccolti dai palloni: un recipiente di vetro di volume noto, pesato vuoto e pieno a pressione e temperatura note, dà la massa molare media della miscela con una precisione di qualche millesimo. Per una miscela, la massa molare media è la somma delle masse molari dei componenti pesate con le loro frazioni molari.

## I gas nelle reazioni {#reazioni}

L'equazione di stato collega il volume alla quantità chimica, e permette di applicare la stechiometria alle reazioni in cui compaiono gas. Quando reagenti e prodotti gassosi sono misurati alla stessa temperatura e pressione, i loro volumi stanno negli stessi rapporti dei coefficienti della reazione: lo aveva osservato Gay-Lussac nel 1808, ed è una conseguenza diretta della legge di Avogadro. Nella combustione del metano,

$$\mathrm{CH_4} + 2\,\mathrm{O_2} \longrightarrow \mathrm{CO_2} + 2\,\mathrm{H_2O} ,$$

un litro di metano consuma due litri di ossigeno e produce un litro di anidride carbonica e due di vapore, se tutti i volumi sono misurati nelle stesse condizioni.

La stazione produce l'idrogeno per alcuni palloni per elettrolisi dell'acqua, $2\,\mathrm{H_2O} \rightarrow 2\,\mathrm{H_2} + \mathrm{O_2}$. Un chilogrammo d'acqua, 55,5 moli, dà 55,5 moli di idrogeno e la metà di ossigeno. A un bar e 25 gradi l'idrogeno occuperebbe circa 1380 litri; compresso alla pressione esterna di {{pianeta}}, per gonfiare un pallone che deve partire dal suolo, ne occupa sedici volte meno, circa 85 litri.

## Le miscele e le pressioni parziali {#miscele}

In una miscela di gas che non reagiscono fra loro, ogni componente si comporta come se fosse solo nel recipiente. La pressione che eserciterebbe da solo, alla stessa temperatura e nello stesso volume, si chiama pressione parziale. Nel 1801 John Dalton osservò che la pressione totale è la somma delle pressioni parziali. Poiché ogni pressione parziale è proporzionale al numero di moli del componente, il rapporto fra pressione parziale e pressione totale è la frazione molare:

$$P_\mathrm{A} = x_\mathrm{A}\, P_{\mathrm{tot}} .$$

L'aria di {{pianeta}} contiene il {{co2p|1}} per cento di anidride carbonica. La percentuale sembra modesta, ma alla pressione totale di {{pBar|1}} bar corrisponde una pressione parziale di circa {{pco2|2}} bar, più di mille volte quella dell'anidride carbonica dell'aria terrestre, circa 0,0004 bar, e molto sopra il livello oltre il quale il gas è pericoloso per chi lo respira. Sulla Terra il limite per un'esposizione di una giornata di lavoro è di mezzo centesimo di bar. A decidere è la pressione parziale, assai più della percentuale, e per questo le squadre escono sempre con le bombole.

::: figura libro-aria
{"w":660,"h":246,"items":[{"t":"text","p":[330,24],"s":"pressioni parziali dell'aria secca (kPa)","c":"ax","size":12},{"t":"text","p":[140,74],"s":"livello del mare","c":"ax","size":12,"a":"end"},{"t":"rect","p":[150,58,316.4,26],"c":"force2","r":1},{"t":"text","p":[308.2,102],"s":"N₂ 79,1","c":"ax","size":11},{"t":"rect","p":[466.4,58,84.9,26],"c":"force4","r":1},{"t":"text","p":[508.8,102],"s":"O₂ 21,2","c":"ax","size":11},{"t":"rect","p":[551.3,58,3.8,26],"c":"force3","r":1},{"t":"text","p":[563.0,76],"s":"totale 101,3","c":"muted","size":11,"a":"start"},{"t":"text","p":[140,164],"s":"vetta dell'Everest","c":"ax","size":12,"a":"end"},{"t":"rect","p":[150,148,105.3,26],"c":"force2","r":1},{"t":"text","p":[202.6,192],"s":"N₂ 26,3","c":"ax","size":11},{"t":"rect","p":[255.3,148,28.2,26],"c":"force4","r":1},{"t":"text","p":[269.4,192],"s":"O₂ 7,1","c":"ax","size":11},{"t":"rect","p":[283.5,148,1.3,26],"c":"force3","r":1},{"t":"text","p":[292.7,166],"s":"totale 33,7","c":"muted","size":11,"a":"start"},{"t":"text","p":[330,232],"s":"la frazione molare di ogni gas resta la stessa; cambia la pressione totale","c":"muted","size":11}]}
---
Pressioni parziali dei componenti dell'aria secca al livello del mare e sulla vetta dell'Everest. Le frazioni molari sono le stesse; la pressione parziale dell'ossigeno in vetta, circa $7{,}1\un{kPa}$, è un terzo di quella a cui l'organismo umano è abituato.
:::

## Il vapore in un'aria densa {#vapore}

Le pressioni parziali spiegano anche un fatto che sorprende i nuovi arrivati: l'aria di {{pianeta}}, pur sopra una costa umida, contiene in proporzione pochissimo vapore acqueo. La pressione parziale massima del vapore dipende soltanto dalla temperatura: alla temperatura media della superficie, una ventina di gradi, vale circa 2,3 kilopascal, sulla Terra come su {{pianeta}}. Ma su {{pianeta}} la pressione totale è sedici volte maggiore, e la frazione molare del vapore nell'aria satura scende a poco più di un millesimo, contro i due centesimi abbondanti dell'aria terrestre alla stessa temperatura. Le nubi e le piogge dipendono dalla pressione parziale del vapore assai più che dalla sua percentuale, e la stazione misura infatti l'umidità come pressione parziale, in kilopascal.

## Quanto gas per un pallone {#quanto}

Per il pallone del mattino, un involucro che a terra deve contenere due metri cubi, Ingibjörg calcola la quantità di elio con $n = PV/RT$: a sedici bar e 19 gradi servono circa 1300 moli, cioè più di cinque chilogrammi di elio, sedici volte quanto ne servirebbe sulla Terra. La spinta verso l'alto, però, cresce nella stessa proporzione, perché anche l'aria spostata è sedici volte più densa. Il rapporto fra il peso che il pallone solleva e la massa del gas che contiene resta quasi lo stesso dei palloni terrestri, intorno a sei: la pressione moltiplica la spinta e il gas necessario allo stesso modo.

## Gas raccolti su acqua {#acqua}

Nel laboratorio della stazione, quando un gas prodotto da una reazione si raccoglie facendolo gorgogliare in un cilindro capovolto pieno d'acqua, il gas raccolto contiene anche vapore acqueo. La sua pressione parziale è la tensione di vapore dell'acqua alla temperatura dell'esperimento, 3,17 kilopascal a 25 gradi, e va sottratta dalla pressione totale per ottenere quella del gas raccolto. È un dettaglio di pochi punti percentuali, che però decide se un calcolo è corretto o sbagliato di qualche per cento.

## Un campione dall'alto {#campione}

Al ritorno dei palloni, Darko Vuković, il chimico del laboratorio dei gas, analizza i campioni raccolti in quota. Un recipiente d'acciaio riempito a dieci chilometri d'altezza arriva in laboratorio con una pressione di 5,0 bar. L'analisi trova il 2,9 per cento di anidride carbonica e uno 0,05 per cento di vapore acqueo. Le pressioni parziali si ottengono moltiplicando le frazioni per la pressione totale: circa 0,15 bar di anidride carbonica e 0,0025 di vapore. Darko controlla sempre che la somma delle pressioni parziali di tutti i componenti misurati ridia la pressione totale letta sul manometro: se manca qualcosa, c'è un gas che lo strumento non ha visto, o una perdita nel recipiente. È lo stesso controllo, fatto con più precisione, che portò Rayleigh all'argon.

## Il pallone sale {#sale}

Salendo, il pallone sonda trova aria sempre meno densa e sempre meno pressione. Il gas nel pallone si espande, come vuole la legge di Boyle, e il pallone, partito grande come un ombrellone, arriva in quota largo come una stanza, finché la gomma cede. Le frazioni molari dei gas dell'aria restano quasi le stesse a ogni quota, perché i venti la mescolano di continuo; le pressioni parziali, invece, diminuiscono con la pressione totale. È ciò che Gay-Lussac scoprì nel 1804, salendo in pallone a settemila metri: l'aria in quota conteneva la stessa proporzione di ossigeno dell'aria al suolo.

## Tre usi della stessa equazione {#usi}

Ingibjörg riassume per i tirocinanti i tre conti del mattino. Per sapere quanto gas mettere nel pallone, risolve l'equazione di stato rispetto al numero di moli. Per sapere quanto pesa l'aria spostata, la scrive in funzione della densità. Per sapere quali gas troverà salendo, la applica a ciascun componente della miscela separatamente. È la stessa equazione, $PV = nRT$, letta tre volte da tre lati diversi, e la sua forza sta proprio in questo: con una sola relazione, la stazione prevede quantità, pesi e composizioni di qualunque gas, a qualunque pressione non troppo alta.

## Domande {#esercizi}

::: esercizio Il gas sconosciuto [medio]
Un gas raccolto dalla stazione ha una densità di 1,79 grammi per litro a 25 gradi e un bar. Quale massa molare ha, e di quale gas può trattarsi?
>>> soluzione
$M = \rho RT/P = 1{,}79 \times 0{,}08314 \times 298/1 \approx 44{,}4$ grammi per mole: probabilmente anidride carbonica, o il protossido di azoto, che ha la stessa massa molare.
:::

::: esercizio Quanto ossigeno [medio]
Quanti litri di ossigeno, misurati a 25 gradi e un bar, servono per bruciare 10 litri di propano nelle stesse condizioni, secondo $\mathrm{C_3H_8} + 5\,\mathrm{O_2} \rightarrow 3\,\mathrm{CO_2} + 4\,\mathrm{H_2O}$?
>>> soluzione
Cinque volte il volume del propano: 50 litri di ossigeno, con 30 litri di anidride carbonica prodotta.
:::
