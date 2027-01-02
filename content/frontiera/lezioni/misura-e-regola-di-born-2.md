---
unit: misura-e-regola-di-born-2
titolo: La regola di Born
sottotitolo: Una domanda è una base, una risposta è una proiezione
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Trasmissione attraverso filtri successivi
La luce che esce da uno schermo è polarizzata in verticale, e la vorresti orizzontale. Hai soltanto filtri polarizzatori, che sanno fare una cosa sola: togliere luce. Un filtro orizzontale la toglie tutta. Con un filtro a $45°$ davanti ne passa un quarto. Quanti filtri servono per ruotarla di $90°$ perdendone meno del dieci per cento?
:::

Il trucco dei due filtri compare già in [Interferometria di fase](unit:qubit-4). Qui lo prendiamo sul serio: ogni filtro fa una domanda, e chi passa non è più quello di prima. La regola che dice quanto passa e in che stato è la stessa per i fotoni, per gli spin e per i registri di qubit.

## L'idea in parole {#idea}

::: idea L'ombra su due muri
Un'asta lunga un metro sta in un angolo della stanza, appoggiata dove capita. Fa un'ombra sul muro di sinistra e una su quello di destra. Per il teorema di Pitagora i quadrati delle due ombre sommano sempre a uno. Lo stato è l'asta, la domanda è la coppia di muri, le probabilità delle due risposte sono i **quadrati delle ombre**.
:::

Cambiare domanda vuol dire girare la stanza attorno all'asta: ombre diverse, stessa somma. Ed è per questo che la probabilità è un quadrato. Nessun'altra potenza sommerebbe a uno per ogni orientazione.

L'analogia ha due limiti.

- L'asta resta ferma mentre se ne guardano le ombre. Lo stato, dopo la risposta, è il muro che ha risposto.
- Le ombre si vedono tutte e due. Una misura dà una risposta sola, e i quadrati si riconoscono dalle frequenze.

## L'esperimento guidato {#esperimento}

Fotoni polarizzati a $0°$ incontrano filtri a $30°$, $60°$ e $90°$, in quest'ordine.

::: previsione Inserimento di un filtro intermedio
Con due filtri, a $45°$ e a $90°$, esce il $25\%$ dei fotoni. Con i tre filtri quanti ne escono?
( ) Meno del $25\%$, perché c'è un ostacolo in più.
( ) $25\%$
(x) $42\%$
( ) $75\%$
>>> esito
Ogni passo è di $30°$ e lo supera il $\cos^230°=75\%$ dei fotoni. Tre passi: $0{,}75^3\approx42\%$. Passi più piccoli costano molto meno, perché per angoli piccoli il coseno è quasi uno.
:::

::: laboratorio misura
{"vista":"filtri","stato":0,"filtri":[30,60,90]}
---
Togli il filtro di mezzo: sale o scende la luce in uscita? Toglili tutti e due i primi. Poi cerca, con tre filtri, la disposizione che ne fa passare di più senza cambiare l'ultimo.
:::

Il massimo si ha dividendo l'angolo in parti uguali. Con $n$ filtri passa la quota $\left(\cos^2\tfrac{90°}n\right)^n$: è il conto di [Misura senza interazione](unit:doppia-fenditura-e-ampiezze-4), e il $90\%$ si raggiunge con $24$ filtri.

## Il formalismo {#formalismo}

::: definizione Misura come scelta di una base
Una misura completa su un sistema con $N$ stati di base si descrive con $N$ vettori $\ket{b_1},\dots,\ket{b_N}$ di lunghezza $1$ e perpendicolari a due a due. Ogni vettore è una risposta possibile.
:::

::: legge Regola di Born
Se il sistema è nello stato $\ket\psi$, la risposta $k$ esce con probabilità

$$p_k=|\braket{b_k}{\psi}|^2,$$

e subito dopo il sistema è nello stato $\ket{b_k}$.
:::

::: lettura Due ombre e un triangolo rettangolo
{"w":420,"h":232,"items":[{"t":"arrow","p":[200,158,257.8,28.3],"c":"accent","w":2.4,"parte":"b"},{"t":"arrow","p":[200,158,70.3,100.2],"c":"force2","w":2.4,"parte":"c"},{"t":"arrow","p":[200,158,313.0,97.9],"c":"force","w":3.6,"parte":"v"},{"t":"line","p":[313.0,97.9,241.0,65.9],"c":"muted","w":1.6,"dash":true},{"t":"line","p":[313.0,97.9,272.0,190.1],"c":"muted","w":1.6,"dash":true},{"t":"line","p":[200,158,241.0,65.9],"c":"accent","w":6,"parte":"b"},{"t":"line","p":[200,158,272.0,190.1],"c":"force2","w":6,"parte":"c"},{"t":"line","p":[200,158,329.7,215.8],"c":"force2","w":1.6,"dash":true,"parte":"c"},{"t":"text","p":[265.1,17.8],"s":"b₀","size":18,"c":"accent","i":true,"parte":"b"},{"t":"text","p":[52.0,98.1],"s":"b₁","size":18,"c":"force2","i":true,"parte":"c"},{"t":"text","p":[331.0,101.9],"s":"ψ","size":20,"c":"force","i":true,"parte":"v"}]}
---
$$\parte{v}{\ket\psi}=\parte{b}{\braket{b_0}{\psi}}\,\ket{b_0}+\parte{c}{\braket{b_1}{\psi}}\,\ket{b_1},\qquad \parte{b}{p_0}+\parte{c}{p_1}=1$$

[v] $\ket\psi$ : lo stato, un vettore di lunghezza $1$
[b] $\braket{b_0}{\psi}$ : l'ombra sul primo asse; il suo quadrato è la probabilità della prima risposta
[c] $\braket{b_1}{\psi}$ : l'ombra sul secondo, qui negativa: il segno sparisce nel quadrato
:::

Con la base $\ket0,\ket1$ si ritrova la porta di misura della lezione precedente. Con un'altra base serve uno strumento diverso, oppure lo stesso strumento e una porta prima.

::: metodo Misura in una base arbitraria
1. Trova la porta unitaria $U$ che manda $\ket{b_k}$ in $\ket k$. Le sue righe sono i vettori $\bra{b_k}$.
2. Applica $U$ allo stato.
3. Misura con la porta di misura: esce $k$ con probabilità $|\braket{b_k}{\psi}|^2$.
4. Se serve anche lo stato $\ket{b_k}$, applica la porta inversa $U^\dagger$.
:::

Per la base $\ket+,\ket-$ la porta è $H$. Per la polarizzazione inclinata di $\vartheta$ è una rotazione.

**Proiettori.** La matrice $P_k=\ket{b_k}\bra{b_k}$ prende un vettore e ne restituisce l'ombra lungo $\ket{b_k}$. Applicarla due volte è come applicarla una: $P_k^2=P_k$. Con i proiettori la regola prende la forma più generale.

$$p_k=\bra\psi P_k\ket\psi,\qquad \ket\psi\ \longrightarrow\ \frac{P_k\ket\psi}{\sqrt{p_k}},\qquad \sum_kP_k=I.$$

Ora un proiettore può anche avere rango maggiore di uno, cioè proiettare su un piano intero. Misurare il qubit di sinistra di una coppia significa usare $P_0=\ket0\bra0\otimes I$ e $P_1=\ket1\bra1\otimes I$: sono i due mucchi di carte. Una domanda così è meno indiscreta, e lascia intatto tutto ciò che non chiede.

::: approfondimento Origine storica della regola
Max Born propose nel $1926$ che la funzione d'onda desse la probabilità di un urto. Nel testo scrisse che la probabilità era l'ampiezza stessa. In una nota aggiunta mentre correggeva le bozze precisò: il suo quadrato. Quella nota gli valse il premio Nobel del $1954$. Trent'anni dopo l'articolo di Born, Andrew Gleason dimostrò che, dalle tre dimensioni in su, il quadrato è l'unica regola che assegna probabilità coerenti a tutte le basi.
:::

## Le dimostrazioni {#dimostrazione}

**Le probabilità sommano a uno.** I vettori $\ket{b_k}$ sono una base ortonormale, quindi $\ket\psi=\sum_kc_k\ket{b_k}$ con $c_k=\braket{b_k}{\psi}$. Il quadrato della lunghezza è $\braket\psi\psi=\sum_{j,k}\bar c_jc_k\braket{b_j}{b_k}=\sum_k|c_k|^2=1$. $\square$

**Il metodo con la porta.** Se $U=\sum_k\ket k\bra{b_k}$, allora $\bra kU\ket\psi=\braket{b_k}\psi$: la porta di misura, applicata a $U\ket\psi$, dà $k$ con la probabilità voluta. $U$ è unitaria perché manda una base ortonormale in una base ortonormale. $\square$

**I passi uguali sono i migliori.** Con due filtri intermedi agli angoli $x$ e $90°$, la quota che passa è $\cos^2x\,\cos^2(90°-x)=\tfrac14\sin^22x$, massima per $x=45°$. In una fila più lunga, se due passi consecutivi fossero diversi, spostare il filtro fra i due a metà farebbe passare più luce, per lo stesso conto: $\cos a\cos b=\tfrac{\cos(a+b)+\cos(a-b)}2$ cresce quando $a$ e $b$ si avvicinano. Quindi nella fila migliore i passi sono tutti uguali. $\square$

## Esempi svolti {#esempi}

::: esempio Probabilità in due basi
Lo stato è $\ket\psi=0{,}6\ket0+0{,}8\ket1$. Quali sono le probabilità nella base $\ket0,\ket1$? E nella base $\ket+,\ket-$? E se il segno del secondo termine fosse meno?

**Prima base.** $0{,}36$ e $0{,}64$: molta incertezza.

**Seconda base.** $\braket+\psi=\tfrac{0{,}6+0{,}8}{\sqrt2}$, e $p_+=\tfrac{1{,}96}2=0{,}98$. Quasi certezza.

**Con il segno meno.** Nella prima base nulla cambia. Nella seconda $p_+=\tfrac{0{,}04}2=0{,}02$: la risposta si capovolge.
:::

::: esempio Lenti polarizzate davanti a uno schermo
Gli occhiali polarizzati lasciano passare la luce verticale. Uno schermo emette luce polarizzata a $45°$, un altro luce orizzontale. Quanta ne arriva agli occhi? E inclinando la testa di $20°$ davanti al secondo?

**Il primo.** $\cos^245°=50\%$: lo schermo si vede, più scuro.

**Il secondo.** $\cos^290°=0$: nero. Con la testa inclinata l'angolo diventa $70°$, e passa $\cos^270°\approx 12\%$.

**La lettura.** Per questo alcuni schermi da usare all'aperto emettono luce a $45°$: restano leggibili con gli occhiali in verticale e in orizzontale.
:::

::: esempio Misura della parità di due qubit
Due qubit sono in $\tfrac12\bigl(\ket{00}+\ket{01}+\ket{10}+\ket{11}\bigr)$. Si chiede soltanto se le due cifre sono uguali, senza chiedere quali sono. Con quale probabilità la risposta è sì, e che cosa resta?

**Il proiettore.** $P=\ket{00}\bra{00}+\ket{11}\bra{11}$ tiene due configurazioni: $\tfrac14+\tfrac14=\tfrac12$.

**Lo stato.** $\tfrac{\ket{00}+\ket{11}}{\sqrt2}$: una coppia intrecciata, nata da una domanda.

**La lettura.** Misurando i due qubit separatamente si sarebbe saputo di più, e il legame sarebbe andato perduto. La correzione degli errori vive di domande come questa.
:::

```python Una fila di filtri
from math import cos, pi
from random import Random

def passa(angoli, r):
    direzione = 0
    for filtro in angoli:
        if r.random() >= cos((filtro - direzione) * pi / 180) ** 2:
            return False
        direzione = filtro
    return True

r = Random(8)
print("filtri  contati  previsti")
for n in (1, 2, 3, 9, 24, 90):
    angoli = [90 * k / n for k in range(1, n + 1)]
    contati = sum(passa(angoli, r) for _ in range(10000))
    previsti = 10000 * cos(pi / 2 / n) ** (2 * n)
    print(f"{n:6} {contati:8} {previsti:9.0f}")
>>> uscita
filtri  contati  previsti
     1        0         0
     2     2587      2500
     3     4185      4219
     9     7603      7591
    24     9059      9022
    90     9733      9730
```

Ogni filtro dimentica la direzione di prima: nel programma basta una riga, `direzione = filtro`. È il passaggio «lo stato diventa la risposta» scritto in Python.

## Gli errori tipici {#errori}

::: errore Quadrato calcolato prima della proiezione
Dalle probabilità $0{,}36$ e $0{,}64$ nella base $\ket0,\ket1$ è impossibile ricavare quelle nella base $\ket+,\ket-$: servono le ampiezze, con i segni. L'esempio dà $98\%$ oppure $2\%$ secondo il segno.
:::

::: errore Angolo di polarizzazione e angolo di Bloch
Due polarizzazioni perpendicolari formano $90°$ nello spazio e $180°$ sulla sfera di Bloch. Nella formula $\cos^2\vartheta$ l'angolo è quello fra i vettori; con l'angolo sulla sfera si scrive $\cos^2\tfrac\theta2$.
:::

::: errore Filtro inteso come selezione
Se fosse una selezione, dopo un filtro a $45°$ nessuno di quelli verticali potrebbe superarne uno orizzontale. Invece ne passa metà. Il filtro dà una direzione nuova a chi lo attraversa.
:::

## Esercizi {#esercizi}

::: esercizio Probabilità nella base di Hadamard [base]
Lo stato è $\tfrac1{\sqrt5}\bigl(\ket0+2\ket1\bigr)$. Calcola le probabilità nella base $\ket0,\ket1$ e nella base $\ket+,\ket-$. Quale delle due domande ha la risposta più prevedibile?
>>> soluzione
**Prima base.** $\tfrac15$ e $\tfrac45$.
---
**Seconda base.** $\braket+\psi=\tfrac{1+2}{\sqrt{10}}$, quindi $p_+=\tfrac9{10}$ e $p_-=\tfrac1{10}$.
---
**Il confronto.** La seconda: si indovina nove volte su dieci contro otto.
:::

::: esercizio Trasmissione attraverso quattro filtri [base]
Fotoni a $0°$ attraversano filtri a $20°$, $40°$, $60°$ e $90°$. Quale passaggio ne ferma di più? Quanti ne escono, in percentuale?
>>> soluzione
**I passi.** $20°$, $20°$, $20°$ e $30°$. Con $\cos^220°\approx0{,}883$ e $\cos^230°=0{,}75$, l'ultimo è il più severo.
---
**In uscita.** $0{,}883^3\cdot0{,}75\approx 0{,}516$, il $52\%$. Con quattro passi uguali di $22{,}5°$ sarebbe $53\%$.
:::

::: esercizio Matrice di un proiettore [medio]
Scrivi la matrice $P=\ket+\bra+$, verifica che $P^2=P$, applicala a $\ket0$ e ricava da lì probabilità e stato finale. Che cosa dà $I-P$?
>>> soluzione
**La matrice.** $P=\tfrac12\begin{pmatrix}1&1\\1&1\end{pmatrix}$, e $P^2=\tfrac14\begin{pmatrix}2&2\\2&2\end{pmatrix}=P$.
---
**Su $\ket0$.** $P\ket0=\tfrac12\begin{pmatrix}1\\1\end{pmatrix}$, di lunghezza al quadrato $\tfrac12$: è la probabilità. Dividendo per $\sqrt{\tfrac12}$ si ha $\ket+$.
---
**$I-P$** è $\ket-\bra-$, il proiettore dell'altra risposta.
:::

::: esercizio Misura di un sistema a tre livelli [medio]
Un sistema con tre stati di base è in $\tfrac13(2,-1,2)$. Si misura nella base $\tfrac1{\sqrt2}(1,1,0)$, $\tfrac1{\sqrt2}(1,-1,0)$, $(0,0,1)$. Verifica che è una base ortonormale e calcola le tre probabilità.
>>> soluzione
**La base.** Le lunghezze sono $1$; i prodotti sono $\tfrac12(1-1)=0$, $0$ e $0$.
---
**Le ombre.** $\tfrac{2-1}{3\sqrt2}$, $\tfrac{2+1}{3\sqrt2}$, $\tfrac23$.
---
**Le probabilità.** $\tfrac1{18}$, $\tfrac9{18}$, $\tfrac49=\tfrac8{18}$. La somma è $1$.
:::

::: esercizio Circuito per la misura della parità [avanzato]
Ai due qubit dell'esempio se ne aggiunge un terzo, a destra, nello stato $\ket0$. Si applicano due porte controllate con bersaglio il terzo, una con controllo il primo e una con controllo il secondo, e si misura solo il terzo. Mostra che la risposta è la parità, e che gli altri due restano nello stato previsto dal proiettore. Perché misurare i due qubit e poi confrontare le risposte è diverso?
>>> soluzione
**Le porte.** Mandano $\ket{xy}\ket0$ in $\ket{xy}\ket{x\oplus y}$. Lo stato diventa $\tfrac12\bigl(\ket{00}+\ket{11}\bigr)\ket0+\tfrac12\bigl(\ket{01}+\ket{10}\bigr)\ket1$.
---
**La misura del terzo** dà $0$ con probabilità $\tfrac12$ e lascia $\tfrac{\ket{00}+\ket{11}}{\sqrt2}$: è ciò che prescrive $P$.
---
**La differenza.** Misurando entrambi si ottiene la stessa parità, ma lo stato finale è $\ket{00}$ oppure $\ket{11}$: una traccia del valore è uscita dal registro, e il legame è rotto.
:::

## Hai capito? {#domande}

::: domanda Rimozione del filtro intermedio
Luce verticale attraversa un filtro a $45°$ e uno orizzontale. Si toglie il primo. Che cosa accade alla luce in uscita?
( ) Raddoppia, perché il filtro a $45°$ ne fermava metà. | Quel filtro fermava metà della luce, e rendeva passabile l'altra metà.
(x) Sparisce del tutto. | Il filtro orizzontale incontra ora luce verticale, perpendicolare.
( ) Resta la stessa. | Da un quarto si passa a zero.
:::

::: domanda Informazione incompleta da una sola base
Uno stato dà $50\%$ e $50\%$ nella base $\ket0,\ket1$. Che cosa darà nella base $\ket+,\ket-$?
( ) Ancora $50\%$ e $50\%$. | Vale per $\ket i$, e altri stati danno risposte diverse.
(x) Dipende dalla fase fra le due ampiezze. | Le probabilità in una base non la rivelano.
( ) Certamente $\ket+$. | Vale per $\ket+$, e $\ket-$ dà il contrario.
:::

::: domanda Proiettori di rango maggiore di uno
Un proiettore ha rango $2$ su uno spazio di dimensione $4$. Se la risposta è quella, che cosa si sa dello stato dopo?
( ) È completamente determinato dalla risposta. | Vale per un proiettore di rango $1$.
( ) Nulla, perché la misura è incompleta. | Due delle quattro dimensioni sono state escluse.
(x) Che sta in un certo piano; dentro il piano dipende da com'era prima. | Una domanda parziale conserva ciò che non chiede.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una domanda completa è una base ortonormale; la risposta $k$ ha probabilità $|\braket{b_k}\psi|^2$.
- Dopo la risposta lo stato è la proiezione, riportata a lunghezza $1$.
- Per misurare in un'altra base si applica una porta e poi la misura consueta.
- Un filtro è una misura: tanti passi piccoli ruotano la luce quasi senza perderne.
- Le domande parziali, con proiettori di rango maggiore, disturbano meno.
:::

**Prima di questa lezione**: [La porta di misura](unit:misura-e-regola-di-born-1); [Prodotto scalare, basi ortonormali, proiezioni](unit:ortogonalita-e-minimi-quadrati-2).

**Dopo questa lezione**: [Distinguibilità di stati e limite di Helstrom](unit:misura-e-regola-di-born-3).

**Per approfondire**: M. Nielsen e I. Chuang, *Quantum Computation and Quantum Information*, sezione 2.2; J. J. Sakurai, *Meccanica quantistica moderna*, capitolo 1; M. Born, «Zur Quantenmechanik der Stoßvorgänge», 1926.
