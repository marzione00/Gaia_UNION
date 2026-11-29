---
id: m10
titolo: Biografia del contachilometri
sottotitolo: Dai sassolini di Vitruvio al tachimetro magnetico e ai sensori dei rover, uno strumento che conta giri di ruota e li trasforma in distanze e velocità
tipo: strumento
livello: applica
minuti: 35
luogo: minore:attrezzatura
concetti: spostamento e distanza percorsa sulla retta; velocità media; velocità istantanea; unità di velocità e conversioni; campionamento e differenze finite; modelli e dominio di validità
fonti: Libro della galassia, capitolo «Moto rettilineo uniforme», paragrafi «Velocità: quanto rapidamente cambia la posizione» e «Dal filmato ai dati: campionamento, differenze finite e rumore»; Vitruvio, De architectura, libro X; Erone di Alessandria, Dioptra; la cassa di attrezzi e le misure sono di fantasia
c-gk: 1000/(2*pi*0.40)
c-ep: 100*(0.40/0.396-1)
c-ds: 18*1.06
c-vg: 2*pi*0.40*4
c-vk: vg*3.6
---
## Una cassa di ricambi {#cassa}

Fra le rocce vicino alla vecchia pista per il deposito, qualcuno ha abbandonato una cassa di ricambi dei rover, aperta dal vento e mezza piena di neve. Dentro, accanto a bulloni e guarnizioni, c'è un contagiri di ruota: un piccolo cilindro con un magnete e un sensore, che conta i passaggi del magnete fissato sul mozzo. È il cuore del contachilometri dei rover della colonia, e la sua storia comincia più di duemila anni fa.

## I sassolini di Vitruvio {#vitruvio}

Nel decimo libro del De architectura, scritto alla fine del primo secolo avanti Cristo, l'architetto romano Vitruvio descrive un apparecchio per misurare le distanze percorse da un carro. Una ruota del carro, a ogni giro, fa avanzare di un dente un ingranaggio; dopo un numero di giri pari a un miglio romano, un foro nell'ingranaggio si allinea con un tubo, e un sassolino cade in un contenitore di bronzo con un rumore udibile. Alla fine del viaggio si contano i sassolini, e si sa quante miglia si sono percorse. Un apparecchio simile, con ingranaggi a vite, compare negli scritti di Erone di Alessandria.

Il principio è quello di tutti i contachilometri successivi: una ruota che rotola senza strisciare percorre a ogni giro una distanza uguale alla propria circonferenza, $2\pi r$. Contare i giri equivale a misurare la distanza. Per una ruota di raggio 0,40 m, un chilometro corrisponde a circa {{gk|0}} giri.

Lo strumento misura la distanza percorsa, una grandezza scalare che cresce sempre, anche quando il carro torna indietro. Se il carro facesse marcia indietro, il contachilometri di Vitruvio continuerebbe a contare in avanti: per misurare lo spostamento servirebbe un contatore capace di distinguere il verso di rotazione della ruota.

## Dal contatore al tachimetro {#tachimetro}

Per secoli il contachilometri restò uno strumento di topografi e di uffici postali. L'automobile, alla fine dell'Ottocento, gli diede un compagno: il tachimetro, che indica la velocità istantanea. Nel 1902 il tedesco Otto Schulze brevettò il tachimetro magnetico, che per tutto il Novecento è stato montato su automobili e motociclette. Un cavo flessibile, collegato alle ruote, fa girare un magnete permanente dentro una coppa di alluminio. Il magnete in rotazione induce nella coppa correnti elettriche, che la trascinano con una forza proporzionale alla velocità di rotazione; una molla si oppone, e la coppa ruota di un angolo proporzionale alla velocità. Una lancetta fissata alla coppa indica il risultato su un quadrante.

Il tachimetro magnetico calcola, in un certo senso, una derivata: trasforma il ritmo con cui la ruota accumula giri, cioè la rapidità con cui cresce la distanza percorsa, in un angolo della lancetta. Lo fa in modo continuo, senza contare nulla, con una piccola inerzia che smorza le oscillazioni rapide: la lancetta non segue gli scossoni della strada, e mostra una velocità mediata su una frazione di secondo.

## I sensori di oggi {#sensori}

Il contagiri trovato nella cassa lavora in un altro modo. Un sensore magnetico emette un impulso ogni volta che il magnete del mozzo gli passa davanti, cioè una volta per giro; nei rover più recenti ci sono molti magneti per giro, e gli impulsi si contano a decine per ogni rotazione. Il computer di bordo conta gli impulsi per ottenere la distanza, e divide il numero di impulsi in un intervallo di tempo per la durata dell'intervallo per ottenere la velocità. È una differenza finita, come quelle che Noah calcola dai fotogrammi: il computer sceglie un intervallo, di solito qualche decimo di secondo, abbastanza lungo da contenere parecchi impulsi e abbastanza breve da seguire le accelerazioni del rover. Con una ruota da 0,40 m che compie quattro giri al secondo, la velocità vale circa {{vg|1}} m/s, cioè circa {{vk|0}} km/h.

## Gli errori sul ghiaccio {#errori}

Sul ghiaccio e sulla neve del pianeta, il contachilometri dei rover sbaglia in modi che Vitruvio non poteva prevedere, e che la squadra dei rover controlla ogni stagione.

Il primo errore riguarda il raggio della ruota. Gli pneumatici dei rover sono gonfiati con un gas che, nel freddo, perde pressione; la ruota si schiaccia un poco sotto il peso del rover, e il suo raggio efficace diminuisce. Il computer di bordo usa il raggio nominale di 0,40 m. Se il raggio efficace scende a 0,396 m, ogni giro percorre meno strada del previsto, e il contachilometri sovrastima la distanza di circa l'{{ep|1}} per cento. L'errore è sistematico: si ripete identico a ogni giro, e su lunghe distanze si accumula.

Il secondo errore riguarda lo slittamento. Sulla neve molle le ruote motrici girano più velocemente di quanto il rover avanzi, perché una parte del loro moto si perde nello scivolamento sulla superficie. Un rover che slitta del sei per cento conta 106 giri per ogni 100 giri di strada vera, e su un tragitto di 18 km il contachilometri segna circa {{ds|1}} km. Questo errore cambia con la neve, con la pendenza e con il carico, e varia da un viaggio all'altro.

La squadra dei rover corregge il primo errore con una taratura: fa percorrere al rover un tratto di pista di lunghezza nota, misurata con la stazione totale, e ricava il raggio efficace dal numero di giri. Il secondo errore è più difficile. Per stimarlo servono riferimenti esterni, come i paletti numerati lungo la pista o il confronto con le stazioni radio fisse; i rover più recenti hanno anche una ruota folle, priva di trazione, che slitta molto meno delle altre e dà una misura più fedele della distanza.

## Velocità senza ruote {#senza-ruote}

Sulla Terra molti veicoli conoscono oggi la propria velocità senza contare giri di ruota. I ricevitori dei satelliti di navigazione possono calcolarla in due modi. Il primo è il più ovvio: differenze di posizioni successive divise per l'intervallo di tempo, con lo stesso problema di rumore che Noah incontra nei filmati. Il secondo è più raffinato: il ricevitore misura lo spostamento di frequenza dei segnali dei satelliti, dovuto al moto relativo fra il ricevitore e ciascun satellite, e ne ricava direttamente la velocità, con un'incertezza di pochi centimetri al secondo, molto migliore di quella ottenuta dalle posizioni.

Su {{pianeta}} mancano i satelliti di navigazione, e la colonia ha installato lungo le piste principali alcuni radiofari fissi, che i rover usano per correggere il contachilometri. Ogni volta che un rover passa accanto a un radiofaro, la sua posizione lungo la pista è nota con esattezza, e il computer di bordo confronta la distanza registrata dal contachilometri dall'ultimo radiofaro con la distanza vera fra i due radiofari. Il rapporto fra le due è un fattore di correzione, che il computer applica ai chilometri successivi. È la stessa idea della navigazione stimata delle carovane: una grandezza accumulata con errori, corretta periodicamente con riferimenti esterni.

## Domande di controllo {#controllo}

::: esercizio Taratura sulla pista [medio]
Su un tratto di pista lungo 500,0 m, misurato con la stazione totale, la ruota di un rover compie 201,4 giri. Quale raggio efficace ha la ruota? Di quanto sbaglierebbe il contachilometri con il raggio nominale di 0,40 m?
>>> soluzione
Il raggio efficace vale $500{,}0/(2\pi \times 201{,}4) \approx 0{,}3951$ m. Con 0,40 m il contachilometri segnerebbe $2\pi \times 0{,}40 \times 201{,}4 \approx 506{,}2$ m, circa l'1,2 per cento in più.
:::

::: esercizio Velocità dagli impulsi [base]
Una ruota ha 20 magneti per giro e raggio 0,40 m. In 0,5 s il sensore conta 36 impulsi. Quanto vale la velocità del rover?
>>> soluzione
36 impulsi sono $36/20 = 1{,}8$ giri, cioè $1{,}8 \times 2\pi \times 0{,}40 \approx 4{,}52$ m in 0,5 s. La velocità vale circa 9,0 m/s.
:::
