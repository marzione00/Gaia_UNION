---
id: m07
titolo: La spinta per ogni forma
sottotitolo: Dimostrazione, all'ombra di un arco di roccia, che la spinta su un corpo di forma qualunque è uguale al peso del fluido spostato, con il corpo tagliato in colonnine verticali e orizzontali, la retta d'azione che passa per il centro di spinta e l'estensione ai fluidi la cui densità cambia con la profondità
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:arco
concetti: origine della spinta dalla pressione; spinta di Archimede; volume spostato; baricentro e centro di spinta; galleggiamento nei gas
fonti: Libro della galassia, capitolo «Galleggiamento e Archimede», paragrafo «Da dove viene la spinta»; Archimede, Sui galleggianti, libro primo, proposizioni 5 e 7
c-fa: 968*g*0.004
---
## Sotto l'arco {#arco}

A nord-ovest di {{colonia}}, il vento e le piogge rare hanno scavato in una parete di lava un arco naturale, una volta di roccia che scavalca il vuoto per più di venti metri. Amara Diallo vi si ferma spesso con il dirigibile, perché il passaggio sotto l'arco offre riparo dal sole, e questa volta vi porta Tamar Ben-David con un problema. Il libro della scuola dimostra la spinta di Archimede per un cubo, sommando le forze di pressione sulle sue facce; per un corpo qualunque usa il ragionamento del fluido che sostituisce il corpo. Tamar vorrebbe una dimostrazione diretta, che sommi le forze di pressione su una superficie curva, come lo scafo del dirigibile o la volta dell'arco.

## Le ipotesi {#ipotesi}

Amara scrive le ipotesi sul taccuino. Il fluido è in quiete, e quindi la pressione in ogni punto dipende soltanto dalla profondità, secondo la legge di Stevino, $p(z) = p_0 + \rho g (z_0 - z)$, con l'asse $z$ verso l'alto e $z_0$ la quota della superficie libera. La pressione agisce su ogni elemento della superficie del corpo perpendicolarmente all'elemento, verso l'interno. Il corpo è del tutto immerso, e la sua superficie è chiusa.

## Le colonnine verticali {#verticali}

Si taglia il corpo con un fascio di rette verticali, in colonnine sottilissime, ciascuna di sezione orizzontale $dA$. Ogni colonnina buca la superficie del corpo in due punti: in alto, alla quota $z_2$, e in basso, alla quota $z_1$. Nei due punti la superficie ha un'inclinazione qualunque, e l'elemento di superficie bucato dalla colonnina ha un'area $dS$ maggiore di $dA$. La forza di pressione su quell'elemento, $p\,dS$, è perpendicolare all'elemento, e quindi inclinata; ma la sua componente verticale vale $p\,dS\cos\theta$, dove $\theta$ è l'angolo fra la normale all'elemento e la verticale, e $dS\cos\theta$ è proprio la proiezione orizzontale dell'elemento, cioè $dA$.

La componente verticale della forza sull'elemento in basso, che spinge verso l'alto, vale dunque $p(z_1)\,dA$; quella sull'elemento in alto, che spinge verso il basso, vale $p(z_2)\,dA$. La risultante verticale sulla colonnina è

$$dF = \big[p(z_1) - p(z_2)\big]\,dA = \rho g (z_2 - z_1)\,dA = \rho g\, dV,$$

dove $dV$ è il volume della colonnina. Sommando su tutte le colonnine, cioè integrando su tutto il corpo:

$$F_z = \rho g \int dV = \rho g V.$$

La forma della superficie è sparita dal conto. Per un corpo concavo, che una colonnina buca in più di due punti, il ragionamento si ripete a coppie di punti, e ogni coppia contribuisce con il volume del tratto interno al corpo.

## Le colonnine orizzontali {#orizzontali}

Resta da mostrare che la risultante orizzontale è nulla. Si taglia il corpo con un fascio di rette orizzontali parallele a una direzione qualunque. Ogni colonnina orizzontale buca la superficie in due punti alla stessa quota, e quindi alla stessa pressione. Con lo stesso ragionamento sulle proiezioni, le componenti orizzontali delle due forze, lungo quella direzione, valgono $p\,dA'$ con versi opposti, e si annullano. Poiché la direzione è arbitraria, la componente orizzontale della spinta è nulla in ogni direzione. La spinta è verticale, verso l'alto, e vale $\rho g V$: è il principio di Archimede, che l'autore greco enunciò nel suo trattato sui galleggianti, con un ragionamento geometrico diverso, oltre duemila anni fa.

## Dove agisce la spinta {#retta}

Per un corpo che galleggia, sapere dove agisce la spinta conta quanto sapere quanto vale. Ogni colonnina verticale contribuisce con una forza $\rho g\,dV$ applicata lungo la propria retta verticale. La risultante di tante forze parallele, ciascuna proporzionale al volume della sua colonnina, passa per il punto in cui passerebbe la risultante dei pesi di tante colonnine di fluido omogeneo: il baricentro del volume immerso. Questo punto si chiama centro di spinta. Per un corpo omogeneo del tutto immerso, il centro di spinta coincide con il baricentro del corpo; per un corpo con una zavorra in basso, il baricentro sta più in basso del centro di spinta, e il corpo, inclinato, tende a raddrizzarsi.

## Un fluido a strati {#strati}

Amara fa notare a Tamar che il suo dirigibile vola nell'aria, la cui densità cambia con la quota. La dimostrazione regge? Tamar ripercorre i passaggi. La legge di Stevino, per un fluido di densità variabile in quiete, diventa $dp/dz = -\rho(z)\,g$, e la differenza di pressione fra i due estremi di una colonnina vale

$$p(z_1) - p(z_2) = g \int_{z_1}^{z_2} \rho(z)\,dz,$$

il peso, per unità di sezione, del fluido che riempirebbe la colonnina. Sommando su tutte le colonnine, la spinta vale

$$F_z = g \int \rho\, dV,$$

il peso del fluido che occuperebbe il volume del corpo, ciascuna parte con la densità del fluido alla sua quota. Il principio di Archimede vale anche in un fluido stratificato, a patto di intendere il fluido spostato come quello che ci sarebbe davvero al posto del corpo. Per il dirigibile, la cui altezza è piccola rispetto all'altezza di scala dell'atmosfera, la differenza con il calcolo a densità costante è minima; per un pallone alto chilometri, o per un corpo sospeso sul confine fra uno strato d'acqua dolce e uno salato, diventa essenziale.

## Domande di controllo {#controllo}

::: esercizio Un corpo a forma di cono [base]
Un cono di 4 litri è immerso nella vasca della colonia, a 968 kg/m³, una volta con la punta in alto e una volta con la punta in basso. Quanto vale la spinta nei due casi?
>>> soluzione
La stessa, $\rho g V \approx {{fa|1}}$ N: la spinta dipende soltanto dal volume immerso, qualunque sia l'orientazione.
:::

::: esercizio Una semisfera sul fondo [avanzato]
Una semisfera è appoggiata con la faccia piana su un fondo liscio, in modo che l'acqua non possa infilarsi sotto. La dimostrazione delle colonnine verticali vale ancora? Che cosa cambia?
>>> soluzione
Le colonnine bucano la superficie bagnata soltanto in alto: manca la forza verso l'alto sulla faccia inferiore, che tocca il fondo. La forza risultante dell'acqua è diretta verso il basso, e la semisfera viene premuta contro il fondo invece di essere spinta su.
:::

::: esercizio Il baricentro e il centro di spinta [medio]
Un tubo cilindrico chiuso, lungo e sottile, è riempito di sabbia per metà della sua lunghezza e galleggia in acqua. Perché galleggia in verticale, con la sabbia in basso?
>>> soluzione
In posizione orizzontale il baricentro, spostato verso l'estremità con la sabbia, resta fuori dalla verticale del centro di spinta, che sta a metà del tubo, e la coppia fra peso e spinta fa scendere l'estremità con la sabbia. Il tubo ruota fino alla posizione verticale, in cui il baricentro sta sotto il centro di spinta e ogni inclinazione produce una coppia che lo raddrizza. È il principio del densimetro.
:::
