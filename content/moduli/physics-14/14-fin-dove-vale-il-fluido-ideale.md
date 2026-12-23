---
id: m14
titolo: Fin dove vale il fluido ideale
sottotitolo: Fra le rovine del campo della prima spedizione, il registro dei guasti dell'equipaggio diventa l'occasione per elencare le ipotesi del fluido ideale e stimare dove cedono, dalla viscosità alla comprimibilità dell'aria, dalla cavitazione delle pompe alla tensione superficiale nei tubi sottili, fino ai fluidi che non obbediscono a nessuna viscosità fissa
tipo: limiti
livello: approfondisci
minuti: 40
luogo: sito:spedizione
concetti: limiti del fluido ideale; equazione di Bernoulli; viscosità; numero di Reynolds; moto laminare e turbolento; pressione assoluta e relativa
fonti: Libro della galassia, capitolo «Fluidi e pressione», paragrafi «Fluidi: pressione, galleggiamento e moto ideale» e «Fluidi in moto: applicazioni dell'equazione di Bernoulli»; il registro della spedizione è di fantasia
c-cs: sqrt(1.32*8.314*T/(co2*0.044+(1-co2)*0.028))
c-m3: 0.3*sqrt(1.32*8.314*T/(co2*0.044+(1-co2)*0.028))
c-ch: 2*0.072/(1000*g*0.0005)*100
c-ce: 2*0.072/(1000*9.81*0.0005)*100
c-vc: sqrt(2*(pPa-3000)/1000)
---
## Il registro dei guasti {#registro}

Il campo della prima spedizione sorge su una terrazza di sabbia sopra la foce del fiume, a pochi chilometri da {{colonia}}. Restano le piattaforme di cemento dei moduli, una torre di trivellazione arrugginita e un piccolo capannone senza tetto, dove l'equipaggio teneva l'officina. Nel capannone, anni fa, è stato ritrovato il registro dei guasti, un quaderno in cui l'ingegnere della spedizione annotava ogni macchina che si rompeva e la causa che riusciva a individuare. Lieke Vermeulen lo considera il documento più istruttivo della colonia, e lo legge con Jonah Petrakis seduta sul basamento della torre.

Quattro guasti del registro riguardano i fluidi, e ciascuno corrisponde a un'ipotesi del fluido ideale che, in quella macchina, aveva smesso di valere.

## Prima ipotesi: niente attrito {#attrito}

Il primo guasto è il più banale. La pompa che portava l'acqua dal fiume al campo, scelta con l'equazione di Bernoulli per vincere il dislivello di venti metri della terrazza, si rivelò insufficiente: l'acqua arrivava in cima con un filo di pressione. L'ingegnere aveva dimenticato le perdite per attrito nei duecento metri di tubo, che in un tubo turbolento, alla velocità scelta, consumavano quasi la metà della pressione della pompa.

La viscosità è l'ipotesi del fluido ideale che cade più spesso, e la sua importanza si misura con il numero di Reynolds. Per numeri di Reynolds grandi, come in una condotta d'acqua o attorno a un'auto, l'attrito si concentra in uno strato sottile vicino alle pareti, lo strato limite, e fuori da esso il fluido si comporta quasi come un fluido ideale; per questo l'equazione di Bernoulli funziona bene lontano dalle pareti e male nei tubi lunghi. Per numeri di Reynolds piccoli, come nei capillari del sangue o nel miele che cola, la viscosità domina dappertutto, e l'equazione di Bernoulli diventa inutile.

## Seconda ipotesi: niente compressione {#compressione}

Il secondo guasto riguarda un drone da ricognizione, costruito per volare veloce sopra la pianura. Il registro annota che il suo indicatore di velocità, un tubo di Pitot, dava valori sempre più alti di quelli veri al crescere della velocità, e che oltre i cento metri al secondo l'errore superava l'uno per cento, abbastanza da sbagliare di qualche chilometro la posizione stimata dopo un'ora di volo.

La causa era la comprimibilità dell'aria. Davanti al tubo di Pitot l'aria che si ferma si comprime, e la sua densità cresce; la formula del fluido incomprimibile, che usa una densità fissa, sbaglia. L'errore dipende dal rapporto fra la velocità e quella del suono, il numero di Mach, e cresce con il suo quadrato. Per numeri di Mach sotto 0,3 la densità cambia di meno del cinque per cento, e un gas si può trattare come un liquido; oltre, le correzioni diventano necessarie, e oltre la velocità del suono compaiono le onde d'urto.

Nell'aria del pianeta, pesante e ricca di anidride carbonica, il suono è più lento che sulla Terra: viaggia a circa {{cs|0}} metri al secondo, contro i circa 343 dell'aria terrestre. Il limite del numero di Mach 0,3 corrisponde quindi a circa {{m3|0}} metri al secondo, e il drone della spedizione, a cento metri al secondo, lo superava.

## Terza ipotesi: un fluido che resta liquido {#cavitazione}

Il terzo guasto è il più spettacolare. Dopo poche settimane di funzionamento, la girante della pompa della trivella, una ruota di bronzo con le pale ricurve, apparve corrosa come se fosse stata presa a martellate da minuscoli punteruoli, con la superficie coperta di crateri. La pompa, inoltre, faceva un rumore di ghiaia.

Era la cavitazione. Nelle zone in cui l'acqua accelera di più, sul dorso delle pale, l'equazione di Bernoulli prevede che la pressione cali; se scende sotto la pressione di vapore dell'acqua, circa tre kilopascal alla temperatura del fiume, l'acqua bolle a freddo e si formano bolle di vapore. Quando le bolle passano in una zona a pressione più alta, implodono in pochi millesimi di secondo, producendo microgetti e onde di pressione che erodono il metallo. Per un'acqua che parte dalla pressione atmosferica del pianeta, la pressione nel punto più veloce scende a quella di vapore, nel modello di Bernoulli, quando la velocità locale raggiunge circa

$$v = \sqrt{\frac{2(p_\text{atm} - p_\text{vap})}{\rho}} \approx {{vc|1}}\ \text{m/s},$$

una velocità che il dorso delle pale di una pompa raggiunge facilmente. L'equazione di Bernoulli, applicata con coerenza, prevede dunque il proprio fallimento: dove dà una pressione sotto quella di vapore, il fluido smette di essere un liquido omogeneo.

## Quarta ipotesi: un fluido senza superfici {#superfici}

Il quarto guasto riguarda il laboratorio. Per dosare i reagenti, l'equipaggio usava tubicini di vetro di un millimetro, e i volumi misurati risultavano sempre diversi da quelli calcolati con la legge di Stevino: l'acqua saliva nei tubicini più in alto del livello del recipiente. È la capillarità, dovuta alla tensione superficiale, la tendenza della superficie di un liquido a comportarsi come una membrana tesa. In un tubo di vetro di un millimetro di diametro l'acqua risale, sul pianeta, di circa {{ch|1}} centimetri, poco più che sulla Terra, dove risalirebbe di circa {{ce|1}} centimetri. La legge di Stevino e l'equazione di Bernoulli ignorano le superfici, e alle scale del millimetro la tensione superficiale diventa paragonabile al peso.

## Fluidi che sfuggono alla definizione {#strani}

Il registro contiene un'ultima annotazione, senza guasto: il fango di perforazione, una miscela di argilla e acqua pompata nella trivella, sfuggiva alla descrizione con una viscosità fissa. Fermo, era quasi solido, e reggeva i detriti della trivella senza lasciarli affondare; agitato, scorreva come un liquido. È un fluido non newtoniano, la cui viscosità dipende da quanto rapidamente viene deformato. Ne fanno parte molti fluidi comuni: le vernici, il ketchup, la sabbia bagnata, in parte anche il sangue. Per loro la viscosità di un manuale è soltanto un punto di partenza.

## Il bilancio {#bilancio}

Lieke riassume la lezione in una frase che Jonah copia nel quaderno: il fluido ideale è un buon modello quando il fluido è veloce abbastanza da rendere trascurabile la viscosità lontano dalle pareti, lento abbastanza da restare incomprimibile, a una pressione abbastanza alta da restare liquido, e in recipienti abbastanza grandi da rendere trascurabili le superfici. Gran parte dell'ingegneria dei fluidi consiste nel riconoscere quale di queste condizioni cade per prima.

## Domande di controllo {#controllo}

::: esercizio Il suono nell'aria pesante [medio]
Perché il suono viaggia più lentamente nell'aria del pianeta che nell'aria terrestre, nonostante la temperatura sia simile?
>>> soluzione
La velocità del suono in un gas vale $\sqrt{\gamma RT/M}$. La massa molare dell'aria del pianeta, circa 39 g/mol, è maggiore di quella terrestre, circa 29, e anche il rapporto $\gamma$ è un poco più piccolo per l'anidride carbonica: entrambi gli effetti riducono la velocità.
:::

::: esercizio La pompa in alto [avanzato]
Perché una pompa che aspira l'acqua da un pozzo profondo cavita più facilmente di una pompa sommersa?
>>> soluzione
Perché all'ingresso della pompa aspirante la pressione è già bassa, ridotta dal dislivello della colonna aspirata, e basta una piccola accelerazione sul dorso delle pale per portarla sotto la pressione di vapore. In una pompa sommersa l'ingresso è alla pressione del fondo del pozzo, più alta di quella atmosferica.
:::
