---
id: m09
titolo: La semiampiezza della velocità radiale
sottotitolo: Dal centro di massa alla relazione con periodo e masse
tipo: dimostrazione
livello: approfondisci
minuti: 55
luogo: raro:arco
concetti: semiampiezza; velocità radiale; massa minima
fonti: quaderno della specola di {{colonia}}, quaderno di calcolo; Libro della galassia, capitolo «Scoprire gli esopianeti», sezione Le velocità radiali
c-albp: 100*albedo
---

L'arco di lava sul fianco orientale del massiccio ospita la sala di calcolo in quota, e vi si tiene la sessione sulla relazione delle velocità radiali.

## L'enunciato {#enunciato}

Per un pianeta di massa $m$ in orbita circolare di periodo $P$ attorno a una stella di massa $M$ assai maggiore, la velocità radiale della stella oscilla con semiampiezza

$$K=\left(\frac{2\pi G}{P}\right)^{1/3}\frac{m\sin i}{M^{2/3}}$$

dove $i$ è l'inclinazione dell'orbita rispetto al piano del cielo.

::: figura libro-rv
{"w":760,"h":320,"items":[{"t":"axes","o":[80,160],"x":[640,"tempo, giorni"],"y":[140,"velocità radiale, m/s"],"sx":36,"sy":1.2,"xt":[[0,"0"],[2,"2"],[4,"4"],[6,"6"],[8,"8"],[10,"10"],[12,"12"]],"yt":[[-60,"−60"],[-30,"−30"],[0,"0"],[30,"30"],[60,"60"]]},{"t":"line","p":[80,250.0,80,70.0],"c":"ax","w":1.2},{"t":"plot","o":[80,160],"sx":36,"sy":1.2,"pts":[[0.0,0.0],[0.02,1.6630739],[0.04,3.3246806],[0.06,4.9833545],[0.08,6.6376324],[0.1,8.2860548],[0.12,9.9271677],[0.14,11.5595233],[0.16,13.1816817],[0.18,14.7922119],[0.2,16.3896931],[0.22,17.9727161],[0.24,19.5398845],[0.26,21.0898158],[0.28,22.6211426],[0.3,24.1325142],[0.32,25.6225973],[0.34,27.0900774],[0.36,28.5336599],[0.38,29.9520715],[0.4,31.3440608],[0.42,32.7084],[0.44,34.0438854],[0.46,35.3493389],[0.48,36.623609],[0.5,37.8655716],[0.52,39.074131],[0.54,40.2482212],[0.56,41.3868063],[0.58,42.4888821],[0.6,43.5534762],[0.62,44.5796497],[0.64,45.5664971],[0.66,46.5131481],[0.68,47.4187674],[0.7,48.2825562],[0.72,49.1037525],[0.74,49.8816319],[0.76,50.6155082],[0.78,51.304734],[0.8,51.9487013],[0.82,52.546842],[0.84,53.0986284],[0.86,53.6035739],[0.88,54.0612329],[0.9,54.4712018],[0.92,54.8331189],[0.94,55.1466648],[0.96,55.4115632],[0.98,55.6275801],[1.0,55.7945252],[1.02,55.912251],[1.04,55.9806539],[1.06,55.9996733],[1.08,55.9692926],[1.1,55.8895386],[1.12,55.7604815],[1.14,55.5822353],[1.16,55.3549572],[1.18,55.0788477],[1.2,54.7541503],[1.22,54.3811515],[1.24,53.9601803],[1.26,53.4916082],[1.28,52.9758483],[1.3,52.4133558],[1.32,51.8046268],[1.34,51.1501983],[1.36,50.4506476],[1.38,49.7065919],[1.4,48.9186874],[1.42,48.0876293],[1.44,47.2141506],[1.46,46.2990219],[1.48,45.3430506],[1.5,44.3470798],[1.52,43.3119882],[1.54,42.2386889],[1.56,41.1281287],[1.58,39.9812873],[1.6,38.7991764],[1.62,37.5828388],[1.64,36.3333474],[1.66,35.0518045],[1.68,33.7393407],[1.7,32.3971137],[1.72,31.0263075],[1.74,29.6281315],[1.76,28.203819],[1.78,26.7546264],[1.8,25.2818323],[1.82,23.7867357],[1.84,22.2706557],[1.86,20.7349296],[1.88,19.1809122],[1.9,17.6099743],[1.92,16.0235017],[1.94,14.422894],[1.96,12.8095632],[1.98,11.1849324],[2.0,9.5504348],[2.02,7.9075122],[2.04,6.2576141],[2.06,4.6021957],[2.08,2.9427176],[2.1,1.2806435],[2.12,-0.3825603],[2.14,-2.0454266],[2.16,-3.7064885],[2.18,-5.3642808],[2.2,-7.0173409],[2.22,-8.6642107],[2.24,-10.3034374],[2.26,-11.9335748],[2.28,-13.5531851],[2.3,-15.1608394],[2.32,-16.7551196],[2.34,-18.3346192],[2.36,-19.8979449],[2.38,-21.4437177],[2.4,-22.9705738],[2.42,-24.4771664],[2.44,-25.9621665],[2.46,-27.4242641],[2.48,-28.8621693],[2.5,-30.2746137],[2.52,-31.6603513],[2.54,-33.0181598],[2.56,-34.3468412],[2.58,-35.6452236],[2.6,-36.9121615],[2.62,-38.1465373],[2.64,-39.3472621],[2.66,-40.5132767],[2.68,-41.6435525],[2.7,-42.7370924],[2.72,-43.7929317],[2.74,-44.8101391],[2.76,-45.7878171],[2.78,-46.7251034],[2.8,-47.6211712],[2.82,-48.4752298],[2.84,-49.286526],[2.86,-50.0543441],[2.88,-50.7780067],[2.9,-51.4568754],[2.92,-52.0903514],[2.94,-52.6778759],[2.96,-53.2189305],[2.98,-53.713038],[3.0,-54.1597625],[3.02,-54.55871],[3.04,-54.9095284],[3.06,-55.2119084],[3.08,-55.4655831],[3.1,-55.6703288],[3.12,-55.8259649],[3.14,-55.9323541],[3.16,-55.9894025],[3.18,-55.9970599],[3.2,-55.9553193],[3.22,-55.8642178],[3.24,-55.7238356],[3.26,-55.5342965],[3.28,-55.2957679],[3.3,-55.00846],[3.32,-54.6726264],[3.34,-54.2885633],[3.36,-53.8566095],[3.38,-53.377146],[3.4,-52.8505959],[3.42,-52.2774235],[3.44,-51.6581346],[3.46,-50.9932754],[3.48,-50.2834325],[3.5,-49.529232],[3.52,-48.7313393],[3.54,-47.8904581],[3.56,-47.0073304],[3.58,-46.0827351],[3.6,-45.1174879],[3.62,-44.1124403],[3.64,-43.0684788],[3.66,-41.9865245],[3.68,-40.8675317],[3.7,-39.7124876],[3.72,-38.522411],[3.74,-37.2983519],[3.76,-36.0413901],[3.78,-34.7526343],[3.8,-33.4332214],[3.82,-32.0843154],[3.84,-30.7071062],[3.86,-29.3028087],[3.88,-27.8726617],[3.9,-26.4179268],[3.92,-24.9398874],[3.94,-23.4398471],[3.96,-21.9191294],[3.98,-20.3790758],[4.0,-18.8210447],[4.02,-17.2464106],[4.04,-15.6565626],[4.06,-14.0529031],[4.08,-12.4368468],[4.1,-10.8098194],[4.12,-9.1732561],[4.14,-7.5286006],[4.16,-5.8773037],[4.18,-4.2208222],[4.2,-2.5606172],[4.22,-0.8981534],[4.24,0.7651027],[4.26,2.4276838],[4.28,4.0881234],[4.3,5.7449566],[4.32,7.396722],[4.34,9.0419623],[4.36,10.6792262],[4.38,12.3070694],[4.4,13.924056],[4.42,15.5287594],[4.44,17.1197641],[4.46,18.6956666],[4.48,20.2550767],[4.5,21.7966188],[4.52,23.318933],[4.54,24.8206764],[4.56,26.3005241],[4.58,27.7571709],[4.6,29.1893317],[4.62,30.595743],[4.64,31.9751643],[4.66,33.3263787],[4.68,34.6481942],[4.7,35.9394448],[4.72,37.1989913],[4.74,38.4257228],[4.76,39.6185569],[4.78,40.7764415],[4.8,41.8983552],[4.82,42.9833082],[4.84,44.0303434],[4.86,45.0385372],[4.88,46.0070003],[4.9,46.9348782],[4.92,47.8213525],[4.94,48.6656412],[4.96,49.4669994],[4.98,50.2247203],[5.0,50.9381354],[5.02,51.6066153],[5.04,52.2295705],[5.06,52.8064513],[5.08,53.3367489],[5.1,53.8199954],[5.12,54.2557646],[5.14,54.643672],[5.16,54.9833754],[5.18,55.2745752],[5.2,55.5170145],[5.22,55.7104795],[5.24,55.8547994],[5.26,55.9498469],[5.28,55.9955383],[5.3,55.9918331],[5.32,55.9387347],[5.34,55.8362899],[5.36,55.6845891],[5.38,55.483766],[5.4,55.233998],[5.42,54.9355052],[5.44,54.588551],[5.46,54.1934415],[5.48,53.7505252],[5.5,53.2601928],[5.52,52.7228769],[5.54,52.1390515],[5.56,51.5092316],[5.58,50.8339728],[5.6,50.1138707],[5.62,49.3495607],[5.64,48.5417169],[5.66,47.691052],[5.68,46.7983164],[5.7,45.8642976],[5.72,44.8898196],[5.74,43.8757421],[5.76,42.8229595],[5.78,41.7324006],[5.8,40.6050274],[5.82,39.4418345],[5.84,38.2438479],[5.86,37.0121245],[5.88,35.7477508],[5.9,34.4518422],[5.92,33.1255419],[5.94,31.7700198],[5.96,30.3864719],[5.98,28.9761184],[6.0,27.5402037],[6.02,26.0799944],[6.04,24.5967785],[6.06,23.0918646],[6.08,21.5665802],[6.1,20.0222709],[6.12,18.4602988],[6.14,16.882042],[6.16,15.2888927],[6.18,13.6822563],[6.2,12.0635501],[6.22,10.434202],[6.24,8.7956493],[6.26,7.1493376],[6.28,5.4967191],[6.3,3.8392516],[6.32,2.1783974],[6.34,0.5156214],[6.36,-1.1476094],[6.38,-2.8098278],[6.4,-4.4695675],[6.42,-6.1253644],[6.44,-7.7757578],[6.46,-9.4192918],[6.48,-11.0545166],[6.5,-12.6799896],[6.52,-14.294277],[6.54,-15.8959547],[6.56,-17.4836097],[6.58,-19.0558415],[6.6,-20.6112633],[6.62,-22.1485027],[6.64,-23.6662039],[6.66,-25.1630279],[6.68,-26.6376543],[6.7,-28.0887823],[6.72,-29.5151318],[6.74,-30.9154444],[6.76,-32.288485],[6.78,-33.6330423],[6.8,-34.9479301],[6.82,-36.2319887],[6.84,-37.4840851],[6.86,-38.7031149],[6.88,-39.8880027],[6.9,-41.0377033],[6.92,-42.1512025],[6.94,-43.227518],[6.96,-44.2657002],[6.98,-45.2648335],[7.0,-46.2240363],[7.02,-47.1424626],[7.04,-48.0193021],[7.06,-48.8537813],[7.08,-49.6451642],[7.1,-50.3927525],[7.12,-51.0958868],[7.14,-51.7539469],[7.16,-52.3663521],[7.18,-52.9325624],[7.2,-53.4520781],[7.22,-53.9244411],[7.24,-54.3492345],[7.26,-54.7260838],[7.28,-55.0546564],[7.3,-55.3346625],[7.32,-55.5658551],[7.34,-55.7480302],[7.36,-55.8810271],[7.38,-55.9647286],[7.4,-55.9990607],[7.42,-55.9839932],[7.44,-55.9195394],[7.46,-55.8057562],[7.48,-55.6427438],[7.5,-55.4306461],[7.52,-55.1696503],[7.54,-54.8599865],[7.56,-54.501928],[7.58,-54.0957905],[7.6,-53.6419324],[7.62,-53.140754],[7.64,-52.5926975],[7.66,-51.9982462],[7.68,-51.3579247],[7.7,-50.6722977],[7.72,-49.9419702],[7.74,-49.1675863],[7.76,-48.3498291],[7.78,-47.4894202],[7.8,-46.5871184],[7.82,-45.6437197],[7.84,-44.6600564],[7.86,-43.6369962],[7.88,-42.5754416],[7.9,-41.476329],[7.92,-40.3406281],[7.94,-39.1693406],[7.96,-37.9634999],[7.98,-36.7241697],[8.0,-35.4524432],[8.02,-34.1494422],[8.04,-32.8163164],[8.06,-31.4542416],[8.08,-30.0644194],[8.1,-28.6480759],[8.12,-27.2064604],[8.14,-25.7408448],[8.16,-24.2525218],[8.18,-22.7428045],[8.2,-21.2130245],[8.22,-19.6645315],[8.24,-18.0986915],[8.26,-16.5168856],[8.28,-14.9205093],[8.3,-13.310971],[8.32,-11.6896903],[8.34,-10.0580976],[8.36,-8.4176321],[8.38,-6.7697409],[8.4,-5.1158779],[8.42,-3.4575019],[8.44,-1.7960758],[8.46,-0.1330653],[8.48,1.5300625],[8.5,3.1918406],[8.52,4.850803],[8.54,6.5054863],[8.56,8.1544308],[8.58,9.7961818],[8.6,11.4292911],[8.62,13.0523181],[8.64,14.6638309],[8.66,16.2624081],[8.68,17.8466393],[8.7,19.4151271],[8.72,20.9664879],[8.74,22.499353],[8.76,24.0123703],[8.78,25.5042051],[8.8,26.9735414],[8.82,28.4190829],[8.84,29.8395545],[8.86,31.2337031],[8.88,32.6002989],[8.9,33.9381363],[8.92,35.2460351],[8.94,36.5228416],[8.96,37.7674295],[8.98,38.9787008],[9.0,40.155587],[9.02,41.29705],[9.04,42.4020827],[9.06,43.4697104],[9.08,44.4989912],[9.1,45.4890172],[9.12,46.4389151],[9.14,47.3478468],[9.16,48.2150106],[9.18,49.0396415],[9.2,49.8210121],[9.22,50.5584329],[9.24,51.2512537],[9.26,51.8988631],[9.28,52.5006898],[9.3,53.0562031],[9.32,53.5649128],[9.34,54.0263701],[9.36,54.4401681],[9.38,54.8059416],[9.4,55.123368],[9.42,55.3921673],[9.44,55.6121024],[9.46,55.7829792],[9.48,55.9046469],[9.5,55.9769984],[9.52,55.9999697],[9.54,55.9735406],[9.56,55.8977344],[9.58,55.772618],[9.6,55.5983017],[9.62,55.3749394],[9.64,55.102728],[9.66,54.7819076],[9.68,54.4127614],[9.7,53.9956149],[9.72,53.5308362],[9.74,53.0188352],[9.76,52.4600635],[9.78,51.8550142],[9.8,51.204221],[9.82,50.5082579],[9.84,49.7677389],[9.86,48.9833173],[9.88,48.1556849],[9.9,47.2855721],[9.92,46.3737462],[9.94,45.4210117],[9.96,44.428209],[9.98,43.3962139],[10.0,42.3259368],[10.02,41.2183219],[10.04,40.0743461],[10.06,38.8950188],[10.08,37.6813802],[10.1,36.434501],[10.12,35.155481],[10.14,33.8454486],[10.16,32.5055594],[10.18,31.1369954],[10.2,29.7409639],[10.22,28.3186963],[10.24,26.8714474],[10.26,25.4004939],[10.28,23.9071332],[10.3,22.3926829],[10.32,20.8584789],[10.34,19.3058745],[10.36,17.7362394],[10.38,16.1509583],[10.4,14.5514297],[10.42,12.9390644],[10.44,11.315285],[10.46,9.6815238],[10.48,8.039222],[10.5,6.3898284],[10.52,4.734798],[10.54,3.0755908],[10.56,1.4136705],[10.58,-0.2494969],[10.6,-1.9124442],[10.62,-3.5737045],[10.64,-5.2318122],[10.66,-6.8853046],[10.68,-8.5327232],[10.7,-10.1726146],[10.72,-11.8035323],[10.74,-13.4240374],[10.76,-15.0327005],[10.78,-16.6281025],[10.8,-18.2088361],[10.82,-19.7735066],[10.84,-21.320734],[10.86,-22.8491533],[10.88,-24.3574162],[10.9,-25.8441921],[10.92,-27.3081696],[10.94,-28.7480572],[10.96,-30.1625846],[10.98,-31.5505041],[11.0,-32.9105913],[11.02,-34.2416464],[11.04,-35.5424952],[11.06,-36.8119901],[11.08,-38.0490114],[11.1,-39.2524676],[11.12,-40.4212973],[11.14,-41.5544693],[11.16,-42.650984],[11.18,-43.7098741],[11.2,-44.7302055],[11.22,-45.7110781],[11.24,-46.6516266],[11.26,-47.5510214],[11.28,-48.408469],[11.3,-49.2232131],[11.32,-49.9945348],[11.34,-50.7217539],[11.36,-51.4042287],[11.38,-52.0413572],[11.4,-52.6325774],[11.42,-53.1773677],[11.44,-53.6752476],[11.46,-54.1257778],[11.48,-54.528561],[11.5,-54.8832417],[11.52,-55.1895071],[11.54,-55.447087],[11.56,-55.6557543],[11.58,-55.8153248],[11.6,-55.9256578],[11.62,-55.9866559],[11.64,-55.9982653],[11.66,-55.9604758],[11.68,-55.8733208],[11.7,-55.736877],[11.72,-55.551265],[11.74,-55.3166483],[11.76,-55.033234],[11.78,-54.7012721],[11.8,-54.3210555],[11.82,-53.8929194],[11.84,-53.4172417],[11.86,-52.894442],[11.88,-52.3249814],[11.9,-51.7093622],[11.92,-51.0481276],[11.94,-50.3418608],[11.96,-49.591185],[11.98,-48.7967622],[12.0,-47.9592934],[12.02,-47.0795172],[12.04,-46.1582098],[12.06,-45.1961838],[12.08,-44.1942881],[12.1,-43.1534063],[12.12,-42.0744567],[12.14,-40.9583911],[12.16,-39.806194],[12.18,-38.6188818],[12.2,-37.397502],[12.22,-36.1431319],[12.24,-34.8568782],[12.26,-33.5398754],[12.28,-32.1932854],[12.3,-30.8182961],[12.32,-29.4161203],[12.34,-27.9879952],[12.36,-26.5351804],[12.38,-25.0589575],[12.4,-23.5606289],[12.42,-22.0415163],[12.44,-20.5029597],[12.46,-18.9463165],[12.48,-17.3729597],[12.5,-15.7842773],[12.52,-14.1816709],[12.54,-12.566554],[12.56,-10.9403516],[12.58,-9.3044981],[12.6,-7.6604367],[12.62,-6.0096176],[12.64,-4.3534971],[12.66,-2.6935362],[12.68,-1.0311991],[12.7,0.6320476]],"c":"force2","w":2.4},{"t":"circle","p":[87.2,142.2,3.5],"c":"force"},{"t":"line","p":[87.2,154.2,87.2,130.2],"c":"force","w":1.1},{"t":"circle","p":[103.4,101.1,3.5],"c":"force"},{"t":"line","p":[103.4,113.1,103.4,89.1],"c":"force","w":1.1},{"t":"circle","p":[119.6,94.6,3.5],"c":"force"},{"t":"line","p":[119.6,106.6,119.6,82.6],"c":"force","w":1.1},{"t":"circle","p":[135.8,112.2,3.5],"c":"force"},{"t":"line","p":[135.8,124.2,135.8,100.2],"c":"force","w":1.1},{"t":"circle","p":[152.0,155.2,3.5],"c":"force"},{"t":"line","p":[152.0,167.2,152.0,143.2],"c":"force","w":1.1},{"t":"circle","p":[168.2,193.6,3.5],"c":"force"},{"t":"line","p":[168.2,205.6,168.2,181.6],"c":"force","w":1.1},{"t":"circle","p":[184.4,213.7,3.5],"c":"force"},{"t":"line","p":[184.4,225.7,184.4,201.7],"c":"force","w":1.1},{"t":"circle","p":[200.6,221.8,3.5],"c":"force"},{"t":"line","p":[200.6,233.8,200.6,209.8],"c":"force","w":1.1},{"t":"circle","p":[216.8,192.7,3.5],"c":"force"},{"t":"line","p":[216.8,204.7,216.8,180.7],"c":"force","w":1.1},{"t":"circle","p":[233.0,156.3,3.5],"c":"force"},{"t":"line","p":[233.0,168.3,233.0,144.3],"c":"force","w":1.1},{"t":"circle","p":[249.2,114.0,3.5],"c":"force"},{"t":"line","p":[249.2,126.0,249.2,102.0],"c":"force","w":1.1},{"t":"circle","p":[265.4,92.9,3.5],"c":"force"},{"t":"line","p":[265.4,104.9,265.4,80.9],"c":"force","w":1.1},{"t":"circle","p":[281.6,111.9,3.5],"c":"force"},{"t":"line","p":[281.6,123.9,281.6,99.9],"c":"force","w":1.1},{"t":"circle","p":[297.8,125.2,3.5],"c":"force"},{"t":"line","p":[297.8,137.2,297.8,113.2],"c":"force","w":1.1},{"t":"circle","p":[314.0,171.6,3.5],"c":"force"},{"t":"line","p":[314.0,183.6,314.0,159.6],"c":"force","w":1.1},{"t":"circle","p":[330.2,208.9,3.5],"c":"force"},{"t":"line","p":[330.2,220.9,330.2,196.9],"c":"force","w":1.1},{"t":"circle","p":[346.4,239.4,3.5],"c":"force"},{"t":"line","p":[346.4,251.4,346.4,227.4],"c":"force","w":1.1},{"t":"circle","p":[362.6,225.5,3.5],"c":"force"},{"t":"line","p":[362.6,237.5,362.6,213.5],"c":"force","w":1.1},{"t":"circle","p":[378.8,182.4,3.5],"c":"force"},{"t":"line","p":[378.8,194.4,378.8,170.4],"c":"force","w":1.1},{"t":"circle","p":[395.0,135.5,3.5],"c":"force"},{"t":"line","p":[395.0,147.5,395.0,123.5],"c":"force","w":1.1},{"t":"circle","p":[411.2,98.0,3.5],"c":"force"},{"t":"line","p":[411.2,110.0,411.2,86.0],"c":"force","w":1.1},{"t":"circle","p":[427.4,94.4,3.5],"c":"force"},{"t":"line","p":[427.4,106.4,427.4,82.4],"c":"force","w":1.1},{"t":"circle","p":[443.6,112.5,3.5],"c":"force"},{"t":"line","p":[443.6,124.5,443.6,100.5],"c":"force","w":1.1},{"t":"circle","p":[459.8,161.9,3.5],"c":"force"},{"t":"line","p":[459.8,173.9,459.8,149.9],"c":"force","w":1.1},{"t":"circle","p":[476.0,197.3,3.5],"c":"force"},{"t":"line","p":[476.0,209.3,476.0,185.3],"c":"force","w":1.1},{"t":"circle","p":[492.2,221.8,3.5],"c":"force"},{"t":"line","p":[492.2,233.8,492.2,209.8],"c":"force","w":1.1},{"t":"circle","p":[508.4,226.8,3.5],"c":"force"},{"t":"line","p":[508.4,238.8,508.4,214.8],"c":"force","w":1.1},{"t":"circle","p":[524.6,180.4,3.5],"c":"force"},{"t":"line","p":[524.6,192.4,524.6,168.4],"c":"force","w":1.1},{"t":"line","p":[194.2,160.0,194.2,227.2],"c":"muted","w":1.2,"dash":true},{"t":"text","p":[194.2,253.2],"s":"K = 56 m/s","c":"muted","size":10},{"t":"arrow","p":[118.1,78.4,270.4,78.4],"c":"muted","w":1.2,"head":6},{"t":"text","p":[194.2,72.4],"s":"P = 4,23 giorni","c":"muted","size":10}]}
---
Velocità radiale della stella 51 Pegasi calcolata per un pianeta in orbita circolare con semiampiezza di $56$ m/s e periodo di $4{,}23$ giorni, su tre orbite. I punti simulano misure con un errore di qualche metro al secondo, come quelle dello spettrografo ELODIE nel 1995.
:::

## I passi {#passi}

Il primo passo riguarda il centro di massa. Stella e pianeta orbitano attorno al baricentro comune, che divide la congiungente in parti inversamente proporzionali alle masse: se $a$ è la distanza fra i due corpi, la stella percorre un cerchio di raggio

$$a_s=a\,\frac{m}{M+m}\approx a\,\frac{m}{M}$$

dove l'approssimazione vale quando la massa del pianeta è trascurabile rispetto a quella della stella.

Il secondo passo esprime la velocità orbitale della stella. Percorrendo un cerchio di raggio $a_s$ in un periodo $P$, la sua velocità vale

$$v_s=\frac{2\pi a_s}{P}=\frac{2\pi a}{P}\,\frac{m}{M}.$$

Il terzo passo elimina $a$ con la terza legge di Keplero, che per un'orbita circolare attorno a una massa $M$ dominante dà

$$a=\left(\frac{GMP^2}{4\pi^2}\right)^{1/3}.$$

Sostituendo nella velocità si ottiene

$$v_s=\frac{2\pi}{P}\left(\frac{GMP^2}{4\pi^2}\right)^{1/3}\frac{m}{M}=\left(\frac{2\pi G}{P}\right)^{1/3}\frac{m}{M^{2/3}}$$

dove i fattori numerici si semplificano come si verifica raccogliendo le potenze di $2\pi$.

Il quarto passo proietta sulla linea di vista. L'osservatore misura soltanto la componente radiale, pari alla velocità orbitale moltiplicata per il seno dell'inclinazione, e la grandezza misurata diventa quindi il prodotto della massa per quel seno.

## Che cosa gli esponenti significano {#esponenti}

| Grandezza | Esponente | Conseguenza |
|---|---|---|
| massa del pianeta | più uno | il segnale cresce in proporzione |
| massa della stella | meno due terzi | le stelle leggere favoriscono il metodo |
| periodo | meno un terzo | le orbite strette favoriscono il metodo |

Le tre righe spiegano perché i primi pianeti trovati fossero massicci e vicini alle loro stelle, e perché le nane rosse siano bersagli privilegiati.

| Sistema | Massa del pianeta | Massa della stella | Periodo | Semiampiezza |
|---|---|---|---|---|
| Sole e Terra | 1 massa terrestre | 1 massa solare | 365,25 giorni | 9 centimetri al secondo |
| {{stella}} e {{pianeta}} | {{MRel|3}} | 0,162 | {{year|4}} | 2,07 metri al secondo |

Il rapporto fra le due semiampiezze vale ventitré, e si scompone in tre fattori: 1,33 per la massa del pianeta, 3,37 per la massa stellare elevata a meno due terzi e 5,17 per il periodo elevato a meno un terzo.

Il prodotto dei tre fattori vale 23,2, in accordo con il rapporto calcolato direttamente, e la scomposizione mostra quale ingrediente pesi di più: il periodo breve e la stella leggera contribuiscono insieme per un fattore diciassette, mentre la massa del pianeta contribuisce appena.

## Dove la dimostrazione si ferma {#limiti}

| Ipotesi | Realtà |
|---|---|
| orbita circolare | un'eccentricità non nulla modifica la forma della curva e la relazione |
| massa del pianeta trascurabile | per compagni massicci il fattore corretto contiene la massa totale |
| un solo pianeta | un sistema multiplo produce la somma di più curve |
| stella puntiforme e immobile a parte l'orbita | macchie, granulazione e oscillazioni aggiungono segnali spuri |

L'ultima riga indica oggi il limite pratico, perché i fenomeni stellari producono variazioni di qualche metro al secondo, confrontabili con i segnali dei pianeti piccoli.

L'eccentricità richiede una generalizzazione nota: la semiampiezza acquista un fattore pari all'inverso della radice di uno meno il quadrato dell'eccentricità, quindi cresce per orbite allungate a parità di periodo e di massa. La forma della curva cambia inoltre da sinusoidale ad asimmetrica, e dalla forma si ricava l'eccentricità insieme all'orientamento dell'orbita.

## La verifica numerica {#verifica}

| Passaggio | Valore per {{stella}} e {{pianeta}} |
|---|---|
| periodo in secondi | 228 165 |
| fattore con il periodo | $1{,}22\times10^{-5}$ |
| massa del pianeta in chilogrammi | $7{,}95\times10^{24}$ |
| massa della stella elevata a due terzi | $4{,}70\times10^{19}$ |
| semiampiezza | 2,07 metri al secondo |

Il calcolo si esegue in cinque passaggi e richiede attenzione alle unità, perché le masse vanno espresse in chilogrammi e il periodo in secondi.

Taavi Rinne chiede alle squadre di eseguire il calcolo due volte, una con le unità del sistema internazionale e una con unità astronomiche, masse solari e anni, dove la relazione assume una forma numericamente più semplice. Il confronto fra i due risultati serve da controllo, e gli errori di conversione emergono immediatamente.

## La relazione in unità comode {#unita}

Il calcolo nel sistema internazionale richiede attenzione agli esponenti, e per le stime rapide conviene una forma con unità astronomiche, masse solari, masse terrestri e anni. Raccogliendo le costanti si ottiene che la semiampiezza, espressa in centimetri al secondo, vale circa nove volte il rapporto fra la massa del pianeta in masse terrestri e la massa della stella in masse solari elevata a due terzi, diviso per la radice cubica del periodo in anni.

La forma riproduce immediatamente i due casi di riferimento. Per la Terra attorno al Sole tutti i fattori valgono uno, e la semiampiezza risulta di nove centimetri al secondo. Per {{pianeta}} attorno a {{stella}} il numeratore vale 1,331, il denominatore 0,297 e la radice cubica del periodo 0,193, da cui 9 per 1,331 diviso 0,297 diviso 0,193, cioè circa 210 centimetri al secondo, in accordo entro l'arrotondamento con i 2,07 metri al secondo calcolati nel sistema internazionale.

| Fattore | Valore per {{pianeta}} |
|---|---|
| massa del pianeta in masse terrestri | 1,331 |
| massa della stella in masse solari elevata a due terzi | 0,297 |
| radice cubica del periodo in anni | 0,193 |
| semiampiezza risultante | circa 210 centimetri al secondo |

La forma comoda serve per le stime e perde di precisione quando la massa del pianeta diventa confrontabile con quella della stella, perché l'approssimazione usata nella dimostrazione cade.

Taavi Rinne raccomanda di memorizzare il valore di riferimento di nove centimetri al secondo per il sistema Terra-Sole, perché da esso si ricava qualunque altro caso con tre moltiplicazioni. La raccomandazione vale anche per la profondità del transito, dove il riferimento è 84 parti per milione, e per la probabilità, dove è lo 0,47 per cento: tre numeri bastano per stimare a mente le grandezze di qualunque sistema.

## Domande {#esercizi}

::: esercizio Il ruolo della terza legge [base]
Perché la dimostrazione usa la terza legge di Keplero?
>>> soluzione
Per eliminare il raggio dell'orbita, che non si misura, ed esprimere la semiampiezza in funzione del periodo, che si misura.
:::

::: esercizio La scomposizione del fattore ventitré [medio]
Quali fattori compongono il rapporto fra le semiampiezze di {{pianeta}} e della Terra?
>>> soluzione
Tre: 1,33 dalla massa del pianeta, 3,37 dalla massa stellare elevata a meno due terzi e 5,17 dal periodo elevato a meno un terzo. Il loro prodotto vale 23,2.
:::

::: esercizio Perché il seno resta indeterminato [avanzato]
Perché il metodo non può separare la massa dall'inclinazione?
>>> soluzione
Perché misura una sola componente del moto. La velocità della stella attorno al baricentro ha modulo fissato dalla massa del pianeta e dal periodo, e la sua proiezione sulla linea di vista dipende dall'orientamento del piano orbitale, che la misura non fornisce. Una stella con un pianeta massiccio su un'orbita vista quasi di faccia produce lo stesso segnale di una stella con un pianeta leggero su un'orbita vista di taglio. La separazione richiede un'informazione esterna sull'inclinazione, che un transito fornisce, perché un transito avviene soltanto per inclinazioni prossime a novanta gradi, oppure che l'astrometria fornisce misurando il moto della stella sul piano del cielo.
:::

## Fonti {#fonti}

Quaderno della specola di {{colonia}}, quaderno di calcolo. Libro della galassia, capitolo «Scoprire gli esopianeti», sezione Le velocità radiali.
