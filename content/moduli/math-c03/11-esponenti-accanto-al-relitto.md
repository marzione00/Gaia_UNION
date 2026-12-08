---
id: m11
titolo: Esponenti accanto al relitto
sottotitolo: Dialogo fra le due metà di un rimorchiatore minerario precipitato, su come le potenze con esponente frazionario trasformano le formule della velocità di fuga e della caduta in leggi di scala, e su perché una calcolatrice rifiuta la radice cubica di un numero negativo
tipo: dialogo
livello: approfondisci
minuti: 30
luogo: sito:relitto
concetti: potenze con esponente razionale; leggi di scala; indice pari e indice dispari; proprietà del prodotto e del quoziente; approssimazione e cifre significative
fonti: Matematica di base, dispensa del corso, capitolo «Radicali», paragrafi «Potenze con esponente razionale» e «Indice pari e indice dispari»; il dialogo è di fantasia
c-ek: vesc^2/2
c-rr: R/6371
c-vt: 11.19*R/6371
c-v500: sqrt(2*g*500)
c-v2k: sqrt(2*g*2000)
---
## La scena {#scena}

Il Naufragium Vaora è un rimorchiatore minerario della stessa classe di quelli che servono ancora il sistema. È precipitato quattordici anni fa durante la discesa verso {{colonia}}, per un guasto ai motori di frenata. Con un'aria di {{pBar|3}} bar l'atmosfera frena pochissimo, la discesa dipendeva tutta dai motori, e allo schianto lo scafo si è spezzato in due. Le due metà giacciono a qualche decina di metri l'una dall'altra.

Tiziano Ravizza sta misurando la distanza fra i due tronconi per la carta dei siti. Elena Castagnola e Nora Buscaglia lo raggiungono, e Nora legge ad alta voce il cartello della colonia: recuperare lo scafo richiederebbe di portarlo oltre la velocità di fuga del pianeta, {{vesc|1}} km/s.

## Il dialogo {#dialogo}

**Nora.** Da dove viene quel numero? Sulla Terra la velocità di fuga è 11,2 km/s. Qui è un po' meno, ma perché proprio così?

**Tiziano.** C'è una formula: $v=\sqrt{2GM/R}$, con $M$ la massa del pianeta, $R$ il raggio e $G$ la costante di gravitazione. È la velocità con cui un oggetto lanciato dalla superficie arriva molto lontano senza ricadere, trascurando l'aria.

**Elena.** Prova a riscriverla senza il simbolo di radice. La radice quadrata è la potenza con esponente un mezzo.

**Nora.** Allora $v=(2GM/R)^{1/2}$. E per le proprietà delle potenze posso distribuire l'esponente: $v=(2G)^{1/2}\,M^{1/2}\,R^{-1/2}$.

**Elena.** Puoi farlo perché tutte le grandezze sono positive. Le regole $(ab)^r=a^rb^r$ e $(a^r)^s=a^{rs}$, con esponenti frazionari, valgono per basi positive. Che cosa ti dice questa forma?

**Nora.** Che se la massa quadruplica, la velocità raddoppia. E se il raggio quadruplica, a parità di massa, la velocità si dimezza.

**Tiziano.** Ma un pianeta più grande, in genere, è anche più massiccio. Le due cose si compensano in parte.

**Elena.** Allora facciamo un'ipotesi: due pianeti con la stessa densità media $\rho$. La massa è densità per volume, $M=\tfrac43\pi\rho R^3$. Sostituisci.

**Nora.** $v=(2G)^{1/2}\left(\tfrac43\pi\rho\right)^{1/2}R^{3/2}\,R^{-1/2}$. Gli esponenti di $R$ si sommano: tre mezzi meno un mezzo fa uno. Quindi $v=\left(\tfrac83\pi G\rho\right)^{1/2}R$.

**Tiziano.** A parità di densità, la velocità di fuga è proporzionale al raggio. Con le radici scritte in colonna non me ne sarei accorto.

**Elena.** Controlliamolo con i numeri. Il raggio di questo pianeta è circa {{rr|3}} volte quello terrestre. Se la densità fosse uguale, la velocità di fuga sarebbe $11{,}19\cdot{{rr|3}}\approx{{vt|2}}$ km/s.

**Nora.** E il cartello dice {{vesc|1}}. Quasi lo stesso numero.

**Elena.** Vuol dire che la densità media del pianeta è molto vicina a quella della Terra, circa 5500 chilogrammi al metro cubo. Una legge di scala ci ha detto qualcosa sull'interno del pianeta, sotto i nostri piedi, a partire da due numeri letti su un cartello.

**Nora.** Posso chiedere una cosa che mi confonde? Ieri ho scritto sulla calcolatrice $(-8)^{1/3}$ e mi ha dato errore. Eppure $-2$ al cubo fa $-8$.

**Elena.** La radice cubica di $-8$ esiste, perché l'indice è dispari, e vale $-2$. La tua calcolatrice però riceve un terzo come 0,333333, con un numero finito di cifre: una frazione il cui denominatore è una potenza di dieci, quindi un numero pari. Per lei stai chiedendo una radice di indice pari di un numero negativo, e si ferma.

**Tiziano.** Per questo nei programmi della colonia usiamo una funzione separata, la radice cubica, che accetta anche i negativi.

**Elena.** Ed è anche il motivo per cui la scrittura $a^{m/n}$ si usa di regola soltanto con basi positive. Con basi negative il risultato dipenderebbe dalla forma della frazione: $1/3$ e $2/6$ sono uguali come numeri, ma $\sqrt[3]{-8}=-2$ mentre $\sqrt[6]{(-8)^2}=\sqrt[6]{64}=2$.

**Nora.** Torno al relitto. Se il rimorchiatore fosse caduto senza motori da 500 metri, a che velocità avrebbe toccato il suolo?

**Tiziano.** Senza aria, $v=\sqrt{2gh}$. Qui sono circa {{v500|0}} metri al secondo.

**Elena.** Scrivila come potenza: $v=(2g)^{1/2}h^{1/2}$. Che cosa succede se l'altezza quadruplica?

**Nora.** La velocità raddoppia. Da 2000 metri sarebbero circa {{v2k|0}} metri al secondo. Sulla Terra l'aria lo avrebbe frenato, qui quasi per niente.

**Tiziano.** E la velocità di fuga? Quanta energia serve per ogni chilogrammo?

**Elena.** L'energia cinetica per chilogrammo è $v^2/2$. Con {{vesc|1}} km/s fanno circa {{ek|0}} milioni di joule per ogni chilogrammo di scafo. È una delle ragioni per cui il relitto resta qui.

## Perché un mezzo {#mezzo}

Nora, rileggendo il quaderno, chiede perché la radice quadrata sia proprio la potenza un mezzo, e Elena glielo mostra con le regole delle potenze. Se si vuole che la regola $(a^r)^s=a^{rs}$ continui a valere anche con esponenti frazionari, allora $(a^{1/2})^2$ deve dare $a^1=a$. Il numero $a^{1/2}$ è dunque un numero il cui quadrato è $a$, e per $a>0$ si sceglie quello positivo, cioè $\sqrt a$. Con lo stesso ragionamento $a^{1/n}=\sqrt[n]a$ e $a^{m/n}=(\sqrt[n]a)^m$. La definizione nasce dalle regole già note, perché è l'unica compatibile con esse, e per questo le regole continuano a funzionare.

## Il controllo delle unità {#unita}

Prima di andarsene, Elena chiede a Nora di controllare che la formula della velocità di fuga dia davvero una velocità. La costante $G$ si misura in $\text{m}^3\,\text{kg}^{-1}\,\text{s}^{-2}$; moltiplicata per una massa e divisa per una lunghezza dà $\text{m}^2\,\text{s}^{-2}$, e la potenza un mezzo di questa unità è $\text{m}\,\text{s}^{-1}$. Gli esponenti frazionari si applicano alle unità con le stesse regole che valgono per i numeri, e il controllo delle unità diventa un controllo degli esponenti: se alla fine una velocità uscisse in metri alla tre mezzi al secondo, ci sarebbe un errore nei passaggi.

La stessa verifica sulla legge $v\propto R$ a densità costante richiede un passo in più: $G\rho$ ha unità $\text{s}^{-2}$, la sua radice $\text{s}^{-1}$, e moltiplicata per un raggio dà di nuovo metri al secondo.

## Che cosa resta {#bilancio}

Scrivere le radici come potenze con esponente frazionario permette di applicare tutte le regole delle potenze e di leggere subito come una grandezza dipende dalle altre: esponente un mezzo significa che quadruplicare la causa raddoppia l'effetto, esponente uno significa proporzionalità diretta. La conversione richiede basi positive, e la calcolatrice di Nora lo ha ricordato nel modo più brusco. Il confronto fra la velocità di fuga prevista e quella misurata ha dato, quasi gratis, un'informazione sulla densità del pianeta.

## Domande di controllo {#controllo}

::: esercizio Un pianeta doppio [avanzato]
Un pianeta ha lo stesso raggio della Terra e massa doppia. Quanto vale la sua velocità di fuga? E un pianeta con la stessa densità della Terra e raggio doppio?
>>> soluzione
Nel primo caso $v\propto M^{1/2}$ a raggio fissato, quindi la velocità cresce di $\sqrt2\approx1{,}41$: circa 15,8 km/s. Nel secondo caso, a densità fissata, $v\propto R$, quindi la velocità raddoppia: circa 22,4 km/s. La massa di quel pianeta sarebbe otto volte quella terrestre.
:::

::: esercizio Esponenti e unità [avanzato]
Il tempo di caduta da un'altezza $h$ è $t=(2h/g)^{1/2}$. Scrivi come cambia $t$ se $h$ diventa nove volte maggiore, e controlla che l'espressione abbia le unità di un tempo.
>>> soluzione
Poiché $t\propto h^{1/2}$, l'altezza moltiplicata per nove triplica il tempo. Per le unità: $h/g$ ha unità $\text{m}/(\text{m}\,\text{s}^{-2})=\text{s}^2$, e la potenza un mezzo dà secondi.
:::

::: esercizio Due scritture della stessa frazione [avanzato]
Calcola $64^{1/3}$ e $64^{2/6}$, poi $(-64)^{1/3}$ come radice cubica e $\sqrt[6]{(-64)^2}$. Che cosa mostra il confronto?
>>> soluzione
Per la base positiva le due scritture danno entrambe 4. Per la base negativa la radice cubica dà $-4$, mentre $\sqrt[6]{(-64)^2}=\sqrt[6]{4096}=4$. Con basi negative la forma dell'esponente cambia il risultato, e per questo le potenze con esponente frazionario si definiscono per basi positive.
:::
