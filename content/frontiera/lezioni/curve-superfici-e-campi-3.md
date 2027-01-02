---
unit: curve-superfici-e-campi-3
titolo: Lavoro e campi conservativi
sottotitolo: Quando il percorso conta, quando contano soltanto gli estremi, e che cosa sa un bordo del suo interno
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Lavoro su percorsi diversi
Dal rifugio alla cima si sale per la cresta o per il bosco. Il peso dello zaino compie lo stesso lavoro nei due casi. Il vento, che gira attorno alla montagna, aiuta su una strada e ostacola sull'altra. Che cosa distingue i due campi? Si può capirlo **prima** di partire, guardando soltanto le formule?
:::

Il lavoro di una forza che cambia lungo un cammino che curva è un integrale di tipo nuovo: si somma lungo una linea. Per una famiglia speciale di campi quell'integrale si riduce a una sottrazione, come nel teorema fondamentale del calcolo. Per gli altri il cammino conta, e la differenza fra due cammini si può leggere **dentro** la regione che racchiudono.

## L'idea in parole {#idea}

::: idea Remare in un fiume
A ogni passo del viaggio si guarda la corrente: spinge, frena o arriva di fianco. Conta soltanto la parte **lungo** la rotta. Sommando i contributi di tutto il percorso si ottiene il lavoro del fiume sulla barca.
:::

La gravità è un fiume particolare: è la pendenza di un'altitudine. Chi sale e poi torna al punto di partenza ha compensato ogni metro di salita con uno di discesa, qualunque giro abbia fatto. Un campo così si chiama **conservativo**, e la quota da cui nasce si chiama **potenziale**.

Un gorgo è l'opposto. Seguendo la corrente in cerchio si viene spinti per tutto il giro, e si torna al punto di partenza con un guadagno. Nessuna altitudine può produrre un campo del genere: servirebbe una scala su cui si scende sempre e che torna dove è cominciata, come nelle incisioni di Escher.

L'immagine del fiume ha due limiti.

- Il lavoro ignora il tempo. Percorrendo la stessa rotta più in fretta il numero resta uguale; percorrendola al contrario cambia segno.
- Un campo può sembrare tranquillo in ogni punto e avere un gorgo nascosto in un buco della regione. L'ultimo esercizio ne mostra uno.

## L'esperimento guidato {#esperimento}

::: previsione Circuitazione di un campo rotatorio
Nel campo $\mathbf F=(-y,x)$ si va da $(0,0)$ a $(1,1)$ prima sulla retta $y=x$, poi sulla parabola $y=x^2$. Il lavoro è:
( ) lo stesso, perché gli estremi sono gli stessi
(x) zero sulla retta, $\tfrac13$ sulla parabola
( ) maggiore sulla retta, che è più corta
>>> esito
Sulla retta il campo è sempre perpendicolare al cammino. Sulla parabola lo spinge un poco. La differenza, $\tfrac13$, è il doppio dell'area racchiusa fra le due strade, $\tfrac16$: il fattore $2$ è la forza del gorgo.
:::

::: laboratorio campi
{"vista":"lavoro","scelte":[{"nome":"gorgo, in cerchio","campo":["-y","x"],"curva":["cos(t)","sin(t)"],"t":[0,6.283185307],"x":[-1.9,1.9],"cy":0,"da":1.2},{"nome":"gorgo, lungo la retta","campo":["-y","x"],"curva":["t","t"],"t":[0,1],"x":[-0.4,1.5],"cy":0.5,"da":0.5},{"nome":"gorgo, lungo la parabola","campo":["-y","x"],"curva":["t","t^2"],"t":[0,1],"x":[-0.4,1.5],"cy":0.5,"da":0.5},{"nome":"collina, lungo la retta","campo":["2*x*y","x^2"],"curva":["t","t"],"t":[0,1],"x":[-0.4,1.5],"cy":0.5,"da":0.5},{"nome":"collina, lungo la parabola","campo":["2*x*y","x^2"],"curva":["t","t^2"],"t":[0,1],"x":[-0.4,1.5],"cy":0.5,"da":0.5}]}
---
Percorri le cinque strade fino in fondo e annota il lavoro totale. Per quale campo retta e parabola danno lo stesso numero? Quella «collina» è il gradiente di $x^2y$: quanto vale in $(1,1)$ e in $(0,0)$?
:::

Nella collina le due strade danno $1$, cioè la quota di arrivo meno quella di partenza. Le curve in basso sono diverse, l'area sotto è la stessa. Nel giro completo del gorgo il lavoro è $2\pi$: il doppio dell'area del cerchio, di nuovo.

## Il formalismo {#formalismo}

::: definizione Lavoro lungo una curva
Il **lavoro** di $\mathbf F=(P,Q)$ lungo $C$, percorsa da $\mathbf r(t)$ con $a\le t\le b$, è

$$\int_C\mathbf F\cdot d\mathbf r=\int_a^b\mathbf F(\mathbf r(t))\cdot\mathbf r'(t)\,dt=\int_CP\,dx+Q\,dy.$$

Su una curva chiusa si scrive $\oint$ e si chiama **circolazione**; per convenzione si gira in senso antiorario, con l'interno a sinistra.
:::

::: legge Campi conservativi
Se $\mathbf F=\nabla U$, il lavoro da $A$ a $B$ è $U(B)-U(A)$, qualunque sia la strada. Sono equivalenti:

- $\mathbf F$ ha un potenziale;
- il lavoro dipende soltanto dagli estremi;
- la circolazione su ogni curva chiusa è zero.

In una regione senza buchi basta un controllo sulle derivate: $Q_x=P_y$ in ogni punto.
:::

Il controllo nasce dal teorema di Schwarz: se $P=U_x$ e $Q=U_y$, allora $P_y=U_{xy}=U_{yx}=Q_x$. Quando è superato, il potenziale si costruisce integrando: $U=\int P\,dx+g(y)$, e la funzione $g$ si trova confrontando $U_y$ con $Q$.

::: legge Teorema di Green
Se $D$ è una regione con bordo $C$ percorso in senso antiorario e $P$, $Q$ hanno derivate continue su $D$,

$$\oint_CP\,dx+Q\,dy=\iint_D(Q_x-P_y)\,dA.$$
:::

::: lettura Il bordo sa che cosa accade dentro
{"w":412,"h":250,"items":[{"t":"poly","pts":[[123.7,49.9],[121.8,47.0],[119.3,44.6],[116.5,42.6],[113.4,41.1],[110.1,40.2],[106.6,40.0],[103.2,40.4],[99.9,41.4],[96.8,43.0],[94.1,45.1],[91.8,47.6],[90.0,50.6],[88.7,53.8],[88.1,57.2],[88.1,60.6],[88.7,64.0],[89.9,67.2],[91.6,70.2],[93.9,72.8],[96.6,74.9],[99.7,76.5],[103.0,77.6],[106.4,78.0],[109.8,77.8],[113.2,77.0],[116.3,75.5],[119.2,73.6],[121.6,71.1]],"c":"force2","w":2.4,"parte":"m"},{"t":"arrow","p":[121.6,71.1,125.6,62.7],"c":"force2","w":2.4,"parte":"m"},{"t":"poly","pts":[[123.7,115.9],[121.8,113.0],[119.3,110.6],[116.5,108.6],[113.4,107.1],[110.1,106.2],[106.6,106.0],[103.2,106.4],[99.9,107.4],[96.8,109.0],[94.1,111.1],[91.8,113.6],[90.0,116.6],[88.7,119.8],[88.1,123.2],[88.1,126.6],[88.7,130.0],[89.9,133.2],[91.6,136.2],[93.9,138.8],[96.6,140.9],[99.7,142.5],[103.0,143.6],[106.4,144.0],[109.8,143.8],[113.2,143.0],[116.3,141.5],[119.2,139.6],[121.6,137.1]],"c":"force2","w":2.4,"parte":"m"},{"t":"arrow","p":[121.6,137.1,125.6,128.7],"c":"force2","w":2.4,"parte":"m"},{"t":"poly","pts":[[123.7,181.9],[121.8,179.0],[119.3,176.6],[116.5,174.6],[113.4,173.1],[110.1,172.2],[106.6,172.0],[103.2,172.4],[99.9,173.4],[96.8,175.0],[94.1,177.1],[91.8,179.6],[90.0,182.6],[88.7,185.8],[88.1,189.2],[88.1,192.6],[88.7,196.0],[89.9,199.2],[91.6,202.2],[93.9,204.8],[96.6,206.9],[99.7,208.5],[103.0,209.6],[106.4,210.0],[109.8,209.8],[113.2,209.0],[116.3,207.5],[119.2,205.6],[121.6,203.1]],"c":"force2","w":2.4,"parte":"m"},{"t":"arrow","p":[121.6,203.1,125.6,194.7],"c":"force2","w":2.4,"parte":"m"},{"t":"poly","pts":[[189.7,49.9],[187.8,47.0],[185.3,44.6],[182.5,42.6],[179.4,41.1],[176.1,40.2],[172.6,40.0],[169.2,40.4],[165.9,41.4],[162.8,43.0],[160.1,45.1],[157.8,47.6],[156.0,50.6],[154.7,53.8],[154.1,57.2],[154.1,60.6],[154.7,64.0],[155.9,67.2],[157.6,70.2],[159.9,72.8],[162.6,74.9],[165.7,76.5],[169.0,77.6],[172.4,78.0],[175.8,77.8],[179.2,77.0],[182.3,75.5],[185.2,73.6],[187.6,71.1]],"c":"force2","w":2.4,"parte":"m"},{"t":"arrow","p":[187.6,71.1,191.6,62.7],"c":"force2","w":2.4,"parte":"m"},{"t":"poly","pts":[[189.7,115.9],[187.8,113.0],[185.3,110.6],[182.5,108.6],[179.4,107.1],[176.1,106.2],[172.6,106.0],[169.2,106.4],[165.9,107.4],[162.8,109.0],[160.1,111.1],[157.8,113.6],[156.0,116.6],[154.7,119.8],[154.1,123.2],[154.1,126.6],[154.7,130.0],[155.9,133.2],[157.6,136.2],[159.9,138.8],[162.6,140.9],[165.7,142.5],[169.0,143.6],[172.4,144.0],[175.8,143.8],[179.2,143.0],[182.3,141.5],[185.2,139.6],[187.6,137.1]],"c":"force2","w":2.4,"parte":"m"},{"t":"arrow","p":[187.6,137.1,191.6,128.7],"c":"force2","w":2.4,"parte":"m"},{"t":"poly","pts":[[189.7,181.9],[187.8,179.0],[185.3,176.6],[182.5,174.6],[179.4,173.1],[176.1,172.2],[172.6,172.0],[169.2,172.4],[165.9,173.4],[162.8,175.0],[160.1,177.1],[157.8,179.6],[156.0,182.6],[154.7,185.8],[154.1,189.2],[154.1,192.6],[154.7,196.0],[155.9,199.2],[157.6,202.2],[159.9,204.8],[162.6,206.9],[165.7,208.5],[169.0,209.6],[172.4,210.0],[175.8,209.8],[179.2,209.0],[182.3,207.5],[185.2,205.6],[187.6,203.1]],"c":"force2","w":2.4,"parte":"m"},{"t":"arrow","p":[187.6,203.1,191.6,194.7],"c":"force2","w":2.4,"parte":"m"},{"t":"poly","pts":[[255.7,49.9],[253.8,47.0],[251.3,44.6],[248.5,42.6],[245.4,41.1],[242.1,40.2],[238.6,40.0],[235.2,40.4],[231.9,41.4],[228.8,43.0],[226.1,45.1],[223.8,47.6],[222.0,50.6],[220.7,53.8],[220.1,57.2],[220.1,60.6],[220.7,64.0],[221.9,67.2],[223.6,70.2],[225.9,72.8],[228.6,74.9],[231.7,76.5],[235.0,77.6],[238.4,78.0],[241.8,77.8],[245.2,77.0],[248.3,75.5],[251.2,73.6],[253.6,71.1]],"c":"force2","w":2.4,"parte":"m"},{"t":"arrow","p":[253.6,71.1,257.6,62.7],"c":"force2","w":2.4,"parte":"m"},{"t":"poly","pts":[[255.7,115.9],[253.8,113.0],[251.3,110.6],[248.5,108.6],[245.4,107.1],[242.1,106.2],[238.6,106.0],[235.2,106.4],[231.9,107.4],[228.8,109.0],[226.1,111.1],[223.8,113.6],[222.0,116.6],[220.7,119.8],[220.1,123.2],[220.1,126.6],[220.7,130.0],[221.9,133.2],[223.6,136.2],[225.9,138.8],[228.6,140.9],[231.7,142.5],[235.0,143.6],[238.4,144.0],[241.8,143.8],[245.2,143.0],[248.3,141.5],[251.2,139.6],[253.6,137.1]],"c":"force2","w":2.4,"parte":"m"},{"t":"arrow","p":[253.6,137.1,257.6,128.7],"c":"force2","w":2.4,"parte":"m"},{"t":"poly","pts":[[255.7,181.9],[253.8,179.0],[251.3,176.6],[248.5,174.6],[245.4,173.1],[242.1,172.2],[238.6,172.0],[235.2,172.4],[231.9,173.4],[228.8,175.0],[226.1,177.1],[223.8,179.6],[222.0,182.6],[220.7,185.8],[220.1,189.2],[220.1,192.6],[220.7,196.0],[221.9,199.2],[223.6,202.2],[225.9,204.8],[228.6,206.9],[231.7,208.5],[235.0,209.6],[238.4,210.0],[241.8,209.8],[245.2,209.0],[248.3,207.5],[251.2,205.6],[253.6,203.1]],"c":"force2","w":2.4,"parte":"m"},{"t":"arrow","p":[253.6,203.1,257.6,194.7],"c":"force2","w":2.4,"parte":"m"},{"t":"poly","pts":[[321.7,49.9],[319.8,47.0],[317.3,44.6],[314.5,42.6],[311.4,41.1],[308.1,40.2],[304.6,40.0],[301.2,40.4],[297.9,41.4],[294.8,43.0],[292.1,45.1],[289.8,47.6],[288.0,50.6],[286.7,53.8],[286.1,57.2],[286.1,60.6],[286.7,64.0],[287.9,67.2],[289.6,70.2],[291.9,72.8],[294.6,74.9],[297.7,76.5],[301.0,77.6],[304.4,78.0],[307.8,77.8],[311.2,77.0],[314.3,75.5],[317.2,73.6],[319.6,71.1]],"c":"force2","w":2.4,"parte":"m"},{"t":"arrow","p":[319.6,71.1,323.6,62.7],"c":"force2","w":2.4,"parte":"m"},{"t":"poly","pts":[[321.7,115.9],[319.8,113.0],[317.3,110.6],[314.5,108.6],[311.4,107.1],[308.1,106.2],[304.6,106.0],[301.2,106.4],[297.9,107.4],[294.8,109.0],[292.1,111.1],[289.8,113.6],[288.0,116.6],[286.7,119.8],[286.1,123.2],[286.1,126.6],[286.7,130.0],[287.9,133.2],[289.6,136.2],[291.9,138.8],[294.6,140.9],[297.7,142.5],[301.0,143.6],[304.4,144.0],[307.8,143.8],[311.2,143.0],[314.3,141.5],[317.2,139.6],[319.6,137.1]],"c":"force2","w":2.4,"parte":"m"},{"t":"arrow","p":[319.6,137.1,323.6,128.7],"c":"force2","w":2.4,"parte":"m"},{"t":"poly","pts":[[321.7,181.9],[319.8,179.0],[317.3,176.6],[314.5,174.6],[311.4,173.1],[308.1,172.2],[304.6,172.0],[301.2,172.4],[297.9,173.4],[294.8,175.0],[292.1,177.1],[289.8,179.6],[288.0,182.6],[286.7,185.8],[286.1,189.2],[286.1,192.6],[286.7,196.0],[287.9,199.2],[289.6,202.2],[291.9,204.8],[294.6,206.9],[297.7,208.5],[301.0,209.6],[304.4,210.0],[307.8,209.8],[311.2,209.0],[314.3,207.5],[317.2,205.6],[319.6,203.1]],"c":"force2","w":2.4,"parte":"m"},{"t":"arrow","p":[319.6,203.1,323.6,194.7],"c":"force2","w":2.4,"parte":"m"},{"t":"line","p":[140,26,140,224],"c":"muted","w":2,"dash":true,"parte":"c"},{"t":"line","p":[206,26,206,224],"c":"muted","w":2,"dash":true,"parte":"c"},{"t":"line","p":[272,26,272,224],"c":"muted","w":2,"dash":true,"parte":"c"},{"t":"line","p":[74,92,338,92],"c":"muted","w":2,"dash":true,"parte":"c"},{"t":"line","p":[74,158,338,158],"c":"muted","w":2,"dash":true,"parte":"c"},{"t":"poly","pts":[[74,26],[338,26],[338,224],[74,224]],"close":true,"c":"force","w":4,"parte":"b"},{"t":"arrow","p":[174,224,234,224],"c":"force","w":4.6,"parte":"b"},{"t":"arrow","p":[338,154,338,94],"c":"force","w":4.6,"parte":"b"},{"t":"arrow","p":[238,26,178,26],"c":"force","w":4.6,"parte":"b"},{"t":"arrow","p":[74,96,74,156],"c":"force","w":4.6,"parte":"b"},{"t":"text","p":[362,46],"s":"C","c":"force","size":20,"i":true,"parte":"b"}]}
---
$$\parte{b}{\oint_C\mathbf F\cdot d\mathbf r}=\sum\parte{m}{\text{piccoli giri}}=\iint_D(Q_x-P_y)\,dA$$

[m] un giro in ogni cella : misura quanto il campo gira lì
[c] lati in comune : percorsi due volte in versi opposti: i contributi si cancellano
[b] bordo esterno : è tutto ciò che resta
:::

La quantità $Q_x-P_y$ si chiama **rotore** del campo piano: è la circolazione per unità di area, il tema della prossima lezione. Per $\mathbf F=(-y,x)$ vale $2$ ovunque, e la circolazione è il doppio dell'area. Ne segue una formula inattesa: si può misurare un'area camminando sul suo bordo,

$$|D|=\frac12\oint_Cx\,dy-y\,dx.$$

::: approfondimento George Green e il suo teorema
George Green lasciò la scuola a nove anni per lavorare nel mulino del padre. Studiò da solo, di notte, all'ultimo piano del mulino a vento. Nel 1828 pubblicò a proprie spese un saggio sull'applicazione della matematica all'elettricità, venduto per sottoscrizione a cinquantadue persone, molte delle quali con ogni probabilità non ne capirono una pagina. Vi si trovano la parola «potenziale» e le idee da cui viene il teorema che porta il suo nome. Morì nel 1841 quasi sconosciuto. Quattro anni dopo il giovane William Thomson, il futuro lord Kelvin, trovò una copia del saggio e la portò a Parigi, dove i matematici ne furono sbalorditi. Intanto a Sciaffusa Jakob Amsler nel 1854 trasformava lo stesso principio in uno strumento, il **planimetro**: un braccio articolato con una rotella, che seguendo il contorno di una mappa ne segnava l'area.
:::

## Le dimostrazioni {#dimostrazione}

**Il caso conservativo.** Se $\mathbf F=\nabla U$, per la regola della catena $\mathbf F(\mathbf r(t))\cdot\mathbf r'(t)=\tfrac d{dt}U(\mathbf r(t))$, e il teorema fondamentale del calcolo dà $U(B)-U(A)$. $\square$

**Green su un rettangolo.** Sia $D=[a,b]\times[c,d]$. Con Fubini e il teorema fondamentale

$$\iint_DQ_x\,dA=\int_c^d\big(Q(b,y)-Q(a,y)\big)\,dy.$$

È il contributo di $Q\,dy$ sul lato destro, percorso in salita, e sul sinistro, percorso in discesa; sui lati orizzontali $dy=0$. Allo stesso modo $-\iint P_y\,dA$ è il contributo di $P\,dx$ sui lati orizzontali. Sommando si ha la tesi.

**Da un rettangolo a una regione.** Affiancando due rettangoli il lato in comune viene percorso due volte in versi opposti, e sparisce: la formula vale per ogni unione di rettangoli. Una regione con bordo regolare a tratti si approssima con unioni sempre più fini, e il limite conserva l'uguaglianza. $\square$

## Esempi svolti {#esempi}

::: esempio Costruzione di un potenziale
Il campo $\mathbf F=(2xy+3,\;x^2-2y)$ è conservativo? Quanto lavoro fa da $(0,0)$ a $(2,1)$?

**Il controllo.** $P_y=2x$, $Q_x=2x$: uguali, su tutto il piano.

**Il potenziale.** $\int(2xy+3)\,dx=x^2y+3x+g(y)$. Derivando in $y$: $x^2+g'=x^2-2y$, quindi $g=-y^2$ e $U=x^2y+3x-y^2$.

**Il lavoro.** $U(2,1)-U(0,0)=4+6-1=9$, per qualunque strada.
:::

::: esempio Area dell'ellisse con il teorema di Green
Trovare l'area dell'ellisse $\mathbf r=(a\cos t,b\sin t)$.

**La formula.** $\tfrac12\int_0^{2\pi}\big(a\cos t\cdot b\cos t+b\sin t\cdot a\sin t\big)dt=\tfrac12\int_0^{2\pi}ab\,dt=\pi ab$.

**Il confronto.** Per la lunghezza dello stesso bordo mancava una formula elementare; per l'area interna il bordo basta e avanza.
:::

Il programma misura un campo dai sei punti rilevati camminando lungo il suo confine, e verifica l'area contando i punti di una griglia fitta che cadono all'interno.

```python Un campo misurato a passi
confine = [(0, 0), (60, 10), (90, 50), (70, 90), (20, 80), (-10, 40)]
lati = list(zip(confine, confine[1:] + confine[:1]))

dal_bordo = sum(x * q - y * p for (x, y), (p, q) in lati) / 2

def dentro(u, v):
    """A sinistra di ogni lato, percorrendo il confine in senso antiorario."""
    return all((p - x) * (v - y) - (q - y) * (u - x) > 0 for (x, y), (p, q) in lati)

passo = 0.5
contati = sum(dentro(-10 + (i + 0.5) * passo, (j + 0.5) * passo) for i in range(200) for j in range(180))
print(f"dal confine  {dal_bordo:.1f} m²")
print(f"dalla griglia {contati * passo**2:.1f} m²")
>>> uscita
dal confine  6050.0 m²
dalla griglia 6047.5 m²
```

Pochi prodotti contro trentaseimila controlli, che danno lo stesso valore a meno di uno per mille. È il conto che fa un navigatore quando dice l'area di un terreno dopo che gli si è camminato attorno.

## Gli errori tipici {#errori}

::: errore Campo irrotazionale su una regione con un foro
$Q_x=P_y$ garantisce un potenziale se la regione è senza buchi. Attorno a un punto in cui il campo manca, la circolazione può essere diversa da zero.
:::

::: errore Teorema di Green su una curva aperta
Il teorema parla del bordo **chiuso** di una regione. Una curva aperta si può chiudere con un tratto comodo, a patto di togliere poi il suo contributo.
:::

::: errore Verso di percorrenza trascurato
Percorrendo la curva al contrario il lavoro cambia segno. Un'area negativa dalla formula del bordo dice che si è girato in senso orario.
:::

## Esercizi {#esercizi}

::: esercizio Lavoro lungo un segmento [base]
Calcola il lavoro di $\mathbf F=(y,2x)$ lungo il segmento da $(0,0)$ a $(1,3)$. Il campo è conservativo?
>>> soluzione
**La curva.** $\mathbf r=(t,3t)$, $\mathbf r'=(1,3)$, $\mathbf F=(3t,2t)$.
---
**L'integrale.** $\int_0^1(3t+6t)\,dt=4{,}5$.
---
**Il controllo.** $Q_x=2$ e $P_y=1$: diversi. Un'altra strada darebbe un altro numero.
:::

::: esercizio Lavoro del peso [base]
Il peso di un'escursionista è $\mathbf F=(0,-mg)$, con $m=70$ kg. Trova un potenziale e il lavoro del peso in una salita di $800$ m di dislivello, comunque sia il sentiero.
>>> soluzione
**Il potenziale.** $U=-mgy$.
---
**Il lavoro.** $-70\cdot9{,}81\cdot800=-549\,000$ J: circa $131$ chilocalorie, che i muscoli devono fornire almeno quattro volte, vista la loro efficienza.
:::

::: esercizio Potenziale con termine esponenziale [medio]
Mostra che $\mathbf F=(e^y,\;xe^y+1)$ è conservativo e calcola il lavoro da $(0,0)$ a $(1,1)$.
>>> soluzione
**Il controllo.** $P_y=e^y=Q_x$.
---
**Il potenziale.** $\int e^y\,dx=xe^y+g(y)$, e $xe^y+g'=xe^y+1$: $U=xe^y+y$.
---
**Il lavoro.** $U(1,1)-U(0,0)=e+1=3{,}72$.
:::

::: esercizio Circuitazione con il teorema di Green [medio]
Calcola $\oint(x^2-y)\,dx+(x+y^2)\,dy$ sul cerchio di raggio $2$, in senso antiorario.
>>> soluzione
**Con Green.** $Q_x-P_y=1-(-1)=2$.
---
**Il risultato.** $2\cdot4\pi=8\pi=25{,}1$. I termini $x^2$ e $y^2$ sono spariti: sono la parte conservativa del campo, e su un giro completo contano zero.
:::

::: esercizio Campo del vortice [avanzato]
Per $\mathbf F=\left(\dfrac{-y}{x^2+y^2},\dfrac x{x^2+y^2}\right)$ verifica che $Q_x=P_y$ fuori dall'origine. Poi calcola la circolazione sul cerchio unitario. Come si conciliano i due fatti?
>>> soluzione
**Le derivate.** $Q_x=\tfrac{y^2-x^2}{(x^2+y^2)^2}$, e per simmetria $P_y$ è lo stesso.
---
**Il giro.** Sul cerchio $\mathbf F=(-\sin t,\cos t)=\mathbf r'$, e il lavoro è $2\pi$.
---
**La spiegazione.** Il campo manca nell'origine, e la regione ha un buco: Green vale su una corona attorno all'origine, e sul disco intero la sua ipotesi cade. Localmente un potenziale esiste, ed è l'angolo $\theta$; dopo un giro completo l'angolo è cresciuto di $2\pi$, e torna allo stesso punto con un altro valore.
:::

## Hai capito? {#domande}

::: domanda Lavoro su andata e ritorno
In un campo **qualunque** si va da $A$ a $B$ e si torna per la stessa strada. Il lavoro totale:
(x) È zero. | Al ritorno ogni tratto è percorso al contrario, con segno opposto.
( ) È zero soltanto se il campo è conservativo. | Quella condizione serve quando il ritorno avviene per un'altra strada.
( ) È il doppio di quello di andata. | Accadrebbe con una quantità che ignora il verso, come la strada percorsa.
:::

::: domanda Conseguenza di derivate miste diverse
Per un certo campo $Q_x\neq P_y$ in un punto. Allora:
( ) Potrebbe esistere un potenziale complicato. | Se esistesse, le derivate miste coinciderebbero.
(x) Esiste un piccolo giro con circolazione diversa da zero. | Vicino a quel punto $Q_x-P_y$ ha segno costante, e Green dà un numero non nullo.
( ) Il lavoro è diverso da zero su ogni curva chiusa. | Su alcune curve i contributi possono compensarsi.
:::

::: domanda Area da un integrale di linea
Percorrendo un confine in senso antiorario si trova $\oint x\,dy-y\,dx=600$ m². L'area del terreno è:
( ) $1200$ m² | Il campo ha rotore $2$, quindi la circolazione è già il doppio dell'area.
( ) $600$ m² | Manca il fattore $\tfrac12$.
(x) $300$ m² | La circolazione di $(-y,x)$ è il doppio dell'area racchiusa.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Il lavoro somma la parte del campo lungo la strada.
- Un gradiente fa un lavoro che dipende soltanto dagli estremi: differenza di potenziale.
- Senza buchi, $Q_x=P_y$ basta per riconoscere un campo conservativo.
- Il giro lungo il bordo è la somma di ciò che gira dentro: teorema di Green.
:::

**Prima di questa lezione**: [Superfici e flusso di un campo](unit:curve-superfici-e-campi-2). Per il gradiente: [Differenziabilità e piano tangente](unit:funzioni-di-piu-variabili-2).

**Dopo questa lezione**: [Divergenza, rotore, teorema di Stokes](unit:curve-superfici-e-campi-4).

**Per approfondire**: H. M. Schey, *Div, Grad, Curl, and All That*; D. M. Cannell, *George Green, Mathematician and Physicist*.
