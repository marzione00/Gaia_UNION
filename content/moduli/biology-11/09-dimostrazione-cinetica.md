---
id: m09
titolo: Il livello di un messaggero, ricavato
sottotitolo: Dalla produzione costante al tempo di risposta
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:cristalli
concetti: RNA messaggero; trascrizione; tempo di risposta; regolazione genica
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., §12.1; U. Alon, An Introduction to Systems Biology, 2ª ed., cap. 2; Libro della galassia, capitolo «DNA, codice genetico ed espressione», sezione Quanto RNA messaggero?
c-gr: g/9.81
---

Il giacimento di cristalli di gesso esposto da un seracco è il luogo dove Aditi Venkataraman svolge la dimostrazione, perché quei cristalli crescono finché l'apporto di soluto bilancia la dissoluzione, cioè con lo stesso bilancio dell'equazione che segue.

## Le due ipotesi {#ipotesi}

**Prima ipotesi.** La produzione di messaggero procede a velocità costante $\alpha$, perché dipende dal numero di polimerasi disponibili e non dalla quantità di messaggero già presente.

**Seconda ipotesi.** La degradazione è proporzionale alla quantità presente, con costante $\delta$, perché ogni molecola ha la stessa probabilità di essere degradata nell'unità di tempo.

Le due ipotesi danno il bilancio

$$\frac{\mathrm dm}{\mathrm dt} = \alpha - \delta m$$

## La soluzione {#soluzione}

L'equazione si risolve separando le variabili:

$$\frac{\mathrm dm}{\alpha - \delta m} = \mathrm dt$$

Integrando entrambi i membri, con $m=0$ a $t=0$:

$$-\frac{1}{\delta}\ln\frac{\alpha - \delta m}{\alpha} = t$$

Da cui, isolando il logaritmo e poi $m$:

$$\alpha - \delta m = \alpha\,\mathrm e^{-\delta t}$$

::: legge Livello di un messaggero nel tempo
$$m(t) = \frac{\alpha}{\delta}\left(1 - \mathrm e^{-\delta t}\right)$$
Il livello cresce dal valore nullo verso il valore stazionario $\alpha/\delta$, con una costante di tempo pari a $1/\delta$.
:::

## Le tre conseguenze {#conseguenze}

**Prima conseguenza: il livello stazionario.** Per tempi lunghi l'esponenziale si annulla e resta

$$m_\infty = \frac{\alpha}{\delta}$$

cioè il rapporto fra produzione e degradazione. Raddoppiare la produzione raddoppia il livello, e dimezzare la degradazione lo raddoppia ugualmente.

**Seconda conseguenza: il tempo di risposta.** Il tempo necessario a raggiungere metà del livello stazionario si ottiene ponendo $m = m_\infty/2$:

$$1 - \mathrm e^{-\delta t} = \frac{1}{2} \quad \Longrightarrow \quad t_{1/2} = \frac{\ln 2}{\delta}$$

Il risultato contiene soltanto $\delta$, quindi il tempo di risposta dipende dalla degradazione e resta indipendente dalla produzione.

**Terza conseguenza: lo spegnimento.** Se la produzione si interrompe, il livello decade secondo

$$m(t) = m_\infty\,\mathrm e^{-\delta t}$$

con lo stesso tempo caratteristico dell'accensione: un gene si spegne con la stessa rapidità con cui si accende.

| Grandezza | Espressione | Dipende da |
|---|---|---|
| livello stazionario | α/δ | entrambi |
| tempo di salita a metà | ln2/δ | solo δ |
| tempo di discesa a metà | ln2/δ | solo δ |
| pendenza iniziale | α | solo α |

La quarta riga completa il quadro: la velocità con cui il livello comincia a salire dipende solo dalla produzione, mentre il tempo complessivo di risposta dipende solo dalla degradazione.

## Perché il risultato conta {#conta}

L'indipendenza del tempo di risposta dalla produzione pone un vincolo di progetto alle cellule.

| Esigenza | Conseguenza sul messaggero |
|---|---|
| risposta rapida a un segnale | vita breve, quindi δ grande |
| livello alto con vita breve | produzione alta, quindi α grande |
| risparmio energetico | produzione bassa, quindi vita lunga |
| livello alto e risposta rapida | costoso, entrambi grandi |

L'ultima riga descrive un compromesso reale: un gene che deve essere espresso molto e rispondere in fretta richiede sia una produzione intensa sia una degradazione rapida, cioè sintetizzare e distruggere continuamente la stessa molecola.

| Tipo di gene | α | Tempo di dimezzamento | Livello |
|---|---|---|---|
| regolatore, risposta rapida | 2 al minuto | 2 min | 5,8 copie |
| strutturale, livello alto | 0,5 al minuto | 300 min | 216 copie |
| di emergenza, entrambi | 20 al minuto | 2 min | 58 copie |

La terza riga costa quaranta volte la seconda in trascritti prodotti, per un livello quasi quattro volte minore.

Venkataraman chiude la dimostrazione osservando che lo stesso bilancio descrive il cristallo di gesso accanto a cui la classe è seduta, con l'apporto di soluto al posto della trascrizione e la dissoluzione al posto della degradazione, e che la forma della soluzione è identica perché identiche sono le due ipotesi.

## Dal messaggero alla proteina {#proteina}

Il modello si estende a due passaggi aggiungendo la traduzione, che produce proteina a velocità proporzionale alla quantità di messaggero.

$$\frac{\mathrm dp}{\mathrm dt} = \beta m(t) - \delta_p\, p$$

Il livello stazionario della proteina vale

$$p_\infty = \frac{\beta\,\alpha}{\delta_m\,\delta_p}$$

cioè il prodotto dei due guadagni divisi per le due costanti di degradazione.

| Grandezza | Valore tipico nei batteri |
|---|---|
| produzione di messaggero α | 10 al minuto |
| degradazione del messaggero δm | 0,231 al minuto |
| proteine per messaggero al minuto β | 20 |
| degradazione della proteina δp | 0,0231 al minuto |
| livello stazionario del messaggero | 43 copie |
| livello stazionario della proteina | 3,7×10⁴ copie |

L'ultima riga mostra l'amplificazione del secondo passaggio: quarantatré messaggeri sostengono trentasettemila proteine, perché ciascun messaggero viene tradotto molte volte prima di essere degradato.

| Tempo dall'accensione | Frazione del livello proteico finale |
|---|---|
| 5 min | 4,5 % |
| 10 min | 12,9 % |
| 20 min | 30,1 % |
| 30 min | 44,5 % |
| 40 min | 55,9 % |
| 60 min | 72,2 % |

Il tempo necessario a raggiungere metà del livello finale vale trentacinque minuti, cioè poco più del tempo di dimezzamento della proteina.

::: legge Risposta di una cascata a due passaggi
Il tempo di risposta di una cascata è dominato dal passaggio più lento, e la curva parte con pendenza nulla invece che con pendenza finita.
:::

La partenza a pendenza nulla distingue una cascata da un passaggio singolo, e il laboratorio la usa come criterio: una curva proteica che parte subito indica che la proteina era già presente prima del segnale.

Nelle cellule in crescita la degradazione delle proteine stabili è dominata dalla diluizione dovuta alla divisione, quindi la costante vale il logaritmo di due diviso il tempo di generazione, e questo lega il tempo di risposta alla velocità di crescita.

## Domande {#esercizi}

::: esercizio Il livello stazionario [base]
Con α = 6 trascritti al minuto e tempo di dimezzamento 4 minuti, quale livello stazionario?
>>> soluzione
$\delta = \ln 2/4 = 0{,}173$ al minuto, quindi $m_\infty = 6/0{,}173 = 34{,}6$ copie.
:::

::: esercizio Raddoppiare la produzione [medio]
Che cosa cambia nel tempo di risposta se la produzione raddoppia?
>>> soluzione
Nulla. Il livello stazionario raddoppia, mentre il tempo necessario a raggiungerne metà dipende soltanto dalla costante di degradazione e resta invariato.
:::

::: esercizio Il costo della rapidità [avanzato]
Perché un gene espresso molto e con risposta rapida è costoso?
>>> soluzione
Perché il livello stazionario vale il rapporto fra produzione e degradazione, quindi un livello alto con degradazione rapida richiede una produzione proporzionalmente alta. In regime stazionario la cellula produce e distrugge continuamente, e il numero di trascritti prodotti nell'unità di tempo vale il livello moltiplicato per la costante di degradazione.
:::
