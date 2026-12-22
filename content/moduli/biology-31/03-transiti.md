---
id: m03
titolo: I transiti
sottotitolo: Profondità, durata, probabilità e falsi positivi
tipo: capitolo
livello: approfondisci
minuti: 70
luogo: base
concetti: transito; profondità del transito; durata del transito; probabilità di transito; curva di luce; oscuramento al bordo; falso positivo; validazione statistica
fonti: quaderno della specola di {{colonia}}, modulo dei transiti; Libro della galassia, capitolo «Scoprire gli esopianeti», sezione I transiti
c-albp: 100*albedo
---

La seconda base strumentale ospita i fotometri del programma, e vi si tiene la sessione sui transiti.

## Le tre grandezze {#grandezze}

| Grandezza | Relazione | Che cosa fornisce |
|---|---|---|
| profondità | $\delta=(R_p/R_s)^2$ | il rapporto fra i raggi |
| durata di un transito centrale | $T\approx\dfrac{P}{\pi}\dfrac{R_s}{a}$ | un vincolo sulla densità della stella |
| probabilità di allineamento | circa $R_s/a$ | quante stelle osservare |

Le tre righe dipendono tutte dal rapporto fra il raggio della stella e una lunghezza, e questa è la ragione per cui le stelle piccole favoriscono il metodo.

| Sistema | Profondità | Durata | Probabilità |
|---|---|---|---|
| Terra davanti al Sole | 84 parti per milione | circa tredici ore | 0,47 per cento |
| Giove davanti al Sole | circa l'uno per cento | circa trenta ore | 0,09 per cento |
| {{pianeta}} davanti a {{stella}} | 2 641 parti per milione | 54 minuti | 4,47 per cento |

L'ultima riga supera la prima di trentuno volte sulla profondità e di nove volte e mezzo sulla probabilità, e il modulo sulla stima svolge i calcoli.

Il confronto spiega una scelta strategica delle missioni recenti. Cercare una Terra attorno a una stella come il Sole richiede una precisione fotometrica di qualche decina di parti per milione, mantenuta per anni, e la verifica di un transito all'anno; cercare un pianeta simile attorno a una nana rossa richiede una precisione cento volte minore e fornisce decine di transiti in pochi mesi. Il prezzo riguarda l'ambiente del pianeta, perché le zone abitabili delle nane rosse sono strette e vicine alla stella, con le conseguenze che il volume discute altrove.

::: figura libro-profondita
{"w":760,"h":290,"items":[{"t":"axes","o":[80,250],"x":[640,"Rₚ, raggi terrestri"],"y":[230,"profondità, ppm"],"sx":30,"sy":45,"xt":[[0,"0"],[3,"3"],[6,"6"],[9,"9"],[12,"12"],[15,"15"]],"yt":[[0,"10¹"],[1,"10²"],[2,"10³"],[3,"10⁴"],[4,"10⁵"]]},{"t":"plot","o":[80,250],"sx":30,"sy":45,"pts":[[0.5,0.3215112],[0.6,0.4798737],[0.7,0.6137673],[0.8,0.7297512],[0.9,0.8320562],[1.0,0.9235712],[1.1,1.0063566],[1.2,1.0819337],[1.3,1.1514579],[1.4,1.2158273],[1.5,1.2757537],[1.6,1.3318112],[1.7,1.384469],[1.8,1.4341162],[1.9,1.4810784],[2.0,1.5256312],[2.1,1.5680098],[2.2,1.6084166],[2.3,1.6470269],[2.4,1.6839937],[2.5,1.7194512],[2.6,1.7535179],[2.7,1.7862987],[2.8,1.8178873],[2.9,1.8483672],[3.0,1.8778137],[3.1,1.9062946],[3.2,1.9338712],[3.3,1.9605991],[3.4,1.986529],[3.5,2.0117073],[3.6,2.0361762],[3.7,2.0599747],[3.8,2.0831384],[3.9,2.1057004],[4.0,2.1276912],[4.1,2.1491389],[4.2,2.1700698],[4.3,2.1905081],[4.4,2.2104766],[4.5,2.2299962],[4.6,2.2490869],[4.7,2.2677669],[4.8,2.2860537],[4.9,2.3039634],[5.0,2.3215112],[5.1,2.3387116],[5.2,2.3555779],[5.3,2.3721229],[5.4,2.3883587],[5.5,2.4042966],[5.6,2.4199473],[5.7,2.4353209],[5.8,2.4504272],[5.9,2.4652752],[6.0,2.4798737],[6.1,2.4942309],[6.2,2.5083546],[6.3,2.5222523],[6.4,2.5359312],[6.5,2.5493979],[6.6,2.5626591],[6.7,2.5757208],[6.8,2.588589],[6.9,2.6012694],[7.0,2.6137673],[7.1,2.6260879],[7.2,2.6382362],[7.3,2.6502169],[7.4,2.6620346],[7.5,2.6736937],[7.6,2.6851984],[7.7,2.6965527],[7.8,2.7077604],[7.9,2.7188254],[8.0,2.7297512],[8.1,2.7405412],[8.2,2.7511989],[8.3,2.7617274],[8.4,2.7721298],[8.5,2.7824091],[8.6,2.7925681],[8.7,2.8026097],[8.8,2.8125365],[8.9,2.8223512],[9.0,2.8320562],[9.1,2.841654],[9.2,2.8511469],[9.3,2.8605371],[9.4,2.8698269],[9.5,2.8790184],[9.6,2.8881137],[9.7,2.8971147],[9.8,2.9060234],[9.9,2.9148416],[10.0,2.9235712],[10.1,2.932214],[10.2,2.9407715],[10.3,2.9492457],[10.4,2.9576379],[10.5,2.9659498],[10.6,2.9741829],[10.7,2.9823388],[10.8,2.9904187],[10.9,2.9984242],[11.0,3.0063566],[11.1,3.0142172],[11.2,3.0220072],[11.3,3.0297281],[11.4,3.0373809],[11.5,3.0449669],[11.6,3.0524872],[11.7,3.0599429],[11.8,3.0673352],[11.9,3.0746651],[12.0,3.0819337],[12.1,3.0891419],[12.2,3.0962909],[12.3,3.1033814],[12.4,3.1104146],[12.5,3.1173912],[12.6,3.1243123],[12.7,3.1311786],[12.8,3.1379911],[12.9,3.1447506],[13.0,3.1514579],[13.1,3.1581138],[13.2,3.1647191],[13.3,3.1712745],[13.4,3.1777808],[13.5,3.1842387],[13.6,3.190649],[13.7,3.1970123],[13.8,3.2033294],[13.9,3.2096008],[14.0,3.2158273],[14.1,3.2220094],[14.2,3.2281479],[14.3,3.2342433],[14.4,3.2402962],[14.5,3.2463072],[14.6,3.2522769],[14.7,3.2582059],[14.8,3.2640946],[14.9,3.2699437],[15.0,3.2757537]],"c":"force2","w":2.4},{"t":"text","p":[536.0,106.6],"s":"Rₛ = 1","c":"force2","size":10,"a":"start"},{"t":"plot","o":[80,250],"sx":30,"sy":45,"pts":[[0.5,0.9235712],[0.6,1.0819337],[0.7,1.2158273],[0.8,1.3318112],[0.9,1.4341162],[1.0,1.5256312],[1.1,1.6084166],[1.2,1.6839937],[1.3,1.7535179],[1.4,1.8178873],[1.5,1.8778137],[1.6,1.9338712],[1.7,1.986529],[1.8,2.0361762],[1.9,2.0831384],[2.0,2.1276912],[2.1,2.1700698],[2.2,2.2104766],[2.3,2.2490869],[2.4,2.2860537],[2.5,2.3215112],[2.6,2.3555779],[2.7,2.3883587],[2.8,2.4199473],[2.9,2.4504272],[3.0,2.4798737],[3.1,2.5083546],[3.2,2.5359312],[3.3,2.5626591],[3.4,2.588589],[3.5,2.6137673],[3.6,2.6382362],[3.7,2.6620346],[3.8,2.6851984],[3.9,2.7077604],[4.0,2.7297512],[4.1,2.7511989],[4.2,2.7721298],[4.3,2.7925681],[4.4,2.8125365],[4.5,2.8320562],[4.6,2.8511469],[4.7,2.8698269],[4.8,2.8881137],[4.9,2.9060234],[5.0,2.9235712],[5.1,2.9407715],[5.2,2.9576379],[5.3,2.9741829],[5.4,2.9904187],[5.5,3.0063566],[5.6,3.0220072],[5.7,3.0373809],[5.8,3.0524872],[5.9,3.0673352],[6.0,3.0819337],[6.1,3.0962909],[6.2,3.1104146],[6.3,3.1243123],[6.4,3.1379911],[6.5,3.1514579],[6.6,3.1647191],[6.7,3.1777808],[6.8,3.190649],[6.9,3.2033294],[7.0,3.2158273],[7.1,3.2281479],[7.2,3.2402962],[7.3,3.2522769],[7.4,3.2640946],[7.5,3.2757537],[7.6,3.2872584],[7.7,3.2986126],[7.8,3.3098204],[7.9,3.3208854],[8.0,3.3318112],[8.1,3.3426012],[8.2,3.3532589],[8.3,3.3637874],[8.4,3.3741898],[8.5,3.384469],[8.6,3.3946281],[8.7,3.4046697],[8.8,3.4145965],[8.9,3.4244112],[9.0,3.4341162],[9.1,3.443714],[9.2,3.4532068],[9.3,3.4625971],[9.4,3.4718869],[9.5,3.4810784],[9.6,3.4901737],[9.7,3.4991747],[9.8,3.5080833],[9.9,3.5169016],[10.0,3.5256312],[10.1,3.5342739],[10.2,3.5428315],[10.3,3.5513056],[10.4,3.5596979],[10.5,3.5680098],[10.6,3.5762429],[10.7,3.5843988],[10.8,3.5924787],[10.9,3.6004842],[11.0,3.6084166],[11.1,3.6162772],[11.2,3.6240672],[11.3,3.6317881],[11.4,3.6394409],[11.5,3.6470269],[11.6,3.6545472],[11.7,3.6620029],[11.8,3.6693952],[11.9,3.6767251],[12.0,3.6839937],[12.1,3.6912019],[12.2,3.6983509],[12.3,3.7054414],[12.4,3.7124746],[12.5,3.7194512],[12.6,3.7263723],[12.7,3.7332386],[12.8,3.7400511],[12.9,3.7468106],[13.0,3.7535179],[13.1,3.7601738],[13.2,3.7667791],[13.3,3.7733345],[13.4,3.7798408],[13.5,3.7862987],[13.6,3.792709],[13.7,3.7990723],[13.8,3.8053894],[13.9,3.8116608],[14.0,3.8178873],[14.1,3.8240694],[14.2,3.8302079],[14.3,3.8363033],[14.4,3.8423562],[14.5,3.8483672],[14.6,3.8543369],[14.7,3.8602659],[14.8,3.8661546],[14.9,3.8720037],[15.0,3.8778137]],"c":"force3","w":2.4},{"t":"text","p":[536.0,79.5],"s":"Rₛ = 0,5","c":"force3","size":10,"a":"start"},{"t":"plot","o":[80,250],"sx":30,"sy":45,"pts":[[0.5,2.1631487],[0.6,2.3215112],[0.7,2.4554048],[0.8,2.5713887],[0.9,2.6736937],[1.0,2.7652087],[1.1,2.8479941],[1.2,2.9235712],[1.3,2.9930954],[1.4,3.0574648],[1.5,3.1173912],[1.6,3.1734487],[1.7,3.2261066],[1.8,3.2757537],[1.9,3.3227159],[2.0,3.3672687],[2.1,3.4096473],[2.2,3.4500541],[2.3,3.4886644],[2.4,3.5256312],[2.5,3.5610887],[2.6,3.5951554],[2.7,3.6279362],[2.8,3.6595248],[2.9,3.6900047],[3.0,3.7194512],[3.1,3.7479321],[3.2,3.7755087],[3.3,3.8022366],[3.4,3.8281665],[3.5,3.8533448],[3.6,3.8778137],[3.7,3.9016122],[3.8,3.9247759],[3.9,3.9473379],[4.0,3.9693287],[4.1,3.9907764],[4.2,4.0117073],[4.3,4.0321456]],"c":"force4","w":2.4},{"t":"text","p":[215.0,72.6],"s":"Rₛ = 0,12","c":"force4","size":10,"a":"start"},{"t":"line","p":[110,250,110,70],"c":"muted","w":1.0,"dash":true},{"t":"text","p":[114,244],"s":"Terra","c":"muted","size":10,"a":"start"},{"t":"line","p":[196.4,250,196.4,70],"c":"muted","w":1.0,"dash":true},{"t":"text","p":[200.4,244],"s":"Nettuno","c":"muted","size":10,"a":"start"},{"t":"line","p":[416.0,250,416.0,70],"c":"muted","w":1.0,"dash":true},{"t":"text","p":[420.0,244],"s":"Giove","c":"muted","size":10,"a":"start"}]}
---
Profondità del transito in funzione del raggio del pianeta, $\delta=(R_p/R_s)^2$, per stelle di $1$, $0{,}5$ e $0{,}12$ raggi solari, in scala logaritmica. Sono indicati i raggi della Terra, di Nettuno e di Giove. Una Terra davanti a una nana rossa ultrafredda produce un transito settanta volte più profondo che davanti al Sole.
:::

## La forma della curva di luce {#forma}

Una curva di luce di transito ha quattro fasi: l'ingresso, durante il quale il disco del pianeta entra nel disco stellare; il fondo, durante il quale il pianeta è interamente proiettato sulla stella; l'uscita, speculare all'ingresso; il livello fuori transito. L'ingresso e l'uscita durano ciascuno il tempo che il pianeta impiega a percorrere il proprio diametro rispetto al bordo stellare, quindi la loro durata rapportata a quella totale fornisce il parametro di impatto, cioè quanto il percorso passi lontano dal centro del disco.

Il fondo non è piatto. La brillanza di una stella diminuisce dal centro del disco verso il bordo, perché al bordo la linea di vista attraversa strati più alti e più freddi dell'atmosfera stellare: il fenomeno prende il nome di oscuramento al bordo, e fa sì che un pianeta che attraversa il centro blocchi più luce di uno che passa vicino al bordo. La curvatura del fondo permette quindi di stimare il parametro di impatto in modo indipendente, e la sua entità dipende dalla lunghezza d'onda, perché l'oscuramento è più marcato nel blu.

| Elemento della curva | Grandezza che fornisce |
|---|---|
| profondità | rapporto fra i raggi |
| durata totale | combinazione di periodo, densità stellare e parametro di impatto |
| durata di ingresso e uscita | parametro di impatto |
| curvatura del fondo | parametro di impatto, dipendenza dalla lunghezza d'onda |
| livello fuori transito | riferimento, contaminazione da stelle vicine |

L'ultima riga importa per i falsi positivi, perché una stella estranea nello stesso pixel diluisce la profondità misurata.

::: figura libro-transito
{"w":760,"h":300,"items":[{"t":"line","p":[80,40,576,40],"c":"muted","w":1},{"t":"poly","pts":[[80.0,40],[81.5,40],[83.1,40],[84.7,40],[86.2,40],[87.8,40],[89.3,40],[90.8,40],[92.4,40],[94.0,40],[95.5,40],[97.0,40],[98.6,40],[100.2,40],[101.7,40],[103.2,40],[104.8,40],[106.3,40],[107.9,40],[109.5,40],[111.0,40],[112.5,40],[114.1,40],[115.7,40],[117.2,40],[118.8,40],[120.3,40],[121.8,40],[123.4,40],[125.0,40],[126.5,40],[128.1,40],[129.6,40],[131.2,40],[132.7,40],[134.2,40],[135.8,40],[137.3,40],[138.9,40],[140.4,40],[142.0,40],[143.6,40],[145.1,40],[146.7,40],[148.2,40],[149.8,40],[151.3,40],[152.8,40],[154.4,40],[155.9,40],[157.5,40],[159.1,40],[160.6,40],[162.2,40],[163.7,40],[165.2,40],[166.8,40],[168.3,40],[169.9,40],[171.4,40],[173.0,40],[174.6,40],[176.1,40],[177.7,40],[179.2,40],[180.8,40],[182.3,40],[183.8,40],[185.4,40],[186.9,40],[188.5,40],[190.1,40],[191.6,40],[193.2,40],[194.7,40],[196.2,40],[197.8,40],[199.3,40],[200.9,40],[202.4,40],[204.0,40],[205.6,44.7],[207.1,49.4],[208.7,54.1],[210.2,58.8],[211.8,63.4],[213.3,68.1],[214.8,72.8],[216.4,77.5],[218.0,82.2],[219.5,86.9],[221.0,91.6],[222.6,96.2],[224.2,100.9],[225.7,105.6],[227.2,110.3],[228.8,115.0],[230.3,115.8],[231.9,116.5],[233.5,117.3],[235.0,118.0],[236.5,118.8],[238.1,119.5],[239.7,120.2],[241.2,120.9],[242.8,121.5],[244.3,122.2],[245.8,122.9],[247.4,123.5],[249.0,124.1],[250.5,124.7],[252.0,125.3],[253.6,125.9],[255.2,126.5],[256.7,127.1],[258.2,127.6],[259.8,128.2],[261.4,128.7],[262.9,129.2],[264.5,129.7],[266.0,130.2],[267.5,130.7],[269.1,131.2],[270.6,131.6],[272.2,132.1],[273.8,132.5],[275.3,132.9],[276.9,133.4],[278.4,133.8],[280.0,134.1],[281.5,134.5],[283.0,134.9],[284.6,135.2],[286.1,135.6],[287.7,135.9],[289.2,136.2],[290.8,136.5],[292.4,136.8],[293.9,137.0],[295.5,137.3],[297.0,137.6],[298.5,137.8],[300.1,138.0],[301.6,138.2],[303.2,138.4],[304.8,138.6],[306.3,138.8],[307.9,139.0],[309.4,139.1],[311.0,139.3],[312.5,139.4],[314.0,139.5],[315.6,139.6],[317.1,139.7],[318.7,139.8],[320.2,139.8],[321.8,139.9],[323.4,139.9],[324.9,140.0],[326.5,140.0],[328.0,140.0],[329.6,140.0],[331.1,140.0],[332.6,139.9],[334.2,139.9],[335.8,139.8],[337.3,139.8],[338.8,139.7],[340.4,139.6],[341.9,139.5],[343.5,139.4],[345.1,139.3],[346.6,139.1],[348.2,139.0],[349.7,138.8],[351.2,138.6],[352.8,138.4],[354.3,138.2],[355.9,138.0],[357.4,137.8],[359.0,137.6],[360.6,137.3],[362.1,137.0],[363.7,136.8],[365.2,136.5],[366.8,136.2],[368.3,135.9],[369.8,135.6],[371.4,135.2],[372.9,134.9],[374.5,134.5],[376.1,134.1],[377.6,133.8],[379.2,133.4],[380.7,132.9],[382.2,132.5],[383.8,132.1],[385.3,131.6],[386.9,131.2],[388.4,130.7],[390.0,130.2],[391.6,129.7],[393.1,129.2],[394.7,128.7],[396.2,128.2],[397.8,127.6],[399.3,127.1],[400.8,126.5],[402.4,125.9],[403.9,125.3],[405.5,124.7],[407.1,124.1],[408.6,123.5],[410.2,122.9],[411.7,122.2],[413.2,121.5],[414.8,120.9],[416.3,120.2],[417.9,119.5],[419.4,118.8],[421.0,118.0],[422.6,117.3],[424.1,116.5],[425.7,115.8],[427.2,115.0],[428.8,110.3],[430.3,105.6],[431.8,100.9],[433.4,96.2],[434.9,91.6],[436.5,86.9],[438.1,82.2],[439.6,77.5],[441.2,72.8],[442.7,68.1],[444.2,63.4],[445.8,58.8],[447.3,54.1],[448.9,49.4],[450.4,44.7],[452.0,40],[453.6,40],[455.1,40],[456.7,40],[458.2,40],[459.8,40],[461.3,40],[462.8,40],[464.4,40],[465.9,40],[467.5,40],[469.1,40],[470.6,40],[472.2,40],[473.7,40],[475.2,40],[476.8,40],[478.3,40],[479.9,40],[481.4,40],[483.0,40],[484.6,40],[486.1,40],[487.7,40],[489.2,40],[490.8,40],[492.3,40],[493.8,40],[495.4,40],[496.9,40],[498.5,40],[500.1,40],[501.6,40],[503.2,40],[504.7,40],[506.2,40],[507.8,40],[509.3,40],[510.9,40],[512.5,40],[514.0,40],[515.5,40],[517.1,40],[518.7,40],[520.2,40],[521.8,40],[523.3,40],[524.8,40],[526.4,40],[528.0,40],[529.5,40],[531.0,40],[532.6,40],[534.2,40],[535.7,40],[537.2,40],[538.8,40],[540.3,40],[541.9,40],[543.5,40],[545.0,40],[546.5,40],[548.1,40],[549.7,40],[551.2,40],[552.8,40],[554.3,40],[555.8,40],[557.4,40],[559.0,40],[560.5,40],[562.0,40],[563.6,40],[565.2,40],[566.7,40],[568.2,40],[569.8,40],[571.3,40],[572.9,40],[574.5,40],[576.0,40]],"c":"force2","w":2.6},{"t":"line","p":[80,40,204,40],"c":"force2","w":2.6},{"t":"line","p":[452,40,576,40],"c":"force2","w":2.6},{"t":"arrow","p":[489.2,40,489.2,140],"c":"force","w":1.4,"head":6},{"t":"arrow","p":[489.2,140,489.2,40],"c":"force","w":1.4,"head":6},{"t":"text","p":[497.2,96],"s":"profondità δ = (Rₚ/Rₛ)²","c":"force","size":11,"a":"start"},{"t":"arrow","p":[204,170,452,170],"c":"muted","w":1.4,"head":6},{"t":"arrow","p":[452,170,204,170],"c":"muted","w":1.4,"head":6},{"t":"text","p":[328,188],"s":"durata","c":"muted","size":11},{"t":"text","p":[216.4,130],"s":"ingresso","c":"muted","size":10,"a":"end"},{"t":"text","p":[439.6,130],"s":"uscita","c":"muted","size":10,"a":"start"},{"t":"text","p":[40,44],"s":"luce","c":"muted","size":10,"a":"end"},{"t":"circle","p":[129.6,250,22],"c":"force"},{"t":"circle","p":[89.6,250,6],"c":"ax"},{"t":"circle","p":[266.0,250,22],"c":"force"},{"t":"circle","p":[258.0,250,6],"c":"ax"},{"t":"circle","p":[390.0,250,22],"c":"force"},{"t":"circle","p":[398.0,250,6],"c":"ax"},{"t":"circle","p":[526.4,250,22],"c":"force"},{"t":"circle","p":[566.4,250,6],"c":"ax"},{"t":"text","p":[328,288],"s":"il pianeta passa davanti al disco della stella; profondità molto esagerata","c":"muted","size":10}]}
---
Curva di luce schematica di un transito: la luce della stella cala di $\delta=(R_p/R_s)^2$ mentre il pianeta passa davanti al disco. L'ingresso e l'uscita sono graduali perché il disco del pianeta entra ed esce dal bordo della stella; il fondo è curvo per l'oscuramento al bordo, qui esagerato.
:::

## I falsi positivi {#falsi}

| Scenario | Come imita un transito |
|---|---|
| binaria a eclisse radente | due stelle che si sfiorano producono un calo poco profondo |
| compagna di piccola massa o nana bruna | raggi simili a quello di Giove, quindi profondità plausibile |
| binaria a eclisse di sfondo nello stesso pixel | la luce della stella principale diluisce un calo profondo |
| macchie stellari con la rotazione | variazione periodica di forma diversa |

La terza riga fu la più frequente fra i candidati di Kepler, i cui pixel coprivano circa quattro secondi d'arco.

Gli accertamenti procedono per esclusione. La forma del calo distingue un pianeta, con fondo quasi piatto, da un'eclisse radente, con profilo a V. Il confronto fra transiti pari e dispari rivela una binaria con periodo doppio e due eclissi alternate di profondità diversa. La ricerca di un'eclisse secondaria troppo profonda esclude un pianeta, perché un pianeta riflette ed emette assai meno di una stella. Lo spostamento del centro di luce durante il calo indica che la sorgente variabile è un'altra, vicina. Le immagini ad alta risoluzione cercano compagne non risolte dalla fotometria. La misura della velocità radiale, quando la stella è abbastanza brillante, chiude la verifica fornendo la massa.

Quando la stella è troppo debole per le velocità radiali si ricorre alla validazione statistica: si calcola la probabilità di ciascuno scenario alternativo, tenendo conto di quante binarie e stelle di sfondo ci si attende in quella direzione del cielo, e si accetta il pianeta se la sua probabilità prevale di molto. I sistemi con più candidati risultano particolarmente affidabili, perché l'accumulo di più falsi positivi indipendenti sulla stessa stella è improbabile: nel 2014 Jason Rowe e collaboratori validarono in una volta sola più di settecento pianeti in sistemi multipli, e nel 2016 Timothy Morton e collaboratori, estendendo il metodo ai candidati singoli, altri milleduecentottantaquattro.

## Massa, raggio e densità {#densita}

Il transito fornisce il raggio e le velocità radiali la massa, quindi la densità media e un'indicazione della composizione. Un pianeta di una massa terrestre e un raggio terrestre è roccioso; uno di cinque masse terrestri e due raggi e mezzo ha probabilmente un involucro di gas oppure molta acqua.

| Pianeta | Massa | Raggio | Densità | Lettura |
|---|---|---|---|---|
| Terra | 1 | 1 | 5,51 grammi al centimetro cubo | roccioso |
| {{pianeta}} | {{MRel|3}} | 1,1 | 5,51 | roccioso |
| esempio di sub-Nettuno | 5 | 2,5 | 1,76 | involucro gassoso oppure acqua |

La seconda riga mostra che {{pianeta}} ha la stessa densità media della Terra, quindi una composizione simile, malgrado la posizione assai diversa nel proprio sistema.

La densità da sola lascia aperte più composizioni, perché un involucro di idrogeno sottile e uno strato d'acqua spesso producono effetti simili sul raggio. La distinzione richiede la spettroscopia dell'atmosfera, che il capitolo successivo del volume affronta, oppure vincoli indipendenti sulla storia del sistema.

## Le missioni {#missioni}

| Missione | Periodo di attività | Contributo |
|---|---|---|
| CoRoT | dal 2006 al 2013 | prima ricerca di transiti dallo spazio |
| Kepler | dal 2009 al 2013, poi K2 fino al 2018 | oltre duemilaseicento pianeti confermati |
| TESS | dall'aprile 2018 | quasi tutto il cielo, stelle vicine e brillanti |

Kepler osservò circa centocinquantamila stelle in una regione fra il Cigno e la Lira, misurandone la luce ogni mezz'ora con una precisione di qualche decina di parti per milione.

## Che cosa la durata racconta della stella {#durata}

La durata di un transito dipende dal periodo, dal raggio della stella, dal raggio dell'orbita e dal parametro di impatto, e il raggio dell'orbita si ricava dal periodo e dalla massa stellare con la terza legge di Keplero. Combinando le relazioni, la durata e il periodo insieme forniscono la densità media della stella, cioè la sua massa divisa per il volume, indipendentemente dalla distanza a cui si trova. Il risultato è utile perché la densità stellare si può confrontare con quella prevista dai modelli di evoluzione, e una discordanza segnala un errore nei parametri assunti oppure un'orbita eccentrica.

L'eccentricità introduce infatti un'ambiguità. Un pianeta che transita vicino al perielio si muove più rapidamente, quindi il transito dura meno di quanto un'orbita circolare con lo stesso periodo prevederebbe, e la densità stellare dedotta risulta troppo grande; vicino all'afelio accade il contrario. Il confronto fra la densità dedotta dal transito e quella dedotta dall'astrosismologia fornisce perciò una stima dell'eccentricità, tecnica usata correntemente sui candidati di Kepler per i quali le oscillazioni stellari erano misurabili.

Sulla specola di {{colonia}} la tecnica serve da esercizio, perché i due pianeti interni del sistema transitano entrambi davanti a {{stella}} e le loro durate forniscono due stime indipendenti della stessa densità stellare. Nelle misure della terza stagione le due stime concordano entro il quindici per cento, e Ileana Scordato attribuisce lo scarto residuo all'incertezza sul parametro di impatto del pianeta esterno, il cui transito è radente e quindi di durata assai sensibile alla geometria.

| Grandezza ricavata | Da che cosa |
|---|---|
| densità media della stella | durata e periodo del transito |
| parametro di impatto | rapporto fra la durata di ingresso e quella totale |
| eccentricità | confronto con la densità da astrosismologia |
| raggio del pianeta | profondità e raggio stellare |

La quarta riga ricorda che il raggio assoluto del pianeta dipende dal raggio stellare, quindi da un modello della stella.

## Domande {#esercizi}

::: esercizio La profondità [base]
Perché un pianeta di raggio doppio produce un transito quattro volte più profondo?
>>> soluzione
Perché la profondità è il rapporto fra le aree dei dischi, quindi il quadrato del rapporto fra i raggi.
:::

::: esercizio Il prezzo geometrico [medio]
Perché per trovare pianeti con i transiti occorre osservare moltissime stelle?
>>> soluzione
Perché la probabilità che l'orbita sia allineata vale circa il rapporto fra il raggio stellare e il raggio dell'orbita: 0,47 per cento per la Terra davanti al Sole e 4,47 per {{pianeta}}, quindi la grande maggioranza dei pianeti resta invisibile a questo metodo.
:::

::: esercizio La diluizione [avanzato]
Perché una binaria a eclisse di sfondo imita un transito poco profondo?
>>> soluzione
Perché la fotometria somma la luce di tutte le sorgenti dentro il pixel, e i pixel di Kepler coprivano circa quattro secondi d'arco. Una binaria che si eclissa producendo un calo del venti per cento della propria luce, se contribuisce un ventesimo della luce totale del pixel, produce un calo dell'uno per cento del segnale misurato, cioè una profondità compatibile con un pianeta gigante. La diluizione si riconosce dallo spostamento del centro di luce durante il calo, dalle immagini ad alta risoluzione che risolvono la coppia e, quando possibile, dal confronto della profondità fra bande spettrali diverse, perché una binaria composta di stelle di colore diverso produce profondità diverse.
:::

## Fonti {#fonti}

Quaderno della specola di {{colonia}}, modulo dei transiti. Libro della galassia, capitolo «Scoprire gli esopianeti», sezione I transiti.
