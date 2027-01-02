---
unit: teletrasporto-e-codifica-superdensa-2
titolo: Teletrasporto di uno stato
sottotitolo: Uno stato sconosciuto passa da Ada a Bruno con una coppia intrecciata e due cifre dette al telefono
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Consegna di uno stato ignoto
Ada possiede un qubit in uno stato che nessuno le ha descritto. Vuole consegnarlo a Bruno, e fra loro c'è soltanto un telefono. Misurarlo lo distrugge, e restituisce una cifra sola. Copiarlo è [vietato](unit:misura-e-regola-di-born-4). Descriverlo è impossibile, perché Ada stessa ignora che cosa ha in mano. Che cosa può dire al telefono?
:::

Due cifre, se lei e Bruno avevano messo da parte una coppia intrecciata. E la parte strana è un'altra: le due cifre sono tirate a sorte, e dello stato tacciono tutto. Sei fisici, fra cui Charles Bennett e William Wootters, pubblicarono la ricetta nel $1993$ e le diedero il nome con cui è rimasta famosa.

## L'idea in parole {#idea}

::: idea Un numero nascosto da un numero a caso
Ada e Bruno hanno ricevuto due buste con la stessa cifra dentro, estratta a sorte: diciamo $7$. Ada vuole comunicare a Bruno la cifra $5$, e telefona la somma senza i riporti: $5+7$ dà $2$. Chi ascolta sente «due», e potrebbe essere la somma di qualunque cifra con una busta adatta. Bruno apre la sua busta, toglie $7$ e ritrova $5$. Le buste ora vanno buttate.
:::

Il teletrasporto ha la stessa forma: una risorsa segreta condivisa, un annuncio pubblico che sembra rumore, una correzione. La coppia di Bell fa da busta, e si consuma.

L'analogia ha due limiti.

- Ada conosce il $5$ e ne conserva una copia. Del suo stato ignora tutto prima, lo perde durante, e continua a ignorarlo dopo.
- Per una cifra basta una somma. Uno stato ha un valore e un segno, e servono **due** annunci: uno corregge le cifre, l'altro i segni.

## L'esperimento guidato {#esperimento}

Il qubit $2$ porta lo stato da spedire. I qubit $1$ e $0$ sono la coppia: il primo di Ada, il secondo di Bruno. Ogni sezione della sfera mostra ciò che un qubit, guardato da solo, ha da dire. La freccia grigia è lo stato di partenza.

::: previsione Stato di Bruno prima della comunicazione
Ada ha appena misurato i suoi due qubit, e Bruno ancora non lo sa. Bruno misura subito il suo, nella base che preferisce. Che cosa ottiene?
( ) Lo stato di Ada, già completo.
( ) Lo stato di Ada tre volte su quattro.
(x) Una moneta equa, in qualunque base.
( ) Sempre $0$, finché Ada non telefona.
>>> esito
Una moneta. Il suo qubit è in uno fra quattro stati, $\ket\psi$, $X\ket\psi$, $Z\ket\psi$, $XZ\ket\psi$, e Bruno ignora quale. La media dei quattro è $\tfrac12I$ per ogni $\ket\psi$. L'informazione arriva con la telefonata.
:::

::: laboratorio trasporto
{"vista":"trasferimento","stato":60,"scelte":[{"nome":"11","esito":[1,1]},{"nome":"00","esito":[0,0]},{"nome":"01","esito":[0,1]},{"nome":"10","esito":[1,0]}]}
---
Percorri i tempi con le letture $11$. In quale istante la freccia azzurra lascia il qubit $2$, e in quale ricompare sul qubit $0$? Poi confronta le quattro letture possibili al tempo $4$: dove punta la freccia di Bruno in ciascun caso?
:::

Fra il tempo $2$ e il tempo $3$ le tre frecce sono spente o accorciate: lo stato vive nell'insieme dei tre qubit, e nessuno lo possiede. Alla misura ricompare da Bruno, intero, riflesso in uno fra quattro modi.

## Il formalismo {#formalismo}

Lo stato da spedire è $\ket\psi=\alpha\ket0+\beta\ket1$, sul qubit $2$. La coppia $\tfrac{\ket{00}+\ket{11}}{\sqrt2}$ occupa i qubit $1$ e $0$.

::: metodo Protocollo di teletrasporto
1. Ada applica $C_{21}$, con il suo stato come controllo, poi $H_2$.
2. Ada misura i qubit $2$ e $1$, e comunica a Bruno le cifre $m_2$ e $m_1$.
3. Bruno applica $X$ se $m_1=1$, poi $Z$ se $m_2=1$. Il qubit $0$ è ora in $\ket\psi$.
:::

I primi due passi sono la [misura di Bell](unit:teletrasporto-e-codifica-superdensa-1) di Ada. Chiedono ai qubit $2$ e $1$ quale legame li unisca, e quella domanda non riguarda $\alpha$ e $\beta$.

::: legge Identità del teletrasporto
Dopo $C_{21}$ e $H_2$ lo stato dei tre qubit è

$$\tfrac12\Bigl(\ket{00}\ket\psi+\ket{01}X\ket\psi+\ket{10}Z\ket\psi+\ket{11}XZ\ket\psi\Bigr).$$

Le quattro letture hanno probabilità $\tfrac14$ ciascuna, qualunque sia $\ket\psi$.
:::

::: lettura Circuito del teletrasporto
{"w":436,"h":196,"items":[{"t":"line","p":[40,44,262,44],"c":"muted","w":1.8},{"t":"text","p":[22,49],"s":"2","size":15,"c":"muted"},{"t":"line","p":[40,96,262,96],"c":"muted","w":1.8},{"t":"text","p":[22,101],"s":"1","size":15,"c":"muted"},{"t":"line","p":[40,148,418,148],"c":"muted","w":1.8},{"t":"text","p":[22,153],"s":"0","size":15,"c":"muted"},{"t":"text","p":[66,34],"s":"|ψ⟩","size":15,"c":"force2"},{"t":"poly","pts":[[66.0,104.0],[63.2,105.5],[62.0,107.0],[63.2,108.5],[66.0,110.0],[68.8,111.5],[70.0,113.0],[68.8,114.5],[66.0,116.0],[63.2,117.5],[62.0,119.0],[63.2,120.5],[66.0,122.0],[68.8,123.5],[70.0,125.0],[68.8,126.5],[66.0,128.0],[63.2,129.5],[62.0,131.0],[63.2,132.5],[66.0,134.0],[68.8,135.5],[70.0,137.0],[68.8,138.5],[66.0,140.0]],"c":"accent","w":2,"parte":"c"},{"t":"text","p":[98,128],"s":"coppia","size":14,"c":"accent","parte":"c"},{"t":"line","p":[144,44,144,107],"c":"force","w":2.2,"parte":"a"},{"t":"circle","p":[144,44,5],"c":"force","parte":"a"},{"t":"poly","pts":[[155.0,96.0],[154.8,98.1],[154.2,100.2],[153.1,102.1],[151.8,103.8],[150.1,105.1],[148.2,106.2],[146.1,106.8],[144.0,107.0],[141.9,106.8],[139.8,106.2],[137.9,105.1],[136.2,103.8],[134.9,102.1],[133.8,100.2],[133.2,98.1],[133.0,96.0],[133.2,93.9],[133.8,91.8],[134.9,89.9],[136.2,88.2],[137.9,86.9],[139.8,85.8],[141.9,85.2],[144.0,85.0],[146.1,85.2],[148.2,85.8],[150.1,86.9],[151.8,88.2],[153.1,89.9],[154.2,91.8],[154.8,93.9],[155.0,96.0]],"c":"force","w":2.2,"parte":"a"},{"t":"line","p":[133,96,155,96],"c":"force","w":2.2,"parte":"a"},{"t":"rect","p":[175.0,28,38,32],"c":"force","r":6,"vuoto":true,"parte":"a"},{"t":"text","p":[194,50],"s":"H","size":17,"c":"ax","i":true,"parte":"a"},{"t":"rect","p":[225.0,28,38,32],"c":"force","r":6,"vuoto":true,"parte":"a"},{"t":"text","p":[244,50],"s":"M","size":17,"c":"ax","i":true,"parte":"a"},{"t":"rect","p":[225.0,80,38,32],"c":"force","r":6,"vuoto":true,"parte":"a"},{"t":"text","p":[244,102],"s":"M","size":17,"c":"ax","i":true,"parte":"a"},{"t":"line","p":[264,93.6,305.6,93.6],"c":"force2","w":1.5,"parte":"t"},{"t":"line","p":[305.6,93.6,305.6,132],"c":"force2","w":1.5,"parte":"t"},{"t":"line","p":[264,98.4,310.4,98.4],"c":"force2","w":1.5,"parte":"t"},{"t":"line","p":[310.4,98.4,310.4,132],"c":"force2","w":1.5,"parte":"t"},{"t":"rect","p":[289.0,132,38,32],"c":"force2","r":6,"vuoto":true,"parte":"t"},{"t":"text","p":[308,154],"s":"X","size":17,"c":"ax","i":true,"parte":"t"},{"t":"line","p":[264,41.6,361.6,41.6],"c":"force2","w":1.5,"parte":"t"},{"t":"line","p":[361.6,41.6,361.6,132],"c":"force2","w":1.5,"parte":"t"},{"t":"line","p":[264,46.4,366.4,46.4],"c":"force2","w":1.5,"parte":"t"},{"t":"line","p":[366.4,46.4,366.4,132],"c":"force2","w":1.5,"parte":"t"},{"t":"rect","p":[345.0,132,38,32],"c":"force2","r":6,"vuoto":true,"parte":"t"},{"t":"text","p":[364,154],"s":"Z","size":17,"c":"ax","i":true,"parte":"t"},{"t":"text","p":[404,138],"s":"|ψ⟩","size":15,"c":"force2"},{"t":"text","p":[194,184],"s":"Ada misura","size":14.5,"c":"force","parte":"a"},{"t":"text","p":[340,184],"s":"Bruno corregge","size":14.5,"c":"force2","parte":"t"}]}
---
$$\parte{t}{Z^{m_2}X^{m_1}}\;\parte{a}{\bra{m_2m_1}H_2C_{21}}\;\ket\psi_2\,\parte{c}{\ket{\Phi^+}_{10}}=\tfrac12\ket\psi_0$$

[c] $\ket{\Phi^+}$ : la coppia, divisa fra i qubit $1$ e $0$ prima di cominciare
[a] la misura di Ada : due cifre a caso, che viaggiano sui fili doppi
[t] $Z^{m_2}X^{m_1}$ : la correzione di Bruno, scelta da quelle cifre
:::

Il fattore $\tfrac12$ è l'ampiezza di ogni lettura: al quadrato dà $\tfrac14$.

**Che cosa viaggia.** Nessuna particella passa da Ada a Bruno, e nessuna descrizione dello stato. Il qubit di Bruno era già lì. Si trasferisce la condizione in cui il qubit di Ada si trovava: da quel momento ogni misura su quello di Bruno dà ciò che avrebbe dato su quello di Ada, compresi i [legami con altri qubit](unit:sistemi-composti-ed-entanglement-2).

::: legge Costo del teletrasporto
Trasferire un qubit consuma una coppia di Bell e due bit. Con meno di due bit è impossibile.
:::

Messa accanto alla codifica superdensa, la regola mostra due scambi rovesciati l'uno nell'altro:

| | Si consuma | Si spedisce | Si ottiene |
|---|---|---|---|
| Codifica superdensa | una coppia | un qubit | due bit |
| Teletrasporto | una coppia | due bit | un qubit |

Perfino le porte sono le stesse: là Ada sceglie $X$ e $Z$ e Bruno fa la misura di Bell, qui Ada fa la misura di Bell e Bruno sceglie $X$ e $Z$.

**A che cosa serve.** Un fotone che porta uno stato prezioso si perde facilmente in una fibra. Una coppia di Bell persa si rimpiazza con un'altra, perché sono tutte uguali. Si accumulano quindi coppie buone fra due luoghi, e solo allora si trasferisce lo stato, con una telefonata che nessuno può perdere. Lo stesso meccanismo sposta stati fra parti lontane di una sola macchina, e applica porte difficili a qubit [protetti da un codice](unit:correzione-degli-errori-3).

::: approfondimento Dal laboratorio al satellite
I primi esperimenti con fotoni sono del $1997$: il gruppo di Anton Zeilinger a Innsbruck, e a Roma quello di Francesco De Martini, con una variante in cui lo stato sta sullo stesso fotone della coppia. Nel $2004$ due gruppi lo fecero con ioni intrappolati, a comando, ogni volta. Nel $2017$ un gruppo cinese trasferì stati di fotoni da una stazione in Tibet, a più di cinquemila metri di quota, al satellite Micius, fino a $1400$ chilometri di distanza. La fedeltà media era circa $0{,}80$: la prossima lezione spiega perché quel numero va confrontato con $\tfrac23$.
:::

## Le dimostrazioni {#dimostrazione}

**L'identità.** Lo stato di partenza è $\tfrac1{\sqrt2}\bigl(\alpha\ket{000}+\alpha\ket{011}+\beta\ket{100}+\beta\ket{111}\bigr)$. La porta $C_{21}$ rovescia la cifra centrale dove la prima è $1$:

$$\tfrac1{\sqrt2}\bigl(\alpha\ket{000}+\alpha\ket{011}+\beta\ket{110}+\beta\ket{101}\bigr).$$

La porta $H_2$ sostituisce la prima cifra con $\tfrac{\ket0+\ket1}{\sqrt2}$ nei termini con $\alpha$ e con $\tfrac{\ket0-\ket1}{\sqrt2}$ in quelli con $\beta$. Raccogliendo le prime due cifre:

$$\tfrac12\bigl[\ket{00}(\alpha\ket0+\beta\ket1)+\ket{01}(\alpha\ket1+\beta\ket0)+\ket{10}(\alpha\ket0-\beta\ket1)+\ket{11}(\alpha\ket1-\beta\ket0)\bigr].$$

Le quattro parentesi sono $\ket\psi$, $X\ket\psi$, $Z\ket\psi$ e $XZ\ket\psi$. Sono vettori di lunghezza $1$, quindi ogni lettura ha probabilità $\tfrac14$. Bruno applica $X^{m_1}$, poi $Z^{m_2}$: poiché $X^2=Z^2=I$, resta $\ket\psi$. $\square$

**Il clone è escluso.** Dopo la misura i qubit di Ada sono in $\ket{m_2m_1}$: di $\alpha$ e $\beta$ non resta traccia. In nessun istante esistono due copie. $\square$

**Due bit sono necessari.** Supponiamo che ne bastino $c$. Bruno allora può **indovinare** quelle $c$ cifre prima di riceverle, e con probabilità $2^{-c}$ ottiene subito il qubit giusto. Ora Ada teletrasporti il qubit di una codifica superdensa con messaggio di due bit: Bruno, senza avere ricevuto nulla, conoscerebbe il messaggio con probabilità almeno $2^{-c}$. Ma chi non ha ricevuto nulla indovina fra quattro messaggi con probabilità $\tfrac14$ esatta, altrimenti la notizia viaggerebbe istantaneamente. Quindi $2^{-c}\le\tfrac14$, cioè $c\ge2$. $\square$

## Esempi svolti {#esempi}

::: esempio Correzione dopo le letture 10
Lo stato è $0{,}6\ket0+0{,}8\ket1$, e Ada legge $m_2=1$, $m_1=0$. Che cosa ha in mano Bruno, e che cosa fa?

**Lo stato di Bruno.** Il termine con $\ket{10}$ è $Z\ket\psi=0{,}6\ket0-0{,}8\ket1$.

**La correzione.** $m_1=0$: nessuna $X$. $m_2=1$: una $Z$, che restituisce $0{,}6\ket0+0{,}8\ket1$.
:::

::: esempio Teletrasporto senza correzione
Bruno tiene il suo qubit com'è, qualunque cosa dica Ada. Quanto somiglia in media allo stato spedito?

**I quattro casi.** Le probabilità di riconoscere $\ket\psi$ in $\ket\psi$, $X\ket\psi$, $Z\ket\psi$, $XZ\ket\psi$ sono $1$, $x^2$, $z^2$, $y^2$, con $(x,y,z)$ il punto di $\ket\psi$ sulla sfera.

**La media.** $\tfrac14(1+x^2+y^2+z^2)=\tfrac12$, per ogni stato: quanto un qubit preso a caso. Senza telefonata il teletrasporto vale nulla.
:::

::: esempio Teletrasporto di mezza coppia
Il qubit $2$ di Ada è a sua volta legato a un quarto qubit, di Carla: insieme formano $\ket{\Phi^+}$. Che cosa succede se Ada lo teletrasporta a Bruno?

**Il calcolo.** L'identità vale separatamente per ogni stato del qubit di Carla, e resta vera per la loro somma.

**La lettura.** Alla fine Carla e Bruno possiedono una coppia di Bell, e i loro qubit potrebbero essere nati a mille chilometri di distanza. Nella [quarta lezione](unit:teletrasporto-e-codifica-superdensa-4) questo diventa un modo di costruire linee lunghe.
:::

```qiskit Sei stati a caso e le loro correzioni
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector, partial_trace, random_statevector, state_fidelity

coppia = QuantumCircuit(2)
coppia.h(1)
coppia.cx(1, 0)
ada = QuantumCircuit(3)
ada.cx(2, 1)
ada.h(2)

print("letture  prima della correzione   dopo")
for k in range(6):
    psi = random_statevector(2, seed=k)
    s = psi.tensor(Statevector(coppia)).evolve(ada)     # psi sul qubit 2, la coppia su 1 e 0
    s.seed(k)
    cifre, s = s.measure([1, 2])                      # a sinistra m2, a destra m1
    prima = state_fidelity(psi, partial_trace(s, [1, 2]))
    bruno = QuantumCircuit(3)
    if cifre[1] == "1":
        bruno.x(0)
    if cifre[0] == "1":
        bruno.z(0)
    dopo = state_fidelity(psi, partial_trace(s.evolve(bruno), [1, 2]))
    print(f"   {cifre}          {prima:.3f}            {dopo:.3f}")
>>> uscita
letture  prima della correzione   dopo
   10          0.765            1.000
   10          0.679            1.000
   01          0.080            1.000
   00          1.000            1.000
   11          0.006            1.000
   11          0.256            1.000
```

Prima della correzione la somiglianza dipende dalla lettura e dallo stato. Dopo, è sempre $1$.

## Gli errori tipici {#errori}

::: errore Velocità superiore a quella della luce
La misura di Ada cambia all'istante la descrizione del qubit di Bruno. Finché mancano le due cifre quel qubit risponde come una moneta, in ogni base. Il trasferimento si compie quando arriva la telefonata, che va alla velocità della luce o meno.
:::

::: errore Cifre classiche credute descrizione dello stato
Le cifre $m_2m_1$ sono quattro casi ugualmente probabili per ogni $\ket\psi$. Un ascoltatore che le sente non impara nulla. Dicono a Bruno quale specchio togliere, e tacciono su ciò che lo specchio riflette.
:::

::: errore Trasporto di materia
Nei racconti di fantascienza qualcosa si smonta qui e si rimonta là. Il protocollo richiede che la materia sia già arrivata: il qubit di Bruno esiste da prima, e riceve uno stato. Per un oggetto grande servirebbe una coppia di Bell per ogni qubit che lo descrive.
:::

## Esercizi {#esercizi}

::: esercizio Stato con un'ampiezza immaginaria [base]
Ada spedisce $\ket\psi=\tfrac{\ket0+i\ket1}{\sqrt2}$ e legge $m_2m_1=01$. Scrivi lo stato di Bruno prima e dopo la correzione.
>>> soluzione
**Prima.** $X\ket\psi=\tfrac{\ket1+i\ket0}{\sqrt2}$, che a meno della fase $i$ è $\tfrac{\ket0-i\ket1}{\sqrt2}$: il punto opposto della sfera.
---
**Dopo.** Una $X$, nessuna $Z$: torna $\tfrac{\ket0+i\ket1}{\sqrt2}$.
:::

::: esercizio Teletrasporto sulla Luna [base]
Ada è sulla Terra, Bruno sulla Luna, a $384\,000$ chilometri. La coppia è già divisa. Quanto tempo passa al minimo fra la misura di Ada e la comparsa di $\ket\psi$ nelle mani di Bruno? E per $100$ qubit, quante cifre dice Ada?
>>> soluzione
**Il tempo.** $\tfrac{3{,}84\cdot10^8}{3{,}00\cdot10^8}=1{,}28$ secondi: il viaggio delle due cifre via radio.
---
**Le cifre.** Due per qubit: $200$ bit, e cento coppie di Bell consumate.
:::

::: esercizio Coppia di Bell sbagliata [medio]
La sorgente distribuisce $\ket{\Psi^-}=\tfrac{\ket{01}-\ket{10}}{\sqrt2}$ al posto di $\ket{\Phi^+}$, e Bruno lo sa. Come cambia la sua correzione?
>>> soluzione
**La coppia.** Agendo sul solo qubit di Bruno, $XZ$ porta $\tfrac{\ket{00}+\ket{11}}{\sqrt2}$ in $\tfrac{\ket{01}-\ket{10}}{\sqrt2}$: infatti $XZ\ket0=\ket1$ e $XZ\ket1=-\ket0$.
---
**L'effetto.** Quelle due porte agiscono sul qubit $0$, e Ada può misurare prima o dopo di esse. Bruno trova quindi lo stato del protocollo consueto con una $XZ$ in più.
---
**La correzione.** Aggiunge $1$ a entrambe le cifre, modulo $2$: applica $X$ se $m_1=0$ e $Z$ se $m_2=0$. Resta al più un segno davanti a tutto lo stato, che nessuna misura vede.
:::

::: esercizio Perdita di una cifra classica [medio]
La linea cade e Bruno riceve soltanto $m_1$. Corregge con $X$ quando serve, e di $m_2$ ignora tutto. Quali stati arrivano indenni? Qual è la fedeltà media su tutta la sfera?
>>> soluzione
**Lo stato.** Con probabilità un mezzo Bruno ha $\ket\psi$, altrimenti $Z\ket\psi$: la sua freccia $(x,y,z)$ diventa $(0,0,z)$.
---
**Gli stati indenni.** $\ket0$ e $\ket1$. La cifra $m_2$ serviva ai segni, e quei due stati ne sono privi.
---
**La media.** La fedeltà è $\tfrac{1+z^2}2$. Su una sfera la media di $z^2$ è $\tfrac13$, quindi si ottiene $\tfrac23$: proprio quanto farebbe Ada misurando lo stato e raccontando la cifra letta.
:::

::: esercizio Porta applicata prima dello stato [avanzato]
Prima del teletrasporto Bruno applica una porta $U$ alla sua metà della coppia. Che cosa ha in mano dopo la misura di Ada? Per $U=H$ trova la correzione che gli lascia $H\ket\psi$. Per quali porte $U$ la correzione si fa ancora con $X$ e $Z$?
>>> soluzione
**Lo stato.** La porta $U$ e la misura di Ada toccano qubit diversi, e l'ordine è indifferente: Bruno ha $U\,X^{m_1}Z^{m_2}\ket\psi$.
---
**Il caso di $H$.** Poiché $HX=ZH$ e $HZ=XH$, lo stato è $Z^{m_1}X^{m_2}H\ket\psi$. Bruno applica $Z^{m_1}$ e poi $X^{m_2}$: le due cifre si scambiano il compito.
---
**In generale.** Serve che $UXU^\dagger$ e $UZU^\dagger$ siano ancora prodotti di $X$ e $Z$: sono le [porte di Clifford](unit:universalita-e-compilazione-1). Per $T$ si trova $TXT^\dagger\propto SX$, e la correzione chiede una $S$. È il modo in cui i [codici correttori](unit:correzione-degli-errori-3) applicano $T$: prima si prepara la coppia, con calma, poi si teletrasporta attraverso di essa. $\square$
:::

## Hai capito? {#domande}

::: domanda Destino dell'originale
Al termine del teletrasporto, in che stato si trova il qubit $2$ di Ada?
( ) Intrecciato con il qubit di Bruno. | La misura ha sciolto ogni legame.
( ) In $\ket\psi$, come all'inizio. | Sarebbe un clone, e il teorema lo vieta.
(x) In $\ket0$ o $\ket1$, secondo la cifra letta. | La misura ha cancellato $\alpha$ e $\beta$ dal lato di Ada.
:::

::: domanda Risorse per tre qubit
Ada vuole teletrasportare tre qubit intrecciati fra loro. Di che cosa ha bisogno?
(x) Tre coppie di Bell e sei bit. | Si teletrasportano uno alla volta, e i legami si conservano.
( ) Una coppia di Bell e sei bit. | Ogni qubit consuma la propria coppia.
( ) Tre coppie di Bell e otto bit, uno per ampiezza. | Le ampiezze restano ignote: si telefonano due cifre per qubit.
:::

::: domanda Informazione nelle cifre di Ada
Una spia registra tutte le telefonate di Ada a Bruno. Che cosa sa degli stati trasferiti?
( ) I segni, perché $m_2$ riguarda $Z$. | $m_2$ dice quale correzione fare, e tace sul segno di partenza.
( ) Il valore più probabile di ogni qubit. | Le cifre sono indipendenti da $\alpha$ e $\beta$.
(x) Nulla: le quattro coppie di cifre hanno probabilità $\tfrac14$ per qualunque stato. | L'annuncio è rumore per chi manca della coppia.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Con una coppia di Bell e due cifre uno stato ignoto passa da un qubit a un altro, lontano.
- La misura di Bell di Ada dà quattro letture ugualmente probabili, e lascia a Bruno $\ket\psi$, $X\ket\psi$, $Z\ket\psi$ o $XZ\ket\psi$.
- Bruno applica $X^{m_1}$ e poi $Z^{m_2}$. Senza le cifre ha in mano una moneta.
- L'originale viene distrutto e la coppia consumata: nessuna copia, nessun messaggio istantaneo.
- È la codifica superdensa letta al contrario: due bit in cambio di un qubit.
:::

**Prima di questa lezione**: [Codifica superdensa](unit:teletrasporto-e-codifica-superdensa-1); [Teorema di non clonazione](unit:misura-e-regola-di-born-4).

**Dopo questa lezione**: [Fedeltà e distillazione](unit:teletrasporto-e-codifica-superdensa-3).

**Per approfondire**: C. H. Bennett, G. Brassard, C. Crépeau, R. Jozsa, A. Peres, W. K. Wootters, «Teleporting an unknown quantum state via dual classical and Einstein-Podolsky-Rosen channels», *Physical Review Letters*, 1993; D. Bouwmeester e altri, «Experimental quantum teleportation», *Nature*, 1997; J.-G. Ren e altri, «Ground-to-satellite quantum teleportation», *Nature*, 2017.
