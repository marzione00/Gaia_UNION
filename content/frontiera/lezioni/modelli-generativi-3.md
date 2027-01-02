---
unit: modelli-generativi-3
titolo: Modelli di diffusione
sottotitolo: Imparare a pulire un poco, e farlo molte volte
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Diffusione e inversione del tempo
Versa una goccia d'inchiostro in un bicchiere d'acqua. In un minuto la goccia diventa un filo, poi una nuvola, poi un grigio uniforme. Rovinare la forma è facile e succede da solo. E se qualcuno filmasse migliaia di gocce mentre si sciolgono, potrebbe imparare a proiettare il film al contrario?
:::

Generare un'immagine in un colpo solo è difficile. Rovinarla è banale: basta aggiungere rumore. L'idea è insegnare a una rete soltanto il passo inverso più piccolo, togliere **un poco** di rumore, e poi ripeterlo partendo da rumore puro.

## L'idea in parole {#idea}

::: idea Lo scultore al buio
Uno scultore riceve un blocco informe e una sola abilità: guardando un blocco sa dire «se qui dentro c'è una statua, probabilmente è fatta così». La prima volta la risposta è vaghissima. Lui toglie un po' di materiale in quella direzione e guarda di nuovo. A ogni colpo la statua si vede meglio, e la risposta diventa più precisa. Dopo cinquanta colpi il blocco è una statua, che nessuno aveva deciso all'inizio.
:::

L'abilità è una rete che **stima l'immagine pulita**, dato il rumore. I colpi sono i passi della generazione.

L'analogia ha due limiti.

- Un blocco di marmo contiene qualunque statua. Qui il punto di partenza conta: da due rumori diversi escono immagini diverse, dallo stesso rumore sempre la stessa, se i passi sono senza sorte.
- Lo scultore conosce le statue. La rete conosce ciò che ha visto, e uno scultore troppo diligente rifarebbe soltanto quelle.

## L'esperimento guidato {#esperimento}

::: previsione Ricostruzione ottima e memorizzazione
Diamo allo scultore gli ottanta esempi veri e lasciamogli calcolare la stima **esatta** del punto pulito, senza errori. Partendo da $140$ rumori diversi, che cosa produce?
( ) Punti nuovi, sparsi lungo la forma.
(x) Gli esempi di partenza, uno sopra l'altro.
( ) Rumore: serve una rete per generalizzare.
( ) La media di tutti gli esempi.
>>> esito
Ogni punto finisce su un esempio già visto. Chi conosce soltanto quegli esempi, e fa i conti alla perfezione, può produrre solo quelli. Con un alone di $0{,}1$ attorno a ogni esempio i punti nuovi distano in media $0{,}09$ dal più vicino, e seguono ancora la forma.
:::

::: laboratorio genera
{"vista":"diffusione","scelte":[{"nome":"due mezzelune","esempi":"lune","alone":0.1},{"nome":"un anello","esempi":"anello","alone":0.1},{"nome":"cinque esempi soltanto","esempi":"pochi","alone":0}]}
---
Avvia i passi e segui qualche scia. Poi porta l'alone a zero e guarda dove finiscono i punti; infine portalo al massimo.
:::

Nei primi passi i punti si muovono poco e tutti verso il centro: la stima è ancora la media di tutto. Le decisioni, quale mezzaluna, quale tratto, arrivano a metà strada.

## Il formalismo {#formalismo}

**L'andata.** Si sceglie una tabella che scende da $\alpha_0=1$ a $\alpha_T\approx0$. L'esempio pulito $x_0$, al tempo $t$, diventa

$$x_t=\sqrt{\alpha_t}\;x_0+\sqrt{1-\alpha_t}\;\epsilon,\qquad \epsilon\sim N(0,I).$$

Nessun bisogno di passare per tutti i tempi: si salta direttamente a quello che si vuole. Alla fine resta una campana standard, da cui è facile estrarre.

::: lettura Che cosa impara la rete
{"w":424,"h":212,"items":[{"t":"rect","p":[14,52,84.0,84.0],"c":"muted","r":2,"vuoto":true},{"t":"rect","p":[35.5,52.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[46.0,52.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[56.5,52.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[67.0,52.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[25.0,63.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[35.5,63.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[67.0,63.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[77.5,63.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[25.0,73.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[77.5,73.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[25.0,84.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[77.5,84.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[25.0,94.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[77.5,94.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[25.0,105.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[77.5,105.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[25.0,115.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[35.5,115.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[67.0,115.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[77.5,115.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[35.5,126.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[46.0,126.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[56.5,126.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[67.0,126.0,9.5,9.5],"c":"force","r":1},{"t":"text","p":[56,160],"s":"x₀","size":16,"c":"ax","i":true},{"t":"arrow","p":[74,38,142,38],"c":"force2","w":2.4,"parte":"a"},{"t":"arrow","p":[142,176,74,176],"c":"accent","w":2.6,"parte":"r"},{"t":"rect","p":[118,52,84.0,84.0],"c":"muted","r":2,"vuoto":true},{"t":"rect","p":[131.8,55.3,3.9,3.9],"c":"force","r":1},{"t":"rect","p":[139.5,52.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[150.5,53.0,8.6,8.6],"c":"force","r":1},{"t":"rect","p":[161.8,53.8,6.8,6.8],"c":"force","r":1},{"t":"rect","p":[171.0,52.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[184.2,55.2,4.1,4.1],"c":"force","r":1},{"t":"rect","p":[194.0,54.5,5.4,5.4],"c":"force","r":1},{"t":"rect","p":[130.3,64.3,6.9,6.9],"c":"force","r":1},{"t":"rect","p":[139.5,63.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[152.7,65.7,4.1,4.1],"c":"force","r":1},{"t":"rect","p":[162.1,64.6,6.4,6.4],"c":"force","r":1},{"t":"rect","p":[171.0,63.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[181.5,63.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[195.5,66.5,2.5,2.5],"c":"force","r":1},{"t":"rect","p":[118.9,73.9,8.6,8.6],"c":"force","r":1},{"t":"rect","p":[129.2,73.7,9.1,9.1],"c":"force","r":1},{"t":"rect","p":[143.6,77.6,1.3,1.3],"c":"force","r":1},{"t":"rect","p":[163.6,76.6,3.3,3.3],"c":"force","r":1},{"t":"rect","p":[174.1,76.6,3.4,3.4],"c":"force","r":1},{"t":"rect","p":[181.8,73.8,9.0,9.0],"c":"force","r":1},{"t":"rect","p":[195.3,76.8,2.9,2.9],"c":"force","r":1},{"t":"rect","p":[121.4,86.9,3.6,3.6],"c":"force","r":1},{"t":"rect","p":[129.0,84.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[141.5,86.0,5.4,5.4],"c":"force","r":1},{"t":"rect","p":[153.0,87.0,3.5,3.5],"c":"force","r":1},{"t":"rect","p":[173.5,86.5,4.6,4.6],"c":"force","r":1},{"t":"rect","p":[182.9,85.4,6.6,6.6],"c":"force","r":1},{"t":"rect","p":[195.4,87.4,2.7,2.7],"c":"force","r":1},{"t":"rect","p":[129.0,94.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[143.6,98.6,1.4,1.4],"c":"force","r":1},{"t":"rect","p":[153.0,97.5,3.5,3.5],"c":"force","r":1},{"t":"rect","p":[160.5,94.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[174.3,97.8,2.9,2.9],"c":"force","r":1},{"t":"rect","p":[181.5,94.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[122.0,108.5,2.4,2.4],"c":"force","r":1},{"t":"rect","p":[129.0,105.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[142.8,108.3,2.9,2.9],"c":"force","r":1},{"t":"rect","p":[152.8,107.8,3.9,3.9],"c":"force","r":1},{"t":"rect","p":[163.6,108.1,3.3,3.3],"c":"force","r":1},{"t":"rect","p":[181.5,105.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[196.1,109.1,1.3,1.3],"c":"force","r":1},{"t":"rect","p":[119.7,116.7,7.1,7.1],"c":"force","r":1},{"t":"rect","p":[129.4,115.9,8.6,8.6],"c":"force","r":1},{"t":"rect","p":[139.5,115.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[153.2,118.7,3.1,3.1],"c":"force","r":1},{"t":"rect","p":[162.7,117.7,5.1,5.1],"c":"force","r":1},{"t":"rect","p":[171.6,116.1,8.4,8.4],"c":"force","r":1},{"t":"rect","p":[181.5,115.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[195.4,118.9,2.8,2.8],"c":"force","r":1},{"t":"rect","p":[120.4,127.9,5.8,5.8],"c":"force","r":1},{"t":"rect","p":[131.5,128.5,4.4,4.4],"c":"force","r":1},{"t":"rect","p":[139.5,126.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[150.7,126.7,8.0,8.0],"c":"force","r":1},{"t":"rect","p":[160.5,126.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[171.0,126.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[182.9,127.4,6.6,6.6],"c":"force","r":1},{"t":"rect","p":[195.6,129.6,2.2,2.2],"c":"force","r":1},{"t":"text","p":[160,160],"s":"x₁","size":16,"c":"ax","i":true},{"t":"arrow","p":[178,38,246,38],"c":"force2","w":2.4,"parte":"a"},{"t":"arrow","p":[246,176,178,176],"c":"accent","w":2.6,"parte":"r"},{"t":"rect","p":[222,52,84.0,84.0],"c":"muted","r":2,"vuoto":true},{"t":"rect","p":[235.2,54.7,5.1,5.1],"c":"force","r":1},{"t":"rect","p":[243.5,52.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[255.8,54.3,5.9,5.9],"c":"force","r":1},{"t":"rect","p":[267.5,55.5,3.5,3.5],"c":"force","r":1},{"t":"rect","p":[276.2,53.7,7.1,7.1],"c":"force","r":1},{"t":"rect","p":[287.6,54.6,5.4,5.4],"c":"force","r":1},{"t":"rect","p":[297.2,53.7,7.1,7.1],"c":"force","r":1},{"t":"rect","p":[235.9,65.9,3.6,3.6],"c":"force","r":1},{"t":"rect","p":[243.6,63.1,9.3,9.3],"c":"force","r":1},{"t":"rect","p":[256.1,65.1,5.4,5.4],"c":"force","r":1},{"t":"rect","p":[265.1,63.6,8.4,8.4],"c":"force","r":1},{"t":"rect","p":[275.0,63.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[286.7,64.2,7.0,7.0],"c":"force","r":1},{"t":"rect","p":[299.1,66.1,3.2,3.2],"c":"force","r":1},{"t":"rect","p":[222.5,73.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[234.5,75.0,6.5,6.5],"c":"force","r":1},{"t":"rect","p":[247.4,77.4,1.8,1.8],"c":"force","r":1},{"t":"rect","p":[267.1,76.1,4.3,4.3],"c":"force","r":1},{"t":"rect","p":[277.5,76.0,4.4,4.4],"c":"force","r":1},{"t":"rect","p":[287.1,75.1,6.3,6.3],"c":"force","r":1},{"t":"rect","p":[298.8,76.3,3.8,3.8],"c":"force","r":1},{"t":"rect","p":[224.9,86.4,4.8,4.8],"c":"force","r":1},{"t":"rect","p":[233.1,84.1,9.3,9.3],"c":"force","r":1},{"t":"rect","p":[244.7,85.2,7.1,7.1],"c":"force","r":1},{"t":"rect","p":[256.4,86.4,4.6,4.6],"c":"force","r":1},{"t":"rect","p":[276.7,85.7,6.0,6.0],"c":"force","r":1},{"t":"rect","p":[288.6,87.1,3.3,3.3],"c":"force","r":1},{"t":"rect","p":[299.0,87.0,3.5,3.5],"c":"force","r":1},{"t":"rect","p":[234.1,95.6,7.3,7.3],"c":"force","r":1},{"t":"rect","p":[247.4,98.4,1.8,1.8],"c":"force","r":1},{"t":"rect","p":[256.4,96.9,4.6,4.6],"c":"force","r":1},{"t":"rect","p":[264.5,94.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[277.8,97.3,3.9,3.9],"c":"force","r":1},{"t":"rect","p":[285.5,94.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[225.7,108.2,3.2,3.2],"c":"force","r":1},{"t":"rect","p":[233.1,105.1,9.2,9.2],"c":"force","r":1},{"t":"rect","p":[246.4,107.9,3.7,3.7],"c":"force","r":1},{"t":"rect","p":[256.2,107.2,5.1,5.1],"c":"force","r":1},{"t":"rect","p":[267.1,107.6,4.3,4.3],"c":"force","r":1},{"t":"rect","p":[285.8,105.3,8.9,8.9],"c":"force","r":1},{"t":"rect","p":[299.9,108.9,1.7,1.7],"c":"force","r":1},{"t":"rect","p":[222.6,115.6,9.3,9.3],"c":"force","r":1},{"t":"rect","p":[234.8,117.3,5.9,5.9],"c":"force","r":1},{"t":"rect","p":[243.6,115.6,9.3,9.3],"c":"force","r":1},{"t":"rect","p":[256.7,118.2,4.0,4.0],"c":"force","r":1},{"t":"rect","p":[265.9,116.9,6.7,6.7],"c":"force","r":1},{"t":"rect","p":[276.9,117.4,5.6,5.6],"c":"force","r":1},{"t":"rect","p":[285.5,115.5,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[298.9,118.4,3.7,3.7],"c":"force","r":1},{"t":"rect","p":[223.4,126.9,7.6,7.6],"c":"force","r":1},{"t":"rect","p":[234.9,127.9,5.8,5.8],"c":"force","r":1},{"t":"rect","p":[244.4,126.9,7.7,7.7],"c":"force","r":1},{"t":"rect","p":[256.2,128.2,5.1,5.1],"c":"force","r":1},{"t":"rect","p":[264.5,126.0,9.5,9.5],"c":"force","r":1},{"t":"rect","p":[275.4,126.4,8.7,8.7],"c":"force","r":1},{"t":"rect","p":[285.9,126.4,8.7,8.7],"c":"force","r":1},{"t":"rect","p":[299.3,129.3,2.9,2.9],"c":"force","r":1},{"t":"text","p":[264,160],"s":"x₂","size":16,"c":"ax","i":true},{"t":"arrow","p":[282,38,350,38],"c":"force2","w":2.4,"parte":"a"},{"t":"arrow","p":[350,176,282,176],"c":"accent","w":2.6,"parte":"r"},{"t":"rect","p":[326,52,84.0,84.0],"c":"muted","r":2,"vuoto":true},{"t":"rect","p":[339.0,54.5,5.4,5.4],"c":"muted","r":1},{"t":"rect","p":[348.6,53.6,7.3,7.3],"c":"muted","r":1},{"t":"rect","p":[361.4,55.9,2.7,2.7],"c":"muted","r":1},{"t":"rect","p":[381.7,55.2,4.1,4.1],"c":"muted","r":1},{"t":"rect","p":[391.4,54.4,5.7,5.7],"c":"muted","r":1},{"t":"rect","p":[400.9,53.4,7.6,7.6],"c":"muted","r":1},{"t":"rect","p":[349.0,64.5,6.4,6.4],"c":"muted","r":1},{"t":"rect","p":[359.9,64.9,5.7,5.7],"c":"muted","r":1},{"t":"rect","p":[368.8,63.3,8.9,8.9],"c":"muted","r":1},{"t":"rect","p":[380.1,64.1,7.3,7.3],"c":"muted","r":1},{"t":"rect","p":[392.3,65.8,4.0,4.0],"c":"muted","r":1},{"t":"rect","p":[403.0,66.0,3.4,3.4],"c":"muted","r":1},{"t":"rect","p":[326.5,73.5,9.5,9.5],"c":"muted","r":1},{"t":"rect","p":[340.1,76.6,3.4,3.4],"c":"muted","r":1},{"t":"rect","p":[351.3,77.3,1.9,1.9],"c":"muted","r":1},{"t":"rect","p":[371.0,76.0,4.6,4.6],"c":"muted","r":1},{"t":"rect","p":[381.4,75.9,4.7,4.7],"c":"muted","r":1},{"t":"rect","p":[392.6,76.6,3.2,3.2],"c":"muted","r":1},{"t":"rect","p":[402.7,76.2,4.1,4.1],"c":"muted","r":1},{"t":"rect","p":[328.7,86.2,5.1,5.1],"c":"muted","r":1},{"t":"rect","p":[338.6,85.6,6.4,6.4],"c":"muted","r":1},{"t":"rect","p":[348.4,84.9,7.6,7.6],"c":"muted","r":1},{"t":"rect","p":[360.3,86.3,4.9,4.9],"c":"muted","r":1},{"t":"rect","p":[380.5,85.5,6.4,6.4],"c":"muted","r":1},{"t":"rect","p":[402.9,86.9,3.8,3.8],"c":"muted","r":1},{"t":"rect","p":[339.6,97.1,4.3,4.3],"c":"muted","r":1},{"t":"rect","p":[351.3,98.3,1.9,1.9],"c":"muted","r":1},{"t":"rect","p":[360.3,96.8,4.9,4.9],"c":"muted","r":1},{"t":"rect","p":[368.5,94.5,9.5,9.5],"c":"muted","r":1},{"t":"rect","p":[381.7,97.2,4.1,4.1],"c":"muted","r":1},{"t":"rect","p":[390.8,95.8,6.8,6.8],"c":"muted","r":1},{"t":"rect","p":[329.6,108.1,3.4,3.4],"c":"muted","r":1},{"t":"rect","p":[338.6,106.6,6.3,6.3],"c":"muted","r":1},{"t":"rect","p":[350.3,107.8,4.0,4.0],"c":"muted","r":1},{"t":"rect","p":[360.0,107.0,5.4,5.4],"c":"muted","r":1},{"t":"rect","p":[371.0,107.5,4.6,4.6],"c":"muted","r":1},{"t":"rect","p":[383.1,109.1,1.2,1.2],"c":"muted","r":1},{"t":"rect","p":[391.3,106.8,6.0,6.0],"c":"muted","r":1},{"t":"rect","p":[403.8,108.8,1.8,1.8],"c":"muted","r":1},{"t":"rect","p":[326.5,115.5,9.5,9.5],"c":"muted","r":1},{"t":"rect","p":[340.4,118.9,2.7,2.7],"c":"muted","r":1},{"t":"rect","p":[349.1,117.1,6.4,6.4],"c":"muted","r":1},{"t":"rect","p":[360.6,118.1,4.3,4.3],"c":"muted","r":1},{"t":"rect","p":[369.7,116.7,7.2,7.2],"c":"muted","r":1},{"t":"rect","p":[382.5,119.0,2.4,2.4],"c":"muted","r":1},{"t":"rect","p":[390.6,116.6,7.3,7.3],"c":"muted","r":1},{"t":"rect","p":[402.8,118.3,3.9,3.9],"c":"muted","r":1},{"t":"rect","p":[327.2,126.7,8.1,8.1],"c":"muted","r":1},{"t":"rect","p":[338.7,127.7,6.2,6.2],"c":"muted","r":1},{"t":"rect","p":[349.9,128.4,4.7,4.7],"c":"muted","r":1},{"t":"rect","p":[361.8,129.8,1.9,1.9],"c":"muted","r":1},{"t":"rect","p":[369.9,127.4,6.6,6.6],"c":"muted","r":1},{"t":"rect","p":[380.9,127.9,5.7,5.7],"c":"muted","r":1},{"t":"rect","p":[389.6,126.1,9.3,9.3],"c":"muted","r":1},{"t":"rect","p":[403.2,129.2,3.1,3.1],"c":"muted","r":1},{"t":"text","p":[368,160],"s":"x₃","size":16,"c":"ax","i":true},{"t":"text","p":[212,24],"s":"si aggiunge rumore","size":15,"c":"force2","parte":"a"},{"t":"text","p":[212,200],"s":"una rete impara a toglierlo","size":15,"c":"accent","parte":"r"}]}
---
Si prende un esempio, un tempo e un rumore a caso. La rete vede $x_t$ e $t$, e deve indovinare il rumore aggiunto.

$$\min_\theta\;\mathbb E_{x_0,t,\epsilon}\;\big\lVert\epsilon-\parte{r}{\epsilon_\theta}\big(\parte{a}{\sqrt{\alpha_t}\,x_0+\sqrt{1-\alpha_t}\,\epsilon},\,t\big)\big\rVert^2$$

[a] andata : costa una moltiplicazione e una somma, e fornisce infiniti esercizi con la risposta esatta
[r] ritorno : la rete; un errore quadratico ordinario, senza avversari e senza etichette
:::

**Il ritorno.** Se il rumore stimato è $\hat\epsilon$, la stima dell'esempio pulito è

$$\hat x_0=\frac{x_t-\sqrt{1-\alpha_t}\,\hat\epsilon}{\sqrt{\alpha_t}},\qquad x_{t-1}=\sqrt{\alpha_{t-1}}\,\hat x_0+\sqrt{1-\alpha_{t-1}}\,\hat\epsilon.$$

Si toglie il rumore stimato e se ne rimette un po' meno. Alcune versioni aggiungono a ogni passo una piccola dose di caso nuovo.

::: legge Ottimalità della media condizionata
Fra tutte le funzioni di $x_t$, quella che rende minimo l'errore quadratico è la media delle immagini pulite compatibili con ciò che si vede:

$$\hat x_0(x_t)=\mathbb E[x_0\mid x_t].$$

Se gli esempi possibili sono $x^{(1)},\dots,x^{(n)}$, è una media pesata, con pesi proporzionali a $e^{-\lVert x_t-\sqrt{\alpha_t}x^{(i)}\rVert^2/2(1-\alpha_t)}$.
:::

Sono gli stessi pesi dell'attenzione: il punto rumoroso è la domanda, gli esempi sono chiavi e valori. Con molto rumore i pesi sono quasi uguali e la stima è la media di tutto. Con poco rumore uno solo vince.

**Da dove viene la novità.** Lo scultore perfetto ricopia. Una rete vera sbaglia un poco: ha meno pesi di quanti ne servirebbero per ricordare tutto, e le sue stime **raccordano** esempi vicini. Quell'imprecisione regolare, simile all'alone del laboratorio, è ciò che chiamiamo generalizzare.

::: approfondimento Origine termodinamica del metodo
L'idea è di Jascha Sohl-Dickstein e colleghi, nel $2015$, ispirata alla fisica dei sistemi lontani dall'equilibrio: rovinare lentamente e invertire. Nel $2019$ Yang Song e Stefano Ermon impararono una quantità parente, la direzione in cui la probabilità cresce. Nel $2020$ Jonathan Ho, Ajay Jain e Pieter Abbeel mostrarono che prevedere il rumore con un semplice errore quadratico dà immagini di grande qualità. Due anni dopo il metodo era dentro i programmi che trasformano una frase in un'immagine.
:::

## Le dimostrazioni {#dimostrazione}

**La varianza resta uno.** Se $x_0$ ha varianza $1$ ed è indipendente da $\epsilon$, la varianza di $x_t$ è $\alpha_t+(1-\alpha_t)=1$ a ogni tempo. La rete riceve sempre numeri della stessa grandezza. $\square$

**Tanti passi piccoli o uno grande.** Un passo $x'=\sqrt a\,x+\sqrt{1-a}\,\epsilon_1$ seguito da $x''=\sqrt b\,x'+\sqrt{1-b}\,\epsilon_2$ dà

$$x''=\sqrt{ab}\,x+\sqrt{b(1-a)}\,\epsilon_1+\sqrt{1-b}\,\epsilon_2.$$

I due rumori sono indipendenti, e la loro somma è una campana di varianza $b-ab+1-b=1-ab$. È un passo solo, con prodotto $ab$: per questo si può saltare a qualunque tempo. $\square$

**La media vince.** Per ogni valore osservato, $\mathbb E[(x_0-c)^2]=\mathbb E[(x_0-m)^2]+(m-c)^2$, con $m=\mathbb E[x_0\mid x_t]$: il minimo è in $c=m$. I pesi vengono da Bayes, con esempi ugualmente probabili e rumore gaussiano. $\square$

**Lo scultore perfetto ricopia.** Per $t\to0$ si ha $1-\alpha_t\to0$: nei pesi l'esempio più vicino a $x_t$ domina di un fattore che cresce senza limite, e $\hat x_0$ tende a quell'esempio. L'ultimo passo porta il punto proprio lì, tranne dai pochi punti equidistanti. $\square$

## Esempi svolti {#esempi}

::: esempio Aggiunta del rumore e ricostruzione
Un quadretto vale $x_0=2$. Con $\alpha_t=0{,}64$ e rumore $\epsilon=-0{,}5$, quanto vale $x_t$? Se la rete stima $\hat\epsilon=-0{,}4$, quale valore pulito ricostruisce?

**Lo sporco.** $0{,}8\cdot2+0{,}6\cdot(-0{,}5)=1{,}3$.

**La stima.** $\tfrac{1{,}3+0{,}6\cdot0{,}4}{0{,}8}=1{,}925$.

**La lettura.** Un errore di $0{,}1$ sul rumore diventa $0{,}075$ sul valore. Con $\alpha_t=0{,}01$ lo stesso errore sarebbe diventato quasi $1$: all'inizio le stime sono incerte, e si fanno passi piccoli.
:::

::: esempio Stima ottima con due esempi
Gli unici esempi possibili sono $-1$ e $1$. Si vede $x_t=0{,}5$. Qual è la stima migliore con $\alpha_t=0{,}5$? E con $\alpha_t=0{,}95$?

**I pesi.** Il loro rapporto è $e^{2x_t\sqrt{\alpha_t}/(1-\alpha_t)}$, quindi $\hat x_0=\tanh\tfrac{x_t\sqrt{\alpha_t}}{1-\alpha_t}$.

**Con $0{,}5$.** $\tanh0{,}707\approx 0{,}61$. **Con $0{,}95$.** $\tanh9{,}75\approx 1$.

**La lettura.** A metà rumore la stima è un valore che **nessun** esempio ha, una media fra le due possibilità. Quando il rumore cala, la scelta è fatta.
:::

::: esempio Tempo di generazione di un'immagine
Una rete impiega $0{,}05$ secondi per una stima. Quanto ci vuole per un'immagine con $1000$ passi? E con $25$? Una rete addestrata con la gara, che impiega lo stesso tempo, quante ne produce intanto?

**I tempi.** $50$ secondi e $1{,}25$ secondi.

**L'altra** ne produce una ogni $0{,}05$ secondi: $1000$ contro una, oppure $25$ contro una.

**La lettura.** Ridurre i passi senza perdere qualità è una delle ricerche più attive: si insegna a una rete a fare in un passo ciò che un'altra fa in molti.
:::

```python Copiare o inventare
from math import cos, exp, pi, sqrt
from random import Random

esempi = [-1.6, -1.2, 0.9, 1.0, 1.5]

def pulito(x, a, alone):
    larga = a * alone ** 2 + 1 - a
    d = [(x - sqrt(a) * e) ** 2 / (2 * larga) for e in esempi]
    w = [exp(min(d) - v) for v in d]
    t = sqrt(a) * alone ** 2 / larga
    return sum(p * (e + t * (x - sqrt(a) * e)) for p, e in zip(w, esempi)) / sum(w)

def genera(x, alone, passi=200):
    for k in range(passi, 0, -1):
        a, b = (cos(pi / 2 * 0.999 * j / passi) ** 2 for j in (k, k - 1))
        x0 = pulito(x, a, alone)
        x = sqrt(b) * x0 + sqrt(1 - b) * (x - sqrt(a) * x0) / sqrt(1 - a)
    return x

r = Random(1)
rumori = [r.gauss(0, 1) for _ in range(8)]
for alone in (0, 0.2):
    print(alone, " ".join(f"{genera(x, alone):6.2f}" for x in rumori))
>>> uscita
0   1.50   1.50   0.90  -1.20  -1.60   0.90  -1.60  -1.60
0.2   1.50   1.56   0.85  -1.35  -1.53   0.83  -1.49  -1.66
```

Gli stessi otto rumori, due scultori. Con alone nullo ogni numero è uno dei cinque esempi. Con l'alone nascono valori nuovi attorno a loro.

## Gli errori tipici {#errori}

::: errore Eliminazione del rumore in un solo passo
La prima stima, da rumore puro, è una macchia: la media di tutte le immagini. L'immagine nasce perché la stima si corregge a ogni passo, su un punto sempre meno sporco.
:::

::: errore Errore minimo e copia degli esempi
Sugli esempi di addestramento l'errore minimo possibile è quello di chi ricopia. Una rete che ci arriva ha smesso di inventare. Si controlla l'errore su esempi tenuti da parte, e la distanza delle immagini prodotte da quelle viste.
:::

::: errore Livello di rumore non comunicato
La rete deve sapere quanto rumore aspettarsi: lo stesso punto grigio va trattato in modo diverso al passo $3$ e al passo $900$. Il tempo $t$ entra come ingresso, di solito con un segno a onde come quello dei posti in un testo.
:::

## Esercizi {#esercizi}

::: esercizio Ampiezza del segnale e del rumore [base]
Con $\alpha_t=0{,}36$, per quanto si moltiplicano l'immagine e il rumore? Quale $\alpha_t$ dà pesi uguali?
>>> soluzione
**I fattori.** $0{,}6$ e $\sqrt{0{,}64}=0{,}8$.
---
**Uguali** per $\alpha_t=0{,}5$, con $0{,}707$ ciascuno.
:::

::: esercizio Composizione di due passi di rumore [base]
Un passo conserva $a=0{,}9$, il seguente $b=0{,}8$. A quale passo unico equivalgono? Quanti passi con $a=0{,}98$ servono per scendere sotto $0{,}01$?
>>> soluzione
**Il prodotto.** $0{,}72$.
---
**Quanti.** $\tfrac{\ln0{,}01}{\ln0{,}98}\approx 227{,}9$: servono $228$ passi.
:::

::: esercizio Stima ottima con tre esempi [medio]
Gli esempi sono $0$, $3$ e $6$, e si vede $x_t=1$ con $\alpha_t=0{,}04$. Calcola i pesi e la stima. Perché somiglia alla media, anche se $x_t=1$ sembra indicare un esempio preciso?
>>> soluzione
**Le distanze.** I centri sono $0{,}2\cdot(0,3,6)=(0;0{,}6;1{,}2)$, la varianza $0{,}96$. Esponenti: $\tfrac{1}{1{,}92}=0{,}521$; $\tfrac{0{,}16}{1{,}92}=0{,}083$; $\tfrac{0{,}04}{1{,}92}=0{,}021$.
---
**I pesi.** $0{,}594$; $0{,}920$; $0{,}979$, somma $2{,}493$. La stima è $\tfrac{3\cdot0{,}920+6\cdot0{,}979}{2{,}493}\approx 3{,}46$.
---
**Il motivo.** Il segno è schiacciato di cinque volte e il rumore copre le differenze: i tre esempi restano quasi alla pari, e la loro media è $3$.
:::

::: esercizio Completamento di un'immagine [medio]
Hai un generatore dal rumore e una foto con un angolo strappato. Come useresti i passi per riempire l'angolo in modo coerente con il resto, senza riaddestrare nulla? Perché il risultato cambia ogni volta?
>>> soluzione
**Il metodo.** Si parte da rumore. A ogni passo si sostituisce la parte conosciuta con la foto vera, **sporcata** alla quantità di rumore di quel passo, e si lascia che la rete pulisca tutto insieme.
---
**La coerenza** viene dal fatto che la stima di ogni quadretto usa tutti gli altri, e la parte conosciuta guida l'angolo.
---
**La varietà** viene dal rumore di partenza: più di un angolo è compatibile con la stessa foto, e ognuno è un'invenzione plausibile. Il vero contenuto dell'angolo resta sconosciuto.
:::

::: esercizio Formula di Tweedie [avanzato]
Sia $p_t$ la distribuzione di $x_t$. Mostra che $\nabla\ln p_t(x)=-\tfrac{\mathbb E[\epsilon\mid x_t=x]}{\sqrt{1-\alpha_t}}$. Che cosa significa per una rete che prevede il rumore?
>>> soluzione
**La distribuzione.** $p_t(x)=\mathbb E_{x_0}\big[c\,e^{-\lVert x-\sqrt{\alpha_t}x_0\rVert^2/2(1-\alpha_t)}\big]$.
---
**Il gradiente.** Derivando sotto la media esce il fattore $-\tfrac{x-\sqrt{\alpha_t}x_0}{1-\alpha_t}=-\tfrac{\epsilon}{\sqrt{1-\alpha_t}}$. Dividendo per $p_t(x)$ i pesi diventano quelli di Bayes, e resta la media condizionata.
---
**Il significato.** Prevedere il rumore è lo stesso che conoscere, in ogni punto, in quale direzione la probabilità cresce. Togliere rumore vuol dire salire verso le immagini più probabili.
:::

## Hai capito? {#domande}

::: domanda Necessità di molti passi
Perché non si passa dal rumore puro all'immagine con una sola stima?
( ) Perché la rete è troppo lenta. | Un passo solo sarebbe il modo più veloce.
( ) Perché ogni passo aggiunge un oggetto. | I passi rendono più nitido tutto insieme, dalle forme grandi ai dettagli.
(x) Perché la prima stima è la media di tutte le possibilità. | Con tanto rumore ogni immagine è compatibile; la scelta si fa un poco alla volta.
:::

::: domanda Errore di addestramento minimo teorico
Una rete enorme raggiunge sugli esempi di addestramento lo stesso errore dello scultore perfetto. Che cosa ti aspetti dalle sue immagini?
( ) Rumore. | L'errore è minimo: il rumore sa toglierlo benissimo.
( ) Le migliori immagini nuove possibili. | Le immagini nuove nascono dalle stime che raccordano esempi vicini.
(x) Copie degli esempi visti. | Quell'errore si raggiunge soltanto sapendo quali sono gli esempi, uno per uno.
:::

::: domanda Generazione deterministica
Usi la versione senza caso aggiunto e parti due volte dallo stesso rumore. Che cosa ottieni?
( ) La stessa immagine, con dettagli diversi. | Ogni passo è un calcolo determinato: coincidono anche i dettagli.
(x) La stessa immagine. | Il rumore iniziale fa da indirizzo dell'immagine.
( ) Due immagini diverse, perché il modello è casuale. | Il caso sta tutto nel punto di partenza.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Rovinare è facile e fornisce esercizi infiniti: indovina il rumore che ho aggiunto.
- Si genera partendo da rumore puro e togliendone un poco alla volta.
- La stima migliore è una media delle immagini compatibili, con gli stessi pesi dell'attenzione.
- Uno stimatore perfetto ricopia gli esempi; le immagini nuove vengono da un'imprecisione regolare.
:::

**Prima di questa lezione**: [Apprendimento di una distribuzione](unit:modelli-generativi-2); [Meccanismo di attenzione](unit:transformer-2).

**Dopo questa lezione**: [Generazione guidata e impronte nei testi](unit:modelli-generativi-4).

**Per approfondire**: J. Ho, A. Jain, P. Abbeel, «Denoising Diffusion Probabilistic Models», 2020; J. Song, C. Meng, S. Ermon, «Denoising Diffusion Implicit Models», 2020; S. Prince, *Understanding Deep Learning*, capitolo 18.
