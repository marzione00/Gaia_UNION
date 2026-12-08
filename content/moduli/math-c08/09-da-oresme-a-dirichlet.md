---
id: m09
titolo: Da Oresme a Dirichlet
sottotitolo: Fra le pareti dell'osservatorio della prima spedizione, la storia dell'idea di funzione: le tavole antiche, le figure di Oresme, la legge di caduta di Galileo, la parola di Leibniz, l'espressione analitica di Bernoulli ed Euler e la corrispondenza qualsiasi di Dirichlet
tipo: scoperta
livello: base
minuti: 30
luogo: sito:osservatorio
concetti: funzione, dominio e codominio; grafico di una funzione; funzioni elementari; ricostruzione della legge dai dati
fonti: Matematica di base, dispensa del corso, capitolo «Funzioni», paragrafi «Dominio, codominio e immagine» e «Dati assegnati e ricostruzione della legge»; Nicole Oresme, Tractatus de configurationibus qualitatum et motuum, metà del Trecento; Galileo Galilei, Discorsi e dimostrazioni matematiche intorno a due nuove scienze, Leida 1638; Leonhard Euler, Introductio in analysin infinitorum, Losanna 1748; Peter Gustav Lejeune Dirichlet, Über die Darstellung ganz willkürlicher Functionen durch Sinus- und Cosinusreihen, 1837
c-yr: year/365.25
c-Ms: pow(a,3)/pow(year/365.25,2)
c-a2: cbrt(4*pow(a,3)/pow(year/365.25,2))
---
## Un osservatorio e una legge {#osservatorio}

La prima spedizione arrivò ventidue anni fa per preparare la fondazione di {{colonia}}, e costruì l'Observatorium Mardu su un rilievo. Dopo la nascita della colonia, che ebbe un osservatorio proprio, il telescopio fu trasferito, e la cupola in seguito crollò. Da qui gli astronomi della spedizione misurarono la durata dell'anno, circa {{year|0}} giorni terrestri, e la distanza dalla stella, circa {{a|2}} unità astronomiche, due numeri che la terza legge di Keplero lega fra loro.

Benedetta Marangoni porta la classe fra le pareti dell'osservatorio. La legge di Keplero, spiega, è una funzione: a ogni distanza dalla stella corrisponde un solo periodo orbitale. Eppure, quando Kepler la pubblicò nel 1619, la parola «funzione» non esisteva ancora in matematica. Tobia Ranuzzi chiede quando sia nata, e Benedetta racconta una storia lunga quasi due millenni.

## Le tavole {#tavole}

Gli astronomi babilonesi compilavano tavole di reciproci e di quadrati, e tavole delle posizioni dei pianeti giorno per giorno. Nel secondo secolo Tolomeo raccolse nell'Almagesto una tavola delle corde, la lunghezza della corda di un cerchio per ogni angolo al centro. Queste tavole associano a ogni ingresso un'uscita, e in questo senso descrivono funzioni. Mancava però l'idea di una dipendenza generale fra due grandezze variabili, da studiare in sé: la tavola era un elenco di valori da consultare, come il registro di una stazione meteorologica.

## Le figure di Oresme {#oresme}

Intorno alla metà del Trecento Nicole Oresme, a Parigi, propose di rappresentare l'intensità di una qualità, come il calore di un corpo o la velocità di un moto, con segmenti verticali disposti lungo una linea orizzontale che rappresentava il tempo o l'estensione del corpo. L'insieme dei segmenti formava una figura. Una velocità costante dava un rettangolo; una velocità che cresceva in modo uniforme a partire da zero dava un triangolo.

Oresme usò le figure per dimostrare un risultato già enunciato dai maestri del Merton College di Oxford. Un corpo che accelera in modo uniforme percorre la stessa distanza di un corpo che si muove sempre alla velocità media: il triangolo e il rettangolo con la stessa base e con l'altezza pari alla metà hanno la stessa area. Le figure di Oresme sono i progenitori dei grafici: l'ascissa per una grandezza, l'ordinata per un'altra che ne dipende.

## La legge di caduta {#galileo}

Nel 1638 Galileo pubblicò i Discorsi su due nuove scienze, dove mostrava che un corpo che cade da fermo percorre spazi proporzionali ai quadrati dei tempi. In linguaggio moderno, $s(t)=\tfrac12gt^2$: una funzione quadratica del tempo. Galileo la enunciava con le proporzioni della geometria classica, senza formule, ma l'idea era chiara: una grandezza fisica determinata da un'altra secondo una legge precisa, verificabile con le misure. Un anno prima Descartes aveva pubblicato La Géométrie, dove le curve venivano descritte con equazioni fra due quantità, e le due strade cominciarono a incontrarsi.

## La parola {#parola}

La parola latina functio compare in un manoscritto di Leibniz del 1673, e poi nei suoi scritti a stampa degli anni Novanta del Seicento. Per Leibniz una funzione era una grandezza legata a una curva, come la tangente o l'ordinata in un punto. Johann Bernoulli, in corrispondenza con lui, ne allargò il significato, e nel 1718 definì funzione di una grandezza variabile una quantità composta in qualsiasi modo da quella variabile e da costanti.

Leonhard Euler introdusse la notazione $f(x)$ in un articolo del 1734, e nel 1748, nel primo volume dell'Introductio in analysin infinitorum, mise la funzione al centro dell'analisi, definendola come un'espressione analitica composta dalla variabile e da costanti. Per Euler, e per i matematici del suo tempo, una funzione era quindi una formula.

## La corrispondenza qualsiasi {#dirichlet}

La definizione per formule entrò in crisi nel Settecento, con una lunga discussione sulla corda vibrante: la forma iniziale di una corda pizzicata, fatta di due segmenti, si può descrivere con una sola formula? Euler stesso, nel 1755, propose una definizione più larga, basata sulla sola dipendenza fra le grandezze. Nel 1822 Fourier mostrò che funzioni molto irregolari si possono scrivere come somme di infinite funzioni trigonometriche.

Nel 1837 Dirichlet scrisse la definizione che si usa ancora oggi: $y$ è funzione di $x$ in un intervallo se a ogni valore di $x$ corrisponde un valore determinato di $y$, qualunque sia il modo in cui la corrispondenza viene stabilita. Qualche anno prima aveva proposto un esempio che nessuna formula semplice descrive: la funzione che vale 1 sui numeri razionali e 0 sugli irrazionali. Il suo grafico non si può disegnare, perché in ogni intervallo, per quanto piccolo, la funzione salta infinite volte fra i due valori. Nel Novecento, con la teoria degli insiemi, la funzione divenne un insieme di coppie ordinate in cui ogni primo elemento compare una sola volta: la definizione del modulo sul serbatoio della colonia.

## La legge di Keplero come funzione {#keplero}

Prima di ripartire, Benedetta fa scrivere alla classe la legge di Keplero nel linguaggio di Dirichlet. Con il periodo $T$ in anni terrestri, la distanza media $a$ in unità astronomiche e la massa $M$ della stella in masse solari, la legge è $T^2=a^3/M$. Con i due numeri misurati dalla spedizione, l'anno di {{yr|3}} anni terrestri e la distanza di {{a|2}} unità astronomiche, la massa della stella risulta circa {{Ms|2}} masse solari, un valore tipico di una nana arancione.

Per una stella fissata, il periodo è una funzione della distanza, $T(a)=\sqrt{a^3/M}$, con dominio le distanze positive. La funzione è strettamente crescente, perché un pianeta più lontano impiega più tempo a compiere il giro, e quindi è invertibile: $a(T)=\sqrt[3]{M\,T^2}$. Tobia la usa subito per un pianeta ipotetico con un anno di due anni terrestri, e trova una distanza di circa {{a2|2}} unità astronomiche. Gli astronomi della spedizione, Benedetta conclude, usavano una funzione e la sua inversa, anche se nessuno dei due nomi compariva nei loro appunti.

## Che cosa resta {#bilancio}

Le tavole antiche associavano valori senza un concetto generale di dipendenza. Oresme rappresentò una grandezza variabile con una figura, antenata del grafico, e Galileo trovò leggi fisiche espresse da funzioni del tempo. La parola nacque con Leibniz, e con Bernoulli ed Euler la funzione divenne un'espressione analitica, con la notazione $f(x)$. Dirichlet la liberò dalle formule: una funzione è una corrispondenza che assegna a ogni ingresso un'uscita, comunque sia stabilita. La legge di Keplero, scritta come funzione della distanza, ha un'inversa che dà la distanza a partire dall'anno. Prima di lasciare l'osservatorio, Tobia scrive la legge di Keplero come funzione, con il suo dominio: le distanze positive dalla stella.

## Domande di controllo {#controllo}

::: esercizio Il triangolo di Oresme [base]
Un corpo parte da fermo e accelera in modo uniforme fino a 10 m/s in 4 secondi. Con la figura di Oresme, quale distanza percorre? Quale velocità costante darebbe la stessa distanza?
>>> soluzione
La figura è un triangolo di base 4 e altezza 10: l'area, cioè la distanza, vale $\tfrac12\cdot4\cdot10=20$ metri. Un moto alla velocità media, 5 m/s, per 4 secondi dà lo stesso rettangolo di area 20.
:::

::: esercizio Una funzione senza formula [base]
La funzione di Dirichlet vale 1 sui razionali e 0 sugli irrazionali. Quanto vale in $\tfrac34$, in $\sqrt2$ e in 0? Qual è la sua immagine?
>>> soluzione
$\tfrac34$ e 0 sono razionali: la funzione vale 1. $\sqrt2$ è irrazionale: vale 0. L'immagine è l'insieme $\{0;1\}$.
:::

::: esercizio Una tavola come funzione [base]
Una tavola associa a ogni giorno dell'anno l'ora del tramonto. È una funzione? E la tavola letta al contrario, dall'ora al giorno?
>>> soluzione
La tavola è una funzione: ogni giorno ha un solo tramonto. Letta al contrario non lo è in generale, perché la stessa ora del tramonto si ripete in due giorni diversi, uno prima e uno dopo il solstizio.
:::
