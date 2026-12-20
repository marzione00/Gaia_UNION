# Varietà del programma dei moduli didattici

Questo file è generato da `node scripts/varieta-moduli.mjs`; `tests/collaudo-moduli.test.mjs` controlla che corrisponda al codice.

Il programma dei moduli chiede venti moduli per pianeta scritti per quel pianeta, con i suoi numeri, i suoi luoghi e le sue voci. La struttura è la stessa dappertutto, perché la guida editoriale la fissa e `tests/moduli.test.mjs` la controlla: da qui si misura quanto differisca il contenuto. Il testo di ogni pianeta è ridotto a parole minuscole senza punteggiatura, formule e marcatori, e descritto dall'insieme delle sue sequenze di 3 parole; la somiglianza di due pianeti è la quota di sequenze che hanno in comune (indice di Jaccard). I concetti delle carte editoriali si confrontano allo stesso modo.

## Quanto è grande il programma

I 125 pianeti con moduli portano 2365 moduli e 2.849.735 parole, di cui 426.892 nell'autovalutazione (15%), con 8539 esercizi e domande di controllo, 19.004 sezioni e 102.890 minuti di lavoro dichiarati. Le 30 aree della galassia hanno tutte almeno un pianeta con moduli.

| Disciplina | Pianeti | Moduli | Parole | Autovalutazione | Esercizi | Concetti distinti |
|---|---:|---:|---:|---:|---:|---:|
| Matematica | 25 | 450 | 558.372 | 14% | 1702 | 466 |
| Fisica | 40 | 720 | 890.484 | 14% | 2658 | 597 |
| Chimica | 25 | 497 | 565.369 | 15% | 1639 | 437 |
| Biologia | 35 | 698 | 835.510 | 17% | 2540 | 711 |

## Nessun pianeta scritto come un altro

Le 7750 coppie di pianeti condividono in mediana 0,6% delle loro sequenze di 3 parole; la coppia più vicina, «La zona abitabile» (pianeta 97) e «Atmosfere, effetto serra e clima» (pianeta 98), ne condivide 3,3%. Nessuna coppia supera la quota di 20% oltre la quale due testi si leggono come varianti dello stesso. La quota non scende a zero perché le quattro discipline condividono il lessico della scienza e ogni pianeta nomina la propria colonia e i propri luoghi.

Le carte editoriali elencano 2167 concetti distinti, da 12 a 30 per pianeta; 2049 compaiono su un solo pianeta. La coppia di pianeti con più concetti in comune, «La zona abitabile» (pianeta 97) e «Atmosfere, effetto serra e clima» (pianeta 98), ne condivide 21%.

Le voci che parlano nei moduli sono 547 persone distinte, da 4 a 5 per pianeta.

## Dove stanno i moduli

Ogni modulo è collocato in un luogo della zona del pianeta. I moduli dei 125 pianeti occupano in mediana 17 luoghi distinti per pianeta, fra insediamenti, siti costruiti, luoghi rari e luoghi minori.

| Genere di luogo | Mediana per pianeta | Minimo | Massimo |
|---|---:|---:|---:|
| Insediamenti | 1 | 1 | 2 |
| Siti costruiti | 10 | 7 | 13 |
| Luoghi rari | 4 | 2 | 7 |
| Luoghi minori | 2 | 0 | 7 |

## Quanto sono lunghi i moduli

I moduli vanno da 507 a 3013 parole. Per pianeta la somma va da 22.000 a 30.016 parole, in mediana 22.173, e l'autovalutazione resta fra 12% e 18% delle parole.

## Pianeti

Parole del modulo più corto e del più lungo nell'ultima colonna.

| Pianeta | Disciplina | Moduli | Tipi | Parole | Autovalutazione | Esercizi | Concetti | Luoghi | Corto / lungo |
|---|---|---:|---:|---:|---:|---:|---:|---:|---|
| 1. Linguaggio e ragionamento matematico | Matematica | 18 | 16 | 22.122 | 15% | 59 | 21 | 17 | 774 / 1601 |
| 2. Algebra | Matematica | 18 | 16 | 22.118 | 15% | 62 | 20 | 17 | 677 / 1714 |
| 3. Radicali | Matematica | 18 | 16 | 22.137 | 17% | 65 | 19 | 17 | 1011 / 1505 |
| 4. Equazioni e sistemi | Matematica | 18 | 16 | 22.120 | 15% | 65 | 19 | 17 | 757 / 1694 |
| 5. Disequazioni | Matematica | 18 | 16 | 22.115 | 14% | 65 | 19 | 17 | 776 / 1616 |
| 6. Esponenziali e logaritmi | Matematica | 18 | 16 | 22.164 | 14% | 58 | 20 | 17 | 759 / 1955 |
| 7. Geometria analitica | Matematica | 18 | 16 | 22.185 | 14% | 69 | 19 | 17 | 927 / 1729 |
| 8. Funzioni | Matematica | 18 | 16 | 22.154 | 13% | 69 | 19 | 17 | 964 / 1726 |
| 9. Trigonometria | Matematica | 18 | 16 | 22.115 | 12% | 83 | 19 | 17 | 646 / 1690 |
| 10. Combinatoria, probabilità e statistica | Matematica | 18 | 16 | 22.148 | 14% | 68 | 19 | 17 | 980 / 1539 |
| 11. Geometria elementare | Matematica | 18 | 16 | 22.194 | 13% | 69 | 19 | 17 | 842 / 1636 |
| 12. Dagli zeri alla struttura di un polinomio | Matematica | 18 | 16 | 22.122 | 12% | 81 | 19 | 17 | 576 / 1505 |
| 13. Esistenza, unicità e approssimazione | Matematica | 18 | 16 | 22.103 | 13% | 66 | 19 | 17 | 880 / 1512 |
| 14. Ragionamento, conteggio e infinito | Matematica | 18 | 16 | 22.140 | 12% | 65 | 19 | 17 | 866 / 1634 |
| 15. Vettori, matrici, dati e vincoli | Matematica | 18 | 16 | 22.145 | 13% | 65 | 19 | 17 | 711 / 1527 |
| 16. Complessi, aritmetica e polinomi | Matematica | 18 | 16 | 22.151 | 13% | 68 | 20 | 17 | 903 / 1629 |
| 17. Limiti, variazione e accumulazione | Matematica | 18 | 16 | 22.151 | 13% | 73 | 18 | 17 | 715 / 1566 |
| 18. Radici, campi e nuovi sistemi numerici | Matematica | 18 | 16 | 22.724 | 14% | 69 | 18 | 17 | 1014 / 1615 |
| 19. Geometrie, trasformazioni e simmetrie | Matematica | 18 | 16 | 22.107 | 14% | 69 | 18 | 17 | 995 / 1546 |
| 20. Probabilità, informazione e fenomeni collettivi | Matematica | 18 | 16 | 22.125 | 15% | 68 | 18 | 17 | 1064 / 1648 |
| 21. Iterazioni, stabilità e precisione numerica | Matematica | 18 | 16 | 22.221 | 13% | 76 | 18 | 17 | 949 / 1639 |
| 22. Onde, frequenze e ricostruzione | Matematica | 18 | 16 | 22.090 | 14% | 68 | 18 | 17 | 959 / 1613 |
| 23. Reti, conservazione e strategie | Matematica | 18 | 16 | 26.024 | 17% | 68 | 18 | 17 | 1073 / 2245 |
| 24. Scala, energia, equilibrio e trasformazioni | Matematica | 18 | 16 | 22.417 | 17% | 68 | 18 | 17 | 963 / 1879 |
| 25. Oscillazioni, molecole e quantizzazione | Matematica | 18 | 16 | 22.280 | 15% | 66 | 18 | 17 | 1052 / 1750 |
| 26. Misure, unità e incertezza | Fisica | 18 | 16 | 22.444 | 16% | 55 | 18 | 17 | 866 / 1788 |
| 27. Vettori e sistemi di riferimento | Fisica | 18 | 16 | 22.726 | 14% | 56 | 20 | 18 | 839 / 1988 |
| 28. Moto rettilineo uniforme | Fisica | 18 | 16 | 22.044 | 13% | 51 | 18 | 17 | 818 / 1658 |
| 29. Moto uniformemente accelerato | Fisica | 18 | 16 | 22.001 | 14% | 53 | 18 | 18 | 806 / 1563 |
| 30. Traiettorie e lanci | Fisica | 18 | 16 | 22.000 | 13% | 56 | 18 | 17 | 623 / 1631 |
| 31. Forze e leggi di Newton | Fisica | 18 | 16 | 22.143 | 15% | 55 | 19 | 17 | 967 / 1891 |
| 32. Attrito e vincoli | Fisica | 18 | 16 | 22.196 | 14% | 53 | 19 | 17 | 806 / 2078 |
| 33. Lavoro ed energia | Fisica | 18 | 16 | 22.213 | 14% | 56 | 17 | 17 | 761 / 1840 |
| 34. Quantità di moto e urti | Fisica | 18 | 16 | 22.182 | 14% | 56 | 18 | 17 | 821 / 1925 |
| 35. Rotazione e momento d’inerzia | Fisica | 18 | 16 | 22.304 | 14% | 65 | 16 | 17 | 824 / 2015 |
| 36. Momenti, leve ed equilibrio | Fisica | 18 | 16 | 22.321 | 13% | 57 | 16 | 17 | 974 / 1795 |
| 37. Gravitazione | Fisica | 18 | 16 | 22.327 | 14% | 67 | 16 | 17 | 883 / 1787 |
| 38. Orbite circolari | Fisica | 18 | 16 | 22.360 | 15% | 65 | 16 | 17 | 926 / 1614 |
| 39. Fluidi e pressione | Fisica | 18 | 16 | 22.327 | 13% | 58 | 16 | 17 | 838 / 2266 |
| 40. Galleggiamento e Archimede | Fisica | 18 | 16 | 22.105 | 14% | 55 | 16 | 17 | 727 / 1787 |
| 41. Oscillazioni armoniche | Fisica | 18 | 16 | 24.523 | 14% | 51 | 20 | 17 | 507 / 3013 |
| 42. Onde e sovrapposizione | Fisica | 18 | 16 | 22.105 | 14% | 66 | 16 | 17 | 734 / 1755 |
| 43. Gas ideali | Fisica | 18 | 16 | 22.751 | 15% | 71 | 16 | 17 | 707 / 1904 |
| 44. Calore e capacità termica | Fisica | 18 | 16 | 22.223 | 14% | 69 | 16 | 17 | 750 / 1599 |
| 45. Termodinamica e rendimento | Fisica | 18 | 16 | 22.205 | 13% | 69 | 16 | 17 | 659 / 1578 |
| 46. Cariche e campo elettrico | Fisica | 18 | 16 | 22.118 | 14% | 68 | 16 | 17 | 608 / 1533 |
| 47. Potenziale ed energia elettrica | Fisica | 18 | 16 | 22.302 | 14% | 73 | 16 | 17 | 762 / 1699 |
| 48. Circuiti e legge di Ohm | Fisica | 18 | 16 | 22.241 | 15% | 81 | 16 | 17 | 737 / 1596 |
| 49. Induzione elettromagnetica | Fisica | 18 | 16 | 22.141 | 13% | 82 | 16 | 17 | 659 / 1718 |
| 50. Fotoni ed energia quantizzata | Fisica | 18 | 16 | 22.127 | 14% | 86 | 16 | 17 | 754 / 1548 |
| 51. Materia, proprietà e densità | Chimica | 19 | 17 | 22.302 | 16% | 48 | 20 | 18 | 930 / 1831 |
| 52. Atomi, isotopi e massa media | Chimica | 20 | 18 | 22.604 | 14% | 48 | 20 | 19 | 710 / 1642 |
| 53. Mole e quantità di sostanza | Chimica | 20 | 18 | 22.267 | 13% | 50 | 18 | 19 | 850 / 1552 |
| 54. Livelli atomici e spettri | Chimica | 20 | 18 | 23.374 | 13% | 58 | 23 | 19 | 717 / 1948 |
| 55. Periodicità e carica efficace | Chimica | 20 | 18 | 22.219 | 13% | 56 | 21 | 19 | 784 / 1591 |
| 56. Legame ionico e interazioni elettrostatiche | Chimica | 20 | 18 | 22.139 | 13% | 56 | 18 | 19 | 750 / 1520 |
| 57. Legame covalente ed energia di legame | Chimica | 20 | 18 | 22.211 | 14% | 57 | 16 | 19 | 944 / 1511 |
| 58. Geometria molecolare e VSEPR | Chimica | 20 | 18 | 22.307 | 13% | 58 | 17 | 19 | 945 / 1606 |
| 59. Forze intermolecolari | Chimica | 20 | 18 | 22.211 | 14% | 55 | 15 | 19 | 942 / 1576 |
| 60. Gas e stato aeriforme | Chimica | 20 | 18 | 22.108 | 13% | 57 | 16 | 19 | 881 / 1525 |
| 61. Stati della materia e transizioni | Chimica | 20 | 18 | 22.051 | 13% | 55 | 16 | 19 | 919 / 1579 |
| 62. Soluzioni e concentrazione | Chimica | 20 | 18 | 22.051 | 14% | 66 | 15 | 19 | 836 / 1538 |
| 63. Solubilità ed equilibrio eterogeneo | Chimica | 20 | 18 | 22.078 | 12% | 65 | 14 | 19 | 821 / 1632 |
| 64. Stechiometria e reagente limitante | Chimica | 20 | 18 | 22.096 | 15% | 68 | 13 | 19 | 921 / 1535 |
| 65. Resa e bilanci di materia | Chimica | 20 | 18 | 22.043 | 13% | 59 | 13 | 19 | 939 / 1607 |
| 66. Termochimica e calorimetria | Chimica | 20 | 18 | 22.542 | 12% | 63 | 15 | 19 | 806 / 1706 |
| 67. Velocità di reazione | Chimica | 20 | 18 | 22.009 | 12% | 65 | 16 | 19 | 808 / 1599 |
| 68. Temperatura e attivazione | Chimica | 20 | 18 | 22.015 | 13% | 67 | 16 | 19 | 708 / 1603 |
| 69. Equilibrio chimico | Chimica | 20 | 18 | 22.616 | 18% | 86 | 23 | 19 | 787 / 1698 |
| 70. Perturbazioni dell’equilibrio | Chimica | 20 | 18 | 24.413 | 18% | 87 | 23 | 19 | 978 / 1782 |
| 71. Acidi, basi e pH | Chimica | 18 | 16 | 22.723 | 17% | 61 | 20 | 17 | 605 / 2168 |
| 72. Soluzioni tampone | Chimica | 20 | 18 | 25.318 | 18% | 89 | 22 | 19 | 914 / 1718 |
| 73. Ossidazione, riduzione ed elettrochimica | Chimica | 20 | 18 | 23.690 | 18% | 89 | 25 | 19 | 820 / 1855 |
| 74. Chimica organica e scheletri carboniosi | Chimica | 20 | 18 | 23.799 | 18% | 90 | 25 | 19 | 826 / 1593 |
| 75. Polimeri e materiali | Chimica | 20 | 18 | 22.183 | 18% | 86 | 23 | 19 | 718 / 1755 |
| 76. Che cos'è la vita | Biologia | 20 | 18 | 22.698 | 18% | 87 | 25 | 19 | 770 / 2036 |
| 77. Cellule, scala e superficie | Biologia | 20 | 18 | 22.460 | 17% | 87 | 20 | 19 | 673 / 1988 |
| 78. Membrane e protocellule | Biologia | 20 | 18 | 22.130 | 17% | 87 | 20 | 19 | 668 / 1788 |
| 79. Elementi e molecole della vita nello spazio | Biologia | 20 | 18 | 22.143 | 16% | 87 | 20 | 19 | 604 / 1780 |
| 80. Meteoriti, comete e campioni di asteroidi | Biologia | 20 | 18 | 22.284 | 16% | 87 | 20 | 19 | 558 / 1674 |
| 81. Chiralità e omochiralità | Biologia | 20 | 18 | 24.524 | 17% | 71 | 24 | 19 | 735 / 2227 |
| 82. Miller-Urey e la sintesi prebiotica | Biologia | 20 | 18 | 22.157 | 16% | 71 | 24 | 19 | 777 / 1632 |
| 83. Energia, enzimi e catalisi | Biologia | 20 | 18 | 22.681 | 17% | 71 | 30 | 19 | 823 / 1907 |
| 84. Sorgenti idrotermali e metabolismo primordiale | Biologia | 20 | 18 | 22.024 | 17% | 71 | 26 | 19 | 637 / 1743 |
| 85. Il mondo a RNA | Biologia | 20 | 18 | 22.061 | 15% | 71 | 25 | 19 | 698 / 1789 |
| 86. DNA, codice genetico ed espressione | Biologia | 20 | 18 | 22.082 | 15% | 71 | 25 | 19 | 911 / 1608 |
| 87. Mutazioni e soglia d'errore | Biologia | 20 | 18 | 22.055 | 15% | 71 | 25 | 19 | 915 / 1621 |
| 88. Ereditarietà e selezione naturale | Biologia | 20 | 18 | 22.081 | 15% | 71 | 25 | 19 | 899 / 1651 |
| 89. Deriva genetica | Biologia | 20 | 18 | 22.070 | 15% | 71 | 25 | 19 | 836 / 1838 |
| 90. L'albero universale e LUCA | Biologia | 20 | 18 | 22.558 | 17% | 71 | 25 | 19 | 924 / 1550 |
| 91. Le prime tracce della vita e il tempo geologico | Biologia | 20 | 18 | 22.151 | 15% | 71 | 20 | 19 | 925 / 1525 |
| 92. Ossigeno, endosimbiosi e cellule complesse | Biologia | 20 | 18 | 22.011 | 16% | 71 | 21 | 19 | 906 / 1515 |
| 93. Estremofili | Biologia | 20 | 18 | 22.056 | 17% | 71 | 20 | 19 | 859 / 1636 |
| 94. Respirazione, fermentazione e chemiosintesi | Biologia | 20 | 18 | 22.037 | 17% | 71 | 20 | 19 | 931 / 1730 |
| 95. Fotosintesi e luce di altre stelle | Biologia | 20 | 18 | 22.396 | 18% | 71 | 20 | 19 | 922 / 1653 |
| 96. Crescita delle popolazioni microbiche | Biologia | 20 | 18 | 23.130 | 18% | 71 | 23 | 19 | 972 / 1848 |
| 97. La zona abitabile | Biologia | 20 | 18 | 24.412 | 18% | 71 | 20 | 19 | 997 / 1967 |
| 98. Atmosfere, effetto serra e clima | Biologia | 20 | 18 | 25.034 | 18% | 71 | 21 | 19 | 984 / 2085 |
| 99. Abitabilità attorno alle nane rosse | Biologia | 20 | 18 | 24.489 | 18% | 71 | 22 | 19 | 951 / 1915 |
| 100. Biosfera, albedo e Daisyworld | Biologia | 20 | 18 | 24.661 | 18% | 71 | 25 | 19 | 1028 / 1715 |
| 101. Marte: acqua e abitabilità passata | Biologia | 18 | 16 | 22.492 | 16% | 53 | 19 | 17 | 817 / 2008 |
| 102. Cercare la vita su Marte | Biologia | 20 | 18 | 27.163 | 18% | 71 | 25 | 19 | 1141 / 1863 |
| 103. Europa e gli oceani sotto il ghiaccio | Biologia | 20 | 18 | 26.836 | 18% | 71 | 23 | 19 | 1077 / 1802 |
| 104. Encelado e i suoi pennacchi | Biologia | 20 | 18 | 26.261 | 18% | 70 | 25 | 19 | 1072 / 1982 |
| 105. Titano, la chimica senza acqua | Biologia | 20 | 18 | 25.963 | 18% | 70 | 25 | 19 | 685 / 1704 |
| 106. Scoprire gli esopianeti | Biologia | 20 | 18 | 26.367 | 18% | 70 | 24 | 19 | 1036 / 1700 |
| 107. Atmosfere degli esopianeti e JWST | Biologia | 20 | 18 | 27.378 | 18% | 70 | 22 | 19 | 1104 / 1887 |
| 108. Biofirme e falsi positivi | Biologia | 20 | 18 | 26.490 | 18% | 70 | 23 | 19 | 976 / 1795 |
| 109. Panspermia e protezione planetaria | Biologia | 20 | 18 | 28.159 | 18% | 70 | 23 | 19 | 989 / 1834 |
| 110. Tecnofirme, SETI ed equazione di Drake | Biologia | 20 | 18 | 30.016 | 18% | 70 | 23 | 19 | 1046 / 2361 |
| 111. Onde elettromagnetiche e pressione della luce | Fisica | 18 | 16 | 22.181 | 14% | 91 | 14 | 17 | 689 / 1711 |
| 112. Specchi, lenti e telescopi | Fisica | 18 | 16 | 22.116 | 14% | 89 | 12 | 17 | 633 / 1704 |
| 113. Interferenza e interferometri | Fisica | 18 | 16 | 22.133 | 13% | 72 | 12 | 17 | 993 / 1583 |
| 114. Diffrazione e potere risolutivo | Fisica | 18 | 16 | 22.128 | 13% | 73 | 12 | 17 | 944 / 1539 |
| 115. Radiazione termica e luce delle stelle | Fisica | 18 | 16 | 22.041 | 14% | 74 | 12 | 17 | 778 / 1579 |
| 116. Legge di Gauss: gusci, pianeti e condensatori | Fisica | 18 | 16 | 22.150 | 13% | 68 | 12 | 17 | 772 / 1686 |
| 117. Particelle cariche nei campi magnetici | Fisica | 18 | 16 | 22.173 | 14% | 66 | 12 | 17 | 1076 / 1657 |
| 118. Correnti, dipoli e dinamo dei pianeti | Fisica | 18 | 16 | 22.148 | 14% | 65 | 12 | 17 | 979 / 1541 |
| 119. Induzione, circuiti oscillanti e radio | Fisica | 18 | 16 | 22.171 | 13% | 65 | 12 | 17 | 979 / 1608 |
| 120. Equazioni di Maxwell e magnetismo della materia | Fisica | 18 | 16 | 22.153 | 13% | 66 | 12 | 17 | 869 / 1686 |
| 121. Relatività ristretta | Fisica | 18 | 16 | 22.120 | 13% | 78 | 12 | 17 | 853 / 1558 |
| 122. Onde di materia, atomi e righe spettrali | Fisica | 18 | 16 | 22.165 | 14% | 69 | 12 | 17 | 1034 / 1571 |
| 123. Nuclei, decadimenti e datazioni | Fisica | 18 | 16 | 22.107 | 15% | 68 | 12 | 17 | 960 / 1776 |
| 124. Energia dal nucleo: fusione nelle stelle | Fisica | 18 | 16 | 22.125 | 13% | 72 | 12 | 17 | 884 / 1654 |
| 125. Particelle, espansione e Big Bang | Fisica | 18 | 16 | 22.144 | 15% | 68 | 12 | 17 | 874 / 1729 |
