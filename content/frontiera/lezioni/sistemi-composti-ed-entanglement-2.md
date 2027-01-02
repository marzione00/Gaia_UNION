---
unit: sistemi-composti-ed-entanglement-2
titolo: Stati separabili e stati intrecciati
sottotitolo: Riconoscere un legame, misurarlo, scioglierlo
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Criterio per riconoscere l'intreccio
Due laboratori ti mandano le loro coppie. La prima è $\tfrac1{\sqrt7}(2,1,-1,1)$, la seconda $\tfrac1{\sqrt{10}}(2,1,-2,-1)$: le quattro ampiezze di $\ket{00},\ket{01},\ket{10},\ket{11}$. I numeri si somigliano. Una delle due coppie è fatta di due qubit che non si conoscono, l'altra di due qubit legati quasi quanto è possibile. Quale? E quanto?
:::

La lezione precedente ha dato la definizione. Qui la si trasforma in un conto di dieci secondi, che in più misura **quanto** i due sono legati, e mostra che ogni coppia, anche la più complicata, è una versione girata di un caso semplicissimo.

## L'idea in parole {#idea}

::: idea L'area fra due frecce
Disegna le due righe della tabella come due frecce nel piano. Se sono allineate, il parallelogramma che formano è schiacciato e ha area zero: prodotto. Se sono perpendicolari e lunghe uguali, l'area è la più grande possibile: legame massimo. In mezzo, l'area misura il legame. Quell'area ha un nome vecchio di secoli, **determinante**.
:::

Girare il qubit di destra gira insieme le due frecce, e l'area resta uguale. Girare quello di sinistra le mescola, ma con una rotazione, e l'area resta ancora uguale. Ada e Bruno possono fare ciò che vogliono, ciascuno al proprio qubit: il legame non cambia.

L'analogia ha due limiti.

- Le frecce si disegnano nel piano solo se le ampiezze sono reali. Con ampiezze complesse il determinante funziona allo stesso modo, il disegno meno.
- Un'area si calcola guardando la tabella. In laboratorio la tabella va ricostruita con molte misure, oppure si guarda quanto sono casuali i singoli qubit.

## L'esperimento guidato {#esperimento}

Nel laboratorio la prima coppia del problema. Le quattro ampiezze si scrivono prima di normalizzare, e il laboratorio divide per la lunghezza.

::: previsione Lunghezza del vettore di Bloch ridotto
Le righe sono $(2,1)$ e $(-1,1)$, quasi perpendicolari. Quanto è lunga, sulla sfera, la freccia che resta a ogni qubit da solo? Lunghezza $1$ vuol dire uno stato pieno, $0$ una moneta in ogni direzione.
( ) $1$
(x) $0{,}52$
( ) $0$
( ) $0{,}86$
>>> esito
Il legame vale $\tfrac67\approx0{,}857$, e la lunghezza è ciò che manca per completare il cerchio: $\sqrt{1-0{,}857^2}\approx0{,}515$. Più i due sono legati, meno ciascuno possiede da solo.
:::

::: laboratorio coppie
{"vista":"tabella","ampiezze":[2,1,-1,1]}
---
Scrivi la seconda coppia, $2,1,-2,-1$, e leggi i due fattori. Poi, partendo dalla prima, cambia una sola ampiezza fino ad annullare il legame. Quale valore serve al posto dell'ultimo $1$?
:::

La seconda coppia è $\tfrac{\ket0-\ket1}{\sqrt2}$ per $\tfrac{2\ket0+\ket1}{\sqrt5}$: due qubit che non si conoscono. Per la prima serve $d=-\tfrac12$, perché $2\cdot(-\tfrac12)=1\cdot(-1)$.

## Il formalismo {#formalismo}

::: legge Criterio del determinante
Lo stato $a\ket{00}+b\ket{01}+c\ket{10}+d\ket{11}$ è separabile se e solo se

$$ad-bc=0.$$
:::

Il **legame** della coppia, che nei libri si chiama *concurrence*, è

$$C=2\,|ad-bc|,\qquad 0\le C\le1.$$

Vale $0$ per i prodotti e $1$ per gli stati di Bell.

::: lettura Due tabelle a confronto
{"w":430,"h":192,"items":[{"t":"rect","p":[66,44,52,52],"c":"accent","vuoto":true,"r":4,"parte":"p"},{"t":"text","p":[92.0,76.0],"s":"½","size":17,"c":"ax","i":true,"parte":"p"},{"t":"rect","p":[118,44,52,52],"c":"accent","vuoto":true,"r":4,"parte":"p"},{"t":"text","p":[144.0,76.0],"s":"½","size":17,"c":"ax","i":true,"parte":"p"},{"t":"rect","p":[66,96,52,52],"c":"accent","vuoto":true,"r":4,"parte":"p"},{"t":"text","p":[92.0,128.0],"s":"½","size":17,"c":"ax","i":true,"parte":"p"},{"t":"rect","p":[118,96,52,52],"c":"accent","vuoto":true,"r":4,"parte":"p"},{"t":"text","p":[144.0,128.0],"s":"½","size":17,"c":"ax","i":true,"parte":"p"},{"t":"rect","p":[262,44,52,52],"c":"force","vuoto":true,"r":4,"parte":"e"},{"t":"text","p":[288.0,76.0],"s":"1/√2","size":17,"c":"ax","i":true,"parte":"e"},{"t":"rect","p":[314,44,52,52],"c":"force","vuoto":true,"r":4,"parte":"e"},{"t":"text","p":[340.0,76.0],"s":"0","size":17,"c":"ax","i":true,"parte":"e"},{"t":"rect","p":[262,96,52,52],"c":"force","vuoto":true,"r":4,"parte":"e"},{"t":"text","p":[288.0,128.0],"s":"0","size":17,"c":"ax","i":true,"parte":"e"},{"t":"rect","p":[314,96,52,52],"c":"force","vuoto":true,"r":4,"parte":"e"},{"t":"text","p":[340.0,128.0],"s":"1/√2","size":17,"c":"ax","i":true,"parte":"e"},{"t":"text","p":[118,28],"s":"righe uguali","size":15,"c":"accent","parte":"p"},{"t":"text","p":[314,28],"s":"righe diverse","size":15,"c":"force","parte":"e"},{"t":"text","p":[118,178],"s":"due qubit, ognuno col suo stato","size":13.5,"c":"muted","parte":"p"},{"t":"text","p":[314,178],"s":"uno stato per la coppia","size":13.5,"c":"muted","parte":"e"}]}
---
$$\parte{p}{\tfrac12\cdot\tfrac12-\tfrac12\cdot\tfrac12=0},\qquad \parte{e}{\tfrac1{\sqrt2}\cdot\tfrac1{\sqrt2}-0=\tfrac12}$$

[p] $C=0$ : ogni qubit è in $\ket+$, e ciascuno ha la sua freccia intera
[e] $C=1$ : una coppia di Bell: nessuna freccia, tutto sta nel confronto
:::

**Che cosa resta a ciascuno.** Per ogni qubit della coppia si possono misurare le tre medie $\langle X\rangle,\langle Y\rangle,\langle Z\rangle$, e formano una freccia. Se la coppia è in uno stato puro, le due frecce hanno la stessa lunghezza $\ell$, e

$$\ell^2+C^2=1.$$

È un modo pratico di scoprire l'intreccio senza guardare la coppia: se un qubit preparato con cura risponde a caso in **ogni** direzione, il resto della sua informazione è legato a qualcos'altro.

::: legge Forma di Schmidt
Ogni stato di una coppia si scrive, scegliendo una base adatta per ciascun qubit, con **due** soli termini:

$$\ket\Psi=\sqrt{p}\,\ket{e_0}\ket{f_0}+\sqrt{1-p}\,\ket{e_1}\ket{f_1},\qquad p=\frac{1+\ell}2.$$
:::

Il numero di termini è il **rango** della tabella: uno per i prodotti, due per gli intrecciati. È la scomposizione ai valori singolari, applicata a una tabella di ampiezze. E dice come fabbricare qualunque coppia: si parte da $\sqrt p\,\ket{00}+\sqrt{1-p}\,\ket{11}$, che chiede **una** porta controllata, e poi ognuno gira il proprio qubit.

::: metodo Analisi di una coppia
1. Scrivi la tabella e calcola $ad-bc$.
2. Se è zero, una riga non nulla dà il qubit $0$, e i coefficienti che la moltiplicano danno il qubit $1$.
3. Se è diverso da zero, calcola $C$, poi $\ell=\sqrt{1-C^2}$, poi i pesi $\tfrac{1\pm\ell}2$.
4. Per contarlo in bit: $S=-p\log_2p-(1-p)\log_2(1-p)$, l'entropia dei due pesi, che va da $0$ a $1$.
:::

::: approfondimento Monogamia dell'intreccio
Con tre qubit compare una regola nuova. Se il primo e il secondo sono legati al massimo, il terzo resta fuori: il loro stato è puro, quindi un prodotto con tutto il resto. Più in generale, i quadrati dei legami che un qubit ha con gli altri sommano a non più di $1$. Si chiama **monogamia** dell'intreccio. Una spia che volesse legarsi al qubit di Ada dovrebbe indebolire il legame con quello di Bruno, e i due se ne accorgerebbero confrontando qualche risposta.
:::

## Le dimostrazioni {#dimostrazione}

**Il determinante.** Se lo stato è un prodotto, $ad-bc=\alpha\gamma\cdot\beta\delta-\alpha\delta\cdot\beta\gamma=0$. Al contrario, se $ad=bc$ le due righe sono proporzionali: la tabella è una colonna di coefficienti per una riga, cioè un prodotto. $\square$

**Le porte locali conservano il legame.** $A\otimes B$ trasforma la tabella $M$ in $A\,M\,B^{\mathsf T}$, e il determinante di un prodotto è il prodotto dei determinanti. Una matrice unitaria ha determinante di modulo $1$, quindi $|\det M|$ resta uguale. $\square$

**La forma di Schmidt e la regola del cerchio.** La scomposizione ai valori singolari scrive $M=\sigma_0\,u_0v_0^{\mathsf T}+\sigma_1\,u_1v_1^{\mathsf T}$, con $u_k$ ortonormali e $v_k$ ortonormali. La lunghezza dello stato dà $\sigma_0^2+\sigma_1^2=1$, e $|\det M|=\sigma_0\sigma_1$. Con $p=\sigma_0^2$ il qubit $1$, misurato nella base $u_0,u_1$, dà le due risposte con probabilità $p$ e $1-p$; in ogni base perpendicolare a quell'asse le dà alla pari, perché i termini misti si annullano. La sua freccia è lunga $\ell=2p-1$. Infine

$$\ell^2+C^2=(2p-1)^2+4p(1-p)=1.\qquad\square$$

## Esempi svolti {#esempi}

::: esempio Prova del determinante su due coppie
Esamina con il metodo le due coppie del problema.

**La prima.** $ad-bc=\tfrac{2\cdot1-1\cdot(-1)}7=\tfrac37$. $C=\tfrac67\approx 0{,}857$, $\ell=\tfrac{\sqrt{13}}7\approx 0{,}515$, pesi $0{,}758$ e $0{,}242$. In bit, $S\approx0{,}80$.

**La seconda.** $\tfrac{2\cdot(-1)-1\cdot(-2)}{10}=0$. La prima riga dà $\tfrac{2\ket0+\ket1}{\sqrt5}$, i coefficienti $1$ e $-1$ danno $\tfrac{\ket0-\ket1}{\sqrt2}$.
:::

::: esempio Concentrazione dell'intreccio
La coppia $\sqrt{0{,}9}\,\ket{00}+\sqrt{0{,}1}\,\ket{11}$ dà quasi sempre $00$. Quanto è legata? Che cosa vede Ada misurando nella base $\ket+,\ket-$?

**Il legame.** $C=2\sqrt{0{,}9\cdot0{,}1}=0{,}6$, $\ell=0{,}8$, $S\approx0{,}47$ bit.

**La base $\ket+,\ket-$.** La freccia punta lungo $z$, quindi lungo $x$ le risposte sono alla pari.

**La lettura.** Un qubit da solo, in $\sqrt{0{,}9}\ket0+\sqrt{0{,}1}\ket1$, lungo $x$ darebbe $\ket+$ nell'$80\%$ dei casi. L'intreccio ha cancellato la fase.
:::

::: esempio Rimozione dell'intreccio con una porta
Ada e Bruno hanno $\tfrac{\ket{00}+\ket{11}}{\sqrt2}$ e vogliono tornare a due qubit indipendenti senza misurare. Ci riescono da lontano? E se Bruno misura?

**Con porte locali** no: $C$ resta $1$. Serve una porta controllata, quindi i due qubit devono incontrarsi.

**Con una misura** il legame si spezza subito: dopo la risposta lo stato è $\ket{00}$ oppure $\ket{11}$, due prodotti. Ada, che non conosce la risposta, continua a vedere una moneta.

**La lettura.** Distruggere un legame è facile, e l'ambiente lo fa di continuo. Crearlo richiede un incontro e una porta ben fatta.
:::

```python Il referto di una coppia
from math import hypot, log2, sqrt

def referto(a, b, c, d):
    n = sqrt(a * a + b * b + c * c + d * d)
    a, b, c, d = (v / n for v in (a, b, c, d))
    legame = min(1.0, 2 * abs(a * d - b * c))
    # le medie di Z e di X sul qubit 1, dalle righe della tabella
    z, x = a * a + b * b - c * c - d * d, 2 * (a * c + b * d)
    p = (1 + hypot(z, x)) / 2
    bit = -sum(q * log2(q) for q in (p, 1 - p) if q > 1e-12)
    return legame, hypot(z, x), abs(bit)

print("ampiezze            legame  freccia   bit")
for stato in ((1, 1, 1, 1), (1, 1, 1, -1), (2, 1, -1, 1), (2, 1, -2, -1), (3, 0, 0, 1)):
    c, f, s = referto(*stato)
    print(f"{str(stato):18} {c:7.3f} {f:8.3f} {s:5.2f}   {c * c + f * f:.3f}")
>>> uscita
ampiezze            legame  freccia   bit
(1, 1, 1, 1)         0.000    1.000  0.00   1.000
(1, 1, 1, -1)        1.000    0.000  1.00   1.000
(2, 1, -1, 1)        0.857    0.515  0.80   1.000
(2, 1, -2, -1)       0.000    1.000  0.00   1.000
(3, 0, 0, 1)         0.600    0.800  0.47   1.000
```

Legame e freccia sono calcolati per strade diverse, il primo dal determinante e la seconda dalle medie di un qubit solo. L'ultima colonna, somma dei quadrati, vale sempre $1$.

## Gli errori tipici {#errori}

::: errore Numero di termini scambiato per intreccio
$\ket+\ket+$ ha quattro termini ed è un prodotto; $\tfrac{\ket{00}+\ket{11}}{\sqrt2}$ ne ha due ed è intrecciato al massimo. Il numero di termini dipende dalla base in cui si scrive. Quello che conta è il rango della tabella.
:::

::: errore Determinante applicato a una miscela
Il determinante vale per una coppia in uno stato puro, scritto con quattro ampiezze. Una sorgente difettosa che emette a volte uno stato e a volte un altro chiede strumenti diversi, che arriveranno con le matrici densità.
:::

::: errore Qubit intrecciato ritenuto difettoso
Da solo risponde a caso, e sembra guasto. Insieme al compagno le sue risposte seguono una regola perfetta. Per distinguere un guasto da un legame bisogna confrontare i due elenchi.
:::

## Esercizi {#esercizi}

::: esercizio Classificazione di tre stati [base]
Per ciascuno stato, a meno della normalizzazione, calcola $ad-bc$ e di' se è separabile: $(1,2,2,4)$, $(1,2,2,-4)$, $(0,1,0,3)$.
>>> soluzione
**Il primo.** $4-4=0$: separabile. **Il secondo.** $-4-4=-8$: intrecciato.
---
**Il terzo.** $0-0=0$: separabile, il qubit $0$ è in $\ket1$ e il qubit $1$ in $\tfrac{\ket0+3\ket1}{\sqrt{10}}$.
:::

::: esercizio Concorrenza e vettore ridotto [base]
Per lo stato $(1,2,2,-4)$ dell'esercizio precedente calcola $C$, $\ell$ e i due pesi.
>>> soluzione
**La normalizzazione.** $1+4+4+16=25$.
---
**Il legame.** $C=\tfrac{2\cdot8}{25}=0{,}64$ e $\ell=\sqrt{1-0{,}4096}\approx 0{,}768$.
---
**I pesi.** $\tfrac{1\pm0{,}768}2$: $0{,}884$ e $0{,}116$.
:::

::: esercizio Concorrenza prescelta con una rotazione [medio]
Un circuito applica al qubit $1$, in $\ket0$, una rotazione che dà $\cos\tfrac\theta2\ket0+\sin\tfrac\theta2\ket1$, e poi $C_{10}$ su $\ket0$. Quanto vale il legame in funzione di $\theta$? Per quale $\theta$ è massimo? E per quale vale $\tfrac12$?
>>> soluzione
**Lo stato.** $\cos\tfrac\theta2\ket{00}+\sin\tfrac\theta2\ket{11}$.
---
**Il legame.** $C=2\cos\tfrac\theta2\sin\tfrac\theta2=\sin\theta$: massimo a $90°$, la coppia di Bell.
---
**La metà.** $\sin\theta=\tfrac12$ a $30°$, e di nuovo a $150°$.
:::

::: esercizio Concorrenza in funzione di una fase [medio]
Quanto vale il legame di $\tfrac12\bigl(\ket{00}+\ket{01}+\ket{10}+e^{i\varphi}\ket{11}\bigr)$? Per quali fasi è separabile, per quali è massimo? Quale porta su due qubit produce questa fase?
>>> soluzione
**Il conto.** $C=2\cdot\tfrac14|e^{i\varphi}-1|=\left|\sin\tfrac\varphi2\right|$.
---
**I casi.** Separabile per $\varphi=0$, massimo per $\varphi=180°$, come nel laboratorio della lezione precedente.
---
**La porta** è una fase controllata: moltiplica per $e^{i\varphi}$ la sola configurazione $\ket{11}$. Con fasi piccole crea legami deboli, e molte piattaforme la costruiscono così, lasciando interagire due qubit per un tempo scelto.
:::

::: esercizio Invarianza sotto porte locali [avanzato]
Una coppia ha legame $C=0{,}6$. Ada fa passare il suo qubit in un filtro che attenua l'ampiezza di $\ket0$ di un fattore $\kappa$ e lascia intatta quella di $\ket1$; se il qubit si ferma, si butta la coppia. Per $\sqrt{0{,}9}\ket{00}+\sqrt{0{,}1}\ket{11}$ trova $\kappa$ che rende massimo il legame di ciò che passa, e la frequenza con cui passa. Perché questo non contraddice il teorema?
>>> soluzione
**Il filtro.** Passa $\kappa\sqrt{0{,}9}\ket{00}+\sqrt{0{,}1}\ket{11}$. Le due ampiezze sono uguali per $\kappa=\tfrac13$, e il legame diventa $1$.
---
**La frequenza.** $\tfrac19\cdot0{,}9+0{,}1=0{,}2$: una coppia su cinque.
---
**Nessuna contraddizione.** Il filtro è una misura, e una porta unitaria conserva sempre ogni coppia. In media il legame cala: $0{,}2\cdot1$ è meno di $0{,}6$. Si concentra in poche coppie ciò che era diluito in molte.
:::

## Hai capito? {#domande}

::: domanda Purezza dedotta dalle tre medie
Misuri le tre medie di un qubit che fa parte di una coppia pura e trovi una freccia lunga $0{,}6$. Che cosa sai del legame?
( ) Nulla: serve anche l'altro qubit. | Per una coppia pura basta uno dei due.
(x) Vale $0{,}8$. | $0{,}6^2+0{,}8^2=1$.
( ) Vale $0{,}4$. | A sommare a uno sono i quadrati.
:::

::: domanda Porta locale e concorrenza
Ada applica una $H$ al suo qubit di una coppia con legame $0{,}5$. Quanto vale il legame dopo?
( ) $1$ | $H$ crea sovrapposizioni, e da sola non lega nulla.
( ) $0$ | Solo una misura o una porta su entrambi può scioglierlo.
(x) $0{,}5$ | Il modulo del determinante resta uguale.
:::

::: domanda Scomposizione di Schmidt
Una coppia ha quattro ampiezze tutte diverse da zero. Si può scrivere con due soli termini, in basi scelte apposta?
( ) Solo se è separabile. | In quel caso ne basta uno.
( ) No, i termini sono quattro. | Quattro è il numero nella base $\ket0,\ket1$.
(x) Sì, sempre. | È la forma di Schmidt, cioè la scomposizione ai valori singolari.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una coppia è separabile se e solo se $ad-bc=0$.
- Il legame è $C=2|ad-bc|$, da $0$ a $1$, e le porte locali lo conservano.
- Più legame, meno freccia: $\ell^2+C^2=1$ per ciascuno dei due qubit.
- Ogni coppia, nelle basi giuste, ha due termini soltanto.
- Creare un legame richiede un incontro; per romperlo basta una misura.
:::

**Prima di questa lezione**: [Stati di due qubit](unit:sistemi-composti-ed-entanglement-1); [Fattorizzazione e approssimazione di rango ridotto](unit:decomposizione-ai-valori-singolari-2).

**Dopo questa lezione**: [Correlazioni a distanza e disuguaglianza di Bell](unit:sistemi-composti-ed-entanglement-3); [Sorpresa ed entropia](unit:entropia-e-informazione-1); [Traccia parziale e stati ridotti](unit:matrici-densita-e-canali-2).

**Per approfondire**: M. Nielsen e I. Chuang, *Quantum Computation and Quantum Information*, sezione 2.5; W. K. Wootters, «Entanglement of Formation of an Arbitrary State of Two Qubits», 1998; R. Horodecki e altri, «Quantum entanglement», 2009.
