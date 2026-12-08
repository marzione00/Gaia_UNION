---
id: m08
titolo: Il progetto di riparazione dell'avamposto Isar
sottotitolo: Nelle carte di un avamposto forato dai meteoroidi, il progetto di riparazione mai eseguito contiene sei errori di geometria: il lato obliquo usato come altezza, un modulo doppio con aria doppia, un settore calcolato in gradi con la formula dei radianti, l'apotema al posto dell'altezza, Pitagora senza angolo retto e tre aste che non chiudono un triangolo
tipo: errore
livello: base
minuti: 30
luogo: sito:abbandonato
concetti: aree dei poligoni; leggi di scala per aree e volumi; circonferenza e cerchio; piramidi e coni; teorema di Pitagora; disuguaglianza triangolare
fonti: Matematica di base, dispensa del corso, capitolo «Geometria elementare», paragrafi «Triangoli: esistenza e classificazione», «Pitagora e teoremi di Euclide», «Aree: ricondurre a forme conosciute», «Circonferenza, cerchio e angoli», «Solidi: superfici e volumi» e «Progettare una misura e controllare le unità»
---
## L'avamposto forato {#avamposto}

L'Excubitorium Isar fu abbandonato trentun anni fa. Uno sciame di meteoroidi forò due moduli: senza un'atmosfera che frenasse i frammenti, ogni granello arrivava alla velocità con cui viaggiava nello spazio, e la riparazione costava più di un avamposto nuovo. Sui banchi gli strumenti sono rimasti dove erano, sotto uno strato di polvere arrivata dal bacino da impatto. Nel cassetto dell'ufficio Ottorino Pagliarini ha trovato il progetto di riparazione, scritto a mano dall'ingegnere dell'avamposto, e lo ha portato alla scuola di {{colonia}}.

Il progetto rimase sulla carta, e forse è meglio così: contiene sei errori. Ersilia Mancuso chiede alla classe di trovarli, di spiegarli e di indicare il controllo che li avrebbe rivelati.

## Primo errore: il lato obliquo come altezza {#altezza}

La prima pagina calcola l'area di un pannello a forma di trapezio, con basi di 1,2 m e 0,8 m e lati obliqui di 0,5 m. L'ingegnere scrive $(1{,}2+0{,}8)/2\cdot0{,}5=0{,}5$ m². L'area di un trapezio usa l'altezza, la distanza perpendicolare fra le basi. Se il trapezio è isoscele, la differenza delle basi si divide in due tratti di 0,2 m, e l'altezza si ricava con Pitagora: $\sqrt{0{,}5^2-0{,}2^2}=\sqrt{0{,}21}\approx0{,}46$ m. L'area è $1{,}0\cdot0{,}46\approx0{,}46$ m², circa l'8% in meno. Il controllo: in un disegno l'altezza è sempre più corta del lato obliquo, salvo che il lato sia perpendicolare alle basi.

## Secondo errore: doppio modulo, doppia aria {#scala}

Per sostituire i due moduli forati, l'ingegnere propone un unico modulo cilindrico «grande il doppio», con raggio e lunghezza raddoppiati, e scrive che servirà il doppio dell'aria e il doppio dei pannelli. Raddoppiando tutte le lunghezze, la superficie dei pannelli diventa quattro volte più grande e il volume d'aria otto volte. Il modulo nuovo richiederebbe quattro volte i pannelli e otto volte l'aria di un modulo vecchio. Il controllo è contare le dimensioni: un'area è il prodotto di due lunghezze, un volume di tre.

## Terzo errore: i gradi nella formula dei radianti {#settore}

Uno schermo antimeteoroidi a forma di settore circolare, con raggio 2 m e angolo di $60°$, viene calcolato con la formula $r^2\theta/2$ e $\theta=60$: il risultato è 120 m², più grande del cerchio intero, che misura $\pi\cdot4\approx12{,}6$ m². La formula $r^2\theta/2$ vale con l'angolo in radianti; con i gradi l'area è la frazione $\theta/360°$ del cerchio. Lo schermo misura $\tfrac{60}{360}\cdot\pi\cdot4\approx2{,}09$ m², e con $\theta=\pi/3$ la formula dei radianti dà lo stesso valore. Il controllo è il confronto con il cerchio intero: un settore non può superarlo.

## Quarto errore: l'apotema nel volume {#apotema}

Sulla cima del modulo era prevista una copertura conica per l'antenna, con raggio di base 0,6 m e apotema 1,0 m. Per sapere quanta schiuma isolante serve a riempirla, l'ingegnere calcola $\pi\cdot0{,}6^2\cdot1{,}0/3\approx0{,}377$ m³. Il volume del cono usa l'altezza perpendicolare, che con Pitagora vale $\sqrt{1{,}0^2-0{,}6^2}=0{,}8$ m: il volume corretto è $\pi\cdot0{,}36\cdot0{,}8/3\approx0{,}302$ m³. L'apotema serve per la superficie laterale, $\pi rl$. Il controllo è chiedersi quale lunghezza la formula richiede, e disegnare la sezione del cono, dove altezza e apotema sono un cateto e un'ipotenusa.

## Quinto errore: Pitagora senza angolo retto {#pitagora}

Due puntoni di 3 m e 4 m partono dallo stesso punto del telaio con un angolo di $60°$ fra loro, e l'ingegnere calcola la distanza fra le loro estremità con Pitagora: $\sqrt{9+16}=5$ m. Il teorema di Pitagora vale soltanto con un angolo retto fra i due lati. Con $60°$ il terzo lato è più corto: il teorema del coseno, incontrato con la trigonometria, dà $\sqrt{9+16-2\cdot3\cdot4\cdot\tfrac12}=\sqrt{13}\approx3{,}61$ m. Il controllo è qualitativo: chiudendo l'angolo da $90°$ a $60°$ le estremità si avvicinano, e la distanza deve scendere sotto i 5 m.

## Sesto errore: tre aste che non si chiudono {#aste}

L'ultima pagina ordina tre aste di 2 m, 3 m e 6 m per un sostegno triangolare. Un triangolo richiede che ogni lato sia minore della somma degli altri due, e $2+3=5$ è minore di 6: le tre aste non possono chiudersi, e qualunque montaggio lascerebbe un vuoto di almeno un metro. Per un triangolo con lati di 2 m e 3 m, il terzo lato deve stare fra 1 m e 5 m. Il controllo è la disuguaglianza triangolare, da verificare prima di ogni ordine.

## Da dove vengono gli errori {#origine}

Ersilia raggruppa gli errori. Il primo e il quarto confondono due lunghezze, l'altezza e il lato obliquo, l'altezza e l'apotema, che compaiono nella stessa figura e hanno ruoli diversi. Il secondo e il terzo riguardano le unità: le potenze delle lunghezze nelle aree e nei volumi, i gradi e i radianti. Il quinto e il sesto applicano una regola senza controllarne le ipotesi: l'angolo retto per Pitagora, la disuguaglianza triangolare per l'esistenza del triangolo. Per tutti il rimedio è lo stesso: disegnare la figura, scrivere i dati con le loro unità, chiedersi quale lunghezza la formula richiede e confrontare il risultato con un caso noto.

## Come andava scritto il progetto {#progetto}

Ottorino chiede alla classe di riscrivere la prima pagina del progetto come andrebbe scritta. Per ogni pezzo va indicata la figura, con le misure segnate e l'angolo retto evidenziato quando c'è; la formula usata, con il nome delle lunghezze che richiede; il calcolo con le unità; e un controllo, cioè un confronto con un caso noto o una stima a occhio. Per il pannello a trapezio, per esempio, il controllo è che l'area stia fra quella del rettangolo costruito sulla base minore, $0{,}8\cdot0{,}46\approx0{,}37$ m², e quella del rettangolo sulla base maggiore, $1{,}2\cdot0{,}46\approx0{,}55$ m². Un progetto scritto così si corregge in pochi minuti, anche trent'anni dopo.

## Che cosa resta {#bilancio}

Le aree e i volumi usano altezze perpendicolari, e il lato obliquo o l'apotema servono altrove. Con figure simili le aree scalano con il quadrato e i volumi con il cubo del rapporto lineare. La formula del settore $r^2\theta/2$ chiede i radianti. Pitagora richiede un angolo retto, e un triangolo esiste soltanto se ogni lato è minore della somma degli altri due. Ottorino conserva il progetto, con le correzioni della classe, nell'archivio della colonia.

## Domande di controllo {#controllo}

::: esercizio Un trapezio [base]
Un trapezio isoscele ha basi di 10 cm e 4 cm e lati obliqui di 5 cm. Calcola altezza e area.
>>> soluzione
La differenza delle basi si divide in due tratti di 3 cm; altezza $\sqrt{25-9}=4$ cm; area $(10+4)\cdot4/2=28$ cm².
:::

::: esercizio Un settore [base]
Calcola l'area di un settore di raggio 3 m e angolo di $120°$, prima con la frazione del cerchio e poi con la formula dei radianti.
>>> soluzione
Frazione: $\tfrac{120}{360}\cdot9\pi=3\pi\approx9{,}42$ m². Radianti: $\theta=2\pi/3$, $\tfrac12\cdot9\cdot\tfrac{2\pi}3=3\pi$.
:::

::: esercizio Un modulo triplo [base]
Un modulo viene ingrandito con rapporto lineare 3. Per quale fattore cambiano la superficie dei pannelli e il volume d'aria?
>>> soluzione
Superficie per $3^2=9$, volume per $3^3=27$.
:::
