---
id: m15
titolo: Pianeti dentro l'atomo
sottotitolo: Davanti ai cristalli che cambiano colore sotto la lampada, l'astronoma e lo studente seguono il percorso che portò i fisici del Novecento a immaginare l'atomo come un sistema planetario, e il punto in cui l'analogia con le orbite si ruppe
tipo: ponte
livello: approfondisci
minuti: 35
luogo: raro:cristalli
concetti: leggi di Keplero; velocità orbitale circolare; energia di un'orbita circolare; energia di legame; periodo orbitale; orbite ellittiche, paraboliche e iperboliche
fonti: Libro della galassia, capitolo «Orbite circolari», paragrafi «Le tre leggi di Keplero» e «Energia delle orbite e velocità di fuga»; E. Rutherford, «The Scattering of α and β Particles by Matter and the Structure of the Atom», Philosophical Magazine 21 (1911); N. Bohr, «On the Constitution of Atoms and Molecules», Philosophical Magazine 26 (1913)
c-vs: sqrt(g*(R*1000)^2/((R+100)*1000))/1000
c-ts: 2*pi*sqrt(((R+100)*1000)^3/(g*(R*1000)^2))/60
c-eb: g*(R*1000)^2/(2*(R+100)*1000)/1e6
c-rr: round(2.393e12/(g*(R*1000)^2/(2*(R+100)*1000))/1000)*1000
---
## I cristalli {#cristalli}

I cristalli di Terfen, a due ore di cammino da {{colonia}}, sono colonne di gesso trasparente lunghe parecchi metri, affiorate quando l'erosione ha aperto la cavità in cui erano cresciuti. Alla luce della stella sono quasi incolori; sotto la lampada ultravioletta che Adaeze Okafor porta con sé, alcune zone si accendono di una luce tenue, bianca e azzurrina. Dmitri Volkov chiede da dove venga quella luce, e Adaeze risponde che viene da tracce di altre sostanze intrappolate nel gesso durante la crescita: i loro elettroni assorbono la luce invisibile e ne riemettono una parte a energie più basse, visibili. Poi aggiunge che la storia di come i fisici capirono quegli elettroni comincia con le orbite dei pianeti.

## Un sistema solare in miniatura {#miniatura}

Nel 1911 Ernest Rutherford pubblicò l'interpretazione di un esperimento condotto nel suo laboratorio di Manchester da Hans Geiger ed Ernest Marsden. Un fascio di particelle alfa, sparato contro una lamina d'oro sottilissima, la attraversava quasi senza deviazioni, ma una particella su molte migliaia tornava indietro. Rutherford concluse che quasi tutta la massa dell'atomo è concentrata in un nucleo minuscolo, carico positivamente, attorno al quale girano gli elettroni. Le traiettorie delle particelle deviate erano iperboli, come quelle di una cometa che passa vicino al Sole e si allontana per sempre: la forza elettrica fra il nucleo e la particella, come la gravità, diminuisce con il quadrato della distanza, e le orbite possibili sono le stesse coniche di Keplero.

L'analogia era profonda. Per un elettrone attorno a un nucleo valgono le stesse equazioni di un satellite attorno a un pianeta, con la costante di Coulomb e le cariche al posto di $G$ e delle masse. L'elettrone dell'idrogeno, in questo modello, percorre un'orbita circolare di circa 0,053 nanometri di raggio a circa 2200 km/s, e compie un giro in circa $1{,}5 \times 10^{-16}$ secondi. La stazione orbitale della base, a confronto, gira a {{vs|2}} km/s e compie un giro in {{ts|0}} minuti.

Anche l'energia segue le stesse regole. Un satellite in orbita circolare ha un'energia totale negativa, pari a metà dell'energia potenziale, e per liberarlo bisogna fornirgli un'energia di legame uguale all'opposto dell'energia totale: per la stazione orbitale, circa {{eb|1}} megajoule per chilogrammo. Per l'elettrone dell'idrogeno l'energia di legame è di 13,6 elettronvolt, che riferiti alla sua massa diventano circa $2{,}4 \times 10^{12}$ joule per chilogrammo: per ogni chilogrammo, l'elettrone è legato al protone circa {{rr|0}} volte più strettamente di quanto la stazione sia legata al pianeta.

## Il difetto del modello {#difetto}

Il modello planetario aveva un difetto, noto già ai suoi autori. Una carica elettrica che percorre un'orbita circolare è accelerata verso il centro, e secondo l'elettromagnetismo una carica accelerata irraggia onde elettromagnetiche. L'elettrone, irraggiando, perde energia; perdendo energia, scende su orbite sempre più strette, e il calcolo mostra che dovrebbe cadere sul nucleo in circa un centomiliardesimo di secondo. Se il modello fosse corretto, la materia sarebbe instabile. Un satellite in orbita attorno a un pianeta irraggia anch'esso, onde gravitazionali, ma con una potenza così piccola che la stazione della base impiegherebbe un tempo enormemente più lungo dell'età dell'universo per cadere per questa ragione.

C'era un secondo problema. Gli atomi di un elemento emettono e assorbono luce soltanto a certi colori, le righe spettrali, sempre gli stessi. Un sistema planetario ammette orbite di qualsiasi raggio e di qualsiasi energia, e un elettrone che cade a spirale dovrebbe emettere una gamma continua di colori, come un arcobaleno.

## Le orbite permesse {#bohr}

Nel 1913 Niels Bohr propose una soluzione audace. Postulò che l'elettrone possa percorrere soltanto alcune orbite, quelle il cui momento angolare è un multiplo intero di una costante, la costante di Planck divisa per $2\pi$, e che su quelle orbite non irraggi. La luce viene emessa soltanto quando l'elettrone salta da un'orbita permessa a una più bassa, e l'energia della luce è la differenza fra le energie delle due orbite. Con queste regole, che contraddicevano l'elettromagnetismo senza giustificarlo, Bohr ricavò le righe dello spettro dell'idrogeno con una precisione sorprendente.

La luce azzurrina dei cristalli di Terfen è un'eco di quella idea: gli elettroni delle impurità intrappolate nel gesso assorbono l'ultravioletto saltando a un livello di energia più alto, scendono in parte senza emettere luce e infine tornano al livello di partenza emettendo un fotone di energia minore, quindi visibile. Le impurità dei cristalli sono atomi e molecole molto più complicati dell'idrogeno, e il calcolo dei loro livelli richiede la teoria completa; il principio, però, è quello di Bohr.

## Dove l'analogia si rompe {#rottura}

Il modello di Bohr fu il primo passo, e durò poco più di un decennio. Arnold Sommerfeld aggiunse orbite ellittiche, come quelle dei pianeti, e ottenne nuove righe spettrali. Ma fra il 1925 e il 1926 Werner Heisenberg ed Erwin Schrödinger costruirono la meccanica quantistica, in cui l'elettrone ha posizione e velocità indeterminate e la sua orbita si sostituisce con una nuvola di probabilità, l'orbitale. Le orbite planetarie sparirono dall'atomo.

Restò, però, una traccia sorprendente del problema di Keplero. Nel 1926 Wolfgang Pauli ricavò lo spettro dell'idrogeno con la nuova meccanica quantistica usando una grandezza che si conserva soltanto per le forze inversamente proporzionali al quadrato della distanza: il vettore di Laplace-Runge-Lenz, che in meccanica celeste punta verso il pericentro e resta fisso perché le orbite di Keplero si chiudono su sé stesse. La simmetria che tiene ferme le ellissi dei pianeti è la stessa che rende uguali le energie di orbitali di forma diversa nell'atomo di idrogeno.

## Perché la gravità resta fuori dall'atomo {#fuori}

Fra un protone e un elettrone agiscono sia l'attrazione elettrica sia quella gravitazionale, ed entrambe diminuiscono con il quadrato della distanza. Il loro rapporto, quindi, è lo stesso a qualunque distanza, e vale circa $2 \times 10^{39}$. La gravità, nell'atomo, è del tutto trascurabile. Ai pianeti la situazione si rovescia, perché la materia è quasi perfettamente neutra: le cariche positive e negative si compensano, le forze elettriche si annullano, e resta soltanto la gravità, che si somma sempre. Adaeze spegne la lampada, e i cristalli tornano trasparenti.

## Domande di controllo {#controllo}

::: esercizio La stessa legge, due scale [base]
Quale proprietà comune della forza elettrica e della forza di gravità fa sì che le traiettorie delle particelle alfa e quelle delle comete abbiano la stessa forma?
>>> soluzione
Entrambe le forze sono centrali e inversamente proporzionali al quadrato della distanza, e una forza di questo tipo produce traiettorie a forma di conica: ellissi, parabole e iperboli.
:::

::: esercizio Un atomo gravitazionale [avanzato]
Se un elettrone e un protone fossero legati soltanto dalla gravità, il raggio della prima orbita di Bohr sarebbe più grande di quello reale dello stesso fattore per cui la forza elettrica supera quella gravitazionale. Stima quel raggio e confrontalo con il raggio dell'universo osservabile, circa $4 \times 10^{26}$ m.
>>> soluzione
Il raggio di Bohr è inversamente proporzionale all'intensità della forza: $0{,}53 \times 10^{-10} \times 2{,}3 \times 10^{39} \approx 1{,}2 \times 10^{29}$ m, quasi trecento volte il raggio dell'universo osservabile.
:::
