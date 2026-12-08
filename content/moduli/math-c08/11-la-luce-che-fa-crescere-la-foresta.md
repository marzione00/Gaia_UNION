---
id: m11
titolo: La luce che fa crescere la foresta
sottotitolo: All'avamposto che studia la foresta, un dialogo sulla curva che lega la luce alla fotosintesi delle foglie: un modello a tratti e un modello che si avvicina al massimo senza raggiungerlo, la traslazione della respirazione, il punto di compensazione come zero, l'inversa e la composizione con la luce della giornata
tipo: dialogo
livello: approfondisci
minuti: 35
luogo: sito:avamposto
concetti: crescita e decrescenza; immagine; funzioni definite a tratti; traslazioni e riflessioni; zeri e segno; funzione inversa; composizione di funzioni
fonti: Matematica di base, dispensa del corso, capitolo «Funzioni», paragrafi «Dominio, codominio e immagine», «Crescita, simmetrie e trasformazioni», «Iniettività, suriettività e possibilità di invertire», «Comporre funzioni e controllare gli ingressi» e «Funzioni definite a tratti»; F. F. Blackman, Optima and limiting factors, Annals of Botany 19, 1905; i valori numerici sono indicativi e il dialogo è di fantasia
c-co2p: co2*100
---
## La scena {#scena}

L'Excubitorium Tova sta nella foresta, a 2,3 chilometri dalla base di {{colonia}}. Nove ricercatori vi studiano la produzione della foresta e l'anidride carbonica che assorbe, insieme alla specie endemica Dendroluella silvatica, un albero a ombrello. Ruggero Tassinari ha montato una camera trasparente intorno a una foglia, con una lampada regolabile, e misura quanta anidride carbonica la foglia assorbe a ogni intensità di luce. Tobia Ranuzzi e Benedetta Marangoni sono venuti a vedere le misure.

## Il dialogo {#dialogo}

**Tobia.** Più luce, più fotosintesi. Quindi una retta?

**Ruggero.** All'inizio sì. Con poca luce la foglia assorbe anidride carbonica in proporzione alla luce che riceve. Poi la crescita rallenta, e oltre una certa intensità la luce in più resta inutilizzata, e la curva si appiattisce.

**Benedetta.** Allora proviamo a scriverla. Chiamiamo $I$ l'intensità della luce e $P$ l'assorbimento. Qual è il dominio?

**Tobia.** Le intensità maggiori o uguali a zero. Una luce negativa non ha senso.

**Ruggero.** Il modello più semplice l'ha proposto Blackman nel 1905: la fotosintesi cresce in proporzione alla luce finché non incontra un limite, e da lì resta costante. Con i numeri di questa foglia, $P=0{,}05\,I$ fino a $I=400$, e poi $P=20$. Le unità sono quelle dei fisiologi, micromoli al metro quadro al secondo, ma per il ragionamento contano poco.

**Benedetta.** Una funzione a tratti: $P(I)=0{,}05\,I$ per $0\le I\le400$, e $P(I)=20$ per $I>400$. I due tratti si raccordano in $(400;20)$.

**Tobia.** E la si può invertire? Vorrei sapere quanta luce serve per un certo assorbimento.

**Benedetta.** Nel primo tratto sì, la funzione è strettamente crescente. Nel secondo tutte le intensità sopra 400 danno lo stesso valore, 20, e dal valore 20 è impossibile risalire a un'intensità sola. Su tutto il dominio la funzione è crescente in senso largo, ed è priva di iniettività.

**Ruggero.** Le misure vere, poi, cambiano in modo più graduale. Guarda la tabella: a 200 la foglia assorbe 8, a 400 circa 11,4, a 800 circa 14,5, a 1600 quasi 17. Mai uno spigolo.

**Benedetta.** Un modello che si adatta meglio è $P(I)=\dfrac{20\,I}{I+300}$. Tobia, controlla la tabella.

**Tobia.** $P(200)=4000/500=8$. $P(400)=8000/700\approx11{,}4$. $P(800)=16\,000/1100\approx14{,}5$. $P(1600)=32\,000/1900\approx16{,}8$. Torna.

**Benedetta.** Ora l'immagine. Quanto vale $P$ per intensità molto grandi?

**Tobia.** La frazione $I/(I+300)$ è sempre minore di 1, e si avvicina a 1 quando $I$ cresce. Quindi $P$ si avvicina a 20 senza raggiungerlo.

**Benedetta.** L'immagine è l'intervallo $[0;20)$, con il 20 escluso. Il valore 20 è un limite che la funzione sfiora senza mai toccarlo, e per questo manca un massimo: per ogni valore assunto ce n'è uno più grande. A metà del massimo, 10, si arriva con $I=300$: la costante al denominatore ha un significato preciso.

**Ruggero.** Questo modello si inverte?

**Benedetta.** È strettamente crescente, quindi sì. Da $P=20I/(I+300)$ si ricava $P(I+300)=20I$, cioè $I(20-P)=300P$, e quindi
$$I(P)=\frac{300\,P}{20-P},\qquad 0\le P<20.$$
Il dominio dell'inversa è l'immagine della funzione di partenza. Per $P=16$ servono $300\cdot16/4=1200$ unità di luce.

**Tobia.** E per $P=20$ il denominatore si annulla. Coerente: nessuna luce basta.

**Ruggero.** Manca un pezzo. La foglia respira anche al buio, e restituisce anidride carbonica. Per questa specie, circa 2 unità. Quello che misuro con la camera è il bilancio netto.

**Benedetta.** Allora il bilancio netto è la curva di prima spostata in basso di 2: $N(I)=\dfrac{20\,I}{I+300}-2$. Una traslazione verticale. Al buio vale $-2$: la foglia perde carbonio.

**Tobia.** Lo zero di $N$ è l'intensità in cui la foglia pareggia.

**Ruggero.** Noi lo chiamiamo punto di compensazione.

**Tobia.** $\dfrac{20\,I}{I+300}=2$ dà $20I=2I+600$, cioè $I=600/18\approx33$. Sotto quella luce il bilancio è negativo, sopra positivo.

**Benedetta.** Lo zero divide il dominio in due tratti di segno costante, come per qualunque funzione crescente. Ultima domanda: come varia l'assorbimento durante la giornata?

**Ruggero.** La luce della giornata è a sua volta una funzione del tempo. Ginevra ha scritto per le serre una parabola: la luce cresce dall'alba a mezzogiorno e poi cala. Nella foresta la luce massima, a mezzogiorno e in cima alla chioma, arriva a circa 900 delle nostre unità.

**Benedetta.** Allora l'assorbimento in funzione del tempo è una composizione: prima il tempo diventa luce, poi la luce diventa assorbimento. Se $L(t)$ è la luce, l'assorbimento netto è $N(L(t))$.

**Tobia.** E la composizione si comporta in modo strano: a mezzogiorno la luce è il triplo di quella di metà mattina, mettiamo 900 contro 300, ma l'assorbimento netto è soltanto $15-2=13$ contro $10-2=8$, meno del doppio.

**Ruggero.** È la saturazione. La foglia lavora bene con luce moderata, e sopra una certa intensità la luce in più rende poco. Per questo la foresta ha tante foglie in ombra: ciascuna usa con efficienza la poca luce che riceve.

**Tobia.** Nell'aria del pianeta c'è moltissima anidride carbonica. Non conta anche quella?

**Ruggero.** Conta, e qui ce n'è circa il {{co2p|0}}%, centinaia di volte più che sulla Terra. Con tanta anidride carbonica a disposizione, a limitare la foglia resta quasi soltanto la luce. Per questo le mie curve hanno la luce come unico ingresso.

**Benedetta.** E le foglie in basso, sotto la chioma?

**Ruggero.** Ricevono la luce filtrata dalle foglie sopra. Nelle chiome la luce cala in modo esponenziale con lo spessore di foglie attraversato: dopo uno strato che i botanici misurano con un indice, la luce si riduce di un fattore $e^{-0{,}5}$ per ogni unità. Sotto due unità ne arriva circa il 37%.

**Tobia.** Allora la luce di una foglia in profondità è una funzione dello spessore, $I(s)=900\,e^{-0{,}5\,s}$, e l'assorbimento è di nuovo una composizione, $N(I(s))$. Con $s=2$ la luce è circa 330, e l'assorbimento netto circa $20\cdot330/630-2\approx8{,}5$, contro 13 in cima.

**Ruggero.** Esatto. La foglia in ombra riceve poco più di un terzo della luce, e assorbe due terzi di quanto assorbe quella in cima. La saturazione lavora a favore della foresta.

## Che cosa resta {#bilancio}

La fotosintesi di una foglia è una funzione crescente della luce. Il modello di Blackman è una funzione a tratti, con un secondo tratto costante che impedisce di invertirla; il modello graduale è strettamente crescente, ha immagine $[0;20)$ e si avvicina al limite senza raggiungerlo, e la sua inversa è definita sull'immagine. La respirazione trasla la curva in basso, e lo zero della curva traslata è il punto di compensazione. Composta con la luce che cala dentro la chioma, mostra perché le foglie in ombra lavorano con efficienza. Composta con la luce della giornata, la curva mostra la saturazione: triplicare la luce aumenta l'assorbimento molto meno del triplo.

## Domande di controllo {#controllo}

::: esercizio Metà del massimo [avanzato]
Con il modello $P(I)=\dfrac{P_{max}\,I}{I+K}$, dimostra che metà del valore limite si raggiunge per $I=K$.
>>> soluzione
$P(K)=\dfrac{P_{max}K}{2K}=\dfrac{P_{max}}2$. La costante $K$ è l'intensità di mezza saturazione.
:::

::: esercizio Il punto di compensazione [avanzato]
Con $P_{max}=20$, $K=300$ e una respirazione di 3 unità, trova il punto di compensazione. Cresce o diminuisce rispetto al caso con respirazione 2?
>>> soluzione
$20I/(I+300)=3$ dà $17I=900$, $I\approx53$. Il punto cresce: una foglia che respira di più ha bisogno di più luce per pareggiare.
:::

::: esercizio Il modello di Blackman invertito [avanzato]
Su quale dominio il modello di Blackman è invertibile? Scrivi l'inversa su quel dominio.
>>> soluzione
Sul primo tratto, $[0;400]$, dove $P=0{,}05\,I$ è strettamente crescente. L'inversa è $I=20\,P$, definita per $0\le P\le20$.
:::
