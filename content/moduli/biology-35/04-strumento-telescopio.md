---
id: m04
titolo: Il telescopio e la schiera di dipoli
sottotitolo: Due strumenti per due bande
tipo: strumento
livello: applica
minuti: 55
luogo: sito:osservatorio
concetti: temperatura di sistema; equazione del radiometro; segnale a banda stretta; interferenza di origine umana
fonti: registro dell'osservatorio di {{colonia}}, manuale degli strumenti; Libro della galassia, capitolo «Tecnofirme, SETI ed equazione di Drake», sezione La ricerca di segnali radio
c-gr: g/9.81
c-dayh: dayH
---

L'osservatorio principale occupa una conca dietro il rilievo che lo separa dalla colonia, e la visita tecnica comincia dalla base della parabola.

## La parabola da trentadue metri {#parabola}

| Caratteristica | Valore |
|---|---|
| diametro | 32 metri |
| efficienza di apertura | 0,6 |
| area efficace | 483 metri quadrati |
| intervallo di frequenza | da 1,2 a 3,2 gigahertz |
| temperatura di sistema | 25 kelvin |
| larghezza del fascio a 1,42 gigahertz | 0,39 gradi |
| precisione di puntamento | 0,02 gradi |

La sesta riga definisce la porzione di cielo che lo strumento osserva per volta, e la settima mostra che il puntamento resta preciso entro un ventesimo del fascio.

La larghezza del fascio si ricava dal rapporto fra lunghezza d'onda e diametro, moltiplicato per un fattore che dipende dall'illuminazione del riflettore. A 1,42 gigahertz la lunghezza d'onda vale ventuno centimetri, il rapporto con trentadue metri dà 0,0066 radianti, e il fattore 1,02 dà un fascio di 0,39 gradi: poco meno del diametro apparente della stella vista dal pianeta.

| Frequenza | Lunghezza d'onda | Larghezza del fascio |
|---|---|---|
| 1,2 gigahertz | 25 centimetri | 0,46 gradi |
| 1,42 | 21 | 0,39 |
| 2,4 | 12,5 | 0,23 |
| 3,2 | 9,4 | 0,17 |

Le quattro righe mostrano che il fascio si stringe con la frequenza, quindi le osservazioni ad alta frequenza coprono meno cielo a parità di tempo.

## La temperatura di sistema {#tsys}

| Contributo | Valore | Origine |
|---|---|---|
| amplificatore del primo stadio | 12 kelvin | rumore elettronico, con raffreddamento a 20 kelvin |
| emissione del cielo | 4 | fondo galattico più fondo cosmico |
| traboccamento oltre il bordo | 5 | superficie del pianeta a {{T|1}} kelvin |
| perdite nei componenti passivi | 4 | guide d'onda e finestre |
| totale | 25 | somma dei contributi |

La terza riga contiene il vantaggio locale, perché su un sito terrestre lo stesso contributo vale circa venti kelvin: la superficie a meno ottantasette gradi irradia assai meno di una a quindici.

Tomás Arriaga spiega il peso di quel contributo con un conto diretto. Una temperatura di sistema di venticinque kelvin invece di quaranta migliora la sensibilità di un fattore 1,6, e poiché la distanza di rilevabilità cresce con la radice dell'inverso della sensibilità, la portata aumenta di un fattore 1,26: in termini di volume di spazio osservato il guadagno vale un fattore due.

## La schiera di dipoli {#dipoli}

| Caratteristica | Valore |
|---|---|
| numero di elementi | 256 dipoli incrociati |
| disposizione | spirale su un'area di 400 metri di diametro |
| intervallo di frequenza | da 0,5 a 30 megahertz |
| larghezza del fascio sintetizzato a 10 megahertz | 4,3 gradi |
| formazione dei fasci | numerica, fino a otto direzioni insieme |
| distanza dalla parabola | 3 chilometri |

La terza riga descrive la ragione per cui la colonia esiste, perché l'intervallo comprende frequenze irraggiungibili dalla superficie di qualunque pianeta con ionosfera.

La formazione numerica dei fasci merita una spiegazione, perché la schiera non ha parti mobili. Ogni dipolo riceve il segnale con un ritardo che dipende dalla direzione di arrivo e dalla sua posizione, e combinando i segnali con ritardi scelti si rinforza una direzione e si cancellano le altre: cambiare i ritardi significa puntare altrove, operazione che richiede un calcolo invece di un movimento. La schiera può quindi osservare otto direzioni insieme, limite posto dalla capacità di calcolo invece che dall'ottica.

| Vantaggio della schiera | Conseguenza |
|---|---|
| nessuna parte mobile | nessun guasto meccanico, nessun tempo di spostamento |
| fasci multipli | più sorgenti osservate insieme |
| banda inaccessibile altrove | osservazioni senza concorrenza |
| costruzione semplice | i dipoli sono tubi e cavi |

L'ultima riga spiega perché la schiera sia stata costruita prima dei programmi ottici: il suo costo, con una gravità di {{gr|2}} volte quella terrestre, resta assai minore di quello di una seconda parabola.

## I due strumenti insieme {#insieme}

| Funzione | Parabola | Schiera |
|---|---|---|
| ricerca nella banda dell'acqua | sì | no, fuori intervallo |
| ricerca sotto i nove megahertz | no | sì |
| verifica incrociata di una candidata | sì, se la frequenza rientra | sì, nelle sue bande |
| tempo di permanenza su una sorgente | fino a 15 ore per il giorno di {{dayh|1}} ore | illimitato entro l'emisfero visibile |

L'ultima riga descrive un vantaggio della rotazione lenta: una sorgente resta sopra l'orizzonte per metà del giorno locale, cioè oltre quindici ore, contro le dodici di un pianeta con rotazione terrestre.

## La catena di ricezione {#catena}

Il percorso del segnale dalla parabola ai dati merita una descrizione, perché ogni stadio introduce rumore e la sua posizione nella catena ne determina il peso. Il principio che governa il progetto afferma che il rumore del primo stadio domina, perché gli stadi successivi amplificano insieme il segnale e il rumore già presente.

| Stadio | Funzione | Contributo al rumore |
|---|---|---|
| illuminatore nel fuoco | raccoglie il campo riflesso | perdite di accoppiamento, 2 kelvin |
| amplificatore a basso rumore | amplifica di 35 decibel | 12 kelvin, dominante |
| conversione di frequenza | porta il segnale a frequenze trattabili | trascurabile, dopo l'amplificazione |
| filtro di banda | elimina le frequenze fuori intervallo | trascurabile |
| convertitore analogico digitale | campiona a 8 giga campioni al secondo | trascurabile |
| trasformata di Fourier | separa i canali da un hertz | nessun rumore aggiunto |

La seconda riga porta il contributo maggiore, e per questa ragione l'amplificatore è raffreddato a venti kelvin con un refrigeratore a ciclo chiuso: senza raffreddamento il suo rumore salirebbe a circa ottanta kelvin e la temperatura di sistema raggiungerebbe i novantaquattro, quasi quadruplicando.

Il raffreddamento costituisce la parte più delicata dell'impianto, e la sua manutenzione occupa una frazione rilevante del lavoro. Il refrigeratore usa elio compresso in un ciclo a due stadi, il primo dei quali raggiunge i settanta kelvin e il secondo i venti, e un guasto al compressore interrompe le osservazioni finché la catena non torna in temperatura, operazione che richiede dodici ore.

| Guasto | Tempo di ripristino | Occorrenze in quattro stagioni |
|---|---|---|
| compressore dell'elio | 12 ore | 7 |
| perdita di elio dal circuito | 3 giorni | 2 |
| amplificatore da sostituire | 2 giorni | 1 |
| elettronica di conversione | 4 ore | 14 |

L'ultima riga comprende i guasti più frequenti e meno gravi, e Tomás Arriaga nota che il loro effetto sulle osservazioni resta minore di quello delle interruzioni programmate per la manutenzione.

La trasformata di Fourier dell'ultima riga della prima tavola merita un'osservazione sulla scala del calcolo. Separare una banda di trecento megahertz in canali da un hertz richiede trasformate su trecento milioni di punti, ripetute ogni secondo, e il calcolatore dell'osservatorio vi dedica la maggior parte della propria capacità. La scelta di canali da un hertz invece che da dieci moltiplica per dieci il carico di calcolo e migliora la sensibilità di un fattore pari alla radice di dieci, cioè 3,16: il compromesso adottato privilegia la sensibilità, perché la capacità di calcolo si aggiorna più facilmente dell'antenna.

## Domande {#esercizi}

::: esercizio La larghezza del fascio [base]
Da che cosa dipende la larghezza del fascio di una parabola?
>>> soluzione
Dal rapporto fra lunghezza d'onda e diametro, moltiplicato per un fattore che dipende dall'illuminazione del riflettore: a parità di diametro il fascio si stringe al crescere della frequenza.
:::

::: esercizio Il guadagno del freddo [medio]
Che vantaggio porta una temperatura di sistema di venticinque kelvin invece di quaranta?
>>> soluzione
La sensibilità migliora di un fattore 1,6, la portata cresce con la radice di quel fattore, cioè di 1,26, e il volume di spazio osservabile cresce con il cubo della portata, cioè di un fattore due.
:::

::: esercizio La formazione numerica dei fasci [avanzato]
Come fa la schiera a puntare senza parti mobili?
>>> soluzione
Perché il puntamento consiste nella scelta dei ritardi con cui i segnali dei dipoli vengono combinati. Un'onda che arriva da una direzione raggiunge i dipoli in istanti diversi, con uno sfasamento che dipende dalla posizione di ciascuno e dalla direzione di arrivo; sommando i segnali dopo aver applicato i ritardi corrispondenti a una direzione scelta, i contributi da quella direzione si sommano in fase e quelli dalle altre si cancellano. Cambiare direzione significa cambiare i ritardi, operazione svolta dal calcolatore, quindi la schiera può formare più fasci insieme ripetendo la somma con ritardi diversi sugli stessi dati: il limite al numero di fasci è posto dalla capacità di calcolo invece che dalla struttura.
:::

## Fonti {#fonti}

Registro dell'osservatorio di {{colonia}}, manuale degli strumenti. Libro della galassia, capitolo «Tecnofirme, SETI ed equazione di Drake», sezione La ricerca di segnali radio.
