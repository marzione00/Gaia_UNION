---
id: m07
titolo: Tre righe per l'universo
sottotitolo: Dimostrazione svolta sul tavolo delle serre, fra i registri delle stagioni, per ricavare da un'unica ipotesi, l'espansione uniforme, la legge di Hubble-Lemaître, lo spostamento verso il rosso come rapporto fra fattori di scala e il raffreddamento della radiazione, e per completare il quadro con il raggio d'azione delle forze fissato dalla massa dei loro mediatori
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: sito:serre
concetti: espansione e legge di Hubble-Lemaître; spostamento verso il rosso cosmologico; radiazione cosmica di fondo; mediatori e modello standard
fonti: Libro della galassia, capitolo «Particelle, espansione e Big Bang», paragrafi «Il modello standard», «L'espansione dell'universo» e «La radiazione cosmica di fondo»
c-yd: year
---
## Il tavolo delle serre {#serre}

Nelle serre di Marlo otto coltivatori producono il cibo di {{colonia}}. L'anno del pianeta dura {{yd|0}} giorni terrestri, e le serre seguono stagioni proprie, annotate su un registro che occupa mezza parete. Teodolinda Sanseverino ha chiesto in prestito il tavolo dell'ufficio per una lezione a Mirko Bellotti e a Kesaru. I due ragazzi hanno imparato tre fatti: le galassie si allontanano con velocità proporzionali alla distanza, la loro luce arriva spostata verso il rosso, e la radiazione di fondo è un corpo nero a meno di tre kelvin. Teodolinda vuole mostrare che i tre fatti discendono da una sola ipotesi, e che bastano tre righe di calcolo.

## Prima riga: la legge di Hubble-Lemaître {#hubble}

L'ipotesi è che l'universo, su grande scala, sia omogeneo e si espanda in modo uniforme: tutte le distanze fra galassie lontane crescono nello stesso rapporto. Si può scrivere la distanza fra due galassie come
$$r(t)=a(t)\,x,$$
dove $x$ è una distanza fissa, misurata su una griglia che si espande con l'universo, e $a(t)$ è il **fattore di scala**, lo stesso per tutte le coppie. La velocità di allontanamento è la derivata della distanza:
$$v=\frac{dr}{dt}=\dot a\,x=\frac{\dot a}{a}\,r.$$
La velocità è proporzionale alla distanza, con un coefficiente $H=\dot a/a$ uguale per tutte le galassie: è la legge di Hubble-Lemaître, e la costante di Hubble misurata oggi è il valore di $H$ in questo istante. Kesaru nota che la stessa relazione vale scegliendo come origine qualunque galassia, perché la distanza $x$ fra due galassie è la stessa per chiunque la misuri, e per questo l'espansione è priva di centro.

::: figura libro-hubble
{"w":760,"h":285,"items":[{"t":"axes","o":[90,250],"x":[650,"distanza, Mpc"],"y":[225,"velocità, km/s"],"sx":0.56,"sy":0.0028,"xt":[[0,"0"],[250,"250"],[500,"500"],[750,"750"]],"yt":[[0,"0"],[20000,"20 000"],[40000,"40 000"],[60000,"60 000"]]},{"t":"plot","o":[90,250],"sx":0.56,"sy":0.0028,"pts":[[0,0],[1000,67400.0]],"c":"force2","w":2.4},{"t":"text","p":[492.0,135.9],"s":"H₀ = 67,4 dalla radiazione di fondo","c":"force2","size":10,"a":"start"},{"t":"plot","o":[90,250],"sx":0.56,"sy":0.0028,"pts":[[0,0],[1000,73000.0]],"c":"force","w":2.4},{"t":"text","p":[308.0,158.2],"s":"H₀ = 73,0 dalla scala delle distanze","c":"force","size":10,"a":"end"},{"t":"plot","o":[90,250],"sx":0.56,"sy":0.0028,"pts":[[500,33700.0],[500,36500]],"c":"ax","w":2},{"t":"text","p":[378.0,151.7],"s":"circa 2800 km/s","c":"ax","size":10,"a":"start"}]}
---
La velocità di allontanamento delle galassie in funzione della distanza secondo la legge di Hubble-Lemaître, per i due valori della costante di Hubble ricavati dalla radiazione di fondo e dalla scala delle distanze locali. A $500$ megaparsec le due rette differiscono di quasi $3000$ km/s.
:::

## Seconda riga: lo spostamento verso il rosso {#rosso}

La seconda riga riguarda la luce. Un'onda che viaggia fra le galassie ha i suoi massimi separati da una lunghezza d'onda; anche quella distanza, nell'espansione uniforme, cresce come il fattore di scala. Se l'onda è emessa con lunghezza d'onda $\lambda_e$ quando il fattore di scala vale $a_e$, e ricevuta quando vale $a_0$, si ha
$$\frac{\lambda_0}{\lambda_e}=\frac{a_0}{a_e}\quad\Rightarrow\quad1+z=\frac{a_0}{a_e}.$$
Lo spostamento verso il rosso misura direttamente di quanto si è espanso l'universo durante il viaggio della luce. Per galassie vicine, con un viaggio breve, il fattore di scala cresce di poco: $a_0\approx a_e(1+H\Delta t)$, e con $\Delta t=r/c$ si trova $z\approx Hr/c=v/c$. La formula dell'effetto Doppler per piccole velocità riappare come caso particolare.

## Terza riga: la temperatura {#temperatura}

La terza riga riguarda la radiazione. Uno spettro di corpo nero alla temperatura $T$ ha il massimo a una lunghezza d'onda $\lambda_{\max}$ inversamente proporzionale a $T$, secondo la legge di Wien. Se tutte le lunghezze d'onda crescono come $a$, anche $\lambda_{\max}$ cresce come $a$, e lo spettro resta un corpo nero, ma con una temperatura che diminuisce:
$$T\propto\frac1a,\qquad T=T_0\,(1+z).$$
La radiazione emessa quando l'universo era mille volte più piccolo, a circa 3000 kelvin, arriva oggi come un corpo nero a circa 3 kelvin. Lo spettro di corpo nero quasi perfetto misurato dai satelliti ha una spiegazione semplice: un corpo nero, stirato uniformemente, resta un corpo nero.

## Il tempo dell'espansione {#tempo}

Mirko chiede quanto tempo sia passato. Se $\dot a$ fosse sempre stato costante, il fattore di scala crescerebbe in proporzione al tempo, e $H=\dot a/a=1/t$: l'età dell'universo sarebbe $1/H_0$, circa 14 miliardi di anni per $H_0=70$ chilometri al secondo per megaparsec. Ma l'espansione non è costante. Un universo pieno soltanto di materia rallenta, attirato dalla propria gravità, e la teoria dà $a\propto t^{2/3}$, cioè $H=2/(3t)$ e un'età di due terzi del tempo di Hubble, circa 9,3 miliardi di anni: meno dell'età delle stelle più vecchie. L'energia oscura, che fa accelerare l'espansione negli ultimi miliardi di anni, riporta l'età vicina a $1/H_0$, e i modelli completi danno 13,8 miliardi di anni. Teodolinda osserva che proprio questo conflitto fra età fu uno dei primi indizi che nell'universo ci fosse qualcosa oltre alla materia.

## Una prova dal tempo {#supernove}

Prospero chiede se la seconda riga, $1+z=a_\text{oggi}/a_\text{emissione}$, si possa verificare anche in un altro modo. Teodolinda risponde di sì: se l'espansione allunga le onde della luce, deve allungare allo stesso modo ogni intervallo di tempo trasportato dalla luce. Una supernova di tipo Ia si accende e si spegne in poche settimane, con una curva di luce di forma nota. Vista a $z=1$, la stessa curva deve durare il doppio, perché ogni segnale arriva con un ritardo che cresce durante il viaggio.

Le osservazioni di molte centinaia di supernove a distanze diverse, cominciate negli anni Novanta, mostrano proprio questo: le curve di luce si allungano del fattore $1+z$, e anche gli spettri, che cambiano giorno per giorno durante l'esplosione, evolvono più lentamente nella stessa proporzione. Nel 2023 lo stesso effetto è stato osservato nelle variazioni di luminosità di quasar lontanissimi. Un universo statico, in cui la luce perdesse energia per qualche altro motivo durante il viaggio, arrosserebbe le righe lasciando invariata la durata dei fenomeni. La dilatazione dei tempi esclude quindi questa alternativa e conferma la seconda riga: dalla stessa relazione derivano insieme le lunghezze d'onda e gli intervalli di tempo.

## Una riga in più: il raggio delle forze {#yukawa}

Prima di lasciare il tavolo, Teodolinda aggiunge una riga che riguarda le particelle. Le forze fra particelle si trasmettono scambiando altre particelle, i mediatori. Un mediatore di massa $m$ può esistere per un tempo breve, secondo il principio di indeterminazione, $\Delta t\approx\hbar/(mc^2)$, e in quel tempo percorre al massimo una distanza
$$R\approx c\,\Delta t=\frac{\hbar c}{mc^2}.$$
Con $\hbar c\approx197$ MeV fm, il pione, con massa di 140 MeV, dà circa 1,4 femtometri, il raggio della forza nucleare: è il ragionamento con cui Hideki Yukawa, nel 1935, previde il pione dodici anni prima della sua scoperta. I bosoni $W$, con circa 80 GeV, danno circa $2\cdot10^{-3}$ femtometri, ed è per questo che l'interazione debole sembra così debole. Il fotone, privo di massa, dà un raggio infinito, e la forza elettrica arriva ovunque.

Kesaru raccoglie i fogli e fa notare che, in tutto, le righe sono state più di tre. Teodolinda conviene, e propone di chiamare la lezione con il numero delle idee: un'espansione uniforme, una luce che si stira, una massa che decide fin dove arriva una forza.

## Domande di controllo {#controllo}

::: esercizio La costante dal fattore di scala [medio]
Se in un intervallo di un milione di anni il fattore di scala cresce dello 0,007%, quanto vale $H$ in unità di inverso del tempo, e in km/s per Mpc? Con 1 Mpc $=3{,}086\times10^{19}$ km.
>>> soluzione
$H=\Delta a/(a\,\Delta t)=7\times10^{-5}/10^6\ \text{anni}=7\times10^{-11}$ per anno, cioè $7\times10^{-11}/3{,}156\times10^7\approx2{,}2\times10^{-18}$ s⁻¹. Moltiplicando per $3{,}086\times10^{19}$ km si ottengono circa 68 km/s per Mpc.
:::

::: esercizio L'età di un universo di materia [medio]
Con $a\propto t^{2/3}$, verificate che $H=\dot a/a=2/(3t)$. Quanto vale l'età per $H_0=70$ km/s per Mpc?
>>> soluzione
$\dot a/a=(2/3)t^{-1/3}/t^{2/3}=2/(3t)$. L'età vale $t=2/(3H_0)=\tfrac23\times14{,}0\approx9{,}3$ miliardi di anni.
:::

::: esercizio Il raggio dei mediatori [base]
Con $\hbar c\approx197$ MeV fm, calcolate il raggio d'azione dei mediatori con massa 140 MeV e 91 200 MeV.
>>> soluzione
$197/140\approx1{,}4$ fm per il pione; $197/91\,200\approx2{,}2\times10^{-3}$ fm per il bosone $Z$.
:::
