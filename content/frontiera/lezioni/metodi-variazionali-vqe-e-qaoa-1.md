---
unit: metodi-variazionali-vqe-e-qaoa-1
titolo: Principio variazionale e VQE
sottotitolo: Un circuito con una manopola, un'energia media che sta sempre sopra quella vera e un calcolatore ordinario che gira la manopola
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Energia di legame dell'idrogeno
Due protoni e due elettroni: la molecola di idrogeno. Quanta energia serve per spezzarla? La risposta è la differenza fra due energie minime, quella della molecola e quella dei due atomi lontani. La [stima di fase](unit:stima-di-fase-4) saprebbe trovarle, con un circuito lungo e quasi senza errori. Hai una macchina che sbaglia una volta su mille e si spegne dopo qualche centinaio di porte. Che cosa puoi chiederle?
:::

Le si può chiedere poco alla volta: preparare uno stato con un circuito corto, misurarne l'energia media, ricominciare. A decidere quale stato provare la volta dopo ci pensa un calcolatore ordinario. L'idea è del $2014$, e la garanzia che la regge è molto più vecchia: nessuno stato ha un'energia media sotto la più bassa.

## L'idea in parole {#idea}

::: idea Il pavimento sotto la nebbia
Sei in una valle coperta di nebbia e vuoi sapere a che altezza sta il punto più basso. Vedi soltanto l'altimetro che hai in mano. Ogni luogo in cui ti fermi ti dà un'altezza vera, quindi un numero che sta **sopra** il fondo, o al massimo alla pari. Più luoghi provi, più la stima scende, e il fondo non la lascia mai passare sotto. Se la tua ultima lettura è di duecento metri, il fondo è a duecento o meno.
:::

La valle è l'insieme degli stati, l'altezza è l'energia media, il fondo è l'energia dello stato fondamentale.

L'analogia ha due limiti.

- L'altimetro dà un numero solo. L'energia media di uno stato è una media di molte letture casuali, e ha una sua incertezza: una stima sfortunata può finire un poco sotto il fondo.
- In una valle si può andare ovunque. Un circuito con poche manopole raggiunge soltanto alcuni stati, e il fondo può stare altrove.

## L'esperimento guidato {#esperimento}

Il laboratorio calcola la molecola di idrogeno in un modello con due orbitali. Per simmetria restano due configurazioni degli elettroni, cioè un qubit: $\ket0$ mette i due elettroni insieme nell'orbitale che lega, $\ket1$ in quello che allontana. Lo stato di prova è un giro solo, $R_y(\theta)\ket0$.

::: previsione Dissociazione della molecola
Con i nuclei a $0{,}75$ Å lo stato $\ket0$, senza alcun giro, sbaglia l'energia di $21$ millesimi di hartree. Allontana i nuclei fino a $3$ Å. Di quanto sbaglia ora?
( ) Di meno: gli atomi lontani si disturbano appena.
( ) Più o meno come prima.
(x) Più di dieci volte tanto.
( ) È impossibile dirlo senza una macchina quantistica.
>>> esito
Sbaglia di $278$ millesimi. A grande distanza i due atomi sono separati, e ogni elettrone sta con il suo: un accordo che richiede tutte e due le configurazioni, quasi in parti uguali. Metterli insieme nello stesso orbitale costa moltissimo. Il giro migliore passa da $-13°$ a $-86°$.
:::

::: laboratorio variazioni
{"vista":"molecola","distanza":0.75,"gradi":0,"scelte":[{"nome":"molecola in equilibrio","distanza":0.75,"gradi":0},{"nome":"nuclei allontanati","distanza":2,"gradi":-13},{"nome":"atomi quasi separati","distanza":3,"gradi":0}]}
---
Muovi l'angolo finché la frase in basso annuncia la precisione chimica. Prova a scendere sotto la linea tratteggiata: ci riesci? Poi porta la distanza a $2$ Å senza toccare l'angolo, e cerca di nuovo il minimo.
:::

Il punto arancio scivola sulla curva e tocca la linea tratteggiata in un punto solo. Vicino al minimo la curva è piatta: un errore di un grado nell'angolo costa un decimo di millesimo, uno di cinque gradi tre millesimi. È una fortuna, perché i circuiti veri hanno sempre angoli un poco sbagliati.

## Il formalismo {#formalismo}

::: definizione Stato di prova e ansatz
Un circuito $U(\theta)$ con parametri $\theta=(\theta_1,\dots,\theta_p)$ prepara lo **stato di prova** $\ket{\psi(\theta)}=U(\theta)\ket{0\dots0}$. La forma scelta per il circuito si chiama **ansatz**, parola tedesca che significa «impostazione di partenza». La sua energia media è $E(\theta)=\bra{\psi(\theta)}H\ket{\psi(\theta)}$.
:::

::: legge Principio variazionale
Se $E_0$ è l'autovalore più piccolo di $H$, ogni stato $\ket\psi$ ha energia media

$$\bra{\psi}H\ket{\psi}\ge E_0,$$

e l'uguaglianza vale soltanto se $\ket\psi$ è uno stato fondamentale.
:::

::: lettura Energia media e livello fondamentale
{"w":436,"h":222,"items":[{"t":"line","p":[40.0,128,410.0,128],"c":"muted","w":1.4},{"t":"line","p":[40.0,209.2,40.0,23.6],"c":"muted","w":1.4},{"t":"line","p":[40.0,190.6,410.0,190.6],"c":"accent","w":2.2,"dash":"6 5","parte":"v"},{"t":"poly","pts":[[40.0,47.3],[46.1,51.5],[52.1,56.2],[58.2,61.5],[64.3,67.4],[70.4,73.7],[76.4,80.3],[82.5,87.3],[88.6,94.4],[94.6,101.8],[100.7,109.2],[106.8,116.5],[112.8,123.8],[118.9,130.9],[125.0,137.8],[131.1,144.3],[137.1,150.4],[143.2,156.0],[149.3,161.1],[155.3,165.7],[161.4,169.5],[167.5,172.7],[173.5,175.2],[179.6,177.0],[185.7,177.9],[191.8,178.1],[197.8,177.6],[203.9,176.2],[210.0,174.1],[216.0,171.3],[222.1,167.8],[228.2,163.6],[234.2,158.8],[240.3,153.4],[246.4,147.5],[252.5,141.2],[258.5,134.5],[264.6,127.6],[270.7,120.4],[276.7,113.0],[282.8,105.6],[288.9,98.3],[295.0,91.0],[301.0,83.9],[307.1,77.1],[313.2,70.6],[319.2,64.5],[325.3,58.9],[331.4,53.9],[337.4,49.4],[343.5,45.6],[349.6,42.4],[355.7,40.0],[361.7,38.3],[367.8,37.4],[373.9,37.3],[379.9,37.9],[386.0,39.3],[392.1,41.5],[398.1,44.4],[404.2,47.9]],"c":"force","w":3.2,"parte":"m"},{"t":"circle","p":[80.5,84.9,5.5],"c":"force","parte":"m"},{"t":"circle","p":[138.3,151.5,5.5],"c":"force","parte":"m"},{"t":"circle","p":[190.3,178.2,7],"c":"force2","parte":"b"},{"t":"text","p":[262,36],"s":"energia media","size":15,"c":"force","parte":"m"},{"t":"text","p":[404,210],"s":"energia più bassa","size":15,"c":"accent","a":"end","parte":"v"},{"t":"text","p":[190.3,154],"s":"il migliore","size":15,"c":"force2","parte":"b"},{"t":"text","p":[404,122],"s":"θ","size":17,"c":"muted","i":true}]}
---
$$\parte{m}{E(\theta)}\;\ge\;\parte{b}{\min_\theta E(\theta)}\;\ge\;\parte{v}{E_0}$$

[m] $E(\theta)$ : l'energia media dello stato di prova, una curva che si può misurare punto per punto
[b] $\min_\theta E(\theta)$ : il meglio che quel circuito sa fare: è la risposta del metodo
[v] $E_0$ : il livello più basso vero: resta sotto se il circuito è troppo povero per raggiungerlo
:::

::: metodo VQE, autosolutore quantistico variazionale
1. Si scrive $H=\sum_ka_kP_k$ come somma di stringhe di Pauli e si sceglie un ansatz.
2. La macchina quantistica prepara $\ket{\psi(\theta)}$ e misura ogni $\langle P_k\rangle$, molte volte.
3. Un calcolatore ordinario somma $E(\theta)=\sum_ka_k\langle P_k\rangle$ e propone un nuovo $\theta$.
4. Si ripete finché $E$ smette di scendere.
:::

**La molecola in una riga.** Per l'idrogeno a $0{,}75$ Å il modello dà, in hartree,

$$H=-0{,}3387\,I-0{,}7775\,Z+0{,}1818\,X.$$

La $Z$ distingue le due configurazioni, la $X$ le mescola. Con $\ket{\psi(\theta)}=R_y(\theta)\ket0$ si ha $\langle Z\rangle=\cos\theta$ e $\langle X\rangle=\sin\theta$, quindi $E(\theta)=-0{,}3387-0{,}7775\cos\theta+0{,}1818\sin\theta$.

::: legge Errore del secondo ordine
Sia $F=|\braket{e_0}{\psi}|^2$ la [fedeltà](unit:matrici-densita-e-canali-3) di $\ket\psi$ con lo stato fondamentale $\ket{e_0}$, $\Delta$ il salto fra $E_0$ e il livello successivo, $E_{\max}$ il livello più alto. Allora

$$(1-F)\,\Delta\;\le\;\bra{\psi}H\ket{\psi}-E_0\;\le\;(1-F)\,(E_{\max}-E_0).$$
:::

Se le ampiezze sono sbagliate di $\epsilon$, $1-F$ vale circa $\epsilon^2$, e così l'errore dell'energia. Si legge anche al contrario: un'energia vicina a $E_0$ garantisce uno stato vicino, purché il salto sia grande.

**Quanto costa la precisione.** I chimici chiedono errori sotto $1{,}6$ millesimi di hartree, una chilocaloria per mole: è la **precisione chimica**, sufficiente a prevedere la velocità di una reazione entro un ordine di grandezza. Con $N$ letture l'incertezza cala come $\tfrac1{\sqrt N}$. Per l'idrogeno servono già cinquantamila letture. Una molecola con $n$ orbitali ha un numero di stringhe che cresce come $n^4$, ed è qui che il metodo diventa pesante.

::: approfondimento Origine dei coefficienti della molecola
Ogni orbitale è una somma di tre campane di Gauss centrate su un nucleo, una scelta del $1969$ che i chimici chiamano STO-3G. Con quelle si calcolano a mano, su un calcolatore qualunque, le energie di attrazione e di repulsione. Due orbitali e due elettroni danno quattro qubit con la traduzione di Jordan e Wigner; il numero degli elettroni, lo spin e la simmetria destra-sinistra ne tolgono tre. Una base così piccola sbaglia l'energia vera dell'idrogeno di qualche centesimo di hartree: il VQE trova il minimo **del modello**, e il modello va scelto con la stessa cura.
:::

## Le dimostrazioni {#dimostrazione}

**Il principio.** Siano $E_0\le E_1\le\dots$ i livelli e $\ket{e_j}$ gli stati propri, che formano una [base ortonormale](unit:osservabili-e-autovalori-2). Si scrive $\ket\psi=\sum_jc_j\ket{e_j}$ con $\sum_j|c_j|^2=1$. Allora

$$\bra{\psi}H\ket{\psi}=\sum_j|c_j|^2E_j\;\ge\;\sum_j|c_j|^2E_0=E_0.$$

L'energia media è una media pesata dei livelli, e una media sta sopra il più piccolo. L'uguaglianza chiede $c_j=0$ ogni volta che $E_j>E_0$. $\square$

**L'errore del secondo ordine.** Con un solo stato fondamentale $F=|c_0|^2$. Quindi $\bra{\psi}H\ket{\psi}-E_0=\sum_{j\ge1}|c_j|^2(E_j-E_0)$. Ogni differenza sta fra $\Delta$ ed $E_{\max}-E_0$, e i pesi sommano a $1-F$. $\square$

**Vale anche con il rumore.** Uno stato misto è una miscela di stati $\ket{\psi_i}$ con probabilità $p_i$, e la sua energia media è $\sum_ip_i\bra{\psi_i}H\ket{\psi_i}\ge E_0$. Il rumore sposta l'energia media, e la lascia in ogni caso a $E_0$ o sopra. $\square$

## Esempi svolti {#esempi}

::: esempio Minimo dell'energia per via trigonometrica
Trova il minimo di $E(\theta)=-0{,}3387-0{,}7775\cos\theta+0{,}1818\sin\theta$ e confrontalo con l'autovalore più piccolo di $H$.

**La parte che gira.** $-0{,}7775\cos\theta+0{,}1818\sin\theta$ è un'onda di ampiezza $\sqrt{0{,}7775^2+0{,}1818^2}=0{,}7985$. Il suo minimo è $-0{,}7985$.

**L'angolo.** $\tan\theta=-\tfrac{0{,}1818}{0{,}7775}$, cioè $\theta\approx-13{,}2°$.

**Il confronto.** $E=-0{,}3387-0{,}7985=-1{,}1372$. Gli autovalori di $aZ+bX$ sono $\pm\sqrt{a^2+b^2}$: è proprio il livello più basso. Con un qubit un giro solo raggiunge il fondo.
:::

::: esempio Numero di letture per la precisione chimica
Quante letture servono, all'angolo migliore, perché l'incertezza dell'energia scenda a $1{,}6$ millesimi?

**Una lettura.** $Z$ e $X$ danno $\pm1$: le varianze sono $1-\cos^2\theta=0{,}0518$ e $1-\sin^2\theta=0{,}9482$. Moltiplicate per il quadrato dei pesi danno $0{,}0313$ e $0{,}0313$.

**Tutte le letture.** Con $\tfrac N2$ letture per lettera la varianza della somma è $\tfrac{2\,(0{,}0313+0{,}0313)}{N}=\tfrac{0{,}125}N$.

**Il numero.** $N=\tfrac{0{,}125}{0{,}0016^2}\approx49\,000$, per un punto solo della curva.
:::

::: esempio Energia di dissociazione
Il minimo della curva vera è $-1{,}1373$ hartree, a $0{,}735$ Å. Due atomi separati, nello stesso modello, hanno $-0{,}9332$. Quanto costa spezzare la molecola?

**La differenza.** $0{,}2041$ hartree, cioè $0{,}2041\cdot27{,}21\approx5{,}6$ elettronvolt.

**La misura.** L'esperimento dà circa $4{,}7$. Lo scarto viene dalla base troppo piccola: nessuna macchina quantistica, risolvendo questo modello, farebbe meglio.
:::

```python VQE per la molecola di idrogeno
import numpy as np
from qiskit import QuantumCircuit
from qiskit.quantum_info import SparsePauliOp, Statevector

# distanza in ångström: pesi di I, Z, X in hartree (STO-3G)
MODEL = {0.75: (-0.3387, -0.7775, 0.1818), 1.5: (-0.6527, -0.2582, 0.2295), 2.5: (-0.6487, -0.0543, 0.2822)}

def stato(theta):
    qc = QuantumCircuit(1)
    qc.ry(theta, 0)
    return Statevector(qc)

def scendi(energia, theta=0.0, passo=0.5):
    while passo > 1e-4:                     # guarda a sinistra e a destra; se è fermo, accorcia
        nuovo = min((theta, theta - passo, theta + passo), key=energia)
        if nuovo == theta:
            passo /= 2
        theta = nuovo
    return theta

def misura(pesi, theta, letture):
    m, z, x = pesi
    psi = stato(theta)
    totale = m
    for peso, porta in ((z, None), (x, "h")):
        qc = QuantumCircuit(1)
        if porta:
            qc.h(0)
        phi = psi.evolve(qc)
        phi.seed(7)
        conti = phi.sample_counts(letture // 2)
        totale += peso * (conti.get("0", 0) - conti.get("1", 0)) / (letture // 2)
    return totale

print("distanza  vera      θ=0      VQE      angolo   50000 letture")
for d, pesi in MODEL.items():
    H = SparsePauliOp.from_list(list(zip("IZX", pesi)))
    E = lambda t: stato(t).expectation_value(H).real
    t = scendi(E)
    vera = np.linalg.eigvalsh(H.to_matrix())[0]
    print(f"{d:5.2f}   {vera:.4f}  {E(0):.4f}  {E(t):.4f}  {np.degrees(t):6.1f}°   {misura(pesi, t, 50000):.4f}")
>>> uscita
distanza  vera      θ=0      VQE      angolo   50000 letture
 0.75   -1.1372  -1.1162  -1.1372   -13.2°   -1.1374
 1.50   -0.9982  -0.9109  -0.9982   -41.6°   -0.9974
 2.50   -0.9361  -0.7030  -0.9361   -79.1°   -0.9362
```

La quarta colonna coincide con la seconda. L'ultima oscilla attorno, di circa un millesimo e mezzo: è il caso delle letture, e una stima può anche cadere sotto il valore vero.

## Gli errori tipici {#errori}

::: errore Minimo dell'ansatz e minimo assoluto
Se l'ansatz è troppo povero, $\min_\theta E(\theta)$ resta sopra $E_0$, e la macchina non lo segnala. Un tetto non dice quanto è alto il pavimento.
:::

::: errore Assenza di garanzie sulla velocità
Nessun teorema lo promette. È un metodo a tentativi, come la [discesa del gradiente](unit:gradiente-e-retropropagazione-3): può fermarsi in una valle sbagliata, e si giudica con le prove.
:::

::: errore Media e singola lettura
Nessuna singola lettura vale $-1{,}137$. Ogni colpo dà $\pm1$ per una lettera, e il numero nasce dalla somma pesata di molte medie.
:::

## Esercizi {#esercizi}

::: esercizio Minimo di Z + X [base]
Sia $H=Z+X$ e $\ket{\psi(\theta)}=R_y(\theta)\ket0$. Calcola $E(0)$, $E(90°)$ ed $E(180°)$. Quale limite dà il migliore dei tre? Qual è il minimo vero?
>>> soluzione
**I tre valori.** $E(\theta)=\cos\theta+\sin\theta$ dà $1$, $1$ e $-1$. Il migliore garantisce $E_0\le-1$.
---
**Il minimo.** $\cos\theta+\sin\theta=\sqrt2\cos(\theta-45°)$, minimo in $\theta=225°$: $E_0=-\sqrt2\approx-1{,}414$.
:::

::: esercizio Valori compatibili con il principio variazionale [base]
Per l'idrogeno a $0{,}75$ Å il modello ha $E_0=-1{,}1371$. Un laboratorio misura $-1{,}1290\pm0{,}0005$, un altro $-1{,}1410\pm0{,}0005$. Quale dei due ha sicuramente un difetto?
>>> soluzione
**Il primo.** Sta sopra di $8{,}1$ millesimi: uno stato imperfetto, o del rumore. È possibile.
---
**Il secondo.** Sta sotto di $3{,}9$ millesimi, quasi otto volte la sua incertezza. Nessuno stato, puro o misto, può farlo: c'è un errore nella lettura o nella correzione dei dati.
:::

::: esercizio Letture e durata della ricerca [medio]
Con quante letture l'incertezza dell'esempio scende a mezzo millesimo? Se ogni lettura dura $100$ microsecondi, quanto si aspetta per un punto? E per una ricerca con cento punti?
>>> soluzione
**Le letture.** $\tfrac{0{,}125}{0{,}0005^2}=500\,000$: dieci volte quelle di prima, per un'incertezza circa tre volte minore.
---
**Il tempo.** $50$ secondi per punto, un'ora e venti minuti per cento punti. E la molecola è la più piccola che esista.
:::

::: esercizio Limite sulla fedeltà [medio]
Uno stato di prova dà $-1{,}1200$, senza incertezza. Il salto del modello è $\Delta=1{,}597$. Quanto vale almeno la fedeltà con lo stato fondamentale?
>>> soluzione
**La disuguaglianza.** $(1-F)\Delta\le-1{,}1200+1{,}1371=0{,}0171$.
---
**La stima.** $1-F\le\tfrac{0{,}0171}{1{,}597}\approx0{,}0107$, quindi $F\ge98{,}9\%$. Con due soli livelli $\Delta=E_{\max}-E_0$, e la stima è un'uguaglianza.
:::

::: esercizio Primo livello eccitato [avanzato]
Hai trovato lo stato fondamentale $\ket{e_0}$, unico, e vuoi $E_1$ con lo stesso metodo. Mostra che $H'=H+\beta\ket{e_0}\!\bra{e_0}$ ha $E_1$ come livello più basso, se $\beta$ supera il salto. Che cosa va misurato in più?
>>> soluzione
**I livelli nuovi.** $H'\ket{e_0}=(E_0+\beta)\ket{e_0}$, e per $j\ge1$ si ha $H'\ket{e_j}=E_j\ket{e_j}$, perché $\braket{e_0}{e_j}=0$. Gli stati propri sono gli stessi.
---
**Il più basso.** Se $\beta>E_1-E_0$, il livello vecchio sale sopra $E_1$, e il minimo diventa $E_1$.
---
**La misura in più.** $\bra{\psi}H'\ket{\psi}=\bra{\psi}H\ket{\psi}+\beta\,|\braket{e_0}{\psi}|^2$: serve la somiglianza con lo stato già trovato. Si ottiene eseguendo un circuito e poi l'altro al contrario, e contando gli zeri. $\square$
:::

## Hai capito? {#domande}

::: domanda Portata del principio variazionale
Un VQE senza rumore e con moltissime letture dà $-7{,}86$. Che cosa si può affermare?
(x) L'energia più bassa è $-7{,}86$ o meno. | Ogni stato di prova dà un limite dall'alto.
( ) L'energia più bassa è $-7{,}86$. | Lo sarebbe se l'ansatz contenesse lo stato fondamentale, e nessuno lo garantisce.
( ) L'energia più bassa è $-7{,}86$ o più. | Vorrebbe dire che uno stato è sceso sotto il minimo.
:::

::: domanda Ripartizione dei compiti nel VQE
Quale parte del VQE viene affidata alla macchina quantistica?
(x) La preparazione dello stato e le misure. | È la parte che richiederebbe $2^n$ ampiezze.
( ) Il calcolo degli integrali degli orbitali. | Si fa prima, con metodi ordinari.
( ) La scelta dei nuovi angoli. | È il lavoro del calcolatore ordinario, che vede soltanto i numeri.
:::

::: domanda Andamento quadratico vicino al minimo
All'angolo migliore si sbaglia di un grado e l'energia peggiora di $0{,}12$ millesimi. Di quanto peggiora, circa, con due gradi?
( ) $0{,}12$ millesimi: la curva è piatta. | È piatta soltanto nel punto esatto.
(x) $0{,}49$ millesimi. | Vicino al minimo l'errore cresce con il quadrato dell'angolo.
( ) $0{,}24$ millesimi. | Sarebbe una crescita in linea retta, come lontano dal minimo.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- L'energia media di qualunque stato è una media pesata dei livelli, e sta sopra il più basso.
- Il VQE alterna: la macchina quantistica prepara e misura, quella ordinaria sceglie gli angoli.
- Un errore $\epsilon$ nello stato costa circa $\epsilon^2$ nell'energia.
- La precisione si paga con il quadrato delle letture, e il minimo trovato è quello dell'ansatz e del modello.
:::

**Prima di questa lezione**: [Hamiltoniana e livelli di energia](unit:simulazione-quantistica-1); [Commutatori e indeterminazione](unit:osservabili-e-autovalori-3); [Matrici associate alle grandezze](unit:osservabili-e-autovalori-2).

**Dopo questa lezione**: [Ansatz e regola dello spostamento](unit:metodi-variazionali-vqe-e-qaoa-2).

**Per approfondire**: A. Peruzzo e altri, «A variational eigenvalue solver on a photonic quantum processor», *Nature Communications*, 2014; J. R. McClean, J. Romero, R. Babbush, A. Aspuru-Guzik, «The theory of variational hybrid quantum-classical algorithms», *New Journal of Physics*, 2016; A. Szabo, N. S. Ostlund, *Modern Quantum Chemistry*, capitoli 1 e 3.
