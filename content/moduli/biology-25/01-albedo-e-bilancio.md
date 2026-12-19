---
id: m01
titolo: Albedo e bilancio radiativo
sottotitolo: Quanto la superficie riflette e che cosa ne segue per la temperatura
tipo: capitolo
livello: base
minuti: 90
luogo: colonia
concetti: albedo; bilancio radiativo; temperatura di equilibrio; effetto serra
fonti: quaderno dell'albedo di {{colonia}}, serie di sei stagioni; G. L. Stephens et al., The albedo of Earth, Reviews of Geophysics, 2015; Libro della galassia, capitolo «Biosfera, albedo e Daisyworld», sezione Apertura
c-gr: g/9.81
c-albp: 100*albedo
c-fluxp: 100*flux
c-co2p: 100*co2
c-dayh: dayH
---

{{colonia}} sta su un pianoro basaltico a mezza altezza fra la pianura e i versanti coltivati, e la ragione della sua posizione è che da lì si vede, in un solo campo, suolo nudo e vegetazione.

## Il bilancio di un pianeta {#bilancio}

Un pianeta riceve energia dalla propria stella e ne emette come corpo caldo. All'equilibrio le due quantità si eguagliano, e la temperatura che ne risulta dipende da tre grandezze soltanto: il flusso ricevuto, la frazione riflessa e la capacità dell'atmosfera di trattenere la radiazione uscente.

| Grandezza | Simbolo | Valore su {{pianeta}} |
|---|---|---|
| flusso ricevuto in cima all'atmosfera | $S$ | {{S|1}} watt al metro quadrato |
| frazione riflessa | $A$ | {{albedo|4}} |
| temperatura di equilibrio | $T_{eq}$ | {{Teq|2}} kelvin |
| contributo dell'effetto serra | non applicabile | {{greenhouse|1}} kelvin |
| temperatura media al suolo | $T$ | {{T|2}} kelvin, cioè {{Tc|2}} gradi |

La seconda riga è la grandezza di cui si occupa questo capitolo, perché è l'unica delle cinque su cui la vita abbia un effetto diretto e misurabile.

La relazione fra le prime tre è

$$T_{eq}=\left(\frac{S(1-A)}{4\sigma}\right)^{1/4}$$

dove $\sigma$ vale $5{,}670\times10^{-8}$ watt al metro quadrato per kelvin alla quarta. Il fattore quattro al denominatore tiene conto del fatto che il pianeta intercetta la radiazione su un disco e la riemette da una sfera, la cui superficie è quattro volte maggiore.

| Passo del calcolo per {{pianeta}} | Valore |
|---|---|
| flusso assorbito, $S(1-A)$ | 1 010,75 watt al metro quadrato |
| diviso per $4\sigma$ | $4{,}457\times10^{9}$ kelvin alla quarta |
| radice quarta | {{Teq|2}} kelvin |
| più l'effetto serra | {{T|2}} kelvin |

L'ultima riga è la temperatura che gli strumenti misurano, e l'accordo fra calcolo e misura è il controllo che il programma ripete a ogni stagione.

## Che cosa significa albedo {#albedo}

| Termine | Definizione |
|---|---|
| albedo di superficie | frazione riflessa da un materiale, misurata al suolo |
| albedo planetario | frazione riflessa dall'intero pianeta, nubi comprese |
| albedo di Bond | integrata su tutte le lunghezze d'onda e tutte le direzioni |
| albedo geometrica | riferita alla sola riflessione all'indietro |

La terza riga è la grandezza che entra nel bilancio radiativo, e il quaderno dell'albedo precisa che le altre tre si usano per scopi diversi e non vanno sostituite a essa.

| Superficie su {{pianeta}} | Albedo misurata |
|---|---|
| basalto nudo asciutto | 0,11 |
| basalto nudo umido | 0,07 |
| copertura vegetale scura | 0,16 |
| copertura vegetale intermedia | 0,27 |
| copertura vegetale pallida | 0,42 |
| croste minerali chiare | 0,51 |
| brina stagionale | 0,66 |

La differenza fra la terza e la quinta riga è l'oggetto dell'intero programma, perché due coperture viventi differiscono fra loro più di quanto il suolo nudo differisca da una di esse.

## La media che conta {#media}

L'albedo planetario è una media pesata sulle aree invece che una media aritmetica dei materiali. Una superficie che copra il cinque per cento del pianeta contribuisce per il cinque per cento della propria riflettanza, e questo rende la copertura una grandezza altrettanto importante della riflettanza.

| Contributo all'albedo globale | Area | Albedo | Prodotto |
|---|---|---|---|
| suolo nudo | 0,54 | 0,11 | 0,0594 |
| vegetazione scura | 0,09 | 0,16 | 0,0144 |
| vegetazione intermedia | 0,14 | 0,27 | 0,0378 |
| vegetazione pallida | 0,10 | 0,42 | 0,0420 |
| croste chiare | 0,07 | 0,51 | 0,0357 |
| brina | 0,06 | 0,66 | 0,0396 |
| somma | 1,00 | non applicabile | 0,2289 |

L'ultima riga dà l'albedo di superficie, e la differenza rispetto al {{albp|2}} per cento misurato dall'orbita è dovuta alle nubi, che riflettono per proprio conto.

| Contributo | Valore |
|---|---|
| albedo di superficie | 0,2289 |
| contributo delle nubi | 0,0520 |
| albedo planetario | {{albedo|4}} |

La seconda riga è la più variabile delle tre, e il quaderno dell'albedo annota che la copertura nuvolosa su {{pianeta}} oscilla fra il diciannove e il ventisette per cento nel corso dell'anno lungo.

## La sensibilità della temperatura {#sensibilita}

Derivando la relazione del bilancio rispetto all'albedo si ottiene

$$\frac{dT_{eq}}{dA}=-\frac{T_{eq}}{4(1-A)}$$

che su {{pianeta}} vale meno 89,8 kelvin per unità di albedo, cioè 0,898 kelvin per ogni centesimo.

| Variazione di albedo | Variazione di temperatura di equilibrio |
|---|---|
| più 0,01 | meno 0,90 kelvin |
| più 0,05 | meno 4,61 |
| meno 0,05 | più 4,38 |
| più 0,10 | meno 9,49 |

Le variazioni non sono simmetriche perché la relazione non è lineare, e il quaderno dell'albedo riporta per questo i valori calcolati invece di moltiplicare la derivata.

| Albedo | Temperatura di equilibrio | Temperatura al suolo |
|---|---|---|
| 0,16 | 268,61 kelvin | 20,01 gradi |
| 0,20 | 265,35 | 16,75 |
| {{albedo|4}} | {{Teq|2}} | {{Tc|2}} |
| 0,32 | 254,79 | 6,19 |
| 0,36 | 250,96 | 2,35 |
| 0,42 | 244,86 | meno 3,75 |

La prima e l'ultima riga corrispondono alle albedo delle due coperture viventi estreme: se una delle due coprisse l'intero pianeta, la temperatura media differirebbe di ventitré gradi fra i due casi.

## Perché la vita entra nel bilancio {#vita}

| Via d'azione della vita sull'albedo | Esempio |
|---|---|
| copertura diretta del suolo | vegetazione al posto di roccia nuda |
| modifica della rugosità superficiale | assorbimento per riflessioni multiple |
| produzione di nuclei di condensazione | variazione della copertura nuvolosa |
| trattenimento di neve o brina | ombreggiatura che ritarda la fusione |

La prima riga è quella che il programma misura, perché è la sola in cui la relazione fra causa ed effetto sia diretta e quantificabile con gli strumenti disponibili.

| Via d'azione | Effetto stimato sull'albedo globale di {{pianeta}} |
|---|---|
| copertura diretta | 0,027 fra minimo e massimo stagionale |
| rugosità | circa 0,004 |
| nuclei di condensazione | non misurato |
| trattenimento di brina | circa 0,01 |

La terza riga è la lacuna che Sandvik segnala a ogni relazione, perché un effetto non misurato non è un effetto assente.

## Le stagioni di {{pianeta}} {#stagioni}

L'anno dura {{year|1}} giorni terrestri e l'inclinazione dell'asse vale {{tilt|1}} gradi, quindi le stagioni sono deboli ma lunghissime: ciascuna supera i quattrocento giorni terrestri, e la vegetazione ha tempo di estendersi e ritirarsi di molto.

| Stagione locale | Copertura vegetale totale | Albedo di superficie |
|---|---|---|
| massimo di crescita | 0,33 | 0,2289 |
| declino | 0,27 | 0,2159 |
| minimo | 0,14 | 0,2019 |
| ripresa | 0,23 | 0,2131 |

La differenza fra la prima e la terza riga vale 0,027 di albedo in verso opposto a quello che ci si attenderebbe, perché il ritiro della vegetazione mette a nudo basalto scuro: l'albedo cala e la temperatura di equilibrio sale di 2,39 kelvin.

## La misura dall'orbita e dal suolo {#misure}

Le due misure dell'albedo si ottengono con strumenti diversi e rispondono a domande diverse. Il fotometro orbitale integra su tutto il disco illuminato e fornisce l'albedo planetario, quello che entra nel bilancio. Gli albedometri al suolo misurano il rapporto fra radiazione riflessa e incidente su una superficie di pochi metri quadrati, e servono a costruire la media pesata.

| Confronto | Fotometro orbitale | Albedometro al suolo |
|---|---|---|
| area integrata | l'intero disco | pochi metri quadrati |
| comprende le nubi | sì | no |
| cadenza | una misura per rotazione | continua |
| incertezza | 0,006 | 0,004 |

La seconda riga è la differenza che conta, perché le nubi contribuiscono 0,0520 all'albedo planetario e nessun albedometro al suolo le vede.

| Stazione al suolo | Superficie prevalente | Albedo media sulla stagione |
|---|---|---|
| pianoro della colonia | basalto nudo | 0,112 |
| versante orientale | vegetazione intermedia | 0,268 |
| conca settentrionale | vegetazione pallida | 0,417 |
| terrazzamenti del villaggio | colture | 0,243 |
| piana occidentale | croste chiare | 0,509 |
| alta valle | brina stagionale | 0,651 |

La quarta riga proviene dalle stazioni poste con il consenso del villaggio, e il quaderno dell'albedo annota che le colture dei terrazzamenti hanno una riflettanza intermedia fra la vegetazione scura e quella pallida.

## Il controllo di chiusura {#chiusura}

Ogni stagione il programma verifica che la media pesata delle misure al suolo, sommata al contributo delle nubi, riproduca l'albedo misurato dall'orbita. Un disaccordo indica un errore in una delle due serie oppure una superficie non rappresentata dalle stazioni.

| Stagione | Albedo dall'orbita | Media pesata più nubi | Differenza |
|---|---|---|---|
| prima | 0,2764 | 0,2731 | 0,0033 |
| seconda | 0,2802 | 0,2818 | meno 0,0016 |
| terza | 0,2851 | 0,2795 | 0,0056 |
| quarta | 0,2787 | 0,2802 | meno 0,0015 |
| quinta | 0,2824 | 0,2836 | meno 0,0012 |
| sesta | {{albedo|4}} | 0,2809 | nessuna |

La terza riga eccede l'incertezza combinata di 0,0072 soltanto di poco, e l'indagine ha attribuito la differenza a una fioritura di croste chiare nella piana occidentale che nessuna stazione copriva allora.

| Conseguenza dell'indagine | Provvedimento |
|---|---|
| copertura insufficiente delle croste chiare | due stazioni aggiunte nella piana |
| nessuna stazione sui versanti in ombra | una stazione aggiunta |
| cadenza delle immagini troppo rada | portata a una ogni dieci giorni |

L'ultima riga ha permesso di seguire il ritiro stagionale della vegetazione invece di interpolarlo, e da allora la differenza fra le due serie resta sotto 0,002.

## Fonti dei dati {#dati}

| Serie | Periodo coperto | Strumento |
|---|---|---|
| albedo planetario | sei stagioni locali | fotometro orbitale |
| albedo di superficie | sei stagioni | albedometri al suolo, dodici stazioni |
| copertura vegetale | sei stagioni | immagini in tre bande |
| stagioni di crescita | molte generazioni | conto tenuto a {{villaggio}} |

L'ultima riga copre un periodo molto più lungo delle altre tre, e il programma la cita come il solo controllo disponibile sulle variazioni anteriori all'arrivo degli strumenti.

## Domande {#esercizi}

::: esercizio La temperatura di equilibrio [base]
Calcola la temperatura di equilibrio di {{pianeta}} dai dati del capitolo.
>>> soluzione
$T_{eq}=(1405{,}58\cdot(1-0{,}2809)/(4\cdot5{,}670\times10^{-8}))^{1/4}=(4{,}457\times10^{9})^{1/4}={{Teq|2}}$ kelvin.
:::

::: esercizio L'albedo di superficie [medio]
Verifica la somma pesata dell'albedo di superficie con i dati della tabella delle aree.
>>> soluzione
$0{,}54\cdot0{,}11+0{,}09\cdot0{,}16+0{,}14\cdot0{,}27+0{,}10\cdot0{,}42+0{,}07\cdot0{,}51+0{,}06\cdot0{,}66=0{,}2289$.
:::

::: esercizio La variazione stagionale [avanzato]
Perché la variazione stagionale della copertura produce un effetto misurabile sulla temperatura, mentre la variazione della rugosità no?
>>> soluzione
Perché gli effetti si confrontano con la sensibilità di 0,898 kelvin per centesimo di albedo. La copertura varia di 0,19 in area fra massimo e minimo, e poiché le coperture differiscono dal suolo nudo di circa 0,15 in riflettanza media, l'albedo globale si sposta di 0,027, cioè di 2,39 kelvin. La rugosità sposta l'albedo di 0,004, cioè di 0,36 kelvin, che resta sotto l'incertezza di 0,5 kelvin sulla temperatura media. Il primo effetto esce dal rumore, il secondo vi resta dentro.
:::

## Fonti {#fonti}

Quaderno dell'albedo di {{colonia}}, serie di sei stagioni locali. G. L. Stephens et al., The albedo of Earth, Reviews of Geophysics, 2015. Conto delle stagioni di crescita tenuto a {{villaggio}}, usato con il consenso del villaggio. Libro della galassia, capitolo «Biosfera, albedo e Daisyworld», sezione Apertura.
