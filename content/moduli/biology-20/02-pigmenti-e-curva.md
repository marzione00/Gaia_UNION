---
id: m02
titolo: Pigmenti e curva di risposta alla luce
sottotitolo: Spettri di assorbimento, punto di compensazione e saturazione
tipo: capitolo
livello: applica
minuti: 55
luogo: base
concetti: pigmento; clorofilla; carotenoide; spettro di assorbimento; curva di risposta alla luce; punto di compensazione; saturazione luminosa; fotoinibizione
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., §26.3; H. Lambers et al., Plant Physiological Ecology, 3ª ed., capitolo 2; Libro della galassia, capitolo «Fotosintesi e luce di altre stelle», sezione La curva di risposta alla luce
c-gr: g/9.81
c-co2p: 100*co2
---

La base agronomica occupa il container accanto alla serra due, e il quaderno della luce vi registra una curva di risposta per ogni coltura e per ogni stagione.

## I pigmenti {#pigmenti}

| Pigmento | Massimi di assorbimento | Colore trasmesso |
|---|---|---|
| clorofilla a | 430 e 662 nanometri | verde-azzurro |
| clorofilla b | 453 e 642 nanometri | verde |
| carotenoidi | da 400 a 500 nanometri | giallo-arancio |
| ficobiline | da 490 a 650 nanometri | rosso o blu |

La terza riga comprende i pigmenti che assorbono proprio nella regione in cui {{stella}} emette di più, e questo è il dato da cui parte il lavoro del programma.

| Funzione | Pigmenti coinvolti |
|---|---|
| raccolta della luce | tutti |
| trasferimento dell'energia al centro di reazione | clorofille e carotenoidi |
| protezione dall'eccesso di luce | carotenoidi, ciclo delle xantofille |
| dissipazione termica dell'energia in eccesso | carotenoidi |

Le ultime due righe sono la ragione per cui i carotenoidi contano più qui che sulla Terra: una luce intensa e ricca di blu richiede una capacità di dissipazione maggiore.

| Grandezza misurata nelle colture locali | Valore | Valore di riferimento terrestre |
|---|---|---|
| rapporto carotenoidi su clorofille | 0,42 | 0,25 |
| contenuto di xantofille | 1,8 volte | 1 |
| clorofilla totale per unità di superficie | 0,78 volte | 1 |

Le tre righe descrivono la risposta osservata: le piante riducono la clorofilla e aumentano i pigmenti protettivi, un adattamento noto come acclimatazione alla luce elevata.

## La curva di risposta {#curva}

L'andamento dell'assimilazione in funzione dell'irradianza si descrive con

$$A=\frac{A_\text{max}\,I}{K+I}-R_d$$

dove $A_\text{max}$ è l'assimilazione lorda massima, $K$ l'irradianza a cui si raggiunge metà del massimo e $R_d$ la respirazione al buio.

| Irradianza, micromoli al metro quadrato al secondo | Assimilazione netta |
|---|---|
| 0 | −2,0 |
| 25 | 0,2 |
| 50 | 2,0 |
| 100 | 4,7 |
| 200 | 8,0 |
| 400 | 11,3 |
| 800 | 14,0 |
| 1 600 | 15,8 |
| 3 400 | 16,9 |

I valori sono calcolati con $A_\text{max}=20$, $K=200$ e $R_d=2$, e l'ultima riga corrisponde all'irradianza che le serre ricevono in giornata coperta.

| Caratteristica della curva | Valore |
|---|---|
| punto di compensazione | 22 micromoli al metro quadrato al secondo |
| irradianza per il novanta per cento del massimo | 1 800 |
| guadagno fra 1 600 e 3 400 | 1,1 micromoli |

L'ultima riga è il risultato che orienta la progettazione delle serre: raddoppiare la luce oltre i millesettecento micromoli aggiunge il sette per cento di assimilazione, quindi l'eccesso è inutile.

## Il punto di compensazione {#compensazione}

Annullando l'assimilazione netta si ottiene

$$I_c=\frac{K\,R_d}{A_\text{max}-R_d}$$

| Grandezza | Effetto su $I_c$ |
|---|---|
| respirazione maggiore | lo alza |
| assimilazione massima maggiore | lo abbassa |
| $K$ maggiore, cioè saturazione più lenta | lo alza |

La prima riga spiega perché il punto di compensazione cresca con la temperatura: la respirazione aumenta più rapidamente dell'assimilazione, e a temperature elevate una foglia richiede più luce per pareggiare.

| Temperatura | Respirazione al buio | Punto di compensazione |
|---|---|---|
| 20 gradi | 1,2 | 13 |
| 30 gradi | 2,0 | 22 |
| 40 gradi | 3,4 | 41 |

L'ultima riga si avvicina alle condizioni delle serre di {{colonia}}, dove la temperatura interna si mantiene fra trenta e trentotto gradi, e il quaderno della luce annota che il raffreddamento è il principale costo energetico dell'impianto.

## La fotoinibizione {#fotoinibizione}

| Fenomeno | Contenuto |
|---|---|
| eccesso di luce assorbita | l'energia supera la capacità di utilizzo |
| formazione di specie reattive dell'ossigeno | danneggiano il fotosistema II |
| degradazione della proteina D1 | ogni 20 minuti a luce piena |
| riparazione continua | sintesi e reinserimento della proteina |

La terza riga descrive il ricambio più rapido di qualunque proteina vegetale, e la quarta la contromisura: la pianta ripara il danno invece di prevenirlo.

| Condizione | Esito |
|---|---|
| riparazione più veloce del danno | fotoinibizione reversibile |
| danno più veloce della riparazione | perdita di capacità fotosintetica |
| temperature elevate | riparazione rallentata |

La terza riga è la combinazione critica su {{pianeta}}: luce intensa e temperatura elevata agiscono nello stesso verso, e le serre devono intervenire su entrambe.

| Intervento delle serre | Effetto misurato |
|---|---|
| schermo riflettente al 45 per cento | irradianza da 3 400 a 1 870 |
| ventilazione forzata | temperatura da 42 a 34 gradi |
| entrambi | assimilazione da 11,4 a 15,2 |

L'ultima riga è il guadagno che giustifica l'impianto: ridurre la luce aumenta l'assimilazione, un risultato che chi arriva dalla Terra trova controintuitivo.

## Lo spettro di assorbimento e quello di azione {#spettri}

| Spettro | Che cosa misura |
|---|---|
| di assorbimento | la frazione di luce assorbita a ogni lunghezza d'onda |
| di azione | l'attività fotosintetica a ogni lunghezza d'onda |

La seconda riga è la grandezza che interessa al programma, e il confronto fra i due spettri rivela le lunghezze d'onda assorbite senza essere utilizzate.

| Lunghezza d'onda | Assorbimento | Azione fotosintetica |
|---|---|---|
| 440 nanometri | alto | medio |
| 500 nanometri | medio | basso |
| 550 nanometri | basso | basso |
| 670 nanometri | alto | alto |
| 700 nanometri | basso | medio |

La prima riga descrive il caso che conta qui: il blu viene assorbito molto e utilizzato in misura minore, perché parte dell'energia viene dissipata dai carotenoidi come protezione.

| Grandezza | Valore per le colture locali |
|---|---|
| efficienza quantica nel rosso | 0,085 molecole di anidride carbonica per fotone |
| efficienza quantica nel blu | 0,061 |
| rapporto | 0,72 |

L'ultima riga è il dato che il programma usa per valutare lo spettro di {{stella}}: a parità di numero di fotoni, una luce ricca di blu rende circa il trenta per cento in meno.

## Gli schermi delle serre {#schermi}

| Tipo di schermo | Effetto spettrale |
|---|---|
| rete neutra | riduce tutte le lunghezze d'onda allo stesso modo |
| filtro selettivo nel blu | riduce soprattutto sotto 500 nanometri |
| filtro per l'ultravioletto | taglia sotto 400 nanometri |
| superficie diffondente | riduce i picchi e aumenta la penetrazione nella chioma |

La seconda riga è la soluzione che Ottilia Sollazzo ha progettato per le serre due e tre, e corregge insieme l'eccesso di luce e lo squilibrio dello spettro.

| Configurazione | Irradianza utile | Frazione nel blu | Assimilazione |
|---|---|---|---|
| nessuno schermo | 3 400 | 39 per cento | 11,4 |
| rete neutra al 45 per cento | 1 870 | 39 per cento | 14,1 |
| filtro selettivo | 1 950 | 27 per cento | 15,2 |

La terza riga ottiene l'assimilazione migliore con più luce della seconda, perché corregge lo spettro invece di ridurre soltanto l'intensità.

## Che cosa la curva non descrive {#nondescrive}

| Grandezza assente dalla formula | Effetto reale |
|---|---|
| anidride carbonica disponibile | limita l'assimilazione a luce elevata |
| apertura degli stomi | regola l'ingresso dell'anidride carbonica |
| temperatura | agisce su respirazione e riparazione |
| stato idrico della pianta | chiude gli stomi in condizioni di stress |

La prima riga è il limite principale: la curva descrive la risposta alla luce a concentrazione di anidride carbonica fissa, e nelle serre quella concentrazione cala durante il giorno se la ventilazione è insufficiente.

| Anidride carbonica nella serra | Assimilazione a 1 870 micromoli |
|---|---|
| 400 parti per milione | 14,1 |
| 250 parti per milione | 9,8 |
| 700 parti per milione | 17,6 |

L'ultima riga mostra il guadagno della fertilizzazione carbonica, che le serre praticano usando l'anidride carbonica dell'atmosfera locale, abbondante e facile da concentrare.

| Grandezza | Valore |
|---|---|
| anidride carbonica atmosferica di {{pianeta}} | {{co2p|1}} per cento, pari a 772 parti per milione in volume |
| pressione parziale corrispondente | 59 pascal |
| pressione parziale terrestre | 42 pascal |

L'ultima riga mostra che il pianeta offre più anidride carbonica della Terra in termini di pressione parziale, e il quaderno della luce lo annota come il solo vantaggio spettante alle serre rispetto a quelle terrestri.

## Le curve depositate {#depositate}

| Coltura | $A_\text{max}$ | $K$ | $R_d$ | Punto di compensazione |
|---|---|---|---|---|
| cereale a foglia stretta | 24 | 240 | 2,4 | 27 |
| legume a foglia larga | 20 | 200 | 2,0 | 22 |
| ortaggio a foglia | 14 | 150 | 1,6 | 19 |
| alga della vasca | 32 | 320 | 3,0 | 33 |

L'ultima riga porta i valori più alti in tutte le colonne, e il quaderno della luce annota che le alghe tollerano meglio l'irradianza locale proprio perché saturano più tardi.

| Confronto fra le colture | Assimilazione a 1 870 micromoli |
|---|---|
| cereale | 18,9 |
| legume | 16,1 |
| ortaggio | 11,4 |
| alga | 24,3 |

L'ultima riga eccede la terza di oltre il doppio, e la differenza è la ragione per cui le vasche algali forniscono metà della produzione primaria dell'insediamento pur occupando un quarto della superficie coltivata. Il quaderno della luce riporta le quattro curve in appendice a ogni relazione, perché ogni decisione sugli schermi dipende da esse.

## La composizione pigmentaria delle colture {#composizione}

| Coltura | Clorofilla a | Clorofilla b | Carotenoidi | Rapporto carotenoidi su clorofilla |
|---|---|---|---|---|
| cereale | 1,00 | 0,34 | 0,51 | 0,38 |
| legume | 1,00 | 0,41 | 0,47 | 0,33 |
| ortaggio | 1,00 | 0,38 | 0,58 | 0,42 |
| alga in vasca | 1,00 | 0,12 | 0,44 | 0,39 |

L'ultima colonna contiene valori superiori di circa il cinquanta per cento a quelli delle corrispondenti colture terrestri, e il quaderno della luce li registra come la firma dell'acclimatazione alla luce elevata.

| Grandezza | Colture locali | Corrispondenti terrestri |
|---|---|---|
| rapporto carotenoidi su clorofilla | da 0,33 a 0,42 | da 0,22 a 0,28 |
| clorofilla per unità di superficie | 0,71 | 1,00 |
| assimilazione massima | 1,09 | 1,00 |

Le ultime due righe vanno in direzioni opposte, e insieme descrivono la strategia che le piante adottano quando la luce eccede: raccogliere meno e proteggersi di più.

## Domande {#esercizi}

::: esercizio Il guadagno inutile [base]
Quanto si guadagna raddoppiando l'irradianza da 1 600 a 3 400?
>>> soluzione
Poco più di un micromole al metro quadrato al secondo, da 15,8 a 16,9, cioè il sette per cento: la curva è già prossima alla saturazione.
:::

::: esercizio Compensazione e temperatura [medio]
Perché il punto di compensazione cresce con la temperatura?
>>> soluzione
Perché la respirazione al buio aumenta con la temperatura più rapidamente dell'assimilazione massima: con $R_d$ che passa da 1,2 a 3,4 il punto di compensazione sale da 13 a 41 micromoli al metro quadrato al secondo.
:::

::: esercizio Meno luce, più assimilazione [avanzato]
Perché ridurre la luce aumenta l'assimilazione nelle serre?
>>> soluzione
Perché l'irradianza era oltre la saturazione e causava fotoinibizione. Sopra i millesettecento micromoli l'assimilazione cresce di pochi punti percentuali, mentre l'eccesso di energia assorbita genera specie reattive che degradano il fotosistema II più in fretta di quanto la riparazione le compensi, tanto più che la temperatura elevata rallenta la riparazione. Lo schermo riduce il danno senza togliere luce utile.
:::
