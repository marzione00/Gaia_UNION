---
id: m02
titolo: Il modello a due coperture
sottotitolo: Come due specie con albedo diversa stabilizzano la temperatura di un pianeta
tipo: capitolo
livello: applica
minuti: 90
luogo: base
concetti: modello Daisyworld; retroazione negativa; punto di equilibrio; stabilità; parametro di controllo
fonti: quaderno dell'albedo di {{colonia}}, modelli della quinta e sesta stagione; A. J. Watson e J. E. Lovelock, Biological homeostasis of the global environment, Tellus B, 1983; Libro della galassia, capitolo «Biosfera, albedo e Daisyworld», sezione Daisyworld
c-albp: 100*albedo
c-fluxp: 100*flux
---

La base delle stazioni raccoglie le serie dei dodici albedometri, e nella sala di calcolo gira da due stagioni il modello a due coperture che Watson e Lovelock pubblicarono nel 1983 con il nome di Daisyworld.

## L'impianto del modello {#impianto}

Il modello descrive un pianeta su cui crescono due coperture viventi con riflettanza diversa, una più scura e una più chiara del suolo. Ciascuna cresce secondo la temperatura locale che essa stessa contribuisce a determinare, e la domanda è che cosa accada alla temperatura globale quando la luminosità della stella cambia.

| Elemento | Contenuto |
|---|---|
| superficie nuda | albedo {{albedo|4}}, quella misurata su {{pianeta}} |
| copertura scura | albedo 0,16 |
| copertura pallida | albedo 0,42 |
| temperatura ottimale di crescita | 14 gradi |
| intervallo di crescita | da meno 3,5 a 31,5 gradi |
| tasso di scomparsa | 0,3 per unità di tempo |
| parametro di trasporto del calore | $2{,}0\times10^{9}$ kelvin alla quarta |

La quarta e la quinta riga definiscono la curva di crescita, e il modello la assume uguale per entrambe le coperture: la differenza fra le due sta soltanto nell'albedo.

La crescita di ciascuna copertura segue

$$\beta_i=1-k\,(T_{opt}-T_i)^2$$

con $k=0{,}003265$ per grado al quadrato, scelto in modo che $\beta$ si annulli a diciassette gradi e mezzo dall'ottimo. La variazione dell'area occupata segue

$$\frac{d\alpha_i}{dt}=\alpha_i\,(x\,\beta_i-\gamma)$$

dove $x$ è la frazione di suolo libero e $\gamma$ il tasso di scomparsa.

::: figura libro-crescita
{"w":780,"h":285,"items":[{"t":"axes","o":[80,250],"x":[640,"temperatura locale, °C"],"y":[220,"tasso di crescita β"],"sx":10,"sy":200,"xt":[[0,"0"],[5,"5"],[10,"10"],[15,"15"],[20,"20"],[25,"25"],[30,"30"],[35,"35"],[40,"40"]],"yt":[[0,"0"],[0.3,"0,3"],[0.5,"0,5"],[1.0,"1"]]},{"t":"plot","o":[80,250],"sx":10,"sy":200,"pts":[[0.0,0],[0.1,0],[0.2,0],[0.3,0],[0.4,0],[0.5,0],[0.6,0],[0.7,0],[0.8,0],[0.9,0],[1.0,0],[1.1,0],[1.2,0],[1.3,0],[1.4,0],[1.5,0],[1.6,0],[1.7,0],[1.8,0],[1.9,0],[2.0,0],[2.1,0],[2.2,0],[2.3,0],[2.4,0],[2.5,0],[2.6,0],[2.7,0],[2.8,0],[2.9,0],[3.0,0],[3.1,0],[3.2,0],[3.3,0],[3.4,0],[3.5,0],[3.6,0],[3.7,0],[3.8,0],[3.9,0],[4.0,0],[4.1,0],[4.2,0],[4.3,0],[4.4,0],[4.5,0],[4.6,0],[4.7,0],[4.8,0],[4.9,0],[5.0,9.38e-05],[5.1,0.0114886],[5.2,0.0228181],[5.3,0.0340824],[5.4,0.0452813],[5.5,0.056415],[5.6,0.0674834],[5.7,0.0784864],[5.8,0.0894242],[5.9,0.1002966],[6.0,0.1111037],[6.1,0.1218456],[6.2,0.1325222],[6.3,0.1431334],[6.4,0.1536793],[6.5,0.16416],[6.6,0.1745754],[6.7,0.1849254],[6.8,0.1952102],[6.9,0.2054296],[7.0,0.2155837],[7.1,0.2256726],[7.2,0.2356961],[7.3,0.2456544],[7.4,0.2555473],[7.5,0.265375],[7.6,0.2751373],[7.7,0.2848344],[7.8,0.2944662],[7.9,0.3040326],[8.0,0.3135337],[8.1,0.3229696],[8.2,0.3323401],[8.3,0.3416454],[8.4,0.3508853],[8.5,0.36006],[8.6,0.3691693],[8.7,0.3782134],[8.8,0.3871922],[8.9,0.3961056],[9.0,0.4049538],[9.1,0.4137366],[9.2,0.4224541],[9.3,0.4311064],[9.4,0.4396933],[9.5,0.448215],[9.6,0.4566714],[9.7,0.4650624],[9.8,0.4733882],[9.9,0.4816486],[10.0,0.4898438],[10.1,0.4979736],[10.2,0.5060381],[10.3,0.5140374],[10.4,0.5219714],[10.5,0.52984],[10.6,0.5376433],[10.7,0.5453814],[10.8,0.5530542],[10.9,0.5606616],[11.0,0.5682038],[11.1,0.5756806],[11.2,0.5830921],[11.3,0.5904384],[11.4,0.5977193],[11.5,0.604935],[11.6,0.6120853],[11.7,0.6191704],[11.8,0.6261902],[11.9,0.6331446],[12.0,0.6400337],[12.1,0.6468576],[12.2,0.6536161],[12.3,0.6603094],[12.4,0.6669373],[12.5,0.6735],[12.6,0.6799974],[12.7,0.6864294],[12.8,0.6927961],[12.9,0.6990976],[13.0,0.7053337],[13.1,0.7115046],[13.2,0.7176101],[13.3,0.7236504],[13.4,0.7296254],[13.5,0.735535],[13.6,0.7413793],[13.7,0.7471584],[13.8,0.7528722],[13.9,0.7585206],[14.0,0.7641037],[14.1,0.7696216],[14.2,0.7750741],[14.3,0.7804614],[14.4,0.7857833],[14.5,0.79104],[14.6,0.7962314],[14.7,0.8013574],[14.8,0.8064182],[14.9,0.8114136],[15.0,0.8163438],[15.1,0.8212086],[15.2,0.8260081],[15.3,0.8307424],[15.4,0.8354113],[15.5,0.840015],[15.6,0.8445533],[15.7,0.8490264],[15.8,0.8534342],[15.9,0.8577766],[16.0,0.8620538],[16.1,0.8662656],[16.2,0.8704121],[16.3,0.8744934],[16.4,0.8785093],[16.5,0.88246],[16.6,0.8863454],[16.7,0.8901654],[16.8,0.8939202],[16.9,0.8976096],[17.0,0.9012338],[17.1,0.9047926],[17.2,0.9082862],[17.3,0.9117144],[17.4,0.9150773],[17.5,0.918375],[17.6,0.9216074],[17.7,0.9247744],[17.8,0.9278762],[17.9,0.9309126],[18.0,0.9338838],[18.1,0.9367896],[18.2,0.9396301],[18.3,0.9424054],[18.4,0.9451153],[18.5,0.94776],[18.6,0.9503394],[18.7,0.9528534],[18.8,0.9553022],[18.9,0.9576856],[19.0,0.9600038],[19.1,0.9622566],[19.2,0.9644441],[19.3,0.9665664],[19.4,0.9686233],[19.5,0.970615],[19.6,0.9725413],[19.7,0.9744024],[19.8,0.9761981],[19.9,0.9779286],[20.0,0.9795938],[20.1,0.9811936],[20.2,0.9827282],[20.3,0.9841974],[20.4,0.9856013],[20.5,0.98694],[20.6,0.9882133],[20.7,0.9894214],[20.8,0.9905641],[20.9,0.9916416],[21.0,0.9926538],[21.1,0.9936006],[21.2,0.9944821],[21.3,0.9952984],[21.4,0.9960493],[21.5,0.996735],[21.6,0.9973553],[21.7,0.9979104],[21.8,0.9984002],[21.9,0.9988246],[22.0,0.9991838],[22.1,0.9994776],[22.2,0.9997061],[22.3,0.9998694],[22.4,0.9999674],[22.5,1.0],[22.6,0.9999674],[22.7,0.9998694],[22.8,0.9997061],[22.9,0.9994776],[23.0,0.9991838],[23.1,0.9988246],[23.2,0.9984002],[23.3,0.9979104],[23.4,0.9973553],[23.5,0.996735],[23.6,0.9960493],[23.7,0.9952984],[23.8,0.9944821],[23.9,0.9936006],[24.0,0.9926538],[24.1,0.9916416],[24.2,0.9905641],[24.3,0.9894214],[24.4,0.9882133],[24.5,0.98694],[24.6,0.9856013],[24.7,0.9841974],[24.8,0.9827282],[24.9,0.9811936],[25.0,0.9795938],[25.1,0.9779286],[25.2,0.9761981],[25.3,0.9744024],[25.4,0.9725413],[25.5,0.970615],[25.6,0.9686233],[25.7,0.9665664],[25.8,0.9644441],[25.9,0.9622566],[26.0,0.9600038],[26.1,0.9576856],[26.2,0.9553022],[26.3,0.9528534],[26.4,0.9503394],[26.5,0.94776],[26.6,0.9451153],[26.7,0.9424054],[26.8,0.9396301],[26.9,0.9367896],[27.0,0.9338838],[27.1,0.9309126],[27.2,0.9278762],[27.3,0.9247744],[27.4,0.9216074],[27.5,0.918375],[27.6,0.9150773],[27.7,0.9117144],[27.8,0.9082862],[27.9,0.9047926],[28.0,0.9012338],[28.1,0.8976096],[28.2,0.8939202],[28.3,0.8901654],[28.4,0.8863454],[28.5,0.88246],[28.6,0.8785093],[28.7,0.8744934],[28.8,0.8704121],[28.9,0.8662656],[29.0,0.8620538],[29.1,0.8577766],[29.2,0.8534342],[29.3,0.8490264],[29.4,0.8445534],[29.5,0.840015],[29.6,0.8354113],[29.7,0.8307424],[29.8,0.8260081],[29.9,0.8212086],[30.0,0.8163438],[30.1,0.8114136],[30.2,0.8064182],[30.3,0.8013574],[30.4,0.7962314],[30.5,0.79104],[30.6,0.7857833],[30.7,0.7804614],[30.8,0.7750741],[30.9,0.7696216],[31.0,0.7641037],[31.1,0.7585206],[31.2,0.7528722],[31.3,0.7471584],[31.4,0.7413794],[31.5,0.735535],[31.6,0.7296253],[31.7,0.7236504],[31.8,0.7176101],[31.9,0.7115046],[32.0,0.7053337],[32.1,0.6990976],[32.2,0.6927961],[32.3,0.6864294],[32.4,0.6799974],[32.5,0.6735],[32.6,0.6669373],[32.7,0.6603094],[32.8,0.6536162],[32.9,0.6468576],[33.0,0.6400337],[33.1,0.6331446],[33.2,0.6261901],[33.3,0.6191704],[33.4,0.6120854],[33.5,0.604935],[33.6,0.5977193],[33.7,0.5904384],[33.8,0.5830922],[33.9,0.5756806],[34.0,0.5682038],[34.1,0.5606616],[34.2,0.5530541],[34.3,0.5453814],[34.4,0.5376434],[34.5,0.52984],[34.6,0.5219713],[34.7,0.5140374],[34.8,0.5060382],[34.9,0.4979736],[35.0,0.4898438],[35.1,0.4816486],[35.2,0.4733881],[35.3,0.4650624],[35.4,0.4566714],[35.5,0.448215],[35.6,0.4396933],[35.7,0.4311064],[35.8,0.4224542],[35.9,0.4137366],[36.0,0.4049538],[36.1,0.3961056],[36.2,0.3871921],[36.3,0.3782134],[36.4,0.3691694],[36.5,0.36006],[36.6,0.3508853],[36.7,0.3416454],[36.8,0.3323402],[36.9,0.3229696],[37.0,0.3135337],[37.1,0.3040326],[37.2,0.2944661],[37.3,0.2848344],[37.4,0.2751374],[37.5,0.265375],[37.6,0.2555473],[37.7,0.2456544],[37.8,0.2356962],[37.9,0.2256726],[38.0,0.2155837],[38.1,0.2054296],[38.2,0.1952101],[38.3,0.1849254],[38.4,0.1745754],[38.5,0.16416],[38.6,0.1536793],[38.7,0.1431334],[38.8,0.1325222],[38.9,0.1218456],[39.0,0.1111037],[39.1,0.1002966],[39.2,0.0894241],[39.3,0.0784864],[39.4,0.0674834],[39.5,0.056415],[39.6,0.0452813],[39.7,0.0340824],[39.8,0.0228182],[39.9,0.0114886],[40.0,9.38e-05],[40.1,0],[40.2,0],[40.3,0],[40.4,0],[40.5,0],[40.6,0],[40.7,0],[40.8,0],[40.9,0],[41.0,0],[41.1,0],[41.2,0],[41.3,0],[41.4,0],[41.5,0],[41.6,0],[41.7,0],[41.8,0],[41.9,0],[42.0,0],[42.1,0],[42.2,0],[42.3,0],[42.4,0],[42.5,0],[42.6,0],[42.7,0],[42.8,0],[42.9,0],[43.0,0],[43.1,0],[43.2,0],[43.3,0],[43.4,0],[43.5,0],[43.6,0],[43.7,0],[43.8,0],[43.9,0],[44.0,0],[44.1,0],[44.2,0],[44.3,0],[44.4,0],[44.5,0],[44.6,0],[44.7,0],[44.8,0],[44.9,0],[45.0,0]],"c":"force3","w":2.6},{"t":"line","p":[80,190.0,530,190.0],"c":"force4","w":1.4,"dash":true},{"t":"text","p":[536,190.0],"s":"γ = 0,3","c":"force4","size":10,"a":"start"},{"t":"circle","p":[305.0,50,5],"c":"force3"},{"t":"text","p":[305.0,40],"s":"ottimo, 22,5 °C","c":"force3","size":11}]}
---
Tasso di crescita delle margherite in funzione della temperatura locale, $\beta=1-0{,}003265\,(22{,}5-T)^2$. Fuori dall'intervallo fra $5$ e $40$ °C le margherite non crescono. La linea tratteggiata indica il tasso di morte $\gamma=0{,}3$.
:::

## La temperatura locale {#locale}

Ogni copertura sperimenta una temperatura propria, diversa dalla media planetaria, perché assorbe una frazione diversa della radiazione incidente. Il modello la calcola con

$$T_i^4=q\,(A_p-A_i)+T_{eq}^4$$

dove $A_p$ è l'albedo planetario, $A_i$ quella della copertura e $q$ il parametro di trasporto. Un valore nullo di $q$ corrisponde a un pianeta che non redistribuisce calore, un valore infinito a un pianeta perfettamente uniforme.

| Copertura | Albedo | Temperatura locale con albedo planetario {{albedo|4}} |
|---|---|---|
| scura | 0,16 | 261,81 kelvin, cioè 13,21 gradi |
| nuda | {{albedo|4}} | {{Teq|2}} kelvin, cioè {{Tc|2}} gradi |
| pallida | 0,42 | 254,24 kelvin, cioè 5,64 gradi |

La differenza fra la prima e la terza riga vale 7,57 kelvin, ed è la grandezza che consente alle due coperture di competere: a una stessa temperatura globale, la scura si trova più vicina al proprio ottimo.

| Copertura | Temperatura locale | Scostamento dall'ottimo | Crescita $\beta$ |
|---|---|---|---|
| scura | 13,21 gradi | 0,79 | 0,998 |
| pallida | 5,64 | 8,36 | 0,772 |

La seconda riga mostra una crescita inferiore di un quarto, e il modello prevede quindi che a questa temperatura la copertura scura si estenda a spese di quella pallida.

## La regolazione {#regolazione}

Il risultato centrale del modello si ottiene facendo variare la luminosità della stella e lasciando che il sistema raggiunga l'equilibrio a ciascun valore. La tabella riporta le aree di equilibrio e la temperatura risultante, confrontata con quella che lo stesso pianeta avrebbe senza coperture viventi.

| Luminosità relativa | Area scura | Area pallida | Albedo | Temperatura | Temperatura senza vita |
|---|---|---|---|---|---|
| 0,70 | nessuna | nessuna | {{albedo|4}} | meno 12,27 gradi | meno 12,27 |
| 0,75 | nessuna | nessuna | {{albedo|4}} | meno 8,16 | meno 8,16 |
| 0,80 | 0,473 | nessuna | 0,2238 | 0,47 | meno 4,25 |
| 0,90 | 0,692 | nessuna | 0,1973 | 10,07 | 3,06 |
| 1,00 | 0,660 | 0,028 | 0,2050 | 16,34 | 9,77 |
| 1,10 | 0,269 | 0,418 | 0,3065 | 13,62 | 16,00 |
| 1,20 | 0,001 | 0,691 | 0,3769 | 12,31 | 21,82 |
| 1,25 | nessuna | 0,700 | 0,3783 | 14,84 | 24,60 |
| 1,30 | nessuna | 0,694 | 0,3775 | 17,52 | 27,29 |
| 1,35 | nessuna | 0,671 | 0,3742 | 20,39 | 29,90 |
| 1,40 | nessuna | nessuna | {{albedo|4}} | 32,45 | 32,45 |

Le righe da 0,80 a 1,35 contengono il risultato: mentre la luminosità cresce del sessantanove per cento, la temperatura resta fra 0,47 e 20,39 gradi, invece di passare da meno 4,25 a 29,90.

| Grandezza nell'intervallo da 0,80 a 1,35 | Con le coperture | Senza |
|---|---|---|
| temperatura minima | 0,47 gradi | meno 4,25 |
| temperatura massima | 20,39 | 29,90 |
| escursione | 19,92 kelvin | 34,15 |
| rapporto fra le escursioni | 0,58 | non applicabile |

L'ultima riga misura la regolazione: l'escursione si riduce di poco più di un terzo, e il modello non la annulla.

## Come funziona {#funziona}

| Fase | Che cosa accade |
|---|---|
| luminosità bassa | la copertura scura prevale, l'albedo cala, il pianeta si riscalda |
| luminosità intermedia | le due coperture coesistono, l'albedo è intermedio |
| luminosità alta | la copertura pallida prevale, l'albedo sale, il pianeta si raffredda |
| oltre il limite | nessuna delle due cresce, l'albedo torna a quello del suolo |

La terza riga è il meccanismo della regolazione: la copertura che riflette di più prospera proprio quando serve raffreddare, perché a temperature alte la sua temperatura locale più bassa la avvicina all'ottimo mentre allontana la concorrente.

| Verso della perturbazione | Risposta del sistema | Tipo di retroazione |
|---|---|---|
| la temperatura sale | cresce l'area pallida, l'albedo sale, la temperatura cala | negativa |
| la temperatura cala | cresce l'area scura, l'albedo cala, la temperatura sale | negativa |

Le due righe hanno la stessa struttura, e questa simmetria è la ragione per cui il sistema possiede un punto di equilibrio stabile invece di una deriva.

## I limiti del risultato {#limiti}

| Fatto | Conseguenza |
|---|---|
| la regolazione cessa sotto 0,80 e sopra 1,35 | il campo di azione è limitato |
| l'escursione residua vale 19,92 kelvin | la regolazione è parziale |
| il collasso oltre il limite è brusco | si passa da 20,39 a 32,45 gradi |
| il modello ha due sole specie | nessuna competizione realistica |

La terza riga è la proprietà che il quaderno dell'albedo segnala come più istruttiva, perché un sistema regolato resta esposto: smette di regolare tutto insieme.

| Grandezza al limite superiore | Valore |
|---|---|
| ultima luminosità regolata | 1,35 |
| temperatura prima del collasso | 20,39 gradi |
| temperatura dopo | 32,45 |
| salto | 12,06 kelvin |

L'ultima riga è il salto che si osserva per una variazione di luminosità del 3,7 per cento, e Sandvik annota nel quaderno dell'albedo che un sistema del genere non dà alcun preavviso.

## La traiettoria verso l'equilibrio {#traiettoria}

Il modello raggiunge l'equilibrio attraverso una traiettoria che vale la pena seguire passo per passo, perché mostra la retroazione in azione invece del solo risultato finale. La tabella riporta il caso con luminosità unitaria, partendo da un pianeta quasi nudo.

| Passo | Area scura | Area pallida | Albedo | Temperatura |
|---|---|---|---|---|
| inizio | 0,010 | 0,010 | 0,2811 | 9,76 gradi |
| primo quarto | 0,180 | 0,012 | 0,2608 | 11,56 |
| metà | 0,420 | 0,016 | 0,2323 | 14,03 |
| terzo quarto | 0,610 | 0,022 | 0,2102 | 15,90 |
| equilibrio | 0,660 | 0,028 | 0,2050 | 16,34 |

La quarta colonna cala in modo monotono mentre la quinta sale, e questo è l'effetto della copertura scura che si estende: ogni passo rende il pianeta più scuro e quindi più caldo.

| Grandezza lungo la traiettoria | Inizio | Equilibrio |
|---|---|---|
| crescita della copertura scura | 0,998 | 0,959 |
| crescita della copertura pallida | 0,771 | 0,957 |
| suolo libero | 0,980 | 0,312 |
| prodotto fra suolo libero e crescita, copertura scura | 0,978 | 0,299 |

L'ultima riga mostra come l'equilibrio si stabilisca: la crescita si arresta quando quel prodotto scende al valore del tasso di scomparsa, cioè 0,3, mentre le condizioni favorevoli restano.

## Il parametro di trasporto {#trasporto}

Il valore di $q$ decide quanto le temperature locali differiscano dalla media, e con esso la forza della competizione fra le due coperture. Il modello lo tratta come un parametro, perché su un pianeta reale dipende dalla circolazione atmosferica e oceanica.

| Valore di $q$ | Differenza fra le temperature locali | Esito |
|---|---|---|
| nullo | nessuna | nessuna competizione, nessuna regolazione |
| $1{,}0\times10^{9}$ | 3,78 kelvin | regolazione debole |
| $2{,}0\times10^{9}$ | 7,57 | il caso adottato |
| $4{,}0\times10^{9}$ | 15,21 | regolazione forte, intervallo più ampio |

La prima riga è il caso limite che il quaderno dell'albedo cita per chiarire il meccanismo: senza differenze locali le due coperture crescono allo stesso modo e l'albedo planetario non risponde alla temperatura.

| Grandezza | $q=1{,}0\times10^{9}$ | $q=2{,}0\times10^{9}$ | $q=4{,}0\times10^{9}$ |
|---|---|---|---|
| intervallo di luminosità regolato | da 0,83 a 1,35 | da 0,80 a 1,38 | da 0,75 a 1,45 |
| ampiezza dell'intervallo | 0,52 | 0,58 | 0,70 |

La seconda riga cresce con il parametro, e il modello ne trae che un pianeta con trasporto di calore inefficiente ammetterebbe una regolazione su un intervallo più ampio di luminosità, al prezzo di un clima molto disomogeneo.

## Che cosa il modello non afferma {#nonafferma}

| Affermazione | Stato |
|---|---|
| le coperture regolano la temperatura a proprio vantaggio | non contenuta nel modello |
| ciascuna copertura cresce dove le conviene | contenuta, è l'unica ipotesi |
| la regolazione è un effetto della competizione | risultato del modello |
| il pianeta mantiene la temperatura ottimale | errata, l'escursione resta di venti kelvin |

La seconda riga è l'intero contenuto biologico del modello, e la terza è ciò che ne deriva senza essere stato assunto: questa distinzione è la ragione per cui il modello venne costruito.

## Domande {#esercizi}

::: esercizio La temperatura locale [base]
Calcola la temperatura locale della copertura scura con albedo planetario {{albedo|4}}.
>>> soluzione
$T^4=2{,}0\times10^{9}\cdot(0{,}2809-0{,}16)+258{,}371^4=2{,}418\times10^{8}+4{,}457\times10^{9}=4{,}698\times10^{9}$, quindi $T=261{,}81$ kelvin.
:::

::: esercizio La crescita della copertura pallida [medio]
Calcola la crescita della copertura pallida alla sua temperatura locale di 5,64 gradi.
>>> soluzione
$\beta=1-0{,}003265\cdot(14-5{,}64)^2=1-0{,}003265\cdot69{,}9=0{,}772$.
:::

::: esercizio Perché la regolazione è parziale [avanzato]
Perché il modello riduce l'escursione termica senza annullarla?
>>> soluzione
Perché le aree di equilibrio sono limitate da due vincoli. Il primo è il suolo libero: la crescita si arresta quando $x\beta$ eguaglia il tasso di scomparsa, e con $\gamma=0{,}3$ resta sempre una frazione di suolo scoperto. Il secondo è l'intervallo delle albedo disponibili: le due coperture valgono 0,16 e 0,42, quindi l'albedo planetario può spostarsi al massimo entro quell'intervallo, cioè di 0,26, che vale ventitré kelvin. Una regolazione completa richiederebbe aree prossime all'unità e un intervallo di albedo più largo, e nessuna delle due condizioni si realizza.
:::

## Fonti {#fonti}

Quaderno dell'albedo di {{colonia}}, modelli della quinta e della sesta stagione. A. J. Watson e J. E. Lovelock, Biological homeostasis of the global environment: the parable of Daisyworld, Tellus B, 1983. T. M. Lenton e M. van Oijen, Gaia as a complex adaptive system, Philosophical Transactions of the Royal Society B, 2002. Libro della galassia, capitolo «Biosfera, albedo e Daisyworld», sezione Daisyworld.
