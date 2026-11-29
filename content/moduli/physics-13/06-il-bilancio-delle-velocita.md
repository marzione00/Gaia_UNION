---
id: m06
titolo: Il bilancio delle velocità
sottotitolo: Una stima, fatta alla stazione di sorveglianza della base, di quanta velocità costa ogni viaggio attorno al pianeta, dal suolo all'orbita bassa, dall'orbita bassa a quella sincrona e da lì verso lo spazio, e di quanto propellente richieda ciascun tratto
tipo: stima
livello: applica
minuti: 40
luogo: sito:stazione
concetti: velocità orbitale circolare; trasferimento di Hohmann; orbita sincrona; velocità di fuga; energia di un'orbita circolare; orbite basse
fonti: Libro della galassia, capitolo «Orbite circolari», paragrafi «Energia delle orbite e velocità di fuga» e «Satelliti artificiali e missioni spaziali»; H. D. Curtis, Orbital Mechanics for Engineering Students (Butterworth-Heinemann, 2014), capitoli 6 e 11
c-v1: sqrt(g*(R*1000)^2/((R+100)*1000))
c-rs: (g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3)/1000
c-d1: sqrt(g*(R*1000)^2*(2/((R+100)*1000)-2/((R+100)*1000+(g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3))))-sqrt(g*(R*1000)^2/((R+100)*1000))
c-d2: sqrt(g*(R*1000)^2/((g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3)))-sqrt(g*(R*1000)^2*(2/((g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3))-2/((R+100)*1000+(g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3))))
c-de: (sqrt(2)-1)*sqrt(g*(R*1000)^2/((R+100)*1000))
c-th: pi*sqrt((((R+100)*1000+(g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3))/2)^3/(g*(R*1000)^2))/3600
c-vl: sqrt(g*(R*1000)^2/((R+100)*1000))/1000
---
## La lavagna della stazione {#lavagna}

La stazione di sorveglianza, su un'altura a ovest di {{colonia}}, segue con le sue antenne tutti i veicoli che girano attorno al pianeta, e conserva il registro dei loro consumi. Sigrid Holm vi tiene una lavagna su cui ha scritto il prezzo di ogni viaggio, misurato in velocità invece che in denaro: quanto deve cambiare la velocità di un veicolo, sommando tutte le accensioni dei motori, per andare da un'orbita all'altra. Gli ingegneri chiamano questa grandezza delta-v. Dmitri Volkov le chiede di spiegargli i numeri, e lei gli propone di rifarli insieme, con stime arrotondate.

## Dal suolo all'orbita bassa {#salita}

Il primo tratto è la salita dal suolo a un'orbita circolare a 100 km. La velocità dell'orbita vale circa {{v1|0}} m/s. Un razzo deve fornirla quasi tutta, togliendo il piccolo aiuto della rotazione del pianeta, qualche centinaio di metri al secondo all'equatore; deve inoltre pagare la perdita di gravità, la parte di spinta spesa per sostenersi contro il peso durante la salita, che Sigrid stima in qualche centinaio di metri al secondo per una salita rapida. Sul pianeta senz'aria non c'è resistenza aerodinamica, e il razzo può inclinarsi subito verso l'orizzontale. Il conto dà circa 8,2 km/s. Sulla Terra lo stesso tratto ne costa più di nove, perché l'aria impone di salire prima in verticale e frena il razzo nei primi chilometri.

## Dall'orbita bassa all'orbita sincrona {#hohmann}

Il secondo tratto porta un satellite dall'orbita bassa all'orbita sincrona, a circa {{rs|0}} km dal centro. Il modo più economico, scoperto dall'ingegnere tedesco Walter Hohmann nel 1925, usa due accensioni. La prima, nell'orbita bassa, aumenta la velocità quanto basta a trasformare il cerchio in un'ellisse con il pericentro nell'orbita bassa e l'apocentro in quella sincrona: circa {{d1|0}} m/s. Il satellite risale l'ellisse in circa {{th|1}} ore, rallentando, e arriva all'apocentro troppo lento per restare sull'orbita sincrona. La seconda accensione, all'apocentro, gli dà la velocità mancante: circa {{d2|0}} m/s. In tutto, circa quattro chilometri al secondo.

Dmitri nota che le due accensioni avvengono nei punti in cui l'ellisse tocca l'orbita di partenza e quella di arrivo, dove il veicolo si muove tangente a entrambe: lì ogni metro al secondo serve interamente ad allungare o ad arrotondare l'orbita, senza sprechi per cambiare direzione. Sigrid aggiunge un principio che i pianificatori delle missioni usano ovunque: un'accensione rende di più dove il veicolo va più veloce, perché lì la stessa variazione di velocità cambia di più l'energia cinetica.

## Dall'orbita bassa allo spazio {#fuga}

Il terzo tratto è la fuga. Da un'orbita circolare, basta portare la velocità al valore $\sqrt2$ volte quello circolare, con un aumento di circa {{de|0}} m/s. Sigrid fa notare che sfuggire al pianeta dall'orbita bassa costa meno che raggiungere l'orbita sincrona: per andare via del tutto basta una sola accensione, mentre per fermarsi a un'orbita alta servono due accensioni e la seconda non è gratis.

## Il propellente {#propellente}

Il delta-v si trasforma in propellente con l'equazione del razzo, studiata sul pianeta dei moli e dei carrelli: la massa iniziale di un razzo sta alla massa finale come l'esponenziale del rapporto fra il delta-v e la velocità di scarico dei gas. Con i motori della base, che scaricano a circa 3,5 km/s, i numeri sono severi. Per gli 8,2 km/s della salita, la massa al decollo deve essere circa dieci volte quella che arriva in orbita: nove decimi del razzo sono propellente. Per salire e poi raggiungere l'orbita sincrona, circa 12 km/s in tutto, il rapporto sale a circa trenta. Per questo i satelliti destinati all'orbita sincrona vengono lanciati da un razzo a più stadi, e il trasferimento finale è affidato a un piccolo stadio separato.

## Il vantaggio del lanciatore {#lanciatore}

Sigrid conclude con il vantaggio della colonia. Il lanciatore elettromagnetico dell'avamposto fornisce alle capsule quasi tutta la velocità della salita con l'elettricità, senza propellente, e i veicoli che partono così devono pagare con il razzo soltanto le accensioni successive. Sulla Terra un lanciatore simile non è praticabile, perché un proiettile a otto chilometri al secondo nell'aria densa del suolo brucerebbe in pochi istanti; sul pianeta senz'aria è la scelta più economica.

## Il conto della discesa {#discesa}

Dmitri chiede che cosa costi tornare. Sulla Terra la risposta è quasi gratuita in propellente: una capsula che rientra dall'orbita bassa si frena nell'atmosfera, e lo scudo termico trasforma in calore quasi tutta la sua energia cinetica. Il motore serve soltanto per la piccola accensione che abbassa il perigeo fino agli strati più densi dell'aria.

Il pianeta della colonia è privo di atmosfera, e la discesa costa quanto la salita. Una capsula che lascia la stazione orbitale deve annullare con i motori quasi tutta la velocità orbitale, circa {{vl|2}} km/s, più la perdita di gravità della discesa frenata, che dipende dalla spinta: con motori potenti, che frenano in pochi minuti, la perdita è piccola; con motori deboli, che frenano a lungo mentre il veicolo cade, cresce. Sulla Luna, anch'essa priva d'aria, i moduli di discesa del programma Apollo affrontavano lo stesso problema, su scala più piccola: dovevano annullare più di un chilometro e mezzo al secondo di velocità orbitale prima di posarsi.

Per la colonia la conseguenza è pratica: ogni capsula che scende porta con sé il propellente per l'atterraggio, e l'equazione del razzo moltiplica la massa al decollo. Il lanciatore elettromagnetico aiuta soltanto in salita. Una capsula che deve compiere il viaggio di andata e ritorno, con circa otto chilometri al secondo in salita e altrettanti in discesa, è un problema molto più difficile di uno dei due viaggi da solo, ed è per questo che la base preferisce lasciare in orbita la navetta e far scendere soltanto capsule leggere.

## Le incertezze {#incertezze}

Le stime della lavagna ignorano molte cose: le perdite reali delle salite, che dipendono dal profilo e dalla spinta dei motori; le correzioni di rotta; i cambi di piano, se l'orbita di partenza e quella di arrivo non stanno sullo stesso piano, che possono costare chilometri al secondo; le perturbazioni delle lune. L'ordine di grandezza, però, è affidabile: otto chilometri al secondo per l'orbita bassa, quattro in più per la sincrona, tre in più per la fuga. Dmitri copia la lavagna nel quaderno.

## Domande di controllo {#controllo}

::: esercizio La fuga dall'orbita bassa [base]
Perché per sfuggire al pianeta dall'orbita bassa basta aumentare la velocità del 41 per cento circa?
>>> soluzione
Perché la velocità di fuga a una certa distanza è $\sqrt2$ volte la velocità circolare alla stessa distanza, e $\sqrt2 \approx 1{,}41$.
:::

::: esercizio Il rapporto delle masse [medio]
Un razzo con velocità di scarico di 3,5 km/s deve fornire 4 km/s di delta-v. Quale frazione della sua massa iniziale è propellente?
>>> soluzione
$m_0/m_f = e^{4/3{,}5} \approx 3{,}1$: circa i due terzi della massa iniziale sono propellente.
:::

::: esercizio Il tempo del trasferimento [medio]
Perché il trasferimento di Hohmann dall'orbita bassa a quella sincrona dura metà del periodo dell'ellisse di trasferimento?
>>> soluzione
Perché il satellite percorre soltanto metà dell'ellisse, dal pericentro all'apocentro, dove avviene la seconda accensione.
:::
