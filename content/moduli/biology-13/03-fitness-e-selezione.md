---
id: m03
titolo: Fitness, selezione e diploidi
sottotitolo: Come cambia una frequenza allelica, e dove si ferma
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: base
concetti: fitness; coefficiente di selezione; selezione direzionale; selezione stabilizzante; vantaggio dell'eterozigote; polimorfismo equilibrato; frequenza allelica
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., §21.3-21.4; Registro delle generazioni di {{colonia}}, stagioni 2-8; Libro della galassia, capitolo «Ereditarietà e selezione naturale», sezioni Fitness e selezione e La selezione nei diploidi
c-gr: g/9.81
---

La stessa stanza dell'archivio ospita la seconda tavola, quella delle frequenze stagione per stagione, e questo modulo ricava le formule che la descrivono.

## La fitness {#fitness}

La fitness di un genotipo è il numero medio di discendenti che produce, rapportato a quello del genotipo migliore.

| Genotipo | Discendenti medi | Fitness relativa |
|---|---|---|
| nano | 18,4 | 1,00 |
| alto | 15,6 | 0,85 |

Il coefficiente di selezione è il complemento a uno della fitness, quindi vale 0,15 per il genotipo alto.

La convenzione opposta, che assegna fitness uno al genotipo peggiore e $1+s$ al migliore, è equivalente e più comoda nei calcoli.

| Convenzione | Genotipo favorito | Genotipo sfavorito |
|---|---|---|
| per difetto | 1 | 1 − s |
| per eccesso | 1 + s | 1 |

## Come cambia la frequenza {#cambia}

In una popolazione aploide con due tipi, di frequenze $p$ e $1-p$, e con il primo favorito di un fattore $1+s$, la frequenza nella generazione successiva vale

$$p' = \frac{p(1+s)}{1+sp}$$

Il denominatore è la fitness media della popolazione e normalizza le frequenze.

| p | s = 0,2 | p' |
|---|---|---|
| 0,01 | | 0,0120 |
| 0,10 | | 0,1176 |
| 0,25 | | 0,2857 |
| 0,50 | | 0,5455 |
| 0,90 | | 0,9153 |
| 0,99 | | 0,9917 |

L'incremento è massimo attorno a metà e si annulla agli estremi, perché la selezione agisce sulla differenza fra genotipi e richiede che entrambi siano presenti.

La variazione per generazione vale

$$\Delta p = \frac{sp(1-p)}{1+sp}$$

| p | Δp con s = 0,2 |
|---|---|
| 0,05 | 0,0094 |
| 0,25 | 0,0357 |
| 0,50 | 0,0455 |
| 0,75 | 0,0326 |
| 0,95 | 0,0080 |

Il massimo cade poco sopra metà, spostato dal denominatore.

## Il tempo necessario {#tempo}

La formula si semplifica passando al rapporto fra le frequenze, che si moltiplica per un fattore costante a ogni generazione.

$$\frac{p'}{1-p'} = (1+s)\,\frac{p}{1-p}$$

Da cui il numero di generazioni per passare da $p_0$ a $p_1$:

$$t = \frac{\ln\dfrac{p_1}{1-p_1} - \ln\dfrac{p_0}{1-p_0}}{\ln(1+s)}$$

| Passaggio | Differenza dei logaritmi | s = 0,5 | s = 0,1 | s = 0,01 |
|---|---|---|---|---|
| da 0,01 a 0,99 | 9,19 | 23 | 96 | 924 |
| da 0,10 a 0,90 | 4,39 | 11 | 46 | 441 |
| da 0,01 a 0,50 | 4,60 | 11 | 48 | 462 |

La prima riga mostra la dipendenza dal coefficiente: un vantaggio dell'uno per cento richiede novecento generazioni per sostituire un allele, un vantaggio del cinquanta per cento ne richiede ventitré.

Il registro delle generazioni riporta il calcolo applicato ai piselli delle serre, con generazioni di novantasette giorni locali.

| Coefficiente di selezione | Generazioni | Anni locali |
|---|---|---|
| 0,5 | 23 | 8,7 |
| 0,15 | 66 | 25 |
| 0,05 | 188 | 71 |

La seconda riga corrisponde al coefficiente misurato per l'altezza del fusto, e i venticinque anni locali spiegano perché il programma usi la selezione artificiale invece di attendere quella naturale.

## La selezione nei diploidi {#diploidi}

Nei diploidi la fitness si assegna ai tre genotipi, e la dinamica dipende dalla relazione fra essi.

| Caso | Fitness di AA, Aa, aa | Esito |
|---|---|---|
| dominanza del favorito | 1, 1, 1−s | a eliminato, lentamente alla fine |
| recessività del favorito | 1, 1−s, 1−s | a eliminato, lentamente all'inizio |
| additività | 1, 1−s/2, 1−s | a eliminato, come nel caso aploide |
| vantaggio dell'eterozigote | 1−s₁, 1, 1−s₂ | polimorfismo equilibrato |
| svantaggio dell'eterozigote | 1, 1−s, 1 | uno dei due si fissa, secondo il punto di partenza |

La prima riga contiene il motivo per cui eliminare un allele recessivo dannoso è lentissimo: quando diventa raro, quasi tutte le sue copie stanno negli eterozigoti, dove la selezione non le vede.

| Frequenza dell'allele recessivo | Generazioni per dimezzarla, con s = 1 |
|---|---|
| 0,50 | 1 |
| 0,10 | 10 |
| 0,01 | 100 |
| 0,001 | 1 000 |

L'ultima riga mostra che l'eliminazione completa richiede un tempo illimitato, perché ogni dimezzamento costa dieci volte il precedente.

::: figura libro-falciforme
{"w":800,"h":285,"items":[{"t":"axes","o":[80,250],"x":[660,"generazioni"],"y":[240,"frequenza q dell’allele S"],"sx":5.6,"sy":440,"xt":[[0,"0"],[20,"20"],[40,"40"],[60,"60"],[80,"80"],[100,"100"]],"yt":[[0,"0"],[0.1,"0,1"],[0.2,"0,2"],[0.3,"0,3"],[0.4,"0,4"],[0.5,"0,5"]]},{"t":"line","p":[80.0,201.1,640.0,201.1],"c":"muted","w":1.2,"dash":true},{"t":"text","p":[648.0,205.1],"s":"q* ≈ 0,11","c":"muted","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":5.6,"sy":440,"pts":[[0,0.5],[1,0.3870968],[2,0.3171545],[3,0.271147],[4,0.2390945],[5,0.2157164],[6,0.1980438],[7,0.1843027],[8,0.1733758],[9,0.1645272],[10,0.1572537],[11,0.1512005],[12,0.1461102],[13,0.1417916],[14,0.1381003],[15,0.1349247],[16,0.1321776],[17,0.1297895],[18,0.1277049],[19,0.1258785],[20,0.124273],[21,0.1228579],[22,0.1216073],[23,0.1204996],[24,0.1195167],[25,0.1186429],[26,0.1178649],[27,0.1171712],[28,0.1165519],[29,0.1159985],[30,0.1155035],[31,0.1150602],[32,0.114663],[33,0.1143068],[34,0.1139872],[35,0.1137003],[36,0.1134425],[37,0.1132109],[38,0.1130027],[39,0.1128154],[40,0.1126469],[41,0.1124953],[42,0.1123588],[43,0.1122358],[44,0.1121251],[45,0.1120254],[46,0.1119356],[47,0.1118546],[48,0.1117817],[49,0.1117159],[50,0.1116566],[51,0.1116032],[52,0.111555],[53,0.1115115],[54,0.1114723],[55,0.111437],[56,0.1114051],[57,0.1113764],[58,0.1113504],[59,0.111327],[60,0.1113059],[61,0.1112869],[62,0.1112697],[63,0.1112542],[64,0.1112403],[65,0.1112276],[66,0.1112163],[67,0.111206],[68,0.1111967],[69,0.1111884],[70,0.1111808],[71,0.111174],[72,0.1111679],[73,0.1111623],[74,0.1111573],[75,0.1111528],[76,0.1111488],[77,0.1111451],[78,0.1111418],[79,0.1111388],[80,0.1111361],[81,0.1111336],[82,0.1111314],[83,0.1111295],[84,0.1111277],[85,0.1111261],[86,0.1111246],[87,0.1111233],[88,0.1111221],[89,0.111121],[90,0.1111201],[91,0.1111192],[92,0.1111184],[93,0.1111177],[94,0.111117],[95,0.1111165],[96,0.1111159],[97,0.1111155],[98,0.111115],[99,0.1111147],[100,0.1111143]],"c":"force","w":2.6},{"t":"text","p":[96.0,36.0],"s":"q₀ = 0,5","c":"force","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":5.6,"sy":440,"pts":[[0,0.01],[1,0.0109989],[2,0.0120854],[3,0.0132647],[4,0.0145418],[5,0.0159215],[6,0.0174081],[7,0.0190052],[8,0.0207158],[9,0.022542],[10,0.0244848],[11,0.0265439],[12,0.0287177],[13,0.0310032],[14,0.0333957],[15,0.0358886],[16,0.0384741],[17,0.0411423],[18,0.0438822],[19,0.046681],[20,0.0495249],[21,0.0523993],[22,0.0552889],[23,0.0581779],[24,0.0610509],[25,0.0638926],[26,0.0666884],[27,0.069425],[28,0.0720898],[29,0.0746721],[30,0.0771625],[31,0.0795532],[32,0.081838],[33,0.0840126],[34,0.0860741],[35,0.0880208],[36,0.0898527],[37,0.0915707],[38,0.093177],[39,0.0946743],[40,0.0960664],[41,0.0973572],[42,0.0985513],[43,0.0996537],[44,0.1006693],[45,0.1016032],[46,0.1024606],[47,0.1032465],[48,0.1039658],[49,0.1046233],[50,0.1052237],[51,0.1057713],[52,0.1062702],[53,0.1067244],[54,0.1071375],[55,0.107513],[56,0.107854],[57,0.1081636],[58,0.1084445],[59,0.1086991],[60,0.10893],[61,0.1091391],[62,0.1093285],[63,0.1095],[64,0.1096552],[65,0.1097956],[66,0.1099226],[67,0.1100374],[68,0.1101413],[69,0.1102352],[70,0.1103201],[71,0.1103968],[72,0.1104661],[73,0.1105287],[74,0.1105852],[75,0.1106363],[76,0.1106825],[77,0.1107242],[78,0.1107618],[79,0.1107958],[80,0.1108265],[81,0.1108542],[82,0.1108792],[83,0.1109018],[84,0.1109222],[85,0.1109406],[86,0.1109572],[87,0.1109722],[88,0.1109857],[89,0.1109979],[90,0.111009],[91,0.1110189],[92,0.1110279],[93,0.111036],[94,0.1110433],[95,0.11105],[96,0.1110559],[97,0.1110613],[98,0.1110662],[99,0.1110705],[100,0.1110745]],"c":"force2","w":2.6},{"t":"text","p":[96.0,261.6],"s":"q₀ = 0,01","c":"force2","size":11,"a":"start"}]}
---
Frequenza dell'allele $S$ nel corso delle generazioni, partendo da $0{,}5$ e da $0{,}01$, con $s_1=0{,}1$ e $s_2=0{,}8$. Da sopra e da sotto, la popolazione tende alla frequenza di equilibrio $q^\ast\simeq0{,}11$.
:::

## L'equilibrio con vantaggio dell'eterozigote {#equilibrio}

Quando l'eterozigote è il genotipo migliore, nessuno dei due alleli si elimina.

::: legge Equilibrio con vantaggio dell'eterozigote
$$q^* = \frac{s_1}{s_1 + s_2}$$
dove $s_1$ e $s_2$ sono i coefficienti di selezione contro i due omozigoti.
:::

| s₁ | s₂ | q* | Fitness media all'equilibrio |
|---|---|---|---|
| 0,1 | 0,8 | 0,111 | 0,911 |
| 0,2 | 0,2 | 0,500 | 0,900 |
| 0,5 | 0,5 | 0,500 | 0,750 |
| 0,05 | 0,95 | 0,050 | 0,953 |

La quarta colonna è sempre minore di uno, perché all'equilibrio una parte della popolazione è omozigote e quindi svantaggiata.

Il costo si chiama carico genetico e vale il prodotto dei due coefficienti diviso la loro somma.

| Grandezza | Formula |
|---|---|
| frequenza all'equilibrio | s₁/(s₁+s₂) |
| fitness media | 1 − s₁s₂/(s₁+s₂) |
| carico genetico | s₁s₂/(s₁+s₂) |

Teodora Branković annota nel registro che il programma ha incontrato un caso di questo tipo alla sesta stagione, in una linea di orzo dove l'omozigote per un allele di resistenza al freddo ha fusti troppo fragili, mentre l'eterozigote resiste al freddo senza perdere robustezza.

## La selezione artificiale nelle serre {#artificiale}

Il programma sceglie i genitori di ogni generazione secondo un criterio esplicito, invece di attendere la selezione naturale.

| Metodo di selezione | Procedura | Risposta attesa |
|---|---|---|
| selezione massale | si conservano i semi delle piante migliori, mescolati | moderata |
| selezione per linee pure | si valutano le discendenze e si sceglie la linea | alta, lenta |
| selezione ricorrente | si incrociano le migliori fra loro a ogni ciclo | alta, mantiene variabilità |
| selezione per indice | si combina più caratteri in un punteggio unico | dipende dai pesi |

Il programma usa la prima nelle colture alimentari e la terza nelle linee sperimentali, perché la seconda richiede spazio per valutare molte discendenze separate.

La risposta alla selezione si prevede con una relazione semplice.

::: legge Risposta alla selezione
$$R = h^2 S$$
dove $S$ è il differenziale di selezione, cioè la differenza fra la media dei genitori scelti e quella della popolazione, e $h^2$ l'ereditabilità del carattere.
:::

| Carattere | Differenziale applicato | Ereditabilità stimata | Risposta attesa | Osservata |
|---|---|---|---|---|
| altezza del fusto | −12 cm | 0,62 | −7,4 cm | −7,1 cm |
| diametro del fusto | +1,8 mm | 0,48 | +0,86 mm | +0,91 mm |
| numero di semi | +9 | 0,21 | +1,9 | +1,4 |
| giorni alla fioritura | −6 | 0,55 | −3,3 | −3,5 |

Le colonne quattro e cinque concordano entro il trenta per cento, e la terza riga ha lo scarto maggiore perché il numero di semi ha l'ereditabilità più bassa e dipende molto dalle condizioni di coltura.

| Ereditabilità | Significato |
|---|---|
| vicina a 1 | le differenze osservate sono quasi tutte genetiche |
| attorno a 0,5 | metà delle differenze è genetica |
| vicina a 0 | le differenze dipendono dall'ambiente |

La terza riga descrive i caratteri su cui la selezione non funziona, e il registro delle generazioni annota che il programma ha abbandonato alla terza stagione la selezione per la resa complessiva, la cui ereditabilità nelle serre risultò pari a 0,09.

La ragione è ambientale: la resa dipende dalla posizione nella serra, dalla distanza dalle lampade e dal regime di irrigazione, quindi le differenze fra piante riflettono soprattutto il luogo in cui sono cresciute.

| Posizione nella serra | Resa media relativa |
|---|---|
| sotto le lampade centrali | 1,00 |
| a due metri dal centro | 0,81 |
| ai bordi | 0,58 |
| negli angoli | 0,44 |

La quarta riga differisce dalla prima di oltre il doppio, e nessuna selezione genetica produce effetti di quella entità: il programma ha quindi introdotto la rotazione delle posizioni fra le generazioni, in modo che il luogo non si confonda con la linea.

Il registro delle generazioni conserva la tavola delle posizioni per ogni stagione, e Mirka Jelínková la usa come correzione nei calcoli di ereditabilità: sottraendo l'effetto medio della posizione, l'ereditabilità della resa sale da nove a ventisei centesimi, valore ancora basso e sufficiente per una selezione lenta.

## Quando la selezione si ferma {#plateau}

Una risposta alla selezione non prosegue indefinitamente, e il programma ha incontrato il limite in due caratteri.

| Carattere | Generazioni di risposta | Guadagno complessivo | Stato attuale |
|---|---|---|---|
| diametro del fusto | 7 | +38 % | in corso |
| giorni alla fioritura | 5 | −19 % | fermo dalla sesta |
| altezza del fusto | 4 | −26 % | fermo dalla quinta |

Le ultime due righe descrivono un arresto, e le cause possibili sono tre.

| Causa dell'arresto | Verifica |
|---|---|
| esaurimento della variabilità genetica | misurare l'ereditabilità residua |
| limite fisiologico | verificare se altri caratteri peggiorino |
| selezione naturale opposta | confrontare con una linea non selezionata |

| Carattere | Ereditabilità iniziale | Ereditabilità residua |
|---|---|---|
| giorni alla fioritura | 0,55 | 0,11 |
| altezza del fusto | 0,62 | 0,38 |

La prima riga indica esaurimento della variabilità, la seconda un'altra causa: l'ereditabilità resta alta, quindi la variabilità c'è e qualcosa impedisce alla selezione di usarla.

L'esame delle linee ha mostrato che le piante più basse hanno rese inferiori, quindi la selezione artificiale per l'altezza incontra una selezione naturale opposta mediata dalla resa.

| Altezza relativa | Resa relativa |
|---|---|
| 1,00 | 1,00 |
| 0,85 | 0,97 |
| 0,74 | 0,88 |
| 0,66 | 0,71 |

La quarta riga mostra la perdita che ferma il programma, e il registro delle generazioni annota che il compromesso attuale, pari a tre quarti dell'altezza originale, è stato scelto confrontando il guadagno in resistenza al ribaltamento con la perdita di resa.

## Domande {#esercizi}

::: esercizio La frequenza successiva [base]
Con p = 0,25 e s = 0,2, quale frequenza nella generazione successiva?
>>> soluzione
$p' = 0{,}25 \times 1{,}2/(1 + 0{,}2 \times 0{,}25) = 0{,}30/1{,}05 = 0{,}286$.
:::

::: esercizio Il tempo di sostituzione [medio]
Quante generazioni per passare da 0,01 a 0,99 con s = 0,1?
>>> soluzione
La differenza dei logaritmi dei rapporti vale $2\ln 99 = 9{,}19$, quindi $t = 9{,}19/\ln 1{,}1 = 96$ generazioni.
:::

::: esercizio L'allele recessivo raro [avanzato]
Perché eliminare un allele recessivo dannoso diventa sempre più lento?
>>> soluzione
Perché la selezione agisce sul fenotipo, e un allele recessivo si manifesta soltanto negli omozigoti, la cui frequenza vale il quadrato di quella allelica. Quando l'allele è raro, la frazione delle sue copie che si trova negli omozigoti coincide con la sua frequenza: a un per cento, soltanto una copia su cento è esposta alla selezione e le altre novantanove restano negli eterozigoti.
:::
