---
id: m13
titolo: Le reti del cantiere
sottotitolo: Un caso di progetto sulla sicurezza dei lavori in quota all'avamposto abbandonato che la colonia ricostruisce, con tre modi di fermare una caduta confrontati con l'impulso, l'energia e la gravità forte del pianeta
tipo: caso
livello: applica
minuti: 45
luogo: sito:abbandonato
concetti: impulso di una forza; teorema dell'impulso; forza media in un urto; quantità di moto; energia cinetica negli urti
fonti: Libro della galassia, capitolo «Quantità di moto e urti», paragrafo «Quantità di moto e impulso»; norma EN 355 sui dissipatori di energia per la protezione contro le cadute; Occupational Safety and Health Administration, 29 CFR 1926.502, limiti della forza di arresto; dati del caso di fantasia
c-pw: 90*g
c-v3: sqrt(2*g*3)
c-v3e: sqrt(2*9.80665*3)
c-p3: 90*sqrt(2*g*3)
c-fa: 90*g*(1+3/0.05)
c-fb: 90*g*(1+3/1.0)
c-tb: 2*1.0/sqrt(2*g*3)
c-fc: 90*g*(1+1.8/1.0)
c-fce: 90*9.80665*(1+1.8/1.0)
c-ft: 0.5*g*20/0.002
---
## Il cantiere {#cantiere}

L'avamposto della costa est, abbandonato vent'anni fa quando una tempesta ne distrusse il molo, sta per tornare in uso: la colonia vuole farne una base per la pesca d'altura. Il primo lavoro è la ricostruzione della torre di segnalazione, alta dodici metri, sulla quale una squadra lavorerà per settimane. Teodora Lungu è responsabile della sicurezza del cantiere, e deve decidere come proteggere chi lavora in quota da una caduta. Il pianeta, con la sua gravità più forte di quella terrestre, rende il problema più serio che sulla Terra.

## Che cosa significa fermare una caduta {#caduta}

Un operaio di 90 chilogrammi, con l'attrezzatura, che scivola da un ponteggio e cade per tre metri, arriva in fondo alla caduta a una velocità di $\sqrt{2 g h}$, circa {{v3|2}} m/s su {{pianeta}}, contro i circa {{v3e|2}} m/s che raggiungerebbe sulla Terra. La sua quantità di moto vale circa {{p3|0}} kg·m/s, e qualunque sistema lo fermi deve togliergliela. Il teorema dell'impulso dice che l'impulso necessario è sempre lo stesso; la scelta del sistema decide soltanto in quanto tempo, e quindi con quale forza, la quantità di moto viene tolta.

C'è anche un secondo modo di guardare lo stesso problema, con l'energia. Il sistema di arresto deve dissipare l'energia potenziale persa nella caduta, compresa quella persa mentre il sistema si deforma. Se il corpo, dopo la caduta libera di altezza $h$, viene fermato in uno spazio $d$ da una forza media $F$, il bilancio dà $F\,d = m g (h + d)$, cioè

$$ F = m g\left(1 + \frac{h}{d}\right) . $$

La forza media è il peso del corpo moltiplicato per un fattore che dipende dal rapporto fra l'altezza della caduta e lo spazio di arresto. È la formula su cui Teodora confronta le soluzioni.

## Tre soluzioni {#soluzioni}

**Una piattaforma rigida.** La soluzione più semplice è una piattaforma di legno tre metri sotto il piano di lavoro. Un corpo che cade su una superficie rigida si ferma in pochi centimetri, quelli che la carne e le ossa riescono a comprimere. Con cinque centimetri di arresto, la forza media vale circa {{fa|0}} N, una sessantina di volte il peso, abbastanza per fratture gravi. La piattaforma impedisce di cadere più in basso, e ferma la caduta in modo pericoloso.

**Una rete di sicurezza.** Una rete tesa tre metri sotto il piano di lavoro si deforma sotto il corpo che la colpisce, e lo ferma in un tratto molto più lungo. Con un metro di cedimento, la forza media scende a circa {{fb|0}} N, quattro volte il peso del corpo, e l'arresto dura circa {{tb|2}} s. È un urto sopportabile per un corpo umano, che si distribuisce su tutta la superficie a contatto con la rete. La rete ha però due difetti: va montata sotto tutta l'area di lavoro, e lascia senza protezione chi cade fuori dal suo bordo, per esempio verso l'esterno della torre.

**Un'imbracatura con dissipatore.** Ogni operaio indossa un'imbracatura collegata, con una fune corta, a un punto di ancoraggio sopra di lui. Se scivola, cade liberamente finché la fune si tende, per circa un metro e ottanta, poi un dissipatore di energia, una fascia cucita che si strappa progressivamente, lo frena lungo un metro. La forza media vale circa {{fc|0}} N. Le norme sulla sicurezza fissano un limite alla forza che un sistema di arresto può trasmettere al corpo: sei kilonewton secondo la norma europea sui dissipatori di energia, circa otto kilonewton secondo le regole statunitensi per le imbracature. Il valore calcolato è sotto entrambi i limiti.

## La gravità del pianeta {#gravita}

Tutte le forze calcolate sono proporzionali alla gravità, perché proporzionali al peso del corpo. Sulla Terra la stessa imbracatura, con la stessa caduta e lo stesso dissipatore, trasmetterebbe una forza media di circa {{fce|0}} N; su {{pianeta}} la forza è un quinto più grande. Un dissipatore progettato sulla Terra per restare sotto il limite con un margine stretto, su un pianeta più pesante, potrebbe superarlo. Teodora ordina quindi dissipatori più lunghi di quelli terrestri, che allungano lo spazio di arresto e riportano la forza al valore previsto dalle norme.

C'è anche un effetto meno ovvio. A parità di altezza di caduta, il corpo arriva con una quantità di moto maggiore che sulla Terra, perché la velocità cresce con la radice della gravità; la durata dell'arresto, con lo stesso cedimento, si accorcia. La forza è maggiore sia perché la quantità di moto è maggiore, sia perché il tempo per toglierla è più breve.

## Gli oggetti che cadono {#oggetti}

Il cantiere ha un secondo rischio: gli attrezzi che cadono dall'alto su chi lavora sotto la torre. Una chiave di mezzo chilogrammo che cade da venti metri arriva a terra con una quantità di moto modesta, ma se colpisce un casco e si ferma in due millimetri, la forza media è di circa {{ft|0}} N, concentrata in un punto. Il casco funziona allungando l'arresto: il guscio rigido distribuisce la forza su un'area larga, e l'imbottitura interna, schiacciandosi per qualche centimetro, riduce la forza sulla testa di una decina di volte. Teodora aggiunge al progetto i fermapiedi lungo i bordi dei ponteggi e le cordicelle che legano gli attrezzi ai polsi.

## Una prova sul campo {#prova}

Prima di approvare le reti, Teodora ne fa una prova con un sacco di sabbia di novanta chilogrammi, lasciato cadere da tre metri sulla rete montata sotto il ponteggio. Un accelerometro fissato al sacco registra la decelerazione durante l'arresto. Il grafico mostra una curva a campana, con un picco di circa sei volte l'accelerazione di gravità del pianeta e una durata di circa ventiquattro centesimi di secondo. L'area sotto la curva, moltiplicata per la massa, dà l'impulso della forza risultante, e coincide entro il cinque per cento con la quantità di moto del sacco all'arrivo: il teorema dell'impulso verificato con un sacco di sabbia. Il picco, circa il doppio della decelerazione media, conferma la regola pratica dei paraurti: la forza massima di un arresto è sempre maggiore di quella media, e il progetto va verificato sul picco.

## La decisione {#decisione}

Il progetto finale combina le soluzioni: imbracature con dissipatori allungati per chi lavora sulla torre, reti sotto le zone di lavoro più ampie, caschi obbligatori per chiunque entri nel cantiere, attrezzi legati e fermapiedi sui ponteggi. Il criterio di tutte le scelte è lo stesso: la quantità di moto di un corpo che cade va tolta, e il modo meno pericoloso di toglierla è allungare il tempo e lo spazio dell'arresto.

## Domande per la discussione {#domande}

::: esercizio La rete più vicina [base]
Se la rete fosse montata due metri sotto il piano di lavoro invece di tre, con lo stesso cedimento di un metro, quale forza media fermerebbe l'operaio?
>>> soluzione
$F = m g (1 + 2/1) = 3\,m g$, circa 3160 N, tre volte il peso invece di quattro.
:::

::: esercizio Il dissipatore per il pianeta [medio]
Quale lunghezza di arresto deve avere il dissipatore perché, con 1,8 m di caduta libera, la forza media su {{pianeta}} sia la stessa che sulla Terra con un arresto di 1 m?
>>> soluzione
Sulla Terra $F = 90 \times 9{,}81 \times 2{,}8 \approx 2470$ N. Sul pianeta serve $90 \times {{g|2}} \times (1 + 1{,}8/d) = 2470$, cioè $1 + 1{,}8/d \approx 2{,}34$, da cui $d \approx 1{,}34$ m.
:::
