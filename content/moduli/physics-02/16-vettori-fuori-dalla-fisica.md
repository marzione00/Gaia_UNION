---
id: m16
titolo: Vettori fuori dalla fisica
sottotitolo: Le piste di un esapode, la polarità di una molecola d'acqua e il nord registrato nelle rocce, letti con la stessa somma di frecce
tipo: ponte
livello: applica
minuti: 35
luogo: minore:ossa
concetti: somma e differenza di vettori; spostamento e distanza percorsa; modulo, direzione e verso; componenti cartesiane; campo magnetico e forza di Lorentz; trigonometria e radianti
fonti: Libro della galassia, capitolo «Vettori e sistemi di riferimento», paragrafo «Dal mondo reale al modello vettoriale»; E. A. Codling, M. J. Plank e S. Benhamou, Random walk models in biology, Journal of the Royal Society Interface 5 (2008) 813; L. Pauling, The Nature of the Chemical Bond (1939); R. F. Butler, Paleomagnetism: Magnetic Domains to Geologic Terranes (1992); le osservazioni sul pianeta sono di fantasia
c-si: 9/42
c-rw: 0.4*sqrt(100)
c-mh: 1.85/(2*cos(52.25*pi/180))
c-il: atan(2*tan(30*pi/180))*180/pi
c-lt: atan(tan(50*pi/180)/2)*180/pi
---
## Ossa e impronte {#ossa}

In una conca riparata dal vento, a ovest della colonia, i biologi hanno trovato un piccolo cimitero di ossa: scheletri leggeri di esapodi, gli animali a sei zampe più comuni del pianeta. Intorno, sulla crosta di sabbia indurita, restano le piste degli esapodi vivi che vengono a frugare fra le ossa in cerca di sali minerali. Una biologa della colonia studia le piste, un chimico analizza i sali, una geologa misura il magnetismo delle rocce della conca. Senza essersi messi d'accordo, tutti e tre usano i vettori.

## Le piste degli esapodi {#piste}

La biologa segue con un ricevitore di posizione un esapode per dieci minuti e registra la sua pista, un percorso tortuoso fra i cespugli a cuscino. La lunghezza della pista, misurata sommando i tratti fra una posizione e la successiva, è di 42 metri; lo spostamento fra il punto di partenza e quello di arrivo è di 9 metri. Il rapporto fra il modulo dello spostamento e la distanza percorsa si chiama indice di rettilineità, e vale circa {{si|2}}. È lo stesso rapporto che il primo capitolo del pianeta usava per le piste delle carovane, con un nome diverso.

Gli ecologi usano l'indice per distinguere i comportamenti. Un animale che si dirige verso una meta lontana, come un nido o una pozza, ha un indice vicino a uno; un animale che cerca cibo in una zona ricca ha un indice basso, perché gira e torna su se stesso. L'esapode della conca, con un indice intorno a due decimi, sta cercando.

Il confronto con un modello aiuta a interpretare il numero. Se un animale facesse cento passi di 40 centimetri ciascuno, ognuno in una direzione del tutto casuale, la distanza percorsa sarebbe di 40 metri. Lo spostamento finale, somma di cento vettori orientati a caso, avrebbe invece un modulo tipico di circa $0{,}4 \times \sqrt{100} = {{rw|0}}$ metri. Il risultato viene dal prodotto scalare: il quadrato del modulo della somma è la somma di tutti i prodotti scalari fra i passi, e per passi indipendenti i prodotti misti hanno media nulla, perché il coseno di un angolo casuale vale in media zero. Restano soltanto i quadrati dei singoli passi, cento volte 0,16 metri quadrati. L'esapode, con 9 metri di spostamento su 42 di pista, si sposta più del doppio di un camminatore del tutto casuale con la stessa lunghezza di pista, che arriverebbe in media a circa 4 metri: le sue svolte non sono indipendenti, e i passi successivi tendono a conservare la direzione. Gli ecologi chiamano questo modello passeggiata casuale correlata.

## La molecola d'acqua {#acqua}

Il chimico che studia i sali della conca deve scioglierli in acqua, e ricorda ai colleghi perché l'acqua scioglie così bene i sali. In una molecola d'acqua l'ossigeno attira gli elettroni dei due legami più degli atomi di idrogeno, e ogni legame ossigeno-idrogeno diventa un piccolo dipolo elettrico, con una parte negativa verso l'ossigeno e una positiva verso l'idrogeno. Il momento di dipolo di un legame è un vettore, diretto lungo il legame. Il momento di dipolo della molecola intera è la somma vettoriale dei momenti dei legami.

La geometria decide il risultato. Nell'anidride carbonica, una molecola lineare, i due legami carbonio-ossigeno sono polari ma opposti, e i loro momenti si annullano: la molecola nel suo insieme ha momento di dipolo nullo. Nell'acqua i due legami formano un angolo di circa 104,5 gradi, e i loro momenti si sommano come i lati di un parallelogramma. Il momento misurato della molecola è di circa 1,85 debye, l'unità usata in chimica per i momenti di dipolo. Ciascun legame contribuisce con la sua componente lungo la bisettrice dell'angolo, cioè con il coseno di metà angolo, 52,25 gradi; il momento di ciascun legame vale quindi circa $1{,}85/(2\cos 52{,}25^\circ) \approx {{mh|2}}$ debye.

Una molecola polare orienta il proprio dipolo verso gli ioni di carica opposta, e una folla di molecole d'acqua circonda ogni ione del sale e lo stacca dal cristallo. Il metano, con quattro legami disposti ai vertici di un tetraedro, ha un momento totale nullo per simmetria, e scioglie male i sali. La domanda «questa molecola è polare?» è, in fondo, la domanda «la somma di questi vettori è nulla?».

## Il nord registrato nelle rocce {#paleomagnetismo}

La geologa della conca lavora su una colata di lava antica affiorante sul bordo. Quando la lava si raffreddò, i minuscoli grani di magnetite che contiene si magnetizzarono nella direzione del campo magnetico del pianeta di allora, e quella direzione è rimasta fissata nella roccia. Con un magnetometro di laboratorio la geologa misura il vettore magnetizzazione di campioni orientati, prelevati con una carotatrice e marcati con la loro direzione sul terreno.

Il vettore si descrive con due angoli, gli stessi di una stazione totale. La declinazione è l'angolo sul piano orizzontale fra la componente orizzontale del vettore e il nord geografico; l'inclinazione è l'angolo fra il vettore e il piano orizzontale. Per un campo generato da un dipolo allineato con l'asse di rotazione, l'inclinazione $I$ dipende soltanto dalla latitudine $\lambda$ del luogo, secondo la relazione

$$ \tan I = 2\tan\lambda . $$

All'equatore il campo è orizzontale, ai poli è verticale. A 30 gradi di latitudine l'inclinazione vale circa {{il|1}} gradi. Viceversa, un'inclinazione misurata di 50 gradi indica che la roccia si formò a una latitudine di circa {{lt|1}} gradi. Sulla Terra questa relazione ha permesso di ricostruire il cammino dei continenti: rocce della stessa età, raccolte su continenti diversi, indicano poli diversi, e i poli tornano a coincidere soltanto se si riavvicinano i continenti.

Su {{pianeta}} la geologa trova che le colate più antiche hanno magnetizzazioni rovesciate rispetto a quelle recenti: il campo magnetico del pianeta, come quello terrestre, ha invertito la sua polarità più volte. Le aurore che si vedono dalla colonia mostrano che il campo è ancora attivo oggi.

## Il filo comune {#filo}

Le tre storie usano gli stessi strumenti. L'indice di rettilineità confronta il modulo di una somma di vettori con la somma dei moduli. Il momento di dipolo di una molecola è una somma vettoriale in cui la geometria decide se i contributi si rafforzano o si annullano. La magnetizzazione di una roccia è un vettore descritto con due angoli, e la sua inclinazione si lega alla latitudine con la trigonometria. Una biologa, un chimico e una geologa che si incontrano davanti alle ossa della conca hanno un linguaggio in comune.

## Domande di controllo {#controllo}

::: esercizio La molecola di ammoniaca [medio]
L'ammoniaca ha tre legami azoto-idrogeno disposti come gli spigoli di una piramide, ciascuno inclinato di circa 68° rispetto all'asse della piramide. Se ogni legame ha un momento di dipolo di 1,3 debye, quanto vale il momento della molecola?
>>> soluzione
Le componenti perpendicolari all'asse si annullano per simmetria. Restano le componenti lungo l'asse: $3 \times 1{,}3\cos 68^\circ \approx 3 \times 1{,}3 \times 0{,}375 \approx 1{,}5$ debye, vicino al valore misurato di circa 1,47 debye.
:::

::: esercizio Mille passi casuali [base]
Un esapode fa 1000 passi di 0,4 m in direzioni del tutto casuali. Quanto vale la distanza percorsa, e quale spostamento tipico ci si aspetta?
>>> soluzione
La distanza percorsa vale 400 m; lo spostamento tipico vale $0{,}4\sqrt{1000} \approx 12{,}6$ m. Lo spostamento cresce come la radice del numero di passi, molto più lentamente della distanza.
:::
