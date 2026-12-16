---
id: m09
titolo: Il decadimento dell'eterozigosi, ricavato
sottotitolo: Dalla probabilità di coincidenza all'equilibrio con la mutazione
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:cristalli
concetti: eterozigosi; perdita di eterozigosi; popolazione efficace; coalescenza; mutazione neutra; deriva genetica
fonti: M. Kimura, T. Ohta, Genetics 61, 763 (1969); Libro della galassia, capitolo «Deriva genetica», sezione La perdita di variabilità
c-gr: g/9.81
---

Il giacimento di cristalli di solfato nella diramazione secondaria del condotto serve da aula, e Eila Rantanen vi svolge la dimostrazione con la lavagna portatile.

## Il punto di partenza {#partenza}

L'eterozigosi si definisce come la probabilità che due copie prese a caso nella popolazione siano di alleli diversi.

| Definizione equivalente | Formulazione |
|---|---|
| probabilità di differenza | 1 meno la probabilità di identità |
| per due alleli | 2pq |
| per molti alleli | 1 meno la somma dei quadrati delle frequenze |

La prima riga è quella che la dimostrazione usa, perché la probabilità di identità si calcola in modo diretto.

## La probabilità di identità {#identita}

Due copie della generazione successiva possono provenire dalla stessa copia parentale oppure da copie diverse.

| Caso | Probabilità | Identità |
|---|---|---|
| stessa copia parentale | 1/2N | certa |
| copie parentali diverse | 1−1/2N | pari all'identità della generazione precedente |

Chiamando $F$ la probabilità di identità, cioè uno meno l'eterozigosi, si ottiene

$$F_{t+1} = \frac{1}{2N} + \left(1-\frac{1}{2N}\right)F_t$$

Sottraendo entrambi i membri da uno:

$$1 - F_{t+1} = \left(1-\frac{1}{2N}\right)(1-F_t)$$

cioè, in termini di eterozigosi,

::: legge Decadimento dell'eterozigosi
$$H_{t+1} = \left(1-\frac{1}{2N}\right)H_t \qquad \Longrightarrow \qquad H_t = H_0\left(1-\frac{1}{2N}\right)^t$$
:::

Per dimensioni grandi conviene l'approssimazione esponenziale, perché il logaritmo di uno meno un numero piccolo vale circa l'opposto di quel numero:

$$H_t \simeq H_0\,\mathrm e^{-t/2N}$$

| t/2N | Fattore esatto, N = 50 | Approssimato |
|---|---|---|
| 0,25 | 0,778 | 0,779 |
| 0,5 | 0,605 | 0,607 |
| 1 | 0,366 | 0,368 |
| 2 | 0,134 | 0,135 |
| 4 | 0,018 | 0,018 |

Le due colonne coincidono alle tre cifre, quindi l'approssimazione è adeguata già per cinquanta individui.

## L'equilibrio con la mutazione {#equilibrio}

Introducendo la mutazione, due copie sono identiche soltanto se discendono dalla stessa copia senza che alcuna delle due sia mutata.

Con tasso $\mu$ per copia per generazione, la probabilità che nessuna delle due muti vale circa $1-2\mu$, quindi

$$F_{t+1} = \left[\frac{1}{2N} + \left(1-\frac{1}{2N}\right)F_t\right](1-2\mu)$$

All'equilibrio $F_{t+1}=F_t=F$, e risolvendo si ottiene

$$F \simeq \frac{1}{1+4N\mu}$$

::: legge Eterozigosi all'equilibrio
$$H = 1 - F \simeq \frac{4N\mu}{1+4N\mu}$$
:::

Il prodotto $4N\mu$ è il solo parametro, e misura il rapporto fra il ritmo con cui la mutazione produce variabilità e quello con cui la deriva la distrugge.

| 4Nμ | H | Interpretazione |
|---|---|---|
| 0,01 | 0,0099 | la deriva domina, popolazione quasi omogenea |
| 0,1 | 0,091 | la deriva domina |
| 1 | 0,500 | i due processi si bilanciano |
| 10 | 0,909 | la mutazione domina, popolazione molto varia |

## Il collegamento con la coalescenza {#coalescenza}

La stessa formula si ricava guardando all'indietro, e il confronto fra i due percorsi chiarisce il significato del parametro.

Due copie coalescono dopo un tempo medio di $2N$ generazioni, e lungo i due rami accumulano mutazioni a un ritmo $2\mu$ per generazione complessiva.

| Grandezza | Valore atteso |
|---|---|
| tempo di coalescenza | 2N |
| mutazioni accumulate sui due rami | 2μ per generazione |
| differenze attese fra due copie | 4Nμ |

La terza riga coincide con il numeratore della formula dell'eterozigosi, e la coincidenza è il contenuto del teorema: il numero atteso di differenze fra due copie vale il prodotto fra quattro volte la dimensione e il tasso di mutazione.

La formula completa, con il denominatore, tiene conto del fatto che una probabilità resta sotto uno: quando le differenze attese diventano molte, l'eterozigosi satura invece di crescere.

Rantanen chiude la dimostrazione osservando che i due percorsi, in avanti e all'indietro, danno lo stesso risultato con fatiche molto diverse, e che il secondo è quello usato in pratica perché parte dai dati disponibili invece che dalla storia.

## Dal risultato ai dati {#dati}

La formula si applica ai dati del programma di {{colonia}} in due modi, e il confronto fra essi è un controllo.

| Uso | Grandezza nota | Grandezza ricavata |
|---|---|---|
| previsione | dimensione e tempo | eterozigosi attesa |
| stima | eterozigosi e tempo | dimensione efficace |

La seconda riga è quella usata in pratica, e richiede di conoscere l'eterozigosi iniziale.

| Grandezza | Valore nelle linee |
|---|---|
| eterozigosi iniziale | 0,500 |
| eterozigosi dopo 200 generazioni | 0,067 |
| rapporto | 0,134 |
| logaritmo del rapporto | −2,010 |
| dimensione ricavata | 49,8 |

L'ultima riga si ottiene dividendo il numero di generazioni per il doppio del valore assoluto del logaritmo, cioè duecento diviso quattro virgola zero due.

| Fonte di errore nella stima | Contributo |
|---|---|
| incertezza sull'eterozigosi iniziale | ±2 % |
| incertezza sulle misure successive | ±3 % |
| numero di generazioni | ±1 % |
| mutazione trascurata | ±0,1 % |

La somma in quadratura vale il tre e sette per cento, quindi la stima è quarantanove e otto più o meno due, ed è la più precisa delle tre che il programma possiede.

Rantanen annota nel registro delle linee che la precisione dipende dall'avere molte misure intermedie invece di soltanto gli estremi: usando l'intera serie l'incertezza scende al quattro per cento, mentre con il solo confronto fra inizio e fine resterebbe al sette.

## Domande {#esercizi}

::: esercizio La probabilità di coincidenza [base]
Perché due copie hanno probabilità 1/2N di provenire dalla stessa copia parentale?
>>> soluzione
Perché la prima proviene da una qualunque delle $2N$ copie parentali, e la seconda ha probabilità uno su $2N$ di provenire proprio da quella.
:::

::: esercizio L'approssimazione esponenziale [medio]
Perché la potenza si approssima con un esponenziale?
>>> soluzione
Perché il logaritmo di $1-1/2N$ vale circa $-1/2N$ quando la dimensione è grande, quindi elevare alla $t$ equivale a moltiplicare l'esponente per $t$, e si ottiene l'esponenziale di meno $t$ diviso $2N$.
:::

::: esercizio I due percorsi [avanzato]
Perché il calcolo all'indietro è preferibile in pratica?
>>> soluzione
Perché parte da ciò che si misura, cioè le differenze fra copie attuali, invece che da una condizione iniziale sconosciuta. Il calcolo in avanti richiede di conoscere l'eterozigosi di partenza e il numero di generazioni trascorse, informazioni che per una popolazione naturale mancano quasi sempre.
:::
