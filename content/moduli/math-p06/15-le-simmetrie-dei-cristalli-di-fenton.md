---
id: m15
titolo: Le simmetrie dei cristalli di Fenton
sottotitolo: Ponte fra la geometria delle trasformazioni e la cristallografia, a partire da cristalli di gesso lunghi nove metri; le facce piane che seguono i piani del reticolo, le sole rotazioni compatibili con un reticolo, il gruppo di quattro simmetrie del gesso con le sue orbite, i cristalli destri e sinistri e il carbonio che distingue due molecole speculari
tipo: ponte
livello: applica
minuti: 40
luogo: raro:cristalli
concetti: gruppi di simmetria e gruppo diedrale; azioni, orbite e stabilizzatori; orientazione e chiralità
fonti: Matematica di base, dispensa del corso, argomento avanzato P06 «Geometrie, trasformazioni e simmetrie», paragrafi «Otto modi di conservare un quadrato», «Seguire un oggetto sotto tutte le trasformazioni», «Un tetraedro con quattro vertici riconoscibili» e «Etichette identiche e simmetrie improprie»; LibreTexts Chemistry, «Pasteur's Discovery of Enantiomers»; McGill Office for Science and Society, «The Chemical Legacy of Louis Pasteur»; la visita ai cristalli è di fantasia
---
## Cristalli giganti {#cristalli}

Dove l'erosione ha aperto una cavità nella roccia, a qualche chilometro dalla colonia {{colonia}}, affiorano cristalli di gesso lunghi fino a 9 metri. Sono cresciuti per centinaia di migliaia di anni in un'acqua satura di solfato di calcio, a temperatura quasi costante: sotto i 58 gradi circa il gesso è più stabile dell'anidrite, che si scioglie lentamente e cede il solfato ai cristalli. All'aperto, con 0,17 bar e 30 gradi sotto zero, oggi si consumano molto lentamente. Ornella Manganaro accompagna la classe di Domitilla Ciampolini fra i cristalli e fa notare le loro facce piane e lucide, che si ripetono uguali da un cristallo all'altro.

## Facce e reticolo {#reticolo}

Ornella spiega che in un cristallo gli atomi sono disposti in un reticolo, la ripetizione regolare di una stessa cella in tre direzioni. Le facce piane seguono i piani del reticolo, e un cristallo cresce più in fretta lungo una direzione, per questo i cristalli di gesso sono lunghi e sottili. La forma esterna conserva le simmetrie della disposizione degli atomi, e misurando gli angoli fra le facce i mineralogisti riconoscono il reticolo senza vederlo.

Gisella Frassinelli chiede se un reticolo possa avere simmetrie di qualunque tipo, per esempio una rotazione di un quinto di giro. Domitilla risponde con un argomento che lega algebra e geometria. Una rotazione che manda il reticolo in sé, scritta nella base dei vettori del reticolo, ha una matrice a coefficienti interi, perché manda vettori del reticolo in vettori del reticolo; quindi la sua traccia, la somma degli elementi della diagonale, è un intero. In una base ortonormale la stessa rotazione di un angolo $\theta$, attorno al suo asse, ha traccia $1+2\cos\theta$, e la traccia non dipende dalla base scelta. Deve quindi essere intero $2\cos\theta$, che vale $-2$, $-1$, 0, 1 o 2. Gli angoli possibili sono soltanto 180, 120, 90, 60 e 0 gradi: un reticolo ammette rotazioni di ordine 1, 2, 3, 4 e 6, e mai di ordine 5 o 7. Un pavimento si piastrella con quadrati o con esagoni regolari, mentre i pentagoni regolari, da soli, lasciano sempre dei vuoti.

## Il gruppo del gesso {#gesso}

Il gesso cristallizza nel sistema monoclino, il cui gruppo di simmetria, per la forma esterna del cristallo, ha quattro elementi: l'identità $e$, una rotazione $r$ di mezzo giro attorno a un asse, la riflessione $m$ in un piano perpendicolare all'asse e l'inversione $i$, che manda ogni punto nel suo opposto rispetto al centro. Con l'asse lungo $z$ si ha $r(x,y,z)=(-x,-y,z)$, $m(x,y,z)=(x,y,-z)$ e $i(x,y,z)=(-x,-y,-z)$. Gisella compila la tabella delle composizioni e trova che ogni elemento composto con sé stesso dà l'identità, e che il prodotto di due elementi diversi dall'identità è il terzo: $rm=i$, $ri=m$, $mi=r$. Il gruppo è commutativo, a differenza di quello del quadrato.

Il gruppo agisce sulle facce del cristallo. Una faccia in posizione generica ha lo stabilizzatore ridotto all'identità, e la sua orbita contiene $4/1=4$ facce uguali, disposte simmetricamente. Una faccia perpendicolare all'asse è conservata dalla rotazione $r$, che la fa girare su sé stessa, e la sua orbita contiene $4/2=2$ facce, una sopra e una sotto. Una faccia parallela all'asse e perpendicolare al piano dello specchio è conservata da $m$, e anche la sua orbita ha due elementi. Ornella mostra sui cristalli queste famiglie di facce: in ciascuna, le facce hanno la stessa forma e la stessa lucentezza, perché sono immagini l'una dell'altra.

## Destra e sinistra {#chiralita}

Il gruppo del gesso contiene la riflessione $m$ e l'inversione $i$, che hanno determinante $-1$ e invertono l'orientazione. Per questo un cristallo di gesso coincide con la sua immagine speculare: è achirale. Altri minerali si comportano diversamente. I cristalli di quarzo hanno simmetrie che sono tutte rotazioni, di determinante $+1$, e si presentano in due forme, una destra e una sinistra, speculari e non sovrapponibili, come le due mani.

Il primo a collegare cristalli speculari e molecole speculari fu Louis Pasteur. Nel 1848, esaminando con una lente i cristalli di un sale dell'acido tartarico ottenuto dalla fermentazione del vino, notò che erano di due tipi, immagini speculari l'uno dell'altro. Li separò uno per uno con una pinzetta in due mucchi, e trovò che le loro soluzioni ruotavano la luce polarizzata di angoli uguali e opposti. Ne concluse che anche le molecole dovevano essere asimmetriche, in due versioni speculari.

Domitilla traduce l'osservazione nella geometria dei capitoli. Un atomo di carbonio legato a quattro gruppi diversi, come nell'acido lattico, dove i gruppi sono un idrogeno, un ossidrile, un metile e un carbossile, sta al centro di un tetraedro con quattro vertici etichettati in modo diverso. Il determinante orientato $D=\det(v_1-v_0,v_2-v_0,v_3-v_0)$ dei quattro vertici è diverso da zero, conservato dalle rotazioni e cambiato di segno dalle riflessioni; una rotazione che rispetti le etichette non può quindi trasformare la molecola nella sua immagine speculare. Le due forme si chiamano enantiomeri. Se invece due dei quattro gruppi sono uguali, il piano che contiene gli altri due e il punto medio dei due gruppi uguali è un piano di simmetria, e la molecola è achirale.

Gisella chiede perché la distinzione conti. Ornella risponde che in un organismo vivente le molecole incontrano altre molecole a loro volta chirali, come una mano incontra un guanto, e i due enantiomeri di una sostanza possono avere effetti diversi. La geometria del determinante, nata per contare volumi orientati, decide se una sostanza esiste in una o in due forme.

## Che cosa resta {#bilancio}

Le facce di un cristallo seguono i piani del reticolo, e un reticolo ammette soltanto rotazioni di ordine 1, 2, 3, 4 e 6, perché la traccia della matrice della rotazione deve essere intera. Il gruppo del gesso ha quattro elementi, e le sue orbite raggruppano le facce in famiglie uguali. Contenendo simmetrie di determinante $-1$, il gesso è achirale; il quarzo, con sole rotazioni, esiste in due forme speculari. Lo stesso criterio, applicato a un carbonio con quattro gruppi diversi, distingue due enantiomeri.

## Domande di controllo {#controllo}

::: esercizio Una rotazione impossibile [base]
Mostra che una rotazione di 72 gradi non può essere una simmetria di un reticolo.
>>> soluzione
Si ha $2\cos72^\circ\approx0{,}618$, che non è un intero. La traccia della rotazione nella base del reticolo sarebbe $1+0{,}618$, mentre deve essere intera.
:::

::: esercizio La tabella del gesso [base]
Verifica con le coordinate che $rm=i$ e che $mm=e$.
>>> soluzione
$m(x,y,z)=(x,y,-z)$ e poi $r(x,y,-z)=(-x,-y,-z)=i(x,y,z)$. Applicando due volte $m$ si torna a $(x,y,z)$.
:::

::: esercizio Un'orbita di facce [medio]
Nel gruppo del gesso, una faccia è conservata dalla rotazione $r$ e da nessun altro elemento diverso dall'identità. Quante facce contiene la sua orbita? E una faccia conservata da tutti e quattro gli elementi?
>>> soluzione
Lo stabilizzatore ha due elementi, quindi l'orbita ne contiene $4/2=2$. Una faccia conservata da tutti gli elementi avrebbe orbita $4/4=1$: dovrebbe essere mandata in sé anche dall'inversione, che porta ogni faccia sulla faccia opposta, quindi una faccia piana di un cristallo limitato non può avere questo stabilizzatore.
:::
