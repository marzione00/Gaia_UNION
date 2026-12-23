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
| dose misurata dallo strumento RAD in viaggio verso Marte | circa 0,46 milligray al giorno, cioè 0,17 gray all'anno |
| dose a qualche metro di profondità in una roccia | circa un milligray all'anno |
| dose decimale di spore batteriche | circa 2 kilogray |
| dose decimale di Deinococcus radiodurans | circa 10 kilogray |

Le prime due righe differiscono di un fattore centosettanta, e questo rapporto decide la sopravvivenza su tempi lunghi.

| Condizione | Tempo per una riduzione di dieci volte |
|---|---|
| dietro schermatura leggera, 0,17 gray all'anno | circa 12 000 anni |
| a qualche metro di profondità, un milligray all'anno | circa 2 milioni di anni |

Con la prima riga, dopo un milione di anni resterebbe meno di una spora su dieci alla ottantacinque, cioè nessuna; con la seconda, una parte della popolazione sopravvive a viaggi lunghi come quello di ALH84001.

::: figura libro-sopravvivenza
{"w":760,"h":300,"items":[{"t":"axes","o":[90,260],"x":[640,"t, anni"],"y":[225,""],"sx":92,"sy":22,"xt":[[0,"10²"],[1,"10³"],[2,"10⁴"],[3,"10⁵"],[4,"10⁶"],[5,"10⁷"],[6,"10⁸"]],"yt":[[10,"10⁰"],[8,"10⁻²"],[6,"10⁻⁴"],[4,"10⁻⁶"],[2,"10⁻⁸"],[0,"10⁻¹⁰"]]},{"t":"text","p":[98,26],"s":"frazione sopravvissuta","c":"ax","size":14,"a":"start"},{"t":"plot","o":[90,260],"sx":92,"sy":22,"pts":[[0.0,9.9915],[0.01,9.991302],[0.02,9.9910994],[0.03,9.9908921],[0.04,9.9906799],[0.05,9.9904628],[0.06,9.9902407],[0.07,9.9900134],[0.08,9.9897808],[0.09,9.9895427],[0.1,9.9892991],[0.11,9.9890499],[0.12,9.9887948],[0.13,9.9885338],[0.14,9.9882667],[0.15,9.9879934],[0.16,9.9877138],[0.17,9.9874276],[0.18,9.9871347],[0.19,9.9868351],[0.2,9.9865284],[0.21,9.9862146],[0.22,9.9858935],[0.23,9.9855649],[0.24,9.9852287],[0.25,9.9848846],[0.26,9.9845325],[0.27,9.9841723],[0.28,9.9838036],[0.29,9.9834263],[0.3,9.9830403],[0.31,9.9826452],[0.32,9.982241],[0.33,9.9818273],[0.34,9.981404],[0.35,9.9809709],[0.36,9.9805276],[0.37,9.9800741],[0.38,9.9796099],[0.39,9.979135],[0.4,9.978649],[0.41,9.9781516],[0.42,9.9776427],[0.43,9.977122],[0.44,9.9765891],[0.45,9.9760437],[0.46,9.9754857],[0.47,9.9749147],[0.48,9.9743304],[0.49,9.9737325],[0.5,9.9731206],[0.51,9.9724945],[0.52,9.9718539],[0.53,9.9711982],[0.54,9.9705274],[0.55,9.9698409],[0.56,9.9691384],[0.57,9.9684195],[0.58,9.9676839],[0.59,9.9669312],[0.6,9.9661609],[0.61,9.9653727],[0.62,9.9645661],[0.63,9.9637407],[0.64,9.9628962],[0.65,9.9620319],[0.66,9.9611475],[0.67,9.9602425],[0.68,9.9593164],[0.69,9.9583688],[0.7,9.9573991],[0.71,9.9564068],[0.72,9.9553914],[0.73,9.9543523],[0.74,9.953289],[0.75,9.952201],[0.76,9.9510876],[0.77,9.9499483],[0.78,9.9487824],[0.79,9.9475894],[0.8,9.9463686],[0.81,9.9451194],[0.82,9.9438411],[0.83,9.9425329],[0.84,9.9411944],[0.85,9.9398246],[0.86,9.9384229],[0.87,9.9369886],[0.88,9.9355209],[0.89,9.934019],[0.9,9.9324821],[0.91,9.9309094],[0.92,9.9293001],[0.93,9.9276533],[0.94,9.9259681],[0.95,9.9242437],[0.96,9.9224791],[0.97,9.9206734],[0.98,9.9188256],[0.99,9.9169348],[1.0,9.915],[1.01,9.9130201],[1.02,9.9109941],[1.03,9.9089209],[1.04,9.9067994],[1.05,9.9046284],[1.06,9.9024069],[1.07,9.9001337],[1.08,9.8978075],[1.09,9.8954272],[1.1,9.8929913],[1.11,9.8904988],[1.12,9.8879482],[1.13,9.8853382],[1.14,9.8826673],[1.15,9.8799343],[1.16,9.8771376],[1.17,9.8742758],[1.18,9.8713473],[1.19,9.8683506],[1.2,9.8652841],[1.21,9.8621461],[1.22,9.8589351],[1.23,9.8556493],[1.24,9.8522869],[1.25,9.8488463],[1.26,9.8453254],[1.27,9.8417226],[1.28,9.8380358],[1.29,9.8342632],[1.3,9.8304027],[1.31,9.8264523],[1.32,9.8224098],[1.33,9.8182732],[1.34,9.8140403],[1.35,9.8097087],[1.36,9.8052762],[1.37,9.8007406],[1.38,9.7960992],[1.39,9.7913497],[1.4,9.7864897],[1.41,9.7815164],[1.42,9.7764272],[1.43,9.7712195],[1.44,9.7658906],[1.45,9.7604375],[1.46,9.7548573],[1.47,9.7491472],[1.48,9.7433041],[1.49,9.7373249],[1.5,9.7312064],[1.51,9.7249454],[1.52,9.7185385],[1.53,9.7119825],[1.54,9.7052737],[1.55,9.6984086],[1.56,9.6913837],[1.57,9.6841951],[1.58,9.676839],[1.59,9.6693116],[1.6,9.6616089],[1.61,9.6537268],[1.62,9.645661],[1.63,9.6374074],[1.64,9.6289615],[1.65,9.6203189],[1.66,9.611475],[1.67,9.6024251],[1.68,9.5931644],[1.69,9.583688],[1.7,9.5739909],[1.71,9.5640678],[1.72,9.5539137],[1.73,9.543523],[1.74,9.5328903],[1.75,9.5220099],[1.76,9.5108761],[1.77,9.4994829],[1.78,9.4878244],[1.79,9.4758942],[1.8,9.4636863],[1.81,9.4511939],[1.82,9.4384106],[1.83,9.4253295],[1.84,9.4119437],[1.85,9.3982461],[1.86,9.3842294],[1.87,9.3698863],[1.88,9.3552091],[1.89,9.34019],[1.9,9.324821],[1.91,9.3090941],[1.92,9.2930008],[1.93,9.2765327],[1.94,9.2596809],[1.95,9.2424367],[1.96,9.2247908],[1.97,9.2067338],[1.98,9.1882563],[1.99,9.1693484],[2.0,9.15],[2.01,9.130201],[2.02,9.1099407],[2.03,9.0892086],[2.04,9.0679935],[2.05,9.0462843],[2.06,9.0240694],[2.07,9.0013371],[2.08,8.9780752],[2.09,8.9542715],[2.1,8.9299134],[2.11,8.9049879],[2.12,8.8794818],[2.13,8.8533815],[2.14,8.8266734],[2.15,8.7993431],[2.16,8.7713762],[2.17,8.7427579],[2.18,8.7134729],[2.19,8.6835059],[2.2,8.6528408],[2.21,8.6214614],[2.22,8.5893511],[2.23,8.5564929],[2.24,8.5228693],[2.25,8.4884625],[2.26,8.4532543],[2.27,8.4172259],[2.28,8.3803584],[2.29,8.3426321],[2.3,8.304027],[2.31,8.2645227],[2.32,8.2240983],[2.33,8.1827322],[2.34,8.1404026],[2.35,8.097087],[2.36,8.0527625],[2.37,8.0074055],[2.38,7.960992],[2.39,7.9134974],[2.4,7.8648965],[2.41,7.8151636],[2.42,7.7642722],[2.43,7.7121954],[2.44,7.6589056],[2.45,7.6043745],[2.46,7.5485732],[2.47,7.4914722],[2.48,7.433041],[2.49,7.3732489],[2.5,7.312064],[2.51,7.2494539],[2.52,7.1853855],[2.53,7.1198247],[2.54,7.0527368],[2.55,6.9840862],[2.56,6.9138365],[2.57,6.8419506],[2.58,6.7683901],[2.59,6.6931163],[2.6,6.6160891],[2.61,6.5372676],[2.62,6.4566102],[2.63,6.3740741],[2.64,6.2896154],[2.65,6.2031895],[2.66,6.1147504],[2.67,6.0242513],[2.68,5.9316442],[2.69,5.83688],[2.7,5.7399085],[2.71,5.6406782],[2.72,5.5391366],[2.73,5.4352297],[2.74,5.3289026],[2.75,5.2200987],[2.76,5.1087605],[2.77,4.9948289],[2.78,4.8782435],[2.79,4.7589425],[2.8,4.6368626],[2.81,4.5119391],[2.82,4.3841057],[2.83,4.2532947],[2.84,4.1194367],[2.85,3.9824608],[2.86,3.8422943],[2.87,3.6988629],[2.88,3.5520906],[2.89,3.4018995],[2.9,3.24821],[2.91,3.0909406],[2.92,2.9300079],[2.93,2.7653267],[2.94,2.5968095],[2.95,2.424367],[2.96,2.2479079],[2.97,2.0673384],[2.98,1.882563],[2.99,1.6934836],[3.0,1.5],[3.01,1.3020096],[3.02,1.0994073],[3.03,0.8920859],[3.04,0.6799353],[3.05,0.4628431],[3.06,0.2406942],[3.07,0.0133708]],"c":"force4","w":2.3},{"t":"text","p":[352.8,154],"s":"0,17 Gy/anno","c":"force4","size":10,"a":"start"},{"t":"plot","o":[90,260],"sx":92,"sy":22,"pts":[[0.0,9.99915],[0.01,9.9991302],[0.02,9.9991099],[0.03,9.9990892],[0.04,9.999068],[0.05,9.9990463],[0.06,9.9990241],[0.07,9.9990013],[0.08,9.9989781],[0.09,9.9989543],[0.1,9.9989299],[0.11,9.998905],[0.12,9.9988795],[0.13,9.9988534],[0.14,9.9988267],[0.15,9.9987993],[0.16,9.9987714],[0.17,9.9987428],[0.18,9.9987135],[0.19,9.9986835],[0.2,9.9986528],[0.21,9.9986215],[0.22,9.9985894],[0.23,9.9985565],[0.24,9.9985229],[0.25,9.9984885],[0.26,9.9984533],[0.27,9.9984172],[0.28,9.9983804],[0.29,9.9983426],[0.3,9.998304],[0.31,9.9982645],[0.32,9.9982241],[0.33,9.9981827],[0.34,9.9981404],[0.35,9.9980971],[0.36,9.9980528],[0.37,9.9980074],[0.38,9.997961],[0.39,9.9979135],[0.4,9.9978649],[0.41,9.9978152],[0.42,9.9977643],[0.43,9.9977122],[0.44,9.9976589],[0.45,9.9976044],[0.46,9.9975486],[0.47,9.9974915],[0.48,9.997433],[0.49,9.9973732],[0.5,9.9973121],[0.51,9.9972495],[0.52,9.9971854],[0.53,9.9971198],[0.54,9.9970527],[0.55,9.9969841],[0.56,9.9969138],[0.57,9.996842],[0.58,9.9967684],[0.59,9.9966931],[0.6,9.9966161],[0.61,9.9965373],[0.62,9.9964566],[0.63,9.9963741],[0.64,9.9962896],[0.65,9.9962032],[0.66,9.9961148],[0.67,9.9960243],[0.68,9.9959316],[0.69,9.9958369],[0.7,9.9957399],[0.71,9.9956407],[0.72,9.9955391],[0.73,9.9954352],[0.74,9.9953289],[0.75,9.9952201],[0.76,9.9951088],[0.77,9.9949948],[0.78,9.9948782],[0.79,9.9947589],[0.8,9.9946369],[0.81,9.9945119],[0.82,9.9943841],[0.83,9.9942533],[0.84,9.9941194],[0.85,9.9939825],[0.86,9.9938423],[0.87,9.9936989],[0.88,9.9935521],[0.89,9.9934019],[0.9,9.9932482],[0.91,9.9930909],[0.92,9.99293],[0.93,9.9927653],[0.94,9.9925968],[0.95,9.9924244],[0.96,9.9922479],[0.97,9.9920673],[0.98,9.9918826],[0.99,9.9916935],[1.0,9.9915],[1.01,9.991302],[1.02,9.9910994],[1.03,9.9908921],[1.04,9.9906799],[1.05,9.9904628],[1.06,9.9902407],[1.07,9.9900134],[1.08,9.9897808],[1.09,9.9895427],[1.1,9.9892991],[1.11,9.9890499],[1.12,9.9887948],[1.13,9.9885338],[1.14,9.9882667],[1.15,9.9879934],[1.16,9.9877138],[1.17,9.9874276],[1.18,9.9871347],[1.19,9.9868351],[1.2,9.9865284],[1.21,9.9862146],[1.22,9.9858935],[1.23,9.9855649],[1.24,9.9852287],[1.25,9.9848846],[1.26,9.9845325],[1.27,9.9841723],[1.28,9.9838036],[1.29,9.9834263],[1.3,9.9830403],[1.31,9.9826452],[1.32,9.982241],[1.33,9.9818273],[1.34,9.981404],[1.35,9.9809709],[1.36,9.9805276],[1.37,9.9800741],[1.38,9.9796099],[1.39,9.979135],[1.4,9.978649],[1.41,9.9781516],[1.42,9.9776427],[1.43,9.977122],[1.44,9.9765891],[1.45,9.9760437],[1.46,9.9754857],[1.47,9.9749147],[1.48,9.9743304],[1.49,9.9737325],[1.5,9.9731206],[1.51,9.9724945],[1.52,9.9718539],[1.53,9.9711982],[1.54,9.9705274],[1.55,9.9698409],[1.56,9.9691384],[1.57,9.9684195],[1.58,9.9676839],[1.59,9.9669312],[1.6,9.9661609],[1.61,9.9653727],[1.62,9.9645661],[1.63,9.9637407],[1.64,9.9628962],[1.65,9.9620319],[1.66,9.9611475],[1.67,9.9602425],[1.68,9.9593164],[1.69,9.9583688],[1.7,9.9573991],[1.71,9.9564068],[1.72,9.9553914],[1.73,9.9543523],[1.74,9.953289],[1.75,9.952201],[1.76,9.9510876],[1.77,9.9499483],[1.78,9.9487824],[1.79,9.9475894],[1.8,9.9463686],[1.81,9.9451194],[1.82,9.9438411],[1.83,9.9425329],[1.84,9.9411944],[1.85,9.9398246],[1.86,9.9384229],[1.87,9.9369886],[1.88,9.9355209],[1.89,9.934019],[1.9,9.9324821],[1.91,9.9309094],[1.92,9.9293001],[1.93,9.9276533],[1.94,9.9259681],[1.95,9.9242437],[1.96,9.9224791],[1.97,9.9206734],[1.98,9.9188256],[1.99,9.9169348],[2.0,9.915],[2.01,9.9130201],[2.02,9.9109941],[2.03,9.9089209],[2.04,9.9067994],[2.05,9.9046284],[2.06,9.9024069],[2.07,9.9001337],[2.08,9.8978075],[2.09,9.8954272],[2.1,9.8929913],[2.11,9.8904988],[2.12,9.8879482],[2.13,9.8853382],[2.14,9.8826673],[2.15,9.8799343],[2.16,9.8771376],[2.17,9.8742758],[2.18,9.8713473],[2.19,9.8683506],[2.2,9.8652841],[2.21,9.8621461],[2.22,9.8589351],[2.23,9.8556493],[2.24,9.8522869],[2.25,9.8488463],[2.26,9.8453254],[2.27,9.8417226],[2.28,9.8380358],[2.29,9.8342632],[2.3,9.8304027],[2.31,9.8264523],[2.32,9.8224098],[2.33,9.8182732],[2.34,9.8140403],[2.35,9.8097087],[2.36,9.8052762],[2.37,9.8007406],[2.38,9.7960992],[2.39,9.7913497],[2.4,9.7864897],[2.41,9.7815164],[2.42,9.7764272],[2.43,9.7712195],[2.44,9.7658906],[2.45,9.7604375],[2.46,9.7548573],[2.47,9.7491472],[2.48,9.7433041],[2.49,9.7373249],[2.5,9.7312064],[2.51,9.7249454],[2.52,9.7185385],[2.53,9.7119825],[2.54,9.7052737],[2.55,9.6984086],[2.56,9.6913837],[2.57,9.6841951],[2.58,9.676839],[2.59,9.6693116],[2.6,9.6616089],[2.61,9.6537268],[2.62,9.645661],[2.63,9.6374074],[2.64,9.6289615],[2.65,9.6203189],[2.66,9.611475],[2.67,9.6024251],[2.68,9.5931644],[2.69,9.583688],[2.7,9.5739909],[2.71,9.5640678],[2.72,9.5539137],[2.73,9.543523],[2.74,9.5328903],[2.75,9.5220099],[2.76,9.5108761],[2.77,9.4994829],[2.78,9.4878244],[2.79,9.4758942],[2.8,9.4636863],[2.81,9.4511939],[2.82,9.4384106],[2.83,9.4253295],[2.84,9.4119437],[2.85,9.3982461],[2.86,9.3842294],[2.87,9.3698863],[2.88,9.3552091],[2.89,9.34019],[2.9,9.324821],[2.91,9.3090941],[2.92,9.2930008],[2.93,9.2765327],[2.94,9.2596809],[2.95,9.2424367],[2.96,9.2247908],[2.97,9.2067338],[2.98,9.1882563],[2.99,9.1693484],[3.0,9.15],[3.01,9.130201],[3.02,9.1099407],[3.03,9.0892086],[3.04,9.0679935],[3.05,9.0462843],[3.06,9.0240694],[3.07,9.0013371],[3.08,8.9780752],[3.09,8.9542715],[3.1,8.9299134],[3.11,8.9049879],[3.12,8.8794818],[3.13,8.8533815],[3.14,8.8266734],[3.15,8.7993431],[3.16,8.7713762],[3.17,8.7427579],[3.18,8.7134729],[3.19,8.6835059],[3.2,8.6528408],[3.21,8.6214614],[3.22,8.5893511],[3.23,8.5564929],[3.24,8.5228693],[3.25,8.4884625],[3.26,8.4532543],[3.27,8.4172259],[3.28,8.3803584],[3.29,8.3426321],[3.3,8.304027],[3.31,8.2645227],[3.32,8.2240983],[3.33,8.1827322],[3.34,8.1404026],[3.35,8.097087],[3.36,8.0527625],[3.37,8.0074055],[3.38,7.960992],[3.39,7.9134974],[3.4,7.8648965],[3.41,7.8151636],[3.42,7.7642722],[3.43,7.7121954],[3.44,7.6589056],[3.45,7.6043745],[3.46,7.5485732],[3.47,7.4914722],[3.48,7.433041],[3.49,7.3732489],[3.5,7.312064],[3.51,7.2494539],[3.52,7.1853855],[3.53,7.1198247],[3.54,7.0527368],[3.55,6.9840862],[3.56,6.9138365],[3.57,6.8419506],[3.58,6.7683901],[3.59,6.6931163],[3.6,6.6160891],[3.61,6.5372676],[3.62,6.4566102],[3.63,6.3740741],[3.64,6.2896154],[3.65,6.2031895],[3.66,6.1147504],[3.67,6.0242513],[3.68,5.9316442],[3.69,5.83688],[3.7,5.7399085],[3.71,5.6406782],[3.72,5.5391366],[3.73,5.4352297],[3.74,5.3289026],[3.75,5.2200987],[3.76,5.1087605],[3.77,4.9948289],[3.78,4.8782435],[3.79,4.7589425],[3.8,4.6368626],[3.81,4.5119391],[3.82,4.3841057],[3.83,4.2532947],[3.84,4.1194367],[3.85,3.9824608],[3.86,3.8422943],[3.87,3.6988629],[3.88,3.5520906],[3.89,3.4018995],[3.9,3.24821],[3.91,3.0909406],[3.92,2.9300079],[3.93,2.7653267],[3.94,2.5968095],[3.95,2.424367],[3.96,2.2479079],[3.97,2.0673384],[3.98,1.882563],[3.99,1.6934836],[4.0,1.5],[4.01,1.3020096],[4.02,1.0994073],[4.03,0.8920859],[4.04,0.6799353],[4.05,0.4628431],[4.06,0.2406942],[4.07,0.0133708]],"c":"force","w":2.3},{"t":"text","p":[450.0,154],"s":"0,017 Gy/anno","c":"force","size":10,"a":"start"},{"t":"plot","o":[90,260],"sx":92,"sy":22,"pts":[[0.0,9.99995],[0.01,9.9999488],[0.02,9.9999476],[0.03,9.9999464],[0.04,9.9999452],[0.05,9.9999439],[0.06,9.9999426],[0.07,9.9999413],[0.08,9.9999399],[0.09,9.9999385],[0.1,9.9999371],[0.11,9.9999356],[0.12,9.9999341],[0.13,9.9999326],[0.14,9.999931],[0.15,9.9999294],[0.16,9.9999277],[0.17,9.999926],[0.18,9.9999243],[0.19,9.9999226],[0.2,9.9999208],[0.21,9.9999189],[0.22,9.999917],[0.23,9.9999151],[0.24,9.9999131],[0.25,9.9999111],[0.26,9.999909],[0.27,9.9999069],[0.28,9.9999047],[0.29,9.9999025],[0.3,9.9999002],[0.31,9.9998979],[0.32,9.9998955],[0.33,9.9998931],[0.34,9.9998906],[0.35,9.9998881],[0.36,9.9998855],[0.37,9.9998828],[0.38,9.9998801],[0.39,9.9998773],[0.4,9.9998744],[0.41,9.9998715],[0.42,9.9998685],[0.43,9.9998654],[0.44,9.9998623],[0.45,9.9998591],[0.46,9.9998558],[0.47,9.9998524],[0.48,9.999849],[0.49,9.9998455],[0.5,9.9998419],[0.51,9.9998382],[0.52,9.9998344],[0.53,9.9998306],[0.54,9.9998266],[0.55,9.9998226],[0.56,9.9998185],[0.57,9.9998142],[0.58,9.9998099],[0.59,9.9998055],[0.6,9.9998009],[0.61,9.9997963],[0.62,9.9997916],[0.63,9.9997867],[0.64,9.9997817],[0.65,9.9997767],[0.66,9.9997715],[0.67,9.9997661],[0.68,9.9997607],[0.69,9.9997551],[0.7,9.9997494],[0.71,9.9997436],[0.72,9.9997376],[0.73,9.9997315],[0.74,9.9997252],[0.75,9.9997188],[0.76,9.9997123],[0.77,9.9997056],[0.78,9.9996987],[0.79,9.9996917],[0.8,9.9996845],[0.81,9.9996772],[0.82,9.9996697],[0.83,9.999662],[0.84,9.9996541],[0.85,9.999646],[0.86,9.9996378],[0.87,9.9996293],[0.88,9.9996207],[0.89,9.9996119],[0.9,9.9996028],[0.91,9.9995936],[0.92,9.9995841],[0.93,9.9995744],[0.94,9.9995645],[0.95,9.9995544],[0.96,9.999544],[0.97,9.9995334],[0.98,9.9995225],[0.99,9.9995114],[1.0,9.9995],[1.01,9.9994884],[1.02,9.9994764],[1.03,9.9994642],[1.04,9.9994518],[1.05,9.999439],[1.06,9.9994259],[1.07,9.9994126],[1.08,9.9993989],[1.09,9.9993849],[1.1,9.9993705],[1.11,9.9993559],[1.12,9.9993409],[1.13,9.9993255],[1.14,9.9993098],[1.15,9.9992937],[1.16,9.9992773],[1.17,9.9992604],[1.18,9.9992432],[1.19,9.9992256],[1.2,9.9992076],[1.21,9.9991891],[1.22,9.9991702],[1.23,9.9991509],[1.24,9.9991311],[1.25,9.9991109],[1.26,9.9990901],[1.27,9.999069],[1.28,9.9990473],[1.29,9.9990251],[1.3,9.9990024],[1.31,9.9989791],[1.32,9.9989554],[1.33,9.998931],[1.34,9.9989061],[1.35,9.9988806],[1.36,9.9988546],[1.37,9.9988279],[1.38,9.9988006],[1.39,9.9987726],[1.4,9.9987441],[1.41,9.9987148],[1.42,9.9986849],[1.43,9.9986542],[1.44,9.9986229],[1.45,9.9985908],[1.46,9.998558],[1.47,9.9985244],[1.48,9.99849],[1.49,9.9984549],[1.5,9.9984189],[1.51,9.998382],[1.52,9.9983443],[1.53,9.9983058],[1.54,9.9982663],[1.55,9.9982259],[1.56,9.9981846],[1.57,9.9981423],[1.58,9.9980991],[1.59,9.9980548],[1.6,9.9980095],[1.61,9.9979631],[1.62,9.9979157],[1.63,9.9978671],[1.64,9.9978174],[1.65,9.9977666],[1.66,9.9977146],[1.67,9.9976613],[1.68,9.9976068],[1.69,9.9975511],[1.7,9.9974941],[1.71,9.9974357],[1.72,9.997376],[1.73,9.9973148],[1.74,9.9972523],[1.75,9.9971883],[1.76,9.9971228],[1.77,9.9970558],[1.78,9.9969872],[1.79,9.996917],[1.8,9.9968452],[1.81,9.9967717],[1.82,9.9966965],[1.83,9.9966196],[1.84,9.9965408],[1.85,9.9964603],[1.86,9.9963778],[1.87,9.9962934],[1.88,9.9962071],[1.89,9.9961188],[1.9,9.9960284],[1.91,9.9959358],[1.92,9.9958412],[1.93,9.9957443],[1.94,9.9956452],[1.95,9.9955437],[1.96,9.9954399],[1.97,9.9953337],[1.98,9.995225],[1.99,9.9951138],[2.0,9.995],[2.01,9.9948835],[2.02,9.9947644],[2.03,9.9946424],[2.04,9.9945176],[2.05,9.9943899],[2.06,9.9942592],[2.07,9.9941255],[2.08,9.9939887],[2.09,9.9938487],[2.1,9.9937054],[2.11,9.9935588],[2.12,9.9934087],[2.13,9.9932552],[2.14,9.9930981],[2.15,9.9929373],[2.16,9.9927728],[2.17,9.9926045],[2.18,9.9924322],[2.19,9.9922559],[2.2,9.9920755],[2.21,9.9918909],[2.22,9.9917021],[2.23,9.9915088],[2.24,9.991311],[2.25,9.9911086],[2.26,9.9909015],[2.27,9.9906896],[2.28,9.9904727],[2.29,9.9902508],[2.3,9.9900237],[2.31,9.9897913],[2.32,9.9895535],[2.33,9.9893102],[2.34,9.9890612],[2.35,9.9888064],[2.36,9.9885457],[2.37,9.9882789],[2.38,9.9880058],[2.39,9.9877265],[2.4,9.9874406],[2.41,9.987148],[2.42,9.9868487],[2.43,9.9865423],[2.44,9.9862289],[2.45,9.9859081],[2.46,9.9855798],[2.47,9.985244],[2.48,9.9849002],[2.49,9.9845485],[2.5,9.9841886],[2.51,9.9838203],[2.52,9.9834434],[2.53,9.9830578],[2.54,9.9826632],[2.55,9.9822593],[2.56,9.9818461],[2.57,9.9814232],[2.58,9.9809905],[2.59,9.9805477],[2.6,9.9800946],[2.61,9.979631],[2.62,9.9791565],[2.63,9.978671],[2.64,9.9781742],[2.65,9.9776658],[2.66,9.9771456],[2.67,9.9766132],[2.68,9.9760685],[2.69,9.9755111],[2.7,9.9749406],[2.71,9.9743569],[2.72,9.9737596],[2.73,9.9731484],[2.74,9.972523],[2.75,9.9718829],[2.76,9.971228],[2.77,9.9705578],[2.78,9.969872],[2.79,9.9691702],[2.8,9.9684521],[2.81,9.9677173],[2.82,9.9669653],[2.83,9.9661959],[2.84,9.9654085],[2.85,9.9646027],[2.86,9.9637782],[2.87,9.9629345],[2.88,9.9620711],[2.89,9.9611876],[2.9,9.9602836],[2.91,9.9593585],[2.92,9.9584118],[2.93,9.9574431],[2.94,9.9564518],[2.95,9.9554375],[2.96,9.9543995],[2.97,9.9533373],[2.98,9.9522504],[2.99,9.9511381],[3.0,9.95],[3.01,9.9488354],[3.02,9.9476436],[3.03,9.946424],[3.04,9.9451761],[3.05,9.9438991],[3.06,9.9425923],[3.07,9.9412551],[3.08,9.9398868],[3.09,9.9384866],[3.1,9.9370537],[3.11,9.9355875],[3.12,9.9340872],[3.13,9.9325519],[3.14,9.9309808],[3.15,9.9293731],[3.16,9.927728],[3.17,9.9260446],[3.18,9.9243219],[3.19,9.9225592],[3.2,9.9207553],[3.21,9.9189095],[3.22,9.9170207],[3.23,9.9150878],[3.24,9.91311],[3.25,9.911086],[3.26,9.909015],[3.27,9.9068956],[3.28,9.904727],[3.29,9.9025078],[3.3,9.9002369],[3.31,9.8979131],[3.32,9.8955352],[3.33,9.8931019],[3.34,9.8906119],[3.35,9.8880639],[3.36,9.8854566],[3.37,9.8827886],[3.38,9.8800584],[3.39,9.8772646],[3.4,9.8744057],[3.41,9.8714802],[3.42,9.8684866],[3.43,9.8654233],[3.44,9.8622886],[3.45,9.8590809],[3.46,9.8557984],[3.47,9.8524395],[3.48,9.8490024],[3.49,9.8454852],[3.5,9.8418861],[3.51,9.8382032],[3.52,9.8344344],[3.53,9.8305779],[3.54,9.8266316],[3.55,9.8225933],[3.56,9.818461],[3.57,9.8142324],[3.58,9.8099053],[3.59,9.8054774],[3.6,9.8009464],[3.61,9.7963099],[3.62,9.7915653],[3.63,9.7867102],[3.64,9.7817421],[3.65,9.7766582],[3.66,9.7714559],[3.67,9.7661324],[3.68,9.760685],[3.69,9.7551106],[3.7,9.7494064],[3.71,9.7435693],[3.72,9.7375963],[3.73,9.7314841],[3.74,9.7252296],[3.75,9.7188293],[3.76,9.71228],[3.77,9.7055782],[3.78,9.6987202],[3.79,9.6917025],[3.8,9.6845213],[3.81,9.6771729],[3.82,9.6696533],[3.83,9.6619585],[3.84,9.6540845],[3.85,9.6460271],[3.86,9.637782],[3.87,9.6293449],[3.88,9.6207112],[3.89,9.6118764],[3.9,9.6028359],[3.91,9.5935847],[3.92,9.5841181],[3.93,9.574431],[3.94,9.5645182],[3.95,9.5543745],[3.96,9.5439946],[3.97,9.5333728],[3.98,9.5225037],[3.99,9.5113814],[4.0,9.5],[4.01,9.4883535],[4.02,9.4764357],[4.03,9.4642403],[4.04,9.4517609],[4.05,9.4389908],[4.06,9.4259232],[4.07,9.4125512],[4.08,9.3988678],[4.09,9.3848656],[4.1,9.3705373],[4.11,9.3558752],[4.12,9.3408716],[4.13,9.3255186],[4.14,9.3098079],[4.15,9.2937312],[4.16,9.2772801],[4.17,9.2604458],[4.18,9.2432194],[4.19,9.2255917],[4.2,9.2075534],[4.21,9.189095],[4.22,9.1702065],[4.23,9.1508782],[4.24,9.1310996],[4.25,9.1108603],[4.26,9.0901496],[4.27,9.0689564],[4.28,9.0472696],[4.29,9.0250777],[4.3,9.0023688],[4.31,8.979131],[4.32,8.9553519],[4.33,8.931019],[4.34,8.9061192],[4.35,8.8806394],[4.36,8.8545662],[4.37,8.8278856],[4.38,8.8005835],[4.39,8.7726455],[4.4,8.7440568],[4.41,8.7148021],[4.42,8.684866],[4.43,8.6542326],[4.44,8.6228856],[4.45,8.5908085],[4.46,8.5579842],[4.47,8.5243954],[4.48,8.4900241],[4.49,8.4548523],[4.5,8.4188612],[4.51,8.3820317],[4.52,8.3443444],[4.53,8.3057792],[4.54,8.2663157],[4.55,8.2259331],[4.56,8.1846097],[4.57,8.1423239],[4.58,8.099053],[4.59,8.0547743],[4.6,8.0094641],[4.61,7.9630986],[4.62,7.9156531],[4.63,7.8671024],[4.64,7.8174208],[4.65,7.766582],[4.66,7.7145591],[4.67,7.6613243],[4.68,7.6068495],[4.69,7.5511059],[4.7,7.4940638],[4.71,7.4356931],[4.72,7.3759627],[4.73,7.314841],[4.74,7.2522956],[4.75,7.1882934],[4.76,7.1228003],[4.77,7.0557817],[4.78,6.9872021],[4.79,6.917025],[4.8,6.8452133],[4.81,6.7717289],[4.82,6.6965328],[4.83,6.6195851],[4.84,6.5408451],[4.85,6.4602711],[4.86,6.3778202],[4.87,6.2934488],[4.88,6.2071121],[4.89,6.1187644],[4.9,6.0283588],[4.91,5.9358474],[4.92,5.8411811],[4.93,5.7443098],[4.94,5.6451821],[4.95,5.5437453],[4.96,5.4399458],[4.97,5.3337285],[4.98,5.2250371],[4.99,5.1138139],[5.0,5.0],[5.01,4.883535],[5.02,4.7643573],[5.03,4.6424035],[5.04,4.517609],[5.05,4.3899077],[5.06,4.2592319],[5.07,4.1255122],[5.08,3.9886778],[5.09,3.8486561],[5.1,3.7053729],[5.11,3.5587522],[5.12,3.4087163],[5.13,3.2551856],[5.14,3.0980787],[5.15,2.9373123],[5.16,2.7728011],[5.17,2.6044581],[5.18,2.4321938],[5.19,2.2559169],[5.2,2.075534],[5.21,1.8909495],[5.22,1.7020655],[5.23,1.5087817],[5.24,1.3109959],[5.25,1.1086029],[5.26,0.9014957],[5.27,0.6895643],[5.28,0.4726964],[5.29,0.250777],[5.3,0.0236884]],"c":"force3","w":2.3},{"t":"text","p":[558.0,154],"s":"0,001 Gy/anno","c":"force3","size":10,"a":"start"},{"t":"line","p":[443.7,40,443.7,260],"c":"muted","w":1.0,"dash":true},{"t":"text","p":[447.7,254],"s":"0,7 milioni di anni","c":"muted","size":10,"a":"start"},{"t":"line","p":[568.8,40,568.8,260],"c":"muted","w":1.0,"dash":true},{"t":"text","p":[572.8,254],"s":"ALH84001","c":"muted","size":10,"a":"start"}]}
---
Frazione sopravvissuta di spore con dose decimale di $2$ kGy in funzione della durata del viaggio, in scala logaritmica, per tre dosi annue: $0{,}17$ Gy all'anno, come quella misurata da RAD durante il viaggio verso Marte; $0{,}017$ Gy all'anno, dieci volte meno; $0{,}001$ Gy all'anno, come nell'interno profondo di una roccia. Le linee verticali indicano il viaggio più breve di un meteorite marziano noto, circa $0{,}7$ milioni di anni, e quello di ALH84001, circa $16$ milioni di anni.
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
Perché il fattore centosettanta fra le due dosi annue decide la sopravvivenza?
>>> soluzione
Perché la sopravvivenza dipende dalla dose accumulata, cioè dal prodotto fra la dose annua e la durata, e quel prodotto compare a esponente. Con 0,17 gray all'anno e una dose decimale di due kilogray, la popolazione si riduce di dieci volte ogni dodicimila anni circa, quindi in un milione di anni subisce ottantacinque riduzioni di dieci volte: nessuna spora sopravvive, e il risultato resta invariato qualunque sia la popolazione iniziale. Con un milligray all'anno la riduzione di dieci volte richiede due milioni di anni, quindi un viaggio di sedici milioni di anni, come quello di ALH84001, comporta otto riduzioni, cioè una sopravvivenza di una parte su cento milioni: su una popolazione iniziale grande, qualcosa resta. La schermatura decide quindi fra l'impossibilità e la possibilità, invece di modificare un risultato quantitativo.
:::

## Fonti {#fonti}

Registro della collezione di {{colonia}}, modulo dell'esposizione. Libro della galassia, capitolo «Panspermia e protezione planetaria», sezione Sopravvivere nello spazio.
