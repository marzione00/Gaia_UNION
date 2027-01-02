---
unit: sistemi-composti-ed-entanglement-4
titolo: Disuguaglianza CHSH
sottotitolo: Un punteggio che nessun accordo raggiunge, e tre luci impossibili
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Gioco CHSH
Ada e Bruno partecipano a un quiz. Prima possono accordarsi quanto vogliono; poi vengono chiusi in due studi lontani. A ognuno arriva una domanda, $0$ o $1$, scelta con una moneta, e ognuno risponde $0$ o $1$ senza sapere nulla dell'altro. Vincono se le risposte sono **uguali**, tranne quando le domande sono $1$ e $1$: allora devono essere **diverse**. Qual è la strategia migliore?
:::

Rispondere sempre $0$ vince tre volte su quattro. Sembra soltanto un indovinello. È l'esperimento di Bell trasformato in un gioco, e la domanda «si può fare meglio?» ha una risposta che si misura: sì, se i due portano con sé una coppia intrecciata.

## L'idea in parole {#idea}

::: idea Quattro posti a tavola
Metti a tavola quattro persone: Ada con la domanda $0$, Ada con la domanda $1$, Bruno con $0$, Bruno con $1$. Tre coppie vogliono sedere vicine, una coppia vuole stare lontana. Se ognuno ha un posto fisso è impossibile accontentare tutti: le prime tre richieste costringono la quarta coppia a stare vicina. Ma se le posizioni sono **direzioni su un cerchio**, si può sistemare tutti a metà strada: tre coppie a $45°$, la quarta a $135°$. Nessuno è contento del tutto, e la somma delle soddisfazioni è più alta.
:::

Le risposte già scritte sono posti fissi. Una coppia di qubit misurata con quattro strumenti usa il cerchio.

L'analogia ha due limiti.

- A tavola le quattro persone ci sono tutte. Nel gioco, a ogni turno, si fa una sola delle quattro domande doppie, e le altre tre restano senza risposta.
- Sul cerchio la soddisfazione potrebbe avere qualunque legge. Qui è il coseno a decidere, e fissa un massimo anche per i qubit.

## L'esperimento guidato {#esperimento}

::: previsione Massimo con strategie classiche
Con un accordo preso prima, anche tirando a sorte fra molte strategie, qual è la quota massima di vittorie?
( ) $100\%$
( ) $85{,}4\%$
(x) $75\%$
( ) $50\%$
>>> esito
Ci sono sedici strategie fisse: ognuna vince in un numero dispari di casi su quattro, quindi in uno o in tre. Tirare a sorte fa una media di queste, e la media non supera il massimo.
:::

::: laboratorio coppie
{"vista":"gioco","modo":"coppia","angoli":[0,90,45,90]}
---
Passa a «un accordo preso prima» e cerca una strategia che vinca sempre. Poi torna alla coppia e sistema i quattro angoli a mano, prima di premere «Angoli migliori». Fin dove arrivi?
:::

Con gli angoli $0°$ e $90°$ per Ada, $45°$ e $-45°$ per Bruno, ogni domanda si vince con la stessa probabilità, $85{,}4\%$. È il massimo che la meccanica quantistica permette.

## Il formalismo {#formalismo}

::: legge Limite classico
Se le risposte dipendono solo dalla propria domanda e da ciò che si è deciso prima, la quota di vittorie è al più $\tfrac34$.
:::

::: lettura Quattro direzioni a ventaglio
{"w":440,"h":192,"items":[{"t":"arrow","p":[176,168,176.0,46.0],"c":"accent","w":3.2,"parte":"a"},{"t":"text","p":[176.0,34.0],"s":"a₀","size":18,"c":"accent","i":true,"parte":"a"},{"t":"arrow","p":[176,168,298.0,168.0],"c":"accent","w":3.2,"parte":"a"},{"t":"text","p":[316.0,174.0],"s":"a₁","size":18,"c":"accent","i":true,"parte":"a"},{"t":"arrow","p":[176,168,262.3,81.7],"c":"force","w":3.2,"parte":"b"},{"t":"text","p":[275.0,75.0],"s":"b₀","size":18,"c":"force","i":true,"parte":"b"},{"t":"arrow","p":[176,168,89.7,81.7],"c":"force","w":3.2,"parte":"b"},{"t":"text","p":[77.0,75.0],"s":"b₁","size":18,"c":"force","i":true,"parte":"b"},{"t":"poly","pts":[[137.8,129.8],[138.8,128.8],[139.9,127.9],[140.9,126.9],[142.0,126.0],[143.1,125.2],[144.3,124.3],[145.4,123.5],[146.6,122.7],[147.8,122.0],[149.0,121.2],[150.2,120.5],[151.5,119.9],[152.8,119.3],[154.0,118.7],[155.3,118.1],[156.6,117.6],[158.0,117.1],[159.3,116.6],[160.7,116.2],[162.0,115.8],[163.4,115.5],[164.8,115.2],[166.2,114.9],[167.6,114.7],[169.0,114.5],[170.4,114.3],[171.8,114.2],[173.2,114.1],[174.6,114.0],[176.0,114.0]],"c":"force2","w":2,"parte":"t"},{"t":"poly","pts":[[176.0,108.0],[177.6,108.0],[179.1,108.1],[180.7,108.2],[182.3,108.3],[183.8,108.5],[185.4,108.7],[186.9,109.0],[188.5,109.3],[190.0,109.7],[191.5,110.0],[193.0,110.5],[194.5,110.9],[196.0,111.4],[197.5,112.0],[199.0,112.6],[200.4,113.2],[201.8,113.8],[203.2,114.5],[204.6,115.3],[206.0,116.0],[207.3,116.8],[208.7,117.7],[210.0,118.6],[211.3,119.5],[212.5,120.4],[213.8,121.4],[215.0,122.4],[216.1,123.4],[217.3,124.5],[218.4,125.6]],"c":"force2","w":2,"parte":"t"},{"t":"poly","pts":[[214.2,129.8],[215.2,130.8],[216.1,131.9],[217.1,132.9],[218.0,134.0],[218.8,135.1],[219.7,136.3],[220.5,137.4],[221.3,138.6],[222.0,139.8],[222.8,141.0],[223.5,142.2],[224.1,143.5],[224.7,144.8],[225.3,146.0],[225.9,147.3],[226.4,148.6],[226.9,150.0],[227.4,151.3],[227.8,152.7],[228.2,154.0],[228.5,155.4],[228.8,156.8],[229.1,158.2],[229.3,159.6],[229.5,161.0],[229.7,162.4],[229.8,163.8],[229.9,165.2],[230.0,166.6],[230.0,168.0]],"c":"force2","w":2,"parte":"t"},{"t":"poly","pts":[[152.0,144.0],[153.9,142.1],[156.0,140.5],[158.2,139.0],[160.6,137.7],[163.0,136.6],[165.5,135.7],[168.1,134.9],[170.7,134.4],[173.3,134.1],[176.0,134.0],[178.7,134.1],[181.3,134.4],[183.9,134.9],[186.5,135.7],[189.0,136.6],[191.4,137.7],[193.8,139.0],[196.0,140.5],[198.1,142.1],[200.0,144.0],[201.9,145.9],[203.5,148.0],[205.0,150.2],[206.3,152.6],[207.4,155.0],[208.3,157.5],[209.1,160.1],[209.6,162.7],[209.9,165.3],[210.0,168.0]],"c":"force3","w":2.4,"parte":"g"},{"t":"text","p":[204.5,102.5],"s":"45°","size":14,"c":"force2","parte":"t"},{"t":"text","p":[330,96],"s":"Ada: a₀, a₁","size":15,"c":"accent","a":"start","parte":"a"},{"t":"text","p":[330,120],"s":"Bruno: b₀, b₁","size":15,"c":"force","a":"start","parte":"b"}]}
---
$$P=\frac34\cdot\frac{1+\cos\parte{t}{45°}}2+\frac14\cdot\frac{1-\cos\parte{g}{135°}}2=\cos^2 22{,}5°\approx0{,}854$$

Gli angoli sono quelli degli strumenti sulla sfera, per la coppia $\tfrac{\ket{00}+\ket{11}}{\sqrt2}$.
[a] $a_0,\,a_1$ : gli strumenti di Ada per le due domande
[b] $b_0,\,b_1$ : quelli di Bruno
[t] $45°$ : fra le tre coppie di strumenti che devono dare risposte uguali
[g] $135°$ : fra $a_1$ e $b_1$, che devono dare risposte diverse
:::

I fisici usano la stessa quantità scritta con le correlazioni. Nel $1969$ John Clauser, Michael Horne, Abner Shimony e Richard Holt, da cui la sigla **CHSH**, definirono

$$S=E(a_0,b_0)+E(a_0,b_1)+E(a_1,b_0)-E(a_1,b_1)=8P-4.$$

| | $P$ | $S$ |
|---|---|---|
| accordi presi prima | al più $75\%$ | al più $2$ |
| una coppia intrecciata | al più $85{,}4\%$ | al più $2\sqrt2$ |
| vincere sempre | $100\%$ | $4$ |

La terza riga è vietata da entrambe le teorie, e nessuno sa dire con una frase sola perché la natura si fermi a $2\sqrt2$.

**Tre luci, nessuna statistica.** Con tre qubit la contraddizione diventa totale. L'idea è di Daniel Greenberger, Michael Horne e Anton Zeilinger, $1989$; la versione con le luci è di Mermin. Tre strumenti lontani, ciascuno con un interruttore su $1$ o su $2$ e una luce rossa o verde. La sorgente manda a ognuno un qubit dello stato $\tfrac{\ket{000}+\ket{111}}{\sqrt2}$, detto **GHZ** dalle iniziali dei tre. L'interruttore $1$ misura $X$, il $2$ misura $Y$; rosso è la risposta $-1$. Si osservano **sempre** due regole.

- Con un interruttore su $1$ e due su $2$ le luci rosse sono in numero **dispari**.
- Con tutti e tre su $1$ le luci rosse sono in numero **pari**.

::: laboratorio coppie
{"vista":"tre"}
---
Decidi sei colori, uno per ogni strumento e per ogni interruttore, in modo che tutte e quattro le prove siano rispettate. A quante arrivi? Prova a capire perché la quarta si guasta ogni volta che le prime tre vanno a posto.
:::

Sei colori scritti in anticipo rispettano al massimo tre prove. Con i qubit le rispettano tutte, a ogni tentativo. Una sola prova riuscita male basterebbe a smentire la teoria, una sola serie riuscita bene smentisce gli accordi.

::: approfondimento Chiusura delle scappatoie sperimentali
Stuart Freedman e John Clauser fecero il primo esperimento nel $1972$; Alain Aspect, nel $1982$, cambiò gli strumenti mentre i fotoni erano in volo. Restavano due obiezioni: i rivelatori ne perdevano molti, e forse i persi erano speciali; oppure gli strumenti erano troppo vicini, e un segnale poteva passare. Nel $2015$ un gruppo di Delft le chiuse insieme, con due elettroni in due edifici distanti $1{,}3$ chilometri. Nel $2022$ Aspect, Clauser e Zeilinger ricevettero il premio Nobel.
:::

## Le dimostrazioni {#dimostrazione}

**Il limite di tre quarti.** Una strategia fissa è fatta di quattro bit, $a_0,a_1,b_0,b_1$. Vincere sempre vuol dire $a_0\oplus b_0=0$, $a_0\oplus b_1=0$, $a_1\oplus b_0=0$, $a_1\oplus b_1=1$. Sommando le quattro, ogni bit compare due volte e il totale a sinistra è $0$; a destra è $1$. Almeno una è falsa: al massimo tre su quattro. Una strategia a sorte è una media di strategie fisse. $\square$

**Il punteggio dei qubit.** Dalla lezione precedente le risposte sono uguali con probabilità $\tfrac{1+\cos\theta}2$. A $45°$ vale $\cos^222{,}5°$; a $135°$ le risposte **diverse** hanno probabilità $\tfrac{1-\cos135°}2$, lo stesso numero. $\square$

**Perché di più è impossibile**, per la coppia di Bell e strumenti nel piano. Siano $\vers a_0,\vers a_1,\vers b_0,\vers b_1$ le direzioni. $S=\vers a_0\cdot(\vers b_0+\vers b_1)+\vers a_1\cdot(\vers b_0-\vers b_1)\le|\vers b_0+\vers b_1|+|\vers b_0-\vers b_1|$. I due vettori sono le diagonali di un rombo di lato $1$, lunghe $2\cos\gamma$ e $2\sin\gamma$: la somma è al più $2\sqrt2$. Boris Tsirelson lo dimostrò nel $1980$ per qualunque stato. $\square$

**Le tre luci.** $X$ scambia $\ket0$ e $\ket1$; $Y\ket0=i\ket1$ e $Y\ket1=-i\ket0$. Su $\ket{000}+\ket{111}$: $XXX$ scambia i due termini, quindi vale $+1$. $XYY$ manda $\ket{000}$ in $i^2\ket{111}=-\ket{111}$ e $\ket{111}$ in $(-i)^2\ket{000}=-\ket{000}$, quindi vale $-1$, e così le altre due. Con risposte già scritte $x_k,y_k=\pm1$ avremmo $x_1y_2y_3=y_1x_2y_3=y_1y_2x_3=-1$. Il loro prodotto è $x_1x_2x_3\,(y_1y_2y_3)^2=x_1x_2x_3=-1$, mentre l'esperimento dà $+1$. $\square$

## Esempi svolti {#esempi}

::: esempio Significatività dell'esperimento di Delft
Nel $2015$ il gruppo di Delft giocò $245$ turni e trovò $S=2{,}42$. A quale quota di vittorie corrisponde? Quante vittorie sono, e quante se ne aspetterebbero al massimo da un accordo?

**La quota.** $P=\tfrac{4+2{,}42}8\approx 80{,}3\%$, cioè circa $197$ vittorie.

**Un accordo.** In media $0{,}75\cdot245\approx184$, con un errore tipico di $\sqrt{245\cdot0{,}75\cdot0{,}25}\approx 6{,}8$.

**La lettura.** Quasi due errori tipici: gli autori calcolarono una probabilità del $3{,}9\%$ di un colpo di fortuna. Ogni turno richiedeva quasi un'ora, e valeva la pena giocarne così pochi perché, per la prima volta, nessuna scappatoia restava aperta. Altri esperimenti, con fotoni e milioni di turni, tolsero ogni dubbio pochi mesi dopo.
:::

::: esempio Visibilità minima della sorgente
Una sorgente emette la coppia giusta con probabilità $w$, e altrimenti due qubit a caso. Per quale $w$ si batte ogni accordo?

**Il punteggio.** Le correlazioni si moltiplicano per $w$: $S=2\sqrt2\,w$.

**La soglia.** $S>2$ dà $w>\tfrac1{\sqrt2}\approx 0{,}71$.

**La lettura.** Il gioco misura la qualità di una coppia. Chi costruisce reti quantistiche lo usa così: se il punteggio supera $75\%$, la coppia è intrecciata, qualunque cosa dica il costruttore dell'apparecchio.
:::

::: esempio Stato GHZ con rivelatori reali
Nel $2000$ un gruppo di Vienna trovò che i tre fotoni rispettavano ciascuna delle quattro regole nell'$85\%$ dei casi. Sei colori scritti in anticipo, scegliendo a caso la prova, quante volte le rispettano al massimo?

**Il limite.** Tre prove su quattro: $75\%$.

**La lettura.** L'argomento ideale chiede la perfezione, e nessun laboratorio la offre. Con gli errori di mezzo si torna a contare, e $85\%$ è più di $75\%$.
:::

```python Tutte le strategie, una per una
from itertools import product
from math import cos, pi

domande = list(product((0, 1), repeat=2))

def vinte(a0, a1, b0, b1):
    return sum(((a0, a1)[x] ^ (b0, b1)[y]) == (x & y) for x, y in domande)

punti = [vinte(*s) for s in product((0, 1), repeat=4)]
print("accordi per numero di vittorie:", {k: punti.count(k) for k in sorted(set(punti))})

def coppia(a0, a1, b0, b1):
    totale = 0
    for x, y in domande:
        e = cos(((a0, a1)[x] - (b0, b1)[y]) * pi / 180)
        totale += (1 - e if x & y else 1 + e) / 2
    return totale / 4

gradi = range(-180, 180, 15)
migliore = max(((coppia(0, a, b, c), (0, a, b, c)) for a, b, c in product(gradi, repeat=3)), key=lambda t: round(t[0], 9))
print(f"coppia intrecciata: {migliore[0]:.4f}")

prove = (((0, 0, 0), 0), ((0, 1, 1), 1), ((1, 0, 1), 1), ((1, 1, 0), 1))
luci = [
    sum(sum(c[2 * j + i] for j, i in enumerate(prova)) % 2 == resto for prova, resto in prove)
    for c in product((0, 1), repeat=6)
]
print("tre luci, prove rispettate:", {k: luci.count(k) for k in sorted(set(luci))})
>>> uscita
accordi per numero di vittorie: {1: 8, 3: 8}
coppia intrecciata: 0.8536
tre luci, prove rispettate: {1: 32, 3: 32}
```

Sedici accordi per il gioco, sessantaquattro per le tre luci: l'elenco completo sta in una riga. In entrambi il numero di successi è sempre dispari, per la stessa ragione di parità.

## Gli errori tipici {#errori}

::: errore Contributo di Einstein frainteso
Einstein vide per primo che la teoria aveva questa conseguenza, e la prese sul serio quando altri la ignoravano. Sbagliata si è rivelata la conclusione che ne traeva. Senza quell'articolo oggi mancherebbero la crittografia quantistica e il teletrasporto.
:::

::: errore Vittoria frequente scambiata per comunicazione
Ada, dalla propria risposta, ricava zero informazioni sulla domanda di Bruno, e da sola vede sempre una moneta. Il vantaggio sta nel confronto, che si fa dopo, con mezzi ordinari.
:::

::: errore Domande fissate in anticipo
Se le domande sono note, o prevedibili, un accordo vince sempre. L'esperimento ha valore solo se la scelta è imprevedibile e avviene quando i due non possono più parlarsi.
:::

## Esercizi {#esercizi}

::: esercizio Punteggio di una strategia deterministica [base]
Ada risponde sempre $0$; Bruno risponde come la domanda che riceve. In quali casi vincono? Quanto vale $S$?
>>> soluzione
**I casi.** Con $(0,0)$ e $(1,0)$ le risposte sono $0$ e $0$: vinte. Con $(0,1)$ sono $0$ e $1$: persa. Con $(1,1)$ sono $0$ e $1$, diverse: vinta.
---
**Il punteggio.** $P=\tfrac34$ e $S=8\cdot\tfrac34-4=2$.
:::

::: esercizio Angoli non ottimali [base]
Con la coppia della lezione Ada usa $0°$ e $90°$, Bruno $0°$ e $90°$. Calcola la probabilità di vincere per ciascuna coppia di domande, e la media.
>>> soluzione
**Le quattro.** $(0,0)$: strumenti paralleli, $100\%$. $(0,1)$ e $(1,0)$: a $90°$, $50\%$. $(1,1)$: paralleli, risposte uguali, $0\%$.
---
**La media.** $50\%$. L'intreccio da solo è inutile, senza gli angoli giusti.
:::

::: esercizio Numero di turni per una violazione significativa [medio]
Con la coppia ideale quanti turni servono perché la quota attesa di vittorie superi $75\%$ di tre errori tipici? Con una coppia che vince l'$80\%$?
>>> soluzione
**La coppia ideale.** L'errore è $\sqrt{\tfrac{0{,}854\cdot0{,}146}n}$. Serve $0{,}104>3\cdot\tfrac{0{,}353}{\sqrt n}$, cioè $n>\left(\tfrac{1{,}06}{0{,}104}\right)^2\approx 104$.
---
**Con l'$80\%$.** $0{,}05>3\cdot\tfrac{0{,}4}{\sqrt n}$ dà $n>576$.
:::

::: esercizio Assegnazione di colori a tre interruttori [medio]
Scrivi sei colori che rispettino le tre prove con due interruttori su $2$. Che cosa prevedono per la prova con tutti su $1$? Quanti dei sessantaquattro modi rispettano quelle tre?
>>> soluzione
**Un esempio.** Interruttore $2$ sempre verde, interruttore $1$ sempre rosso: ogni prova con due $2$ ha una luce rossa, dispari.
---
**La quarta.** Tre rosse: dispari, mentre i qubit danno sempre un numero pari.
---
**Quanti.** I tre colori dell'interruttore $2$ si scelgono come si vuole, e ognuna delle tre prove fissa un colore dell'interruttore $1$: $8$ modi, tutti con la quarta sbagliata.
:::

::: esercizio Massimo di CHSH con intreccio parziale [avanzato]
Con $\cos\gamma\ket{00}+\sin\gamma\ket{11}$ le correlazioni nel piano sono $E=\cos\alpha\cos\beta+C\sin\alpha\sin\beta$, con $C=\sin2\gamma$. Ada usa $0°$ e $90°$, Bruno $\beta$ e $-\beta$. Scrivi $S$, trova il $\beta$ migliore e mostra che ogni coppia pura intrecciata batte il limite degli accordi.
>>> soluzione
**Le correlazioni.** Con $\alpha=0°$: $\cos\beta$ per entrambe le domande di Bruno. Con $\alpha=90°$: $C\sin\beta$ e $-C\sin\beta$.
---
**Il punteggio.** $S=2\cos\beta+2C\sin\beta$, massimo per $\tan\beta=C$, dove vale $2\sqrt{1+C^2}$.
---
**La conclusione.** Per $C>0$ è più di $2$; per $C=1$ è $2\sqrt2$. Ogni legame, anche debole, si può smascherare con il gioco.
:::

## Hai capito? {#domande}

::: domanda Strategie miste con casualità condivisa
Ada e Bruno, prima del gioco, tirano a sorte ogni turno fra mille strategie diverse, d'accordo fra loro. Possono superare il $75\%$?
(x) No: una media di strategie che vincono al più tre volte su quattro resta sotto quel valore. | Il caso condiviso non aiuta.
( ) Sì, se il sorteggio è davvero casuale. | Il limite vale per qualunque sorteggio fatto prima.
( ) Sì, con abbastanza strategie. | Il loro numero è indifferente.
:::

::: domanda Punteggi superiori al limite di Tsirelson
Una ditta vende due scatole che, dice, vincono il gioco nel $95\%$ dei casi, a qualunque distanza. Che cosa concludi?
( ) Che usano un accordo molto astuto. | Un accordo si ferma al $75\%$.
(x) Che le scatole comunicano fra loro, o conoscono le domande in anticipo. | Oltre l'$85{,}4\%$ nessun altro meccanismo noto arriva.
( ) Che contengono coppie intrecciate eccellenti. | Il massimo per le coppie è l'$85{,}4\%$.
:::

::: domanda Confronto fra GHZ e CHSH
Che cosa aggiunge l'esperimento con tre qubit rispetto al gioco con due?
( ) Un punteggio più alto nello stesso gioco. | È un esperimento diverso, con regole proprie.
(x) Una contraddizione fra certezze: gli accordi prevedono dispari dove si osserva sempre pari. | Nel caso ideale nessuna statistica è necessaria.
( ) La possibilità di mandare messaggi. | Resta esclusa con qualunque numero di qubit.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Nel gioco delle due domande un accordo vince al più il $75\%$ delle volte, una coppia intrecciata l'$85{,}4\%$.
- In termini di correlazioni: $S\le2$ per gli accordi, $S\le2\sqrt2$ per i qubit.
- Con tre qubit la smentita avviene senza statistica: pari contro dispari.
- Gli esperimenti, dal $2015$ senza scappatoie, danno ragione ai qubit.
- Un punteggio sopra il $75\%$ certifica l'intreccio, senza fidarsi di chi ha costruito l'apparecchio.
:::

**Prima di questa lezione**: [Correlazioni a distanza e disuguaglianza di Bell](unit:sistemi-composti-ed-entanglement-3); [Commutatori e indeterminazione](unit:osservabili-e-autovalori-3).

**Dopo questa lezione**: [La porta CNOT](unit:porte-a-piu-qubit-1), per costruire i circuiti che intrecciano; [Esperimento di Bell con guasti e incertezze](unit:programmazione-in-qiskit-e-q-4), dove il gioco si fa su una macchina con i suoi guasti; [Ipotesi nulla e valore p](unit:test-di-ipotesi-1); [Impulsi deboli, perdite e stati esca](unit:distribuzione-di-chiavi-bb84-4), dove la violazione della disuguaglianza garantisce una chiave.

**Per approfondire**: N. D. Mermin, *Quantum Computer Science: An Introduction*, capitolo 6; N. D. Mermin, «Quantum mysteries revisited», 1990; J. F. Clauser e altri, «Proposed Experiment to Test Local Hidden-Variable Theories», 1969; B. Hensen e altri, «Loophole-free Bell inequality violation using electron spins separated by 1.3 kilometres», 2015.
