---
unit: porte-a-un-qubit-1
titolo: La radice di NOT
sottotitolo: Le operazioni che si possono disfare, su un bit e su un qubit
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Radice quadrata della negazione
Cerca un'operazione su un solo bit che, eseguita una volta, faccia qualcosa, e che eseguita due volte di seguito faccia esattamente NOT: lo $0$ diventa $1$ e l'$1$ diventa $0$. Quante ne trovi?
:::

Le funzioni da un bit a un bit sono quattro, e si provano tutte in un minuto. Nessuna funziona. Nemmeno un aiuto dal caso basta: chi lancia una moneta al primo passo ha perso il bit, e al secondo passo nessuna regola lo restituisce.

Su un qubit quell'operazione esiste, si costruisce in laboratorio, ed è una delle istruzioni di base di molti calcolatori quantistici. Si chiama **radice di NOT**. Capire perché esiste significa capire che cosa può fare una porta.

## L'idea in parole {#idea}

::: idea Mezzo giro in due tempi
Un interruttore ha due posizioni, e fra l'una e l'altra non c'è nulla. Una manopola gira. Se passare da $0$ a $1$ vuol dire girarla di mezzo giro, allora la si può girare prima di un quarto, fermarsi, e poi di un altro quarto. Le porte di un qubit sono **giri**: ogni giro si può fare a metà, in tre parti, in mille parti.
:::

Gli stati di un qubit sono i punti di una sfera, con $\ket0$ al polo nord e $\ket1$ al polo sud. Una porta prende la sfera intera e la gira attorno a un asse, senza deformarla. NOT, che qui si chiama $X$, è mezzo giro attorno all'asse orizzontale $x$.

L'analogia ha due limiti.

- Una manopola si guarda, e si vede a che punto è arrivata. Leggere un qubit a metà del giro lo porta su uno dei due poli, a caso.
- Una manopola gira attorno al suo perno. Una sfera ha infiniti assi, e ognuno dà porte diverse.

## L'esperimento guidato {#esperimento}

Nel laboratorio la porta è $\sqrt X$, un quarto di giro attorno a $x$. Si parte da $\ket0$.

::: previsione Composizione di due radici
Dopo la prima $\sqrt X$ una lettura darebbe $0$ o $1$ con probabilità $\tfrac12$. Si applica la seconda $\sqrt X$ senza leggere. Che cosa si trova adesso?
( ) Ancora metà e metà: il caso si aggiunge al caso.
( ) $0$ tre volte su quattro.
(x) $1$, sempre.
( ) $0$, sempre: la seconda disfa la prima.
>>> esito
Il punto è sceso dal polo nord all'equatore, e il secondo quarto di giro lo porta al polo sud. Per disfare la prima servirebbe un quarto di giro nel verso opposto. Ciò che a metà strada sembrava caso era uno stato preciso, che una lettura avrebbe distrutto.
:::

::: laboratorio giri
{"vista":"porta","porta":"SX","stato":[0,0]}
---
Applica la porta due volte, poi altre due: dopo quante sei tornato alla partenza? Ricomincia e alterna $\sqrt X$ e $Z$: la strada cambia? Infine prova $H$ due volte.
:::

Quattro quarti di giro riportano al punto di partenza. Con $Z$ in mezzo il conto cambia, perché la sfera gira prima attorno a un asse e poi attorno a un altro. Una fila di porte è una fila di giri, e l'ordine conta.

## Il formalismo {#formalismo}

Cominciamo dal bit. Le quattro funzioni si dividono in due gruppi.

| Funzione | $0\to$ | $1\to$ | Si può disfare? |
|---|---|---|---|
| niente | $0$ | $1$ | sì |
| NOT | $1$ | $0$ | sì |
| scrivi $0$ | $0$ | $0$ | no |
| scrivi $1$ | $1$ | $1$ | no |

Le ultime due cancellano: chi vede il risultato ignora da dove si è partiti. Un calcolatore quantistico, finché calcola, usa soltanto operazioni che si possono disfare, dette **reversibili**. Su un bit ne restano due.

::: definizione Porta a un qubit
Una **porta** $U$ trasforma ogni stato in uno stato, e rispetta tre condizioni. È **lineare**: $U(\alpha\ket0+\beta\ket1)=\alpha\,U\ket0+\beta\,U\ket1$. Conserva la lunghezza dei vettori, e quindi il totale delle probabilità. Si può disfare: esiste una porta $U^\dagger$ tale che $U^\dagger U=I$.
:::

La linearità ha una conseguenza pratica: basta sapere dove vanno $\ket0$ e $\ket1$ per sapere dove va ogni altro stato. Le due risposte, scritte in colonna, formano la matrice della porta.

::: lettura Le colonne dicono dove si arriva
{"w":420,"h":222,"items":[{"t":"arrow","p":[84,60,294,60],"c":"force","w":2.6,"parte":"u"},{"t":"arrow","p":[84,60,294,188],"c":"force","w":2.6,"parte":"u"},{"t":"arrow","p":[84,188,294,60],"c":"accent","w":2.6,"parte":"d"},{"t":"arrow","p":[84,188,294,188],"c":"accent","w":2.6,"parte":"d"},{"t":"text","p":[180,50],"s":"(1+i)/2","size":14.5,"c":"force","parte":"u"},{"t":"text","p":[114,117],"s":"(1−i)/2","size":14.5,"c":"force","parte":"u"},{"t":"text","p":[114,143],"s":"(1−i)/2","size":14.5,"c":"accent","parte":"d"},{"t":"text","p":[180,210],"s":"(1+i)/2","size":14.5,"c":"accent","parte":"d"},{"t":"text","p":[58,66],"s":"|0⟩","size":21,"c":"force","parte":"u"},{"t":"text","p":[58,194],"s":"|1⟩","size":21,"c":"accent","parte":"d"},{"t":"text","p":[58,22],"s":"partenza","size":14,"c":"muted"},{"t":"text","p":[322,22],"s":"arrivo","size":14,"c":"muted"},{"t":"text","p":[322,66],"s":"|0⟩","size":21,"c":"ax"},{"t":"text","p":[388,66],"s":"50%","size":15,"c":"force2","parte":"q"},{"t":"text","p":[322,194],"s":"|1⟩","size":21,"c":"ax"},{"t":"text","p":[388,194],"s":"50%","size":15,"c":"force2","parte":"q"}]}
---
$$\sqrt X=\frac12\begin{pmatrix}\parte{u}{1+i}&\parte{d}{1-i}\\\parte{u}{1-i}&\parte{d}{1+i}\end{pmatrix}$$

[u] $\sqrt X\ket0$ : la prima colonna, cioè lo stato in cui si trova chi è partito da $\ket0$
[d] $\sqrt X\ket1$ : la seconda colonna, per chi è partito da $\ket1$
[q] $\tfrac12$ : ogni numero della matrice ha modulo $\tfrac1{\sqrt2}$, quindi ogni lettura è metà e metà
:::

Moltiplicando la matrice per se stessa si trova $\begin{pmatrix}0&1\\1&0\end{pmatrix}=X$. Per esempio, il primo numero è $\tfrac14\bigl[(1+i)^2+(1-i)^2\bigr]=\tfrac14(2i-2i)=0$. Le due strade che riportano a $\ket0$ hanno ampiezze opposte e si cancellano. È l'interferenza della [doppia fenditura](unit:doppia-fenditura-e-ampiezze-2), dentro una porta.

Ecco le porte che si incontrano più spesso, lette come giri della [sfera](unit:qubit-2).

| Porta | Asse | Angolo | Due volte di seguito |
|---|---|---|---|
| $X$ | $x$ | $180°$ | niente |
| $\sqrt X$ | $x$ | $90°$ | $X$ |
| $Z$ | $z$ | $180°$ | niente |
| $S$ | $z$ | $90°$ | $Z$ |
| $T$ | $z$ | $45°$ | $S$ |
| $H$ | fra $x$ e $z$ | $180°$ | niente |

$S$ è una radice di $Z$, e $T$ una radice di $S$. Sul bit classico queste porte sembrano inutili: lasciano $0$ e $1$ dove sono. Sull'equatore spostano ogni punto, e da lì nasce il loro effetto.

::: approfondimento Insieme delle porte native
Una macchina offre poche porte vere, e le altre si ottengono componendole. In molti processori a circuiti superconduttori le porte a un qubit sono $\sqrt X$, $X$ e i giri attorno a $z$ di un angolo qualunque. $\sqrt X$ è un impulso di microonde di una certa durata e altezza; $X$ è lo stesso impulso, alto il doppio. Perché bastino queste tre lo spiega la [terza lezione](unit:porte-a-un-qubit-3).
:::

## Le dimostrazioni {#dimostrazione}

**Su un bit la radice di NOT manca, anche con l'aiuto del caso.** Una macchina che usa monete si descrive con due numeri: $a$, la probabilità di lasciare $0$ a $0$, e $b$, la probabilità di lasciare $1$ a $1$. La sua tabella è

$$M=\begin{pmatrix}a&1-b\\1-a&b\end{pmatrix}.$$

Dopo due passi chi parte da $0$ si trova in $0$ con probabilità $a^2+(1-b)(1-a)$. Sono due termini positivi o nulli, e la loro somma deve essere zero. Il primo dà $a=0$, il secondo diventa allora $1-b=0$, cioè $b=1$. Con questi valori la macchina porta tutto in $1$ e ci resta: chi parte da $1$ è ancora in $1$. Quindi $M^2$ è diversa da NOT. $\square$

**Dove cede la dimostrazione per un qubit.** Lo stesso conto con le ampiezze dà $u_{00}^2+u_{01}u_{10}=0$. Le ampiezze hanno un segno, anzi una fase, e la somma può annullarsi senza che si annullino i termini. Il caso ha soltanto probabilità positive, e per questo può sommarsi e mai cancellarsi.

**Ogni porta ha una radice.** Una porta è un giro di un certo angolo attorno a un asse. Il giro di metà angolo attorno allo stesso asse, ripetuto due volte, dà la porta. Lo stesso vale per la terza parte dell'angolo, e per qualunque altra. $\square$

## Esempi svolti {#esempi}

::: esempio Stato intermedio e fasi
Calcola lo stato $\sqrt X\ket0$, le probabilità di una lettura e il punto della sfera.

**La colonna.** $\sqrt X\ket0=\tfrac{1+i}2\ket0+\tfrac{1-i}2\ket1$.

**Le probabilità.** $\bigl|\tfrac{1+i}2\bigr|^2=\tfrac{1+1}4=\tfrac12$, e lo stesso per l'altra.

**Il punto.** La fase di $1+i$ è $45°$, quella di $1-i$ è $-45°$. La fase relativa è $-90°$: lo stato è $\ket{-i}$, sull'equatore dalla parte opposta a $\ket i$.

**La lettura.** Uno stato con tutte e due le probabilità uguali a $\tfrac12$ ha comunque una posizione precisa. La seconda porta parte da quella posizione.
:::

::: esempio Confronto con un processo casuale
Due laboratori lavorano su un bit a $0$. Il primo applica due volte $\sqrt X$. Il secondo, due volte, lancia una moneta e scrive l'esito al posto del bit. Confronta le letture.

**Dopo un passo.** Entrambi trovano $1$ nel $50\%$ dei casi. Da questi dati nessuno li distingue.

**Dopo due passi.** Il primo trova $1$ nel $100\%$ dei casi, il secondo ancora nel $50\%$.

**La lettura.** Per riconoscere una porta da una moneta serve un secondo passo. Una statistica raccolta in una sola posizione lascia ignoto ciò che è successo prima.
:::

::: esempio Coniugazione di $X$ con $H$
Si applica $H$, poi $X$, poi ancora $H$. Quale porta si ottiene?

**Con la sfera.** $H$ è mezzo giro attorno alla direzione a metà fra $x$ e $z$, e scambia questi due assi. Il giro attorno a $x$, visto dopo lo scambio, è un giro attorno a $z$.

**Con le matrici.** $\tfrac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}0&1\\1&0\end{pmatrix}\begin{pmatrix}1&1\\1&-1\end{pmatrix}=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$.

**La lettura.** $HXH=Z$, e allo stesso modo $HZH=X$. Chi ha $H$ e una sola delle due possiede anche l'altra.
:::

```python Una porta e una moneta, passo dopo passo
radice = [[(1 + 1j) / 2, (1 - 1j) / 2], [(1 - 1j) / 2, (1 + 1j) / 2]]
moneta = [[0.5, 0.5], [0.5, 0.5]]

def applica(m, v):
    return [m[0][0] * v[0] + m[0][1] * v[1], m[1][0] * v[0] + m[1][1] * v[1]]

stato, quote = [1, 0], [1, 0]
print("passi  porta  moneta")
for k in range(5):
    print(f"{k:5} {abs(stato[1]) ** 2:6.2f} {quote[1]:7.2f}")
    stato = applica(radice, stato)
    quote = applica(moneta, quote)
>>> uscita
passi  porta  moneta
    0   0.00    0.00
    1   0.50    0.50
    2   1.00    0.50
    3   0.50    0.50
    4   0.00    0.50
```

La colonna «porta» è la probabilità di leggere $1$: sale, arriva a $1$, ridiscende. La colonna «moneta» si ferma a metà per sempre. Il programma usa la stessa funzione per entrambe; cambia ciò che si moltiplica, ampiezze da una parte e probabilità dall'altra.

## Gli errori tipici {#errori}

::: errore Radice di $X$ scambiata per casualità
Dopo una $\sqrt X$ la lettura è a caso, e viene spontaneo dire che la porta ha reso casuale il bit. Se fosse così la seconda porta troverebbe un bit già estratto a sorte, e il risultato resterebbe casuale. Il caso entra con la lettura.
:::

::: errore Azzeramento cercato fra le porte
Portare a $\ket0$ qualunque stato cancella la partenza, e nessun giro può farlo: due punti diversi della sfera restano diversi. Le macchine rimettono a zero un qubit misurandolo, e girandolo se l'esito è $1$.
:::

::: errore Porte di fase ritenute inutili
Chi prova $Z$ su $\ket0$ e su $\ket1$ conclude che non fa nulla di visibile. Su $\ket+$ la stessa porta produce $\ket-$, che è lo stato opposto. Una porta si giudica su tutta la sfera.
:::

## Esercizi {#esercizi}

::: esercizio Funzioni reversibili su due bit [base]
Una funzione trasforma due bit in due bit. Quante funzioni di questo tipo esistono? Quante si possono disfare?
>>> soluzione
**Tutte.** Le configurazioni di partenza sono $4$, e per ognuna l'arrivo si sceglie fra $4$: $4^4=256$.
---
**Le reversibili.** Due partenze diverse devono arrivare in posti diversi: si tratta di riordinare quattro oggetti, e i modi sono $4!=24$.
:::

::: esercizio Tre radici consecutive [base]
Si applica $\sqrt X$ tre volte a $\ket0$. Qual è la probabilità di leggere $1$? Quante altre volte bisogna applicarla per tornare a $\ket0$?
>>> soluzione
**Il punto.** Tre quarti di giro: il punto è di nuovo sull'equatore, e la probabilità è $\tfrac12$.
---
**Il ritorno.** Manca un quarto di giro: una volta sola. Tre applicazioni di $\sqrt X$ disfano quindi una $\sqrt X$.
:::

::: esercizio Radice cubica della negazione [medio]
Costruisci una porta che, applicata tre volte, dia $X$. Partendo da $\ket0$, qual è la probabilità di leggere $1$ dopo una, due e tre applicazioni?
>>> soluzione
**La porta.** Un giro di $60°$ attorno a $x$.
---
**Le probabilità.** Dopo un giro di angolo $\theta$ dal polo nord la probabilità di leggere $1$ è $\sin^2\tfrac\theta2$. Con $60°$, $120°$ e $180°$ si ha $25\%$, $75\%$ e $100\%$.
---
**L'osservazione.** La probabilità cresce in modo irregolare, l'angolo in modo uniforme. Chi guarda le sole probabilità perde la regolarità del movimento.
:::

::: esercizio Discriminazione fra $Z$ e identità [medio]
Una scatola contiene $Z$, oppure la porta che non fa nulla. Puoi usare la scatola una volta sola, e mettere altre porte prima e dopo. Come scopri con certezza che cosa contiene?
>>> soluzione
**L'idea.** Su $\ket0$ e $\ket1$ le due porte si comportano allo stesso modo. Serve uno stato dell'equatore.
---
**Il circuito.** $H$, la scatola, $H$, e poi si legge. Se la scatola non fa nulla si ha $HH=I$, e si legge $0$. Se contiene $Z$ si ha $HZH=X$, e si legge $1$.
:::

::: esercizio Numero delle radici di $X$ [avanzato]
Le porte sono giri della sfera, e la fase comune non conta. Quanti giri, ripetuti due volte, danno mezzo giro attorno a $x$? E quanti, ripetuti due volte, riportano tutto al suo posto?
>>> soluzione
**L'asse.** Un giro ripetuto conserva il proprio asse. Se il doppio gira attorno a $x$, anche il giro di partenza gira attorno a $x$.
---
**L'angolo.** Il doppio dell'angolo deve valere $180°$, oppure $180°+360°$. Gli angoli sono $90°$ e $270°$, cioè un quarto di giro nei due versi: due radici.
---
**Il secondo caso.** Il doppio dell'angolo deve essere $360°$: ogni mezzo giro va bene, attorno a qualunque asse. Sono infiniti, e fra loro ci sono $X$, $Z$ e $H$.
:::

## Hai capito? {#domande}

::: domanda Ordine della radice di $X$
Si applica $\sqrt X$ quattro volte di seguito a $\ket1$, senza leggere nel mezzo. Che cosa dà la lettura finale?
(x) $1$, sempre. | Quattro quarti di giro riportano ogni punto al suo posto.
( ) $0$ o $1$ con probabilità uguali. | Succede dopo un numero dispari di porte.
( ) $0$, sempre. | Servirebbe mezzo giro, cioè due porte oppure sei.
:::

::: domanda Operazioni non unitarie
Quale di queste operazioni non può essere una porta?
(x) Quella che porta sia $\ket0$ sia $\ket1$ in $\ket+$. | Due stati opposti finirebbero nello stesso punto, e nessun giro lo fa.
( ) Quella che gira la sfera di un angolo di $1°$ attorno a $z$. | Un giro piccolo è una porta come le altre.
( ) Quella che scambia $\ket+$ e $\ket-$ e lascia fermo $\ket0$. | È $Z$, mezzo giro attorno all'asse verticale.
:::

::: domanda Ampiezze complesse e radici di porte
Che cosa permette a $\sqrt X$ di esistere su un qubit, quando nessuna macchina con le monete può imitarla?
( ) Il qubit è più veloce della moneta. | Il tempo di esecuzione non entra nel ragionamento.
(x) Le ampiezze di due strade possono avere segni opposti e cancellarsi. | Le probabilità sono positive, e sommandosi crescono soltanto.
( ) Il qubit contiene insieme $0$ e $1$ con le loro probabilità. | Anche la moneta coperta ha due probabilità, e la radice le manca.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Finché calcola, un calcolatore quantistico usa operazioni che si possono disfare.
- Una porta a un qubit è un giro della sfera: ha un asse e un angolo.
- La matrice di una porta ha come colonne gli stati in cui finiscono $\ket0$ e $\ket1$.
- Ogni giro si può dividere: $\sqrt X$ due volte fa $X$, $T$ due volte fa $S$, $S$ due volte fa $Z$.
- Le probabilità si sommano soltanto. Le ampiezze si possono anche cancellare, e questa è la differenza.
:::

**Prima di questa lezione**: [Sfera di Bloch](unit:qubit-2); [La porta di misura](unit:misura-e-regola-di-born-1), per la differenza fra porte e misure.

**Dopo questa lezione**: [Porte come rotazioni della sfera](unit:porte-a-un-qubit-2).

**Per approfondire**: N. D. Mermin, *Quantum Computer Science*, sezioni 1.3 e 1.6; D. Deutsch, A. Ekert, R. Lupacchini, «Machines, Logic and Quantum Physics», 2000.
