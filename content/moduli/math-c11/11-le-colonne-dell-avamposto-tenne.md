---
id: m11
titolo: Le colonne dell'avamposto Tenne
sottotitolo: All'avamposto che studia le antiche colate di basalto, un dialogo sulle colonne a sezione poligonale: l'angolo interno di un poligono regolare, i soli tre poligoni regolari che ricoprono il piano, l'area con l'apotema, l'esagono che a parità di area ha il perimetro minore, e le colonne reali, che di lati ne hanno da quattro a otto
tipo: dialogo
livello: approfondisci
minuti: 35
luogo: sito:avamposto
concetti: aree dei poligoni; somma degli angoli di un triangolo; classificazione dei triangoli; circonferenza e cerchio; dati sufficienti e costruzioni ausiliarie
fonti: Matematica di base, dispensa del corso, capitolo «Geometria elementare», paragrafi «Triangoli: esistenza e classificazione» e «Aree: ricondurre a forme conosciute»; Thomas C. Hales, The honeycomb conjecture, Discrete and Computational Geometry, volume 25, 2001; il conteggio delle colonne è di fantasia e il dialogo è di fantasia
---
## La scena {#scena}

L'Excubitorium Tenne sorge a 1,9 km dalla base di {{colonia}}, sul margine di un'antica colata di basalto. Otto ricercatori vi studiano le colate, e il loro sito di lavoro preferito è una parete dove la lava, raffreddandosi, si è spaccata in colonne verticali a sezione poligonale, accostate come le celle di un alveare. Ottorino Pagliarini deve scegliere la forma delle piastrelle per il pavimento del nuovo modulo della scuola, e ha chiesto di vedere le colonne. Lo accompagnano Ersilia Mancuso e Damiano Casadei. Sotto la parete, nella luce radente, comincia una conversazione.

## Il dialogo {#dialogo}

**Damiano.** Le sezioni sono quasi tutte esagoni. Perché proprio sei lati?

**Ersilia.** Cominciamo da una domanda più semplice. Quanto misura l'angolo interno di un esagono regolare?

**Damiano.** Dal centro posso dividerlo in sei triangoli. Gli angoli al centro sommano a $360°$, quindi ciascuno vale $60°$, e i triangoli sono equilateri. L'angolo interno dell'esagono è fatto da due angoli di $60°$: $120°$.

**Ersilia.** E per un poligono regolare di $n$ lati?

**Damiano.** Lo divido in $n-2$ triangoli tracciando le diagonali da un vertice. La somma degli angoli interni è $(n-2)\cdot180°$, e ciascun angolo vale $(n-2)\cdot180°/n$. Per il triangolo $60°$, per il quadrato $90°$, per il pentagono $108°$, per l'esagono $120°$.

**Ottorino.** Per le piastrelle mi serve una forma che ricopra il pavimento senza buchi e senza sovrapposizioni, con piastrelle tutte uguali e regolari.

**Ersilia.** Allora attorno a ogni vertice gli angoli delle piastrelle devono sommare a $360°$. Quanti angoli di ciascun tipo ci stanno?

**Damiano.** Sei triangoli, quattro quadrati, tre esagoni. Con il pentagono, $360/108$ fa circa 3,33: tre pentagoni lasciano un buco di $36°$, quattro si sovrappongono. Dal settimo lato in su l'angolo supera i $120°$, e due angoli sommano a meno di $360°$ mentre tre li superano.

**Ersilia.** Quindi soltanto tre poligoni regolari ricoprono il piano da soli: il triangolo, il quadrato e l'esagono. Era già noto ai Greci.

**Ottorino.** Fra i tre, quale conviene? Le fughe fra le piastrelle vanno sigillate, e il sigillante costa a metro lineare.

**Ersilia.** Allora a parità di area di ogni piastrella conviene la forma con il perimetro minore. Damiano, calcola il perimetro di ciascuna forma per una piastrella di un metro quadrato.

**Damiano.** Il quadrato ha lato 1 m e perimetro 4 m. Il triangolo equilatero di lato $l$ ha area $\tfrac{\sqrt3}4l^2$: per un metro quadrato $l\approx1{,}52$ m, e il perimetro è circa 4,56 m. L'esagono è fatto di sei triangoli equilateri di lato $l$, con area $\tfrac{3\sqrt3}{2}l^2$: per un metro quadrato $l\approx0{,}62$ m, e il perimetro è circa 3,72 m.

**Ersilia.** L'esagono vince, con il sette per cento in meno del quadrato. Ogni fuga è condivisa fra due piastrelle, quindi la lunghezza totale delle fughe è metà della somma dei perimetri, ma il confronto resta lo stesso.

**Ottorino.** E una forma qualsiasi, anche irregolare, potrebbe fare meglio dell'esagono?

**Ersilia.** È una domanda antica. Già Pappo di Alessandria, nel IV secolo, lodava le api per aver scelto l'esagono. La risposta completa è recente: nel 1999 Thomas Hales ha dimostrato che, fra tutti i modi di dividere il piano in celle della stessa area, la rete di esagoni regolari è quella con la lunghezza totale dei bordi minore, anche ammettendo bordi curvi.

**Damiano.** Ma la lava ignora i perimetri.

**Ersilia.** Infatti, eppure il risultato si somiglia. Quando la colata si raffredda, il basalto si contrae, e la superficie si riempie di fratture che liberano la tensione. Le fratture tendono a incontrarsi a tre a tre, con angoli che, man mano che la frattura procede verso l'interno della colata, si avvicinano a $120°$. Una rete di nodi a tre vie con angoli di $120°$ è proprio la rete degli esagoni.

**Ottorino.** Quanto è grande una colonna?

**Damiano.** Questa ha i lati di circa 30 cm. L'esagono regolare si divide in sei triangoli equilateri con l'altezza uguale all'apotema, $a=l\sqrt3/2\approx0{,}26$ m. L'area è perimetro per apotema diviso due: $1{,}80\cdot0{,}26/2\approx0{,}234$ m².

**Ersilia.** Prima di generalizzare, contiamo. Prendiamo venti colonne a caso sulla parete e contiamo i lati.

**Damiano.** Dodici esagoni, quattro pentagoni, tre ettagoni e un quadrilatero. La media è $(12\cdot6+4\cdot5+3\cdot7+1\cdot4)/20=117/20=5{,}85$ lati.

**Ersilia.** Vicina a sei, come si osserva anche sulla Terra: nella Giant's Causeway, in Irlanda del Nord, circa quarantamila colonne di basalto sono in maggioranza esagonali, ma molte hanno da quattro a otto lati. Le colonne reali sono poligoni irregolari, e l'esagono regolare è il modello verso cui tendono.

**Ottorino.** Allora per le piastrelle scelgo esagoni. Ma al bordo del pavimento, che è un rettangolo, dovrò tagliarli.

**Ersilia.** Ed è per questo che quasi tutti i pavimenti umani sono fatti di quadrati e rettangoli: si adattano alle pareti dritte. Anche la scelta delle piastrelle dipende da quali dati contano: il sigillante favorisce gli esagoni, i tagli al bordo favoriscono i quadrati.

**Ottorino.** Conterò i metri di fuga e i tagli, e deciderò sui numeri.

## Il conto delle piastrelle {#conto}

Tornato alla colonia, Ottorino fa il conto per il pavimento della scuola, un rettangolo di 6 m per 8 m, cioè 48 m². Con esagoni regolari di lato 20 cm, ciascuna piastrella ha area $\tfrac{3\sqrt3}{2}\cdot0{,}2^2\approx0{,}104$ m², e ne servono circa 462, più quelle da tagliare lungo i bordi. Ogni piastrella ha un perimetro di 1,2 m, e ogni fuga è condivisa da due piastrelle: le fughe interne misurano in tutto circa $462\cdot0{,}6\approx277$ m. Con piastrelle quadrate della stessa area, di lato circa 32,2 cm, le fughe misurerebbero circa 298 m, il sette per cento in più; con quadrati di 40 cm, che stanno un numero intero di volte sia nei 6 m sia negli 8 m, i tagli lungo le pareti sparirebbero del tutto. Ottorino annota entrambi i numeri e rinvia la scelta al consiglio della scuola.

## Che cosa resta {#bilancio}

L'angolo interno di un poligono regolare di $n$ lati è $(n-2)\cdot180°/n$, ricavato dividendo il poligono in triangoli. Soltanto triangoli, quadrati ed esagoni regolari ricoprono il piano da soli, perché soltanto i loro angoli dividono esattamente $360°$. L'area di un poligono regolare è il perimetro per l'apotema diviso due. A parità di area l'esagono ha il perimetro minore fra le tre forme, e la rete di esagoni divide il piano con la minima lunghezza di bordi. Le colonne di basalto approssimano questa rete con poligoni irregolari, la cui media di lati è vicina a sei. La scelta di una forma dipende dai costi che si vogliono ridurre.

## Domande di controllo {#controllo}

::: esercizio L'angolo dell'ottagono [avanzato]
Calcola l'angolo interno di un ottagono regolare. Ottagoni regolari e quadrati possono ricoprire insieme il piano?
>>> soluzione
$(8-2)\cdot180°/8=135°$. Attorno a un vertice due ottagoni e un quadrato danno $135°+135°+90°=360°$: la combinazione ricopre il piano, come in molti pavimenti.
:::

::: esercizio Un esagono di area data [avanzato]
Una colonna esagonale regolare ha una sezione di 0,50 m². Quanto misurano il lato e il perimetro?
>>> soluzione
$\tfrac{3\sqrt3}2l^2=0{,}50$ dà $l^2\approx0{,}192$ e $l\approx0{,}44$ m; perimetro circa 2,63 m.
:::

::: esercizio Raggio e apotema [avanzato]
In un esagono regolare inscritto in una circonferenza di raggio $R$, quanto misurano il lato e l'apotema? Verifica con le formule $l=2R\sin(\pi/n)$ e $a=R\cos(\pi/n)$.
>>> soluzione
I sei triangoli sono equilateri, quindi $l=R$ e $a=R\sqrt3/2$. Con $n=6$: $2R\sin30°=R$ e $R\cos30°=R\sqrt3/2$.
:::

::: esercizio Piastrelle triangolari [avanzato]
Quante piastrelle a triangolo equilatero di lato 20 cm servono per un pavimento di 48 m², trascurando i tagli? Quanti metri di fuga richiedono, contando una volta sola ogni lato condiviso?
>>> soluzione
Area di una piastrella $\tfrac{\sqrt3}4\cdot0{,}04\approx0{,}0173$ m²: circa 2770 piastrelle. Ogni piastrella ha perimetro 0,6 m, e le fughe misurano circa $2770\cdot0{,}3\approx831$ m, tre volte quelle degli esagoni di lato 20 cm, che però sono sei volte più grandi.
:::
