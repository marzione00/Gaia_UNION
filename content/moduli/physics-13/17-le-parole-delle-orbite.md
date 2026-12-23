---
id: m17
titolo: Le parole delle orbite
sottotitolo: Ventisette termini della meccanica orbitale, dalla velocità orbitale all'inclinazione critica, ciascuno con il suo significato in questi moduli e con l'equivoco in cui si cade più spesso
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: orbita come caduta continua; velocità orbitale circolare; periodo orbitale; leggi di Keplero; terza legge di Keplero; energia di un'orbita circolare; energia di legame; velocità di fuga; orbite ellittiche, paraboliche e iperboliche; potenziale efficace; orbite basse; orbita sincrona; trasferimento di Hohmann; incontro in orbita; perturbazioni e problema dei tre corpi; punti di Lagrange
fonti: Libro della galassia, capitolo «Orbite circolari», dal paragrafo «Un'orbita è una caduta continua» al paragrafo «Perturbazioni, tre corpi e punti di Lagrange», e glossario
c-vo: sqrt(g*R*1000)/1000
c-ve: sqrt(2*g*R*1000)/1000
c-vs: sqrt(g*(R*1000)^2/(g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3))/1000
c-rs: (g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3)/1000
---
## Come sono ordinate le voci {#ordine}

Le voci seguono il cammino dei moduli di questo pianeta: l'orbita come caduta, le leggi di Keplero, l'energia e la forma delle orbite, poi le orbite che la colonia usa davvero, le manovre per cambiarle e le perturbazioni che le deformano. Ogni voce dà il significato del termine come è usato qui; quando c'è un equivoco ricorrente, una seconda frase lo segnala. Sigrid Holm le ha raccolte per i nuovi tecnici della torre di controllo, che le imparano prima di toccare un comando.

## La caduta {#caduta}

**Orbita.** Il percorso di un corpo che si muove sotto l'attrazione di un altro senza toccarlo. Un satellite in orbita cade di continuo verso il pianeta, e la sua velocità laterale lo porta sempre oltre l'orizzonte. *Equivoco comune:* pensare che in orbita la gravità sia assente; alla quota della stazione orbitale vale ancora quasi quanto al suolo.

**Assenza di peso.** La condizione di un corpo in caduta libera, che cade insieme a tutto ciò che lo circonda e quindi non preme su nessun appoggio. Gli astronauti della stazione orbitale fluttuano perché la stazione cade con loro.

**Velocità orbitale circolare.** La velocità $v = \sqrt{GM/r}$ che serve per percorrere un'orbita circolare di raggio $r$. Rasente alla superficie del pianeta varrebbe circa {{vo|2}} km/s. Diminuisce allontanandosi dal pianeta.

**Periodo orbitale.** Il tempo che un satellite impiega a compiere un giro completo. Per un'orbita circolare vale $T = 2\pi\sqrt{r^3/GM}$ e cresce con il raggio.

## Keplero {#keplero}

**Prima legge di Keplero.** Le orbite dei corpi legati sono ellissi, con il corpo centrale in uno dei due fuochi. Il cerchio è un'ellisse particolare, con i due fuochi coincidenti.

**Seconda legge di Keplero.** Il segmento che unisce il corpo centrale al satellite spazza aree uguali in tempi uguali. Esprime la conservazione del momento angolare: il satellite è più veloce al pericentro e più lento all'apocentro.

**Terza legge di Keplero.** Il quadrato del periodo è proporzionale al cubo del semiasse maggiore, con una costante che dipende soltanto dalla massa del corpo centrale: $T^2 = 4\pi^2 a^3/GM$. *Equivoco comune:* credere che un satellite più pesante, alla stessa distanza, giri più in fretta; la massa del satellite si semplifica.

**Semiasse maggiore.** La metà dell'asse più lungo di un'ellisse, uguale alla media fra la distanza minima e la distanza massima dal fuoco. Fissa il periodo e l'energia dell'orbita.

**Pericentro e apocentro.** Il punto dell'orbita più vicino al corpo centrale e quello più lontano. Per un'orbita attorno al Sole si dicono perielio e afelio, attorno alla Terra perigeo e apogeo.

**Eccentricità.** Il numero che misura quanto un'ellisse è allungata: zero per un cerchio, vicino a uno per un'ellisse molto stretta, uguale a uno per una parabola, maggiore di uno per un'iperbole.

## L'energia {#energia}

**Energia di un'orbita circolare.** La somma dell'energia cinetica e dell'energia potenziale gravitazionale di un satellite, $E = -GMm/(2r)$. È negativa, come per tutte le orbite legate, ed è uguale all'opposto dell'energia cinetica. *Equivoco comune:* concludere che un satellite più basso, più veloce, abbia più energia; ne ha meno, perché la sua energia potenziale è più negativa.

**Energia di legame.** L'energia che bisogna fornire a un satellite per liberarlo dal pianeta, uguale all'opposto della sua energia totale.

**Velocità di fuga.** La velocità minima con cui un corpo, lanciato da un punto, si allontana per sempre dal pianeta senza ulteriori spinte: $v_f = \sqrt{2GM/r}$, pari a $\sqrt 2$ volte la velocità orbitale circolare nello stesso punto. Dalla superficie del pianeta vale circa {{ve|1}} km/s, e la direzione del lancio è indifferente, purché la traiettoria eviti il suolo.

**Potenziale efficace.** La somma dell'energia potenziale gravitazionale e di un termine centrifugo, che dipende dal momento angolare. Il suo grafico, a energia fissata, mostra fra quali distanze un corpo può muoversi, e quindi se l'orbita è legata o aperta.

**Coniche.** Le curve che si ottengono tagliando un cono con un piano: cerchio, ellisse, parabola e iperbole. Sono le uniche traiettorie possibili per un corpo attratto da una forza inversamente proporzionale al quadrato della distanza. L'energia decide quale: negativa per le ellissi, nulla per la parabola, positiva per le iperboli.

## Le orbite della colonia {#colonia}

**Orbita bassa.** Un'orbita a poche centinaia di chilometri di quota, con un periodo di un'ora e mezza circa. Offre segnali forti e fotografie dettagliate, ma ogni satellite resta in vista per pochi minuti. Su un pianeta senz'aria, i detriti in orbita bassa vi restano per secoli.

**Orbita sincrona.** L'orbita circolare il cui periodo è uguale al periodo di rotazione del pianeta; per il pianeta della colonia ha un raggio di circa {{rs|0}} km. Se è equatoriale e percorsa nel verso della rotazione, il satellite resta fermo nel cielo, e l'orbita si dice stazionaria. *Equivoco comune:* pensare che un satellite sincrono sia fermo nello spazio; si muove a circa {{vs|1}} km/s, e resta sopra lo stesso punto perché il pianeta ruota con lo stesso periodo.

**Orbita molto ellittica.** Un'orbita con pericentro basso e apocentro alto, sulla quale un satellite trascorre quasi tutto il periodo lontano dal pianeta e sopra una stessa regione. Serve le regioni polari, che i satelliti sincroni vedono rasenti all'orizzonte.

**Inclinazione.** L'angolo fra il piano dell'orbita e il piano dell'equatore del pianeta. Un'orbita polare ha un'inclinazione di 90 gradi.

## Le manovre {#manovre}

**Trasferimento di Hohmann.** Il passaggio fra due orbite circolari complanari con due accensioni, una al pericentro e una all'apocentro di un'ellisse tangente a entrambe. È il trasferimento più economico in propellente fra orbite di raggi non troppo diversi.

**Incontro in orbita.** La manovra con cui due veicoli si portano nello stesso punto con la stessa velocità. *Equivoco comune:* accelerare verso il bersaglio che precede; l'accensione alza l'orbita, allunga il periodo e fa restare indietro. Per raggiungere chi precede si frena, scendendo su un'orbita più bassa e più veloce.

**Delta-v.** La somma delle variazioni di velocità che una missione richiede, indipendente dalla massa del veicolo. È la moneta della navigazione spaziale, perché fissa la quantità di propellente attraverso l'equazione del razzo.

## Le perturbazioni {#perturbazioni}

**Perturbazione.** Ogni forza che si aggiunge all'attrazione di un pianeta perfettamente sferico: lo schiacciamento del pianeta, le lune, la stella, la pressione della luce. Deforma lentamente un'orbita di Keplero.

**Problema dei tre corpi.** Il moto di tre corpi che si attraggono a vicenda. Manca di una soluzione generale in forma chiusa, e alcune sue traiettorie sono caotiche: un piccolo errore nelle condizioni iniziali cresce fino a cambiare del tutto il risultato.

**Punti di Lagrange.** Le cinque posizioni in cui un corpo piccolo resta fermo rispetto a due corpi grandi che girano l'uno attorno all'altro. Tre sono instabili; due, ai vertici di triangoli equilateri, sono stabili se il rapporto fra le masse supera circa venticinque.

**Sfera di Hill.** La regione attorno a un pianeta in cui la sua attrazione prevale, per un satellite, su quella della stella. Le orbite stabili stanno entro circa metà del suo raggio.

**Inclinazione critica.** L'inclinazione, circa 63,4 gradi, alla quale lo schiacciamento del pianeta lascia ferma l'ellisse nel suo piano, in modo che l'apocentro resti alla stessa latitudine.

## Per verificare le voci {#verifica}

::: esercizio Tre parole per un'orbita [base]
Un satellite ha un'energia totale negativa, un pericentro a 300 km di quota e un apocentro a 3000 km. Quale tipo di conica percorre, e quale grandezza dell'orbita fissa il suo periodo?
>>> soluzione
Un'ellisse, perché l'energia negativa indica un'orbita legata e le due distanze diverse escludono il cerchio. Il periodo è fissato dal semiasse maggiore, la media fra le due distanze dal centro del pianeta.
:::

::: esercizio Fuga e orbita [base]
Perché la velocità di fuga da un punto è sempre maggiore della velocità orbitale circolare nello stesso punto, e di quanto?
>>> soluzione
Perché un satellite in orbita circolare è legato, con energia totale negativa, mentre per sfuggire serve un'energia totale almeno nulla. Il rapporto fra le due velocità vale $\sqrt 2$, circa 1,41.
:::
