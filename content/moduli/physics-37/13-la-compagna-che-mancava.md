---
id: m13
titolo: La compagna che mancava
sottotitolo: Caso di un piccolo osservatorio di avamposto che annunciò di aver scoperto una compagna invisibile attorno a una stella vicina, sulla base di uno spostamento delle righe di ottanta chilometri al secondo, e dovette ritirare l'annuncio, per capire perché le lunghezze d'onda misurate nell'aria e nel vuoto differiscono e quanto conta l'aria sottile del pianeta
tipo: caso
livello: applica
minuti: 35
luogo: sito:avamposto
concetti: serie spettrali e formula di Rydberg; righe delle stelle e temperatura
fonti: Libro della galassia, capitolo «Onde di materia, atomi e righe spettrali», paragrafi «Le serie spettrali», «Le righe delle stelle» ed «Errori frequenti»; la storia dell'avamposto è di fantasia
c-hp: pPa/100
c-fd: pPa/101325*273.15/T
c-ni: 4.17e-4*fd*1e5
c-dloc: 656.46*4.17e-4*fd
c-vloc: dloc/656.46*299792.458
---
## Il caso {#caso}

L'avamposto di Cari è un modulo abitato su un'altura dell'interno, lontano dalle luci del porto di {{colonia}}, con un piccolo telescopio e uno spettrografo che gli abitanti usano per seguire alcune stelle vicine. Ludmila Novak, la tecnica che lo cura, aveva tenuto per due anni le misure di velocità di una stella gialla poco distante, con risultati stabili entro un chilometro al secondo. Poi la lampada di calibrazione si guastò e fu sostituita con un modello diverso, con un nuovo elenco delle lunghezze d'onda delle sue righe. Le misure successive mostrarono la stella avvicinarsi di colpo a circa 82 chilometri al secondo, e restare così.

Un salto di quella grandezza poteva voler dire una sola cosa interessante: una compagna invisibile, una stella o un oggetto compatto, che tirava la stella gialla lungo un'orbita stretta. L'avamposto annunciò la scoperta nel notiziario della colonia. Lavinia Corbetta, all'osservatorio di Elne, lesse la notizia con un dubbio: un'orbita avrebbe dovuto far oscillare la velocità, mentre i dati mostravano un gradino. Chiese i dati grezzi, e con Tobia Merlini cominciò a cercare.

## L'indizio {#indizio}

Il primo indizio fu la data. Il gradino cadeva esattamente nella notte in cui era stata montata la nuova lampada. Un fenomeno celeste che comincia nella stessa notte in cui si cambia un pezzo dello strumento è quasi sempre un fenomeno dello strumento. Il secondo indizio fu la grandezza: 82 chilometri al secondo, divisi per la velocità della luce e moltiplicati per la lunghezza d'onda della riga H alfa, danno uno spostamento di circa 0,18 nanometri. Lavinia riconobbe quel numero.

## Due modi di misurare una lunghezza d'onda {#aria}

La luce viaggia nell'aria un po' più lenta che nel vuoto, di un fattore pari all'indice di rifrazione $n$. La frequenza resta la stessa, e quindi la lunghezza d'onda nell'aria è più corta di quella nel vuoto: $\lambda_{\rm aria}=\lambda_{\rm vuoto}/n$. Per l'aria terrestre al livello del mare, $n-1$ vale circa tre decimillesimi nel visibile. La riga H alfa cade a 656,46 nanometri nel vuoto e a 656,28 nell'aria: la differenza è proprio di 0,18 nanometri.

Gli astronomi usano entrambi i sistemi. Le tabelle delle righe visibili compilate nei laboratori terrestri riportano spesso le lunghezze d'onda misurate nell'aria standard; quelle delle righe sotto i 200 nanometri e oltre i due micrometri, e molti programmi moderni, le riportano nel vuoto. Non c'è niente di sbagliato in nessuno dei due, purché non si mescolino. Il nuovo elenco della lampada dell'avamposto era nell'aria terrestre standard; il programma che confrontava le righe della lampada con quelle della stella lavorava nel vuoto. Ogni lunghezza d'onda della scala risultava spostata di tre decimillesimi, e la stella sembrava avvicinarsi a circa 82 chilometri al secondo.

## L'aria del pianeta {#pianeta}

Tobia chiede quale sia, allora, la lunghezza d'onda «giusta» dentro lo spettrografo di Cari, che lavora immerso nell'aria del pianeta. Lavinia gli mostra che anche quella va calcolata. L'aria del pianeta è fatta quasi tutta d'anidride carbonica, che rifrange un po' più dell'aria terrestre, ma è molto più rarefatta: preme con circa {{hp|0}} ettopascal a circa {{T|0}} kelvin. L'indice di rifrazione di un gas cresce in proporzione alla sua densità, e per l'aria del pianeta $n-1$ vale circa {{ni|1}} parti su centomila. Nello spettrografo dell'avamposto la riga H alfa si accorcia quindi di circa {{dloc|3}} nanometri rispetto al vuoto, l'equivalente di una quindicina di chilometri al secondo. Ludmila, fino ad allora, aveva calibrato e misurato tutto nella stessa aria, e l'effetto si cancellava; il guaio nacque quando nella catena entrò un numero preso da un altro sistema.

## La correzione e la lezione {#lezione}

Rifatti i conti con l'elenco della lampada convertito nel vuoto, il gradino sparì: la stella gialla continuava a muoversi alla velocità di sempre, entro un chilometro al secondo. L'avamposto pubblicò una rettifica nel notiziario, con una spiegazione dell'errore, e Lavinia ne lodò la rapidità. Il caso è diventato un esempio nella scuola di {{colonia}}, per tre ragioni. Uno strumento va ricalibrato e verificato con una stella di riferimento ogni volta che se ne cambia un pezzo. Un risultato che compare nel momento di un intervento sullo strumento va sospettato prima di essere annunciato. E una lunghezza d'onda è un numero incompleto finché non si dice in quale mezzo è stata misurata.

Tobia annota anche il suo calcolo preferito: 0,18 nanometri su 656 sono tre parti su diecimila, e tre parti su diecimila della velocità della luce sono 82 chilometri al secondo. Un errore di una cifra nella quarta decimale, nel posto sbagliato, può fabbricare una stella.

## Un precedente sulla Terra {#barnard}

Lavinia racconta a Tobia un precedente terrestre, molto più lungo e più doloroso. Dal 1938 Peter van de Kamp, all'osservatorio Sproul dello Swarthmore College, fotografò per decenni la stella di Barnard, una nana rossa fra le più vicine al Sole, cercando le minuscole oscillazioni della sua posizione sul cielo. Nel 1963, dopo aver misurato più di duemila lastre, annunciò un compagno di circa una volta e mezzo la massa di Giove, e la scoperta entrò nei libri di testo. Dieci anni dopo George Gatewood, con un altro telescopio e lastre misurate da una macchina, trovò che l'oscillazione era assente. Nello stesso periodo John Hershey, astronomo dello stesso osservatorio, mostrò che le posizioni di molte stelle fotografate con quel rifrattore cambiavano di colpo dopo gli interventi sull'obiettivo, quando la lente veniva smontata, pulita e rimontata. Centinaia di stelle che oscillano insieme sono impossibili: l'oscillazione apparteneva al telescopio.

Il caso di Cari ha la stessa struttura in piccolo, con una lampada al posto di una lente. Lavinia aggiunge che il controllo più efficace è anche il più semplice: osservare, con lo stesso strumento e nella stessa notte, alcune stelle di confronto con velocità nota e stabile. Un salto comune a tutte appartiene allo strumento; un salto in una sola stella merita di essere studiato.

## Domande di controllo {#controllo}

::: esercizio Aria e vuoto [base]
La riga H alfa vale 656,46 nm nel vuoto e 656,28 nm nell'aria terrestre. Quanto vale l'indice di rifrazione dell'aria, $n=\lambda_{\rm vuoto}/\lambda_{\rm aria}$?
>>> soluzione
$n=656{,}46/656{,}28\approx1{,}00027$, cioè $n-1\approx2{,}7\times10^{-4}$.
:::

::: esercizio La velocità fantasma [medio]
Uno spostamento di 0,18 nm della riga H alfa, letto come effetto Doppler, a quale velocità corrisponde?
>>> soluzione
$v=c\,\Delta\lambda/\lambda=3{,}00\times10^5\times0{,}18/656{,}46\approx82$ km/s.
:::

::: esercizio L'aria del pianeta [avanzato]
Nelle condizioni normali terrestri l'aria del pianeta, quasi tutta anidride carbonica, avrebbe $n-1\approx4{,}17\times10^{-4}$. L'indice cresce come la densità. Con {{hp|0}} hPa invece di 1013 e {{T|0}} K invece di 273 K, quanto vale $n-1$, e a quale velocità apparente corrisponde lo spostamento della riga H alfa?
>>> soluzione
La densità è $({{hp|0}}/1013)\times(273/{{T|0}})\approx{{fd|3}}$ volte quella di riferimento, e $n-1\approx{{ni|1}}\times10^{-5}$. Lo spostamento vale circa {{dloc|3}} nm, l'equivalente di circa {{vloc|0}} km/s.
:::
