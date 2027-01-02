---
unit: matrici-densita-e-canali-4
titolo: Rilassamento e decoerenza
sottotitolo: Due tempi, uno per l'energia e uno per il segno, e un impulso che ne fa recuperare uno
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Perdita di energia e perdita di fase
Un qubit superconduttore preparato in $\ket1$ resta lì, in media, circa settanta milionesimi di secondo. Preparato in $\ket+$ perde la memoria anche prima, senza che $\ket0$ e $\ket1$ abbiano cambiato quota. Quanti passi di calcolo si possono fare? E perché i tempi sono due?
:::

La lezione precedente ha descritto i rumori come guasti che capitano una volta. In una macchina vera il qubit è esposto di continuo: a ogni istante un poco di caduta, un poco di disordine nel segno. Il risultato si legge in microsecondi, e decide quanto può essere lungo un programma.

## L'idea in parole {#idea}

::: idea Corridori su una pista
Quindici corridori partono insieme, ognuno con il suo passo. Dopo qualche minuto sono sparsi lungo tutta la pista, e chi guarda da lontano vede soltanto confusione. A un fischio tutti si voltano e tornano indietro, ognuno con lo stesso passo di prima. Chi era davanti ha più strada da rifare ed è anche il più veloce. Arrivano tutti insieme.
:::

I corridori sono le esecuzioni dello stesso esperimento: in ognuna la frequenza del qubit è un poco diversa, e la sua fase avanza a un passo diverso. Il fischio è un impulso $X$ dato a metà strada. Si chiama **eco**.

L'analogia ha due limiti.

- I corridori tornano se conservano il passo. Se la frequenza cambia durante la prova, l'eco recupera soltanto in parte.
- Qualche corridore si ritira. È l'energia persa: nessun fischio lo riporta in pista.

## L'esperimento guidato {#esperimento}

Nel laboratorio quindici lancette girano ciascuna alla sua velocità. La freccia gialla è la loro media, cioè il contrasto che si misura. In basso a destra, la probabilità che il qubit sia ancora in $\ket1$.

::: previsione Valore massimo di $T_2$
L'energia si perde con $T_1=60$ microsecondi. Senza nessun altro disturbo, quanto può valere al massimo il tempo $T_2$ del segno?
( ) $30$ microsecondi.
( ) $60$ microsecondi.
(x) $120$ microsecondi.
( ) Quanto si vuole: i due tempi sono indipendenti.
>>> esito
La caduta moltiplica la quota di $\ket1$ per $1-\gamma$ e l'accordo per $\sqrt{1-\gamma}$. L'accordo si perde quindi a metà del ritmo, e dura il doppio: $T_2\le2T_1$.
:::

::: laboratorio miscele
{"vista":"tempi","energia":60,"segno":200,"sparse":0.1,"tempo":10,"eco":false}
---
Senza eco, trova dopo quanto tempo il contrasto scende a metà. Poi accendi l'eco e porta il tempo a $60$ microsecondi: quanto contrasto ritorna? Infine aumenta la dispersione delle frequenze: che cosa cambia alla fine della prova, con l'eco acceso?
:::

Senza eco metà del contrasto se ne va in circa $10$ microsecondi. Con l'eco, alla fine, torna il $45\%$, e la dispersione delle frequenze è diventata indifferente. Resta soltanto la perdita che nessun impulso ripara.

## Il formalismo {#formalismo}

Una caduta con probabilità piccola $\gamma$ a ogni istante, ripetuta senza sosta, dà un decadimento esponenziale. Lo stesso vale per i rovesci del segno. Il punto $(x,y,z)$ dello stato segue

$$x(t)=x\,e^{-t/T_2},\qquad y(t)=y\,e^{-t/T_2},\qquad z(t)=1-(1-z)\,e^{-t/T_1}.$$

::: definizione Tempi di rilassamento e di coerenza
$T_1$ è il tempo di **rilassamento**: quanto dura l'energia di $\ket1$ prima di finire nell'ambiente. $T_2$ è il tempo di **coerenza**: quanto dura l'accordo fra $\ket0$ e $\ket1$ in una sovrapposizione. La perdita di quest'accordo si chiama **decoerenza**.
:::

Dopo un tempo $T$ resta il $37\%$, dopo $3T$ il $5\%$. (La formula di $z$ suppone un ambiente freddo, che porta ogni cosa in $\ket0$.)

::: legge Relazione fra i due tempi
Se i soli disturbi del segno agiscono con un tempo $T_\varphi$,

$$\frac1{T_2}=\frac1{2T_1}+\frac1{T_\varphi},\qquad\text{quindi}\quad T_2\le2T_1.$$
:::

I ritmi si sommano, i tempi no. Chi migliora $T_1$ e lascia $T_\varphi$ com'è sposta il problema: a un certo punto è il segno a comandare.

**Le frequenze ballano.** Una parte del disordine nasce da una causa più lenta. Un campo magnetico, una carica vicina spostano la frequenza del qubit di una quantità $\delta$ che cambia da un'esecuzione all'altra e resta ferma durante ciascuna. La fase avanza di $\delta t$, e la media su molte prove si accorcia. Se gli scarti seguono una campana di larghezza $\sigma$, il contrasto delle [frange di Ramsey](unit:qubit-4) scende come $e^{-(\sigma t)^2/2}$, spesso molto prima di $T_2$.

::: lettura L'eco, fase per fase
{"w":454,"h":146,"items":[{"t":"poly","pts":[[106.0,62.0],[105.5,68.9],[103.8,75.6],[101.2,82.0],[97.6,87.9],[93.1,93.1],[87.9,97.6],[82.0,101.2],[75.6,103.8],[68.9,105.5],[62.0,106.0],[55.1,105.5],[48.4,103.8],[42.0,101.2],[36.1,97.6],[30.9,93.1],[26.4,87.9],[22.8,82.0],[20.2,75.6],[18.5,68.9],[18.0,62.0],[18.5,55.1],[20.2,48.4],[22.8,42.0],[26.4,36.1],[30.9,30.9],[36.1,26.4],[42.0,22.8],[48.4,20.2],[55.1,18.5],[62.0,18.0],[68.9,18.5],[75.6,20.2],[82.0,22.8],[87.9,26.4],[93.1,30.9],[97.6,36.1],[101.2,42.0],[103.8,48.4],[105.5,55.1],[106.0,62.0]],"c":"muted","w":1.4},{"t":"line","p":[62,62,101.6,62.0],"c":"ax","w":2},{"t":"line","p":[62,62,101.6,62.0],"c":"ax","w":2},{"t":"line","p":[62,62,101.6,62.0],"c":"ax","w":2},{"t":"line","p":[62,62,101.6,62.0],"c":"ax","w":2},{"t":"line","p":[62,62,101.6,62.0],"c":"ax","w":2},{"t":"text","p":[62,130],"s":"partenza","size":14.5,"c":"ax"},{"t":"arrow","p":[111,62,125,62],"c":"muted","w":1.8},{"t":"poly","pts":[[216.0,62.0],[215.5,68.9],[213.8,75.6],[211.2,82.0],[207.6,87.9],[203.1,93.1],[197.9,97.6],[192.0,101.2],[185.6,103.8],[178.9,105.5],[172.0,106.0],[165.1,105.5],[158.4,103.8],[152.0,101.2],[146.1,97.6],[140.9,93.1],[136.4,87.9],[132.8,82.0],[130.2,75.6],[128.5,68.9],[128.0,62.0],[128.5,55.1],[130.2,48.4],[132.8,42.0],[136.4,36.1],[140.9,30.9],[146.1,26.4],[152.0,22.8],[158.4,20.2],[165.1,18.5],[172.0,18.0],[178.9,18.5],[185.6,20.2],[192.0,22.8],[197.9,26.4],[203.1,30.9],[207.6,36.1],[211.2,42.0],[213.8,48.4],[215.5,55.1],[216.0,62.0]],"c":"muted","w":1.4},{"t":"line","p":[172,62,184.2,99.7],"c":"force","w":3,"parte":"a"},{"t":"line","p":[172,62,204.0,85.3],"c":"force","w":2,"parte":"a"},{"t":"line","p":[172,62,211.6,62.0],"c":"force","w":2,"parte":"a"},{"t":"line","p":[172,62,204.0,38.7],"c":"force","w":2,"parte":"a"},{"t":"line","p":[172,62,184.2,24.3],"c":"force","w":3,"parte":"a"},{"t":"circle","p":[184.2,24.3,5.5],"c":"force","parte":"a"},{"t":"text","p":[172,130],"s":"si aprono","size":14.5,"c":"force","parte":"a"},{"t":"arrow","p":[221,62,235,62],"c":"muted","w":1.8},{"t":"poly","pts":[[326.0,62.0],[325.5,68.9],[323.8,75.6],[321.2,82.0],[317.6,87.9],[313.1,93.1],[307.9,97.6],[302.0,101.2],[295.6,103.8],[288.9,105.5],[282.0,106.0],[275.1,105.5],[268.4,103.8],[262.0,101.2],[256.1,97.6],[250.9,93.1],[246.4,87.9],[242.8,82.0],[240.2,75.6],[238.5,68.9],[238.0,62.0],[238.5,55.1],[240.2,48.4],[242.8,42.0],[246.4,36.1],[250.9,30.9],[256.1,26.4],[262.0,22.8],[268.4,20.2],[275.1,18.5],[282.0,18.0],[288.9,18.5],[295.6,20.2],[302.0,22.8],[307.9,26.4],[313.1,30.9],[317.6,36.1],[321.2,42.0],[323.8,48.4],[325.5,55.1],[326.0,62.0]],"c":"muted","w":1.4},{"t":"line","p":[282,62,294.2,24.3],"c":"accent","w":3,"parte":"p"},{"t":"line","p":[282,62,314.0,38.7],"c":"accent","w":2,"parte":"p"},{"t":"line","p":[282,62,321.6,62.0],"c":"accent","w":2,"parte":"p"},{"t":"line","p":[282,62,314.0,85.3],"c":"accent","w":2,"parte":"p"},{"t":"line","p":[282,62,294.2,99.7],"c":"accent","w":3,"parte":"p"},{"t":"circle","p":[294.2,99.7,5.5],"c":"accent","parte":"p"},{"t":"text","p":[282,130],"s":"si ribaltano","size":14.5,"c":"accent","parte":"p"},{"t":"arrow","p":[331,62,345,62],"c":"muted","w":1.8},{"t":"poly","pts":[[436.0,62.0],[435.5,68.9],[433.8,75.6],[431.2,82.0],[427.6,87.9],[423.1,93.1],[417.9,97.6],[412.0,101.2],[405.6,103.8],[398.9,105.5],[392.0,106.0],[385.1,105.5],[378.4,103.8],[372.0,101.2],[366.1,97.6],[360.9,93.1],[356.4,87.9],[352.8,82.0],[350.2,75.6],[348.5,68.9],[348.0,62.0],[348.5,55.1],[350.2,48.4],[352.8,42.0],[356.4,36.1],[360.9,30.9],[366.1,26.4],[372.0,22.8],[378.4,20.2],[385.1,18.5],[392.0,18.0],[398.9,18.5],[405.6,20.2],[412.0,22.8],[417.9,26.4],[423.1,30.9],[427.6,36.1],[431.2,42.0],[433.8,48.4],[435.5,55.1],[436.0,62.0]],"c":"muted","w":1.4},{"t":"line","p":[392,62,431.6,62.0],"c":"force2","w":2,"parte":"r"},{"t":"line","p":[392,62,431.6,62.0],"c":"force2","w":2,"parte":"r"},{"t":"line","p":[392,62,431.6,62.0],"c":"force2","w":2,"parte":"r"},{"t":"line","p":[392,62,431.6,62.0],"c":"force2","w":2,"parte":"r"},{"t":"line","p":[392,62,431.6,62.0],"c":"force2","w":2,"parte":"r"},{"t":"text","p":[392,130],"s":"si ritrovano","size":14.5,"c":"force2","parte":"r"}]}
---
$$\parte{a}{\delta\,\tfrac t2}\;\longrightarrow\;\parte{p}{-\delta\,\tfrac t2}\;\longrightarrow\;\parte{r}{-\delta\,\tfrac t2+\delta\,\tfrac t2=0}$$

[a] a metà : ogni lancetta ha accumulato la sua fase, e il ventaglio è aperto
[p] l'impulso : una $X$ scambia $\ket0$ e $\ket1$, e il segno di ogni fase si rovescia
[r] alla fine : la seconda metà cancella la prima, qualunque sia $\delta$
:::

L'eco fu scoperta da Erwin Hahn nel $1950$, sui nuclei degli atomi, ed è rimasta uno strumento di base della risonanza magnetica. Negli annunci compaiono infatti due valori: $T_2^*$, misurato senza eco, e $T_2$, misurato con uno o più impulsi. Il secondo è di solito più grande, e un confronto onesto li tiene distinti.

::: legge Errore dovuto all'attesa
Un'attesa breve $t$ abbassa la fedeltà media di circa

$$1-F\approx\frac t{6T_1}+\frac t{3T_2}.$$

Nessuna porta può sbagliare meno di così, perché anche la porta migliore dura un certo tempo.
:::

::: metodo Interpretazione dei tempi di una macchina
1. Dividi $T_1$ e $T_2$ per la durata di una porta: conta il rapporto, più dei microsecondi.
2. Controlla che $T_2\le2T_1$. Se è molto più piccolo, il problema è il segno.
3. Confronta $T_2^*$ e $T_2$: una grande differenza indica disturbi lenti, che l'eco cancella.
4. Calcola l'errore minimo per porta e confrontalo con quello dichiarato.
:::

::: approfondimento Progressi nei tempi di coerenza
Nel $1999$ il primo qubit superconduttore perse la coerenza in pochi miliardesimi di secondo. Nel $2025$ un gruppo di Princeton ha pubblicato un transmon di tantalio su silicio con $T_1$ fino a $1{,}68$ millisecondi. Gli atomi neutri tenuti da pinzette di luce hanno raggiunto nello stesso anno $12{,}6$ secondi di coerenza, con più di seimila atomi insieme. Un singolo ione di itterbio, protetto da una lunga serie di echi, ha superato l'ora nel $2021$. La classifica però inganna: le porte degli atomi e degli ioni durano molto più di quelle dei circuiti, e a decidere è il rapporto fra i due tempi.
:::

## Le dimostrazioni {#dimostrazione}

**L'esponenziale.** In un intervallo $\tfrac tN$ la quota di $\ket1$ si moltiplica per $1-\tfrac t{NT_1}$. Dopo $N$ intervalli il fattore è $\bigl(1-\tfrac t{NT_1}\bigr)^N$, che per $N$ grande tende a $e^{-t/T_1}$. $\square$

**La relazione fra i tempi.** La [caduta](unit:matrici-densita-e-canali-3) con $\gamma=1-e^{-t/T_1}$ moltiplica $x$ e $y$ per $\sqrt{1-\gamma}=e^{-t/2T_1}$. I disturbi del segno li moltiplicano per $e^{-t/T_\varphi}$. Il prodotto è $e^{-t/T_2}$ con $\tfrac1{T_2}=\tfrac1{2T_1}+\tfrac1{T_\varphi}$, e l'ultimo addendo è positivo o nullo. $\square$

**La media delle lancette.** Se $\delta$ segue una [normale](unit:variabili-continue-2) di media zero e deviazione $\sigma$, la media di $\cos\delta t$ è $e^{-(\sigma t)^2/2}$. Con l'eco ogni fase finale è zero, e la media è $1$ qualunque sia $\sigma$. $\square$

**Il costo dell'attesa.** I tre fattori sono $e^{-t/T_2},e^{-t/T_2},e^{-t/T_1}$, e la fedeltà media è $\tfrac12+\tfrac13e^{-t/T_2}+\tfrac16e^{-t/T_1}$. Per $t$ piccolo si sostituisce $e^{-u}\approx1-u$. $\square$

## Esempi svolti {#esempi}

::: esempio Tempi caratteristici di un processore
Un processore superconduttore ha $T_1=68$ e $T_2=89$ microsecondi. Quanto vale $T_\varphi$? Quanto sbaglia, al minimo, una porta di $25$ nanosecondi? E un'attesa di $500$ nanosecondi, mentre si leggono altri qubit?

**Il segno.** $\tfrac1{89}-\tfrac1{136}\approx0{,}00388$: $T_\varphi\approx258$ microsecondi.

**La porta.** $\tfrac{0{,}025}{6\cdot68}+\tfrac{0{,}025}{3\cdot89}\approx1{,}5\cdot10^{-4}$.

**L'attesa.** Venti volte di più: $3{,}1\cdot10^{-3}$, tre errori ogni mille attese.

**La lettura.** In un circuito affollato i qubit fermi sbagliano più di quelli al lavoro. Per questo si danno impulsi di eco anche a chi aspetta.
:::

::: esempio Confronto fra misure con e senza eco
Senza eco il contrasto scende a $\tfrac1e$ in $5$ microsecondi, con l'eco in $60$. Quanto ballano le frequenze?

**La dispersione.** Trascurando $T_2$, $\tfrac{(\sigma t)^2}2=1$ con $t=5$: $\sigma=\tfrac{\sqrt2}5\approx0{,}28$ radianti per microsecondo.

**In frequenza.** Diviso $2\pi$: circa $45$ chilohertz. Su un qubit da cinque gigahertz è una parte su centomila.

**La lettura.** Il guadagno di dodici volte dice che il disturbo è lento: resta fermo per tutta la durata di una prova.
:::

::: esempio Errore accumulato in un circuito lungo
Un programma ha mille strati di $50$ nanosecondi, su un qubit con $T_1=68$ microsecondi. Con quale probabilità un $\ket1$ arriva in fondo?

**La durata.** $50$ microsecondi.

**La probabilità.** $e^{-50/68}\approx0{,}48$.

**Con cento qubit** tutti in $\ket1$ sarebbe $0{,}48^{100}$, meno di una su $10^{31}$. Allungare $T_1$ aiuta fino a un certo punto. Oltre, bisogna correggere gli errori durante il calcolo.
:::

```python Con l'eco e senza, con disturbi fermi o in movimento
from math import cos, exp, pi
from statistics import NormalDist

T1, T2, sigma = 68.0, 89.0, 0.28              # microsecondi, radianti per microsecondo
scarti = [sigma * NormalDist().inv_cdf((k + 0.5) / 2000) for k in range(2000)]

def contrasto(t, eco, deriva=0.0):
    """Media delle lancette; la deriva cambia la frequenza durante la prova."""
    totale = 0
    for k, d in enumerate(scarti):
        v = deriva * (k % 21 - 10) / 6              # ogni prova ha la sua
        if eco:
            fase = -(d * t / 2 + v * t * t / 8) + d * t / 2 + 3 * v * t * t / 8
        else:
            fase = d * t + v * t * t / 2
        totale += cos(fase)
    return exp(-t / T2) * abs(totale) / len(scarti)

print("   t   senza eco   con eco   eco e deriva")
for t in (2, 5, 10, 20, 40):
    print(f"{t:4} {contrasto(t, False):9.3f} {contrasto(t, True):10.3f} {contrasto(t, True, 0.004):11.3f}")

print(f"T_phi = {1 / (1 / T2 - 1 / (2 * T1)):.0f} microsecondi")
for nome, t in (("porta", 0.025), ("attesa", 0.5)):
    print(f"{nome}: 1 - F = {0.5 - exp(-t / T1) / 6 - exp(-t / T2) / 3:.2e}")
print(f"dispersione: {1000 * sigma / (2 * pi):.0f} kHz")
>>> uscita
   t   senza eco   con eco   eco e deriva
   2     0.836      0.978       0.978
   5     0.355      0.945       0.945
  10     0.018      0.894       0.889
  20     0.000      0.799       0.735
  40     0.000      0.638       0.076
T_phi = 258 microsecondi
porta: 1 - F = 1.55e-04
attesa: 1 - F = 3.09e-03
dispersione: 45 kHz
```

Con frequenze ferme l'eco lascia soltanto la perdita $e^{-t/T_2}$. Se la frequenza si muove durante la prova, il recupero peggiora con il tempo, e un impulso solo non basta più.

## Gli errori tipici {#errori}

::: errore Tempo $T_1$ inteso come scadenza
$T_1$ è una scala di tempo, senza una scadenza precisa. Dopo $T_1$ un qubit su tre è ancora in $\ket1$, e il calcolo era diventato inaffidabile molto prima.
:::

::: errore Tempi assoluti confrontati fra macchine diverse
Dieci secondi con porte da un microsecondo e cento microsecondi con porte da venti nanosecondi si confrontano dividendo: dieci milioni di porte contro cinquemila. Poi si guarda l'errore delle porte, che spesso è il vero limite.
:::

::: errore Eco applicata alla perdita di energia
L'eco cancella ciò che resta fermo durante la prova. L'energia persa e i disturbi veloci restano. È una correzione fatta senza sapere quale fosse l'errore, e per questo può riparare un solo tipo di errore.
:::

## Esercizi {#esercizi}

::: esercizio Probabilità di sopravvivenza [base]
$T_1=100$ microsecondi. Con quale probabilità $\ket1$ resiste $30$ microsecondi? Dopo quanto tempo resta il $90\%$?
>>> soluzione
**La probabilità.** $e^{-0{,}3}\approx0{,}74$.
---
**Il tempo.** $-100\ln0{,}9\approx10{,}5$ microsecondi.
:::

::: esercizio Tempo di puro sfasamento [base]
$T_1=80$ e $T_2=100$ microsecondi. Quanto vale $T_\varphi$? Se si raddoppia $T_1$, quanto diventa $T_2$?
>>> soluzione
**Il segno.** $\tfrac1{100}-\tfrac1{160}=0{,}00375$: $T_\varphi\approx267$ microsecondi.
---
**Raddoppiando.** $\tfrac1{320}+0{,}00375=0{,}006875$: $T_2\approx145$ microsecondi, meno del doppio.
:::

::: esercizio Valori incompatibili con il limite [medio]
Un comunicato dichiara $T_1=70$ e $T_2=150$ microsecondi. Che cosa non torna? Quale spiegazione può averlo prodotto?
>>> soluzione
**Il limite.** $T_2$ può arrivare a $140$ microsecondi, il doppio di $T_1$.
---
**Le spiegazioni.** Le due misure sono state fatte su qubit diversi, o in momenti diversi: $T_1$ oscilla di ora in ora. Oppure sono i valori migliori di ciascuno, invece delle medie.
:::

::: esercizio Sfasamento da distribuzione di frequenze [medio]
Le frequenze di un qubit si spargono a campana con deviazione di $10$ chilohertz. Dopo quanto tempo il contrasto è metà, senza eco e trascurando $T_2$?
>>> soluzione
**La larghezza.** $\sigma=2\pi\cdot0{,}01\approx0{,}0628$ radianti per microsecondo.
---
**Il tempo.** $\tfrac{(\sigma t)^2}2=\ln2$: $t=\tfrac{\sqrt{2\ln2}}\sigma\approx\tfrac{1{,}177}{0{,}0628}\approx18{,}7$ microsecondi.
:::

::: esercizio Doppia eco con deriva lineare [avanzato]
Durante la prova la frequenza si sposta a velocità costante: $\delta(t)=\delta_0+vt$. Quanta fase resta dopo un'eco a metà? E con due impulsi, a un quarto e a tre quarti della durata $T$?
>>> soluzione
**Un impulso.** Prima metà: $\delta_0\tfrac T2+\tfrac{vT^2}8$, con il segno rovesciato. Seconda metà: $\delta_0\tfrac T2+\tfrac{3vT^2}8$. Resta $\tfrac{vT^2}4$.
---
**Due impulsi.** I segni sono $+,-,+$ su tratti lunghi $\tfrac T4,\tfrac T2,\tfrac T4$. La parte $\delta_0$ si annulla: $\tfrac14-\tfrac12+\tfrac14=0$.
---
**La deriva.** $\tfrac{vT^2}{32}\bigl(1-(9-1)+(16-9)\bigr)=0$. Due impulsi cancellano anche lo spostamento a velocità costante: è l'inizio di una serie, che con più impulsi insegue disturbi sempre più veloci. $\square$
:::

## Hai capito? {#domande}

::: domanda Interventi utili contro lo sfasamento
Un qubit ha $T_1=100$ e $T_2=10$ microsecondi. Che cosa conviene migliorare?
( ) Il contatto con l'ambiente che ruba energia. | Contribuisce per $\tfrac1{200}$ al ritmo $\tfrac1{10}$: quasi nulla.
( ) La temperatura, perché $\ket1$ si svuota troppo in fretta. | $\ket1$ dura dieci volte più dell'accordo.
(x) I disturbi che fanno ballare la frequenza. | $\tfrac1{T_\varphi}=0{,}1-0{,}005$: quasi tutto il ritmo viene da lì.
:::

::: domanda Posizione temporale dell'impulso di eco
Perché l'impulso dell'eco si dà esattamente a metà della prova?
( ) Per dare all'energia il tempo di ritornare. | L'energia persa resta nell'ambiente.
( ) Perché a metà il ventaglio è più aperto. | Il ventaglio si apre sempre di più, finché qualcosa lo ferma.
(x) Perché la fase accumulata dopo sia uguale a quella di prima, con il segno opposto. | Con tempi diversi resterebbe $\delta$ per la differenza.
:::

::: domanda Durata delle porte e qualità del calcolo
Due macchine hanno gli stessi $T_1$ e $T_2$. Nella prima le porte durano $20$ nanosecondi, nella seconda $200$. Quale errore minimo per porta hanno?
( ) La prima più grande, perché le porte veloci sono imprecise. | Può accadere, per altri motivi: il limite dovuto alla coerenza va nel verso opposto.
( ) Lo stesso, perché i tempi di coerenza sono uguali. | Conta il rapporto fra durata e coerenza.
(x) La seconda dieci volte più grande. | L'errore dell'attesa cresce in proporzione al tempo.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- $T_1$ misura quanto dura l'energia, $T_2$ quanto dura l'accordo, e $T_2\le2T_1$.
- I ritmi si sommano: $\tfrac1{T_2}=\tfrac1{2T_1}+\tfrac1{T_\varphi}$.
- L'eco cancella i disturbi che restano fermi durante la prova.
- Un'attesa $t$ costa $\tfrac t{6T_1}+\tfrac t{3T_2}$ di fedeltà: conta il rapporto fra durata delle porte e coerenza.
:::

**Prima di questa lezione**: [Canali quantistici](unit:matrici-densita-e-canali-3); [Interferometria di fase](unit:qubit-4).

**Dopo questa lezione**: [Temperatura e preparazione dello stato](unit:piattaforme-fisiche-1).

**Per approfondire**: E. L. Hahn, «Spin echoes», 1950; P. Krantz e altri, «A quantum engineer's guide to superconducting qubits», 2019; M. P. Bland e altri, «Millisecond lifetimes and coherence times in 2D transmon qubits», 2025; H. J. Manetsch e altri, «A tweezer array with 6100 highly coherent atomic qubits», 2025.
