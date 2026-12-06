---
id: m05
titolo: Triangoli su un globo della miniera Camar
sottotitolo: Laboratorio su un globo di vetro soffiato con la silice della miniera, sul quale si tracciano triangoli lungo cerchi massimi e se ne misurano gli angoli; l'eccesso angolare e l'area secondo Girard, il confronto con le aree note, il peso degli errori di misura nei triangoli piccoli e il conteggio di vertici, spigoli e facce di una lampada geodetica
tipo: laboratorio
livello: applica
minuti: 45
luogo: sito:miniera
concetti: geometria sferica e formula di Girard; formula di Eulero e caratteristica
fonti: Matematica di base, dispensa del corso, argomento avanzato P06 «Geometrie, trasformazioni e simmetrie», paragrafi «Triangoli che abitano una sfera», «Contare le lune per misurare un triangolo» e «Dagli angoli al numero delle facce»; il globo, la lampada e le misure sono di fantasia
---
## Vetro dalla miniera {#vetro}

Nella miniera Camar nove persone estraggono silicati per il vetro e per i semiconduttori della colonia {{colonia}}, che un rover porta in città, a 1,7 chilometri. Con una gravità di 0,71 volte quella terrestre i carichi pesano meno che sulla Terra, e i nastri trasportatori sono più leggeri. Nel laboratorio della miniera si provano i vetri prodotti dalla fornace della colonia, e Tarquinio Benincasa, che dirige la miniera, ha messo a disposizione della classe di Domitilla Ciampolini un globo di vetro soffiato, una sfera cava con un raggio di 15 centimetri, e una lampada geodetica fatta di lastrine triangolari.

L'obiettivo del laboratorio è verificare con le mani la formula di Girard: l'area di un triangolo tracciato su una sfera di raggio $R$ con archi di cerchio massimo è $R^2(\alpha+\beta+\gamma-\pi)$, con gli angoli in radianti. Sul globo $R^2=225$ centimetri quadrati.

## Il materiale e il metodo {#metodo}

Per tracciare un arco di cerchio massimo la classe usa un elastico teso fra due punti del globo: l'elastico si dispone lungo il percorso più breve sulla superficie, che è proprio un arco di cerchio massimo. Gli angoli nei vertici si misurano con un goniometro flessibile appoggiato alla superficie, fra le tangenti ai due archi. Ogni angolo si misura due volte, da due studenti diversi, e l'incertezza stimata è di un grado.

Gisella Frassinelli traccia per primi due triangoli di area nota. Il primo ha un vertice nel «polo» del globo, segnato da un punto di vernice, e due sull'«equatore», a un quarto di giro l'uno dall'altro: è un ottante, un ottavo della sfera, con area $4\pi R^2/8=\pi R^2/2\approx353$ centimetri quadrati. Il secondo ha ancora un vertice nel polo e due sull'equatore, distanti un sesto di giro: occupa metà di uno spicchio di 60 gradi, e la sua area è $R^2\cdot\pi/3\approx236$ centimetri quadrati. Poi traccia un triangolo libero, con i vertici scelti a caso, e un triangolo piccolo, con lati di circa 3 centimetri.

## Le misure {#misure}

La classe raccoglie gli angoli in una tabella e calcola l'area con la formula di Girard, convertendo l'eccesso da gradi in radianti.

| triangolo | angoli misurati (gradi) | somma | eccesso (rad) | area di Girard (cm²) | area attesa (cm²) |
|---|---|---|---|---|---|
| ottante | 90, 91, 90 | 271 | 1,588 | 357 | 353 |
| mezzo spicchio | 59, 90, 91 | 240 | 1,047 | 236 | 236 |
| libero | 101, 74, 66 | 241 | 1,065 | 240 | non nota |
| piccolo | 61, 60, 61 | 182 | 0,035 | 8 | circa 4 |

Per l'ottante l'area calcolata supera quella attesa di quattro centimetri quadrati, poco più dell'uno per cento; per il mezzo spicchio coincide. Nessun triangolo ha somma degli angoli uguale a 180 gradi: sulla sfera la somma supera sempre l'angolo piatto, e l'eccesso è proporzionale all'area.

## Il peso dell'incertezza {#incertezza}

Domitilla chiede di valutare l'incertezza dell'area. Con un grado di incertezza su ciascun angolo, la somma è incerta di circa due gradi, cioè di $0{,}035$ radianti, e l'area di circa $0{,}035\cdot225\approx8$ centimetri quadrati. Per i triangoli grandi è un errore relativo di qualche per cento, e le misure dell'ottante e del mezzo spicchio stanno dentro questo margine.

Per il triangolo piccolo l'incertezza è grande quanto l'area stessa. Un triangolo equilatero piano con lati di 3 centimetri ha area circa 3,9 centimetri quadrati, e su una sfera di raggio 15 centimetri un triangolo così piccolo ha quasi la stessa area, con un eccesso di circa $3{,}9/225\approx0{,}017$ radianti, cioè un grado. La classe ha misurato un eccesso di due gradi: un solo grado di errore distribuito sui tre angoli basta a raddoppiare l'area calcolata. Gisella conclude che per misurare la curvatura con gli angoli servono triangoli grandi rispetto al raggio, oppure strumenti molto precisi. È la ragione per cui sulla superficie del pianeta, con un raggio di migliaia di chilometri, l'eccesso di un triangolo di qualche chilometro è invisibile a un goniometro da scuola.

## Uno spicchio intero {#spicchio}

Per controllare il ragionamento di Girard sulle lune, Gisella traccia sul globo due semicirconferenze massime dal polo al polo opposto, con un angolo di 60 gradi fra loro: uno spicchio intero, che contiene il mezzo spicchio misurato prima e la sua copia nell'emisfero sud. La sua area dovrebbe essere $2\alpha R^2=2\cdot\frac\pi3\cdot225\approx471$ centimetri quadrati, il doppio di quella del mezzo spicchio, e un sesto della superficie del globo, $4\pi R^2\approx2827$ centimetri quadrati. La classe verifica il sesto con un nastro adesivo: sei spicchi uguali, affiancati, ricoprono il globo senza sovrapporsi. Domitilla osserva che la formula di Girard nasce proprio da questo conteggio, ripetuto con le sei lune generate dai lati di un triangolo.

## Una lampada da contare {#lampada}

La lampada geodetica è un poliedro quasi sferico, fatto di lastrine triangolari unite lungo i bordi. Tarquinio chiede alla classe di contarne vertici, spigoli e facce senza saltarne nessuno, segnando con un pennarello ogni elemento contato. La classe trova 42 vertici, 120 spigoli e 80 facce. Domitilla fa calcolare $V-E+F=42-120+80=2$, il numero previsto dalla formula di Eulero per ogni poliedro che si possa gonfiare fino a diventare una sfera.

Domitilla mostra il legame con il globo. Proiettando la lampada dal suo centro sulla sfera, ogni lastrina diventa un triangolo sferico. In ogni vertice gli angoli fanno un giro completo, e la somma di tutti gli angoli è $2\pi V$. Sommando le aree di Girard di tutti i triangoli si ottiene l'area della sfera: $4\pi R^2=R^2(2\pi V-\pi F)$, cioè $2V-F=4$. Con 42 vertici, la formula prevede $F=80$ facce, e poiché ogni faccia ha tre spigoli condivisi a due a due, $E=3F/2=120$. Il conteggio fatto a mano conferma la formula.

Gisella controlla un'altra regola. Nella lampada ogni vertice è comune a cinque o a sei facce, e la somma dei gradi dei vertici, cioè del numero di spigoli che vi arrivano, è $2E=240$. Con dodici vertici di grado cinque e trenta di grado sei si ottiene $60+180=240$. Sono le dodici «punte» dell'icosaedro da cui la lampada è stata ricavata.

## Che cosa resta {#bilancio}

Sul globo la somma degli angoli di un triangolo supera sempre 180 gradi, e la formula di Girard trasforma l'eccesso in un'area che coincide con quella attesa entro l'incertezza delle misure. L'incertezza pesa soprattutto sui triangoli piccoli, il cui eccesso è minimo. La stessa formula, sommata su tutte le facce di una lampada geodetica, produce la relazione di Eulero, che il conteggio diretto conferma.

## Domande di controllo {#controllo}

::: esercizio Un triangolo con due angoli retti [base]
Sul globo di raggio 15 centimetri, un triangolo ha un vertice nel polo e due sull'equatore separati da 45 gradi. Calcola la somma degli angoli e l'area.
>>> soluzione
Gli angoli sono 45, 90 e 90 gradi, con somma 225. L'eccesso è 45 gradi, cioè $\pi/4$, e l'area è $225\pi/4\approx177$ centimetri quadrati.
:::

::: esercizio La lampada con meno facce [base]
Un'altra lampada geodetica ha 92 vertici e facce tutte triangolari. Quante facce e quanti spigoli deve avere?
>>> soluzione
Da $2V-F=4$ si ha $F=180$, e $E=3F/2=270$. Infatti $92-270+180=2$.
:::

::: esercizio Il triangolo libero [medio]
Per il triangolo libero della tabella, quale intervallo di aree è compatibile con un'incertezza di un grado su ciascun angolo?
>>> soluzione
La somma è compresa fra 238 e 244 gradi nel caso peggiore, con eccesso fra 58 e 64 gradi, cioè fra 1,012 e 1,117 radianti, e l'area fra circa 228 e 251 centimetri quadrati.
:::
