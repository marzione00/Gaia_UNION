---
id: m18
titolo: I limiti dei modelli climatici
sottotitolo: Che cosa un modello a fascia unica non descrive
tipo: limiti
livello: approfondisci
minuti: 45
luogo: minore:grotta
concetti: atmosfera grigia; profondità ottica; gradiente termico verticale; convezione; equilibri multipli; sensibilità climatica; retroazione del ghiaccio e dell'albedo
fonti: J. F. Kasting, Runaway and moist greenhouse atmospheres and the evolution of Earth and Venus, Icarus, 1988; quaderno del clima di {{colonia}}; Libro della galassia, capitolo «Atmosfere, effetto serra e clima», sezione Un modello di effetto serra
c-gr: g/9.81
c-albp: 100*albedo
---

La grotta di ghiaccio aperta dal ritiro di un seracco mantiene una temperatura costante di 219 kelvin, e il programma la usa come camera isoterma di riferimento per tarare gli strumenti.

## Che cosa il modello a fascia unica contiene {#contiene}

| Elemento | Presente |
|---|---|
| bilancio radiativo globale | sì |
| effetto serra come profondità ottica | sì |
| albedo come parametro unico | sì |
| equilibri multipli | sì |
| variazione con la latitudine | no |
| trasporto di calore meridionale | no |
| ciclo giornaliero e stagionale | no |
| struttura verticale | no |

Le quattro righe negative sono tutte rilevanti su un pianeta reale, e il quaderno del clima annota che la prima di esse è la più grave per un pianeta parzialmente ghiacciato.

| Correzione applicata dal programma | Contenuto |
|---|---|
| albedo per fasce di latitudine | compensa in parte la quinta lacuna |
| profilo verticale dai sondaggi | compensa l'ottava |
| medie stagionali | compensa la settima |
| nessuna correzione per il trasporto meridionale | lacuna accettata |

L'ultima riga comporta uno scarto residuo, e la sezione seguente lo quantifica.

## Il trasporto meridionale {#meridionale}

| Grandezza | Valore su {{pianeta}} |
|---|---|
| differenza di temperatura fra equatore e polo | 47 kelvin |
| differenza prevista senza trasporto | 68 kelvin |
| differenza spiegata dal trasporto | 21 kelvin |
| frazione del flusso ridistribuita | 0,14 |

L'ultima riga è modesta rispetto al valore terrestre di circa 0,35, e il quaderno del clima lo attribuisce all'atmosfera rarefatta e all'assenza di oceani.

| Pianeta | Frazione del flusso ridistribuita | Differenza equatore e polo |
|---|---|---|
| {{pianeta}} | 0,14 | 47 kelvin |
| Terra | 0,35 | 45 |
| Marte | 0,10 | 60 |

La seconda riga mostra una differenza simile a quella locale con un trasporto due volte e mezzo maggiore, e la ragione è che la Terra, più calda, senza trasporto avrebbe una differenza maggiore: il trasporto ne cancella quarantadue kelvin contro i ventuno locali.

## Il modello grigio e le bande reali {#bande}

| Caratteristica dell'assorbimento reale | Conseguenza |
|---|---|
| bande separate da finestre | parte della radiazione esce senza essere assorbita |
| saturazione al centro delle righe | l'effetto cresce meno che in proporzione |
| dipendenza dalla temperatura | il coefficiente varia con la quota |
| sovrapposizione fra gas diversi | su {{pianeta}} assente, un solo gas |

L'ultima riga è il motivo per cui il modello grigio funziona qui meglio che altrove, e il quaderno del clima la riporta come il vantaggio di un'atmosfera a un solo componente.

| Grandezza | Modello grigio | Calcolo a bande |
|---|---|---|
| profondità ottica efficace | 0,207 | 0,207, per costruzione |
| temperatura superficiale | 225,16 kelvin | 225,1 |
| sensibilità al raddoppio dell'anidride carbonica | 3,4 gradi | 3,1 |
| temperatura a 5 chilometri | 192,8 kelvin | 190,4 |

La terza riga mostra uno scarto del nove per cento, e il quaderno del clima annota che il modello grigio sovrastima la sensibilità perché ignora le finestre, da cui la radiazione continua a uscire quale che sia la quantità di gas.

## Che cosa servirebbe {#servirebbe}

| Elemento del modello | Disponibile per {{pianeta}} |
|---|---|
| albedo per fasce | sì, quattro fasce |
| profilo verticale medio | sì, 68 sondaggi |
| coefficienti di assorbimento a bande | sì, da misure di laboratorio |
| trasporto meridionale | no, stimato per differenza |
| copertura nuvolosa | non applicabile, nessuna nube |

La quarta riga è l'unica grandezza stimata invece che misurata, e la relazione della sesta stagione ne propone la determinazione da misure di vento.

| Misura proposta | Grandezza che fornirebbe |
|---|---|
| anemometri a tre latitudini | flusso di massa meridionale |
| traccianti rilasciati | tempo di mescolamento fra fasce |
| profili di temperatura a latitudini diverse | gradiente meridionale in quota |

La terza riga richiederebbe lanci da siti diversi dall'insediamento, e Brattvåg annota nel quaderno del clima che il programma dispone di un solo sito di lancio.

## Il ciclo giornaliero trascurato {#giornaliero}

| Grandezza | Valore |
|---|---|
| durata del giorno | {{dayH|1}} ore |
| escursione giornaliera della temperatura al suolo | 14 kelvin |
| escursione nel fondo dei penitenti | 23 kelvin |
| profondità di penetrazione dell'onda termica nel ghiaccio | 31 centimetri |

La seconda riga è modesta rispetto a quella di un pianeta senz'aria, e il quaderno del clima la attribuisce all'inerzia termica del ghiaccio invece che all'atmosfera, troppo rarefatta per trasportare calore.

| Effetto del ciclo giornaliero sul bilancio | Entità |
|---|---|
| correzione alla temperatura media efficace di emissione | più 0,3 kelvin |
| correzione all'albedo medio, per la dipendenza dall'angolo | più 0,018 |
| correzione complessiva alla temperatura di equilibrio | meno 1,9 kelvin |

L'ultima riga eccede l'incertezza della misura, e il programma la applica da due stagioni: il modello a fascia unica senza correzione darebbe 219,1 kelvin invece di 217,2.

## Che cosa un modello a fasce aggiunge {#fasce}

| Grandezza | Modello a fascia unica | Modello a quattro fasce |
|---|---|---|
| albedo | un parametro | quattro |
| temperatura | una | quattro |
| trasporto meridionale | assente | parametrizzato |
| posizione dello stato instabile | con incertezza 0,09 | con incertezza 0,03 |
| numero di parametri liberi | due | sei |

L'ultima riga è il costo del raffinamento, e il quaderno del clima annota che sei parametri liberi su quattro misure di albedo e quattro di temperatura lasciano poco margine di verifica.

| Verifica possibile | Modello a fascia unica | A quattro fasce |
|---|---|---|
| temperatura superficiale media | sì | sì |
| differenza equatore e polo | no | sì |
| posizione dello stato instabile | sì, con incertezza ampia | sì |
| profilo verticale | no, in entrambi | no |

La seconda riga è la verifica che il modello a fasce consente e l'altro no, e il programma la usa come criterio di accettazione: il modello deve riprodurre i 47 kelvin misurati fra equatore e polo.

## Domande {#esercizi}

::: esercizio La lacuna più grave [base]
Quale lacuna del modello a fascia unica pesa di più su un pianeta parzialmente ghiacciato?
>>> soluzione
L'assenza della variazione con la latitudine, perché la copertura di ghiaccio e l'albedo cambiano molto fra equatore e poli.
:::

::: esercizio Il trasporto debole [medio]
Perché {{pianeta}} ridistribuisce meno flusso della Terra?
>>> soluzione
Perché l'atmosfera vale {{pBar|4}} bar contro 1,013 e gli oceani mancano del tutto. Entrambi i vettori del trasporto meridionale sono quindi molto più deboli, e la frazione ridistribuita scende da 0,35 a 0,14.
:::

::: esercizio La sensibilità sovrastimata [avanzato]
Perché il modello grigio sovrastima la sensibilità climatica del nove per cento?
>>> soluzione
Perché tratta l'atmosfera come se assorbisse allo stesso modo a ogni lunghezza d'onda infrarossa. In realtà l'anidride carbonica assorbe in bande, e fra l'una e l'altra restano finestre da cui la radiazione esce quale che sia la quantità di gas. Aggiungendo anidride carbonica il modello grigio aumenta l'opacità ovunque, mentre il calcolo a bande la aumenta solo dove il gas assorbe, e nelle finestre nulla cambia. La differenza vale 0,3 gradi su 3,4, e il quaderno del clima annota che su un'atmosfera a più gas, dove le bande si sovrappongono, lo scarto sarebbe maggiore.
:::
