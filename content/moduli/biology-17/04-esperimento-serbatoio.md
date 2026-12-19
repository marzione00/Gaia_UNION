---
id: m04
titolo: Il serbatoio passo per passo
sottotitolo: Esperimento con secchi, rubinetti e un foglio di calcolo
tipo: esperimento
livello: applica
minuti: 45
luogo: sito:serre
concetti: serbatoio di ossigeno; sorgente e pozzo; tempo di residenza; stato stazionario
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., §23.2; Libro della galassia, capitolo «Ossigeno, endosimbiosi e cellule complesse», sezione Un'esperienza: il serbatoio passo per passo
c-gr: g/9.81
---

Le serre di {{colonia}} ospitano il banco su cui Rosamunda Beaumont monta l'apparato idraulico con cui il serbatoio si vede invece di essere calcolato.

## L'apparato {#apparato}

| Elemento | Corrispettivo nel modello |
|---|---|
| secchio graduato | serbatoio $O$ |
| rubinetto di ingresso a portata fissa | sorgente $S$ |
| foro sul fondo | pozzo proporzionale al contenuto |
| altezza dell'acqua | quantità nel serbatoio |

La terza riga realizza la proporzionalità: l'acqua esce da un foro con velocità crescente con il battente, quindi il deflusso aumenta con il contenuto, come la respirazione aumenta con l'ossigeno disponibile.

| Grandezza dell'apparato | Valore |
|---|---|
| portata di ingresso | 120 millilitri al minuto |
| diametro del foro | 2,1 millimetri |
| volume di equilibrio misurato | 1 480 millilitri |
| tempo di residenza che ne risulta | 12,3 minuti |

La quarta riga discende dal rapporto fra la terza e la prima, e il valore si verifica direttamente chiudendo il rubinetto e cronometrando la caduta.

## La procedura {#procedura}

| Passo | Operazione |
|---|---|
| 1 | aprire il rubinetto con secchio vuoto |
| 2 | annotare il livello ogni minuto |
| 3 | proseguire fino a livello costante |
| 4 | chiudere il rubinetto e seguire lo svuotamento |
| 5 | riportare i dati su carta semilogaritmica |

Il quarto passo misura il tempo di residenza in modo indipendente, e il confronto con il valore ricavato dall'equilibrio è il controllo dell'esperimento.

## Il calcolo passo per passo {#calcolo}

Lo stesso andamento si ottiene senza risolvere l'equazione, aggiornando il contenuto a intervalli discreti:

$$O_{k+1}=O_k+S\,\Delta t-\frac{O_k\,\Delta t}{\tau}$$

| Passo $k$ | Valore calcolato con $\Delta t=\tau/5$ | Valore esatto |
|---|---|---|
| 1 | 10,0 | 9,06 |
| 2 | 18,0 | 16,48 |
| 3 | 24,4 | 22,56 |
| 5 | 33,6 | 31,61 |
| 10 | 44,6 | 43,23 |
| 15 | 48,2 | 47,51 |

I valori sono calcolati con $S=10$ e $\tau=5$ in unità arbitrarie, quindi con equilibrio a 50, e la colonna centrale eccede quella di destra perché il metodo a passi applica il prelievo del pozzo con il contenuto di inizio intervallo invece che con quello medio.

| Ampiezza del passo | Valore a $t=\tau$ | Scarto dal valore esatto |
|---|---|---|
| $\tau/5$ | 33,62 | 6,4 per cento |
| $\tau/10$ | 32,57 | 3,0 per cento |
| $\tau/20$ | 32,08 | 1,5 per cento |

Lo scarto si dimezza al dimezzarsi del passo, comportamento tipico dei metodi del primo ordine, e la regolarità consente di stimare l'errore senza conoscere la soluzione esatta.

## I risultati dell'apparato {#risultati}

| Minuto | Livello misurato, millilitri | Previsione del modello |
|---|---|---|
| 2 | 225 | 219 |
| 5 | 505 | 497 |
| 10 | 814 | 822 |
| 20 | 1 180 | 1 193 |
| 40 | 1 420 | 1 435 |
| 60 | 1 470 | 1 478 |

Le due colonne concordano entro il due per cento su tutto il transitorio, e lo scarto maggiore si registra nella parte centrale, dove la velocità di variazione è massima e un errore di lettura di pochi secondi si traduce in alcuni millilitri.

| Grandezza ricavata | Dall'equilibrio | Dallo svuotamento |
|---|---|---|
| tempo di residenza | 12,3 minuti | 12,6 minuti |

Le due misure concordano entro il tre per cento, e il registro del ciclo riporta l'esperimento come verifica del modello invece che come sua dimostrazione.

## Varianti {#varianti}

| Variante | Modifica | Effetto |
|---|---|---|
| secondo foro aperto | pozzo raddoppiato | equilibrio dimezzato |
| rubinetto più aperto | sorgente raddoppiata | equilibrio raddoppiato |
| foro parzialmente ostruito a metà prova | pozzo ridotto in corso d'opera | nuovo equilibrio più alto |
| scarico a portata fissa aggiunto | pozzo indipendente dal contenuto | soglia sotto cui il secchio resta vuoto |

L'ultima riga riproduce la situazione della Terra prima della grande ossidazione, e Beaumont la esegue sempre per ultima, perché mostra il fenomeno che il capitolo deve spiegare.

## Il foglio di calcolo {#foglio}

La seconda parte della sessione ripete l'esperimento in forma numerica, con una colonna per il tempo e una per il contenuto.

| Colonna | Contenuto |
|---|---|
| tempo | multipli del passo scelto |
| ingresso nell'intervallo | $S\,\Delta t$, costante |
| uscita nell'intervallo | $O_k\Delta t/\tau$, variabile |
| contenuto aggiornato | somma algebrica delle tre precedenti |

La terza riga è l'unica che cambia a ogni riga del foglio, e riprodurla correttamente è l'obiettivo didattico della sessione.

| Errore osservato nelle sessioni | Frequenza su 28 |
|---|---|
| uscita calcolata sul contenuto aggiornato | 17 |
| passo troppo grande, oltre $\tau$ | 11 |
| segno dell'uscita invertito | 6 |

La seconda riga produce un effetto spettacolare: con passo superiore al tempo di residenza il contenuto oscilla e può diventare negativo, e Beaumont lascia che accada prima di spiegarne il motivo.

| Passo rispetto a $\tau$ | Comportamento |
|---|---|
| molto minore | convergenza regolare |
| uguale | il contenuto salta subito all'equilibrio |
| maggiore | oscillazioni di ampiezza crescente |

La terza riga mostra un'instabilità numerica invece di un fenomeno fisico, e la distinzione fra le due è ciò che la variante intende insegnare.

## Il confronto con i reattori {#reattori}

La sessione si chiude confrontando l'apparato con il sistema reale, perché le due situazioni differiscono in un punto istruttivo.

| Grandezza | Apparato | Moduli |
|---|---|---|
| tempo di residenza | 12,3 minuti | 18,6 giorni locali |
| rapporto con la durata di una lezione | un quarto | molte volte superiore |
| osservabilità del transitorio | diretta | per serie storiche |

La terza riga è il motivo per cui l'apparato esiste: nessuna lezione può durare quanto il transitorio dei moduli, mentre il secchio lo compie in un'ora.

| Grandezza che l'apparato non riproduce | Motivo |
|---|---|
| produzione biologica variabile | il rubinetto è costante |
| pozzi di natura diversa | il foro è uno solo |
| scambio fra compartimenti | un solo recipiente |

L'ultima riga è la semplificazione che Beaumont rimuove nella sessione avanzata, collegando due secchi con un tubo e ritrovando i due tempi caratteristici del sistema.

## Domande {#esercizi}

::: esercizio Il foro sul fondo [base]
Perché il foro rappresenta un pozzo proporzionale al contenuto?
>>> soluzione
Perché la velocità di uscita cresce con il battente d'acqua: più il secchio è pieno, più acqua esce nell'unità di tempo, come il consumo di ossigeno cresce con la quantità disponibile.
:::

::: esercizio Lo scarto del metodo a passi [medio]
Perché il calcolo a passi sovrastima il valore esatto?
>>> soluzione
Perché applica il prelievo del pozzo usando il contenuto all'inizio dell'intervallo, che è inferiore al contenuto medio dell'intervallo: il pozzo risulta sottostimato e il serbatoio cresce più del dovuto.
:::

::: esercizio Lo scarico a portata fissa [avanzato]
Che cosa succede aggiungendo uno scarico a portata fissa maggiore della sorgente?
>>> soluzione
Il secchio resta vuoto. Lo scarico a portata fissa corrisponde a un pozzo indipendente dal contenuto, quindi finché la sorgente è inferiore a quello scarico tutta l'acqua in ingresso esce senza accumularsi. È la situazione della Terra prima della grande ossidazione, quando i pozzi geologici assorbivano tutto l'ossigeno prodotto.
:::
