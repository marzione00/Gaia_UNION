---
id: m09
titolo: La pressione nell'oceano
sottotitolo: Dalla legge idrostatica ai ghiacci ad alta pressione
tipo: dimostrazione
livello: approfondisci
minuti: 55
luogo: raro:seracchi
concetti: pressione idrostatica; ghiaccio ad alta pressione; densità del ghiaccio
fonti: registro del ghiaccio di {{colonia}}, appunti di modellistica; Libro della galassia, capitolo «Europa e gli oceani sotto il ghiaccio», sezione La pressione nell'oceano
c-albp: 100*albedo
c-gr: g/9.81
---

Il campo di seracchi sul margine della calotta mostra il ghiaccio fratturato fino a cento metri di profondità, e vi si tiene la sessione sulla pressione.

## L'enunciato {#enunciato}

In un fluido in quiete di densità $\rho$ costante, con gravità $g$ costante, la pressione a profondità $h$ sotto la superficie libera vale

$$p=\rho\,g\,h.$$

| Elemento | Contenuto |
|---|---|
| ipotesi | fluido in quiete, densità costante, gravità costante |
| tesi | la pressione cresce in proporzione alla profondità |
| origine fisica | ogni strato sostiene il peso di quelli sopra |
| forma pratica | con $\rho=1000$ e $h$ in chilometri, la pressione in megapascal vale $g\,h$ |

L'ultima riga è la forma che il programma usa nei conti rapidi, e vale perché il prodotto di mille chilogrammi al metro cubo per mille metri dà un megapascal per ogni unità di gravità.

## I passi {#passi}

| Passo | Contenuto |
|---|---|
| 1 | si considera una colonna di fluido di area unitaria |
| 2 | il peso della colonna sopra la quota $h$ vale $\rho g h$ per unità di area |
| 3 | all'equilibrio la pressione alla base eguaglia quel peso |
| 4 | quindi $p=\rho g h$ |

Il terzo passo è la condizione di equilibrio, e senza di essa la relazione non varrebbe.

| Correzione | Effetto |
|---|---|
| peso della crosta di ghiaccio, meno densa dell'acqua | riduce la pressione rispetto al calcolo con acqua pura |
| salinità, che aumenta la densità | aumenta la pressione |
| variazione della gravità con la profondità | riduce la pressione nei corpi piccoli |
| effetto complessivo | cambia il risultato di qualche per cento |

L'ultima riga è la precisione del conto semplice, e il registro del ghiaccio annota che per gli ordini di grandezza basta la forma pratica.

## I valori {#valori}

| Corpo | Gravità | Pressione a 100 chilometri |
|---|---|---|
| Terra | 9,81 metri al secondo quadrato | circa 980 megapascal |
| {{pianeta}} | {{g|2}} | circa 1 100 |
| Europa | 1,315 | 131,5 |
| Encelado | 0,113 | 11,3 |

La terza riga supera la pressione del fondo della fossa delle Marianne, circa 110 megapascal, che sulla Terra si raggiunge a circa 10,9 chilometri.

| Grandezza | Valore |
|---|---|
| pressione sul fondo dell'oceano di Europa | fra circa 100 e 220 megapascal |
| pressione massima tollerata da *Thermococcus piezophilus* | circa 130 megapascal |
| pressione del fondo della fossa delle Marianne | circa 110 |
| pressione sul fondo del lago maggiore di {{pianeta}} | 63,9 |

La seconda riga è un limite misurato in laboratorio, e la prima mostra che l'oceano di Europa lo supera nella parte più profonda del proprio intervallo.

::: figura libro-pressione
{"w":760,"h":290,"items":[{"t":"axes","o":[80,250],"x":[640,"profondità, km"],"y":[235,"pressione, MPa"],"sx":3,"sy":0.9,"xt":[[0,"0"],[25,"25"],[50,"50"],[75,"75"],[100,"100"],[125,"125"],[150,"150"]],"yt":[[0,"0"],[50,"50"],[100,"100"],[150,"150"],[200,"200"],[250,"250"]]},{"t":"line","p":[80,133.0,530,133.0],"c":"force4","w":1.3,"dash":true},{"t":"text","p":[146,127.0],"s":"record di crescita, circa 130 MPa","c":"force4","size":10,"a":"start"},{"t":"line","p":[80,61.0,530,61.0],"c":"muted","w":1.3,"dash":true},{"t":"text","p":[90,55.0],"s":"ghiaccio III sopra circa 210 MPa","c":"muted","size":10,"a":"start"},{"t":"plot","o":[80,250],"sx":3,"sy":0.9,"pts":[[0,0],[150,214.2]],"c":"force3","w":2.6},{"t":"plot","o":[80,250],"sx":3,"sy":0.9,"pts":[[0,0],[150,197.25]],"c":"force2","w":2.6},{"t":"plot","o":[80,250],"sx":3,"sy":0.9,"pts":[[0,0],[150,16.95]],"c":"force","w":2.6},{"t":"text","p":[536,61.2],"s":"Ganimede","c":"force3","size":10,"a":"start"},{"t":"text","p":[536,80.5],"s":"Europa","c":"force2","size":10,"a":"start"},{"t":"text","p":[536,238.7],"s":"Encelado","c":"force","size":10,"a":"start"},{"t":"circle","p":[112.7,151.0,5],"c":"ax"},{"t":"text","p":[120.7,155.0],"s":"Marianne, Terra","c":"ax","size":10,"a":"start"}]}
---
Pressione idrostatica in funzione della profondità, calcolata con $p=\rho gh$ e $\rho=1000$ kg/m$^3$, per Europa, Ganimede ed Encelado. Il punto indica il fondo della fossa delle Marianne sulla Terra; la linea tratteggiata è il record di crescita di un microrganismo terrestre, circa $130$ MPa; la linea a punti indica la pressione oltre la quale, vicino a $250$ K, l'acqua forma ghiaccio III invece di restare liquida.
:::

## I ghiacci ad alta pressione {#ghiacci}

| Fase | Intervallo di stabilità | Densità rispetto al liquido |
|---|---|---|
| ghiaccio comune | fino a circa 210 megapascal | minore |
| ghiaccio III, V, VI | oltre | maggiore |

La seconda riga è la ragione per cui su alcuni corpi il ghiaccio si deposita sul fondo invece di galleggiare.

| Corpo | Pressione sul fondo | Ghiacci ad alta pressione |
|---|---|---|
| Europa | da 100 a 220 megapascal | assenti o marginali |
| Ganimede | centinaia di megapascal | presenti |
| {{pianeta}}, laghi subglaciali | fino a 64 megapascal | assenti |

La prima riga è la condizione favorevole, perché senza ghiacci ad alta pressione l'acqua tocca direttamente la roccia e può scambiare con essa sali e sostanze ridotte.

| Conseguenza per l'abitabilità | Europa | Ganimede |
|---|---|---|
| contatto fra acqua e roccia | diretto | impedito da uno strato di ghiaccio |
| scambio di sali e sostanze ridotte | possibile | limitato |
| giudizio del programma | favorevole | meno favorevole |

L'ultima riga è la conclusione che il registro del ghiaccio riporta, e precisa che essa dipende dalla pressione invece che dalla quantità d'acqua.

## Il conto completo per un lago locale {#completo}

| Contributo | Spessore | Densità | Pressione |
|---|---|---|---|
| colonna di ghiaccio | 6 105 metri | 917 chilogrammi al metro cubo | 61,5 megapascal |
| colonna d'acqua | 210 metri | 1 035 | 2,4 |
| totale sul fondo | non applicabile | non applicabile | 63,9 |

La prima riga fornisce il contributo prevalente, e il registro del ghiaccio annota che su un mondo oceanico la crosta pesa quanto una colonna d'acqua salata più sottile dell'undici per cento.

| Grandezza | Valore |
|---|---|
| rapporto fra densità del ghiaccio e dell'acqua salata | 0,886 |
| errore commesso trattando il ghiaccio come acqua salata | più 12,9 per cento sulla colonna di ghiaccio |
| errore sulla pressione totale del lago maggiore | più 7,9 megapascal |
| errore relativo | più 12 per cento |

L'ultima riga supera la precisione con cui il programma riporta le pressioni, e per questo il conto locale tiene conto delle due densità separate.

## La variazione della gravità con la profondità {#gravita}

| Corpo | Variazione della gravità fra superficie e fondo dell'oceano |
|---|---|
| Terra | trascurabile, l'oceano è sottile |
| Europa | fino al sei per cento su cento chilometri |
| Ganimede | maggiore, lo strato è più spesso |
| {{pianeta}} | trascurabile, i laghi sono sottili |

La seconda riga è una correzione che i modelli dettagliati includono, e il registro del ghiaccio annota che va nel verso di ridurre la pressione calcolata.

## Il profilo di pressione {#profilo}

| Profondità nell'oceano di Europa | Pressione |
|---|---|
| 0, base della crosta | 36,2 megapascal, dal peso del ghiaccio |
| 20 chilometri | 62,5 |
| 50 | 102,0 |
| 80 | 141,4 |
| 140 | 220,3 |

La prima riga è il contributo della crosta, calcolato con uno spessore di trenta chilometri e la densità del ghiaccio, e le successive aggiungono il peso dell'acqua.

| Contributo | Valore con crosta di 30 chilometri |
|---|---|
| peso della crosta di ghiaccio | 36,2 megapascal |
| peso di 50 chilometri d'acqua | 65,8 |
| totale a 50 chilometri sotto la base | 102,0 |

L'ultima riga coincide con il valore della tavola precedente, perché entrambe usano la densità dell'acqua dolce; con acqua salata la pressione crescerebbe di qualche per cento.

## Il confronto con gli ambienti terrestri {#terrestri}

| Ambiente | Pressione |
|---|---|
| fondo di un lago alpino | meno di 2 megapascal |
| fondo medio degli oceani | circa 38 |
| fossa delle Marianne | circa 110 |
| limite di crescita di *Thermococcus piezophilus* | circa 130 |
| fondo dell'oceano di Europa | da 100 a 220 |

Le ultime due righe si sovrappongono solo in parte, e il registro del ghiaccio annota che la parte più profonda dell'oceano di Europa eccede il limite misurato in laboratorio per l'organismo più resistente noto.

| Grandezza | Valore |
|---|---|
| pressione massima tollerata in laboratorio | circa 130 megapascal |
| profondità corrispondente su Europa | circa 71 chilometri sotto la base della crosta |
| frazione dell'oceano entro quel limite | dipende dallo spessore, fra la metà e tutto |

L'ultima riga mostra che il vincolo esclude una parte dell'oceano invece dell'intero, e il registro precisa che il limite misurato riguarda un organismo terrestre invece di una legge fisica.

## Domande {#esercizi}

::: esercizio La pressione su Europa [base]
Calcola la pressione a 100 chilometri di profondità nell'oceano di Europa.
>>> soluzione
$p=1000\cdot1{,}315\cdot100000=1{,}315\times10^{8}$ pascal, cioè 131,5 megapascal.
:::

::: esercizio Il confronto con la Terra [medio]
A quale profondità sulla Terra si raggiunge la stessa pressione?
>>> soluzione
$h=131{,}5\times10^{6}/(1025\cdot9{,}81)=13{,}1$ chilometri, con la densità dell'acqua di mare; con acqua dolce circa 13,4 chilometri.
:::

::: esercizio Perché Ganimede è meno favorevole [avanzato]
Perché un oceano più profondo può essere meno favorevole alla vita?
>>> soluzione
Perché oltre circa 210 megapascal il ghiaccio comune cessa di essere stabile e si formano le fasi III, V e VI, più dense del liquido, che si depositano sul fondo. Su Ganimede, dove lo strato d'acqua è spesso centinaia di chilometri, la pressione sul fondo supera quel valore e l'oceano resta racchiuso fra ghiaccio comune sopra e ghiaccio ad alta pressione sotto, separato dalla roccia. Lo scambio di sali e di sostanze ridotte con il fondale, che su Europa alimenta i donatori di elettroni, diventa allora molto più difficile: ciò che conta è il contatto con la roccia invece del volume d'acqua.
:::

## Fonti {#fonti}

Registro del ghiaccio di {{colonia}}, appunti di modellistica della quinta stagione. Libro della galassia, capitolo «Europa e gli oceani sotto il ghiaccio», sezione La pressione nell'oceano.
