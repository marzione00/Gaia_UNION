---
unit: qubit-2
titolo: Sfera di Bloch
sottotitolo: Vettori, fasi e due angoli per descrivere ogni qubit
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Parametri reali di uno stato
Lo stato di un qubit è $\alpha\ket{0}+\beta\ket{1}$, con $\alpha$ e $\beta$ complessi. Un numero complesso ha una parte reale e una immaginaria, quindi in tutto servono quattro numeri reali. Quanti di questi si possono davvero ricavare da esperimenti? E come si disegna l'insieme di tutti gli stati?
:::

Uno dei quattro è fissato dalla condizione $|\alpha|^2+|\beta|^2=1$. Un altro, come vedremo, è del tutto invisibile: moltiplicare entrambe le ampiezze per la stessa fase lascia uguali tutti i risultati di tutte le misure. Ne restano due.

Due numeri che variano con continuità descrivono una superficie, e in questo caso la superficie è una sfera. Ogni stato di un qubit è un punto della sfera, ogni punto è uno stato. L'immagine, chiamata **sfera di Bloch**, trasforma domande algebriche in domande di geometria. Questa lezione spiega come si costruisce e come si legge.

## L'idea in parole {#idea}

::: idea Una latitudine e una longitudine
Di uno stato contano due cose: **quanto** pesa $\ket{0}$ rispetto a $\ket{1}$, e **quale fase** separa le due ampiezze. La prima si rappresenta con l'altezza sulla sfera, da $\ket{0}$ al polo nord fino a $\ket{1}$ al polo sud. La seconda si rappresenta con il giro attorno all'asse verticale.
:::

Il confronto con il globo terrestre è immediato. Un luogo si individua con la latitudine e la longitudine. Ai poli la longitudine perde significato, e lo stesso accade qui: nello stato $\ket{0}$ l'ampiezza di $\ket{1}$ è zero, e la fase di un numero nullo è priva di senso.

L'analogia ha due limiti.

- Sul globo il polo nord e il polo sud sono due luoghi fra tanti, lontani mezzo giro. Sulla sfera di Bloch due punti opposti rappresentano stati **ortogonali**, cioè perfettamente distinguibili con una misura. Un angolo di $180°$ sulla sfera corrisponde a un angolo di $90°$ fra i vettori.
- Il globo si trova nello spazio. La sfera di Bloch è una mappa: i suoi assi $x$, $y$, $z$ indicano tipi di misura. Per un atomo o per un circuito superconduttore hanno poco a che fare con le direzioni del laboratorio; per lo spin di un elettrone le due cose coincidono, e questo caso fortunato alimenta l'equivoco.

## L'esperimento guidato {#esperimento}

Nel laboratorio il cursore $\theta$ muove lo stato dal polo nord al polo sud, il cursore $\varphi$ lo fa girare attorno all'asse verticale. Le barre mostrano le probabilità di tre misure diverse.

::: previsione Stati con esiti equiprobabili
Quanti stati diversi danno $0$ e $1$ con la stessa probabilità, quando si misura lungo $z$?
( ) Nessuno: il qubit è sempre più vicino a uno dei due.
( ) Uno.
( ) Due, quelli con il segno più e con il segno meno.
(x) Infiniti.
>>> esito
Sono tutti i punti dell'equatore. Hanno $\theta=90°$ e una fase $\varphi$ qualunque. Gli stati $\ket{+}$ e $\ket{-}$, con $\varphi=0°$ e $\varphi=180°$, sono due di questi; $\ket{i}$ e $\ket{-i}$, con $\varphi=90°$ e $270°$, altri due. La misura lungo $z$ li confonde tutti, mentre le barre delle misure lungo $x$ e lungo $y$ cambiano.
:::

::: laboratorio bloch
{"theta":90,"phi":0}
---
Tieni $\theta$ a $90°$ e muovi $\varphi$ di un giro intero: quali barre cambiano? Poi parti da $\theta=0°$ e muovi $\varphi$: perché il punto resta fermo?
:::

## Il formalismo {#formalismo}

La notazione dei ket, introdotta da Paul Dirac, è un modo compatto di scrivere vettori. Tre simboli bastano per tutta la lezione.

| Simbolo | Si legge | È | Con le ampiezze |
|---|---|---|---|
| $\ket{\psi}$ | ket psi | un vettore colonna | $\begin{pmatrix}\alpha\\\beta\end{pmatrix}$ |
| $\bra{\psi}$ | bra psi | la riga coniugata | $\begin{pmatrix}\bar\alpha&\bar\beta\end{pmatrix}$ |
| $\braket{\chi}{\psi}$ | prodotto interno | un numero complesso | $\bar\gamma\,\alpha+\bar\delta\,\beta$ |

La barra indica il numero complesso coniugato, in cui la parte immaginaria cambia segno; $\gamma$ e $\delta$ sono le ampiezze di $\ket{\chi}$. La condizione sulle probabilità si scrive $\braket{\psi}{\psi}=1$. Due stati sono **ortogonali** quando $\braket{\chi}{\psi}=0$, come $\ket{0}$ e $\ket{1}$.

Le probabilità hanno una scrittura semplice: la probabilità di trovare il risultato associato allo stato $\ket{b}$ è $|\braket{b}{\psi}|^2$. Con $\ket{b}=\ket{0}$ si ritrova $|\alpha|^2$.

::: definizione Fase globale e fase relativa
Se si moltiplica tutto lo stato per $e^{i\gamma}$, si ottiene $e^{i\gamma}\alpha\ket{0}+e^{i\gamma}\beta\ket{1}$. Il fattore comune si chiama **fase globale**, e i due vettori descrivono lo stesso stato fisico. La differenza fra la fase di $\beta$ e quella di $\alpha$ si chiama **fase relativa**, ed è osservabile.
:::

Eliminata la fase globale, ogni stato assume una forma che contiene due angoli soltanto.

::: lettura Lo stato sulla sfera
{"w":400,"h":304,"items":[{"t":"circle","p":[200,152,116],"c":"body"},{"t":"poly","pts":[[153.8,179.3],[168.0,180.7],[182.9,181.5],[198.0,181.8],[213.1,181.6],[228.1,180.9],[242.5,179.7],[256.3,178.1],[269.0,176.0],[280.6,173.4],[290.8,170.6],[299.4,167.4],[306.4,163.9],[311.5,160.2],[314.7,156.4],[316.0,152.5],[315.3,148.6],[312.6,144.8],[307.9,141.1],[301.4,137.5],[293.2,134.3],[283.4,131.3],[272.2,128.7],[259.7,126.4],[246.2,124.7],[232.0,123.3],[217.1,122.5],[202.0,122.2],[186.9,122.4],[171.9,123.1],[157.5,124.3],[143.7,125.9],[131.0,128.0],[119.4,130.6],[109.2,133.4],[100.6,136.6],[93.6,140.1],[88.5,143.8],[85.3,147.6],[84.0,151.5],[84.7,155.4],[87.4,159.2],[92.1,162.9],[98.6,166.5],[106.8,169.7],[116.6,172.7],[127.8,175.3],[140.3,177.6],[153.8,179.3]],"c":"muted","w":1},{"t":"poly","pts":[[200.0,39.9],[194.0,44.4],[188.0,50.8],[182.3,58.9],[176.9,68.6],[171.9,79.7],[167.3,92.1],[163.3,105.5],[160.0,119.6],[157.3,134.4],[155.3,149.4],[154.2,164.5],[153.8,179.3],[154.2,193.7],[155.3,207.4],[157.3,220.2],[160.0,231.7],[163.3,241.9],[167.3,250.6],[171.9,257.6],[176.9,262.8],[182.3,266.0],[188.0,267.4],[194.0,266.7],[200.0,264.1],[206.0,259.6],[212.0,253.2],[217.7,245.1],[223.1,235.4],[228.1,224.3],[232.7,211.9],[236.7,198.5],[240.0,184.4],[242.7,169.6],[244.7,154.6],[245.8,139.5],[246.2,124.7],[245.8,110.3],[244.7,96.6],[242.7,83.8],[240.0,72.3],[236.7,62.1],[232.7,53.4],[228.1,46.4],[223.1,41.2],[217.7,38.0],[212.0,36.6],[206.0,37.3],[200.0,39.9]],"c":"muted","w":1},{"t":"line","p":[200,152,200.0,39.9],"c":"muted","w":1,"dash":true},{"t":"text","p":[200.0,25.8],"s":"|0⟩","size":16,"c":"ax"},{"t":"line","p":[200,152,200.0,264.1],"c":"muted","w":1,"dash":true},{"t":"text","p":[200.0,288.2],"s":"|1⟩","size":16,"c":"ax"},{"t":"line","p":[200,152,153.8,179.3],"c":"muted","w":1,"dash":true},{"t":"text","p":[137.1,194.2],"s":"|+⟩","size":16,"c":"ax"},{"t":"line","p":[200,152,246.2,124.7],"c":"muted","w":1,"dash":true},{"t":"text","p":[262.0,120.4],"s":"|−⟩","size":16,"c":"ax"},{"t":"line","p":[200,152,306.4,163.9],"c":"muted","w":1,"dash":true},{"t":"text","p":[327.7,171.3],"s":"|i⟩","size":16,"c":"ax"},{"t":"line","p":[200,152,93.6,140.1],"c":"muted","w":1,"dash":true},{"t":"text","p":[66.0,142.0],"s":"|−i⟩","size":16,"c":"ax"},{"t":"line","p":[200,152,250.3,170.8],"c":"muted","w":1.4,"dash":true},{"t":"line","p":[250.3,170.8,250.3,98.8],"c":"muted","w":1.4,"dash":true},{"t":"poly","pts":[[200.0,107.2],[201.3,107.7],[202.5,108.3],[203.8,109.1],[205.1,109.9],[206.3,110.8],[207.5,111.9],[208.8,113.0],[209.9,114.2],[211.1,115.5],[212.3,116.9],[213.4,118.4],[214.4,119.9],[215.5,121.6],[216.5,123.3],[217.5,125.0],[218.4,126.9],[219.3,128.8],[220.1,130.7]],"c":"accent","w":2.4,"parte":"t"},{"t":"text","p":[216.7,107.7],"s":"θ","size":19,"i":true,"c":"accent","parte":"t"},{"t":"poly","pts":[[181.5,162.9],[183.9,163.2],[186.4,163.4],[188.9,163.6],[191.5,163.7],[194.0,163.8],[196.6,163.9],[199.2,163.9],[201.9,163.9],[204.5,163.9],[207.0,163.8],[209.6,163.7],[212.1,163.5],[214.6,163.3],[217.1,163.1],[219.5,162.8],[221.8,162.5],[224.1,162.2],[226.3,161.8]],"c":"force3","w":2.4,"parte":"f"},{"t":"text","p":[206.9,178.4],"s":"φ","size":19,"i":true,"c":"force3","parte":"f"},{"t":"arrow","p":[200,152,250.3,98.8],"c":"force","w":3.4,"parte":"v"},{"t":"text","p":[270.3,90.8],"s":"|ψ⟩","size":19,"c":"force","parte":"v"}]}
---
$$\parte{v}{\ket{\psi}}=\cos\parte{t}{\tfrac{\theta}{2}}\,\ket{0}+e^{i\parte{f}{\varphi}}\sin\parte{t}{\tfrac{\theta}{2}}\,\ket{1}$$

Il punto corrispondente ha coordinate $(\sin\theta\cos\varphi,\;\sin\theta\sin\varphi,\;\cos\theta)$.
[v] $\ket{\psi}$ : lo stato, un punto della superficie
[t] $\theta$ : l'angolo dal polo nord, fra $0$ e $\pi$; nelle ampiezze compare dimezzato
[f] $\varphi$ : la fase relativa, che è l'angolo attorno all'asse verticale, fra $0$ e $2\pi$
:::

L'altezza del punto dice le probabilità lungo $z$: $\cos\theta=|\alpha|^2-|\beta|^2$. Sei stati meritano un nome.

| Stato | Ampiezze | $\theta$ | $\varphi$ | Punto |
|---|---|---|---|---|
| $\ket{0}$ | $1,\;0$ | $0°$ | indifferente | $(0,0,1)$ |
| $\ket{1}$ | $0,\;1$ | $180°$ | indifferente | $(0,0,-1)$ |
| $\ket{+}$ | $\tfrac{1}{\sqrt2},\;\tfrac{1}{\sqrt2}$ | $90°$ | $0°$ | $(1,0,0)$ |
| $\ket{-}$ | $\tfrac{1}{\sqrt2},\;-\tfrac{1}{\sqrt2}$ | $90°$ | $180°$ | $(-1,0,0)$ |
| $\ket{i}$ | $\tfrac{1}{\sqrt2},\;\tfrac{i}{\sqrt2}$ | $90°$ | $90°$ | $(0,1,0)$ |
| $\ket{-i}$ | $\tfrac{1}{\sqrt2},\;-\tfrac{i}{\sqrt2}$ | $90°$ | $270°$ | $(0,-1,0)$ |

Le tre coordinate hanno anch'esse un significato diretto. Ciascuna è la differenza fra le probabilità dei due risultati di una misura: $z$ vale la probabilità di $\ket{0}$ meno quella di $\ket{1}$, $x$ la probabilità di $\ket{+}$ meno quella di $\ket{-}$, $y$ la probabilità di $\ket{i}$ meno quella di $\ket{-i}$. Una coordinata uguale a $1$ indica un risultato sicuro, una coordinata nulla indica incertezza completa. Poiché il punto sta su una sfera di raggio $1$, vale $x^2+y^2+z^2=1$: se una coordinata è $1$, le altre due sono zero. Uno stato che risponde con certezza a una delle tre domande è del tutto indeciso sulle altre due.

**Le porte che cambiano le fasi.** La porta $P(\varphi)$ ha una matrice diagonale:

$$P(\varphi)=\begin{pmatrix}1&0\\0&e^{i\varphi}\end{pmatrix},\qquad Z=P(\pi),\quad S=P(\tfrac{\pi}{2}),\quad T=P(\tfrac{\pi}{4}).$$

I suoi autovettori sono $\ket{0}$ e $\ket{1}$, con autovalori $1$ ed $e^{i\varphi}$. Sulla sfera i due poli restano fermi e tutto il resto ruota di $\varphi$ attorno all'asse che li unisce. È la situazione dell'autovalore complesso di una rotazione, vista nella stazione sugli [autovalori](unit:autovalori-2).

## La dimostrazione {#dimostrazione}

::: legge Rappresentazione sulla sfera di Bloch
La fase globale è inosservabile. A meno di essa ogni stato di un qubit si scrive $\cos\tfrac{\theta}{2}\ket{0}+e^{i\varphi}\sin\tfrac{\theta}{2}\ket{1}$, con $0\le\theta\le\pi$ e $0\le\varphi<2\pi$. Gli angoli sono unici, tranne $\varphi$ ai due poli.
:::

**Dimostrazione.** *La fase globale.* Per ogni risultato $\ket{b}$ di ogni misura possibile,

$$|\braket{b}{e^{i\gamma}\psi}|^2=|e^{i\gamma}|^2\,|\braket{b}{\psi}|^2=|\braket{b}{\psi}|^2,$$

perché $e^{i\gamma}$ ha modulo $1$. Nessuna misura distingue i due vettori.

*La forma.* Scriviamo $\alpha=|\alpha|e^{ia}$ e $\beta=|\beta|e^{ib}$, e moltiplichiamo tutto per $e^{-ia}$. Lo stato diventa $|\alpha|\ket{0}+|\beta|e^{i(b-a)}\ket{1}$. I numeri $|\alpha|$ e $|\beta|$ sono compresi fra $0$ e $1$ e la somma dei loro quadrati è $1$. Esiste quindi un solo angolo $\tfrac{\theta}{2}$ fra $0$ e $\tfrac{\pi}{2}$ con $\cos\tfrac{\theta}{2}=|\alpha|$ e $\sin\tfrac{\theta}{2}=|\beta|$. Poniamo $\varphi=b-a$, riportato fra $0$ e $2\pi$.

*L'unicità.* L'angolo $\theta$ è determinato da $|\alpha|$. Se entrambe le ampiezze sono diverse da zero, anche $\varphi$ è determinato. Se una delle due è nulla, siamo in un polo, dove $\varphi$ è indifferente. $\square$

Il ragionamento conferma il conto iniziale: di quattro numeri reali uno è fissato dalla normalizzazione, uno è la fase globale, due sono gli angoli.

L'intervallo di $\tfrac{\theta}{2}$ spiega il dimezzamento: per percorrere tutti gli stati basta un quarto di giro nel piano delle ampiezze, che sulla sfera diventa mezzo giro, dal polo nord al polo sud.

::: approfondimento Gradi di libertà di due qubit
La sfera descrive **un** qubit. Uno stato di due qubit ha quattro ampiezze complesse, cioè otto numeri reali; tolti la normalizzazione e la fase globale ne restano sei. Due sfere con due angoli ciascuna ne fornirebbero quattro soltanto. I due numeri mancanti descrivono il legame fra i qubit, chiamato **intreccio**, che nessuna coppia di punti può rappresentare.

Con $n$ qubit i numeri reali indipendenti sono $2\cdot 2^n-2$. Per dieci qubit sono $2046$, per cinquanta oltre due milioni di miliardi. L'immagine della sfera va quindi usata per ciò che è: una rappresentazione completa di un qubit isolato, e un punto di partenza per capire le porte che agiscono su un qubit alla volta.
:::

## Esempi svolti {#esempi}

::: esempio Coordinate sulla sfera dalle ampiezze
Trovare il punto della sfera per lo stato $\ket{\psi}=\tfrac{1}{\sqrt2}\ket{0}+\tfrac{1+i}{2}\ket{1}$.

**Il controllo.** $|\alpha|^2=\tfrac12$ e $|\beta|^2=\tfrac{1+1}{4}=\tfrac12$. La somma è $1$.

**L'angolo $\theta$.** $\cos\tfrac{\theta}{2}=\tfrac{1}{\sqrt2}$, quindi $\tfrac{\theta}{2}=45°$ e $\theta=90°$: il punto è sull'equatore.

**L'angolo $\varphi$.** $\alpha$ è già reale e positivo. La fase di $1+i$ è $45°$, quindi $\varphi=45°$.

**Il punto.** $\left(\tfrac{1}{\sqrt2},\tfrac{1}{\sqrt2},0\right)$, a metà strada fra $\ket{+}$ e $\ket{i}$. È lo stato che si ottiene da $\ket{+}$ con la porta $T$.
:::

::: esempio Eliminazione della fase globale
Che stato è $\tfrac{1}{\sqrt2}\left(i\ket{0}+\ket{1}\right)$?

**Il raccoglimento.** La prima ampiezza deve diventare reale e positiva. Raccogliamo $i$, ricordando che $\tfrac{1}{i}=-i$:

$$\tfrac{1}{\sqrt2}\left(i\ket{0}+\ket{1}\right)=i\cdot\tfrac{1}{\sqrt2}\left(\ket{0}-i\ket{1}\right).$$

**La lettura.** Il fattore $i$ davanti è una fase globale e si può ignorare. Resta $\ket{-i}$, con $\theta=90°$ e $\varphi=270°$.

**Il rischio.** Leggendo di fretta il coefficiente $i$ si sarebbe risposto $\ket{i}$, il punto opposto. La fase che conta è quella di $\beta$ **rispetto** ad $\alpha$.
:::

::: esempio Calcolo numerico delle coordinate
Le coordinate si ricavano dalle ampiezze senza passare per gli angoli: $x=2\,\mathrm{Re}(\bar\alpha\beta)$, $y=2\,\mathrm{Im}(\bar\alpha\beta)$, $z=|\alpha|^2-|\beta|^2$.

```python Dalle ampiezze al punto della sfera
from cmath import exp
from math import sqrt

def punto(a, b):
    p = complex(a).conjugate() * b
    return tuple(round(v, 3) + 0.0 for v in (2 * p.real, 2 * p.imag, abs(a) ** 2 - abs(b) ** 2))

r = 1 / sqrt(2)
stati = {"0": (1, 0), "1": (0, 1), "+": (r, r), "-": (r, -r), "i": (r, 1j * r), "-i": (r, -1j * r)}
for nome, (a, b) in stati.items():
    print(nome.rjust(2), punto(a, b))

fase = exp(0.7j)
print(all(punto(a, b) == punto(fase * a, fase * b) for a, b in stati.values()))
>>> uscita
 0 (0.0, 0.0, 1.0)
 1 (0.0, 0.0, -1.0)
 + (1.0, 0.0, 0.0)
 - (-1.0, 0.0, 0.0)
 i (0.0, 1.0, 0.0)
-i (0.0, -1.0, 0.0)
True
```

**La verifica.** L'ultima riga moltiplica le ampiezze per una fase globale: i punti restano gli stessi, perché in $\bar\alpha\beta$ la fase comune si elide.
:::

Il programma suggerisce anche un modo di procedere in senso inverso. Chi conosce le tre coordinate, perché le ha stimate con molte misure su qubit preparati allo stesso modo, ricava lo stato: $\theta$ dall'altezza, $\varphi$ dal rapporto fra $y$ e $x$. La procedura si chiama **tomografia**, e la quarta lezione della stazione la mette alla prova con dati imperfetti.

## Gli errori tipici {#errori}

::: errore Omissione dell'angolo dimezzato
Lo stato con $\theta=90°$ ha ampiezze $\cos 45°$ e $\sin 45°$. Chi scrive $\cos 90°\ket{0}+\sin 90°\ket{1}$ ottiene $\ket{1}$, che sta al polo sud. L'angolo intero appartiene alla sfera, la metà appartiene alle ampiezze.
:::

::: errore Confusione fra fase globale e fase relativa
$-\ket{1}$ e $\ket{1}$ sono lo stesso stato: il segno è una fase globale. $\ket{0}-\ket{1}$ e $\ket{0}+\ket{1}$, normalizzati, sono stati diversi, addirittura ortogonali: il segno è una fase relativa. Prima di concludere conviene chiedersi se il fattore moltiplica tutto lo stato o una sua parte.
:::

::: errore Omissione del coniugato
Nel prodotto interno le ampiezze del primo vettore vanno coniugate. Senza coniugato $\ket{i}$ avrebbe lunghezza $\tfrac12+\tfrac{i^2}{2}=0$. Con il coniugato si ha $\tfrac12+\tfrac{(-i)(i)}{2}=1$, come deve essere.
:::

## Esercizi {#esercizi}

::: esercizio Angoli e coordinate di uno stato reale [base]
Trova $\theta$, $\varphi$ e le coordinate dello stato $\tfrac{\sqrt3}{2}\ket{0}+\tfrac12\ket{1}$. Qual è la probabilità di misurare $0$?
>>> soluzione
**L'angolo $\theta$.** $\cos\tfrac{\theta}{2}=\tfrac{\sqrt3}{2}$, quindi $\tfrac{\theta}{2}=30°$ e $\theta=60°$.
---
**L'angolo $\varphi$.** Entrambe le ampiezze sono reali e positive: $\varphi=0°$.
---
**Le coordinate.** $(\sin 60°,\,0,\,\cos 60°)=\left(\tfrac{\sqrt3}{2},0,\tfrac12\right)$.
---
**La probabilità.** $\left(\tfrac{\sqrt3}{2}\right)^2=\tfrac34$. Si ritrova anche dall'altezza: $\tfrac{1+z}{2}=\tfrac{1+1/2}{2}=\tfrac34$.
:::

::: esercizio Equivalenza a meno di una fase [base]
Stabilisci se $\tfrac{1}{\sqrt2}(\ket{0}+i\ket{1})$ e $\tfrac{1}{\sqrt2}(i\ket{0}-\ket{1})$ descrivono lo stesso stato fisico.
>>> soluzione
**Il raccoglimento.** Nel secondo raccogliamo $i$. Poiché $-1=i\cdot i$, si ha $i\ket{0}-\ket{1}=i(\ket{0}+i\ket{1})$.
---
**La risposta.** Il secondo vettore è $i$ volte il primo. Il fattore $i=e^{i\pi/2}$ è una fase globale: lo stato è lo stesso, $\ket{i}$.
:::

::: esercizio Ampiezze dalle coordinate [medio]
Uno stato ha coordinate $\left(0,-\tfrac{\sqrt3}{2},-\tfrac12\right)$. Trova gli angoli, le ampiezze e la probabilità di misurare $0$.
>>> soluzione
**L'angolo $\theta$.** $\cos\theta=-\tfrac12$, quindi $\theta=120°$ e $\tfrac{\theta}{2}=60°$.
---
**L'angolo $\varphi$.** Con $x=0$ e $y$ negativo il punto si trova dalla parte di $\ket{-i}$: $\varphi=270°$, cioè $e^{i\varphi}=-i$.
---
**Lo stato.** $\cos 60°\ket{0}-i\sin 60°\ket{1}=\tfrac12\ket{0}-\tfrac{\sqrt3}{2}\,i\ket{1}$.
---
**La probabilità.** $\left(\tfrac12\right)^2=\tfrac14$, uguale a $\tfrac{1+z}{2}=\tfrac{1-1/2}{2}$.
:::

::: esercizio Rotazioni attorno all'asse verticale [medio]
Applica $S$ a $\ket{+}$, poi ancora $S$. Quante porte $T$ servono per andare da $\ket{+}$ a $\ket{-}$, e quante per tornare al punto di partenza? Che cosa fanno queste porte alle probabilità lungo $z$?
>>> soluzione
**La porta $S$.** Moltiplica l'ampiezza di $\ket{1}$ per $i$: $\ket{+}$ diventa $\tfrac{1}{\sqrt2}(\ket{0}+i\ket{1})=\ket{i}$, un quarto di giro.
---
**Ancora $S$.** L'ampiezza diventa $i\cdot i=-1$: si arriva a $\ket{-}$. Quindi $S^2=Z$.
---
**La porta $T$.** Ruota di $45°$. Servono quattro applicazioni per $180°$ e otto per un giro completo.
---
**Le probabilità.** Restano uguali, perché l'altezza del punto è conservata. Una porta di fase cambia ciò che si vedrà in altre misure.
:::

::: esercizio Ortogonalità dei punti antipodali [avanzato]
Dimostra che due stati rappresentati da punti opposti della sfera sono ortogonali.
>>> soluzione
**Il punto opposto.** Se il primo ha angoli $\theta$ e $\varphi$, l'opposto ha $\theta'=\pi-\theta$ e $\varphi'=\varphi+\pi$.
---
**Le sue ampiezze.** $\cos\tfrac{\pi-\theta}{2}=\sin\tfrac{\theta}{2}$ e $\sin\tfrac{\pi-\theta}{2}=\cos\tfrac{\theta}{2}$. Inoltre $e^{i(\varphi+\pi)}=-e^{i\varphi}$. Lo stato è $\sin\tfrac{\theta}{2}\ket{0}-e^{i\varphi}\cos\tfrac{\theta}{2}\ket{1}$.
---
**Il prodotto interno.** Coniugando le ampiezze del primo stato,
$$\cos\tfrac{\theta}{2}\sin\tfrac{\theta}{2}-e^{-i\varphi}e^{i\varphi}\sin\tfrac{\theta}{2}\cos\tfrac{\theta}{2}=0.$$
---
**La conseguenza.** Ogni diametro della sfera individua due stati perfettamente distinguibili, cioè una possibile misura. La lezione seguente parte da qui.
:::

## Hai capito? {#domande}

::: domanda Inosservabilità del segno globale
Qualcuno consegna un qubit nello stato $\ket{+}$ oppure nello stato $-\ket{+}$. Quale misura permette di sapere quale dei due?
( ) La misura lungo $x$. | Dà lo stesso risultato sicuro in entrambi i casi.
( ) Una porta $H$ seguita dalla misura lungo $z$. | Si ottiene $\ket{0}$ oppure $-\ket{0}$, e la misura dà $0$ in entrambi i casi.
(x) Nessuna. | Il segno moltiplica tutto lo stato: è una fase globale, e ogni probabilità resta uguale.
:::

::: domanda Significato della coordinata verticale
Un punto della sfera si sposta lungo un parallelo, cioè a $\theta$ costante. Che cosa cambia?
( ) Le probabilità di $0$ e $1$ nella misura lungo $z$. | Dipendono da $\theta$ soltanto, che resta costante.
(x) La fase relativa, e con essa i risultati delle misure lungo $x$ e lungo $y$. | Spostarsi lungo un parallelo significa cambiare $\varphi$.
( ) Nulla di osservabile. | Lo sarebbe se cambiasse la fase globale. La fase relativa si vede nelle altre misure.
:::

::: domanda Coppie di stati distinguibili con certezza
Quale coppia di stati si può distinguere con certezza con una sola misura?
( ) $\ket{0}$ e $\ket{+}$ | Sulla sfera distano $90°$. La loro sovrapposizione $|\braket{0}{+}|^2$ vale $\tfrac12$: qualche volta si confondono.
(x) $\ket{i}$ e $\ket{-i}$ | Sono punti opposti, quindi ortogonali: la misura lungo $y$ li separa sempre.
( ) $\ket{+}$ e $\ket{i}$ | Anche questi distano $90°$, e nessuna misura li separa con certezza.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un ket è un vettore colonna, un bra la sua riga coniugata, e $|\braket{b}{\psi}|^2$ è la probabilità del risultato $b$.
- La fase globale è invisibile; la fase relativa è osservabile.
- Ogni stato di un qubit si scrive $\cos\tfrac{\theta}{2}\ket{0}+e^{i\varphi}\sin\tfrac{\theta}{2}\ket{1}$ ed è il punto della sfera con angoli $\theta$ e $\varphi$.
- L'altezza decide le probabilità lungo $z$; il giro attorno all'asse è la fase relativa.
- Punti opposti sono stati ortogonali. Le porte di fase ruotano la sfera attorno all'asse verticale.
:::

**Prima di questa lezione**: [Ampiezze e interferenza](unit:qubit-1).

**Dopo questa lezione**: [Misura lungo un asse](unit:qubit-3).

**Per approfondire**: N. D. Mermin, *Quantum Computer Science: An Introduction*, capitolo 1; M. Nielsen e I. Chuang, *Quantum Computation and Quantum Information*, sezioni 1.2 e 2.1.
