---
id: m13
titolo: La notte in cui l'avamposto si scaldò
sottotitolo: Caso dell'avamposto abbandonato dopo il guasto della pompa di calore, ricostruito con il bilancio fra il calore che entra dalle pareti, quello prodotto dentro e la capacità termica dell'interno, per stimare quanto tempo ebbero gli occupanti, accanto alla vicenda della stazione Skylab che nel 1973 si surriscaldò perdendo il suo scudo
tipo: caso
livello: applica
minuti: 40
luogo: sito:abbandonato
concetti: inerzia termica; conduzione termica; calore specifico e capacità termica; raffreddamento di Newton; irraggiamento termico
fonti: Libro della galassia, capitolo «Calore e capacità termica», paragrafo «Trasferimento di energia: conduzione, convezione e irraggiamento»; per Skylab, le ricostruzioni pubblicate dalla NASA nel cinquantesimo anniversario della missione («Skylab 2: We can fix anything»)
c-qw: 150*0.05*(Tc-30)/0.2
c-qt: 150*0.05*(Tc-30)/0.2+740
c-mhe: pPa*0.004/(8.314*303)*60
c-che: pPa*0.004/(8.314*303)*60*3118/1e6
c-ct: pPa*0.004/(8.314*303)*60*3118/1e6+2.0
c-r0: (150*0.05*(Tc-30)/0.2+740)/((pPa*0.004/(8.314*303)*60*3118/1e6+2.0)*1e6)*3600
c-teq: Tc+740/37.5
c-tau: (pPa*0.004/(8.314*303)*60*3118/1e6+2.0)*1e6/37.5/3600
c-t35: tau*ln((teq-30)/(teq-35))
c-t40: tau*ln((teq-30)/(teq-40))
c-t50: tau*ln((teq-30)/(teq-50))
---
## Il guasto {#guasto}

L'Excubitorium Orari era un modulo di sessanta metri cubi, costruito con pannelli di micelio come le case di {{colonia}}, su un pianoro accanto ai camini di roccia, dove due ricercatori studiavano le correnti d'aria calda che salgono dalle fessure. Una notte la pompa di calore che lo raffreddava si fermò, per un guasto al compressore. Il modulo era a 30 °C, l'aria esterna a {{Tc|0}}.

I due ricercatori se ne accorsero dopo poco più di un'ora, quando l'allarme scattò a 35 °C. Provarono a riparare il compressore per due ore, poi indossarono le tute refrigerate e raggiunsero il rover. Nessuno si fece male. L'avamposto restò chiuso da allora: l'indagine mostrò che il compressore aveva un difetto di progetto, e la colonia decise di non ricostruirlo lì. Wanjiru Kamau, che guidò l'indagine, ne fece poi un caso di studio per i nuovi tecnici, e lo ripercorre con Lukas Steiner.

## Il calore che entra {#entrate}

La prima domanda è quanta potenza entrava nel modulo dopo il guasto. Le pareti e il tetto, centocinquanta metri quadrati di micelio spesso venti centimetri, lasciavano passare per conduzione

$$\dot{Q}_\text{pareti} = \frac{k\,A\,\Delta T}{L} = \frac{0{,}05 \times 150 \times ({{Tc|0}} - 30)}{0{,}2} \approx {{qw|0}}\ \text{W}.$$

A questa si aggiungeva il calore prodotto dentro: circa 500 watt dagli strumenti e dalle luci, e circa 240 watt dai due ricercatori, che come ogni persona liberano un centinaio di watt a riposo e di più quando lavorano. In tutto, all'inizio, circa {{qt|0}} watt.

## La capacità termica dell'interno {#capacita}

La seconda domanda è quanto calore serviva per alzare di un grado la temperatura dell'interno. Wanjiru somma due termini.

Il primo è il gas. Il modulo era pieno d'elio e d'ossigeno a quasi venti bar, e a quella pressione sessanta metri cubi contengono circa {{mhe|0}} chili d'elio. Con un calore specifico a volume costante di circa 3100 J/(kg·K), il gas ha una capacità termica di circa {{che|2}} MJ/K, molto più dell'aria di una stanza terrestre delle stesse dimensioni, che ne avrebbe meno di un decimo di megajoule per kelvin.

Il secondo sono gli oggetti: i mobili, gli strumenti, le scorte d'acqua, la parte interna delle pareti. Wanjiru li stima in circa 2 MJ/K, l'equivalente di mezza tonnellata d'acqua. In tutto, la capacità termica dell'interno era di circa {{ct|1}} MJ/K.

Con questi numeri, nella prima ora la temperatura saliva di circa {{r0|1}} gradi.

## L'andamento nel tempo {#andamento}

Man mano che l'interno si scaldava, la differenza di temperatura con l'esterno si riduceva, e con essa il calore che entrava dalle pareti. Il modulo si comportava come un corpo che segue la legge di Newton, con una particolarità: la temperatura verso cui tendeva era più alta di quella esterna, perché dentro si continuava a produrre calore. L'equilibrio si sarebbe raggiunto quando le pareti avessero portato fuori, verso l'esterno, i 740 watt prodotti dentro. Con una conduttanza delle pareti di $kA/L = 37{,}5$ W/K, questo accade con l'interno a circa {{teq|0}} °C.

La temperatura interna seguiva quindi la curva

$$T(t) = T_\text{eq} - (T_\text{eq} - 30)\,e^{-t/\tau}, \qquad \tau = \frac{C}{kA/L} \approx {{tau|0}}\ \text{ore}.$$

Con questa curva l'interno arrivava a 35 °C dopo circa {{t35|1}} ore, a 40 °C dopo {{t40|1}} e a 50 °C dopo {{t50|1}}. I dati del registratore dell'avamposto confermano la stima: l'allarme a 35 °C scattò poco più di un'ora dopo il guasto, e i ricercatori uscirono con l'interno vicino ai 40 °C.

## Che cosa insegna {#lezioni}

Wanjiru elenca tre lezioni. La prima riguarda il tempo. Grazie alla grande capacità termica del gas denso e degli oggetti, il modulo si scaldava lentamente, e i ricercatori ebbero ore per reagire; un modulo leggero, con poca capacità termica, si sarebbe scaldato molto più in fretta.

La seconda riguarda l'isolamento. Le pareti spesse rallentano l'ingresso del calore, ma rendono anche più alta la temperatura di equilibrio quando si produce calore dentro, perché impediscono a quel calore di uscire. In un guasto prolungato, spegnere gli strumenti superflui abbassa sia la velocità di riscaldamento sia la temperatura finale.

La terza riguarda la ridondanza. Dopo l'incidente, ogni modulo della colonia ha due pompe di calore indipendenti, e una riserva di ghiaccio sufficiente ad assorbire alcune ore di calore in caso di guasto di entrambe: il calore latente di fusione, ancora una volta, come assicurazione.

## La stazione Skylab {#skylab}

Un caso con la stessa fisica accadde nello spazio. Il 14 maggio 1973 la NASA lanciò Skylab, la prima stazione spaziale statunitense. Poco più di un minuto dopo il decollo, le forze aerodinamiche strapparono lo scudo che doveva proteggere la stazione dai micrometeoriti e dal sole. In orbita, senza scudo, la parete del laboratorio esposta alla luce si scaldò, e la temperatura interna salì oltre i 50 °C. I responsabili temevano che il calore danneggiasse le scorte di cibo e di medicine e liberasse gas tossici dai materiali.

Mentre gli ingegneri facevano ruotare la stazione per ridurre l'esposizione al sole, a terra si costruiva in pochi giorni un ombrello di tessuto riflettente. Il primo equipaggio, Charles Conrad, Joseph Kerwin e Paul Weitz, partì il 25 maggio, trovò il laboratorio a una temperatura vicina ai 55 °C e il giorno dopo aprì l'ombrello attraverso un piccolo portello per esperimenti. La temperatura interna scese gradualmente verso i 24 °C, e la stazione fu salvata. Anche lì, il tempo di reazione dipese dalla capacità termica della stazione e dal bilancio fra il calore che entrava e quello che si riusciva a portare via.

## Riassunto {#riassunto}

Dopo il guasto della pompa di calore, l'Excubitorium Orari riceveva calore dalle pareti per conduzione e lo produceva al suo interno. La sua capacità termica, dominata dal gas denso e dagli oggetti, rendeva lento il riscaldamento: qualche grado l'ora. La temperatura seguiva un andamento esponenziale verso un equilibrio più alto dell'esterno, perché il calore prodotto dentro doveva uscire attraverso pareti isolanti; il tempo caratteristico era di molte ore. La ricostruzione confermò i tempi registrati, e portò alla regola delle due pompe e della riserva di ghiaccio. Nel 1973 Skylab, senza il suo scudo, si surriscaldò oltre i 50 °C finché il primo equipaggio non aprì un ombrello riflettente.

## Domande di controllo {#controllo}

::: esercizio Strumenti spenti [base]
Se i ricercatori avessero spento subito gli strumenti, riducendo il calore prodotto dentro a 240 W, quale sarebbe stata la temperatura di equilibrio?
>>> soluzione
$T_\text{eq} = {{Tc|0}} + 240/37{,}5 \approx {{Tc|0}} + 6{,}4$ °C: circa sei gradi sopra l'esterno invece di venti.
:::

::: esercizio Il modulo leggero [medio]
Un modulo identico, con una capacità termica di 0,5 MJ/K invece di {{ct|1}}, quale tempo caratteristico avrebbe?
>>> soluzione
$\tau = 500\,000/37{,}5 \approx 13\,300$ s, circa 3,7 ore: più di cinque volte più rapido.
:::

::: esercizio La riserva di ghiaccio [medio]
Quanto ghiaccio a 0 °C serve per assorbire, fondendo e scaldandosi fino a 30 °C, il calore che entra in un modulo per tre ore, con una potenza media di 2,5 kW?
>>> soluzione
Il calore vale $2500 \times 3 \times 3600 = 27$ MJ. Ogni chilo di ghiaccio ne assorbe $334 + 4{,}18 \times 30 \approx 460$ kJ: servono circa 59 kg di ghiaccio.
:::
