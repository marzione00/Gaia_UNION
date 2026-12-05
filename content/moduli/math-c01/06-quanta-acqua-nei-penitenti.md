---
id: m06
titolo: Quanta acqua nei penitenti
sottotitolo: Stima di Fermi in un campo di lame di neve e ghiaccio scolpite dalla sublimazione, per valutare quanta acqua contengono con ipotesi dichiarate, unità controllate passo per passo e un'incertezza onesta sul risultato
tipo: stima
livello: applica
minuti: 30
luogo: raro:penitenti
concetti: unità di misura e analisi dimensionale; approssimazione ed errore; funzione come dipendenza
fonti: Matematica di base, dispensa del corso, capitolo «Linguaggio e ragionamento matematico», paragrafi «Unità di misura e controllo dei risultati» e «Una quantità che dipende da un'altra»; C. Darwin, Journal of Researches into the Geology and Natural History of the Various Countries Visited by H.M.S. Beagle, 1839, per i penitenti delle Ande
c-vol: 200*120*3/3
c-ma: vol*600/1000
c-lit: ma*1000
c-pg: lit/25
c-wn: ma*1000*g/1000
c-lo: 100*80*2/4*400/1000
c-hi: 300*160*4/2*800/1000
---
## Una domanda di Severina {#domanda}

La Miniera Loten è stata abbandonata undici anni fa, quando il filone di ghiaccio d'acqua si è esaurito, e oggi l'acqua di {{colonia}} viene quasi tutta dalla Miniera Marse. Severina Locatelli, responsabile delle scorte, vuole sapere quanto potrebbe valere una riserva di emergenza. A sud della colonia si stende il campo dei Penitenti di Zaza: lame di neve e ghiaccio alte fino a quattro metri e mezzo, allineate in file da est a ovest e inclinate verso la stella di mezzogiorno. Quanta acqua contengono?

Nessuno ha misurato il campo con precisione, e una misura completa richiederebbe settimane. Severina chiede a Tobia Venturelli e a Dario Pescarolo una stima in un pomeriggio, con un'avvertenza: ogni ipotesi va scritta, e il risultato deve dichiarare quanto può essere sbagliato.

## Le ipotesi {#ipotesi}

Una stima di Fermi scompone la domanda in fattori più semplici, ciascuno stimato con un'ipotesi ragionevole, e moltiplica. Tobia percorre il bordo del campo con il telemetro e Dario annota.

1. Il campo è un rettangolo di circa 200 m per 120 m. La forma reale è irregolare, ma il rettangolo che la approssima ha un errore probabile di qualche decina di metri sui lati.
2. Le lame hanno un'altezza media di circa 3 m. La più alta misura 4,5 m, ma molte sono basse, e 3 m è il valore che Tobia legge a occhio sulla fila più vicina.
3. Le lame occupano circa un terzo del volume del parallelepipedo che le contiene: fra una lama e l'altra c'è aria. Il valore viene dal profilo di una fila, disegnato sul quaderno con quadretti da un decimetro.
4. Il materiale delle lame è un misto di neve compatta e ghiaccio, con una densità media di circa 600 kg/m³, intermedia fra la neve compatta e il ghiaccio puro, che ha 917 kg/m³.

## Il calcolo con le unità {#calcolo}

Il volume del parallelepipedo è il prodotto di area di base e altezza; il volume delle lame è un terzo di quello:
$$V=200\ \text{m}\cdot120\ \text{m}\cdot3\ \text{m}\cdot\tfrac13\approx{{vol|0}}\ \text{m}^3.$$
Le unità si moltiplicano come i numeri: metri per metri per metri danno metri cubi. La massa è il prodotto di volume e densità:
$$m=\rho V\approx600\ \tfrac{\text{kg}}{\text{m}^3}\cdot{{vol|0}}\ \text{m}^3\approx{{ma|0}}\ \text{t}.$$
Qui i metri cubi si semplificano e restano i chilogrammi, convertiti in tonnellate dividendo per mille. Un metro cubo d'acqua liquida pesa una tonnellata e contiene mille litri; fondendo il ghiaccio la massa resta la stessa, e quindi l'acqua ottenibile è circa {{lit}} litri. Con un consumo di 25 litri per persona al giorno, una quantità prudente per una colonia che ricicla gran parte dell'acqua, la riserva vale circa {{pg}} giorni-persona.

Il controllo delle unità, chiamato analisi dimensionale, è il primo strumento contro gli errori. Se Dario avesse dimenticato l'altezza, avrebbe ottenuto metri quadrati per chilogrammi al metro cubo, cioè chilogrammi al metro: una grandezza diversa da una massa. Il risultato sbagliato si sarebbe rivelato già dalle unità, prima di qualsiasi confronto con l'esperienza.

## Quanto può essere sbagliato {#incertezza}

Ogni ipotesi ha un margine. Tobia e Dario costruiscono una stima bassa e una alta, scegliendo per ciascun fattore un valore pessimista e uno ottimista: lati di 100 m per 80 m e di 300 m per 160 m, altezza media di 2 m e di 4 m, riempimento di un quarto e di metà, densità di 400 e di 800 kg/m³. Con i valori bassi la massa scende a circa {{lo|0}} t; con quelli alti sale a circa {{hi|0}} t.

L'intervallo è ampio, quasi un fattore cinquanta fra gli estremi, e questo è un risultato a sua volta: dice che la stima centrale, circa {{ma|0}} t, è affidabile soltanto come ordine di grandezza, cioè come potenza di dieci. Gli estremi corrispondono al caso, poco probabile, in cui tutte le ipotesi sbagliano nello stesso verso; di solito gli errori si compensano in parte, e il valore vero cade più vicino al centro. Severina annota «circa diecimila tonnellate, forse alcune migliaia, forse alcune decine di migliaia», e la frase descrive la conoscenza disponibile meglio di un numero con cinque cifre.

L'approssimazione si indica con il simbolo $\approx$, che distingue un valore stimato da un'uguaglianza esatta. Scrivere che il campo contiene {{ma|0}} t esatte sarebbe sbagliato due volte: perché la stima è approssimata, e perché le cifre scritte suggerirebbero una precisione che nessuna ipotesi giustifica.

## Ingrandire una lama {#scala}

Dario chiede che cosa succederebbe se le lame fossero alte il doppio, con la stessa forma. È un problema di scala, trattato nella dispensa: se tutte le lunghezze di una figura si moltiplicano per un fattore $k$, le aree si moltiplicano per $k^2$ e i volumi per $k^3$. Con $k=2$ il volume di ciascuna lama diventa otto volte più grande. Se però si ingrandisse con la stessa forma l'intero campo, anche le distanze fra le lame raddoppierebbero, e il numero di lame per metro quadrato si ridurrebbe di quattro volte. Il volume totale per unità di area, in quel caso, raddoppierebbe soltanto: a parità di area del campo e di disposizione relativa delle lame, la massa dipende dall'altezza media in modo lineare.

Questa osservazione mostra che una formula descrive una dipendenza fra grandezze. La massa stimata è una funzione dell'altezza media $h$: con le altre ipotesi fissate, $m(h)=\rho\cdot A\cdot h\cdot\tfrac13$, dove $A$ è l'area del campo. Raddoppiare $h$ raddoppia $m$. Una grandezza che dipende da un'altra in modo proporzionale ha un grafico rettilineo che passa per l'origine.

## Il peso di una riserva {#peso}

Una curiosità chiude il pomeriggio. Sul pianeta la gravità vale {{g|2}} m/s², e la stessa massa di {{ma|0}} t pesa circa {{wn|0}} kN, cioè meno che sulla Terra. Se la colonia dovesse trasportare quella neve con i rover, la fatica dei motori dipenderebbe dal peso e dall'attrito, mentre l'acqua ottenuta dipenderebbe soltanto dalla massa. Massa e peso hanno unità diverse, chilogrammi e newton, e confonderle produce errori che l'analisi dimensionale rivela subito.

Le prime descrizioni scientifiche dei penitenti sulla Terra si devono a Charles Darwin, che li incontrò nel 1835 attraversando le Ande e li descrisse nel resoconto del viaggio del Beagle. Lì crescono sopra i 4000 metri, dove l'aria è secca e fredda come in questa valle.

## La stima più famosa {#fermi}

Le stime di questo tipo portano il nome di Enrico Fermi, che le praticava con gli studenti e con i colleghi. L'esempio più citato risale al 16 luglio 1945, durante il primo test di un ordigno nucleare nel deserto del Nuovo Messico. Fermi, a circa sedici chilometri dal punto dell'esplosione, lasciò cadere alcuni pezzetti di carta prima, durante e dopo il passaggio dell'onda d'urto, e misurò di quanto venivano spostati. Da quello spostamento, circa due metri e mezzo, ricavò sul momento un'energia equivalente a circa diecimila tonnellate di tritolo. Le analisi successive, con strumenti accurati, diedero un valore circa doppio. Per una stima fatta in pochi secondi con un pugno di carta, un errore di un fattore due è un successo.

Il metodo funziona perché gli errori dei diversi fattori tendono a compensarsi, e perché una stima onesta dichiara le proprie ipotesi, che altri possono controllare e migliorare. Severina chiede a Dario di aggiungere alla relazione una tabella con le quattro ipotesi, il valore scelto e l'intervallo plausibile di ciascuna: chi leggerà la relazione fra un anno saprà da dove partire per una misura vera.

## Domande di controllo {#controllo}

::: esercizio Le unità della stima [base]
Una stima di massa scritta come «area del campo per densità» che unità produce? Che cosa manca per ottenere una massa?
>>> soluzione
Metri quadrati per chilogrammi al metro cubo danno chilogrammi al metro. Manca un fattore con le dimensioni di una lunghezza, l'altezza media delle lame. Un risultato con le unità sbagliate è sbagliato anche se i numeri sono plausibili.
:::

::: esercizio Il fattore di scala [medio]
Un modellino di una lama, in scala 1:10, ha un volume di 1,5 litri. Quale volume ha la lama vera? Quale rapporto c'è fra le superfici esposte alla luce?
>>> soluzione
Le lunghezze stanno nel rapporto 10, i volumi nel rapporto $10^3=1000$: la lama vera ha 1500 litri, cioè 1,5 m³. Le superfici stanno nel rapporto $10^2=100$. Chi moltiplica il volume per 10 applica alle grandezze cubiche il fattore delle lunghezze.
:::

::: esercizio Arrotondare con criterio [medio]
Il calcolo della stima centrale dà {{ma|0}} t con ipotesi incerte fino a un fattore due ciascuna. Come scriveresti il risultato? Perché «14 397 t» sarebbe inadatto anche se uscisse dalla calcolatrice?
>>> soluzione
«Circa $1\times10^4$ t», cioè una sola cifra significativa, o al più «circa $1{,}4\times10^4$ t». Le cifre in più descriverebbero una precisione assente dalle ipotesi; un errore relativo del 50% su un fattore rende prive di significato le cifre dalla seconda in poi.
:::
