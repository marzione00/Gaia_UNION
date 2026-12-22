---
id: m03
titolo: Maree, crosta e flusso di calore
sottotitolo: Da dove viene il calore che mantiene liquido un oceano sotto il ghiaccio
tipo: capitolo
livello: approfondisci
minuti: 90
luogo: base
concetti: riscaldamento mareale; risonanza orbitale; eccentricità orbitale; conduzione del calore; convezione nel ghiaccio; flusso di calore; crosta di ghiaccio
fonti: registro del ghiaccio di {{colonia}}, appunti di modellistica; P. M. Schenk, Thickness constraints on the icy shells of the galilean satellites, Nature, 2002; Libro della galassia, capitolo «Europa e gli oceani sotto il ghiaccio», sezioni Le maree di Giove e La crosta di ghiaccio
c-albp: 100*albedo
c-gr: g/9.81
---

La seconda sala della base ospita i termometri da foro e i modelli di conduzione, e vi si deriva il bilancio termico di una crosta di ghiaccio.

## Perché la marea scalda {#perche}

| Elemento | Contenuto |
|---|---|
| massa di Giove rispetto a Europa | più di trentamila volte |
| effetto | deformazione del satellite nella direzione del pianeta |
| rotazione di Europa | sincrona, sempre la stessa faccia verso Giove |
| conseguenza di un'orbita circolare | deformazione fissa, nessuna dissipazione |
| eccentricità effettiva | circa 0,009 |

L'ultima riga è ciò che rende possibile il riscaldamento, perché una deformazione che cambia nel tempo dissipa energia mentre una fissa no.

| Grandezza | Valore per Europa |
|---|---|
| variazione della distanza da Giove in un'orbita | circa 12 000 chilometri |
| periodo orbitale | 3,551 giorni |
| effetto sul rigonfiamento di marea | cambia altezza e oscilla avanti e indietro |
| conseguenza | flessione ripetuta di ghiaccio e roccia, con dissipazione |

L'ultima riga è il meccanismo, e il capitolo sull'analogia lo paragona a una pallina di gomma schiacciata molte volte.

::: figura libro-marea
{"w":760,"h":370,"items":[{"t":"poly","pts":[[600.0,180.0],[599.5,190.5],[598.1,200.9],[595.6,211.2],[592.3,221.3],[587.9,231.3],[582.7,241.0],[576.6,250.4],[569.6,259.5],[561.8,268.2],[553.2,276.4],[543.9,284.2],[533.8,291.5],[523.1,298.2],[511.8,304.4],[500.0,309.9],[487.7,314.8],[474.9,319.1],[461.8,322.7],[448.4,325.5],[434.7,327.7],[420.9,329.2],[407.0,329.9],[393.0,329.9],[379.1,329.2],[365.3,327.7],[351.6,325.5],[338.2,322.7],[325.1,319.1],[312.3,314.8],[300.0,309.9],[288.2,304.4],[276.9,298.2],[266.2,291.5],[256.1,284.2],[246.8,276.4],[238.2,268.2],[230.4,259.5],[223.4,250.4],[217.3,241.0],[212.1,231.3],[207.7,221.3],[204.4,211.2],[201.9,200.9],[200.5,190.5],[200.0,180.0],[200.5,169.5],[201.9,159.1],[204.4,148.8],[207.7,138.7],[212.1,128.7],[217.3,119.0],[223.4,109.6],[230.4,100.5],[238.2,91.8],[246.8,83.6],[256.1,75.8],[266.2,68.5],[276.9,61.8],[288.2,55.6],[300.0,50.1],[312.3,45.2],[325.1,40.9],[338.2,37.3],[351.6,34.5],[365.3,32.3],[379.1,30.8],[393.0,30.1],[407.0,30.1],[420.9,30.8],[434.7,32.3],[448.4,34.5],[461.8,37.3],[474.9,40.9],[487.7,45.2],[500.0,50.1],[511.8,55.6],[523.1,61.8],[533.8,68.5],[543.9,75.8],[553.2,83.6],[561.8,91.8],[569.6,100.5],[576.6,109.6],[582.7,119.0],[587.9,128.7],[592.3,138.7],[595.6,148.8],[598.1,159.1],[599.5,169.5]],"c":"muted","w":1.4,"close":true},{"t":"circle","p":[267.7,180,26],"c":"force"},{"t":"text","p":[267.7,228],"s":"Giove","c":"force","size":11},{"t":"poly","pts":[[231.9,180.0],[231.5,183.4],[230.3,186.8],[228.4,190.0],[225.8,192.9],[222.6,195.6],[218.8,197.8],[214.5,199.6],[209.9,200.9],[205.0,201.7],[200.0,202.0],[195.0,201.7],[190.1,200.9],[185.5,199.6],[181.2,197.8],[177.4,195.6],[174.2,192.9],[171.6,190.0],[169.7,186.8],[168.5,183.4],[168.1,180.0],[168.5,176.6],[169.7,173.2],[171.6,170.0],[174.2,167.1],[177.4,164.4],[181.2,162.2],[185.5,160.4],[190.1,159.1],[195.0,158.3],[200.0,158.0],[205.0,158.3],[209.9,159.1],[214.5,160.4],[218.8,162.2],[222.6,164.4],[225.8,167.1],[228.4,170.0],[230.3,173.2],[231.5,176.6]],"c":"force2","w":1.4,"close":true,"fill":true},{"t":"line","p":[200,180,234.0,180.0],"c":"ax","w":1.4,"dash":true},{"t":"poly","pts":[[574.7,180.0],[575.0,176.6],[575.9,173.2],[577.5,170.0],[579.5,167.1],[582.1,164.4],[585.1,162.2],[588.5,160.4],[592.2,159.1],[596.0,158.3],[600.0,158.0],[604.0,158.3],[607.8,159.1],[611.5,160.4],[614.9,162.2],[617.9,164.4],[620.5,167.1],[622.5,170.0],[624.1,173.2],[625.0,176.6],[625.3,180.0],[625.0,183.4],[624.1,186.8],[622.5,190.0],[620.5,192.9],[617.9,195.6],[614.9,197.8],[611.5,199.6],[607.8,200.9],[604.0,201.7],[600.0,202.0],[596.0,201.7],[592.2,200.9],[588.5,199.6],[585.1,197.8],[582.1,195.6],[579.5,192.9],[577.5,190.0],[575.9,186.8],[575.0,183.4]],"c":"force2","w":1.4,"close":true,"fill":true},{"t":"line","p":[600,180,566.0,180.0],"c":"ax","w":1.4,"dash":true},{"t":"poly","pts":[[451.5,298.4],[454.4,296.7],[457.8,295.5],[461.3,294.9],[465.1,295.0],[468.9,295.7],[472.7,297.0],[476.4,299.0],[479.9,301.4],[483.1,304.4],[486.0,307.7],[488.4,311.4],[490.4,315.3],[491.8,319.4],[492.6,323.5],[492.8,327.5],[492.4,331.4],[491.5,335.0],[489.9,338.3],[487.9,341.1],[485.3,343.5],[482.4,345.3],[479.1,346.4],[475.5,347.0],[471.8,346.9],[467.9,346.2],[464.1,344.9],[460.4,342.9],[456.9,340.5],[453.7,337.5],[450.8,334.2],[448.4,330.5],[446.4,326.6],[445.1,322.5],[444.2,318.4],[444.0,314.4],[444.4,310.5],[445.3,306.9],[446.9,303.6],[448.9,300.8]],"c":"force2","w":1.4,"close":true,"fill":true},{"t":"line","p":[468.4,321.0,448.0,293.8],"c":"ax","w":1.4,"dash":true},{"t":"poly","pts":[[451.5,61.6],[448.9,59.2],[446.9,56.4],[445.3,53.1],[444.4,49.5],[444.0,45.6],[444.2,41.6],[445.1,37.5],[446.4,33.4],[448.4,29.5],[450.8,25.8],[453.7,22.5],[456.9,19.5],[460.4,17.1],[464.1,15.1],[467.9,13.8],[471.8,13.1],[475.5,13.0],[479.1,13.6],[482.4,14.7],[485.3,16.5],[487.9,18.9],[489.9,21.7],[491.5,25.0],[492.4,28.6],[492.8,32.5],[492.6,36.5],[491.8,40.6],[490.4,44.7],[488.4,48.6],[486.0,52.3],[483.1,55.6],[479.9,58.6],[476.4,61.0],[472.7,63.0],[468.9,64.3],[465.1,65.0],[461.3,65.1],[457.8,64.5],[454.4,63.3]],"c":"force2","w":1.4,"close":true,"fill":true},{"t":"line","p":[468.4,39.0,448.0,66.2],"c":"ax","w":1.4,"dash":true},{"t":"text","p":[160,178],"s":"vicino a Giove:","c":"ax","size":10,"a":"end"},{"t":"text","p":[160,192],"s":"marea più alta","c":"ax","size":10,"a":"end"},{"t":"text","p":[640,178],"s":"lontano da Giove:","c":"ax","size":10,"a":"start"},{"t":"text","p":[640,192],"s":"marea più bassa","c":"ax","size":10,"a":"start"},{"t":"text","p":[528.4,329.0],"s":"il rigonfiamento oscilla","c":"muted","size":10,"a":"start"},{"t":"text","p":[528.4,343.0],"s":"rispetto alla direzione di Giove","c":"muted","size":10,"a":"start"}]}
---
Il riscaldamento mareale di Europa, con l'eccentricità dell'orbita molto esagerata. Il rigonfiamento di marea è più alto vicino a Giove e più basso lontano, e oscilla rispetto alla direzione del pianeta perché la rotazione è uniforme mentre la velocità orbitale varia. Con un oceano sotto il ghiaccio l'escursione verticale della superficie è di circa $30$ m.
:::

## La risonanza {#risonanza}

| Satellite | Periodo | Rapporto |
|---|---|---|
| Io | 1,769 giorni | 1 |
| Europa | 3,551 | 2 |
| Ganimede | 7,155 | 4 |

I tre periodi stanno quasi esattamente nel rapporto uno a due a quattro, e questo fa sì che i satelliti si incontrino sempre negli stessi punti delle orbite.

| Effetto della risonanza | Contenuto |
|---|---|
| spinte gravitazionali ripetute | agiscono sempre nella stessa fase |
| eccentricità mantenute | invece di decadere a zero |
| origine dell'energia | rotazione di Giove, attraverso le maree sul pianeta |
| analogia | spinte date al momento giusto a un'altalena |

La seconda riga è il punto centrale, perché un'orbita ellittica isolata diventerebbe circolare in tempi geologici brevi proprio per effetto della dissipazione mareale.

## La potenza dissipata {#potenza}

Per un satellite in rotazione sincrona su un'orbita poco eccentrica la potenza dissipata vale

$$\dot E=\frac{21}{2}\,\frac{k_2}{Q}\,\frac{G M^2R^5\,n\,e^2}{a^6}$$

dove $M$ è la massa del pianeta, $R$ il raggio del satellite, $a$ il raggio dell'orbita, $n=2\pi/P$ il moto medio ed $e$ l'eccentricità.

| Dipendenza | Esponente |
|---|---|
| massa del pianeta | seconda potenza |
| raggio del satellite | quinta potenza |
| distanza orbitale | sesta potenza, al denominatore |
| eccentricità | seconda potenza |

La terza riga spiega perché le maree contino tanto vicino ai pianeti giganti, e il registro del ghiaccio annota che il fattore più incerto è il rapporto $k_2/Q$, che dipende dalla struttura interna.

| Grandezza | Intervallo plausibile per Europa |
|---|---|
| rapporto $k_2/Q$ | da 0,001 a 0,01 |
| potenza totale dissipata | da $5\times10^{11}$ a $5\times10^{12}$ watt |
| flusso medio corrispondente | da 15 a 150 milliwatt al metro quadrato |
| contributo del decadimento radioattivo | minore, dal mantello roccioso |

La terza riga è la grandezza che entra nel bilancio della crosta, e la quarta è un contributo aggiuntivo che non dipende dalle maree.

| Confronto | Flusso di calore |
|---|---|
| Io | circa 2,5 watt al metro quadrato |
| Europa | da 0,015 a 0,15 |
| Terra, media | circa 0,086 |
| {{pianeta}}, misurato sotto le calotte | 0,061 |

La prima riga è quasi trenta volte la media terrestre, e il registro del ghiaccio la cita come l'esempio estremo del riscaldamento mareale.

## Lo spessore della crosta {#spessore}

| Stima | Anno | Valore |
|---|---|---|
| modelli dei terreni caotici | anni Novanta | pochi chilometri |
| forma dei crateri, Schenk | 2002 | almeno 19 chilometri |
| radiometro a microonde di Juno, Levin e collaboratori | dicembre 2025 | strato conduttivo di circa 29 chilometri |

La terza riga è la misura più recente e riguarda lo strato freddo e rigido che trasporta il calore per conduzione; sotto potrebbe esserci ghiaccio più caldo che si muove per convezione.

| Elemento della misura di Schenk | Contenuto |
|---|---|
| crateri di qualche decina di chilometri | profilo di cratere scavato nel ghiaccio solido |
| impatti maggiori, come Tyre e Callanish | anelli concentrici di fratture |
| interpretazione | hanno quasi raggiunto uno strato mobile |
| conclusione | crosta di almeno 19 chilometri |

La seconda riga è il dato che fissa il limite inferiore, perché un impatto che raggiunge uno strato mobile produce una struttura diversa da un cratere.

::: figura libro-spessore
{"w":760,"h":280,"items":[{"t":"text","p":[266,44],"s":"modelli a crosta sottile, anni Novanta","c":"ax","size":11,"a":"end"},{"t":"rect","p":[282.1,33,8.4,14],"c":"force3","r":3},{"t":"text","p":[298.5,44],"s":"1-5 km","c":"force3","size":10,"a":"start"},{"t":"text","p":[266,82],"s":"forma dei crateri, Schenk 2002","c":"ax","size":11,"a":"end"},{"t":"line","p":[319.9,70,319.9,86],"c":"force","w":2.4},{"t":"arrow","p":[319.9,78,359.9,78],"c":"force","w":2,"head":7},{"t":"text","p":[367.9,82],"s":"almeno 19 km","c":"force","size":10,"a":"start"},{"t":"text","p":[266,120],"s":"Juno, strato conduttivo, 2025","c":"ax","size":11,"a":"end"},{"t":"circle","p":[340.9,116,6],"c":"force2"},{"t":"text","p":[351.9,120],"s":"circa 29 km","c":"force2","size":10,"a":"start"},{"t":"text","p":[266,158],"s":"strato d'acqua totale, gravità","c":"ax","size":11,"a":"end"},{"t":"rect","p":[448.0,147,189.0,14],"c":"muted","r":3},{"t":"text","p":[645.0,158],"s":"80-170 km","c":"muted","size":10,"a":"start"},{"t":"text","p":[266,196],"s":"ghiaccio secondo Shaw","c":"ax","size":11,"a":"end"},{"t":"circle","p":[490.0,192,6],"c":"force4"},{"t":"text","p":[501.0,196],"s":"circa 100 km","c":"force4","size":10,"a":"start"},{"t":"line","p":[280,230,700,230],"c":"ax","w":1.2},{"t":"line","p":[280.0,226,280.0,234],"c":"ax","w":1.2},{"t":"text","p":[280.0,248],"s":"0","c":"muted","size":10},{"t":"line","p":[385.0,226,385.0,234],"c":"ax","w":1.2},{"t":"text","p":[385.0,248],"s":"50","c":"muted","size":10},{"t":"line","p":[490.0,226,490.0,234],"c":"ax","w":1.2},{"t":"text","p":[490.0,248],"s":"100","c":"muted","size":10},{"t":"line","p":[595.0,226,595.0,234],"c":"ax","w":1.2},{"t":"text","p":[595.0,248],"s":"150","c":"muted","size":10},{"t":"line","p":[700.0,226,700.0,234],"c":"ax","w":1.2},{"t":"text","p":[700.0,248],"s":"200","c":"muted","size":10},{"t":"text","p":[490.0,268],"s":"spessore, km","c":"muted","size":11}]}
---
Stime dello spessore della crosta di ghiaccio di Europa: i modelli a crosta sottile degli anni Novanta, il limite inferiore ricavato dalla forma dei crateri, lo strato conduttivo misurato dal radiometro di Juno. Per confronto, lo spessore totale dello strato d'acqua ricavato dalla gravità e il valore di cento chilometri indicato da Shaw per il ghiaccio.
:::

## Il bilancio della conduzione {#conduzione}

In uno strato di spessore $d$, con temperatura $T_s$ in superficie e $T_b$ alla base, il flusso di calore per conduzione vale

$$q=k\,\frac{T_b-T_s}{d}$$

con $k$ conducibilità termica del ghiaccio, circa 3 watt per metro e per kelvin.

| Grandezza | Valore per Europa |
|---|---|
| temperatura superficiale | 100 kelvin |
| temperatura alla base | 270 kelvin, vicino al punto di fusione dell'acqua salata |
| spessore dello strato conduttivo | 29 chilometri |
| flusso risultante | circa 18 milliwatt al metro quadrato |
| potenza su tutta la superficie | circa $5\times10^{11}$ watt |

L'ultima riga concorda con l'estremo inferiore della stima del riscaldamento mareale, e questa coerenza è ciò che rende credibile il quadro complessivo.

| Relazione | Conseguenza |
|---|---|
| più calore arriva dal basso | più sottile è il ghiaccio all'equilibrio |
| spessore e flusso sono inversamente proporzionali | a parità di temperature |
| lo spessore non è una proprietà fissa | dipende dal bilancio |

L'ultima riga è la nota con cui Bergflaug ha aperto il registro del ghiaccio, e il capitolo sulla stima la applica ai laghi locali.

## La convezione nel ghiaccio {#convezione}

| Regime | Contenuto | Dove si verifica |
|---|---|---|
| conduzione | il calore passa senza che il ghiaccio si muova | strato freddo e rigido in alto |
| convezione | il ghiaccio caldo risale lentamente | strato profondo e più caldo |
| fusione | il ghiaccio diventa acqua | alla base, dove la temperatura raggiunge il punto di fusione |

La seconda riga è il regime che complica le stime di spessore, perché un ghiaccio in convezione trasporta più calore di uno in conduzione a parità di spessore.

| Grandezza | Strato conduttivo | Strato convettivo |
|---|---|---|
| temperatura | da 100 a circa 250 kelvin | da circa 250 a 270 |
| comportamento meccanico | rigido, si frattura | duttile, scorre |
| trasporto del calore | per conduzione | per movimento della materia |
| spessore su Europa | circa 29 chilometri | ignoto |

L'ultima riga è la lacuna che rende incerta la stima dello spessore totale, e il registro del ghiaccio annota che la crosta potrebbe essere molto più spessa dei ventinove chilometri misurati.

## Il bilancio applicato ai laghi locali {#laghi}

| Grandezza | Valore su {{pianeta}} |
|---|---|
| temperatura superficiale media | {{Tc|2}} gradi |
| temperatura alla base del ghiaccio | circa meno 2 gradi, con l'acqua salata |
| flusso di calore dall'interno | 0,061 watt al metro quadrato |
| spessore di equilibrio calcolato | 1 880 metri |
| spessore massimo misurato | 6 105 metri |

Le ultime due righe differiscono di oltre tre volte, e la spiegazione è che le calotte più spesse restano fuori equilibrio termico, essendosi accumulate dall'alto più rapidamente di quanto la base possa fondere.

| Caso | Spessore misurato | Spessore di equilibrio | Stato |
|---|---|---|---|
| calotta occidentale | 6 105 metri | 1 880 | fuori equilibrio, in fusione alla base |
| calotta settentrionale | 5 400 | 1 880 | la stessa |
| margini sottili | 1 900 | 1 880 | all'equilibrio |

L'ultima riga è il caso in cui misura e calcolo coincidono, e il registro del ghiaccio la usa per convalidare il modello di conduzione.

## Che cosa decide lo spessore all'equilibrio {#decide}

| Grandezza | Effetto di un aumento |
|---|---|
| flusso di calore dal basso | riduce lo spessore |
| differenza di temperatura fra base e superficie | aumenta lo spessore |
| conducibilità termica del ghiaccio | aumenta lo spessore |
| accumulo nevoso in superficie | aumenta lo spessore, fuori equilibrio |

L'ultima riga è l'unico termine che non compare nel bilancio di conduzione, e sul {{pianeta}} è quello che spiega le calotte più spesse.

| Grandezza | Europa | {{pianeta}} |
|---|---|---|
| differenza di temperatura | 170 kelvin | 38 |
| flusso di calore | da 15 a 150 milliwatt al metro quadrato | 61 |
| spessore di equilibrio | da 3,4 a 34 chilometri | 1,9 |
| spessore osservato | almeno 19 chilometri, forse più | fino a 6,1 |

La terza riga mostra che su Europa l'intervallo è ampio proprio perché il flusso mareale è incerto di un fattore dieci, e il registro del ghiaccio annota che ridurre quell'incertezza è l'obiettivo delle prossime missioni.

| Scenario per Europa | Flusso | Spessore di equilibrio |
|---|---|---|
| riscaldamento mareale minimo | 15 milliwatt al metro quadrato | 34 chilometri |
| valore intermedio | 50 | 10,2 |
| riscaldamento massimo | 150 | 3,4 |

La seconda riga è quella più vicina alle osservazioni di Juno sullo strato conduttivo, e il registro annota che la coerenza vale come ordine di grandezza invece che come accordo numerico.

## Il tempo di circolarizzazione {#circolarizzazione}

| Grandezza | Contenuto |
|---|---|
| energia dissipata | viene dall'orbita |
| effetto sull'orbita | riduce l'eccentricità |
| tempo caratteristico senza risonanza | milioni di anni, per Europa |
| confronto con l'età del sistema | quattro miliardi e mezzo di anni |

Il rapporto fra le ultime due righe è di circa mille, e questo mostra che senza una sorgente di eccentricità l'orbita sarebbe circolare da molto tempo.

| Satellite | Eccentricità attuale | Eccentricità attesa senza risonanza |
|---|---|---|
| Io | 0,0041 | prossima a zero |
| Europa | 0,009 | prossima a zero |
| Ganimede | 0,0013 | prossima a zero |

Le tre righe mostrano che tutte e tre le eccentricità sono mantenute dalla stessa catena di risonanze, e il registro del ghiaccio annota che il sistema va considerato nel suo insieme invece che satellite per satellite.

## Il calore radioattivo {#radioattivo}

| Sorgente | Contributo su un corpo roccioso |
|---|---|
| uranio, torio, potassio | il contributo principale oggi |
| decadimento di isotopi a vita breve | esaurito nei primi milioni di anni |
| calore residuo di formazione | in lento rilascio |

La prima riga è ciò che alimenta i laghi subglaciali di {{pianeta}}, dove il flusso misurato vale 61 milliwatt al metro quadrato.

| Grandezza | {{pianeta}} | Terra | Europa |
|---|---|---|---|
| flusso di calore | 61 milliwatt al metro quadrato | circa 86 | da 15 a 150 |
| origine prevalente | radioattività | radioattività e calore residuo | maree |
| andamento nel tempo | in lenta diminuzione | in lenta diminuzione | dipende dalla risonanza |

L'ultima riga è la differenza che conta per la durata di un ambiente abitabile, e il capitolo sulla sintesi la riprende.

## Domande {#esercizi}

::: esercizio Il flusso per conduzione [base]
Calcola il flusso di calore attraverso uno strato di ghiaccio spesso 29 chilometri con temperature di 100 e 270 kelvin.
>>> soluzione
$q=3\cdot(270-100)/29000=0{,}0176$ watt al metro quadrato, cioè circa 18 milliwatt.
:::

::: esercizio La dipendenza dalla distanza [medio]
Di quanto cambierebbe la potenza mareale di Europa se la sua distanza da Giove raddoppiasse?
>>> soluzione
La potenza va come la sesta potenza inversa della distanza, quindi si ridurrebbe di $2^6=64$ volte; il moto medio diminuirebbe anch'esso, riducendo ulteriormente la potenza di un fattore $2^{3/2}=2{,}83$, per un totale di circa 181 volte.
:::

::: esercizio Perché serve la risonanza [avanzato]
Perché senza la risonanza orbitale l'oceano di Europa sarebbe probabilmente gelato?
>>> soluzione
Perché la dissipazione mareale consuma l'eccentricità dell'orbita: l'energia dissipata nel satellite viene dall'orbita, che tende quindi a circolarizzarsi in tempi geologicamente brevi. Con eccentricità nulla la deformazione di marea resterebbe fissa, perché la rotazione è sincrona, e una deformazione fissa non dissipa energia. Il riscaldamento cesserebbe e la crosta crescerebbe fino a congelare l'intero strato d'acqua. La risonanza uno a due a quattro con Io e Ganimede mantiene l'eccentricità a 0,009 perché i tre satelliti si incontrano sempre nelle stesse posizioni e le piccole spinte gravitazionali agiscono sempre nella stessa fase: l'energia viene in ultima analisi dalla rotazione di Giove.
:::

## Fonti {#fonti}

Registro del ghiaccio di {{colonia}}, appunti di modellistica della quinta stagione. P. M. Schenk, Thickness constraints on the icy shells of the galilean satellites from a comparison of crater shapes, Nature, 2002. Libro della galassia, capitolo «Europa e gli oceani sotto il ghiaccio», sezioni Le maree di Giove e La crosta di ghiaccio.
