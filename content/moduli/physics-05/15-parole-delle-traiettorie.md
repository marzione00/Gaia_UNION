---
id: m15
titolo: Parole delle traiettorie
sottotitolo: Glossario ragionato dei termini usati sul pianeta, ciascuno con un esempio e con l'equivoco che aiuta a evitare
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: composizione di moti; moto parabolico; tempo di volo; altezza massima; gittata; moto circolare uniforme; periodo, frequenza e velocità angolare; accelerazione centripeta; componenti tangenziale e normale dell'accelerazione; moto relativo nei lanci; limiti delle idealizzazioni cinematiche
fonti: Libro della galassia, capitolo «Traiettorie e lanci», sezioni «Glossario» e «Formulario ragionato»
---
## Come leggere il glossario {#uso}

Le voci seguono l'ordine dei moduli del pianeta, dai lanci al moto circolare. Ogni voce dà una definizione breve, un esempio preso dal pianeta e, quando serve, l'equivoco più frequente. Le parole in corsivo rimandano ad altre voci. Molte parole del glossario hanno nella lingua di tutti i giorni un significato più vago: gittata, traiettoria, accelerazione. Nei moduli del pianeta hanno sempre il significato preciso dato qui, con le loro unità di misura, e conviene usarle allo stesso modo nelle relazioni e nei problemi, per non confondere chi legge.

## Lanci {#lanci}

**Composizione dei moti.** Il principio secondo cui un moto nel piano si può studiare come somma di due moti in direzioni perpendicolari, indipendenti fra loro. Vale quando le accelerazioni nelle due direzioni non dipendono l'una dall'altra, come per la gravità senza aria.

**Proiettile.** Qualunque oggetto lanciato e poi lasciato muovere sotto la sola azione della gravità: una sfera, un getto d'acqua, una sagola, un pacco sganciato da un drone. La parola non implica un'arma.

**Lancio orizzontale.** Lancio con velocità iniziale orizzontale da un'altezza $h$. Il *tempo di volo* vale $\sqrt{2h/g}$, qualunque sia la velocità.

**Lancio obliquo.** Lancio con velocità iniziale inclinata di un angolo $\theta$ sull'orizzontale. Le componenti iniziali valgono $v_0\cos\theta$ e $v_0\sin\theta$.

**Traiettoria.** La curva descritta dal proiettile. Senza aria, è un arco di parabola, con equazione $y = x\tan\theta - g x^2/(2v_0^2\cos^2\theta)$. Va distinta dalla *legge oraria*, che dice anche quando il proiettile passa per ogni punto.

**Vertice.** Il punto più alto della traiettoria, in cui la componente verticale della velocità si annulla. La velocità nel vertice vale $v_0\cos\theta$ e resta diversa da zero, salvo per un lancio verticale.

**Tempo di volo.** La durata del volo. A quota costante vale $2v_0\sin\theta/g$.

**Altezza massima.** La quota del vertice rispetto al punto di lancio, $v_0^2\sin^2\theta/(2g)$.

**Gittata.** La distanza orizzontale fra il punto di lancio e il punto di arrivo. A quota costante vale $v_0^2\sin 2\theta/g$, ed è massima a 45 gradi senza aria. Due *angoli gemelli*, che differiscono di uguali quantità da 45 gradi, danno la stessa gittata ideale.

**Parabola di sicurezza.** La curva che racchiude tutte le traiettorie possibili con una data velocità di lancio. I punti sotto di essa si raggiungono con due angoli, quelli sulla curva con uno solo, quelli fuori con nessuno.

**Velocità relativa.** La velocità di un oggetto misurata da un osservatore in moto, uguale alla differenza vettoriale fra la velocità dell'oggetto e quella dell'osservatore rispetto al suolo. Spiega la pioggia obliqua vista da un rover e il pacco che cade davanti al bersaglio.

## Moto circolare {#circolare}

**Moto circolare uniforme.** Moto lungo una circonferenza con velocità costante in modulo. È accelerato, perché la direzione della velocità cambia.

**Periodo e frequenza.** Il periodo $T$ è la durata di un giro; la frequenza $f = 1/T$ è il numero di giri al secondo, in hertz.

**Velocità angolare.** L'angolo descritto dal raggio nell'unità di tempo, $\omega = 2\pi/T$, in radianti al secondo. È la stessa per tutti i punti di un corpo rigido che ruota.

**Velocità tangenziale.** La velocità di un punto lungo la circonferenza, $v = \omega r$, tangente alla circonferenza. Cresce con la distanza dall'asse.

**Accelerazione centripeta.** L'accelerazione del moto circolare uniforme, diretta verso il centro, con modulo $v^2/r = \omega^2 r$. Va distinta da una forza, perché è l'accelerazione che qualche forza, l'attrito delle ruote, la tensione di una fune o la gravità di un pianeta, deve produrre perché l'oggetto giri.

**Accelerazione tangenziale e normale.** Le due componenti dell'accelerazione in un moto curvilineo: la tangenziale, parallela alla velocità, ne cambia il modulo; la normale, perpendicolare, ne cambia la direzione e vale $v^2/\rho$.

**Raggio di curvatura.** Il raggio $\rho$ della circonferenza che meglio approssima la traiettoria vicino a un punto. Per la traiettoria di una sagola, nel vertice, vale $v^2/g$.

**Orbita radente.** L'orbita circolare di un ipotetico proiettile lanciato in orizzontale così veloce da cadere sempre senza mai toccare il suolo, con velocità $\sqrt{gR}$.

## Limiti {#limiti}

**Resistenza dell'aria.** L'accelerazione opposta alla velocità prodotta dall'aria. Rende asimmetriche le traiettorie, accorcia le gittate e sposta sotto i 45 gradi l'angolo migliore.

**Effetto Magnus.** La deviazione laterale di un oggetto che ruota su se stesso mentre vola nell'aria, come un pallone colpito di taglio.

**Idealizzazione.** Un modello che trascura consapevolmente alcuni effetti per rendere il problema risolubile: la parabola trascura aria, rotazione del proiettile, curvatura e rotazione del pianeta. Un'idealizzazione è utile finché gli effetti trascurati sono piccoli rispetto alla precisione che interessa.

## Domande di controllo {#controllo}

::: esercizio Trova l'equivoco [base]
Uno studente scrive: «Nel vertice della traiettoria la velocità è zero, e l'accelerazione centripeta è nulla». Correggi entrambe le affermazioni per un lancio obliquo senza aria.
>>> soluzione
Nel vertice soltanto la componente verticale della velocità è zero; quella orizzontale vale $v_0\cos\theta$. L'accelerazione è $g$ verso il basso, perpendicolare alla velocità: è tutta normale, e vale $v^2/\rho$ con $\rho = v_0^2\cos^2\theta/g$.
:::

::: esercizio Abbinamenti [base]
Abbina ciascuna grandezza alla sua unità: velocità angolare, frequenza, accelerazione centripeta, periodo, raggio di curvatura.
>>> soluzione
Velocità angolare in rad/s; frequenza in Hz, cioè giri al secondo; accelerazione centripeta in m/s²; periodo in secondi; raggio di curvatura in metri.
:::

::: esercizio Vero o falso [base]
Indica se ciascuna affermazione è vera o falsa: due punti di una piattaforma rotante hanno la stessa velocità angolare; un oggetto in moto circolare uniforme ha accelerazione nulla; la gittata a quota costante è massima a 45° anche con molta aria.
>>> soluzione
Vera. Falsa: ha un'accelerazione centripeta $v^2/r$. Falsa: con la resistenza dell'aria l'angolo migliore è minore di 45°.
:::
