---
id: m10
titolo: Il nonio e il freddo
sottotitolo: Biografia del calibro, da Nunes e Vernier all'officina della colonia, dove l'acciaio si accorcia a {{Tc|0}} gradi
tipo: strumento
livello: applica
minuti: 35
luogo: minore:attrezzatura
concetti: risoluzione, sensibilità e taratura; dilatazione termica degli strumenti; errori casuali ed errori sistematici; riferibilità delle misure
fonti: P. Nunes, De crepusculis (Lisbona, 1542); P. Vernier, La construction, l'usage, et les propriétés du quadrant nouveau de mathématiques (Bruxelles, 1631); ISO 1:2022, Geometrical product specifications. Standard reference temperature for the specification of geometrical and dimensional properties; coefficienti di dilatazione lineare da tabelle standard di ingegneria dei materiali
c-al: 23e-6
c-st: 11.5e-6
c-dt: 20-Tc
c-lc: 100*(1-al*dt)
c-rd: lc/(1-st*dt)
c-er: (100-rd)*1000
c-ls: 100*(1-st*dt)
c-rs2: ls/(1-st*dt)
c-ec: 100*st*dt*1000
---
## Un attrezzo dimenticato {#attrezzo}

Fra le attrezzature abbandonate dalla prima spedizione, a qualche centinaio di metri dalla base, Emeka Obi ha recuperato una cassetta di metallo con dentro un calibro d'acciaio, un po' arrugginito ma integro. Lo ha pulito, lo ha confrontato con i blocchetti di riferimento del laboratorio e lo usa ancora. Il calibro è uno degli strumenti più comuni di un'officina, e la sua parte più ingegnosa, la piccola scala scorrevole chiamata nonio, ha quasi cinque secoli di storia.

## Una scala per leggere fra le tacche {#principio}

Un righello con tacche al millimetro permette di leggere i millimetri; per stimare i decimi bisogna indovinare a occhio la posizione fra due tacche. Il nonio risolve il problema con un trucco. Accanto alla scala principale scorre una seconda scala con dieci divisioni che, tutte insieme, sono lunghe nove millimetri: ogni divisione del nonio è quindi lunga nove decimi di millimetro, un decimo meno di una divisione principale.

Quando lo zero del nonio è allineato con una tacca della scala principale, la prima tacca del nonio è indietro di un decimo rispetto alla tacca principale successiva, la seconda di due decimi, e così via. Se si sposta il nonio di tre decimi di millimetro, è la terza tacca del nonio a coincidere con una tacca principale. Basta quindi cercare quale tacca del nonio è allineata: il suo numero dà i decimi. Con venti divisioni lunghe in tutto 39 millimetri si leggono i ventesimi, cioè i cinque centesimi; con cinquanta divisioni i due centesimi. Il principio sfrutta una capacità dell'occhio umano: è molto più bravo a riconoscere l'allineamento di due linee che a stimare una frazione di intervallo.

## Due inventori e un nome sbagliato {#storia}

L'idea di partenza si deve al matematico portoghese Pedro Nunes, che nel trattato *De crepusculis*, pubblicato a Lisbona nel 1542, descrisse un sistema di scale concentriche per leggere le frazioni di grado su un astrolabio. Il suo dispositivo era complicato da costruire e poco usato, ma il nome latinizzato dell'autore, Nonius, rimase legato all'idea. Nel 1631 il francese Pierre Vernier pubblicò a Bruxelles la descrizione di un quadrante con una scala scorrevole come quella dei calibri moderni, molto più semplice e pratica. In italiano lo strumento porta il nome di Nunes, in inglese e in francese quello di Vernier.

Per due secoli il nonio rimase soprattutto uno strumento degli astronomi e dei geodeti, montato su quadranti, teodoliti e sestanti. Nell'Ottocento, con l'industria meccanica, divenne lo strumento dell'officina: i calibri a nonio d'acciaio, prodotti in serie, permettevano a ogni operaio di misurare i pezzi al centesimo di millimetro, e la produzione di pezzi intercambiabili, che si montano senza aggiustamenti, ne dipendeva.

## La temperatura di riferimento {#riferimento}

Un calibro d'acciaio è tarato a una temperatura precisa. Le norme internazionali fissano a 20 gradi la temperatura di riferimento per le misure di lunghezza dei pezzi meccanici: un pezzo «lungo 100 millimetri» lo è a 20 gradi. Il motivo è la dilatazione termica. Quasi tutti i materiali si allungano scaldandosi, e la variazione relativa di lunghezza è proporzionale alla variazione di temperatura:

$$\frac{\Delta L}{L} = \alpha\,\Delta T .$$

Il coefficiente $\alpha$ vale circa {{st}} per kelvin per l'acciaio e circa {{al}} per l'alluminio. Sembrano numeri minuscoli, ma la superficie di {{pianeta}} è in media a {{Tc|0}} gradi, cioè {{dt|0}} gradi sotto la temperatura di riferimento, e l'officina della colonia lavora spesso all'aperto.

## Misurare al freddo {#freddo}

Emeka fa un esperimento con i suoi studenti. Un tubo d'alluminio lungo 100 millimetri a 20 gradi viene portato fuori e misurato con il calibro d'acciaio, anch'esso lasciato fuori fino a raggiungere la temperatura della superficie. Al freddo il tubo si accorcia, a circa {{lc|3}} millimetri. Si accorcia però anche il calibro, e uno strumento con divisioni più corte attribuisce a ogni lunghezza un numero di millimetri un po' maggiore. La lettura risulta circa {{rd|3}} millimetri, cioè circa {{er|0}} micrometri meno della lunghezza nominale.

L'errore è cinque volte più grande della risoluzione del calibro. È un errore sistematico, uguale in ogni ripetizione, che si corregge soltanto con il calcolo: conoscendo i coefficienti dei due materiali e la temperatura, si riporta la lettura a 20 gradi.

Un caso interessante è quello di un pezzo d'acciaio misurato con il calibro d'acciaio, entrambi al freddo. Pezzo e calibro si accorciano nella stessa proporzione, e la lettura coincide con la lunghezza a 20 gradi: per un pezzo nominale di 100 millimetri si legge circa {{rs2|3}}. L'errore si annulla perché i due materiali hanno lo stesso coefficiente. È la ragione per cui i blocchetti di riferimento delle officine sono d'acciaio come i pezzi che servono a controllare.

L'errore peggiore nasce quando le temperature sono diverse. Un calibro tenuto in tasca, a temperatura dell'habitat, che misura un pezzo d'acciaio appena portato dentro dal freddo, sbaglia di circa {{ec|0}} micrometri su 100 millimetri, perché soltanto il pezzo si è accorciato. Per questo il laboratorio di Nora Lindqvist chiede che pezzi e strumenti restino insieme nella stessa stanza per qualche ora prima di ogni misura di precisione.

## Il calibro oggi {#oggi}

I calibri moderni hanno spesso una scala digitale, con un sensore capacitivo che legge la posizione e uno schermo che mostra il centesimo. La lettura è più rapida e meno soggetta agli errori di interpretazione, come quello del perno di Tomas nel registro dell'avamposto. Il principio della misura è rimasto lo stesso, e così i suoi limiti: la forza con cui si stringono le ganasce, l'allineamento dello strumento con il pezzo, la temperatura. Una lettura con tre cifre decimali su uno schermo non rende la misura più accurata di quanto permettano questi limiti.

## Domande di controllo {#controllo}

::: esercizio Il nonio a cinquanta divisioni [base]
Un nonio ha 50 divisioni che coprono in tutto 49 mm. Qual è la sua risoluzione? Se la tacca numero 17 del nonio è allineata e lo zero cade fra 23 e 24 mm, quale lunghezza si legge?
>>> soluzione
Ogni divisione del nonio è lunga 49/50 = 0,98 mm, due centesimi meno di una divisione principale: la risoluzione è 0,02 mm. La lettura è $23 + 17 \times 0{,}02 = 23{,}34$ mm.
:::

::: esercizio La correzione a 20 gradi [medio]
Un pezzo d'alluminio misurato al freddo, a {{Tc|0}} °C, con il calibro d'acciaio alla stessa temperatura, dà 250,00 mm. Quanto è lungo a 20 °C?
>>> soluzione
La lettura è più corta della lunghezza a 20 °C di un fattore $(1 - \alpha_\mathrm{Al}\Delta T)/(1 - \alpha_\mathrm{acciaio}\Delta T) \approx 1 - (\alpha_\mathrm{Al} - \alpha_\mathrm{acciaio})\Delta T$, cioè di circa lo 0,096%. Il pezzo misura circa $250{,}00 \times 1{,}00096 \approx 250{,}24$ mm a 20 °C.
:::
