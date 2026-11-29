---
id: m10
titolo: Biografia del teodolite
sottotitolo: Quattro secoli di uno strumento che misura due angoli, dal libro di Digges alla stazione totale piazzata sul monolite
tipo: strumento
livello: applica
minuti: 35
luogo: raro:inselberg
concetti: coordinate polari e angoli di rotta; componenti cartesiane; incertezza delle misure vettoriali; sistemi di riferimento; trigonometria e radianti
fonti: Libro della galassia, capitolo «Vettori e sistemi di riferimento», paragrafo «Misure vettoriali, risoluzione e incertezza»; L. Digges, A Geometrical Practise named Pantometria (1571); W. Roy, relazioni sulla triangolazione fra Greenwich e Parigi, Philosophical Transactions of the Royal Society (1785, 1787, 1790); Science Museum di Londra, scheda del grande teodolite di Ramsden; la stazione sul monolite è di fantasia
c-dd: 1250
c-hz: dd*cos(-4.5*pi/180)
c-tx: hz*sin(215*pi/180)
c-ty: hz*cos(215*pi/180)
c-tz: dd*sin(-4.5*pi/180)
c-tq: -tz
c-as: 32000*pi/(180*3600)*100
c-rk: 2000*pi/(180*3600)*1000
---
## Uno strumento per due angoli {#due-angoli}

Sulla sommità del monolite a sud della colonia, una roccia isolata che domina la pianura di quasi cento metri, c'è un pilastro di cemento con una piastra d'acciaio al centro. È il punto di stazione più importante della rete topografica di {{colonia}}, e una volta al mese la squadra di Selin Aydın ci monta sopra la stazione totale, l'erede moderno del teodolite. Lo strumento fa una cosa sola, con grande precisione: misura due angoli. Uno è l'angolo orizzontale, l'azimut, cioè la direzione di un bersaglio sul piano orizzontale rispetto a una direzione di riferimento; l'altro è l'angolo verticale, l'elevazione del bersaglio sopra l'orizzonte o la sua depressione sotto. La stazione totale aggiunge un terzo numero, la distanza, misurata con un impulso di luce.

Due angoli e una distanza sono le coordinate sferiche di un punto rispetto allo strumento. Per trasformarle in componenti cartesiane, con l'asse $x$ verso est, l'asse $y$ verso nord e l'asse $z$ verso l'alto, si proietta prima la distanza sul piano orizzontale e poi la si scompone con l'azimut:

$$ x = d\cos\epsilon\,\sin\alpha, \qquad y = d\cos\epsilon\,\cos\alpha, \qquad z = d\sin\epsilon, $$

dove $\alpha$ è l'azimut contato dal nord in senso orario ed $\epsilon$ è l'elevazione. Un picchetto ai piedi del monolite, misurato a {{dd}} m con azimut di 215 gradi ed elevazione di $-4{,}5$ gradi, ha componenti di circa {{tx|0}} m verso est, {{ty|0}} m verso nord e {{tz|0}} m in verticale rispetto allo strumento. Le tre componenti negative dicono che il picchetto sta a sud-ovest dello strumento e circa {{tq|0}} metri più in basso.

## Il nome e le origini {#origini}

L'idea di misurare angoli fra punti lontani per costruire una carta è più antica del nome dello strumento. Nel 1533 il matematico frisone Gemma Frisius descrisse in un libretto il metodo della triangolazione: da due punti di una base nota si misurano gli angoli verso un terzo punto, e la geometria dei triangoli dà la sua posizione. Il diario del primo equipaggio di questo pianeta ne racconta un'applicazione.

Il nome «teodolite» compare per la prima volta nel 1571, nella Pantometria dell'inglese Leonard Digges, pubblicata dopo la sua morte dal figlio Thomas. Lo strumento di Digges era un cerchio graduato con un'alidada, cioè un'asta girevole con due mire, per traguardare i bersagli. L'origine della parola è incerta. Gli strumenti dei secoli successivi aggiunsero un cerchio verticale, per misurare le elevazioni, una livella a bolla, per rendere orizzontale il cerchio principale, e un cannocchiale al posto delle mire.

## Il grande teodolite {#ramsden}

Nel 1783 arrivò alla Royal Society di Londra una proposta francese: collegare con una catena di triangoli gli osservatori di Parigi e di Greenwich, per confrontarne con precisione le posizioni. La Royal Society accettò, e il generale William Roy, incaricato dei lavori sul versante inglese, chiese al costruttore londinese Jesse Ramsden uno strumento nuovo. Ramsden impiegò tre anni, dal 1784 al 1787, e i ritardi provocarono una polemica pubblica con Roy. Il risultato fu il grande teodolite, con un cerchio orizzontale di circa 91 centimetri di diametro.

La precisione dello strumento veniva da un'altra invenzione di Ramsden, la macchina divisoria, con cui tracciava le tacche dei cerchi in modo molto più regolare dei costruttori precedenti. Le tacche del grande cerchio distavano un quarto di grado, circa quattro millimetri, e due microscopi con micrometro permettevano di leggere le frazioni fino a circa un secondo d'arco. Un secondo d'arco è un angolo minuscolo: a 32 chilometri, la distanza tipica fra due stazioni della triangolazione, corrisponde a uno spostamento laterale di circa {{as|1}} centimetri. Dalla triangolazione di Roy nacque la grande rete topografica della Gran Bretagna, e l'Ordnance Survey, l'ente cartografico britannico, fu fondato nel 1791.

## Una montagna più alta di tutte {#everest}

Nell'Ottocento i teodoliti più grandi viaggiarono fino in India, per la grande triangolazione del subcontinente cominciata nel 1802. Gli strumenti più pesanti richiedevano squadre intere di portatori, e le stazioni si costruivano su torri per vedere oltre la foresta. Dalle pianure del nord, a più di cento chilometri di distanza, gli osservatori misurarono gli angoli di elevazione delle cime dell'Himalaya. Con le distanze ricavate dalla triangolazione e le elevazioni, nel 1852 il matematico Radhanath Sikdar calcolò che la cima indicata come Picco XV era la più alta della catena. Nel 1856 l'altezza fu annunciata in 29 002 piedi, circa 8840 metri, pochi metri meno del valore misurato oggi con i satelliti. Il calcolo richiedeva di correggere le elevazioni per la curvatura della Terra e per la rifrazione dell'atmosfera, che piega i raggi di luce e fa apparire i bersagli più alti di quanto siano.

## Dal vetro alla luce {#moderno}

Nel Novecento i cerchi di metallo lasciarono il posto ai cerchi di vetro, incisi con tacche sottilissime e letti attraverso un sistema ottico interno. Negli anni Venti lo svizzero Heinrich Wild progettò teodoliti di questo tipo, compatti e leggeri, che si diffusero in tutto il mondo. A metà del secolo comparvero i distanziometri elettronici, che misuravano la distanza dal tempo di andata e ritorno di un fascio di luce o di microonde. Più tardi i due strumenti si fusero nella stazione totale, che legge i cerchi con sensori elettronici, misura la distanza con un laser e registra direttamente le coordinate. Oggi i ricevitori dei satelliti di navigazione hanno sostituito il teodolite in molti lavori; la stazione totale resta insostituibile nei cantieri, nei tunnel e ovunque i satelliti si vedano male.

## La stazione sul monolite {#monolite}

Su {{pianeta}} non ci sono satelliti di navigazione, e la stazione totale è lo strumento principale della topografia. La squadra di Selin la usa con una procedura che Roy avrebbe riconosciuto. Prima di ogni sessione si controlla che il cerchio orizzontale sia in piano con le livelle elettroniche e si orienta lo strumento traguardando un punto noto, il picchetto della prima spedizione. Ogni angolo si misura due volte, con il cannocchiale diritto e poi capovolto, ruotato di 180 gradi: la media delle due letture elimina alcuni errori di costruzione dello strumento, come un piccolo difetto di perpendicolarità fra il cannocchiale e il suo asse di rotazione. È un esempio di come si progetta una misura perché un errore sistematico si cancelli da solo.

L'incertezza della stazione della colonia vale circa un secondo d'arco sugli angoli. Su un bersaglio a due chilometri, un secondo d'arco corrisponde a circa {{rk|0}} millimetri di spostamento laterale, meno della larghezza di un prisma riflettore. Con distanze di qualche chilometro, la rete della colonia ha posizioni note entro un centimetro.

## Domande di controllo {#controllo}

::: esercizio Un bersaglio in alto [medio]
La stazione sul monolite misura un faro a 3200 m, con azimut 40° ed elevazione $+2{,}0^\circ$. Calcola le componenti del faro rispetto allo strumento.
>>> soluzione
La proiezione orizzontale vale $3200\cos 2^\circ \approx 3198$ m. Quindi $x \approx 3198\sin 40^\circ \approx 2056$ m, $y \approx 3198\cos 40^\circ \approx 2450$ m e $z = 3200\sin 2^\circ \approx 112$ m.
:::

::: esercizio Un minuto d'arco [base]
Un teodolite antico legge gli angoli al minuto d'arco, cioè a un sessantesimo di grado. Quale spostamento laterale corrisponde a un minuto d'arco su un bersaglio a 5 km?
>>> soluzione
Un minuto d'arco vale $\pi/(180 \times 60) \approx 2{,}91 \times 10^{-4}$ rad. Lo spostamento laterale vale $5000 \times 2{,}91 \times 10^{-4} \approx 1{,}5$ m.
:::

::: esercizio Cannocchiale diritto e capovolto [medio]
Un bersaglio viene letto a 47,2531° con il cannocchiale diritto e a 47,2547° con il cannocchiale capovolto. Quale valore si adotta, e quanto vale l'errore dello strumento che la doppia lettura elimina?
>>> soluzione
Si adotta la media, 47,2539°. Le due letture differiscono di 0,0016°; un errore che cambia segno capovolgendo il cannocchiale vale metà della differenza, circa 0,0008°, cioè circa 2,9 secondi d'arco.
:::
