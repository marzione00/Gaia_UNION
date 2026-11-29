---
id: m13
titolo: Nessuna crescita è esponenziale per sempre
sottotitolo: Dove il modello esponenziale funziona, dove smette di funzionare e come accorgersene
tipo: limiti
livello: approfondisci
minuti: 35
luogo: raro:poligoni, raro:fossili
concetti: limiti della crescita esponenziale e modello logistico; grafici semilogaritmici; decadimento radioattivo e datazione; atmosfera esponenziale e altezza di scala; legge di Beer e Lambert; crescita additiva e crescita moltiplicativa
fonti: Matematica di base, dispensa del corso; P.-F. Verhulst, Notice sur la loi que la population suit dans son accroissement (1838); G. E. Moore, Cramming more components onto integrated circuits, Electronics 38 (1965); Libro della galassia, capitolo «Atmosfere planetarie»
c-Mm: 0.387*0.044+0.613*0.028
c-H: 8.314*T/(Mm*g)
c-N: 100
c-sd: sqrt(N)
c-rel: 100*sd/N
c-N2: 10000
c-rel2: 100/sqrt(N2)
---
## I poligoni del deserto {#poligoni}

Nella zona si estende un campo di poligoni: il suolo è diviso in celle di qualche metro, separate da fessure, come le piastrelle di un pavimento irregolare. Si formano quando il terreno si contrae e si espande ripetutamente, per il gelo e il disgelo dell'acqua nel sottosuolo o per l'essiccamento. Le fessure si allargano anno dopo anno fino a un limite: a un certo punto il terreno trova un nuovo equilibrio e le celle smettono di cambiare. Il geologo della colonia, Pavel Okonkwo, usa i poligoni come immagine di un fatto generale: ogni processo che cresce trova prima o poi un limite.

Questo modulo esamina il modello esponenziale con lo stesso spirito con cui gli altri moduli di questo pianeta lo hanno usato, ma dal lato opposto: invece di applicarlo, ne cerca i confini. Per ogni esempio si chiede tre cose. Perché il modello esponenziale funziona, quando funziona? Che cosa lo fa smettere di funzionare? Come ci si accorge, dai dati, che ha smesso?

## Le popolazioni e le risorse {#popolazioni}

Una popolazione cresce in modo esponenziale quando ogni individuo si riproduce allo stesso ritmo, indipendentemente da quanti siano gli altri. Questa condizione è realistica finché le risorse abbondano e gli individui non si ostacolano. Smette di esserlo quando le risorse diventano scarse: il ritmo di riproduzione diminuisce, e la crescita rallenta. Il modello logistico di Verhulst, presentato nel registro della serra abbandonata, descrive il caso più semplice, in cui il tasso di crescita diminuisce in proporzione alla popolazione.

Nei dati il cambiamento si riconosce in due modi. Su un grafico semilogaritmico i punti, prima allineati su una retta, cominciano a piegarsi verso il basso. Calcolando i rapporti fra misure successive a intervalli uguali, si vede che i rapporti, prima costanti, diminuiscono. Un buon segnale d'allarme è proprio la diminuzione dei rapporti: si osserva quando la popolazione è ancora lontana dal limite, mentre le differenze assolute continuano a crescere e possono dare l'impressione che la crescita stia accelerando.

## Il decadimento e i piccoli numeri {#piccoli}

Il decadimento radioattivo segue la legge esponenziale con grande precisione quando i nuclei sono tantissimi, come in qualunque campione di roccia, che ne contiene miliardi di miliardi. La legge, però, descrive un comportamento medio. Ogni singolo nucleo decade in un istante casuale, e con pochi nuclei le fluttuazioni del caso diventano importanti: con 100 nuclei attesi, lo scarto tipico è di circa {{sd|0}}, cioè del {{rel|0}}%; con {{N2}} nuclei attesi, dell'{{rel2|0}}%. L'esperimento dei dadi lo mostra: nelle ultime fasi, con pochi dadi rimasti, il numero di dadi decaduti a ogni lancio salta in modo irregolare.

In questo caso il modello resta valido in senso fisico, perché la probabilità di decadimento resta costante. Cambia l'affidabilità della previsione per un singolo campione. La datazione delle rocce funziona perché i nuclei sono abbastanza numerosi da rendere trascurabili le fluttuazioni; per datare campioni piccolissimi i laboratori devono contare i nuclei uno per uno, con strumenti molto sensibili, e dichiarare incertezze più grandi.

## L'atmosfera che non è isoterma {#atmosfera}

La formula $p = p_0 e^{-h/H}$, usata nel terzo capitolo di campo per l'aria sopra il monolite, presuppone che la temperatura sia la stessa a tutte le quote. Nelle atmosfere reali la temperatura cambia con la quota. Sulla Terra, nei primi chilometri, diminuisce di circa sei gradi e mezzo per chilometro; più in alto cresce di nuovo, per l'assorbimento della luce ultravioletta da parte dell'ozono. Poiché l'altezza di scala $H = RT/(Mg)$ è proporzionale alla temperatura, in un'atmosfera che si raffredda salendo la pressione diminuisce un poco più in fretta che in un'atmosfera isoterma.

Per salite di qualche centinaio di metri, come quella del monolite, la differenza è trascurabile: la temperatura cambia di pochi gradi su circa {{T|0}} kelvin, cioè di un percento o poco più, e l'altezza di scala di circa {{H|0}} metri cambia nella stessa proporzione. Per un pallone sonda che salisse di decine di chilometri, la formula isoterma darebbe errori di decine di percento, e occorrerebbe dividere l'atmosfera in strati, ciascuno con la propria temperatura.

## La luce nelle soluzioni dense {#beer}

La legge di Beer e Lambert, $I = I_0 e^{-\tau}$, descrive bene l'attenuazione della luce nella polvere e nelle soluzioni diluite, dove ogni particella o molecola assorbe la luce indipendentemente dalle altre. Nelle soluzioni molto concentrate le molecole interagiscono fra loro, si aggregano, cambiano le loro proprietà di assorbimento; la luce diffusa, invece di essere assorbita, può tornare nel fascio. In questi casi la relazione fra spessore ottico e concentrazione smette di essere lineare, e la legge, usata per misurare concentrazioni, dà risultati sbagliati. I chimici lo sanno e usano la legge soltanto entro un intervallo di concentrazioni verificato con soluzioni di riferimento.

## Le tendenze tecnologiche {#moore}

Nel 1965 l'ingegnere Gordon Moore osservò che il numero di componenti che si potevano integrare in un circuito raddoppiava a intervalli regolari, e previde che la tendenza sarebbe continuata per almeno un decennio. La «legge di Moore», con un tempo di raddoppio poi fissato attorno ai due anni, ha descritto per decenni lo sviluppo dei microprocessori. Si tratta però di una tendenza tecnologica ed economica, priva della necessità di una legge di natura, e i suoi limiti sono fisici e di costo. Quando i componenti si avvicinano alle dimensioni di poche decine di atomi, gli effetti quantistici e il calore rendono sempre più difficile ridurli; negli ultimi anni il ritmo del raddoppio è rallentato. È un esempio di un errore frequente: scambiare una tendenza esponenziale osservata per una legge destinata a durare.

## Esponenziale o potenza? {#potenza}

Un'ultima trappola riguarda il riconoscimento della crescita esponenziale. Molte grandezze crescono in fretta senza essere esponenziali: l'area di un cerchio cresce come il quadrato del raggio, il volume di una sfera come il cubo, la distanza percorsa da un corpo in caduta libera come il quadrato del tempo. Queste sono leggi di potenza, della forma $y = c\,x^k$. Come si distinguono da un'esponenziale?

Un grafico aiuta. In un grafico semilogaritmico, con il logaritmo soltanto sull'asse verticale, un'esponenziale diventa una retta e una legge di potenza una curva. In un grafico logaritmico su entrambi gli assi, detto bilogaritmico, accade il contrario: una legge di potenza diventa una retta con pendenza uguale all'esponente $k$, mentre un'esponenziale diventa una curva sempre più ripida. Provare entrambi i grafici è il modo più rapido per decidere quale modello descriva un insieme di dati.

## Una regola di prudenza {#prudenza}

Gli esempi suggeriscono una regola. Un modello esponenziale si può usare con fiducia quando esiste una ragione per cui la variazione è proporzionale alla quantità, e finché quella ragione resta valida. Prima di estrapolare, cioè di prevedere valori molto lontani da quelli misurati, conviene chiedersi che cosa potrebbe rompere la proporzionalità: le risorse, i piccoli numeri, la temperatura, le interazioni, i costi. Quasi sempre qualcosa c'è.

## Domande di controllo {#controllo}

::: esercizio Il grafico giusto [medio]
Un insieme di dati, rappresentato su un grafico bilogaritmico, forma una retta con pendenza 3. Su un grafico semilogaritmico forma una curva. Che tipo di legge segue?
>>> soluzione
Una legge di potenza con esponente 3, cioè $y = c\,x^3$, come il volume di una sfera in funzione del raggio. Un'esponenziale sarebbe una retta sul grafico semilogaritmico.
:::

::: esercizio Il segnale d'allarme [avanzato]
Perché, per accorgersi che una crescita esponenziale sta rallentando, conviene guardare i rapporti fra misure successive invece delle differenze?
>>> soluzione
Nella fase iniziale del rallentamento, come nel modello logistico, le differenze assolute continuano a crescere per un certo tempo, perché la popolazione è grande; i rapporti invece cominciano subito a diminuire. Guardare i rapporti permette di vedere il cambiamento prima che la crescita assoluta raggiunga il massimo.
:::
