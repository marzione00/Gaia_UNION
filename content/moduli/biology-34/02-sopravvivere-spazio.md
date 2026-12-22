---
id: m02
titolo: Sopravvivere nello spazio
sottotitolo: Vuoto, ultravioletto, raggi cosmici e il peso della schermatura
tipo: capitolo
livello: applica
minuti: 70
luogo: base
concetti: dose decimale; dose annua; raggi cosmici galattici; vento solare; schermatura; traversata
fonti: registro della collezione di {{colonia}}, modulo dell'esposizione; Libro della galassia, capitolo «Panspermia e protezione planetaria», sezione Sopravvivere nello spazio
c-albp: 100*albedo
---

La base strumentale accanto alla collezione ospita il rastrello di esposizione del programma, montato all'esterno, e vi si tiene la sessione sulla sopravvivenza nello spazio.

## I quattro pericoli {#pericoli}

| Pericolo | Effetto | Schermatura efficace |
|---|---|---|
| vuoto | disidratazione | nessuna necessaria per le spore secche |
| escursioni di temperatura | stress fisico | modesta |
| luce ultravioletta solare | danno al materiale genetico in superficie | pochi millimetri di roccia o polvere |
| radiazione ionizzante | danno cumulativo in profondità | metri di roccia |

Le ultime due righe costituiscono la gerarchia stabilita dagli esperimenti: l'ultravioletto uccide in fretta chi è esposto, e basta pochissimo a fermarlo; la radiazione ionizzante agisce lentamente e richiede schermature spesse.

## Il vento solare e i raggi cosmici {#vento}

| Radiazione | Energia tipica | Profondità di penetrazione |
|---|---|---|
| vento solare | circa un chiloelettronvolt per nucleone | meno di un micrometro di roccia |
| particelle dei brillamenti solari | da megaelettronvolt a gigaelettronvolt | centimetri o decimetri |
| raggi cosmici galattici | da gigaelettronvolt in su | metri |

La prima riga mostra che il vento solare non raggiunge l'interno di una roccia, e la sua confusione con i raggi cosmici costituisce uno degli errori che il modulo dedicato elenca.

La distinzione ha una conseguenza pratica sulla progettazione degli esperimenti. Un campione esposto sulla superficie di una stazione subisce vento solare, ultravioletto e raggi cosmici insieme, e la separazione dei contributi richiede schermature differenziate: un filtro che blocchi l'ultravioletto lascia passare i raggi cosmici, uno spessore di alluminio ferma il vento solare e le particelle dei brillamenti, e nulla di ragionevole ferma i raggi cosmici galattici.

## Gli esperimenti di esposizione {#esperimenti}

| Esperimento | Periodo | Risultato principale |
|---|---|---|
| LDEF | dal 1984 al 1990 | spore di Bacillus subtilis al buio sopravvissute in buona parte per quasi sei anni |
| LDEF | lo stesso | spore esposte al Sole senza schermo quasi tutte uccise |
| EXPOSE | dal 2008 | l'ultravioletto è il pericolo principale in superficie, pochi millimetri lo schermano |
| Tanpopo | uno, due e tre anni | aggregati di Deinococcus radiodurans spessi almeno mezzo millimetro ancora vivi dopo tre anni |

L'ultima riga, riferita nel 2020 da Yuko Kawaguchi e collaboratori, mostra un meccanismo di autoprotezione: gli strati esterni di cellule morte schermano quelli interni.

## La legge di sopravvivenza {#legge}

Per i microrganismi chiusi dentro una roccia l'ultravioletto non conta, e il fattore limitante diventa la radiazione ionizzante, che si accumula per tutta la durata del viaggio. La sopravvivenza segue con buona approssimazione una legge esponenziale:

$$S=10^{-d\,t/D_{10}}$$

dove $d$ è la dose annua, $t$ la durata e $D_{10}$ la dose decimale, cioè la dose che riduce la popolazione di un fattore dieci.

| Grandezza | Valore |
|---|---|
| dose misurata dallo strumento RAD in viaggio verso Marte | circa 1,8 milligray al giorno, cioè 0,67 gray all'anno |
| dose a qualche metro di profondità in una roccia | circa un milligray all'anno |
| dose decimale di spore batteriche | circa 2 kilogray |
| dose decimale di Deinococcus radiodurans | circa 10 kilogray |

Le prime due righe differiscono di un fattore seicentosettanta, e questo rapporto decide la sopravvivenza su tempi lunghi.

| Condizione | Tempo per una riduzione di dieci volte |
|---|---|
| dietro schermatura leggera, 0,67 gray all'anno | circa 3 000 anni |
| a qualche metro di profondità, un milligray all'anno | circa 2 milioni di anni |

Con la prima riga, dopo un milione di anni resterebbe meno di una spora su dieci alla trecentotrentacinque, cioè nessuna; con la seconda, una parte della popolazione sopravvive a viaggi lunghi come quello di ALH84001.

::: figura libro-sopravvivenza
{"w":760,"h":300,"items":[{"t":"axes","o":[90,260],"x":[640,"t, anni"],"y":[225,""],"sx":92,"sy":22,"xt":[[0,"10²"],[1,"10³"],[2,"10⁴"],[3,"10⁵"],[4,"10⁶"],[5,"10⁷"],[6,"10⁸"]],"yt":[[10,"10⁰"],[8,"10⁻²"],[6,"10⁻⁴"],[4,"10⁻⁶"],[2,"10⁻⁸"],[0,"10⁻¹⁰"]]},{"t":"text","p":[98,26],"s":"frazione sopravvissuta","c":"ax","size":14,"a":"start"},{"t":"plot","o":[90,260],"sx":92,"sy":22,"pts":[[0.0,9.9665],[0.01,9.9657197],[0.02,9.9649212],[0.03,9.9641041],[0.04,9.963268],[0.05,9.9624124],[0.06,9.9615369],[0.07,9.9606409],[0.08,9.9597241],[0.09,9.958786],[0.1,9.957826],[0.11,9.9568436],[0.12,9.9558384],[0.13,9.9548097],[0.14,9.9537571],[0.15,9.95268],[0.16,9.9515778],[0.17,9.9504499],[0.18,9.9492957],[0.19,9.9481146],[0.2,9.9469061],[0.21,9.9456694],[0.22,9.9444038],[0.23,9.9431088],[0.24,9.9417837],[0.25,9.9404276],[0.26,9.93904],[0.27,9.9376201],[0.28,9.9361671],[0.29,9.9346802],[0.3,9.9331587],[0.31,9.9316018],[0.32,9.9300086],[0.33,9.9283783],[0.34,9.92671],[0.35,9.9250028],[0.36,9.9232559],[0.37,9.9214683],[0.38,9.9196391],[0.39,9.9177673],[0.4,9.9158518],[0.41,9.9138917],[0.42,9.911886],[0.43,9.9098336],[0.44,9.9077333],[0.45,9.9055842],[0.46,9.9033849],[0.47,9.9011345],[0.48,9.8988316],[0.49,9.8964751],[0.5,9.8940637],[0.51,9.8915961],[0.52,9.8890711],[0.53,9.8864872],[0.54,9.8838432],[0.55,9.8811375],[0.56,9.8783689],[0.57,9.8755357],[0.58,9.8726366],[0.59,9.8696699],[0.6,9.8666341],[0.61,9.8635276],[0.62,9.8603488],[0.63,9.8570959],[0.64,9.8537672],[0.65,9.850361],[0.66,9.8468755],[0.67,9.8433087],[0.68,9.8396589],[0.69,9.8359241],[0.7,9.8321023],[0.71,9.8281914],[0.72,9.8241895],[0.73,9.8200943],[0.74,9.8159038],[0.75,9.8116157],[0.76,9.8072276],[0.77,9.8027374],[0.78,9.7981425],[0.79,9.7934407],[0.8,9.7886293],[0.81,9.7837058],[0.82,9.7786677],[0.83,9.7735122],[0.84,9.7682366],[0.85,9.7628382],[0.86,9.757314],[0.87,9.7516611],[0.88,9.7458765],[0.89,9.7399572],[0.9,9.7339],[0.91,9.7277018],[0.92,9.7213591],[0.93,9.7148688],[0.94,9.7082272],[0.95,9.7014309],[0.96,9.6944764],[0.97,9.6873598],[0.98,9.6800775],[0.99,9.6726255],[1.0,9.665],[1.01,9.6571968],[1.02,9.6492119],[1.03,9.641041],[1.04,9.6326798],[1.05,9.6241238],[1.06,9.6153685],[1.07,9.6064093],[1.08,9.5972414],[1.09,9.58786],[1.1,9.57826],[1.11,9.5684364],[1.12,9.558384],[1.13,9.5480974],[1.14,9.5375713],[1.15,9.5267999],[1.16,9.5157777],[1.17,9.5044987],[1.18,9.492957],[1.19,9.4811464],[1.2,9.4690608],[1.21,9.4566936],[1.22,9.4440384],[1.23,9.4310884],[1.24,9.4178367],[1.25,9.4042764],[1.26,9.3904002],[1.27,9.3762008],[1.28,9.3616707],[1.29,9.3468021],[1.3,9.3315871],[1.31,9.3160178],[1.32,9.3000858],[1.33,9.2837827],[1.34,9.2670999],[1.35,9.2500284],[1.36,9.2325593],[1.37,9.2146833],[1.38,9.196391],[1.39,9.1776725],[1.4,9.158518],[1.41,9.1389174],[1.42,9.1188602],[1.43,9.0983358],[1.44,9.0773334],[1.45,9.0558417],[1.46,9.0338494],[1.47,9.0113449],[1.48,8.9883162],[1.49,8.964751],[1.5,8.940637],[1.51,8.9159612],[1.52,8.8907107],[1.53,8.8648721],[1.54,8.8384316],[1.55,8.8113751],[1.56,8.7836885],[1.57,8.755357],[1.58,8.7263655],[1.59,8.6966988],[1.6,8.666341],[1.61,8.6352761],[1.62,8.6034876],[1.63,8.5709586],[1.64,8.537672],[1.65,8.50361],[1.66,8.4687546],[1.67,8.4330873],[1.68,8.3965892],[1.69,8.359241],[1.7,8.3210228],[1.71,8.2819144],[1.72,8.241895],[1.73,8.2009435],[1.74,8.1590381],[1.75,8.1161566],[1.76,8.0722762],[1.77,8.0273738],[1.78,7.9814254],[1.79,7.9344067],[1.8,7.8862929],[1.81,7.8370583],[1.82,7.7866769],[1.83,7.735122],[1.84,7.6823662],[1.85,7.6283816],[1.86,7.5731395],[1.87,7.5166107],[1.88,7.4587651],[1.89,7.3995722],[1.9,7.3390004],[1.91,7.2770178],[1.92,7.2135914],[1.93,7.1486876],[1.94,7.082272],[1.95,7.0143094],[1.96,6.9447637],[1.97,6.8735981],[1.98,6.8007748],[1.99,6.7262553],[2.0,6.65],[2.01,6.5719685],[2.02,6.4921194],[2.03,6.4104103],[2.04,6.326798],[2.05,6.2412382],[2.06,6.1536854],[2.07,6.0640932],[2.08,5.9724141],[2.09,5.8785996],[2.1,5.7825999],[2.11,5.684364],[2.12,5.5838399],[2.13,5.4809743],[2.14,5.3757127],[2.15,5.2679992],[2.16,5.1577768],[2.17,5.0449869],[2.18,4.9295698],[2.19,4.8114643],[2.2,4.6906078],[2.21,4.5669362],[2.22,4.4403839],[2.23,4.3108838],[2.24,4.1783672],[2.25,4.042764],[2.26,3.9040021],[2.27,3.7620081],[2.28,3.6167066],[2.29,3.4680206],[2.3,3.3158712],[2.31,3.1601779],[2.32,3.000858],[2.33,2.837827],[2.34,2.6709986],[2.35,2.5002842],[2.36,2.3255934],[2.37,2.1468335],[2.38,1.9639097],[2.39,1.7767251],[2.4,1.5851805],[2.41,1.3891741],[2.42,1.1886022],[2.43,0.9833584],[2.44,0.7733338],[2.45,0.5584172],[2.46,0.3384945],[2.47,0.1134491]],"c":"force4","w":2.3},{"t":"text","p":[298.0,154],"s":"0,67 Gy/anno","c":"force4","size":10,"a":"start"},{"t":"plot","o":[90,260],"sx":92,"sy":22,"pts":[[0.0,9.99665],[0.01,9.996572],[0.02,9.9964921],[0.03,9.9964104],[0.04,9.9963268],[0.05,9.9962412],[0.06,9.9961537],[0.07,9.9960641],[0.08,9.9959724],[0.09,9.9958786],[0.1,9.9957826],[0.11,9.9956844],[0.12,9.9955838],[0.13,9.995481],[0.14,9.9953757],[0.15,9.995268],[0.16,9.9951578],[0.17,9.995045],[0.18,9.9949296],[0.19,9.9948115],[0.2,9.9946906],[0.21,9.9945669],[0.22,9.9944404],[0.23,9.9943109],[0.24,9.9941784],[0.25,9.9940428],[0.26,9.993904],[0.27,9.993762],[0.28,9.9936167],[0.29,9.993468],[0.3,9.9933159],[0.31,9.9931602],[0.32,9.9930009],[0.33,9.9928378],[0.34,9.992671],[0.35,9.9925003],[0.36,9.9923256],[0.37,9.9921468],[0.38,9.9919639],[0.39,9.9917767],[0.4,9.9915852],[0.41,9.9913892],[0.42,9.9911886],[0.43,9.9909834],[0.44,9.9907733],[0.45,9.9905584],[0.46,9.9903385],[0.47,9.9901134],[0.48,9.9898832],[0.49,9.9896475],[0.5,9.9894064],[0.51,9.9891596],[0.52,9.9889071],[0.53,9.9886487],[0.54,9.9883843],[0.55,9.9881138],[0.56,9.9878369],[0.57,9.9875536],[0.58,9.9872637],[0.59,9.986967],[0.6,9.9866634],[0.61,9.9863528],[0.62,9.9860349],[0.63,9.9857096],[0.64,9.9853767],[0.65,9.9850361],[0.66,9.9846875],[0.67,9.9843309],[0.68,9.9839659],[0.69,9.9835924],[0.7,9.9832102],[0.71,9.9828191],[0.72,9.982419],[0.73,9.9820094],[0.74,9.9815904],[0.75,9.9811616],[0.76,9.9807228],[0.77,9.9802737],[0.78,9.9798143],[0.79,9.9793441],[0.8,9.9788629],[0.81,9.9783706],[0.82,9.9778668],[0.83,9.9773512],[0.84,9.9768237],[0.85,9.9762838],[0.86,9.9757314],[0.87,9.9751661],[0.88,9.9745877],[0.89,9.9739957],[0.9,9.97339],[0.91,9.9727702],[0.92,9.9721359],[0.93,9.9714869],[0.94,9.9708227],[0.95,9.9701431],[0.96,9.9694476],[0.97,9.968736],[0.98,9.9680077],[0.99,9.9672626],[1.0,9.9665],[1.01,9.9657197],[1.02,9.9649212],[1.03,9.9641041],[1.04,9.963268],[1.05,9.9624124],[1.06,9.9615369],[1.07,9.9606409],[1.08,9.9597241],[1.09,9.958786],[1.1,9.957826],[1.11,9.9568436],[1.12,9.9558384],[1.13,9.9548097],[1.14,9.9537571],[1.15,9.95268],[1.16,9.9515778],[1.17,9.9504499],[1.18,9.9492957],[1.19,9.9481146],[1.2,9.9469061],[1.21,9.9456694],[1.22,9.9444038],[1.23,9.9431088],[1.24,9.9417837],[1.25,9.9404276],[1.26,9.93904],[1.27,9.9376201],[1.28,9.9361671],[1.29,9.9346802],[1.3,9.9331587],[1.31,9.9316018],[1.32,9.9300086],[1.33,9.9283783],[1.34,9.92671],[1.35,9.9250028],[1.36,9.9232559],[1.37,9.9214683],[1.38,9.9196391],[1.39,9.9177673],[1.4,9.9158518],[1.41,9.9138917],[1.42,9.911886],[1.43,9.9098336],[1.44,9.9077333],[1.45,9.9055842],[1.46,9.9033849],[1.47,9.9011345],[1.48,9.8988316],[1.49,9.8964751],[1.5,9.8940637],[1.51,9.8915961],[1.52,9.8890711],[1.53,9.8864872],[1.54,9.8838432],[1.55,9.8811375],[1.56,9.8783689],[1.57,9.8755357],[1.58,9.8726366],[1.59,9.8696699],[1.6,9.8666341],[1.61,9.8635276],[1.62,9.8603488],[1.63,9.8570959],[1.64,9.8537672],[1.65,9.850361],[1.66,9.8468755],[1.67,9.8433087],[1.68,9.8396589],[1.69,9.8359241],[1.7,9.8321023],[1.71,9.8281914],[1.72,9.8241895],[1.73,9.8200943],[1.74,9.8159038],[1.75,9.8116157],[1.76,9.8072276],[1.77,9.8027374],[1.78,9.7981425],[1.79,9.7934407],[1.8,9.7886293],[1.81,9.7837058],[1.82,9.7786677],[1.83,9.7735122],[1.84,9.7682366],[1.85,9.7628382],[1.86,9.757314],[1.87,9.7516611],[1.88,9.7458765],[1.89,9.7399572],[1.9,9.7339],[1.91,9.7277018],[1.92,9.7213591],[1.93,9.7148688],[1.94,9.7082272],[1.95,9.7014309],[1.96,9.6944764],[1.97,9.6873598],[1.98,9.6800775],[1.99,9.6726255],[2.0,9.665],[2.01,9.6571968],[2.02,9.6492119],[2.03,9.641041],[2.04,9.6326798],[2.05,9.6241238],[2.06,9.6153685],[2.07,9.6064093],[2.08,9.5972414],[2.09,9.58786],[2.1,9.57826],[2.11,9.5684364],[2.12,9.558384],[2.13,9.5480974],[2.14,9.5375713],[2.15,9.5267999],[2.16,9.5157777],[2.17,9.5044987],[2.18,9.492957],[2.19,9.4811464],[2.2,9.4690608],[2.21,9.4566936],[2.22,9.4440384],[2.23,9.4310884],[2.24,9.4178367],[2.25,9.4042764],[2.26,9.3904002],[2.27,9.3762008],[2.28,9.3616707],[2.29,9.3468021],[2.3,9.3315871],[2.31,9.3160178],[2.32,9.3000858],[2.33,9.2837827],[2.34,9.2670999],[2.35,9.2500284],[2.36,9.2325593],[2.37,9.2146833],[2.38,9.196391],[2.39,9.1776725],[2.4,9.158518],[2.41,9.1389174],[2.42,9.1188602],[2.43,9.0983358],[2.44,9.0773334],[2.45,9.0558417],[2.46,9.0338494],[2.47,9.0113449],[2.48,8.9883162],[2.49,8.964751],[2.5,8.940637],[2.51,8.9159612],[2.52,8.8907107],[2.53,8.8648721],[2.54,8.8384316],[2.55,8.8113751],[2.56,8.7836885],[2.57,8.755357],[2.58,8.7263655],[2.59,8.6966988],[2.6,8.666341],[2.61,8.6352761],[2.62,8.6034876],[2.63,8.5709586],[2.64,8.537672],[2.65,8.50361],[2.66,8.4687546],[2.67,8.4330873],[2.68,8.3965892],[2.69,8.359241],[2.7,8.3210228],[2.71,8.2819144],[2.72,8.241895],[2.73,8.2009435],[2.74,8.1590381],[2.75,8.1161566],[2.76,8.0722762],[2.77,8.0273738],[2.78,7.9814254],[2.79,7.9344067],[2.8,7.8862929],[2.81,7.8370583],[2.82,7.7866769],[2.83,7.735122],[2.84,7.6823662],[2.85,7.6283816],[2.86,7.5731395],[2.87,7.5166107],[2.88,7.4587651],[2.89,7.3995722],[2.9,7.3390004],[2.91,7.2770178],[2.92,7.2135914],[2.93,7.1486876],[2.94,7.082272],[2.95,7.0143094],[2.96,6.9447637],[2.97,6.8735981],[2.98,6.8007748],[2.99,6.7262553],[3.0,6.65],[3.01,6.5719685],[3.02,6.4921194],[3.03,6.4104103],[3.04,6.326798],[3.05,6.2412382],[3.06,6.1536854],[3.07,6.0640932],[3.08,5.9724141],[3.09,5.8785996],[3.1,5.7825999],[3.11,5.684364],[3.12,5.5838399],[3.13,5.4809743],[3.14,5.3757127],[3.15,5.2679992],[3.16,5.1577768],[3.17,5.0449869],[3.18,4.9295698],[3.19,4.8114643],[3.2,4.6906078],[3.21,4.5669362],[3.22,4.4403839],[3.23,4.3108838],[3.24,4.1783672],[3.25,4.042764],[3.26,3.9040021],[3.27,3.7620081],[3.28,3.6167066],[3.29,3.4680206],[3.3,3.3158712],[3.31,3.1601779],[3.32,3.000858],[3.33,2.837827],[3.34,2.6709986],[3.35,2.5002842],[3.36,2.3255934],[3.37,2.1468335],[3.38,1.9639097],[3.39,1.7767251],[3.4,1.5851805],[3.41,1.3891741],[3.42,1.1886022],[3.43,0.9833584],[3.44,0.7733338],[3.45,0.5584172],[3.46,0.3384945],[3.47,0.1134491]],"c":"force","w":2.3},{"t":"text","p":[390.0,154],"s":"0,067 Gy/anno","c":"force","size":10,"a":"start"},{"t":"plot","o":[90,260],"sx":92,"sy":22,"pts":[[0.0,9.99995],[0.01,9.9999488],[0.02,9.9999476],[0.03,9.9999464],[0.04,9.9999452],[0.05,9.9999439],[0.06,9.9999426],[0.07,9.9999413],[0.08,9.9999399],[0.09,9.9999385],[0.1,9.9999371],[0.11,9.9999356],[0.12,9.9999341],[0.13,9.9999326],[0.14,9.999931],[0.15,9.9999294],[0.16,9.9999277],[0.17,9.999926],[0.18,9.9999243],[0.19,9.9999226],[0.2,9.9999208],[0.21,9.9999189],[0.22,9.999917],[0.23,9.9999151],[0.24,9.9999131],[0.25,9.9999111],[0.26,9.999909],[0.27,9.9999069],[0.28,9.9999047],[0.29,9.9999025],[0.3,9.9999002],[0.31,9.9998979],[0.32,9.9998955],[0.33,9.9998931],[0.34,9.9998906],[0.35,9.9998881],[0.36,9.9998855],[0.37,9.9998828],[0.38,9.9998801],[0.39,9.9998773],[0.4,9.9998744],[0.41,9.9998715],[0.42,9.9998685],[0.43,9.9998654],[0.44,9.9998623],[0.45,9.9998591],[0.46,9.9998558],[0.47,9.9998524],[0.48,9.999849],[0.49,9.9998455],[0.5,9.9998419],[0.51,9.9998382],[0.52,9.9998344],[0.53,9.9998306],[0.54,9.9998266],[0.55,9.9998226],[0.56,9.9998185],[0.57,9.9998142],[0.58,9.9998099],[0.59,9.9998055],[0.6,9.9998009],[0.61,9.9997963],[0.62,9.9997916],[0.63,9.9997867],[0.64,9.9997817],[0.65,9.9997767],[0.66,9.9997715],[0.67,9.9997661],[0.68,9.9997607],[0.69,9.9997551],[0.7,9.9997494],[0.71,9.9997436],[0.72,9.9997376],[0.73,9.9997315],[0.74,9.9997252],[0.75,9.9997188],[0.76,9.9997123],[0.77,9.9997056],[0.78,9.9996987],[0.79,9.9996917],[0.8,9.9996845],[0.81,9.9996772],[0.82,9.9996697],[0.83,9.999662],[0.84,9.9996541],[0.85,9.999646],[0.86,9.9996378],[0.87,9.9996293],[0.88,9.9996207],[0.89,9.9996119],[0.9,9.9996028],[0.91,9.9995936],[0.92,9.9995841],[0.93,9.9995744],[0.94,9.9995645],[0.95,9.9995544],[0.96,9.999544],[0.97,9.9995334],[0.98,9.9995225],[0.99,9.9995114],[1.0,9.9995],[1.01,9.9994884],[1.02,9.9994764],[1.03,9.9994642],[1.04,9.9994518],[1.05,9.999439],[1.06,9.9994259],[1.07,9.9994126],[1.08,9.9993989],[1.09,9.9993849],[1.1,9.9993705],[1.11,9.9993559],[1.12,9.9993409],[1.13,9.9993255],[1.14,9.9993098],[1.15,9.9992937],[1.16,9.9992773],[1.17,9.9992604],[1.18,9.9992432],[1.19,9.9992256],[1.2,9.9992076],[1.21,9.9991891],[1.22,9.9991702],[1.23,9.9991509],[1.24,9.9991311],[1.25,9.9991109],[1.26,9.9990901],[1.27,9.999069],[1.28,9.9990473],[1.29,9.9990251],[1.3,9.9990024],[1.31,9.9989791],[1.32,9.9989554],[1.33,9.998931],[1.34,9.9989061],[1.35,9.9988806],[1.36,9.9988546],[1.37,9.9988279],[1.38,9.9988006],[1.39,9.9987726],[1.4,9.9987441],[1.41,9.9987148],[1.42,9.9986849],[1.43,9.9986542],[1.44,9.9986229],[1.45,9.9985908],[1.46,9.998558],[1.47,9.9985244],[1.48,9.99849],[1.49,9.9984549],[1.5,9.9984189],[1.51,9.998382],[1.52,9.9983443],[1.53,9.9983058],[1.54,9.9982663],[1.55,9.9982259],[1.56,9.9981846],[1.57,9.9981423],[1.58,9.9980991],[1.59,9.9980548],[1.6,9.9980095],[1.61,9.9979631],[1.62,9.9979157],[1.63,9.9978671],[1.64,9.9978174],[1.65,9.9977666],[1.66,9.9977146],[1.67,9.9976613],[1.68,9.9976068],[1.69,9.9975511],[1.7,9.9974941],[1.71,9.9974357],[1.72,9.997376],[1.73,9.9973148],[1.74,9.9972523],[1.75,9.9971883],[1.76,9.9971228],[1.77,9.9970558],[1.78,9.9969872],[1.79,9.996917],[1.8,9.9968452],[1.81,9.9967717],[1.82,9.9966965],[1.83,9.9966196],[1.84,9.9965408],[1.85,9.9964603],[1.86,9.9963778],[1.87,9.9962934],[1.88,9.9962071],[1.89,9.9961188],[1.9,9.9960284],[1.91,9.9959358],[1.92,9.9958412],[1.93,9.9957443],[1.94,9.9956452],[1.95,9.9955437],[1.96,9.9954399],[1.97,9.9953337],[1.98,9.995225],[1.99,9.9951138],[2.0,9.995],[2.01,9.9948835],[2.02,9.9947644],[2.03,9.9946424],[2.04,9.9945176],[2.05,9.9943899],[2.06,9.9942592],[2.07,9.9941255],[2.08,9.9939887],[2.09,9.9938487],[2.1,9.9937054],[2.11,9.9935588],[2.12,9.9934087],[2.13,9.9932552],[2.14,9.9930981],[2.15,9.9929373],[2.16,9.9927728],[2.17,9.9926045],[2.18,9.9924322],[2.19,9.9922559],[2.2,9.9920755],[2.21,9.9918909],[2.22,9.9917021],[2.23,9.9915088],[2.24,9.991311],[2.25,9.9911086],[2.26,9.9909015],[2.27,9.9906896],[2.28,9.9904727],[2.29,9.9902508],[2.3,9.9900237],[2.31,9.9897913],[2.32,9.9895535],[2.33,9.9893102],[2.34,9.9890612],[2.35,9.9888064],[2.36,9.9885457],[2.37,9.9882789],[2.38,9.9880058],[2.39,9.9877265],[2.4,9.9874406],[2.41,9.987148],[2.42,9.9868487],[2.43,9.9865423],[2.44,9.9862289],[2.45,9.9859081],[2.46,9.9855798],[2.47,9.985244],[2.48,9.9849002],[2.49,9.9845485],[2.5,9.9841886],[2.51,9.9838203],[2.52,9.9834434],[2.53,9.9830578],[2.54,9.9826632],[2.55,9.9822593],[2.56,9.9818461],[2.57,9.9814232],[2.58,9.9809905],[2.59,9.9805477],[2.6,9.9800946],[2.61,9.979631],[2.62,9.9791565],[2.63,9.978671],[2.64,9.9781742],[2.65,9.9776658],[2.66,9.9771456],[2.67,9.9766132],[2.68,9.9760685],[2.69,9.9755111],[2.7,9.9749406],[2.71,9.9743569],[2.72,9.9737596],[2.73,9.9731484],[2.74,9.972523],[2.75,9.9718829],[2.76,9.971228],[2.77,9.9705578],[2.78,9.969872],[2.79,9.9691702],[2.8,9.9684521],[2.81,9.9677173],[2.82,9.9669653],[2.83,9.9661959],[2.84,9.9654085],[2.85,9.9646027],[2.86,9.9637782],[2.87,9.9629345],[2.88,9.9620711],[2.89,9.9611876],[2.9,9.9602836],[2.91,9.9593585],[2.92,9.9584118],[2.93,9.9574431],[2.94,9.9564518],[2.95,9.9554375],[2.96,9.9543995],[2.97,9.9533373],[2.98,9.9522504],[2.99,9.9511381],[3.0,9.95],[3.01,9.9488354],[3.02,9.9476436],[3.03,9.946424],[3.04,9.9451761],[3.05,9.9438991],[3.06,9.9425923],[3.07,9.9412551],[3.08,9.9398868],[3.09,9.9384866],[3.1,9.9370537],[3.11,9.9355875],[3.12,9.9340872],[3.13,9.9325519],[3.14,9.9309808],[3.15,9.9293731],[3.16,9.927728],[3.17,9.9260446],[3.18,9.9243219],[3.19,9.9225592],[3.2,9.9207553],[3.21,9.9189095],[3.22,9.9170207],[3.23,9.9150878],[3.24,9.91311],[3.25,9.911086],[3.26,9.909015],[3.27,9.9068956],[3.28,9.904727],[3.29,9.9025078],[3.3,9.9002369],[3.31,9.8979131],[3.32,9.8955352],[3.33,9.8931019],[3.34,9.8906119],[3.35,9.8880639],[3.36,9.8854566],[3.37,9.8827886],[3.38,9.8800584],[3.39,9.8772646],[3.4,9.8744057],[3.41,9.8714802],[3.42,9.8684866],[3.43,9.8654233],[3.44,9.8622886],[3.45,9.8590809],[3.46,9.8557984],[3.47,9.8524395],[3.48,9.8490024],[3.49,9.8454852],[3.5,9.8418861],[3.51,9.8382032],[3.52,9.8344344],[3.53,9.8305779],[3.54,9.8266316],[3.55,9.8225933],[3.56,9.818461],[3.57,9.8142324],[3.58,9.8099053],[3.59,9.8054774],[3.6,9.8009464],[3.61,9.7963099],[3.62,9.7915653],[3.63,9.7867102],[3.64,9.7817421],[3.65,9.7766582],[3.66,9.7714559],[3.67,9.7661324],[3.68,9.760685],[3.69,9.7551106],[3.7,9.7494064],[3.71,9.7435693],[3.72,9.7375963],[3.73,9.7314841],[3.74,9.7252296],[3.75,9.7188293],[3.76,9.71228],[3.77,9.7055782],[3.78,9.6987202],[3.79,9.6917025],[3.8,9.6845213],[3.81,9.6771729],[3.82,9.6696533],[3.83,9.6619585],[3.84,9.6540845],[3.85,9.6460271],[3.86,9.637782],[3.87,9.6293449],[3.88,9.6207112],[3.89,9.6118764],[3.9,9.6028359],[3.91,9.5935847],[3.92,9.5841181],[3.93,9.574431],[3.94,9.5645182],[3.95,9.5543745],[3.96,9.5439946],[3.97,9.5333728],[3.98,9.5225037],[3.99,9.5113814],[4.0,9.5],[4.01,9.4883535],[4.02,9.4764357],[4.03,9.4642403],[4.04,9.4517609],[4.05,9.4389908],[4.06,9.4259232],[4.07,9.4125512],[4.08,9.3988678],[4.09,9.3848656],[4.1,9.3705373],[4.11,9.3558752],[4.12,9.3408716],[4.13,9.3255186],[4.14,9.3098079],[4.15,9.2937312],[4.16,9.2772801],[4.17,9.2604458],[4.18,9.2432194],[4.19,9.2255917],[4.2,9.2075534],[4.21,9.189095],[4.22,9.1702065],[4.23,9.1508782],[4.24,9.1310996],[4.25,9.1108603],[4.26,9.0901496],[4.27,9.0689564],[4.28,9.0472696],[4.29,9.0250777],[4.3,9.0023688],[4.31,8.979131],[4.32,8.9553519],[4.33,8.931019],[4.34,8.9061192],[4.35,8.8806394],[4.36,8.8545662],[4.37,8.8278856],[4.38,8.8005835],[4.39,8.7726455],[4.4,8.7440568],[4.41,8.7148021],[4.42,8.684866],[4.43,8.6542326],[4.44,8.6228856],[4.45,8.5908085],[4.46,8.5579842],[4.47,8.5243954],[4.48,8.4900241],[4.49,8.4548523],[4.5,8.4188612],[4.51,8.3820317],[4.52,8.3443444],[4.53,8.3057792],[4.54,8.2663157],[4.55,8.2259331],[4.56,8.1846097],[4.57,8.1423239],[4.58,8.099053],[4.59,8.0547743],[4.6,8.0094641],[4.61,7.9630986],[4.62,7.9156531],[4.63,7.8671024],[4.64,7.8174208],[4.65,7.766582],[4.66,7.7145591],[4.67,7.6613243],[4.68,7.6068495],[4.69,7.5511059],[4.7,7.4940638],[4.71,7.4356931],[4.72,7.3759627],[4.73,7.314841],[4.74,7.2522956],[4.75,7.1882934],[4.76,7.1228003],[4.77,7.0557817],[4.78,6.9872021],[4.79,6.917025],[4.8,6.8452133],[4.81,6.7717289],[4.82,6.6965328],[4.83,6.6195851],[4.84,6.5408451],[4.85,6.4602711],[4.86,6.3778202],[4.87,6.2934488],[4.88,6.2071121],[4.89,6.1187644],[4.9,6.0283588],[4.91,5.9358474],[4.92,5.8411811],[4.93,5.7443098],[4.94,5.6451821],[4.95,5.5437453],[4.96,5.4399458],[4.97,5.3337285],[4.98,5.2250371],[4.99,5.1138139],[5.0,5.0],[5.01,4.883535],[5.02,4.7643573],[5.03,4.6424035],[5.04,4.517609],[5.05,4.3899077],[5.06,4.2592319],[5.07,4.1255122],[5.08,3.9886778],[5.09,3.8486561],[5.1,3.7053729],[5.11,3.5587522],[5.12,3.4087163],[5.13,3.2551856],[5.14,3.0980787],[5.15,2.9373123],[5.16,2.7728011],[5.17,2.6044581],[5.18,2.4321938],[5.19,2.2559169],[5.2,2.075534],[5.21,1.8909495],[5.22,1.7020655],[5.23,1.5087817],[5.24,1.3109959],[5.25,1.1086029],[5.26,0.9014957],[5.27,0.6895643],[5.28,0.4726964],[5.29,0.250777],[5.3,0.0236884]],"c":"force3","w":2.3},{"t":"text","p":[558.0,154],"s":"0,001 Gy/anno","c":"force3","size":10,"a":"start"},{"t":"line","p":[443.7,40,443.7,260],"c":"muted","w":1.0,"dash":true},{"t":"text","p":[447.7,254],"s":"0,7 milioni di anni","c":"muted","size":10,"a":"start"},{"t":"line","p":[568.8,40,568.8,260],"c":"muted","w":1.0,"dash":true},{"t":"text","p":[572.8,254],"s":"ALH84001","c":"muted","size":10,"a":"start"}]}
---
Frazione sopravvissuta di spore con dose decimale di $2$ kGy in funzione della durata del viaggio, in scala logaritmica, per tre dosi annue: $0{,}67$ Gy all'anno, come quella misurata da RAD durante il viaggio verso Marte; $0{,}067$ Gy all'anno, dieci volte meno; $0{,}001$ Gy all'anno, come nell'interno profondo di una roccia. Le linee verticali indicano il viaggio più breve di un meteorite marziano noto, circa $0{,}7$ milioni di anni, e quello di ALH84001, circa $16$ milioni di anni.
:::

## Che cosa la legge trascura {#trascura}

| Processo trascurato | Effetto |
|---|---|
| idrolisi del materiale genetico | degradazione lenta anche senza radiazione |
| ossidazione | la stessa |
| assenza di riparazione nelle spore | i danni si accumulano fino alla germinazione |
| vuoto e freddo | rallentano le reazioni chimiche |

Le prime due righe procedono anche in assenza di radiazione, e la loro importanza su tempi di milioni di anni resta poco nota: le conclusioni degli studi sono perciò di plausibilità invece che di certezza.

## Il contributo locale {#locale}

| Prova condotta a {{colonia}} | Durata | Esito |
|---|---|---|
| esposizione sul rastrello esterno, spore secche al buio | 3 anni | sopravvivenza del 12 per cento |
| esposizione sul rastrello, spore esposte alla stella | 3 anni | nessuna sopravvivenza |
| esposizione sotto un millimetro di regolite | 3 anni | sopravvivenza del 9 per cento |
| campioni nella grotta a venti metri di profondità | 4 anni | sopravvivenza del 94 per cento |

L'ultima riga fornisce il termine di confronto per le schermature spesse, e il programma la usa per verificare i modelli di dose.

Il confronto fra la prima e la terza riga mostra che un millimetro di regolite schermava già quasi tutto l'ultravioletto, perché la differenza fra le due sopravvivenze resta modesta. La seconda riga quantifica l'effetto dell'esposizione diretta, e Ingrid Vollan annota che la stella locale, una nana rossa, emette assai meno ultravioletto del Sole in proporzione alla luce visibile: la mortalità totale osservata dipende perciò dalla durata dell'esposizione invece che dall'intensità.

## Come si misura una dose decimale {#decimale}

La dose decimale di un organismo si determina irraggiando campioni con dosi crescenti e contando quante cellule restano capaci di formare colonie. I punti, riportati su una scala logaritmica, si dispongono lungo una retta la cui pendenza fornisce la dose decimale: il metodo richiede di coprire almeno tre o quattro ordini di grandezza di sopravvivenza, quindi popolazioni iniziali di milioni di cellule.

| Passo | Operazione |
|---|---|
| 1 | preparare campioni identici con popolazione iniziale nota |
| 2 | irraggiare con dosi crescenti, mantenendo un campione non irraggiato |
| 3 | contare le colonie formate da ciascun campione |
| 4 | riportare il logaritmo della frazione sopravvissuta in funzione della dose |
| 5 | ricavare la dose decimale dalla pendenza della retta |

Il quarto passo rivela gli scostamenti dalla legge esponenziale, perché una curva con una spalla iniziale indica un meccanismo di riparazione che funziona fino a una soglia.

Gli scostamenti sono comuni e informativi. Deinococcus radiodurans mostra una spalla marcata, perché il suo sistema di riparazione del materiale genetico ripara i danni finché non viene saturato, e oltre quella soglia la curva diventa esponenziale. Le spore batteriche, prive di metabolismo attivo, mostrano curve quasi esponenziali fin dall'inizio, e questa è la ragione per cui la legge semplice si applica loro meglio che a qualunque altro organismo.

| Organismo | Forma della curva | Dose decimale |
|---|---|---|
| spore batteriche | quasi esponenziale | circa 2 kilogray |
| Deinococcus radiodurans | con spalla iniziale marcata | circa 10 kilogray |
| Escherichia coli | con spalla modesta | circa 0,3 kilogray |

La terza riga fornisce il confronto che il capitolo del Libro della galassia corregge: la resistenza di Deinococcus supera quella di Escherichia coli di circa trenta volte, invece delle dieci riportate in alcune fonti, e dipende dalla riparazione efficientissima del materiale genetico frammentato oltre che dalla protezione delle proteine con complessi di manganese.

Il laboratorio di {{colonia}} determina le dosi decimali con una sorgente di radiazione gamma, e Ingrid Vollan annota una cautela che il registro riporta: la dose decimale misurata dipende dalle condizioni dell'irraggiamento, perché campioni secchi e freddi resistono più di campioni idratati a temperatura ambiente. I valori usati nei calcoli di sopravvivenza devono perciò provenire da misure su campioni secchi, come quelli che un viaggio interplanetario comporta.

## Il rastrello di esposizione {#rastrello}

L'apparato montato all'esterno della stazione segue lo schema degli esperimenti orbitali, adattato alle condizioni locali. Consiste in una piastra con quarantotto alloggiamenti, ciascuno chiuso da una finestra diversa: alcune trasparenti all'ultravioletto, alcune che lo filtrano, alcune cieche, alcune coperte da spessori calibrati di regolite locale. I campioni vengono inseriti secchi, la piastra resta esposta per periodi di uno, due e tre anni, e il recupero avviene durante le attività esterne ordinarie.

| Tipo di alloggiamento | Che cosa misura |
|---|---|
| finestra trasparente all'ultravioletto | effetto dell'esposizione diretta |
| finestra che filtra l'ultravioletto | effetto delle altre componenti |
| alloggiamento cieco | effetto del vuoto e delle escursioni termiche |
| coperto da regolite di spessore calibrato | efficacia della schermatura |

La quarta categoria costituisce la parte più utile dell'apparato, perché fornisce la curva di sopravvivenza in funzione dello spessore.

| Spessore di regolite | Sopravvivenza dopo tre anni |
|---|---|
| nessuno, esposto | nessuna |
| 0,1 millimetri | 2 per cento |
| 1 millimetro | 9 |
| 5 millimetri | 11 |
| alloggiamento cieco | 12 |

Le ultime tre righe differiscono poco fra loro, e la differenza fra la prima e la seconda copre quasi tutto l'effetto: un decimo di millimetro schermava già la maggior parte dell'ultravioletto.

Il risultato concorda con quelli degli esperimenti orbitali, che indicano pochi millimetri come schermatura sufficiente, e lo precisa verso il basso. La ragione sta nell'opacità della regolite, che per le lunghezze d'onda ultraviolette ha un coefficiente di assorbimento elevatissimo: uno strato di un decimo di millimetro riduce l'intensità di diversi ordini di grandezza. Il programma usa questo risultato nelle valutazioni di protezione planetaria, perché un frammento espulso dalla colonia con un velo di polvere aderente porterebbe microrganismi protetti.

## Domande {#esercizi}

::: esercizio La gerarchia dei pericoli [base]
Quale pericolo domina in superficie e quale in profondità?
>>> soluzione
In superficie la luce ultravioletta, che uccide in fretta e che pochi millimetri di roccia schermano; in profondità la radiazione ionizzante, che si accumula lentamente e richiede metri di schermatura.
:::

::: esercizio Vento solare e raggi cosmici [medio]
Perché il vento solare non minaccia i microrganismi dentro una roccia?
>>> soluzione
Perché le sue particelle hanno energie di circa un chiloelettronvolt per nucleone e si fermano in meno di un micrometro di roccia: la radiazione che raggiunge l'interno è quella dei raggi cosmici galattici e delle particelle dei brillamenti.
:::

::: esercizio Il rapporto fra le due dosi [avanzato]
Perché il fattore seicentosettanta fra le due dosi annue decide la sopravvivenza?
>>> soluzione
Perché la sopravvivenza dipende dalla dose accumulata, cioè dal prodotto fra la dose annua e la durata, e quel prodotto compare a esponente. Con 0,67 gray all'anno e una dose decimale di due kilogray, la popolazione si riduce di dieci volte ogni tremila anni, quindi in un milione di anni subisce trecentotrentacinque riduzioni di dieci volte: nessuna spora sopravvive, e il risultato resta invariato qualunque sia la popolazione iniziale. Con un milligray all'anno la riduzione di dieci volte richiede due milioni di anni, quindi un viaggio di sedici milioni di anni, come quello di ALH84001, comporta otto riduzioni, cioè una sopravvivenza di una parte su cento milioni: su una popolazione iniziale grande, qualcosa resta. La schermatura decide quindi fra l'impossibilità e la possibilità, invece di modificare un risultato quantitativo.
:::

## Fonti {#fonti}

Registro della collezione di {{colonia}}, modulo dell'esposizione. Libro della galassia, capitolo «Panspermia e protezione planetaria», sezione Sopravvivere nello spazio.
