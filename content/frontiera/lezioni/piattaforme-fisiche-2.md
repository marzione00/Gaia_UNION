---
unit: piattaforme-fisiche-2
titolo: Il qubit transmon
sottotitolo: Un circuito elettrico con livelli di energia, e il trucco che ne isola due
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Livelli equidistanti e selettività
Una bobina e un condensatore formano un circuito che oscilla, come una molla. Raffreddato a venti millikelvin ha livelli di energia ben separati, da $5$ gigahertz ciascuno. Il più basso potrebbe essere $\ket0$, il successivo $\ket1$. Mandi l'impulso che porta da $\ket0$ a $\ket1$. Che cosa succede a chi era già in $\ket1$?
:::

Sale a $\ket2$, perché il gradino è identico. E da $\ket2$ a $\ket3$, e così via. L'impulso dovrebbe scambiare due livelli, e ne mette in moto infiniti. Una molla è un cattivo qubit proprio perché è una molla perfetta.

Serve un oscillatore un poco sbagliato, con i gradini diversi fra loro. Nei metalli superconduttori esiste un componente che fa esattamente questo.

## L'idea in parole {#idea}

::: idea L'altalena spinta forte
Un'altalena che si muove poco ha sempre lo stesso ritmo, qualunque sia l'ampiezza. Spinta in alto rallenta: chi la spinge al ritmo di prima si trova fuori tempo. Fra il movimento più piccolo e quello successivo c'è già una differenza, minuscola, e su un qubit la si può sfruttare.
:::

Il ruolo dell'altalena è svolto da una **giunzione Josephson**: due pezzi di superconduttore separati da un velo di isolante spesso un paio di nanometri. Le coppie di elettroni lo attraversano, e l'energia dipende dalla differenza di fase $\varphi$ fra le due parti come $-E_J\cos\varphi$: la stessa curva dell'altalena.

L'analogia ha due limiti.

- L'altalena può avere qualunque energia. Il circuito ne ha soltanto alcune, come un atomo, e per questo lo si chiama atomo artificiale.
- Un'altalena è un oggetto. Qui a oscillare è una corrente di miliardi di elettroni che si comportano come una sola particella.

## L'esperimento guidato {#esperimento}

Nel laboratorio a sinistra c'è la conca con i suoi livelli, a destra l'errore di un impulso che dovrebbe portare $\ket0$ in $\ket1$, al variare della durata. In giallo la parte che fugge in $\ket2$.

::: previsione Larghezza spettrale di un impulso breve
I due gradini differiscono di $287$ megahertz. Un impulso di $5$ nanosecondi quanta parte dello stato manda in $\ket2$?
( ) Nessuna: la frequenza è quella del primo gradino.
(x) Circa il sei per cento.
( ) Circa metà.
( ) Tutta.
>>> esito
Un suono molto breve non ha una nota precisa, e un impulso breve contiene tutte le frequenze entro circa $\tfrac1{5\text{ ns}}=200$ megahertz da quella scelta. Il secondo gradino ne prende una parte. Con $20$ nanosecondi la fuga scende sotto due parti su centomila.
:::

::: laboratorio macchine
{"vista":"transmon","rapporto":50,"durata":5}
---
Allunga l'impulso e segui le due curve. Poi riporta la durata a $20$ nanosecondi e abbassa il rapporto fino a $5$: i gradini diventano più diversi, ed è un vantaggio. Quale numero dice che cosa si è perso in cambio?
:::

È l'ultima riga delle frequenze: con rapporto $5$ il primo salto cambia di $268$ megahertz a seconda delle cariche che si trovano vicino al chip. Con $50$ cambia di $10$ **kilo**hertz.

La curva azzurra sta più in alto di quella gialla. Durante l'impulso il terzo livello sposta un poco anche il primo salto, e una parte dello stato resta in $\ket0$. È un errore sempre uguale, e si toglie ritoccando la frequenza e la forma dell'impulso; la fuga in $\ket2$ è più difficile da riparare.

## Il formalismo {#formalismo}

Il circuito ha due energie, che scriviamo come frequenze dividendo per $h$. $E_C$ è il costo di spostare un elettrone sul condensatore: più il condensatore è grande, più è piccola. $E_J$ è l'altezza della conca della giunzione. Se $n$ conta le coppie di elettroni passate,

$$H=4E_C\,(n-n_g)^2-E_J\cos\varphi,$$

dove $n_g$ è il disturbo delle cariche vicine. È una molla con un difetto: vicino al fondo $-\cos\varphi\approx-1+\tfrac{\varphi^2}2$, e più in alto la conca si allarga.

::: lettura I gradini si accorciano
{"w":428,"h":226,"items":[{"t":"poly","pts":[[68.3,44.7],[70.3,55.7],[72.3,66.4],[74.3,76.7],[76.3,86.6],[78.2,96.1],[80.2,105.3],[82.2,114.1],[84.2,122.5],[86.2,130.5],[88.2,138.2],[90.2,145.5],[92.2,152.4],[94.2,159.0],[96.2,165.1],[98.2,170.9],[100.1,176.3],[102.1,181.4],[104.1,186.1],[106.1,190.4],[108.1,194.3],[110.1,197.9],[112.1,201.0],[114.1,203.8],[116.1,206.3],[118.1,208.3],[120.0,210.0],[122.0,211.3],[124.0,212.3],[126.0,212.8],[128.0,213.0],[130.0,212.8],[132.0,212.3],[134.0,211.3],[136.0,210.0],[137.9,208.3],[139.9,206.3],[141.9,203.8],[143.9,201.0],[145.9,197.9],[147.9,194.3],[149.9,190.4],[151.9,186.1],[153.9,181.4],[155.9,176.3],[157.8,170.9],[159.8,165.1],[161.8,159.0],[163.8,152.4],[165.8,145.5],[167.8,138.2],[169.8,130.5],[171.8,122.5],[173.8,114.1],[175.8,105.3],[177.8,96.1],[179.7,86.6],[181.7,76.7],[183.7,66.4],[185.7,55.7],[187.7,44.7]],"c":"muted","w":1.8,"dash":"5 4","parte":"c"},{"t":"poly","pts":[[33.8,43.0],[36.9,43.5],[40.0,44.9],[43.2,47.2],[46.3,50.3],[49.5,54.4],[52.6,59.2],[55.7,64.8],[58.9,71.1],[62.0,78.0],[65.2,85.5],[68.3,93.4],[71.5,101.7],[74.6,110.3],[77.7,119.1],[80.9,128.0],[84.0,136.9],[87.2,145.7],[90.3,154.3],[93.4,162.6],[96.6,170.5],[99.7,178.0],[102.9,184.9],[106.0,191.2],[109.2,196.8],[112.3,201.6],[115.4,205.7],[118.6,208.8],[121.7,211.1],[124.9,212.5],[128.0,213.0],[131.1,212.5],[134.3,211.1],[137.4,208.8],[140.6,205.7],[143.7,201.6],[146.8,196.8],[150.0,191.2],[153.1,184.9],[156.3,178.0],[159.4,170.5],[162.6,162.6],[165.7,154.3],[168.8,145.7],[172.0,136.9],[175.1,128.0],[178.3,119.1],[181.4,110.3],[184.5,101.7],[187.7,93.4],[190.8,85.5],[194.0,78.0],[197.1,71.1],[200.3,64.8],[203.4,59.2],[206.5,54.4],[209.7,50.3],[212.8,47.2],[216.0,44.9],[219.1,43.5],[222.2,43.0]],"c":"ax","w":2.6},{"t":"line","p":[104.0,187.2,152.0,187.2],"c":"force","w":3},{"t":"text","p":[92.0,192.2],"s":"0","size":14,"c":"ax"},{"t":"line","p":[84.5,138.1,171.5,138.1],"c":"force","w":3},{"t":"text","p":[72.5,143.1],"s":"1","size":14,"c":"ax"},{"t":"line","p":[69.0,95.2,187.0,95.2],"c":"muted","w":2},{"t":"text","p":[57.0,100.2],"s":"2","size":14,"c":"ax"},{"t":"arrow","p":[252,187.2,252,138.1],"c":"force","w":3,"parte":"a"},{"t":"arrow","p":[252,138.1,252,95.2],"c":"accent","w":3,"parte":"b"},{"t":"text","p":[266,167.64999999999998],"s":"2,89 GHz","size":15,"c":"force","a":"start","parte":"a"},{"t":"text","p":[266,121.65],"s":"2,52 GHz","size":15,"c":"accent","a":"start","parte":"b"},{"t":"text","p":[262,28],"s":"molla: scalini uguali","size":14,"c":"muted","a":"start","parte":"c"}]}
---
$$\parte{c}{\sqrt{8E_JE_C}},\qquad\parte{a}{f_{01}\approx\sqrt{8E_JE_C}-E_C},\qquad\parte{b}{f_{12}\approx\sqrt{8E_JE_C}-2E_C}$$

[c] la parabola : una molla perfetta avrebbe tutti i gradini uguali
[a] da 0 a 1 : il salto del qubit. Con $E_J=5$ ed $E_C=0{,}25$ vale $2{,}89$ GHz
[b] da 1 a 2 : più corto, e la frequenza del primo salto lo manca
:::

::: definizione Anarmonia
L'**anarmonia** è $\alpha=f_{12}-f_{01}$, la differenza fra il secondo gradino e il primo. Per una molla è zero, per questi circuiti è circa $-E_C$.
:::

**La scelta del rapporto.** Con $E_J$ simile a $E_C$ l'anarmonia è enorme, e il salto dipende moltissimo da $n_g$, cioè da ogni elettrone di passaggio. I primi qubit a carica vivevano pochi nanosecondi per questo. Aumentando il rapporto la dipendenza da $n_g$ crolla, mentre l'anarmonia si riduce con calma.

::: legge Compromesso del transmon
Al crescere di $\tfrac{E_J}{E_C}$ il disturbo delle cariche cala **esponenzialmente**, come $e^{-\sqrt{8E_J/E_C}}$. L'anarmonia, misurata in confronto a $f_{01}$, cala soltanto come una radice, $\sqrt{\tfrac{E_C}{8E_J}}$.
:::

Un circuito con rapporto fra $30$ e $100$ si chiama **transmon**. Fu proposto a Yale nel $2007$, ed è la base di quasi tutti i processori superconduttori di oggi.

| $E_J/E_C$ | $f_{01}$ (GHz) | $\alpha$ (MHz) | disturbo delle cariche |
|---|---|---|---|
| $5$ | $1{,}41$ | $-881$ | $268$ MHz |
| $10$ | $1{,}98$ | $-637$ | $63$ MHz |
| $20$ | $2{,}89$ | $-364$ | $4{,}4$ MHz |
| $50$ | $4{,}74$ | $-287$ | $10$ kHz |
| $100$ | $6{,}81$ | $-274$ | $6$ Hz |

(Tutti con $E_C=0{,}25$ GHz. I valori vengono dal calcolo dei livelli, senza approssimazioni.)

::: legge Durata minima di una porta
Un impulso lungo $\tau$ contiene frequenze sparse per circa $\tfrac1\tau$. Per lasciare in pace il livello $\ket2$ serve $\tau$ di qualche volta $\tfrac1{|\alpha|}$.
:::

Con $|\alpha|=287$ megahertz, $\tfrac1{|\alpha|}\approx3{,}5$ nanosecondi, e le porte vere durano fra $20$ e $40$. È un limite di velocità che viene dalla forma della conca.

**Accordare, unire, leggere.** Due giunzioni in parallelo formano un anello, e un piccolo campo magnetico cambia $E_J$: la frequenza diventa una manopola. Due transmon vicini, portati per un istante alla stessa frequenza, si scambiano l'eccitazione, e da lì nasce una [porta controllata](unit:porte-a-piu-qubit-1). Per leggere si usa un risonatore accanto al qubit: la sua nota si sposta un poco a seconda che il qubit sia in $\ket0$ o in $\ket1$, e una microonda che lo attraversa riporta la risposta in mezzo microsecondo.

::: approfondimento Effetto tunnel quantistico macroscopico
Fra il $1984$ e il $1985$, a Berkeley, John Clarke, Michel Devoret e John Martinis raffreddarono una giunzione e la studiarono come se fosse un atomo. Trovarono che usciva dalla sua conca passando **attraverso** la parete, e che assorbiva microonde soltanto a certe frequenze: un circuito visibile a occhio nudo, con effetto tunnel e livelli di energia. Nel $2025$ hanno ricevuto il premio Nobel per la fisica. Da quel lavoro discendono il primo qubit superconduttore, costruito in Giappone nel $1999$, e il transmon.
:::

## Le dimostrazioni {#dimostrazione}

**La molla.** Vicino al fondo $H\approx4E_Cn^2+\tfrac{E_J}2\varphi^2$, con $n$ e $\varphi$ legati come posizione e velocità. È un oscillatore, e i suoi livelli distano $\sqrt{8E_JE_C}$: basta confrontare con $\tfrac{p^2}{2m}+\tfrac k2x^2$, che dà $\sqrt{\tfrac km}$ con $\tfrac1{m}=8E_C$ e $k=E_J$. $\square$

**Il difetto.** Il termine successivo di $-E_J\cos\varphi$ è $-\tfrac{E_J}{24}\varphi^4$. Sul livello $m$ di un oscillatore la media di $\varphi^4$ è $3\,(2m^2+2m+1)\bigl(\tfrac{2E_C}{E_J}\bigr)$. L'energia cala di $\tfrac{E_C}4(2m^2+2m+1)$: di $\tfrac{E_C}4$, $\tfrac{5E_C}4$, $\tfrac{13E_C}4$ per $m=0,1,2$. I gradini perdono $E_C$ e $2E_C$. $\square$

**Perché le cariche smettono di contare.** $n_g$ cambia i livelli soltanto se la fase può fare un giro completo, da $-\pi$ a $\pi$, passando sopra o attraverso la cresta. In fondo a una conca profonda l'onda arriva alla cresta quasi spenta, e la sua coda decresce in modo esponenziale con $\sqrt{E_J/E_C}$. $\square$

## Esempi svolti {#esempi}

::: esempio Parametri per un transmon da $5$ gigahertz
Con $E_C=0{,}25$ gigahertz, quale $E_J$ serve per $f_{01}=5$ gigahertz? È un transmon?

**L'equazione.** $\sqrt{8\cdot0{,}25\,E_J}=5{,}25$, quindi $2E_J=27{,}56$ ed $E_J\approx13{,}8$ gigahertz.

**Il rapporto.** $\tfrac{13{,}8}{0{,}25}\approx55$: sì.

**In laboratorio.** $E_C=0{,}25$ gigahertz corrisponde a un condensatore di circa $77$ femtofarad, due placche di mezzo millimetro. La giunzione regge circa $28$ nanoampere.
:::

::: esempio Durata minima di un impulso
Con $\alpha=-287$ megahertz, un impulso a campana dà una fuga in $\ket2$ di $6{,}2\%$ in $5$ nanosecondi, $0{,}015\%$ in $8$ e $1{,}6\cdot10^{-5}$ in $20$. Una coerenza di $89$ microsecondi costa $\tfrac\tau{3T_2}$. Quale durata conviene?

**La coerenza.** $\tfrac{0{,}005}{267}\approx1{,}9\cdot10^{-5}$ a $5$ nanosecondi, $3\cdot10^{-5}$ a $8$, $7{,}5\cdot10^{-5}$ a $20$.

**Il confronto.** A $5$ la fuga domina di gran lunga. Fra $8$ e $20$ i due errori si equivalgono.

**La lettura.** Si sta poco sopra il punto di incontro, e il resto lo fa la forma dell'impulso.
:::

::: esempio Sensibilità alla carica
Nel caso peggiore il salto si sposta di tutto il valore scritto in tabella. Dopo quanto tempo la fase è sbagliata di un radiante, con rapporto $5$, $50$ e $100$?

**La formula.** Uno spostamento $\Delta f$ accumula $2\pi\,\Delta f\,t$ radianti: $t=\tfrac1{2\pi\Delta f}$.

**I tempi.** $0{,}6$ nanosecondi, $16$ microsecondi, $25$ millisecondi.

**La lettura.** Fra il primo e l'ultimo ci sono sette ordini di grandezza, ottenuti ingrandendo un condensatore.
:::

```python I livelli di un transmon
from math import sqrt

def sotto(d, e, x):
    """Quanti autovalori di una matrice tridiagonale sono minori di x."""
    quanti, q = 0, 1.0
    for i, v in enumerate(d):
        q = v - x - (e * e / q if i else 0)
        q = q or 1e-300
        quanti += q < 0
    return quanti

def livelli(EJ, EC, ng=0.0, quanti=3):
    # coppie di elettroni passate, da -20 a 20; la giunzione ne sposta una alla volta
    d = [4 * EC * (n - ng) ** 2 for n in range(-20, 21)]
    trovati = []
    for k in range(quanti):
        a, b = -EJ - 1, 4 * EC * 441 + EJ
        for _ in range(80):
            m = (a + b) / 2
            a, b = (a, m) if sotto(d, EJ / 2, m) > k else (m, b)
        trovati.append((a + b) / 2)
    return trovati

EC = 0.25
print("EJ/EC    f01    formula   alfa (MHz)   cariche (MHz)")
for r in (5, 10, 20, 50, 100):
    E = livelli(r * EC, EC)
    mossi = livelli(r * EC, EC, 0.5)
    f01, f12 = E[1] - E[0], E[2] - E[1]
    balla = abs(mossi[1] - mossi[0] - f01)
    print(f"{r:4} {f01:8.3f} {EC * (sqrt(8 * r) - 1):8.3f} {1000 * (f12 - f01):10.0f} {1000 * balla:14.5f}")
>>> uscita
EJ/EC    f01    formula   alfa (MHz)   cariche (MHz)
   5    1.411    1.331       -881      268.32261
  10    1.975    1.986       -637       62.80958
  20    2.889    2.912       -364        4.35291
  50    4.735    4.750       -287        0.00991
 100    6.811    6.821       -274        0.00001
```

La formula approssimata è già buona per un rapporto di $20$, e a $50$ sbaglia di $15$ megahertz su quasi cinquemila.

## Gli errori tipici {#errori}

::: errore Transmon ridotto a due livelli
Ne ha molti, e se ne usano due. Il livello $\ket2$ è sempre lì, e ciò che vi finisce esce dal calcolo: nessuna delle porte pensate per $\ket0$ e $\ket1$ lo riporta indietro.
:::

::: errore Anarmonia massima come obiettivo
Gradini molto diversi permettono porte più veloci. Nel transmon si pagano con la sensibilità alle cariche, e un qubit veloce che dura mezzo nanosecondo non serve. Altri circuiti, come il *fluxonium*, cercano un equilibrio diverso.
:::

::: errore Uniformità attribuita ai dispositivi
Due atomi di rubidio sono identici. Due transmon disegnati allo stesso modo differiscono di qualche percento, perché lo strato isolante non viene mai uguale. Ogni qubit va misurato, e ogni impulso regolato per lui.
:::

## Esercizi {#esercizi}

::: esercizio Frequenze dai parametri del circuito [base]
$E_J=20$ ed $E_C=0{,}2$ gigahertz. Stima $f_{01}$, $f_{12}$ e l'anarmonia.
>>> soluzione
**La radice.** $\sqrt{8\cdot20\cdot0{,}2}=\sqrt{32}\approx5{,}66$.
---
**Le frequenze.** $5{,}46$ e $5{,}26$ gigahertz. L'anarmonia è circa $-200$ megahertz.
:::

::: esercizio Oscillatore armonico pilotato [base]
Un oscillatore perfetto da $5$ gigahertz parte da $\ket0$. Riceve un impulso alla sua frequenza. Può finire esattamente in $\ket1$?
>>> soluzione
**I passaggi.** Appena $\ket1$ comincia a riempirsi, la stessa frequenza lo spinge verso $\ket2$, e così via.
---
**La risposta.** No: lo stato si allarga su molti livelli insieme. Con soli impulsi una molla resta una molla, e $\ket1$ da solo non si raggiunge.
:::

::: esercizio Transmon accordabile con il flusso [medio]
In un anello con due giunzioni uguali $E_J$ diventa $E_J\,|\cos\pi\Phi|$, con $\Phi$ flusso in unità naturali. Un transmon ha $f_{01}=5$ ed $E_C=0{,}25$ gigahertz per $\Phi=0$. Quanto vale $f_{01}$ per $\Phi=\tfrac13$?
>>> soluzione
**La giunzione.** $\cos60°=\tfrac12$: $E_J$ si dimezza.
---
**La frequenza.** $\tfrac{5{,}25}{\sqrt2}-0{,}25\approx3{,}46$ gigahertz.
---
**Il prezzo.** Una manopola sensibile sente anche i campi magnetici vaganti. Nel punto $\Phi=0$, dove la curva è piatta, l'effetto dei piccoli disturbi è nullo al primo ordine.
:::

::: esercizio Riscalamento di durata e anarmonia [medio]
Con $\alpha=-287$ megahertz e un impulso di $10$ nanosecondi la fuga in $\ket2$ è $2{,}7\cdot10^{-4}$. Un altro transmon ha $\alpha=-205$. Quale durata dà la stessa fuga?
>>> soluzione
**Il prodotto.** Per impulsi della stessa forma tutto dipende da $\alpha\tau$, che è un numero puro.
---
**La durata.** $10\cdot\tfrac{287}{205}=14$ nanosecondi.
:::

::: esercizio Spettro del transmon [avanzato]
Usa $E_m\approx\sqrt{8E_JE_C}\,\bigl(m+\tfrac12\bigr)-\tfrac{E_C}4(2m^2+2m+1)$ per trovare il gradino da $m$ a $m+1$. Fino a quale livello i gradini restano positivi con $\tfrac{E_J}{E_C}=50$? Perché la formula smette di valere prima?
>>> soluzione
**Il gradino.** $2(m+1)^2+2(m+1)-2m^2-2m=4(m+1)$, quindi $E_{m+1}-E_m=\sqrt{8E_JE_C}-(m+1)E_C$: ogni gradino è più corto di $E_C$ del precedente.
---
**Il conto.** $\sqrt{8\cdot50}=20$: positivi fino a $m=18$.
---
**Il limite.** La conca è alta $2E_J=100E_C$. Partendo dal livello più basso, a $9{,}75$, e aggiungendo i gradini si trova $9{,}75+19+18+17+16+15=94{,}75$: sei livelli, e il prossimo uscirebbe. Lassù la fase gira libera e i livelli dipendono di nuovo dalle cariche. $\square$
:::

## Hai capito? {#domande}

::: domanda Funzione della giunzione Josephson
Perché in un qubit superconduttore si mette una giunzione al posto della bobina?
( ) Per alzare la temperatura di lavoro. | Il freddo serve comunque: il salto resta di qualche gigahertz.
(x) Per rendere diversi i gradini di energia. | Così un impulso può scegliere fra $\ket0$ e $\ket1$ senza salire oltre.
( ) Per far passare più corrente. | Una giunzione ne fa passare pochissima, decine di nanoampere.
:::

::: domanda Effetto di una capacità doppia
Raddoppi il condensatore lasciando la stessa giunzione. Che cosa ottieni?
( ) Gradini più diversi e porte più veloci. | L'anarmonia vale circa $-E_C$, che si è dimezzata.
(x) Meno disturbo dalle cariche e porte più lente. | Il rapporto raddoppia, l'anarmonia si dimezza.
( ) Una frequenza più alta. | $\sqrt{8E_JE_C}$ scende.
:::

::: domanda Limite alla velocità delle porte
Hai un generatore perfetto, capace di impulsi brevissimi. Perché non usi una porta da un nanosecondo?
( ) Consumerebbe troppa energia. | L'energia è minuscola: conta lo spettro.
( ) Il qubit ha bisogno di tempo per raffreddarsi. | In un nanosecondo la temperatura non fa in tempo a cambiare nulla.
(x) Un impulso così breve contiene anche la frequenza del secondo salto. | È una proprietà delle onde, che nessun generatore aggira.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una molla ha gradini uguali e non può fare da qubit. La giunzione Josephson li rende diversi.
- $f_{01}\approx\sqrt{8E_JE_C}-E_C$ e $\alpha\approx-E_C$.
- Con $\tfrac{E_J}{E_C}$ grande il disturbo delle cariche crolla e l'anarmonia cala poco: è il transmon.
- L'anarmonia fissa la velocità delle porte: qualche volta $\tfrac1{|\alpha|}$, cioè una ventina di nanosecondi.
:::

**Prima di questa lezione**: [Temperatura e preparazione dello stato](unit:piattaforme-fisiche-1); [Evoluzione temporale e oscillazioni di Rabi](unit:osservabili-e-autovalori-4).

**Dopo questa lezione**: [Ioni intrappolati e atomi neutri](unit:piattaforme-fisiche-3).

**Per approfondire**: J. Koch e altri, «Charge-insensitive qubit design derived from the Cooper pair box», 2007; Y. Nakamura, Y. A. Pashkin, J. S. Tsai, «Coherent control of macroscopic quantum states in a single-Cooper-pair box», 1999; F. Motzoi e altri, «Simple pulses for elimination of leakage in weakly nonlinear qubits», 2009; Accademia reale svedese delle scienze, *The Nobel Prize in Physics 2025*.
