---
unit: matrici-densita-e-canali-2
titolo: Traccia parziale e stati ridotti
sottotitolo: Di uno stato si può sapere tutto, e delle sue parti niente
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Stato di una parte di coppia intrecciata
Ada e Bruno hanno due qubit nello stato $\tfrac{\ket{00}+\ket{11}}{\sqrt2}$. Dello stato si sa tutto: è scritto qui, senza monete né sorgenti difettose. Ada ha soltanto il suo qubit. Quale stato ha?
:::

Nessun vettore funziona. Qualunque domanda Ada faccia al suo qubit, la risposta è a caso, mentre un vettore ha sempre almeno una domanda con risposta certa. La lezione precedente ha preparato lo strumento: ad Ada spetta una matrice densità, anche se nessuno ha lanciato monete.

E c'è una seconda domanda. Bruno, lontano, può misurare il suo qubit, girarlo, distruggerlo. Che cosa cambia per Ada, finché lui tace?

## L'idea in parole {#idea}

::: idea Il confronto e le colonne
Due colonne di cifre, ciascuna riempita con una moneta, possono essere uguali riga per riga. Chi vede soltanto la prima ha un elenco qualunque. La regola sta nel confronto, e strappando il foglio in due si perde tutta.
:::

Per ottenere ciò che resta ad Ada si fa quello che fa chi strappa il foglio: si considerano tutti i modi in cui l'altra parte può essere andata, e si sommano le probabilità. L'operazione si chiama **traccia parziale**.

L'analogia ha due limiti.

- Nelle due colonne le cifre erano già scritte. In una coppia intrecciata nessuna risposta è decisa prima, come mostra il [gioco delle due domande](unit:sistemi-composti-ed-entanglement-4).
- Il foglio si può rincollare. Due qubit separati si ricongiungono soltanto se si incontrano di nuovo, oppure se Bruno comunica ciò che ha letto.

## L'esperimento guidato {#esperimento}

Nel laboratorio la coppia è $\cos\tfrac\theta2\ket{00}+\sin\tfrac\theta2\ket{11}$. Bruno sceglie una direzione e misura: le due frecce sono gli stati che restano ad Ada, uno per ogni risposta. Il punto verde è ciò che Ada ha finché Bruno tace.

::: previsione Scelta dello strumento remoto
Con il legame al massimo, Bruno passa dalla direzione $0°$ alla direzione $90°$. Come cambia la quota di $0$ che legge Ada?
( ) Passa dal $100\%$ al $50\%$.
( ) Dipende da che cosa ha letto Bruno, e quindi cambia ogni volta.
(x) Resta il $50\%$.
( ) Scende un poco, perché la misura disturba anche il suo qubit.
>>> esito
Cambiano le due frecce: prima $\ket0$ e $\ket1$, poi $\ket+$ e $\ket-$. La loro media è sempre il centro. Bruno decide con quale ricetta si prepara lo stato di Ada, e la ricetta è proprio ciò che nessuna misura rivela.
:::

::: laboratorio miscele
{"vista":"meta","legame":60,"misura":0}
---
Con il legame all'$87\%$ gira la direzione di Bruno da $0°$ a $180°$ e segui il punto verde. Poi ferma Bruno e cambia il legame: quando l'entropia di Ada vale mezzo bit? Che cosa succede alle due frecce quando il legame è zero?
:::

Il punto sta fermo, mentre le frecce cambiano direzione e frequenza. Mezzo bit si ha con un legame vicino al $63\%$. Senza legame le due frecce coincidono: Ada ha un vettore tutto suo, e Bruno può fare quello che vuole.

## Il formalismo {#formalismo}

Scriviamo le ampiezze della coppia nella [tabella](unit:sistemi-composti-ed-entanglement-1) $M=\begin{pmatrix}a&b\\c&d\end{pmatrix}$: la riga è il qubit di Ada, la colonna quello di Bruno. Se Bruno legge $0$ ad Ada resta la prima colonna, se legge $1$ la seconda. Dimenticando la risposta si sommano le due tabelle:

$$\rho_A=\begin{pmatrix}a\\c\end{pmatrix}\begin{pmatrix}a^*&c^*\end{pmatrix}+\begin{pmatrix}b\\d\end{pmatrix}\begin{pmatrix}b^*&d^*\end{pmatrix}=MM^\dagger.$$

::: definizione Traccia parziale
La **matrice densità ridotta** di Ada è

$$\rho_A=\operatorname{Tr}_B\ket\Psi\bra\Psi=\sum_k\bra{k}_B\,\ket\Psi\bra\Psi\,\ket{k}_B,$$

dove $k$ corre su una base qualunque del qubit di Bruno.
:::

::: lettura Le righe si moltiplicano
{"w":428,"h":160,"items":[{"t":"text","p":[92,26],"s":"ampiezze","size":14,"c":"muted"},{"t":"rect","p":[38,44,108,44],"c":"force","r":6,"vuoto":true,"parte":"u"},{"t":"text","p":[65,73],"s":"a","size":21,"c":"ax","i":true,"parte":"u"},{"t":"text","p":[119,73],"s":"b","size":21,"c":"ax","i":true,"parte":"u"},{"t":"text","p":[22,72],"s":"0","size":15,"c":"muted"},{"t":"rect","p":[38,96,108,44],"c":"accent","r":6,"vuoto":true,"parte":"v"},{"t":"text","p":[65,125],"s":"c","size":21,"c":"ax","i":true,"parte":"v"},{"t":"text","p":[119,125],"s":"d","size":21,"c":"ax","i":true,"parte":"v"},{"t":"text","p":[22,124],"s":"1","size":15,"c":"muted"},{"t":"arrow","p":[162,92,206,92],"c":"muted","w":2},{"t":"text","p":[318,26],"s":"metà di sinistra","size":14,"c":"muted"},{"t":"rect","p":[222,44,92,44],"c":"force","r":6,"vuoto":true,"parte":"u"},{"t":"text","p":[268,72],"s":"a² + b²","size":17,"c":"ax","i":true,"parte":"u"},{"t":"rect","p":[320,44,92,44],"c":"force2","r":6,"vuoto":true,"parte":"m"},{"t":"text","p":[366,72],"s":"ac + bd","size":17,"c":"ax","i":true,"parte":"m"},{"t":"rect","p":[222,96,92,44],"c":"force2","r":6,"vuoto":true,"parte":"m"},{"t":"text","p":[268,124],"s":"ac + bd","size":17,"c":"ax","i":true,"parte":"m"},{"t":"rect","p":[320,96,92,44],"c":"accent","r":6,"vuoto":true,"parte":"v"},{"t":"text","p":[366,124],"s":"c² + d²","size":17,"c":"ax","i":true,"parte":"v"}]}
---
$$\rho_A=\begin{pmatrix}\parte{u}{a^2+b^2}&\parte{m}{ac+bd}\\\parte{m}{ac+bd}&\parte{v}{c^2+d^2}\end{pmatrix}$$

[u] la prima riga : la probabilità che Ada legga $0$
[v] la seconda riga : la probabilità che legga $1$
[m] riga per riga : quanto le due righe sono allineate. Se sono perpendicolari l'accordo è zero
:::

(Le ampiezze della figura sono reali; con quelle complesse la seconda riga va coniugata.)

::: legge Assenza di segnali a distanza
Le probabilità di Ada dipendono soltanto da $\rho_A$. Qualunque porta o misura Bruno applichi al proprio qubit, finché non comunica il risultato $\rho_A$ resta uguale.
:::

L'intreccio quindi **non trasporta messaggi**. Il legame si vede soltanto confrontando i due elenchi di risposte, e il confronto viaggia per vie ordinarie.

**Quanto manca ad Ada.** Per una coppia in uno stato puro la lunghezza $\ell$ del punto di Ada e il [legame](unit:sistemi-composti-ed-entanglement-2) $C$ soddisfano $\ell^2+C^2=1$. Gli autovalori di $\rho_A$ sono i pesi $\tfrac{1\pm\ell}2$ della forma di Schmidt, e quelli di $\rho_B$ sono gli stessi.

::: legge Uguaglianza delle entropie
Se la coppia è in uno stato puro, le due metà hanno la stessa entropia: $S(\rho_A)=S(\rho_B)$. È un bit per una coppia di Bell, zero per un prodotto.
:::

Con le monete ordinarie accade il contrario: chi sa tutto della coppia sa tutto di ogni moneta. Qui le parti possono essere **più** ignote dell'intero.

**Il cammino inverso.** Ogni matrice densità si può leggere come metà di uno stato puro più grande. Se $\rho=\sum_kp_k\ket{e_k}\bra{e_k}$, basta la coppia $\sum_k\sqrt{p_k}\,\ket{e_k}\ket{k}$. Si dice che la si è **purificata**. Una sorgente difettosa e una metà di coppia sono, per chi le riceve, la stessa cosa: spesso il difetto è proprio questo, un legame con qualcosa che nessuno sta guardando.

::: metodo Calcolo dello stato ridotto
1. Metti le ampiezze in una tabella, con la parte che interessa sulle righe.
2. Moltiplica ogni riga per ogni riga, coniugando la seconda: sono gli elementi di $\rho$.
3. Controlla che la diagonale sommi a $1$.
4. Ricava il punto, la lunghezza $\ell$ e i pesi $\tfrac{1\pm\ell}2$.
:::

::: approfondimento Stati ridotti di un sistema casuale
Prendi venti qubit in uno stato puro scelto a caso e guardane dieci. Quanto sono ignoti? Al massimo dieci bit. Don Page calcolò nel $1993$ la media: circa $9{,}28$ bit, cioè il massimo meno $0{,}72$. Più il sistema è grande, più ogni sua metà somiglia al puro caso, anche se l'intero è uno stato preciso. È uno dei modi in cui si spiega perché un pezzo di materia isolato appaia caldo e disordinato a chi ne osserva una parte.
:::

## Le dimostrazioni {#dimostrazione}

**Le probabilità di Ada.** Ada legge $m$ e Bruno $k$ con probabilità $|\bra m\bra k\Psi\rangle|^2$. La probabilità di $m$, qualunque cosa legga Bruno, è la somma su $k$: $\sum_k\bra m\braket k\Psi\braket\Psi k\ket m=\bra m\rho_A\ket m$. $\square$

**Bruno gira il suo qubit.** Una porta $U$ su Bruno trasforma la tabella in $MU^{\mathsf T}$. Allora $\rho_A$ diventa $MU^{\mathsf T}(MU^{\mathsf T})^\dagger=M\,U^{\mathsf T}U^*M^\dagger=MM^\dagger$, perché $U^{\mathsf T}U^*=(U^\dagger U)^{\mathsf T}=I$. $\square$

**Bruno misura.** Misurare in una base diversa equivale a girare prima di misurare, e la somma sulle risposte è la stessa di prima. Per questo la base della traccia parziale è a piacere. $\square$

**Entropie uguali.** Con i valori singolari $M=\sigma_0u_0v_0^{\mathsf T}+\sigma_1u_1v_1^{\mathsf T}$. Allora $MM^\dagger$ ha autovalori $\sigma_0^2,\sigma_1^2$, e la matrice di Bruno, $M^{\mathsf T}M^*$, gli stessi. $\square$

## Esempi svolti {#esempi}

::: esempio Stato ridotto di una coppia sbilanciata
La coppia è $\tfrac{\sqrt3}2\ket{00}+\tfrac12\ket{11}$. Trova $\rho_A$ e l'entropia. Poi Bruno misura lungo $\ket+,\ket-$: che cosa riceve Ada?

**La metà.** Righe $(\tfrac{\sqrt3}2,0)$ e $(0,\tfrac12)$: $\rho_A=\begin{pmatrix}\tfrac34&0\\0&\tfrac14\end{pmatrix}$, entropia $0{,}81$ bit.

**La misura di Bruno.** Ognuna delle due risposte esce metà delle volte, e lascia ad Ada $\tfrac{\sqrt3}2\ket0\pm\tfrac12\ket1$.

**La lettura.** Sono i due stati a $\pm60°$, che alla pari danno $z=\tfrac12$: di nuovo $\begin{pmatrix}\tfrac34&0\\0&\tfrac14\end{pmatrix}$. Sono le due ricette della lezione precedente, e Bruno sceglie quale usare.
:::

::: esempio Stato ridotto con tre termini
$\ket\Psi=\tfrac{\ket{00}+\ket{01}+\ket{10}}{\sqrt3}$. Trova $\rho_A$, la lunghezza e il legame.

**La matrice.** Righe $\tfrac1{\sqrt3}(1,1)$ e $\tfrac1{\sqrt3}(1,0)$: $\rho_A=\tfrac13\begin{pmatrix}2&1\\1&1\end{pmatrix}$.

**Il punto.** $x=\tfrac23$ e $z=\tfrac13$: $\ell=\tfrac{\sqrt5}3\approx0{,}745$.

**Il legame.** $C=2\bigl|0-\tfrac13\bigr|=\tfrac23$, e $\tfrac59+\tfrac49=1$. L'entropia è $0{,}55$ bit.
:::

::: esempio Perdita di coerenza da un residuo di calcolo
Un circuito porta $\ket+$ in $\tfrac{\ket0\ket{s_0}+\ket1\ket{s_1}}{\sqrt2}$, dove $s$ è un qubit di servizio che nessuno guarda più, e $\braket{s_0}{s_1}=\tfrac12$. Che cosa resta del qubit principale?

**La matrice.** Diagonale $\tfrac12,\tfrac12$, e fuori $\tfrac12\braket{s_1}{s_0}=\tfrac14$.

**L'effetto.** $x=\tfrac12$: una misura lungo $\ket+,\ket-$ dà $\ket+$ nel $75\%$ dei casi, contro il $100\%$ di prima.

**La lettura.** È il prezzo dello [scarto lasciato in giro](unit:porte-a-piu-qubit-3), scritto con una matrice densità. Se i due stati di servizio fossero uguali il danno sarebbe nullo, se fossero perpendicolari sarebbe completo.
:::

```python Metà di una coppia, mentre l'altra viene misurata
from math import cos, log2, radians, sin, sqrt

def meta(a, b, c, d):
    """Il punto (x, z) della parte di sinistra, per ampiezze reali."""
    return 2 * (a * c + b * d), a * a + b * b - c * c - d * d

def entropia(x, z):
    l = sqrt(x * x + z * z)
    return abs(sum(p * log2(p) for p in ((1 + l) / 2, (1 - l) / 2) if p > 1e-12))

stati = {"Bell": (1, 0, 0, 1), "sbilanciata": (sqrt(3), 0, 0, 1), "tre termini": (1, 1, 1, 0)}
for nome, v in stati.items():
    n = sqrt(sum(k * k for k in v))
    a, b, c, d = (k / n for k in v)
    x, z = meta(a, b, c, d)
    print(f"{nome:12} x = {x:.3f}, z = {z:.3f}, {entropia(x, z):.3f} bit")
    for gradi in (0, 60, 90):
        u, w = cos(radians(gradi / 2)), sin(radians(gradi / 2))
        media, quote = [0, 0], []
        for p, q in ((u, w), (-w, u)):             # le due risposte di Bruno
            su, giu = a * p + b * q, c * p + d * q
            quote.append(su**2 + giu**2)
            media[0] += 2 * su * giu     # già pesata con la quota
            media[1] += su**2 - giu**2
        print(f"   Bruno a {gradi:2}°: {quote[0]:.3f} {quote[1]:.3f}  media {media[0] + 1e-9:.3f} {media[1] + 1e-9:.3f}")
>>> uscita
Bell         x = 0.000, z = 0.000, 1.000 bit
   Bruno a  0°: 0.500 0.500  media 0.000 0.000
   Bruno a 60°: 0.500 0.500  media 0.000 0.000
   Bruno a 90°: 0.500 0.500  media 0.000 0.000
sbilanciata  x = 0.000, z = 0.500, 0.811 bit
   Bruno a  0°: 0.750 0.250  media 0.000 0.500
   Bruno a 60°: 0.625 0.375  media 0.000 0.500
   Bruno a 90°: 0.500 0.500  media 0.000 0.500
tre termini  x = 0.667, z = 0.333, 0.550 bit
   Bruno a  0°: 0.667 0.333  media 0.667 0.333
   Bruno a 60°: 0.872 0.128  media 0.667 0.333
   Bruno a 90°: 0.833 0.167  media 0.667 0.333
```

Le quote delle due risposte cambiano con la direzione di Bruno. La media resta, riga dopo riga, quella scritta in alto.

## Gli errori tipici {#errori}

::: errore Segnalazione tramite intreccio
«Bruno misura e all'istante lo stato di Ada diventa $\ket0$ oppure $\ket1$.» Vero per chi conosce la risposta di Bruno. Ada, che la ignora, ha la stessa matrice densità di prima, e nessuna misura le dice che è successo qualcosa.
:::

::: errore Vettore di stato attribuito a un singolo qubit
In un registro intrecciato la domanda «in quale $\ket\psi$ è il qubit $3$?» ha risposta soltanto se quel qubit è separato da tutti gli altri. Negli altri casi la risposta è una matrice densità.
:::

::: errore Ricostruzione dell'intero dalle parti
$\tfrac{\ket{00}+\ket{11}}{\sqrt2}$ e $\tfrac{\ket{00}-\ket{11}}{\sqrt2}$ hanno le stesse due metà, entrambe $\tfrac12I$, e sono stati perpendicolari. Le matrici ridotte dicono tutto delle parti e tacciono sul confronto.
:::

## Esercizi {#esercizi}

::: esercizio Traccia parziale di uno stato assegnato [base]
$\ket\Psi=\tfrac1{\sqrt{10}}(2,1,1,2)$, nell'ordine $00,01,10,11$. Trova $\rho_A$.
>>> soluzione
**Le righe.** $\tfrac1{\sqrt{10}}(2,1)$ e $\tfrac1{\sqrt{10}}(1,2)$.
---
**La matrice.** Diagonale $\tfrac5{10},\tfrac5{10}$, fuori $\tfrac{2+2}{10}$: $\rho_A=\begin{pmatrix}0{,}5&0{,}4\\0{,}4&0{,}5\end{pmatrix}$.
:::

::: esercizio Probabilità locali lungo due assi [base]
Per lo stato dell'esercizio precedente, con quale probabilità Ada legge $\ket+$? Quanto vale il legame?
>>> soluzione
**La lettura.** $x=0{,}8$: $\tfrac{1{,}8}2=0{,}9$.
---
**Il legame.** $z=0$ e $\ell=0{,}8$, quindi $C=\sqrt{1-0{,}64}=0{,}6$. Con il determinante: $2\cdot\tfrac{4-1}{10}=0{,}6$.
:::

::: esercizio Purificazione di una miscela [medio]
Una sorgente manda $\ket0$ nel $90\%$ dei casi e $\ket1$ negli altri. Scrivi una coppia in uno stato puro di cui il suo qubit sia una metà. Quanto è legata?
>>> soluzione
**La coppia.** $\sqrt{0{,}9}\ket{00}+\sqrt{0{,}1}\ket{11}$: le righe sono perpendicolari, e la diagonale è $0{,}9;0{,}1$.
---
**Il legame.** $2\sqrt{0{,}09}=0{,}6$.
---
**Altre risposte.** Girando il secondo qubit con una porta qualunque si ottengono altre purificazioni, tutte con la stessa metà.
:::

::: esercizio Perdita di un qubit di uno stato GHZ [medio]
Nello stato $\tfrac{\ket{000}+\ket{111}}{\sqrt2}$ si perde il qubit di destra. Quale matrice densità resta agli altri due? È uno stato intrecciato?
>>> soluzione
**La somma.** Il qubit perso valeva $0$ con $\ket{00}$ davanti, o $1$ con $\ket{11}$: $\rho=\tfrac12\ket{00}\bra{00}+\tfrac12\ket{11}\bra{11}$.
---
**L'intreccio.** È svanito. Una moneta e due copie del suo risultato danno la stessa matrice: i due qubit sono concordi, come due fotocopie.
:::

::: esercizio Invarianza dello stato ridotto [avanzato]
Bruno misura la sua metà di $\cos\tfrac\theta2\ket{00}+\sin\tfrac\theta2\ket{11}$ lungo una direzione a $\beta$ gradi dalla verticale. Trova le quote delle due risposte e gli stati di Ada, e verifica che la media è $(0,\cos\theta)$ nel piano $x,z$.
>>> soluzione
**Gli stati.** La risposta $+$ lascia, senza normalizzare, $\bigl(\cos\tfrac\theta2\cos\tfrac\beta2,\ \sin\tfrac\theta2\sin\tfrac\beta2\bigr)$; la risposta $-$ lascia $\bigl(-\cos\tfrac\theta2\sin\tfrac\beta2,\ \sin\tfrac\theta2\cos\tfrac\beta2\bigr)$.
---
**Le quote.** Sono i quadrati delle lunghezze: $\tfrac{1\pm\cos\theta\cos\beta}2$.
---
**La media.** Per $z$ si sommano le differenze dei quadrati: $\cos^2\tfrac\theta2-\sin^2\tfrac\theta2=\cos\theta$, perché $\cos^2\tfrac\beta2+\sin^2\tfrac\beta2=1$. Per $x$ i due doppi prodotti sono opposti: $0$. L'angolo $\beta$ è sparito. $\square$
:::

## Hai capito? {#domande}

::: domanda Entropia del tutto e delle parti
Una coppia di Bell è in uno stato puro. Quanti bit mancano a chi conosce l'intera coppia? E a chi ha soltanto una metà?
(x) Zero, e uno. | L'intero ha entropia nulla, ogni metà è nel centro della palla.
( ) Zero, e zero: chi sa tutto dell'intero sa tutto delle parti. | Vale per gli oggetti ordinari. Qui la notizia sta nel confronto.
( ) Due, e uno. | Due bit mancherebbero se le due metà fossero monete indipendenti.
:::

::: domanda Impossibilità di trasmettere con sole coppie
Bruno vuole mandare un bit ad Ada. Hanno mille coppie di Bell. Per dire «uno» misura tutte le sue metà lungo $z$, per dire «zero» lungo $x$. Funziona?
( ) Sì, con un numero di coppie più grande. | La differenza è zero, qualunque sia il numero.
( ) Sì: nel primo caso Ada trova $\ket0$ e $\ket1$, nel secondo $\ket+$ e $\ket-$. | Sono due ricette della stessa matrice densità, e nessuna misura le separa.
(x) No: in entrambi i casi ogni qubit di Ada è a caso. | $\rho_A=\tfrac12I$ resta uguale qualunque cosa faccia Bruno.
:::

::: domanda Diagnosi di una perdita di coerenza
Un qubit che dovrebbe essere in $\ket+$ ha matrice densità $\tfrac12I$. Quale spiegazione è compatibile?
(x) Si è intrecciato al massimo con qualcosa che non controlliamo. | Metà di una coppia di Bell ha proprio questa matrice.
( ) Ha perso un poco di accordo, circa metà. | Metà dell'accordo lascerebbe $\tfrac14$ fuori dalla diagonale.
( ) È stato girato per errore in $\ket0$. | $\ket0$ è puro, e la sua matrice ha un $1$ sulla diagonale.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Lo stato di una parte è $\rho_A=MM^\dagger$: le righe della tabella, moltiplicate fra loro.
- Le due metà di una coppia pura hanno la stessa entropia, da zero a un bit.
- Bruno sceglie la ricetta, mai il punto: con l'intreccio non si trasmettono messaggi.
- Una miscela si può sempre leggere come un legame con qualcosa che è rimasto fuori dal conto.
:::

**Prima di questa lezione**: [Stati misti e matrice densità](unit:matrici-densita-e-canali-1); [Stati separabili e stati intrecciati](unit:sistemi-composti-ed-entanglement-2).

**Dopo questa lezione**: [Canali quantistici](unit:matrici-densita-e-canali-3).

**Per approfondire**: M. A. Nielsen, I. L. Chuang, *Quantum Computation and Quantum Information*, sezioni 2.4.3 e 2.5; D. N. Page, «Average entropy of a subsystem», 1993; N. D. Mermin, *Quantum Computer Science*, capitolo 1.
