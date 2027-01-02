---
unit: indecidibilita-e-riduzioni-1
titolo: Il problema dell'arresto
sottotitolo: Dire se un programma si fermerà: la domanda più utile che nessun programma sa risolvere sempre
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Attesa indefinita di un programma
Un programma lavora da dieci minuti e sullo schermo gira un cerchietto. È lento, oppure è bloccato in un ciclo senza fine? Sarebbe comodo un altro programma, un **giudice**, che legga il testo del primo e i suoi dati e risponda in un tempo finito: «si fermerà» oppure «girerà per sempre». Nessuno lo ha mai scritto. Mancano le idee, o manca la possibilità?
:::

Eseguire il programma e aspettare è troppo poco: se si ferma lo si scopre, se gira per sempre si aspetta per sempre. È il lavoro di una [sentinella](unit:macchine-di-turing-2), e qui serve un giudice.

## L'idea in parole {#idea}

::: idea Il veggente e il dispettoso
Un veggente dice di sapere sempre che cosa farai. Tu gli chiedi: «fra un minuto alzerò la mano?». Lui scrive la risposta e te la mostra. Se ha scritto sì, la tieni giù; se ha scritto no, la alzi. Il veggente ha sbagliato, e avrebbe sbagliato anche scrivendo il contrario. Ti è bastato poter **ascoltare la previsione** e fare l'opposto, senza essere più intelligente di lui.
:::

Un programma può fare lo stesso con un giudice, perché un giudice è un programma, e un programma può chiamarne un altro.

L'analogia ha due limiti.

- Una persona potrebbe cambiare idea, o distrarsi. Il programma dispettoso segue tre righe di testo, e il suo comportamento è fissato in anticipo.
- Il veggente può rifiutarsi di mostrare la risposta. Il giudice è una funzione: chiunque abbia il suo testo può chiamarla, anche di nascosto.

## L'esperimento guidato {#esperimento}

::: previsione Decisore con limite di passi
Un programmatore propone questo giudice: esegui il programma per un miliardo di passi; se si è fermato rispondi «si ferma», altrimenti «gira per sempre». Che cosa non va?
( ) Nulla: un miliardo di passi basta sempre.
( ) Può sbagliare quando risponde «si ferma».
(x) Può sbagliare quando risponde «gira per sempre».
( ) È troppo lento per essere utile.
>>> esito
Un conto lunghissimo, per esempio un miliardo e uno di passi, verrebbe dichiarato infinito. Alzare la soglia sposta il problema: i [castori operosi](unit:macchine-di-turing-4) mostrano che programmi cortissimi possono lavorare più di qualunque limite fissato. Quando risponde «si ferma» invece ha ragione, perché l'ha visto.
:::

Mettiamo i programmi in fila: $P_1,P_2,P_3,\dots$. Alla riga $i$, colonna $j$, segniamo se $P_i$ si ferma quando riceve come dato il **testo** di $P_j$. Poi costruiamo un programma $D$ che sulla colonna $j$ fa il contrario di $P_j$.

::: laboratorio limiti
{"vista":"diagonale","righe":["10110010","01011100","11101010","00010111","10010110","01110001","11001101","00101011"],"accesa":"si ferma","spenta":"gira per sempre","nome":"P"}
---
Cambia le caselle come vuoi e prova a rendere $D$ uguale a una riga della tabella. In quale colonna fallisci ogni volta? Dove dovrebbe stare $D$, se la tabella contiene tutti i programmi?
:::

$D$ è diversa da ogni riga, eppure l'elenco conteneva **tutti** i programmi. L'unica via d'uscita è che $D$ manchi dall'elenco perché non è un programma. Qualcosa, nella sua costruzione, è impossibile, e quel qualcosa è il giudice.

## Il formalismo {#formalismo}

::: definizione Problema dell'arresto
Dati un programma $P$ e un ingresso $x$, dire se $P$ si ferma su $x$. Come linguaggio: $H=\{\langle P,x\rangle: P\text{ si ferma su }x\}$.
:::

«Programma» vuol dire [macchina di Turing](unit:macchine-di-turing-1), oppure un testo in un linguaggio di programmazione con memoria senza limite: è lo stesso.

::: legge Indecidibilità dell'arresto (Turing, 1936)
Nessun programma decide $H$: ogni presunto giudice, su almeno un caso, sbaglia oppure non risponde.
:::

::: lettura Il programma dispettoso
{"w":452,"h":160,"items":[{"t":"text","p":[14,86],"s":"x","c":"ax","size":20,"a":"start"},{"t":"arrow","p":[32,80,66,80],"c":"muted","w":2.4},{"t":"poly","pts":[[56,14],[438,14],[438,148],[56,148]],"close":true,"c":"ax","w":2.2,"parte":"d"},{"t":"text","p":[74,38],"s":"D","c":"ax","size":20,"parte":"d"},{"t":"poly","pts":[[72,54],[172,54],[172,106],[72,106]],"close":true,"c":"force","w":2.4,"parte":"g"},{"t":"text","p":[122,86],"s":"G(x, x)","c":"force","size":17,"parte":"g"},{"t":"arrow","p":[176,80,282,46],"c":"force4","w":2.4,"parte":"c"},{"t":"text","p":[222,50],"s":"ferma","c":"force4","size":15,"parte":"c"},{"t":"poly","pts":[[288,28],[426,28],[426,64],[288,64]],"close":true,"c":"force4","w":2.2,"parte":"c"},{"t":"text","p":[357,52],"s":"gira per sempre","c":"force4","size":15,"parte":"c"},{"t":"arrow","p":[176,80,282,114],"c":"force3","w":2.4,"parte":"f"},{"t":"text","p":[222,122],"s":"gira","c":"force3","size":15,"parte":"f"},{"t":"poly","pts":[[288,96],[426,96],[426,132],[288,132]],"close":true,"c":"force3","w":2.2,"parte":"f"},{"t":"text","p":[357,120],"s":"si ferma","c":"force3","size":15,"parte":"f"}]}
---
$$\parte{d}{D(x)}:\quad \text{se }\parte{g}{G(x,x)}=\text{ferma}\;\Rightarrow\;\parte{c}{\text{gira per sempre}};\qquad\text{altrimenti}\;\Rightarrow\;\parte{f}{\text{fermati}}$$

[d] $D$ : riceve il testo $x$ di un programma
[g] $G(x,x)$ : chiede al giudice: il programma $x$ si ferma, se gli do il suo stesso testo?
[c] $\text{gira}$ : il giudice ha detto che si ferma: $D$ fa l'opposto
[f] $\text{fermati}$ : il giudice ha detto che gira: $D$ si ferma
:::

Dare a un programma il proprio testo non ha nulla di strano. Un compilatore può compilare sé stesso, un programma che conta le righe può contare le proprie.

**Che cosa il teorema lascia possibile.** Per moltissimi programmi si può dimostrare che si fermano, o che girano. Il teorema esclude un metodo **unico e automatico** che riesca con tutti. Anche $H$ ha una sentinella: la [macchina universale](unit:macchine-di-turing-3), che esegue e aspetta.

::: approfondimento Christopher Strachey e l'arresto
Nel $1965$ Christopher Strachey, un pioniere dei linguaggi di programmazione, mandò a una rivista una lettera di mezza pagina. Raccontava che nel $1953$ Turing gli aveva spiegato a voce, in una carrozza ferroviaria, perché il giudice è impossibile, più o meno con le tre righe del programma $D$. Strachey, che scriveva già programmi per giocare a dama, le aveva ricostruite a memoria. L'espressione «problema dell'arresto» invece manca negli scritti di Turing, che nel $1936$ parlava di macchine che stampano per sempre: entrò nell'uso negli anni Cinquanta.
:::

## Le dimostrazioni {#dimostrazione}

**Il giudice è impossibile.** Supponiamo che un giudice $G$ esista: riceve due testi, un programma $p$ e un ingresso $x$, si ferma sempre, e risponde «ferma» se e solo se $p$ si ferma su $x$. Scriviamo allora $D$, che riceve un testo $x$:

1. chiama $G(x,x)$ e aspetta la risposta, che arriva di sicuro;
2. se la risposta è «ferma», entra in un ciclo senza fine;
3. se è «gira», si ferma.

$D$ è un programma vero: usa $G$, che esiste per ipotesi, e un ciclo. Ha un testo $d$. Che cosa fa $D$ sul proprio testo $d$?

- Se si ferma, è passato dalla riga $3$: $G(d,d)$ ha detto «gira». Ma $D$ su $d$ si è fermato, e $G$ ha sbagliato.
- Se gira per sempre, è passato dalla riga $2$: $G(d,d)$ ha detto «ferma». Di nuovo $G$ ha sbagliato.

Nei due casi $G$ sbaglia su $(d,d)$, contro l'ipotesi. $\square$

La dimostrazione è **costruttiva**: chi ti porta un giudice ti dà anche, in tre righe, il caso su cui sbaglia.

## Esempi svolti {#esempi}

::: esempio Arresto e congettura di Goldbach
Il programma cerca, fra i numeri pari $4,6,8,\dots$, uno che **non** sia somma di due primi, e si ferma quando lo trova.

**Che cosa vuol dire se si ferma.** Ha trovato un controesempio alla congettura di Goldbach, proposta nel $1742$.

**E se gira per sempre.** La congettura è vera. Finora ha superato quattro miliardi di miliardi senza fermarsi, e quale dei due casi sia resta aperto.

**La morale.** Un giudice risolverebbe in un colpo gran parte delle domande aperte dell'aritmetica. Che sia impossibile stupisce un po' meno.
:::

Il programma prende tre presunti giudici e per ognuno costruisce il suo dispettoso, poi controlla che cosa succede davvero. Il ciclo senza fine è sostituito da un avviso, così si può guardare.

```python Ogni giudice ha il suo dispettoso
def ottimista(p, x):
    return True                                      # secondo lui tutti si fermano

def pessimista(p, x):
    return False

def ispettore(p, x):
    return "while" not in p                          # senza cicli ci si ferma

def dispettoso(giudice):
    testo = f"se {giudice}(x, x) dice che x si ferma, gira per sempre"
    def D(x):
        return "gira per sempre" if giudice(x, x) else "si ferma"
    return D, testo

for giudice in (ottimista, pessimista, ispettore):
    D, d = dispettoso(giudice)
    previsto = "si ferma" if giudice(d, d) else "gira per sempre"
    print(f"{giudice.__name__:11}prevede: {previsto:16}succede: {D(d)}")
>>> uscita
ottimista  prevede: si ferma        succede: gira per sempre
pessimista prevede: gira per sempre succede: si ferma
ispettore  prevede: si ferma        succede: gira per sempre
```

Lo schema funziona con qualunque giudice, anche con uno lungo un milione di righe scritto domani: `dispettoso` lo riceve come argomento e gli sopravvive.

## Gli errori tipici {#errori}

::: errore Indecidibilità estesa al singolo programma
Per `print(1)` lo sappiamo tutti. Il teorema parla di **un** metodo per **tutti** i programmi. Per un programma dato può esserci una dimostrazione, e spesso c'è.
:::

::: errore Indecidibilità attribuita alla memoria finita
Un calcolatore vero ha una quantità finita di stati, e in linea di principio si potrebbe vedere se ne ripete uno. Con $8$ miliardi di byte gli stati sono $2^{64\,000\,000\,000}$: un metodo che ne aspetti la ripetizione è inutile quanto uno impossibile.
:::

::: errore Correzione del decisore su un solo caso
Si può aggiungere al giudice «se ti danno $d$, rispondi il contrario». Ora è un **altro** giudice, con un altro dispettoso, costruito con lo stesso schema.
:::

## Esercizi {#esercizi}

::: esercizio Arresto di tre programmi [base]
Per quali interi $n\ge0$ si fermano: (a) `while n != 0: n = n - 2`; (b) `while n > 0: n = n - 2`; (c) `while n > 0: n = n + 1`? E per $n$ negativo?
>>> soluzione
**(a)** Con $n$ pari arriva a zero e si ferma. Con $n$ dispari passa da $1$ a $-1$ e scende per sempre. Con $n$ negativo gira sempre.
---
**(b)** Si ferma sempre: $n$ diminuisce, e appena è $\le0$ il ciclo finisce.
---
**(c)** Si ferma soltanto se all'inizio $n\le0$.
:::

::: esercizio Controesempio a un decisore con soglia [base]
Per il giudice che esegue mille passi e poi si arrende, scrivi un programma di poche righe su cui sbaglia. Quale delle due risposte è affidabile?
>>> soluzione
**Il programma.** Conta fino a duemila e si ferma: `i = 0`, poi `while i < 2000: i = i + 1`.
---
**La risposta affidabile.** «Si ferma», perché l'ha visto accadere. L'altra vuol dire soltanto «non ancora».
:::

::: esercizio Arresto su ingresso vuoto [medio]
Forse il guaio nasce dal poter scegliere l'ingresso. Dimostra che anche decidere se un programma **senza dati** si ferma è impossibile, mostrando che un giudice per questo caso darebbe un giudice per $H$.
>>> soluzione
**La trasformazione.** Dati $P$ e $x$, si scrive il programma $P_x$: «metti $x$ in una variabile, poi fai ciò che farebbe $P$ su quella variabile». È un testo che si costruisce subito, senza eseguire nulla.
---
**L'equivalenza.** $P_x$, senza dati, si ferma se e solo se $P$ si ferma su $x$.
---
**La conclusione.** Un giudice per i programmi senza dati, applicato a $P_x$, deciderebbe $H$. Impossibile. Il trasporto di un'impossibilità da un problema all'altro si chiama [riduzione](unit:indecidibilita-e-riduzioni-3).
:::

::: esercizio Linguaggi con terminazione garantita [medio]
In un linguaggio L i cicli hanno la forma «ripeti $n$ volte», con $n$ calcolato prima di entrare e intoccabile dentro, e la ricorsione è vietata. Dimostra che ogni programma si ferma. Che cosa si perde?
>>> soluzione
**Si fermano.** Induzione su quanti cicli stanno uno dentro l'altro. Senza cicli un programma è una fila finita di istruzioni. Un ciclo ripete un numero finito di volte un corpo che, per induzione, si ferma.
---
**Il giudice.** Per L il giudice è banale: risponde sempre «si ferma».
---
**Il prezzo.** Alcune funzioni calcolabili restano fuori. Per esempio «esegui il programma numero $n$ di L sull'ingresso $n$ e aggiungi $1$»: se fosse un programma di L, il numero $k$, sul proprio numero darebbe $L_k(k)+1=L_k(k)$. Un linguaggio in cui tutto si ferma non può contenere il proprio interprete.
:::

::: esercizio Decisori parziali [avanzato]
Un giudice prudente $G'$ si ferma sempre e risponde «ferma», «gira» o «non lo so», e quando dice «ferma» o «gira» ha ragione. Dimostra che un programma su cui risponde «non lo so» si può **costruire**, e che quel programma in realtà gira o si ferma, a tua scelta.
>>> soluzione
**Il dispettoso.** $D(x)$: se $G'(x,x)$ dice «ferma» gira per sempre; se dice «gira» si ferma; se dice «non lo so» fa ciò che vogliamo, per esempio si ferma.
---
**Sul proprio testo.** Se $G'(d,d)$ dicesse «ferma» o «gira» avrebbe torto, contro l'ipotesi. Resta «non lo so».
---
**La morale.** $D$ su $d$ allora si ferma, e **noi** lo sappiamo con certezza, mentre $G'$ è costretto a tacere. Ogni metodo corretto è incompleto, e chi lo guarda da fuori vede un caso che gli sfugge. $\square$
:::

## Hai capito? {#domande}

::: domanda Enunciato corretto del teorema
Quale frase riassume il teorema di Turing sull'arresto?
( ) Per ogni programma è impossibile sapere se si ferma. | Per moltissimi si dimostra facilmente.
(x) Nessun programma risponde sempre, e sempre bene, alla domanda «P si ferma su x?». | Su qualche caso ogni programma sbaglia o tace.
( ) I calcolatori di oggi sono troppo lenti per rispondere. | La velocità è estranea alla dimostrazione.
:::

::: domanda Autoriferimento nella dimostrazione
Perché nella dimostrazione $D$ riceve il proprio testo?
( ) Perché un programma può leggere soltanto sé stesso. | Può ricevere qualunque dato.
( ) Perché altrimenti $D$ non si fermerebbe. | $D$ si può eseguire su qualunque testo.
(x) Perché così la previsione del giudice riguarda proprio il programma che la contraddice. | $G(d,d)$ parla di $D$ su $d$, e $D$ su $d$ fa l'opposto.
:::

::: domanda Limite della simulazione
Un giudice esegue $P$ e risponde «si ferma» appena $P$ si ferma. Perché è soltanto una sentinella?
(x) Perché quando $P$ gira per sempre aspetta per sempre anche lui. | Il «no» non arriva mai.
( ) Perché può rispondere «si ferma» per sbaglio. | Quando risponde ha visto l'arresto.
( ) Perché è troppo lento. | Conta che manchi una delle due risposte.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Il problema dell'arresto chiede se un programma si fermerà su un ingresso.
- Un giudice sempre corretto è impossibile: un programma può interrogarlo su sé stesso e fare il contrario.
- Eseguire e aspettare riconosce i «sì»; il «no» resta senza segnale.
- Per singoli programmi una dimostrazione si può cercare, e spesso trovare.
:::

**Prima di questa lezione**: [Macchina universale e tesi di Church-Turing](unit:macchine-di-turing-3), [Cardinalità degli insiemi infiniti](unit:insiemi-e-relazioni-3).

**Dopo questa lezione**: [Argomento diagonale e incompletezza](unit:indecidibilita-e-riduzioni-2).

**Per approfondire**: C. Strachey, *An Impossible Program*, 1965; D. Harel, *Computers Ltd.: What They Really Can't Do*, 2000.
