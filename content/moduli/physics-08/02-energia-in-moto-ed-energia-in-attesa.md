---
id: m02
titolo: Energia in moto ed energia in attesa
sottotitolo: L'energia cinetica, il teorema che la lega al lavoro, le forze conservative e le energie potenziali, seguite lungo la rotaia dei carrelli della miniera fino al respingente in fondo alla galleria
tipo: capitolo
livello: applica
minuti: 55
luogo: sito:miniera
concetti: energia cinetica; teorema dell'energia cinetica; forze conservative; energia potenziale gravitazionale; energia potenziale elastica; conservazione dell'energia meccanica; scelta del sistema nei bilanci energetici
fonti: Libro della galassia, capitolo «Lavoro ed energia», paragrafi «Energia cinetica e teorema lavoro–energia», «Forze conservative ed energia potenziale» e «Conservazione dell'energia meccanica e dissipazione»; D. Halliday, R. Resnick, J. Walker, Fondamenti di fisica, capitoli 7 e 8
c-k3: 0.5*800*9
c-af: (150*cos(pi/6)-0.1*(120*g-150*sin(pi/6)))/120
c-vf: sqrt(1+2*(150*cos(pi/6)-0.1*(120*g-150*sin(pi/6)))/120*40)
c-u12: 800*g*12
c-v12: sqrt(2*g*12)
c-v12e: sqrt(2*9.80665*12)
c-xb: sqrt(2*g*12)*sqrt(800/200000)
c-fb: 200000*sqrt(2*g*12)*sqrt(800/200000)
c-ab: 200000*sqrt(2*g*12)*sqrt(800/200000)/800/g
c-v8: sqrt(2*g*(12-8))
c-vr: sqrt(2*g*12-2*0.01*g*180)
---
## La rotaia della miniera {#rotaia}

La miniera attiva, sull'altopiano a nord della colonia, scava una vena di minerale di ferro in una galleria che scende nella roccia con una pendenza dolce. I carrelli carichi, 800 chilogrammi ciascuno, risalgono la galleria trainati da un argano elettrico; quelli vuoti, invece, scendono da soli, per gravità, lungo una rotaia che termina contro un respingente a molla. Rafael Mendes, che accompagna Ananya Rao in una visita, le chiede di prevedere a quale velocità arriva un carrello in fondo alla discesa e quanto si comprime il respingente.

Il problema si potrebbe risolvere con le forze, seguendo il carrello lungo ogni tratto della rotaia, con le sue curve e i suoi cambi di pendenza. Rafael le mostra un'altra strada, più breve, che usa il lavoro e una grandezza nuova, l'energia.

## L'energia cinetica {#cinetica}

Un corpo di massa $m$ che si muove a velocità $v$ possiede un'energia cinetica

$$ K = \tfrac12\, m\, v^2 . $$

L'energia cinetica si misura in joule, come il lavoro, ed è sempre positiva o nulla. Un carrello di 800 chilogrammi che viaggia a tre metri al secondo ha un'energia cinetica di circa {{k3|0}} J. L'energia cinetica cresce con il quadrato della velocità: raddoppiando la velocità, quadruplica. È una proprietà che sorprende chi la incontra per la prima volta, e che ha conseguenze pratiche immediate sugli spazi di frenata e sui consumi dei veicoli.

## Il teorema dell'energia cinetica {#teorema}

L'energia cinetica è legata al lavoro da un teorema. Per un corpo soggetto a una forza risultante costante $F$, parallela allo spostamento, la cinematica del moto uniformemente accelerato dà $v^2 = v_0^2 + 2 a s$. Moltiplicando per $\tfrac12 m$ e usando il secondo principio, $F = m a$, si ottiene

$$ F\, s = \tfrac12\, m\, v^2 - \tfrac12\, m\, v_0^2 . $$

A sinistra c'è il lavoro della forza risultante, cioè il lavoro totale di tutte le forze sul corpo; a destra la variazione dell'energia cinetica. Il risultato vale anche per forze variabili e traiettorie curve, dividendo lo spostamento in tratti piccoli: il lavoro totale delle forze su un corpo è uguale alla variazione della sua energia cinetica,

$$ W_\text{tot} = \Delta K . $$

Il teorema dà un senso al lavoro positivo e a quello negativo. Un lavoro totale positivo aumenta l'energia cinetica, un lavoro totale negativo la diminuisce. La slitta dei blocchi di ghiaccio del modulo precedente, partita a un metro al secondo, riceve un lavoro totale positivo, e il teorema dice che alla fine dei quaranta metri si muove a circa {{vf|1}} m/s. Lo stesso risultato si ottiene con le forze, calcolando l'accelerazione, circa {{af|2}} m/s², e la velocità finale con la cinematica: due strade, la stessa risposta.

## Il lavoro del peso e le forze conservative {#conservative}

Un carrello che scende lungo la rotaia percorre una strada tortuosa, con tratti ripidi e tratti quasi piani. Il lavoro del peso lungo questa strada si calcola dividendola in tratti piccoli: in ciascuno, il peso compie un lavoro pari al suo valore per lo spostamento verticale, perché soltanto la componente verticale dello spostamento è parallela al peso. Sommando, il lavoro del peso vale $m g$ per il dislivello totale fra l'inizio e la fine, qualunque sia la forma della strada.

Una forza il cui lavoro dipende soltanto dalla posizione iniziale e da quella finale, indipendentemente dal percorso, si dice conservativa. Il peso, vicino alla superficie di un pianeta, è conservativo; lo è anche la forza di una molla ideale. Per una forza conservativa, il lavoro lungo un percorso chiuso, che torna al punto di partenza, è nullo: un carrello che scende e risale fino alla stessa quota riceve dal peso un lavoro complessivo nullo. L'attrito, al contrario, compie lavoro negativo in ogni tratto, qualunque sia il verso del moto, e il suo lavoro cresce con la lunghezza del percorso: è una forza dissipativa.

## L'energia potenziale {#potenziale}

Per una forza conservativa si può definire un'energia potenziale, una funzione della posizione la cui diminuzione è uguale al lavoro della forza. Per il peso vicino alla superficie:

$$ U = m\, g\, h , $$

dove $h$ è la quota rispetto a un livello di riferimento scelto a piacere. Il carrello in cima alla discesa, dodici metri sopra il respingente, ha un'energia potenziale gravitazionale di circa {{u12|0}} J rispetto al fondo della galleria. Scegliendo come riferimento l'ingresso della miniera, il valore cambierebbe, ma le differenze di energia potenziale, le uniche che contano nei bilanci, resterebbero le stesse.

Per una molla ideale di costante $k$, allungata o compressa di $x$, l'energia potenziale elastica vale

$$ U = \tfrac12\, k\, x^2 , $$

il lavoro necessario a deformarla, che la molla restituisce tornando alla lunghezza di riposo.

Conviene precisare a quale sistema appartiene un'energia potenziale. L'energia potenziale gravitazionale è un'energia del sistema formato dal carrello e dal pianeta, perché descrive la loro interazione; per brevità si dice energia del carrello, ma il pianeta ne fa parte. L'energia potenziale elastica appartiene al sistema formato dalla molla e dai corpi che la deformano. La scelta del sistema decide quali energie compaiono nel bilancio: se il pianeta è fuori dal sistema, il peso è una forza esterna e se ne calcola il lavoro; se è dentro, il peso è una forza interna e si usa l'energia potenziale. Fare tutte e due le cose insieme significherebbe contare due volte lo stesso effetto.

## La conservazione dell'energia meccanica {#conservazione}

Si consideri il sistema formato dal carrello, dal pianeta e dal respingente, e si supponga che soltanto forze conservative compiano lavoro. Il teorema dell'energia cinetica e la definizione di energia potenziale, insieme, danno un risultato semplice: la somma dell'energia cinetica e dell'energia potenziale, l'energia meccanica, resta costante,

$$ K + U = \text{costante} . $$

Il carrello vuoto parte da fermo in cima alla discesa. Se attriti e resistenza dell'aria fossero trascurabili, in fondo alla galleria, dodici metri più in basso, tutta l'energia potenziale persa sarebbe diventata energia cinetica: $\tfrac12 m v^2 = m g h$, da cui $v = \sqrt{2 g h}$, circa {{v12|1}} m/s. La massa del carrello si semplifica, e la forma della rotaia è irrilevante: lo stesso risultato vale per un carrello pieno o vuoto, per una discesa diritta o tortuosa. A otto metri sotto la partenza, il carrello va a circa {{v8|1}} m/s. Sulla Terra, con una gravità maggiore, arriverebbe in fondo a circa {{v12e|1}} m/s.

## Il respingente {#respingente}

In fondo alla galleria il carrello urta il respingente, una molla d'acciaio di costante 200 000 N/m. Mentre la molla si comprime, l'energia cinetica del carrello diventa energia potenziale elastica, e quando il carrello si ferma la conversione è completa:

$$ \tfrac12\, m\, v^2 = \tfrac12\, k\, x^2 \qquad\Rightarrow\qquad x = v\sqrt{\frac{m}{k}} . $$

La compressione massima vale circa {{xb|2}} m, e la forza della molla in quell'istante circa {{fb|0}} N, pari a circa {{ab|0}} volte il peso del carrello. Il respingente, se la molla fosse ideale, restituirebbe tutta l'energia e rilancerebbe il carrello su per la rotaia; i respingenti veri contengono un ammortizzatore che dissipa gran parte dell'energia e lascia il carrello fermo.

## La realtà: un poco di attrito {#attrito}

La rotaia della miniera è lunga 180 metri, e le ruote dei carrelli hanno un attrito volvente di circa un centesimo del peso. L'attrito compie un lavoro negativo, che diminuisce l'energia meccanica. Il bilancio diventa

$$ \tfrac12\, m\, v^2 = m g h - \mu_r\, m g\, L , $$

dove $L$ è la lunghezza della rotaia. L'attrito sottrae l'equivalente di un dislivello di $\mu_r L$, cioè 1,8 metri, e la velocità in fondo scende a circa {{vr|1}} m/s. Rafael fa notare ad Ananya che il conto con l'energia ha richiesto due righe, mentre il conto con le forze avrebbe richiesto di seguire ogni curva della rotaia.

## La pista delle biglie {#pista}

Tornata a scuola, Ananya mette alla prova il metodo su una pista per biglie con un giro della morte, un anello verticale di dieci centimetri di raggio. Da quale altezza deve partire la biglia per percorrere l'anello senza staccarsi nel punto più alto? Con le sole forze il problema richiederebbe di seguire la biglia lungo tutta la discesa; con l'energia bastano due condizioni.

Nel punto più alto dell'anello la biglia percorre una circonferenza, e la risultante delle forze su di essa deve fornire la forza centripeta $m v^2/R$. Le forze sono il peso e la reazione della pista, entrambe verso il basso. La velocità minima si ha quando la reazione si annulla e il solo peso fa da forza centripeta: $v^2 = g R$. L'energia, conservata lungo la discesa se l'attrito è trascurabile, dà la seconda condizione: partendo da ferma a un'altezza $h$, la biglia arriva in cima all'anello, a quota $2R$, con $\tfrac12 v^2 = g(h - 2R)$. Mettendo insieme, $h = \tfrac52 R$, cioè 25 centimetri.

Le prove di Ananya richiedono un'altezza un po' maggiore, circa 28 centimetri. La differenza ha due cause: l'attrito della pista e il fatto che una biglia vera rotola, e una parte della sua energia cinetica va nella rotazione. Il risultato è lo stesso sulla Terra e su {{pianeta}}, perché la gravità si semplifica: cambierebbe soltanto la velocità con cui la biglia percorre la pista.

## Che cosa portare con sé {#portare}

L'energia cinetica di un corpo vale $\tfrac12 m v^2$, e la sua variazione è uguale al lavoro totale delle forze sul corpo. Le forze conservative, come il peso e la forza elastica, compiono un lavoro che dipende soltanto dalle posizioni iniziale e finale, e ammettono un'energia potenziale: $m g h$ per il peso, $\tfrac12 k x^2$ per una molla. Quando soltanto forze conservative compiono lavoro, l'energia meccanica si conserva. Le forze dissipative, come l'attrito, la diminuiscono. Prima del bilancio si sceglie il sistema, e si decide se un'interazione entra come lavoro di una forza esterna o come energia potenziale.

La scelta del sistema, decisiva in ogni bilancio, ha un paragrafo dedicato nel libro: [«Bilanci energetici: scegliere il sistema prima della formula»](unit:physics-08#s-3-9).

## Domande di controllo {#controllo}

::: esercizio Il carrello pieno [base]
Un carrello pieno, di 2400 kg, scende la stessa discesa senza attrito. A quale velocità arriva in fondo? Quanto si comprime il respingente?
>>> soluzione
La velocità è indipendente dalla massa: circa {{v12|1}} m/s. La compressione è proporzionale alla radice della massa: con una massa tripla diventa $\sqrt 3 \approx 1{,}73$ volte maggiore, circa 1,5 m.
:::

::: esercizio Il riferimento della quota [base]
Calcola l'energia potenziale del carrello vuoto in cima alla discesa prendendo come riferimento un punto quattro metri sotto il fondo della galleria. La velocità in fondo cambia?
>>> soluzione
$U = 800 \times {{g|2}} \times 16 \approx 106\,000$ J, e in fondo $U = 800 \times {{g|2}} \times 4$. La differenza è la stessa del caso precedente, e la velocità in fondo resta uguale.
:::

::: esercizio Il percorso chiuso [medio]
Un carrello scende di 12 m lungo la rotaia e risale con l'argano allo stesso punto. Quanto vale il lavoro complessivo del peso? E quello dell'attrito, con 180 m di rotaia percorsi due volte?
>>> soluzione
Il lavoro del peso sul percorso chiuso è nullo. Quello dell'attrito è negativo in entrambi i tratti: $-2 \times 0{,}01 \times 800 \times {{g|2}} \times 180 \approx -23\,800$ J.
:::
