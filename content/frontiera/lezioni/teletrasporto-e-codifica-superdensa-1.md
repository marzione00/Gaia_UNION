---
unit: teletrasporto-e-codifica-superdensa-1
titolo: Codifica superdensa
sottotitolo: Due bit trasportati da un qubit solo, grazie a una coppia intrecciata condivisa in anticipo
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Capacità di un qubit
Ada deve comunicare a Bruno uno fra quattro messaggi, cioè due bit, e può spedirgli un qubit solo. Uno stato di un qubit contiene due angoli, numeri con infinite cifre. Una [misura](unit:misura-e-regola-di-born-1), però, restituisce una cifra sola. Quanti bit arrivano davvero?
:::

Se Ada e Bruno partono da zero, la risposta è: uno. Se invece possiedono già le due metà di una [coppia intrecciata](unit:sistemi-composti-ed-entanglement-1), la risposta diventa due. La coppia da sola è muta, il qubit da solo porta un bit, e insieme ne portano il doppio. Charles Bennett e Stephen Wiesner lo scoprirono nel $1992$.

## L'idea in parole {#idea}

::: idea Un foglio macchiato e strappato
Un foglio coperto di macchie casuali viene strappato in due. Ada tiene una metà, Bruno l'altra. Più tardi Ada consegna la sua metà in uno fra quattro modi: dritta, capovolta, rovesciata come una pagina, oppure capovolta e rovesciata insieme. Chi intercetta quel pezzo vede macchie senza senso, e le vedrebbe identiche in ogni caso. Bruno lo accosta al proprio, prova quale verso fa combaciare lo strappo, e conosce il messaggio.
:::

Il messaggio abita nella **relazione** fra i due pezzi. I quattro gesti formano perfino lo stesso [gruppo](unit:gruppi-anelli-e-campi-finiti-1) delle quattro porte che Ada userà: ognuno, ripetuto, si annulla, e due di essi composti danno il terzo.

L'analogia ha due limiti.

- Sul foglio Ada potrebbe scrivere un romanzo. Un qubit letto da solo dà una cifra, e nessun accorgimento ne ricava di più.
- Le macchie esistono prima che qualcuno le guardi. Le due metà di una coppia di Bell, prese una per una, [sono prive di uno stato proprio](unit:sistemi-composti-ed-entanglement-1).

## L'esperimento guidato {#esperimento}

Nel laboratorio il qubit $1$ è di Ada, lo $0$ di Bruno. Le prime due porte creano la coppia. Seguono quelle di Ada, che dipendono dal messaggio, e infine le due di Bruno, sempre le stesse. Le barre dicono che cosa si leggerebbe fermandosi a quel punto.

::: previsione Intercettazione del qubit in viaggio
Ada ha codificato il messaggio $10$ e spedisce il suo qubit. Un ladro lo cattura a metà strada e lo misura, senza possedere la metà di Bruno. Che cosa legge?
( ) La prima cifra del messaggio, cioè $1$.
(x) $0$ o $1$ con la stessa probabilità, qualunque fosse il messaggio.
( ) $1$ tre volte su quattro.
( ) Le due cifre, se sceglie la base giusta.
>>> esito
Una moneta. Il qubit che viaggia è descritto dalla [matrice densità](unit:matrici-densita-e-canali-2) $\tfrac12I$ per tutti e quattro i messaggi: nessuna misura su di esso può distinguerli. Il ladro rovina la comunicazione e non impara nulla.
:::

::: laboratorio trasporto
{"vista":"superdensa","fedelta":1,"scelte":[{"nome":"10","messaggio":"10"},{"nome":"00","messaggio":"00"},{"nome":"01","messaggio":"01"},{"nome":"11","messaggio":"11"}]}
---
Scorri i tempi per il messaggio $10$, poi per $01$: in quale momento compare la differenza fra le barre? Alla fine abbassa la fedeltà della coppia. A quale valore un qubit spedito porta di nuovo un bit solo?
:::

Dopo la porta $Z$ di Ada le barre restano identiche a prima: il messaggio è un segno, invisibile finché Bruno non unisce i due qubit. Il pareggio cade vicino a $F=0{,}81$.

## Il formalismo {#formalismo}

La coppia di partenza è $\ket{\Phi^+}=\tfrac{\ket{00}+\ket{11}}{\sqrt2}$, con la cifra di Ada a sinistra. Ada agisce soltanto sul qubit $1$.

::: definizione Codifica superdensa
Per inviare le cifre $a$ e $b$ Ada applica al suo qubit prima $X^b$ e poi $Z^a$, dove l'esponente $0$ significa «lascia stare». Lo stato della coppia diventa uno dei quattro [stati di Bell](unit:sistemi-composti-ed-entanglement-1):

| $ab$ | Porte di Ada | Stato della coppia |
|---|---|---|
| $00$ | nessuna | $\tfrac1{\sqrt2}(\ket{00}+\ket{11})=\ket{\Phi^+}$ |
| $01$ | $X$ | $\tfrac1{\sqrt2}(\ket{10}+\ket{01})=\ket{\Psi^+}$ |
| $10$ | $Z$ | $\tfrac1{\sqrt2}(\ket{00}-\ket{11})=\ket{\Phi^-}$ |
| $11$ | $X$, $Z$ | $\tfrac1{\sqrt2}(\ket{01}-\ket{10})=\ket{\Psi^-}$ |
:::

Questi quattro stati sono ortogonali a due a due, quindi una misura li distingue con certezza. Basta avere entrambi i qubit.

::: lettura Schema della comunicazione
{"w":436,"h":204,"items":[{"t":"poly","pts":[[84.0,150.0],[86.6,153.5],[89.2,155.0],[91.7,153.5],[94.3,150.0],[96.9,146.5],[99.5,145.0],[102.0,146.5],[104.6,150.0],[107.2,153.5],[109.8,155.0],[112.3,153.5],[114.9,150.0],[117.5,146.5],[120.1,145.0],[122.7,146.5],[125.2,150.0],[127.8,153.5],[130.4,155.0],[133.0,153.5],[135.5,150.0],[138.1,146.5],[140.7,145.0],[143.3,146.5],[145.8,150.0],[148.4,153.5],[151.0,155.0],[153.6,153.5],[156.2,150.0],[158.7,146.5],[161.3,145.0],[163.9,146.5],[166.5,150.0],[169.0,153.5],[171.6,155.0],[174.2,153.5],[176.8,150.0],[179.3,146.5],[181.9,145.0],[184.5,146.5],[187.1,150.0],[189.7,153.5],[192.2,155.0],[194.8,153.5],[197.4,150.0],[200.0,146.5],[202.5,145.0],[205.1,146.5],[207.7,150.0],[210.3,153.5],[212.8,155.0],[215.4,153.5],[218.0,150.0],[220.6,146.5],[223.2,145.0],[225.7,146.5],[228.3,150.0],[230.9,153.5],[233.5,155.0],[236.0,153.5],[238.6,150.0],[241.2,146.5],[243.8,145.0],[246.3,146.5],[248.9,150.0],[251.5,153.5],[254.1,155.0],[256.7,153.5],[259.2,150.0],[261.8,146.5],[264.4,145.0],[267.0,146.5],[269.5,150.0],[272.1,153.5],[274.7,155.0],[277.3,153.5],[279.8,150.0],[282.4,146.5],[285.0,145.0],[287.6,146.5],[290.2,150.0],[292.7,153.5],[295.3,155.0],[297.9,153.5],[300.5,150.0],[303.0,146.5],[305.6,145.0],[308.2,146.5],[310.8,150.0],[313.3,153.5],[315.9,155.0],[318.5,153.5],[321.1,150.0],[323.7,146.5],[326.2,145.0],[328.8,146.5],[331.4,150.0],[334.0,153.5],[336.5,155.0],[339.1,153.5],[341.7,150.0],[344.3,146.5],[346.8,145.0],[349.4,146.5],[352.0,150.0]],"c":"accent","w":2,"parte":"c"},{"t":"text","p":[218,182],"s":"coppia condivisa prima","size":14.5,"c":"accent","parte":"c"},{"t":"rect","p":[26,62,80,54],"c":"muted","r":6,"vuoto":true},{"t":"circle","p":[66,150,9],"c":"accent","parte":"c"},{"t":"line","p":[66,141,66,116],"c":"muted","w":1.4,"dash":"3 4"},{"t":"text","p":[66,192],"s":"Ada","size":15,"c":"muted"},{"t":"rect","p":[330,62,80,54],"c":"muted","r":6,"vuoto":true},{"t":"circle","p":[370,150,9],"c":"accent","parte":"c"},{"t":"line","p":[370,141,370,116],"c":"muted","w":1.4,"dash":"3 4"},{"t":"text","p":[370,192],"s":"Bruno","size":15,"c":"muted"},{"t":"text","p":[66,96],"s":"Zᵃ Xᵇ","size":18,"c":"force","i":true,"parte":"p"},{"t":"text","p":[370,96],"s":"M","size":18,"c":"force2","i":true,"parte":"m"},{"t":"arrow","p":[110,89,326,89],"c":"force","w":3,"parte":"p"},{"t":"circle","p":[206,89,8],"c":"force","parte":"p"},{"t":"text","p":[218,70],"s":"un qubit","size":15,"c":"force","parte":"p"},{"t":"arrow","p":[66,34,66,58],"c":"ax","w":2.2},{"t":"text","p":[66,24],"s":"a b","size":17,"c":"ax","i":true},{"t":"arrow","p":[370,58,370,34],"c":"ax","w":2.2},{"t":"text","p":[370,24],"s":"a b","size":17,"c":"ax","i":true}]}
---
$$H_1\,C_{10}\;\parte{p}{Z_1^{a}X_1^{b}}\;\parte{c}{\tfrac{\ket{00}+\ket{11}}{\sqrt2}}=\parte{m}{\ket{ab}}$$

[c] la coppia : distribuita in anticipo, quando il messaggio ancora non esisteva
[p] $Z_1^aX_1^b$ : la scelta di Ada, che viaggia su un qubit
[m] $\ket{ab}$ : ciò che Bruno legge dopo una CNOT e una $H$
:::

::: metodo Protocollo di codifica superdensa
1. Una sorgente prepara $\ket{\Phi^+}$ e spedisce il qubit $1$ ad Ada, lo $0$ a Bruno. I due li conservano.
2. Ada sceglie le cifre $ab$, applica $X$ se $b=1$, poi $Z$ se $a=1$, e spedisce il suo qubit a Bruno.
3. Bruno applica $C_{10}$, poi $H_1$, e misura: il qubit $1$ dà $a$, il qubit $0$ dà $b$.
:::

Le porte di Bruno sono quelle che creano la coppia, eseguite al contrario. Insieme alla lettura formano la **misura di Bell**, lo strumento che chiede a due qubit quale legame li unisce, senza domandare quanto valga ciascuno.

::: legge Capacità di un qubit, con e senza coppia
Un qubit spedito senza risorse condivise trasporta al più **un** bit. Con una coppia di Bell condivisa in anticipo ne trasporta **due**, e di più è impossibile.
:::

La prima frase è un caso del **limite di Holevo**, dimostrato nel $1973$: $n$ qubit, comunque preparati e comunque misurati, consegnano al più $n$ bit. Le infinite cifre degli angoli servono a preparare lo stato, e restano chiuse dentro.

**Coppie imperfette.** Una coppia reale ha attraversato fibre e memorie. Dopo di esse è una miscela dei quattro stati di Bell, con pesi $F,p_1,p_2,p_3$. Il primo è la **fedeltà**, la probabilità di trovarla ancora in $\ket{\Phi^+}$. Ogni stato sbagliato fa leggere a Bruno un messaggio diverso da quello spedito.

::: legge Bit trasmessi con una coppia imperfetta
Se la coppia è una miscela dei quattro stati di Bell con pesi $p_i$, ogni qubit spedito consegna

$$I=2-\sum_ip_i\log_2\tfrac1{p_i}\ \text{bit}.$$
:::

Il termine tolto è l'[entropia](unit:entropia-e-informazione-2) dei pesi: quanto si ignora della coppia, tanto manca al messaggio. Con il difetto ripartito in parti uguali fra i tre stati sbagliati, $I$ scende sotto un bit quando $F$ scende sotto $0{,}811$. Da quel punto in giù conviene spedire un qubit qualunque e dimenticare la coppia.

::: approfondimento Wiesner e la codifica coniugata
Wiesner aveva pensato alle prime comunicazioni quantistiche già verso il $1970$, in un manoscritto intitolato «Conjugate coding» che una rivista respinse. Uscì soltanto nel $1983$. Conteneva banconote impossibili da falsificare, perché portano qubit che nessuno sa copiare, e un modo di spedire due messaggi di cui il destinatario può leggerne uno solo. Da quelle pagine Bennett e Gilles Brassard trassero nel $1984$ la [distribuzione di chiavi](unit:distribuzione-di-chiavi-bb84-1). La prima codifica superdensa in laboratorio, con fotoni, è del $1996$, a Innsbruck.
:::

## Le dimostrazioni {#dimostrazione}

**I quattro stati sono ortogonali.** $\ket{\Phi^\pm}$ contiene soltanto $\ket{00}$ e $\ket{11}$, $\ket{\Psi^\pm}$ soltanto $\ket{01}$ e $\ket{10}$: fra le due famiglie il prodotto scalare è zero. Dentro ogni famiglia i due termini valgono $\tfrac12$ e $-\tfrac12$, e si annullano. $\square$

**La lettura di Bruno.** Prendiamo $ab$ qualunque. Dopo Ada la coppia è $\tfrac1{\sqrt2}\bigl(\ket{0}\ket{b}+(-1)^a\ket1\ket{\bar b}\bigr)$, a meno di un segno comune, con $\bar b=1-b$. La CNOT rovescia il qubit $0$ dove il qubit $1$ vale $1$: resta $\tfrac1{\sqrt2}\bigl(\ket0+(-1)^a\ket1\bigr)\ket b$, un prodotto. La porta $H$ manda la parentesi in $\ket a$. $\square$

**Perché un qubit solo porta un bit.** Supponiamo che Ada scelga uno fra $N$ messaggi, tutti ugualmente probabili, e prepari per ciascuno uno stato $\ket{\psi_m}$ in uno spazio di dimensione $d$. Bruno misura, e a ogni messaggio corrisponde un gruppo di risposte con operatore $E_m$; gli $E_m$ hanno autovalori fra $0$ e $1$ e la loro somma è $I$. La probabilità media di indovinare è

$$\frac1N\sum_m\bra{\psi_m}E_m\ket{\psi_m}\le\frac1N\sum_m\text{tr}\,E_m=\frac{\text{tr}\,I}N=\frac dN.$$

Con un qubit $d=2$: su quattro messaggi si indovina al più metà delle volte, quanto chi riceve un bit e tira a sorte l'altro. Con la coppia Bruno misura due qubit, $d=4$, e su quattro messaggi la probabilità può arrivare a $1$. $\square$

## Esempi svolti {#esempi}

::: esempio Codifica del messaggio 11
Segui lo stato dalla coppia alla lettura per il messaggio $11$.

**Ada.** $X_1$ rovescia la cifra di sinistra: $\tfrac1{\sqrt2}(\ket{10}+\ket{01})$. Poi $Z_1$ cambia segno dove quella cifra è $1$: $\tfrac1{\sqrt2}(-\ket{10}+\ket{01})$.

**Bruno.** La CNOT porta $\ket{10}$ in $\ket{11}$: $\tfrac1{\sqrt2}(\ket{01}-\ket{11})=\tfrac{\ket0-\ket1}{\sqrt2}\ket1$. La porta $H$ sul qubit $1$ dà $\ket1\ket1$.

**La lettura.** $11$, con certezza.
:::

::: esempio Matrice densità del qubit in viaggio
Mostra che il qubit spedito è uguale per i messaggi $00$ e $10$.

**Lo stato ridotto.** La [traccia parziale](unit:matrici-densita-e-canali-2) sul qubit di Bruno di $\tfrac1{\sqrt2}(\ket{00}\pm\ket{11})$ somma i casi in cui Bruno troverebbe $0$ e $1$: $\tfrac12\ket0\!\bra0+\tfrac12\ket1\!\bra1=\tfrac12I$.

**La lettura.** Il segno è scomparso. Lo stesso calcolo vale per $\ket{\Psi^\pm}$: la segretezza verso chi possiede un solo pezzo è una proprietà della coppia, senza nessuna chiave.
:::

::: esempio Coppia con fedeltà 0,9
Il difetto è ripartito in parti uguali: pesi $0{,}9$ e tre volte $0{,}0333$. Quanti bit passano?

**L'entropia.** $0{,}9\log_2\tfrac1{0{,}9}=0{,}1368$, e $3\cdot0{,}0333\cdot\log_230=0{,}4907$. In tutto $0{,}6275$.

**I bit.** $2-0{,}6275=1{,}3725$. Un errore del $10\%$ costa quasi un terzo della capacità, e la codifica conviene ancora.
:::

```qiskit Quattro messaggi e tre coppie
import numpy as np
from qiskit import QuantumCircuit
from qiskit.quantum_info import DensityMatrix

crea = QuantumCircuit(2)
crea.h(1)
crea.cx(1, 0)
bell = DensityMatrix(crea).data

def letture(coppia, a, b):
    qc = QuantumCircuit(2)
    if b:
        qc.x(1)
    if a:
        qc.z(1)
    qc.cx(1, 0)                                     # la misura di Bell di Bruno
    qc.h(1)
    return DensityMatrix(coppia).evolve(qc).probabilities()

for F in (1.0, 0.9, 0.8):
    coppia = ((4 * F - 1) * bell + (1 - F) * np.eye(4)) / 3
    print(f"F = {F}   00    01    10    11")
    for m in range(4):
        p = letture(coppia, m >> 1, m & 1)
        print(f"  {m:02b}   " + "  ".join(f"{x:.2f}" for x in p))
    print("  bit per qubit spedito:", round(2 + sum(x * np.log2(x) for x in p if x > 1e-9), 3))
>>> uscita
F = 1.0   00    01    10    11
  00   1.00  0.00  0.00  0.00
  01   0.00  1.00  0.00  0.00
  10   0.00  0.00  1.00  0.00
  11   0.00  0.00  0.00  1.00
  bit per qubit spedito: 2.0
F = 0.9   00    01    10    11
  00   0.90  0.03  0.03  0.03
  01   0.03  0.90  0.03  0.03
  10   0.03  0.03  0.90  0.03
  11   0.03  0.03  0.03  0.90
  bit per qubit spedito: 1.373
F = 0.8   00    01    10    11
  00   0.80  0.07  0.07  0.07
  01   0.07  0.80  0.07  0.07
  10   0.07  0.07  0.80  0.07
  11   0.07  0.07  0.07  0.80
  bit per qubit spedito: 0.961
```

La tabella con $F=1$ ha un uno in ogni riga: quattro messaggi, quattro letture diverse. Con $F=0{,}8$ si è già sotto un bit.

## Gli errori tipici {#errori}

::: errore Costo nascosto della coppia
Anche la metà di Bruno ha viaggiato: in tutto si sono mossi due qubit per due bit, e il limite di Holevo è rispettato. Il guadagno è nel **momento**: il primo viaggio è avvenuto quando il messaggio ancora non esisteva, magari di notte, su una linea scarica.
:::

::: errore Trasmissione istantanea
Dopo che Ada ha applicato la sua porta, lo stato della coppia è cambiato, e Bruno ne ha metà. Prima dell'arrivo dell'altro qubit la sua metà è $\tfrac12I$ per ogni messaggio. L'informazione viaggia alla velocità del qubit spedito.
:::

::: errore Misure separate sui due qubit
Se Bruno misura i due qubit uno alla volta nella base $0,1$, legge cifre uguali per $00$ e per $10$: distingue $\Phi$ da $\Psi$ e perde il segno. Serve la CNOT, cioè una porta che li tocchi insieme.
:::

## Esercizi {#esercizi}

::: esercizio Porte per un messaggio [base]
La coppia è $\ket{\Phi^+}$. Quali porte applica Ada per inviare $01$, e in quale stato si trova allora la coppia? Che cosa legge Bruno dopo la sola CNOT, prima della $H$?
>>> soluzione
**Ada.** Soltanto $X$: la coppia è $\tfrac1{\sqrt2}(\ket{10}+\ket{01})$.
---
**Dopo la CNOT.** $\tfrac1{\sqrt2}(\ket{11}+\ket{01})$: il qubit $0$ vale già $1$, la seconda cifra. Il qubit $1$ è in $\ket+$, e leggerlo subito darebbe una moneta.
:::

::: esercizio Coppia di partenza diversa [base]
La sorgente distribuisce per errore $\ket{\Psi^-}$. Ada e Bruno seguono il protocollo senza saperlo, e Ada invia $10$. Che cosa legge Bruno? Come si rimedia senza rifare la coppia?
>>> soluzione
**La lettura.** $\ket{\Psi^-}$ è la coppia giusta con una $X$ e una $Z$ già applicate. Le cifre si sommano modulo $2$: $10\oplus11=01$.
---
**Il rimedio.** Bruno somma $11$ a ogni lettura, sulla carta. Una coppia di Bell nota vale quanto un'altra: il danno viene dall'ignorare quale sia.
:::

::: esercizio Linea che sbaglia soltanto i segni [medio]
La coppia è $\ket{\Phi^+}$ con probabilità $0{,}8$ e $\ket{\Phi^-}$ con probabilità $0{,}2$. Quanti bit passano? Confronta con il difetto ripartito fra tre stati, a parità di fedeltà.
>>> soluzione
**Un solo difetto.** L'entropia è $0{,}8\log_21{,}25+0{,}2\log_25=0{,}2575+0{,}4644=0{,}7219$, e passano $1{,}278$ bit. La seconda cifra arriva sempre giusta, la prima sbaglia una volta su cinque.
---
**Tre difetti.** I pesi $0{,}0667$ danno $0{,}2575+0{,}2\log_215=1{,}0389$: passano $0{,}961$ bit.
---
**La lettura.** La stessa fedeltà descrive due linee molto diverse. Conta anche la forma dell'errore.
:::

::: esercizio Tre livelli al posto di due [medio]
Ada e Bruno usano sistemi a tre stati, e una coppia $\tfrac1{\sqrt3}(\ket{00}+\ket{11}+\ket{22})$. Quanti messaggi distinguibili può creare Ada agendo soltanto sul suo? Quanti bit sono?
>>> soluzione
**Il massimo.** Lo spazio della coppia ha $3\cdot3=9$ dimensioni: al più nove stati ortogonali.
---
**Come si ottengono.** Ada sposta la sua cifra di $0$, $1$ o $2$ posti e la moltiplica per una fase $1$, $\omega$ o $\omega^2$, con $\omega=e^{2\pi i/3}$: nove combinazioni, tutte ortogonali.
---
**I bit.** $\log_29\approx3{,}17$, il doppio dei $\log_23\approx1{,}58$ di un sistema solo.
:::

::: esercizio Probabilità senza coppia [avanzato]
Ada spedisce uno fra quattro messaggi con un qubit solo, senza coppia, usando i quattro stati $\ket0$, $\ket1$, $\ket+$, $\ket-$. Bruno misura nella base a metà strada, ruotata di $22{,}5°$. Calcola la probabilità di indovinare il messaggio e confrontala con il limite $\tfrac dN$.
>>> soluzione
**La misura.** La base a $22{,}5°$ sta alla stessa distanza da $\ket0$ e da $\ket+$: ciascuno dà la prima risposta con probabilità $\cos^222{,}5°=0{,}8536$. Lo stesso vale per $\ket1$ e $\ket-$ con la seconda.
---
**La scelta.** La risposta indica una coppia di messaggi, e dentro la coppia si tira a sorte: $0{,}8536\cdot\tfrac12=0{,}4268$.
---
**Il limite.** $\tfrac24=0{,}5$: si raggiunge più semplicemente, spedendo $\ket0$ per i primi due messaggi e $\ket1$ per gli altri. Gli stati obliqui, qui, fanno soltanto danno. $\square$
:::

## Hai capito? {#domande}

::: domanda Ruolo del qubit intercettato
Un ladro possiede il qubit di Ada, appena spedito, e una macchina quantistica perfetta. Perché non può leggere il messaggio?
( ) Il qubit contiene entrambe le cifre, e la misura ne distrugge una. | Da solo il qubit non ne contiene nessuna.
(x) Lo stato ridotto di quel qubit è lo stesso per tutti e quattro i messaggi. | È $\tfrac12I$: nessuna misura distingue stati uguali.
( ) Le porte di Ada hanno cifrato il qubit con una chiave segreta. | Le porte sono pubbliche, e nessuna chiave è in gioco.
:::

::: domanda Porte di Bruno
Perché Bruno applica una CNOT e una $H$ prima di misurare?
( ) Per creare una seconda coppia. | Le due porte disfano la prima.
(x) Per trasformare i quattro stati di Bell nei quattro stati $\ket{00},\ket{01},\ket{10},\ket{11}$. | Una misura qubit per qubit distingue questi e confonde quelli.
( ) Per correggere gli errori della linea. | Il circuito è lo stesso anche con una linea perfetta.
:::

::: domanda Limite di Holevo
Ada spedisce a Bruno tre qubit, senza coppie condivise. Quanti bit può consegnargli al più?
(x) Tre. | È il limite di Holevo: un bit per qubit.
( ) Sei. | Servirebbero tre coppie di Bell condivise in anticipo.
( ) Otto, quante sono le ampiezze. | Le ampiezze restano nascoste, e si leggono tre cifre.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Con una coppia di Bell già condivisa, un qubit spedito consegna due bit.
- Ada sceglie fra quattro porte sul suo qubit e porta la coppia in uno dei quattro stati di Bell.
- Bruno li distingue con la misura di Bell: CNOT, $H$, lettura.
- Chi possiede un pezzo solo vede $\tfrac12I$, qualunque sia il messaggio.
- Senza coppia il limite è un bit per qubit; con una coppia imperfetta si perde l'entropia dei suoi pesi.
:::

**Prima di questa lezione**: [Stati di due qubit](unit:sistemi-composti-ed-entanglement-1); [Traccia parziale e stati ridotti](unit:matrici-densita-e-canali-2); [Entropia, divergenza, informazione](unit:entropia-e-informazione-2).

**Dopo questa lezione**: [Teletrasporto di uno stato](unit:teletrasporto-e-codifica-superdensa-2).

**Per approfondire**: C. H. Bennett, S. J. Wiesner, «Communication via one- and two-particle operators on Einstein-Podolsky-Rosen states», *Physical Review Letters*, 1992; S. Wiesner, «Conjugate coding», *SIGACT News*, 1983; N. D. Mermin, *Quantum Computer Science*, Cambridge, 2007, capitolo 6.
