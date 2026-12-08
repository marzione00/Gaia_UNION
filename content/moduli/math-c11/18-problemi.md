---
id: m18
titolo: Problemi
sottotitolo: Quindici problemi su tre livelli, dagli angoli fra due corridoi all'orizzonte visto dalla cima di un monolite, con il binario dell'osservatorio, il triangolo fra la colonia e due avamposti, un serbatoio a tronco di cono, il cerchio inscritto in una lastra e un cratere due volte più grande
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: rette parallele e trasversali; somma degli angoli di un triangolo; disuguaglianza triangolare; similitudine e rapporto di scala; teorema di Pitagora; teoremi di Euclide; assi, bisettrici e circonferenze; aree dei poligoni; formula di Erone; circonferenza e cerchio; angoli al centro e alla circonferenza; prismi e cilindri; piramidi e coni; sfera e principio di Cavalieri; leggi di scala per aree e volumi
fonti: Matematica di base, dispensa del corso, capitolo «Geometria elementare», paragrafi «Ripasso e collegamenti» e «Quesiti a scelta multipla»; problemi originali scritti per questo pianeta
c-hm: sqrt(2*R*1000*44)/1000
---
## I dati {#dati}

I problemi riguardano {{colonia}} e i suoi dintorni. Il pianeta è una sfera di raggio {{R|0}} km. L'Excubitorium Dune dista 1,5 km dalla base, l'Excubitorium Tenne 1,9 km. Il Monolithus Rinbe è alto 44 m e lungo 182 m; il Crater Ulmi è largo 81 m e profondo 8 m. Il binario della cupola dell'Observatorium Ramar ha un diametro di 8 m. Gli altri dati sono nei testi.

## Come verificare un risultato {#verifica}

Prima di calcolare si disegna la figura e si segnano i dati, distinguendo le lunghezze date da quelle da ricavare. Un'area si esprime in unità quadrate e un volume in unità cubiche, e un risultato con le unità sbagliate rivela un errore di formula. Le altezze sono più corte dei lati obliqui e gli apotemi dei coni più lunghi delle altezze. Per figure simili si controlla quale potenza del rapporto di scala si sta usando. Un teorema si applica solo quando ne valgono le ipotesi: l'angolo retto per Pitagora e per Euclide, il parallelismo per gli angoli alterni, la disuguaglianza triangolare per l'esistenza di un triangolo.

## Livello base {#base}

::: esercizio Due corridoi paralleli [base]
Due corridoi paralleli sono tagliati da un terzo corridoio che forma con il primo un angolo acuto di $65°$. Quali valori hanno gli otto angoli?
>>> soluzione
Quattro angoli di $65°$ e quattro di $115°$.
:::

::: esercizio Il terzo angolo [base]
In un triangolo due angoli misurano $48°$ e $67°$. Trova il terzo e classifica il triangolo per angoli e per lati.
>>> soluzione
$180°-48°-67°=65°$. Tre angoli acuti e diversi: il triangolo è acutangolo e scaleno.
:::

::: esercizio Tre aste [base]
Le lunghezze 4, 6 e 11 m possono essere i lati di un triangolo? E 4, 6 e 9 m?
>>> soluzione
$4+6=10<11$: no. $4+6=10>9$, $4+9>6$, $6+9>4$: sì.
:::

::: esercizio Un triangolo e il suo simile [base]
Un triangolo ha base 8 m e altezza corrispondente 5 m. Trova l'area e quella di un triangolo simile con rapporto lineare $3/2$.
>>> soluzione
Area $8\cdot5/2=20$ m². Il simile ha area $20\cdot(3/2)^2=45$ m².
:::

::: esercizio Il binario dell'osservatorio [base]
Calcola la lunghezza del binario circolare dell'osservatorio e l'area del cerchio che racchiude.
>>> soluzione
Lunghezza $2\pi\cdot4\approx25{,}1$ m, area $\pi\cdot16\approx50{,}3$ m².
:::

## Livello medio {#medio}

::: esercizio Cateti e altezza [medio]
In un triangolo rettangolo l'ipotenusa misura 25 cm e la proiezione di un cateto su di essa 16 cm. Trova i due cateti e l'altezza relativa all'ipotenusa.
>>> soluzione
Primo teorema: $a^2=25\cdot16=400$, $a=20$ cm; l'altra proiezione è 9 cm, $b^2=25\cdot9=225$, $b=15$ cm. Secondo teorema: $h^2=16\cdot9=144$, $h=12$ cm. Controllo: $400+225=625$.
:::

::: esercizio Una sezione del cono [medio]
Un cono ha altezza 12 cm e raggio di base 4 cm. Una sezione parallela alla base dista 3 cm dal vertice. Trova il raggio della sezione e il rapporto fra la sua area e quella della base.
>>> soluzione
Rapporto lineare $3/12=1/4$: raggio 1 cm. Rapporto delle aree $1/16$.
:::

::: esercizio La colonia e i due avamposti [medio]
La colonia, l'Excubitorium Dune e l'Excubitorium Tenne formano un triangolo; i due avamposti distano fra loro 2,6 km. Verifica che il triangolo esiste e calcolane l'area.
>>> soluzione
$1{,}5+1{,}9=3{,}4>2{,}6$, e le altre due disuguaglianze valgono. Semiperimetro $s=3{,}0$ km; $K=\sqrt{3{,}0\cdot1{,}5\cdot1{,}1\cdot0{,}4}=\sqrt{1{,}98}\approx1{,}41$ km².
:::

::: esercizio Un quadrilatero inscritto [medio]
Un quadrilatero ha i quattro vertici su una circonferenza, e uno dei suoi angoli misura $72°$. Quanto misura l'angolo opposto? Giustifica con gli angoli al centro.
>>> soluzione
I due angoli opposti insistono su due archi che insieme fanno l'intera circonferenza; i loro angoli al centro sommano a $360°$, e gli angoli alla circonferenza, metà di quelli, sommano a $180°$. L'angolo opposto misura $108°$.
:::

::: esercizio Un contenitore aperto [medio]
Un contenitore cilindrico aperto in alto ha raggio 15 cm e altezza 30 cm. Calcola la capacità in litri e la superficie del materiale.
>>> soluzione
Capacità $\pi\cdot225\cdot30\approx21\,200$ cm³, circa 21,2 litri. Materiale: superficie laterale $2\pi\cdot15\cdot30\approx2827$ cm² più il fondo $\pi\cdot225\approx707$ cm², circa 3530 cm².
:::

## Livello avanzato {#avanzato}

::: esercizio Un serbatoio a tronco di cono [avanzato]
Un serbatoio a forma di tronco di cono ha raggi 1,2 m e 0,8 m e altezza 1,5 m. Calcola il volume e la superficie laterale.
>>> soluzione
$V=\tfrac{\pi\cdot1{,}5}{3}(1{,}44+0{,}96+0{,}64)\approx1{,}571\cdot3{,}04\approx4{,}78$ m³. Apotema $l=\sqrt{1{,}5^2+0{,}4^2}=\sqrt{2{,}41}\approx1{,}55$ m; superficie laterale $\pi(1{,}2+0{,}8)\cdot1{,}55\approx9{,}75$ m².
:::

::: esercizio Cavalieri a metà altezza [avanzato]
Per una mezza sfera di raggio $r$ e per il cilindro di raggio $r$ e altezza $r$ privato del cono, verifica che a quota $z=r/2$ le due sezioni hanno la stessa area.
>>> soluzione
Mezza sfera: disco di raggio $\sqrt{r^2-r^2/4}$, area $\pi\cdot\tfrac34r^2$. Cilindro senza cono: anello fra i raggi $r$ e $r/2$, area $\pi r^2-\pi\tfrac{r^2}4=\tfrac34\pi r^2$. Le aree coincidono.
:::

::: esercizio Due centri in una lastra [avanzato]
Una lastra triangolare ha vertici $A(0;0)$, $B(6;0)$ e $C(0;8)$, in metri. Trova l'incentro, il raggio inscritto e il circocentro, e la distanza fra i due centri.
>>> soluzione
$K=24$ m², $s=12$ m, $r=2$ m; l'incentro è equidistante dai cateti, quindi $I(2;2)$. Il circocentro è il punto medio dell'ipotenusa, $O(3;4)$. Distanza $\sqrt{1+4}=\sqrt5\approx2{,}24$ m.
:::

::: esercizio L'orizzonte dal monolite [avanzato]
Una persona sale sulla cima del Monolithus Rinbe, 44 m sopra la pianura. Quanto dista il suo orizzonte, trascurando la sua statura? Per quale fattore cambierebbe la distanza su un pianeta di raggio doppio?
>>> soluzione
$d\approx\sqrt{2Rh}\approx{{hm|1}}$ km. Con raggio doppio la distanza cresce di $\sqrt2\approx1{,}41$ volte.
:::

::: esercizio Un cratere due volte più grande [avanzato]
Un cratere simile al Crater Ulmi è largo 162 m. Quale profondità ha? Se il volume del Crater Ulmi è circa 20 900 m³, quale volume ha il nuovo cratere? Quanta superficie della parete interna in più, in proporzione?
>>> soluzione
Rapporto lineare 2: profondità 16 m, volume circa $8\cdot20\,900\approx167\,000$ m³, superficie della parete quattro volte più grande.
:::
