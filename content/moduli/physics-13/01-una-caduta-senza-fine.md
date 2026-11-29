---
id: m01
titolo: Una caduta senza fine
sottotitolo: Il cannone immaginato da Newton, che su un pianeta senz'aria diventa quasi un esperimento possibile, la velocità e il periodo delle orbite circolari, il motivo per cui la massa del satellite non conta e la ragione per cui la stazione orbitale cade senza mai arrivare a terra
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: orbita come caduta continua; velocità orbitale circolare; periodo orbitale; orbite basse; orbita sincrona
fonti: Libro della galassia, capitolo «Orbite circolari», paragrafo «Un'orbita è una caduta continua»; I. Newton, A Treatise of the System of the World (Londra, 1728), sul proiettile lanciato da una montagna; H. D. Curtis, Orbital Mechanics for Engineering Students (Butterworth-Heinemann, 2014), capitolo 2
c-gm: g*(R*1000)^2/1e14
c-vr: sqrt(g*R*1000)
c-cd: g/2
c-vh1: sqrt(g*(R*1000)^2/((R+100)*1000))
c-th1: 2*pi*sqrt(((R+100)*1000)^3/(g*(R*1000)^2))/60
c-vh2: sqrt(g*(R*1000)^2/((R+1000)*1000))
c-th2: 2*pi*sqrt(((R+1000)*1000)^3/(g*(R*1000)^2))/60
c-vh3: sqrt(g*(R*1000)^2/((R+10000)*1000))
c-th3: 2*pi*sqrt(((R+10000)*1000)^3/(g*(R*1000)^2))/3600
c-rs: (g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3)/1000
c-hs: (g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3)/1000-R
c-vs: sqrt(g*(R*1000)^2/((g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3)))
c-tr: 2*pi*sqrt(R*1000/g)/60
---
## Il cannone sulla cresta {#cannone}

Dalla cupola panoramica di {{colonia}} si vede una catena di montagne che taglia l'orizzonte, nera contro un cielo nero. Dmitri Volkov guarda passare sopra le cime un puntino luminoso, la stazione orbitale, che attraversa il cielo in pochi minuti e scompare. Sigrid Holm, controllora di volo della base, gli si siede accanto e gli racconta un esperimento immaginato da Isaac Newton e descritto in un suo scritto pubblicato dopo la morte, il Trattato sul sistema del mondo. Si metta un cannone sulla cima di una montagna altissima e si spari un proiettile in orizzontale. Il proiettile cade al suolo a qualche distanza. Con più polvere cade più lontano; con ancora di più, così lontano che la curvatura del pianeta comincia a contare, e il suolo si abbassa sotto di lui mentre cade. A una certa velocità il suolo si abbassa esattamente quanto il proiettile cade: il proiettile gira attorno al pianeta e torna al cannone.

Sulla Terra l'esperimento è impossibile, perché l'aria frenerebbe il proiettile in pochi secondi. Sul pianeta della colonia, privo di atmosfera, è soltanto molto difficile: basterebbe un cannone abbastanza potente e una montagna abbastanza alta da superare le cime che il proiettile incontrerebbe lungo il giro.

## Cadere quanto il suolo si abbassa {#curvatura}

Sigrid fa fare a Dmitri un conto. In un secondo, partendo con velocità verticale nulla, un corpo cade di $\tfrac12 g t^2$, circa {{cd|2}} m sotto la gravità del pianeta. Nello stesso secondo, un proiettile lanciato in orizzontale a velocità $v$ percorre $v$ metri. Su un pianeta di raggio $R$, dopo un tratto orizzontale $s$ piccolo rispetto al raggio, il suolo si è abbassato rispetto all'orizzontale di circa $s^2/(2R)$. Perché il proiettile resti sempre alla stessa quota, la caduta deve uguagliare l'abbassamento del suolo:

$$ \tfrac12 g t^2 = \frac{(v t)^2}{2R} \quad\Longrightarrow\quad v = \sqrt{g R} . $$

Per il pianeta la velocità vale circa {{vr|0}} m/s, quasi otto chilometri al secondo. In un secondo il proiettile percorre quasi otto chilometri, e su quegli otto chilometri il suolo si abbassa proprio di cinque metri scarsi, quanto il proiettile cade. Il proiettile cade continuamente, e continuamente manca il suolo.

## La velocità di un'orbita circolare {#velocita}

Il ragionamento vale a qualsiasi distanza dal centro, con il campo che diminuisce salendo. Per un satellite di massa $m$ su un'orbita circolare di raggio $r$, l'attrazione del pianeta fornisce la forza centripeta necessaria al moto circolare:

$$ \frac{G M m}{r^2} = m\, \frac{v^2}{r} \quad\Longrightarrow\quad v = \sqrt{\frac{G M}{r}} . $$

La massa del satellite si semplifica: un sasso, una stazione orbitale e una nave, alla stessa distanza dal centro, girano alla stessa velocità. È ancora una volta l'uguaglianza fra massa inerziale e gravitazionale. Per il pianeta, $GM$ vale circa {{gm|2}} × 10¹⁴ m³/s², quasi lo stesso valore della Terra.

## Troppo piano, troppo forte {#velocita-diverse}

Dmitri chiede che cosa succeda se il cannone di Newton spara con una velocità diversa da quella giusta. Sigrid disegna sul vetro della cupola le traiettorie. Se il proiettile parte orizzontale ma un poco più piano della velocità circolare, cade più di quanto il suolo si abbassi: la sua traiettoria è un tratto di ellisse che scende verso il pianeta, e senza montagne di mezzo lo riporterebbe al punto di partenza dopo aver raggiunto, dalla parte opposta del pianeta, la distanza minima dal centro. Se è troppo lento, l'ellisse incontra la superficie e il proiettile si schianta. Se parte un poco più veloce della velocità circolare, si allontana dal suolo: descrive un'ellisse più grande, con il punto più vicino al pianeta nel punto di lancio e il più lontano dalla parte opposta. Aumentando ancora la velocità, l'ellisse si allunga sempre di più, finché, alla velocità di fuga, $\sqrt2$ volte quella circolare, l'orbita si apre e il proiettile non torna più. Il cerchio, osserva Sigrid, è soltanto il caso particolare di un'ellisse, e i moduli successivi studiano le altre.

## Il periodo {#periodo}

Il tempo di un giro è la circonferenza divisa per la velocità:

$$ T = \frac{2\pi r}{v} = 2\pi \sqrt{\frac{r^3}{G M}} . $$

Più l'orbita è alta, più il satellite è lento e più lungo il percorso: il periodo cresce rapidamente con il raggio. Per un'orbita radente alla superficie, ideale su un pianeta senz'aria e senza montagne, il periodo vale circa {{tr|0}} minuti. Dmitri compila con Sigrid una tabella:

| quota | velocità orbitale | periodo |
|---|---:|---:|
| 100 km | {{vh1|0}} m/s | {{th1|0}} min |
| 1000 km | {{vh2|0}} m/s | {{th2|0}} min |
| 10 000 km | {{vh3|0}} m/s | {{th3|1}} h |

La stazione orbitale della base gira a 100 km di quota, poco sopra le montagne più alte, e completa un giro in poco meno di un'ora e mezza.

## L'orbita che segue il giorno {#sincrona}

C'è una distanza alla quale il periodo dell'orbita è uguale alla durata del giorno del pianeta, {{dayH|1}} ore. Un satellite che giri lassù sopra l'equatore, nello stesso verso della rotazione, resta sempre sopra lo stesso punto della superficie: è un'orbita sincrona, l'equivalente dell'orbita geostazionaria della Terra. Dalla formula del periodo si ricava un raggio di circa {{rs|0}} km, cioè una quota di circa {{hs|0}} km, e una velocità di circa {{vs|0}} m/s. La base vi ha posto un satellite per le comunicazioni con l'altro emisfero: dalla base appare fermo nel cielo, e l'antenna che lo punta non deve mai muoversi.

## Le lune che cadono {#lune}

Le due lune del pianeta sono, anche loro, corpi in caduta continua. Adaeze Okafor, all'osservatorio delle eclissi, segue i loro moti ogni notte, e Dmitri le chiede perché la luna più vicina attraversi il cielo più in fretta. Adaeze gli mostra che la risposta è nella formula del periodo: la luna interna, più vicina al pianeta, si muove più veloce e percorre un'orbita più corta, e compie il giro in meno tempo. Il rapporto fra i periodi delle due lune e il rapporto fra i loro raggi orbitali rispettano la stessa relazione che vale per la stazione e per il satellite sincrono, il periodo proporzionale al raggio elevato a tre mezzi. Newton applicò proprio questo confronto alle lune di Giove, scoperte da Galileo, e trovò che obbedivano alla stessa legge dei pianeti attorno al Sole: un'altra prova che la gravitazione è la stessa ovunque.

## Che cosa si vede dalla base {#vista}

Dmitri annota anche ciò che vede. La stazione orbitale, a cento chilometri, compare all'orizzonte occidentale, attraversa il cielo in pochi minuti e scompare a oriente, perché gira nello stesso verso della rotazione del pianeta ma molto più in fretta. Senza aria, il cielo resta nero anche di giorno, e la stazione, illuminata dalla stella, si vede a qualsiasi ora purché non sia nell'ombra del pianeta. Il satellite sincrono, invece, sta immobile fra le costellazioni che gli scorrono dietro, come una stella che ha smesso di muoversi.

## Perché la stazione non cade {#cade}

Dmitri chiede perché, se la stazione cade continuamente, gli astronauti a bordo fluttuino. Sigrid risponde con la stessa idea: la stazione e tutto ciò che contiene cadono insieme, con la stessa accelerazione, e nessun oggetto preme su nulla. A 100 km di quota il campo del pianeta vale ancora circa il 97 per cento di quello del suolo. Gli astronauti sono in caduta libera, in un campo quasi intero: la loro assenza di peso è la prova che la gravità c'è e che agisce allo stesso modo su tutti.

## Il vantaggio del vuoto {#vuoto}

Sulla Terra le orbite più basse sono limitate dall'atmosfera: sotto i duecento chilometri l'aria residua frena i satelliti in poche settimane o pochi giorni, e anche la Stazione spaziale internazionale, a circa 400 km, deve riaccendere periodicamente i motori per non perdere quota. Sul pianeta senz'aria un satellite può restare in orbita a cento chilometri, o anche meno, per tempi lunghissimi, disturbato soltanto dalle irregolarità del campo del pianeta e dall'attrazione delle due lune. La colonia sfrutta questa possibilità con satelliti bassissimi, che fotografano la superficie con un dettaglio impossibile da quote più alte. Il limite, qui, lo pongono le montagne. Un'orbita radente ideale passerebbe a pochi metri dal suolo, ma le cime più alte del pianeta superano i dieci chilometri, e un satellite che volasse sotto di loro le incontrerebbe prima o poi lungo il giro. Per sicurezza, Sigrid non scende mai sotto i trenta chilometri. Sulla Luna della Terra, anch'essa senz'aria, le sonde hanno volato a pochi chilometri dalla superficie, ma le irregolarità del suo campo gravitazionale, dovute a masse dense nascoste sotto i mari lunari, ne hanno fatte cadere alcune: anche nel vuoto, un'orbita bassissima va sorvegliata.

## Che cosa portare con sé {#portare}

Un'orbita è una caduta continua: il satellite cade verso il pianeta, ma la sua velocità laterale gli fa mancare il suolo. La velocità di un'orbita circolare di raggio $r$ vale $\sqrt{GM/r}$ e non dipende dalla massa del satellite; il periodo vale $2\pi\sqrt{r^3/GM}$ e cresce con il raggio. Alla distanza in cui il periodo è uguale al giorno del pianeta, l'orbita sincrona tiene un satellite fermo sopra un punto dell'equatore. Il paragrafo del libro [«Un'orbita è una caduta continua»](unit:physics-13#s-4-6) svolge l'esempio di un'orbita bassa terrestre.

## Domande di controllo {#controllo}

::: esercizio La velocità radente della Terra [base]
Quanto vale la velocità di un'orbita radente alla superficie della Terra, con $g = 9{,}81$ m/s² e $R = 6371$ km?
>>> soluzione
$v = \sqrt{gR} = \sqrt{9{,}81 \times 6{,}371 \times 10^6} \approx 7{,}9$ km/s.
:::

::: esercizio Il raggio quadruplo [base]
Se il raggio di un'orbita circolare quadruplica, come cambiano la velocità e il periodo?
>>> soluzione
La velocità si dimezza, perché è proporzionale a $1/\sqrt r$; il periodo cresce di otto volte, perché è proporzionale a $r^{3/2}$.
:::

::: esercizio Il satellite pesante [medio]
Un satellite di 10 tonnellate e uno di 10 chilogrammi sono sulla stessa orbita circolare. Quale dei due va più veloce? Perché?
>>> soluzione
Vanno alla stessa velocità: l'attrazione è proporzionale alla massa del satellite, e così la forza necessaria per il moto circolare. La massa si semplifica.
:::
