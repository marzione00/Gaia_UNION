---
id: m09
titolo: Da dove viene il limite di diffusione
sottotitolo: Dimostrazione del raggio massimo di un aggregato che respira
tipo: dimostrazione
livello: approfondisci
minuti: 55
luogo: minore:grotta
concetti: limite di diffusione; pluricellularità; respirazione aerobica; serbatoio di ossigeno
fonti: E. M. Purcell, Life at low Reynolds number, American Journal of Physics, 1977; H. C. Berg, Random Walks in Biology, 1993, capitolo 2; Libro della galassia, capitolo «Ossigeno, endosimbiosi e cellule complesse», sezione Diventare pluricellulari
c-gr: g/9.81
---

La grotta di lava sotto il crinale offre pareti lisce su cui scrivere, e la dimostrazione che segue è stata ricavata lì durante un rilievo.

## Il problema {#problema}

| Elemento | Significato |
|---|---|
| aggregato sferico di raggio $R$ | organismo privo di circolazione |
| concentrazione esterna $C_0$ | ossigeno disponibile all'esterno |
| consumo $q$ | ossigeno consumato per unità di volume e di tempo |
| coefficiente di diffusione $D$ | rapidità con cui l'ossigeno si muove |

La terza riga è una proprietà del tessuto e la quarta del mezzo, e il risultato dipende dal loro rapporto insieme alla concentrazione disponibile.

La domanda è per quale raggio la concentrazione al centro si annulla, perché oltre quel valore il centro resta privo di ossigeno.

## L'equazione {#equazione}

In condizioni stazionarie il flusso che entra in un guscio sferico eguaglia il consumo del volume che racchiude.

| Grandezza | Espressione |
|---|---|
| volume racchiuso dal raggio $r$ | $\frac43\pi r^3$ |
| consumo di quel volume | $\frac43\pi r^3 q$ |
| area del guscio | $4\pi r^2$ |
| flusso per unità di area, legge di Fick | $-D\,\mathrm dC/\mathrm dr$ |

La quarta riga è la legge di Fick: il flusso è proporzionale alla pendenza della concentrazione, con segno tale che l'ossigeno scorre verso le zone povere.

Uguagliando il flusso totale al consumo si ottiene

$$4\pi r^2\,D\,\frac{\mathrm dC}{\mathrm dr}=\frac43\pi r^3 q$$

da cui

$$\frac{\mathrm dC}{\mathrm dr}=\frac{q\,r}{3D}$$

## L'integrazione {#integrazione}

| Passaggio | Risultato |
|---|---|
| integrazione in $r$ | $C(r)=C(0)+\dfrac{q\,r^2}{6D}$ |
| condizione al bordo, $C(R)=C_0$ | $C_0=C(0)+\dfrac{q R^2}{6D}$ |
| concentrazione al centro | $C(0)=C_0-\dfrac{q R^2}{6D}$ |

La terza riga contiene il risultato: la concentrazione al centro diminuisce con il quadrato del raggio, quindi raddoppiare le dimensioni quadruplica il deficit.

Imponendo $C(0)=0$ si ottiene il raggio massimo

$$R_\text{max}=\sqrt{\frac{6\,D\,C_0}{q}}$$

| Dipendenza | Esponente |
|---|---|
| dal coefficiente di diffusione | 1/2 |
| dalla concentrazione esterna | 1/2 |
| dal consumo | −1/2 |

La seconda riga ha una conseguenza severa: quadruplicare l'ossigeno disponibile raddoppia soltanto la dimensione massima, quindi l'aumento dell'ossigeno atmosferico produce guadagni modesti di taglia.

## Le altre geometrie {#geometrie}

| Geometria | Dimensione critica | Risultato |
|---|---|---|
| sfera | raggio | $\sqrt{6DC_0/q}$ |
| cilindro lungo | raggio | $\sqrt{4DC_0/q}$ |
| lamina con due facce esposte | semispessore | $\sqrt{2DC_0/q}$ |

I tre coefficienti differiscono per il numero di direzioni da cui l'ossigeno arriva, e la sfera è la geometria più favorevole perché riceve da tutte.

| Grandezza | Valore numerico |
|---|---|
| sfera | 1,6 millimetri di raggio |
| cilindro | 1,3 millimetri di raggio |
| lamina | 0,95 millimetri di semispessore |

I valori sono calcolati con $D=2{,}0\times10^{-9}$ metri quadrati al secondo, $C_0=0{,}28$ moli per metro cubo e $q=1{,}24\times10^{-3}$ moli per metro cubo al secondo.

## Le verifiche {#verifiche}

| Controllo | Esito |
|---|---|
| dimensioni della formula | lunghezza, come richiesto |
| consumo che tende a zero | raggio che diverge |
| concentrazione che tende a zero | raggio che si annulla |
| valore numerico rispetto agli organismi reali | coerente con il millimetro |

La quarta riga è il controllo più istruttivo: gli organismi privi di sistemi di trasporto hanno effettivamente dimensioni dell'ordine del millimetro, e quelli più grandi possiedono tutti una forma sottile oppure un sistema circolatorio.

| Organismo | Dimensione | Strategia |
|---|---|---|
| larva di invertebrato | sotto il millimetro | diffusione |
| platelminta | lamina sottile | diffusione con forma adatta |
| spugna | centimetri | canali percorsi da acqua |
| animale con circolazione | metri | trasporto attivo |

La seconda riga mostra la soluzione geometrica e la quarta quella fisiologica, e la formula spiega perché le due siano le sole disponibili.

## Il tempo di diffusione {#tempo}

Una seconda grandezza utile è il tempo che l'ossigeno impiega a percorrere una distanza per diffusione.

| Relazione | Espressione |
|---|---|
| tempo di diffusione | $t\approx L^2/(2D)$ |
| dipendenza dalla distanza | quadratica |

La seconda riga è la proprietà che rende la diffusione inservibile su grandi distanze: raddoppiare la distanza quadruplica il tempo.

| Distanza | Tempo di diffusione in acqua |
|---|---|
| 1 micrometro | 0,25 millisecondi |
| 10 micrometri | 25 millisecondi |
| 1 millimetro | 250 secondi |
| 1 centimetro | 7 ore |
| 1 metro | 8 anni |

L'ultima riga chiude la questione per gli organismi grandi: nessun animale potrebbe vivere affidando a otto anni il trasporto dell'ossigeno fino al centro del corpo.

| Meccanismo | Tempo per un metro |
|---|---|
| diffusione | 8 anni |
| circolazione sanguigna | qualche decina di secondi |

Il rapporto fra le due righe supera i sei ordini di grandezza, e spiega perché ogni organismo oltre il millimetro abbia sviluppato un sistema di trasporto o una forma che eviti il problema.

## Che cosa la dimostrazione assume {#assume}

| Ipotesi | Verificabilità |
|---|---|
| stato stazionario | valido se il consumo è costante nel tempo |
| consumo uniforme nel volume | approssimato, i tessuti differiscono |
| coefficiente di diffusione uniforme | approssimato, le membrane rallentano |
| simmetria sferica | geometrico, raramente esatto |
| concentrazione esterna costante | valido se il mezzo è ben mescolato |

La terza riga è l'ipotesi più lontana dal vero in un organismo reale: le membrane cellulari hanno coefficienti di diffusione inferiori a quello dell'acqua, quindi il raggio massimo effettivo è minore di quello calcolato.

| Correzione | Effetto su $R_\text{max}$ |
|---|---|
| coefficiente ridotto di un fattore due | diviso per 1,41 |
| consumo doppio nei tessuti attivi | diviso per 1,41 |
| entrambe insieme | diviso per 2 |

L'ultima riga è l'ordine di grandezza della correzione complessiva, e porta il limite pratico sotto il millimetro per i tessuti più attivi, in accordo con le dimensioni osservate.

## Un uso del risultato nei reattori {#uso}

| Grandezza del reattore | Valore |
|---|---|
| diametro degli aggregati cellulari tollerati | sotto 0,2 millimetri |
| consumo di ossigeno delle cellule al buio | 3,1×10⁻⁴ moli per metro cubo al secondo |
| raggio massimo corrispondente | 3,3 millimetri |
| margine rispetto agli aggregati osservati | fattore trenta |

La quarta riga spiega perché l'aggregazione lasci inalterata la produzione. Gli aggregati restano molto sotto il limite di diffusione, quindi nessuna cellula interna soffre carenza di ossigeno.

| Problema reale degli aggregati | Contenuto |
|---|---|
| ombreggiamento reciproco | riduce la luce invece dell'ossigeno |
| sedimentazione | sottrae cellule alla zona illuminata |
| intasamento dei filtri | manutenzione più frequente |

La prima riga è il vincolo effettivo, e il registro annota che il limite di diffusione, decisivo per gli organismi pluricellulari, qui resta un margine ampio e inutilizzato.

## Domande {#esercizi}

::: esercizio Il quadrato del raggio [base]
Perché il deficit di ossigeno al centro cresce con il quadrato del raggio?
>>> soluzione
Perché il consumo cresce con il volume, cioè con il cubo del raggio, mentre l'apporto cresce con l'area, cioè con il quadrato: il rapporto fra i due cresce linearmente, e l'integrazione del profilo dà una dipendenza quadratica del deficit.
:::

::: esercizio Raddoppiare l'ossigeno [medio]
Di quanto aumenta la dimensione massima se l'ossigeno disponibile quadruplica?
>>> soluzione
Del doppio soltanto, perché il raggio massimo dipende dalla radice quadrata della concentrazione esterna: quadruplicare $C_0$ moltiplica $R_\text{max}$ per due.
:::

::: esercizio Le tre geometrie [avanzato]
Perché la lamina ha il coefficiente più piccolo e la sfera il più grande?
>>> soluzione
Perché il coefficiente conta le direzioni da cui l'ossigeno può arrivare al punto più interno. In una sfera l'apporto proviene da tutta la superficie circostante, in un cilindro da una corona, in una lamina da due sole facce opposte. A parità di consumo e di distanza, più direzioni significano più flusso, quindi una dimensione critica maggiore.
:::
