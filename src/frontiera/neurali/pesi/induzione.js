/** Due strati di sola attenzione, una testa ciascuno: 10 simboli, 24 posti, vettori di 32 numeri.
 * Scritto da tools/neurali/addestra.py: non si modifica a mano. */
export default {
    E: {
        forma: [10, 32],
        grande: 1.111824,
        testo:
            'd6mkavZwfNaEnwo6VEahmIullVReczzZpwXtMrQmS9gpOwqnXnfeK2i2g1fzOOX0LtaZl1ZjZdx/XdcKS2oPZuliokUem+dVdR2O' +
            'nURHY6nqhvo9ogiFt2UweyY4mbOWX5gYshv2SQU6nMIlQumppdeybgj+ZTqQTXaJYihzgXbTmNZ0nKn6iGpjT3zZhGpiXWkVPfKL' +
            'XeWOcNsabxW/c7jkXfiHram6Tgntg2VXqMXNsNejambAhECWTFnAN8vnVhjUTxmsbUUQt9yWo0Uzb4kckFgRr1ajXdSFrfdKvNj1' +
            'WlhFg3sxe3lQblcp34ZWW0ZBo3Qsj/VMM+pTlpcYSEgtdzd1RcRJz1WrnTYzemb8e6Xsjmo0qqwNjThWOmsSusjwnPmIgBpZgUw/' +
            'S8s3choiu54Cb2MMWlStiLm1OOUpmFiycslpTfQzXCcNXalxhQiaYUcoVwW4f4Wlp1g9vFTMl2hllLNYdAuJnpdDbYqfeFFSdaSA' +
            'AAf7rMfpUvaorKcAfAh/eboMsgl/aNkfhLpvQlWgldc/2CwVdXqtnhF7bhaBkVbffCVUxdiLrSyBdYYpGLxSoKm4nEjSmgeldFWX' +
            'y2gIXFmSg13uj4e0Z7WSenxxTpjnmqqPV3pMTIqf'
    },
    P: {
        forma: [24, 32],
        grande: 1.423193,
        testo:
            'f5ijlRiwY6n3iEe2lGpMdnhVXtfbboiPkFc/gHoAkZnXrifTXVZbj2pdjyYvdxcQf1etb2jpXWVreEV+ewp1WNftdbqxY+SJvUnc' +
            'Y/T8lChBi7xcjclOTzd+jGhvmcf/klmumQhZpLdhbpcDaqWroMcMdhncT1VoederZpmSlSasXdlHl/R6steWjdgtgFUdvjh1qwjP' +
            'enQYa0nZS/mUe+TqhNcEehfLayhefWXohKgAWAhAYtWqpchdg/aJlngPfPm9dBfldOZFl4gpiFhxgwWlmhZ/NzevribMXjjzXsqy' +
            'e0YWm4eMoUR+VCVCrGjKl8woYrkytYbRgTSpd5pCbsYIZXXCj6Q2pvWEm5XfZvcSXGmhpYdcdnVhTTkEg8dbZZkxi1qxryjMZxVz' +
            'aNZFj/U7o+Z5g1WubfRyiwYEmWaCPZgXbwg5g8QMvJk5cXhAgFVVi4e3m6Num6dCPTWfbBNii5eZfqeYbnfjo8a1aIUYZbm+mtaT' +
            'WycligWhnPdLQhVbt7naaWaxsGkRa8UoctYSmvbdgBjpibjLocjyWHjUb8SmZKnDdsXZeJceh8h7QzcGjLdjnxZ9n8RgjphQfwf+' +
            'kkbEnZdsoefLoLk8XzW+gshDj6v9UoZDVFfIf/czPRf/jhax0/gJe8VLhCgDsJfHfFhquCbbm+frgzmGb2TSa5lQlax+WydZcWmK' +
            'Z9Y8hLMTeZO9lTYyUigKZtchqjSfd1e3m+eRTpcaVgtWWfYbazsvfcrNckm7qqemosc5oWNLtTd7uHldTslIjAa5uiorYZuOnAnd' +
            'ZRgMYijOkyf1med/WNZmmttkiOaQYPNojJRffBUkf+eQbNiSkbod1Js1coldl+pMUCcUdjlOVgbgqZYLTUlvz7xMwpS4ZySSoRUz' +
            'qsXyhPiZWryvtx0Oqih8OUmOfMvsXjkVR0coaLfojnZTQbdRlUt6axYbn0S8o5RcdUNZWCmWk5i6xEy5kamyiNoRQA0TaXYkXaXd' +
            'gAhDzBiyfAb5kGsTwpQPoobj5qYxWGaYVtgQgik0u10hZ/nrEyh7rIlshCdAmhOKWXgCzWxKuuP7W/ypTxo5pwTShhXEeokuDZzw' +
            'kiecv/hsfP3vbeuleawFoXXui3bHjFp81XWeP2dckzmCrSgUZrX4hTsMdlhDeQzfqmptrSmemsq5AFx2dhwDqEsltKXxc8mMpTcR' +
            'u/rFY4oGTRmpbOSKacQcZyTwLc4dlaQdvyj5iFqojHtBflkJhCWMarfrtEfKrPtijs1HNJlE5tqSZLnTwDezX/VPkXjYr9ejfAd0' +
            'jlq3LFnzkXqPV9hY+URCXqV/kGvN9WgWUKu0j9pEadYaYkPaVobsbKpRfqTUXsOQfuzEkE98j9eMfQkZWwq0nkgXmqb5neqFaIme' +
            '28fwTXdYmOU2vXSiwhqhqVoDdAZ7p0kWbJYPx1nAL0cmyHZkZgXneBiNrFZRfVycpLqMSxaTbxLIkFiOa7O/TGlyQ3Optfqcbw//' +
            'nidnecv9SakhgfUWjnUfIXglnnmXlkdAf+Oc'
    },
    Q1: {
        forma: [32, 32],
        grande: 1.167161,
        testo:
            'dYcqmpb/inXvb4imYtq0qXXQX0lDlrg4lQhIdka+j5YBlhiMZMiNaLnEdti4exj9WFXbZUautMhmJ1GDfYhWjQqGcxOspNbioe14' +
            'b2b4RRR1oBnmys9DXss7WAq3n/jFhGa9jiiio4TsfeYjb1nPm7a2O4bCjneXV5aQhgsLivmqRvYjf4SEe/enacbsV/l6cGVpcabv' +
            'e8bYWCXhbAfAhrkQYIj5fcgiV6fYfUknflW+hxnFhMk7ebcsfGd8b3nnvnaHXplTjKbBp6elgJxzu8uGlZkBp/rwtUboxciOAAhq' +
            'b7ht4DaahNqEXyggjDpcnwD1XtbaZSliWGTjf4lMXsdykChZa+ZVcPeHZAi+aDhifVtpt400cGkUlzfrm3cHjMbHhgdVXBp/nGpn' +
            'pMT+L/YBjfXOhthKoImQb/eUocfnYjWPq1QkcEUdsChuZThUS7ifjCgCfhRUguf5lihJfrV4YGl9b1bHPEhAuSi8pHnRhOkCXpVQ' +
            'Y0f2lEXmdoVQeaiVX7cpdyZxhAWVvVbMlZbIfIkAmZUpwmjCdkY8izfTRJj3nznKQmpJilOGhDkaRSdrqagzrsXn0bl60Ukgcncn' +
            'b1bok9VN5elardOy3jeArvwUVpd2QGSih/UFf2oYxaitdBsteWXrwKlfd0e1p+jOkuj0gWS9bUbnq3kPWCqeUHkfo2pFpSnveyVb' +
            'eBZ1nXSKaSU2aFoLYugZrxeDaWpzanj6b4SAv/iPYLhmefeTUDc1slfSo7eaoAebkYWphRmGU5r8gyVSczi5cEdcm7dpc1jrZngM' +
            't4pzk/hZiHh1ZmVkX5h2kol9TvjplKk+iJhzbwaapfkcdRhFfrYxZvd7fMjZYtb6ZVc1YXgAqUqKZTdfjOmGdvb2e+sGYZXhqGbs' +
            'lsU0e5m+m0iVdelsuNe2nHXsjkmdTfcNgHW4ZZe4XrgwjOkFvUYagitThHi6iEhOeKtcfpX7f0mjf6eTZkg7acgbcLWfcfkNm4kt' +
            'vZpSfEZ5bNYKYVk2aQakaRXOXFpcYIYVepvSR1MJsiPJTspBgHdCl5oifOlTR1h5eHRRdsiAeBb2IkfQewiOZNckbxgHmYXEf+hb' +
            'X1azZOWHZlpMW+e1izd/izdarCerfOjreNb4WNZyZmbBhji2WHjZh1WqTodxMtkXk2i8e5eyhUbFq5iKa2liWsXfXlWPmVeBfiUR' +
            'pDVOqhWQg9cEi4kmmxjHUed0fnb9UUedVUbooAkvjWnQcokgi6ggp9rlYZkBWiYucslbkJo9K+jpaxcDckOOigiStDSHZ0XNbTd8' +
            'k6r2TdgXi7ZMegtLldetWnfXjjjheaqTdolXfQiorClARWcknDbNdnnkVtJujWeTbgaQWFXopJbbmOqQZlkunjbyt9iFZ9stNucI' +
            'lAk0gYesN+joizfZT5l1hObCq8XbOPg3f9iQgAmIfupDbQm4k7b6iygGbLmCbgaMfsbOlIdCavdnkhfBhilOW4jdj4j7jbfEoZZZ' +
            'jLk1jShVgNXJkmXUzThAdtgOlsdqgBi2rAkag7ofZvg9gBpKgcc9jsmTbS2X8DX9Skvhylr+YUY7ZsVioVl9q1rBczbXgobrlmnr' +
            'dTU+mQcii3vPacicgpeoYxiBrUfIaVige7cCd7bxgefzcBsPmnilllnmmbepnziUtXdLmCooiySrouevaqikt6b7eRi5YyQXbfbq' +
            'kOfHacmORCZZcAnqcloAP3griZajcjZebofKi0pCnhn/YwZTkDgNcgdibgZ1RjcrfAcusvb7j2mib+f7k4f5qlk/ikgopNT+sLrz' +
            'ctcycB5WSY2lpPQmj8cbTIZEXfdRaUYdgymQhZbqaTxZuQjLrRdgozbPvTWcdJS3cLmygFaWmwh5krgNeSaXoghBapVzc4WqVzeY' +
            'nLjMz4uPd9hifEfZq4hvWAy2n4nSj8frlJdrpsb3YhVxbZjTiddufgkbkGeli1QDgwcjVKapYVnZaEmmYaiWWEkqj/XoanfGhkmD' +
            'cQf8U4iubCTHdzhuj2todaiYq8UVqJo1YKjXeVXPjoVMr/hw'
    },
    K1: {
        forma: [32, 32],
        grande: 1.083991,
        testo:
            'XBZMiIgvkrguglX5grTPZSagSBjTZUJ3Zheikbt0mklrfJngYyrLWdjEf2d8l5Zde2PQfoUDj4dGVATaiJu7vzm7eJPfvmU7t1kp' +
            'XBM4TUOdzywCgf8CZdhXepiuvUnGb+nsaCknYpeflopvcjUGZBbljRfOhIejjYnwflhEeWkZWaUoMVSak/oLYtkVdObPcfnVhAt5' +
            'f/hegWbfeyrqlYm0pDVFlUp/q5qxc1btYiaAyOYwcpdpb7plaoeksOddn5ggoY0wohRCvPmaVMuL0dbahQnclFSokxcXlvflbpkl' +
            'Tuaimgs8jtosTmfgh7YxcdfshEWIfErWnFw5ghepecgxome9e1m1YUWCSaSHiHdtuNkekqmcy6VauPf3uNiiRIepZVWHcBo/bXKc' +
            'knS2Wpp+mLd9eOuCd4cFU9pukAgLadgUdPfEolXzgWb/gGlKavqjoPnaakrZi3m/fXT2ROggWnbHX/ZXfTcbd9l12jjReWaqIMX2' +
            'aBcAl5aLcHaxnQPld5RvfT3ahTgQttb6Oiemt6ddWHawi/fDP2b7iDfWi4iUvqqzl5f6jbWvlKWvPFeckXZcYipLWPW3uObdRUby' +
            'egZubdViql29YGV0n1P1y6pAngzbQ6fdrSVhuFYzlMfCthogfAeYtz0coOk5lJXqfXq5QHJYYsTUl/cSidtOZYiGgbfheinGlFbQ' +
            'lvVmjEVdeQcRO+kEqnrzgZalacbzj5dFXfcCcFTpcFPxtSqWf/okpyoUrNWEtxYVmXd1WPtZfGbumvYamFbndLengW1DaOaVrVdd' +
            'mAbirzttR/e+ZqrUkJXgcgolW3mvVxX3wUXxiuknSNcTiVvoXvnUeMcFlEaYWFcHUcW/eobvocotXrVLaaXhwzZtribJgQW7fhh+' +
            'envaj5U75RpGoPp+jsmukLfIp3f1mkPJr9hqiVsRcrnblMUfeOl7fGQYg8iZSDpjhlXFYWs1jwqtoFdoRpXcidmgcFdWk7g7ZSdn' +
            'rJbYhSZWYcUFa6W2kIapYdXQhUeEXYceY0i8ghVstJgmZ5rNu5TWr+nHrWk3f9d9c3YuezlL//q7i6fYcplxntncgLj0asnYcpeK' +
            'qTpRhwcQgkagbKjXTwYbchg8gFvoo8nMNuaGd3Wfn1gKeocUdjYBgAfDoJkfeGoCSzysjbigaSkjdVgEiPkFg1k1bZiuaucYjLb8' +
            'o9deuObUlwkNfJjZbwflr6Z4fik6sTZirxkrhHZiV1Zdv/kmdPW8nLdrjRjvkDgVeTFdW+Uolmg0dknGeMZsdvifVtb7e2mLQlq0' +
            'kxbld7YqXEe8lUa1jBn8rLWwzdj3XEjJlqckgTqhllaAaOkCoDXnjRlThqccp9e2PBdgh9bYgZjUr5nVbLbcpGVojmrtiOeqRZd5' +
            'gNfeonesVAZVgWXtUF6vj9axm2WXMIZsfdfcjFbhXKVcWDXmtxXlm7mFrOWCS8aJ0rcdf7cqrqXBkveSgWfFhVf5TcovgdZ3flfp' +
            'argrMAcUWXlYTwoEWgbvm9n9lMlxjhojd1dy2WU6UTcFfniabQfkU/azppqGUEpCYFSNepHspqvIWTyzSCS42xcFwLsuZYlqiZK8' +
            '1Vp/YEl3XZik4Ay/mtgCmzmU3Joqapkks0WuwUkRZQlHT0aTv/YkpGYujXX2bRmgRRgAl/YEqlWhc0WjnlgEiPXcOMYkrzVFkMrq' +
            'l9goona5tvt2UBogYCi9nuXKc4jvUBVwwNYQR7YQimpZmieATZVRPqfea0V8XlVgeoZ1yLuherhPRocuk2LlvObfbeXRawlsoDjT' +
            'mFeAl6ndRjmibLcLgigncWpMMJacrOeZnEke1rcETcSsrwfThTlJjVeipRXXdNd0lPkqZqvhRWsmmviItoe8VypgTaahgkaoWTw5' +
            'S9rplenazgnTp2lZp/iQjTmrZMdDjvc3V6YYdeevhFhrhclBp/dpgCinVujtfVsVa2m2f8qXOGkBezgwd4VVfWsviwrWsYjfgcUb' +
            'pRf7gtlzq7lzl4gB3yhUblfEVuiMgrclhseeV7oobhuXVDdB'
    },
    V1: {
        forma: [32, 32],
        grande: 0.580364,
        testo:
            'yHbZP3bjodk4fomNtsg3gHX5iNhfjAt3cIODa7pygG07lMihsCimXTeUiWQfsBjUaexZgpiUZbjfdnUGyvoyzOVgantAcBxShmqP' +
            'nQeoe1ciqNgUQMne9tgEi1ZocliOf+gX0N5oWLmsjNpNkskZu4dppTp4sAmhTDxcpZi5g3cHQlcwtaN8XnfcgTaGhydbPeXyifsw' +
            'nambF2bQV0fMJ2ajmumgfBh6N2eerJoRh8pKcHpFomfhhtVgUwXUodSdkviwrQd4X0qUnpk/UsKsqFkRikQQfyfenpXhisXxWTgE' +
            'j4e3s8uPmISgZQWGtSgyl5UlQCU6Q+nlgBYobmnOM9heiiXPWis5vYKteUmtlDldcLphZkYZgcj0jKnhggeceva4OOZykXUILanE' +
            'jodGqvVjfVsxjScX0/Z8lRulYuUnf2tBenrAdYjRT+sipEdskCuMolhpb6itcubla5Y1yY5khQlKjE0frDfnhtiLN7pPeDqLdepz' +
            'qAhpaMopb8kHeYukQGi3XWt4UYgZPcnBOKkZgLYregisc/vNbPgpV5lgzqlAgBZDVaouWRUbgkVXwGHUhajlZPYmeeqtd+ZUp1o0' +
            'drTKo1eXkEbflleZufsWOiQqsnf+aahmlekGg2czZ2dPbUs0dds9ZLfjm6YctWaTvXpwTic22GnTmuT/W1lxlxmMOGuXa4l/hOU/' +
            'XmGkX7Msrdh7mdj5eMnBYBgpkkddkrhyjZqUovXGX6O/UoeKMAcyhRPdZnWjrtQ/g+rZo2kGcMRBZDhsPyi/nrhSOBerLAfhhHjO' +
            'P+Qkg6hHa0mHc/t2YNG8QRgCdEfdbLtMhbfehnhWmQSBSwbDs4eWt5g6f2V1UKtvmItboQmIYZtreplSiQnvhqbUZ4kbJKUW9DlH' +
            'KCYdwocwm1hSfD3IiVZMP+nHsSqcinTNipXtYqODXcZ9aUWid1oaZxY+fuoLDVgkT4dBmwgje1d8wbkZgcXlR8csgUkooOPDpmcU' +
            'qEWHjRWEmPetgIhEivJPxeiHg4WMX/YinTxLkDatq0dA54lFc0rtr8L1t3a/jHe4OLreodvO4RhbaMY+fJWUXpKQkxcG47hMX4nb' +
            'ZWatO3frh9MedcnxfIYReDbyfLtfn1VftLXGmkgNu0thqLfhTkZptM8ho+p7qEihfArQo2fYk+T1kje0mtRkkMYXg7zVR0dkQNHN' +
            'mT2yYRg9VNdXZQe574TslhpTZdTuycfRiUcZdgdVAAqmV7kAfQWoj5jwiyTliyfAfcarp+TteJdizhXXE5pce/dglqn2Y/mvbtbY' +
            'VRdpUAYz2SbwvBo9gVlLTXZNV4hngHm1S8JJqBacpaTVwVltTFgQVAapwLkpajJFfAqYkKUrZZQwccjfodTifUhMVbeNoLZ1dKgQ' +
            'ngVhmXrvwws2sga8o6ZpokZgprdXNTbkP1XvsFcWnZp8oneRnsoYgrmFQpffj0kCbbhlodrwiDqsf7bYl5efg7n3moeBr+2UZAqk' +
            'i9ZWXCOsuHcGvyV6gbcekWfcXNkYVW0ikggcVzVPQBqigfX+pMO8ptgySAlSVCdYbxbowClVpkxTaAePP8rfqRdIm1m6c4Mpf7q8' +
            'gxWjsQQcY8urd5eVjXUmcAzIgxkPbJetfGwxmNdzJ1n9g2bfO3Zmp8cfk+mbpUfvbVgC1JnafFcUZChIaYl/bsrFmJhTTXZz8VRg' +
            'Ytm9evYfV+nDrQejehmBb/ZbXQhxsXv2WeslihY3ksY7xtqoa/ubezgIbVVuIJP0hQhVL+QEZPaJnRnQqkgkftV3kaUqiRdaQXXF' +
            'lFocnfkKYTSeZYhPeeXu5aYQitpSbMg/rEm8kIjwhiYHdpbzYUhAmFijW6qcxbxuX7YygmhHmuY0jflNK9cyfYYaaHjBm8NRrR1q' +
            'jBfzgMTpaxkUjzwNu7i+odSrUveSeYknfqlyl2iiTtiefuj9iRo9iq6EqTbrhpRqgQa9vhmHizbmPz2XaWpZito/sxlNwaQ8vvfP' +
            'ZMjUdFxMKzXyjGvzgKkRbZYupkhRopX/ngdicUn9OjM/dURX'
    },
    O1: {
        forma: [32, 32],
        grande: 0.669211,
        testo:
            'bGc7dLaXXHTTYWndVSlBiLnmgXVjw2yVVviOZooWkJkMf1udprnGckwulyh/bRryl8qklhhTHYrBlAY/ZUhirikQetgJeLVmqxcr' +
            'hHZ2UsQufMvxnzT8jslkgZkZoQd8VNsAVClfcpozeJdlYUK2jFWNV5peolgVnBbWixo6XOXbSvbPlfhBOPhKnReajQRab0Y1Rhjr' +
            'jOsHa0p1ebe/YJXqbrjisEeVllbpXeV5b2hpfKikgzY1c2dcc8eweva/flnhkQlukddEW7S9kvfJd2hgl1ksZmg+ikeflZQKbla0' +
            'jSheV5aqg4gFiVSqrMa/n5nzrabrp6dnkTeBdoaEfzj0i6e7fIXnYHhldRmwjQmOrybpYedad1gLUFzZgWg/llbPjWnKiCvgu9fr' +
            'lcY7g7abhajDkSpHVghgdPZhgic5hcocd9tHWeoBbmbWhqfejcm+eMfDjihwbNcccxhPcSnRfebcgBWYVNkofagQjFfVbug3d3i4' +
            'g/jpo5nvYXiOXjUcZGexgPd8iilNfNrYWxXpcYbudob+lZnPjLZNmRaXkwe2Y1Sta4gXY6TBmYd4lzeafanuf+ZThjdteVjUbNc9' +
            'cKkuechDiNcilmY6cOb8hHembpg1gvfkmZX9ZSY1WBcdvamohyefgkZThnVKU0VkbMjJlKYtav0onCnNgqerannmd6mCT3jKM/fv' +
            's7jPYvqJfwf+OiqUlYbfg1gWYMYzhUZaUEpqeZo+jKlDmkZwtsX6d/aUAAbeivj4juaFkji2d+lyhvkgtTkpcjZVRQdqendOjvVm' +
            'j/pwa4hApynzkQhNp4d0i+gOY/uZYXpqcXj1hPZkn2dtcBlFeLgKfWggd0eIZKVTWVrzfVajbHcldxTDXQo5hceCdLmig5gQxscq' +
            'g/nXpAW+Y5SBncX0cVoaomh4khfwRAiibqS2c0i9gznkcXpDjDbSg3hfiRhpJ5eNrRm9lGbqcWZcnohRhjl6Szg8OikmcEzpq3e5' +
            'delrSQntjaUXdLpYolY9W2dHnLr3nRy/jLYpWMezsXd2ejWce/ofPsr+igjubWjZc2r/kEdZaqsrZ3gif8V8YCRBdFd6TYsWw/tB' +
            'lDfRcrVnrFcgf2RCaJYpj0e1P8XlT3jrqRrUapgbomawdCIBaToGgRbOSiWkgoXMhwiLeRssdzg+bvZ6aoZEe5fodijCfkY0bkSO' +
            'bWbloCfqcxWSayc/cqzJToj6iXWYUWjkcEjAbDkSmfggnQvWfRZ3ZCXkbViFggaprdfAhxhJsKl+f/k1fzW1gxgJmaf6mcgvwJgh' +
            'YolDgluEm3iwizXxlEamjgoCDtb9ikq+obb1imkwZUd9OBT0jkl7lzdTirXJgLaQWqmagrbisBqBlQe1lDnxn93BdkpMkAR2aDfu' +
            'YlY3oRnaVRlh0/c5gUmle/fgoDhurOo2pKkpj7jHm7a9pHc7awoQdhgWhpgvn/bCT1n4s5jWQTdBlWgyjKfKeYgXkHg1dTksk8fH' +
            'ZQmyeZmehih2mVkkhjeGjMceXbapcUnDi5hBerbmbVhwiCgSfPoEechlUFUHlaiRh1rxQSata3VdehlIkhYopIeqMBVCi9qjbRcy' +
            'bZrAqlmjZjZcWDi6ocqxendplJZmhYhiovfHX8X5WDdNkDm7k5WliedAXvg7l9e7VeffoNjfcGexl3pMm2jWjHdBaxjjgDfajBkc' +
            'ZjfGcnbnczb8cxijjTbgcPeoaAa0qAk9i7fyZBbRptmRdHlHcjalgWmRh0r0olaKpzlpfDnZcveWkHoSp9jQk5ZlgRksqySPgPkS' +
            'fAkoqqhnhpa9fpeQZ6oxp8czmvlMkQlYmhs9c2j0fxvCjMgkUnenc+kLfqroaFWWlDPnb5XvbomPnofKlHYZaJc6fXg8drqTjgWQ' +
            'ZhbWfwjYmni7pgeSaXhKgjUNlMVXf0gFgKiElPp1bPqnhxnHZhbFa/o8ofQreiVqeNUxV1YbfAd8ZZgMjOWKjwmzlnj/bdigxGcQ' +
            'gDlYh7aXZqY4VNWTbxh8iGoUnuYSbSj6hSeagxrjqRYBMqo0'
    },
    Q2: {
        forma: [32, 32],
        grande: 1.301923,
        testo:
            'mkazpyqHkRiGbbpqfisNmxO3pCwzecn2mJ1QVGjldMaciHsenEqOVNjniypseoUTkOa7VldwfEi/buY1ovnDOwpvckePnzinlAhq' +
            'PtfiaqtBTXl/i9KgizhxabV4gXbPVRs4YwIbmnnghGVTnHgsXJZ2fmfndptMPwiBZbk7kwcMcrcRn0dtbMkiy4vxfbu/vOaFWIt4' +
            'ljpqlKbPyFPXb6cPlieTJkqAmWrJlHXBnKdKZ2yFXVgDtad8Ytxfmusqi9TXd0kFb8eKdLS/dbe3jeVpfRc2hRemMLwslemVsqfa' +
            'KRQAkjT3W/d3Xqjnl+XQemqOdzktpeRMk5pUfGjvmoeHoVLYcKWhR4aVnSoygmW5Whp44/XXK0dsgwi8b/mYltdoPmhqlUhxdNlz' +
            'gGdHmoidQvefQbqGqCn9mIhHpFpgTrrlzpbKgyi7TbVGvSlzxzNycNpRUdv+Rp1fs1mAcFnSahm4eQvxS8SFp/rMZAfdX5ZTaljH' +
            'TJNLqZhnm/XuaQWMfxk3rXaNg/fndMpbkuVIS7Pcm4ZbifeOeAWQZhhnfylcXyXLNfOMkyTNnYLySPcVX3qxk5U2oSlcofpxoFkP' +
            'lUVfuJg7bTfuPAcWwEPeRTsGmsg2gpjKlCh/dpkrlxqbPZcmoOfSgRrsT4Z5dQbySfc+qFcIZlidd8UXrDk1Uxepu6pseLioc4dp' +
            'k7bNqFlsjLc1s+uYgQxmNfebuzxCiBtCVEgZrpUQoOvJkOVCoTXrl/jZa+pttld6wVi/hiqGTNzkegSSckc9ajOhcHdadKbyasY+' +
            'OIaI3+buWwWaeJrOg8S32UllrTh6i7ZWe/eXoYg6WdYwffwtM/TJaDcCW+pOX8o5l8YZWlYzZcUPipxcV8q5tWdMwEbXmxfdtXqS' +
            'dWaPaVhZhtfveUdUVmaOXBlRw0o5n6ZSqagDbha3dhYRp2W5YDVBVob7P4f9uygLlkZSvTkZfzk+VabZqNm8lCVATPPyaCfpazfN' +
            'lHlnYikQhcmFLQk9YWRpZhjckSUZePtOi7f1r6akwQ3AqQmFhUoRfskXQ8dFk2RdRBaD0ANzdagQm+xPYJkZ2Stk9RuJitpWTcUT' +
            '1pcolnnMvblpj7fGpdepcxZWiXkrcsr3xJsDamj9kMlTUtd5UNdSgJgXs3nFjJWfpqijdSa9TDJ/g5U2d45EYtvZtZxnonnQXLa5' +
            'cHP0Udomh0YpehWbjAbqjrUzeunqu/pVqKsutBd2bPaRg+syiOeYX9IuePQ4YZtunzeGXmVOiiq7c+XBOdZKP1dOl0fWiSj7cTSc' +
            'n1fXkHcqYedityokutgEaQaj+ohcb7NxfKQkg3N0fblecTgFXpe2rATFgEn/wHuDa6eQjbpChLTewpU+gYfAhIq8aPkGKglNjvlB' +
            'sCcIpPlGgedel5ZaoCSC//xkQqXmetkzbuoQa3omP/l6XZgtickjhPiRfkopYSSlxobgaNiVb3cT0PtriRlHTbc+e5bEihs2zRY5' +
            'jINxsOi4tZk/XWU6aWkdrfj8q2ifltm9hAZefMUvoba1hXcClbkUxykiUMdjpymbZ0pMpHnZWRoy2YnTWwWNdCRieeosiMW5iFkh' +
            'Z3fTqqb/boa4eLYcpRZQudyXYxkxptejXpcNwGMBkWagZ+ZBldlGsoX8wyYtnym3mzZNrzfid9t4s2Z7mSfjczaGk/TeZJdjYIeB' +
            'jIl5nSj8rbf+i/fHhfb2rdXVRPvknMlSomiUtxm7otfpbZdXvSRLN0UBK7ZtkqkvgEWeg2v5dSE/XHsuirZ1sVrPZjOHYVllR3bG' +
            '1DfhdrmUPKivn+bcglh5j3ntZWrA4LaeVpTrvTeiafg3gOxjb+n3e6ljfZckc2WcaLkXT2Zqqma6eLcDkiivRjUncCoBZce2m/d5' +
            'hsiFj5pSspqdVreabNTWh9sdnigosmnjdnoR5Ta9vlfskdhBttqcxfgod5XOpLR8m+bAijYzkERMaBWIkAlZbWLgeLTSUFhjuYYj' +
            'YCQuZvahh+WSjBagVujQUWdjetb/xfwQqFczgSfMPqcH0KVH'
    },
    K2: {
        forma: [32, 32],
        grande: 1.423727,
        testo:
            'qrqFdHdogleogpU/jEsSiRhQgteXt6b2hwcKkZkzfCvqn/P1kXX0TehTPeYuJbjblGZR0rofW2f+a3rsZhYAo5gRe2TiqRnGZ0c8' +
            'yRmTcubhixXAi/XuRlPomiNXanTztXiCjlm8ebqIWWmnZzuxdFpncHnsntgyf2gwjErVRZlQpNXKd2nCd8nWbAaEoBVuaqjUn+NA' +
            'ZGgii+iQhvqhapfLZhk+uFt6j3jFU+cWd9eohed8oShFWxRnnKdaege6RfpOcqcX5DculsouUrffvPVqiPdeiPp3imvJncbRntPy' +
            'hIhyzbjSRhtIaFhul1lWKmYco2cIWbkXbtLWjWfOYvgbl7h6lvTHfZedY0VnXnjQuDRlZunnyHhoillOhshCcCrlahZbsMXNYXj0' +
            'mbqXa3tpifbZgMOBgAQui/e8ZttXU1bcbTqYiFohosfMdFqHubo1jAoWZta8m9eMpqiNc0W9W+oFcSrUdwcvnvaFn1oOY1UfajkL' +
            'qEjlgue7fAoWZ4VNYfb4TYjWfSOui8p3mhoQe4mPq3cTkViDjSWgcgg7khkaljUPfjf8KQernMnuqwldmAsDiJe4dDYJxUatd7hj' +
            'fMZ/fFjSogrBXsa0uBoYAAmZtbV6mLXyVqaxlkblYmkebQgUdeM8f5jNWuVMVOd1fBgxbXggt+j/nNeiUoomlLoRSiT/igbvZqOM' +
            'avYNYBY2GVpddRbVK3gGqkm/Xta8iKgRvkcljWgiiDNgXUTIagxtnRXZlce4Qznnl9ZPlZm8e6ulzAcOgwiuholTpgZZekdbaHbR' +
            'hnfEqoWAO8hlt7lcRrr4boSNkNnRh4kRmCgjV4YRSkjEdcNidzTWWja3lmalYHbSKcqWeZo/hKiWlXrTuAgXgxpQUHgwXVi/Y8ed' +
            'nZiJfqLaptdojsssbmLXkof1fcoJajyvP2nEqOpAcTdJXSjpeUt9XAoZg+W3uTQRhZgfSwgJ4JedtUj3eXjitDd7kyjwTNfge7eF' +
            'bRaopBmAkaeEkAddUWrNf0g0ZyY9e/enbMYGk9hxSDa0apioV1I/fiRfbIdhX6bUkGvfc2kUfLiFghcce2VLd7dEjHiBWnirfEpD' +
            'UkrJdrgxeTtwfYjGeHuFcje9moyYc+jpZCYxjpd0WEgbeQk1tSkCjXUTpTqLVXYTYpkkfdrwmRm1rhWbkKOsihUtSDtfcghSVVr7' +
            'kLrqO8akbMZSdjUYZcgJhLuIZyNCktkUWPY/gNvggglnf8cvVEZUt7jbUYUMmdrUnBgCzmmcrbjzrDn1Q2qFg9ddcKigL7cFlWc7' +
            'X7l1o2ewi2YKhIaht0l/h2YGUUUZlkfupCkzk7soZ+eolKuVYlfjT4WJhkegcGm1iglSbnkT0YjrTXUAZQVHWzU4fckMgAeAe5qe' +
            'XFoHecgOOYW6QnjnlSgPeYTY6vnhgebaYbakkxmicQhtnpbDdzfIpuRnXkJ1pFcKbMYpy0h0ZRaSe5i9XeYNdYg2Wpc+MCSRb1kC' +
            'rMeYaLilkvwMaNjKWYbCezVQUcaudneIhoZUcXtZbAhaq0Q8v0brfUpsfyU6YPPvnjkAL/XSrxf/cvfaXnfbjKW2NQbRxIlKXFdP' +
            'f6cejViNnJXjkfjIp3v/dzla4giLjEX2qEZDa/t5nif8thjkcEXBSvo9hMR9ilv/uQ2VWsbmfIYPkDe8XtVQj7edXHhMrncxuhYD' +
            'k8epkqoMnupPeojyp7biWgaPaQcvgnWRg9iLW8lOVhPHjhhrUtVykHmgoZuJhCkPlin3kZlYRdhVaoT8laqDhxmSjLdxfEjnoevB' +
            'TTmGmQfIuaaybVU2q+Wji8qzk3bVh4ofZ5WRqcphfkWbm5aqhmkNRPqkranol91mmPb7lgTvh9p5vwWQidU5d8QcdVqR0AfAaTiD' +
            'c2VweLbTihrye3tDb1TTrRUuh+e0bDogj2e4X4a1l4SbWHdAJmh7f6fee6X+TVgAqVgaiXh6Yim1WQfosYX4gIdJXbjsZzbcgJyZ' +
            'hh06i3YUXMzAi/qpn6ZMXpgCXehfdfp4WyogdOddsOp/d6VM'
    },
    V2: {
        forma: [32, 32],
        grande: 1.032506,
        testo:
            'hbdYoqXWX1ohYtO5WuX7mzgVRljzs6e6b2gQaOjublgxWcerlDkPZ9iAZeJRnbyCgsXGfPd4ixnbiUj3fmfMlQmMlsfRjpaBf+T8' +
            'amlLXijscmieaFlUc/b2qreleejosBXlWsgOendkRRb0k3d7iN3aXUWQVhqzW5M2P1fDncexf1lMZPhHRFsrO0mE4dlEhllOsYia' +
            'syefhgeUKvn60IeceCN0iuiObevs5pZwUHXvQYZNUctKfAwfOEhEZH6Gh1cohljrdzjTk6YglCpEfrYYdDrbgySJkeuCladYr7lB' +
            'Uug4pfnamQh8dyZ3gefqXZoBt3lcSWjzPCc5bZjohWaDbpgngeXaWuthQDLomiPUkRwskfc/Tsxujcilb9liSvXaskSTlRgZuImL' +
            'NOf9k8jMgWYZwIa1l7mNp/lyJnjePocWjPhRnaxqmLk2TNuyd8a1l9lDIm1anzWyuqbQqrRTBpuZxwGfufnvlUfDjjs/iPRsaAjE' +
            'qrbIv3mmn/TQhJ29TvjMfgheuMVpcEW5fEZomegciyg/0AshoDUrkUuAY4XooQhoxXMhgrc1U5cslQauk9jXdajSRUWfWoc5dcrU' +
            'e/UMkUkmWIhyX2cPm4Vff5nGhUflQjpte9geg6pJh8dekFRbjub4dir6UwWMkyfvqqfbf7f/fzdlfhl5WYfKjue9eDiZWGZXgUc1' +
            'bVsabiHWjEYRVfeci3n8vhgdm7dhORmtk1XZdLW4bvaVU7dgpQn3X3ZmVQuefMdat8YYnFnSh9rHXAuvmIX8RoyvtSYHtUmae/ZV' +
            'Ur0UaMTjwIZ2nodDS4mxTqibmXYbWtrb0wiUkHpQTjyAdeRcb1i9chocoHYRvOsimQi6nktjc9ZPfrSmN3yaZNZCuMgJnGpGR0hQ' +
            'ondSiVcplmaMeIU/oPnTf/hHrsaZjAX/drbuRCbTd4mKaQUDjqYKyMu+VjW4TvMDlbc4sOT/qQ/phklaZYYpkVrJaObYRmfHgzwg' +
            'bKgmZhh+nFc8nrwQbSd9LDb1h1XfcjT4bAUrWRWicMgFk+V/MfvmdOSroQbqgCSyqav4Q5wq3GQDsEfJK3Nru0d2Xl+9rdo003Vt' +
            'KaXENOcDTbWarjhNe8WdkQqJcsaPd2XQhox4tcT/fojokthDBza9ZG2cgkjJX1uAktKikAXSYVoOueZihKgAxIvgjAM4rccJndXU' +
            'kjirqofnpgr4pCY3cclxqAfuZFg1eAXjKRd5lxg3WfV9pcm9ocfUlLegW+dSWUadmblffllOXRgRocudO4q2iskVWXSdmcj1tORi' +
            'ephUgJTyfZng0AdMyYd8G3fkVKZUfhem//V1fNojkISKo6nIYBXVn0kFvFphekmLhEsflnhMMObmceiQZ2ZKkEY1yhbPZDcsbLSK' +
            'qomwkWnukqnblDszfLj5XCXmjhboNolJsIbgmctylvipXgtBiORKkhYHe5tscMhMllpEYceUQ5aBswsCiYlQtPrhtAwtskUXWgoT' +
            'iEXMULpikwkBmLR9fTezmDcnd+wnhdeUQzgRfGmIXOgFehTijsX8nuV+cM2jV0OcgLoifoapcGehm7XUglnRixcodlj4UwmIkFaY' +
            'eoZFdOoydToRoUimmLoKuWiTclSwhEjGsui1vJgPtObQjzZZY7lRfyhVUWnAntcBZ2tNi+zXlkZ9aPitxOqkaFbRZQbcaXkUd2fz' +
            'mgcQs5XqWfgdgpiKpMwzSkwNi1RHyTl3Qpds+bcbsJbJfb4UpDmXqfh9UvhnnEmQ9iUspi16Ome9f6oEp1hKKPSykYlXfIgteXNT' +
            'd5cFYtcWWSVUhBg3fQkucOeSpiedWhP8iSreYTpetoO5kOfKe4b7mzkkYDhBbrgAtcbngHnmh+hBZQeRjtY3fYp3ZQevqX14XpiX' +
            'WzaCf8nyhmiQYUbVcak2SgmFwgVyg6dymogfhWcNuH4ASWJQjIhHvXjAqjIKT9RVRpiHgwSknZyjjG6csXk2nzjilnsMZEkcGnec' +
            'kaWdPKLslxgHxyxiqIeQvv4PV5pRGFaKrFxkzji0Q6arpuZn'
    },
    O2: {
        forma: [32, 32],
        grande: 1.006866,
        testo:
            'q6iYm6afbEbrZpZurEgLjofAbFiKbUnBVJaogdg7ZKkmfajCe8sZi8fzq2pfaqU5YIUeeHyWcwQdpguaV3VeeqkpX2dHc3Qal6rk' +
            'cxp7WJ0dW7k5fFjVSQXubRuOeGMYcnozXwludInpqbkfWGagdUmdg1lolAWppZmQibhqewmjmGaSdVbHeWpfVejhnWnjlDfCfqjO' +
            'tfPPmgfCamcAUde2bycHmhe8kpg7ZJoLSvujuMhlUIdCmnZpc2lynGbIbIdetk5ydFTiazl6egdjqNVEZyaulShZeuskiUWdk+eB' +
            'osiokWtgUimXhnVBXHnIp/h1b6ati2j3kOUwjpUsWdkkfYlTf4mucgehbNfrS1j4a8cOc/caqAdUbmshfZUQcUS/lPreioc4cCl9' +
            'p1WmTagCsfhA1LrjSQhqYZf7dHUIcxNaoWbtivnQUJNXeejyd6griEpSpWbtWqfEc6dwnJeDoCWdr2xKgDfEk6VDpCWDpjVacqej' +
            'hLk4cEI/cUvYb4XzbjQryVPwqffGknuvZAXHmZc/v6xOkBSBeco0gwYkmqe1U8O8lKbsf+VjgPg5c5ldmLr7tTRTkGhsq3bFdfY1' +
            'kfc6q+mkT+ihXBTFOQcPw9iohzjDmQlin6YMcFtpeSsShclEepvKqjiqsRXxgvWvjHtKood4YxfkbaTxeoV3g2XKrMYtnCrwT2et' +
            'YqoUnQkIvqXxfWhArGhIj6b0sYcBxJsZdZadlNgujwnYvXZsmgfAy3j2dcfzcouGfnHIn3a4giw0b6TrSZe/bNU7f6j0ekW9aZgQ' +
            'gyode6jEddlQkjlVmhp9Z6YebRgHYpYaWdUmUweLqImYXXcXkWoUbNjHUoaQWfrrPuVdjmU8RaYpeCZUb0bpeGdOmoPpcdw9lOiH' +
            'ayWmVUnFjZWJZcZ2SKp6eIrdgjVolEjib0prf2oDTohFVJeycIjFVzqrm0pGtLmNseYSV2XpWCd5amcWi1ULkOfBemc9u+lbivpt' +
            'khmVhCmscVsggBbPeWklh3XrbaTPe1YbOidklNocaNi8bNaUVsjGsybOhTmHYbvChah9BwjQbMfDfFdaWXo3gaRBdPaRcLredLZ3' +
            'oKk8cCSBVQl6ZGiRoGaqfetcX5dbMRpNdkkWjFgWfzm6hhkrZ+iMi+hljjr4WvRVgxhsh0ceY4IuZ7bm1yaDhCwXWzmkgFjBRIiP' +
            'X7nBmBnhVIZXjZoixanBjtgKbMWuGkLFTufuWtfHlrPceNrWiJeHj6l3evhhfqevQxnDiFYChcU4n+rjdxfujbe1u1Xbspf9tgnp' +
            'czYecpeqY8izauakdmYlPijHpyk4jZePnUXPorjiY/csgSYdeQgYRIlIVsgenirQaMRTQMVYd9rAOBWlcei5iHYsJVoYfHpTmAZR' +
            'nAVQfaqbiLVyabeTtbkHimXpoDb9iFyVqEdYWEpIdVa1ipZ/eObWtBa9qgVfhITWg3f4a5UWRzjPdggkm+nxjHpRf4kzyOgobEkF' +
            'aMWyiRWwmWQ1nSc6pci9odZLWMgEtBkceenfX3cUYPewZfeEepmzdBpXkUbURHdsdOXGfFg+gKaXlwdbbVmHdVghiThelne0dxq3' +
            '06oftLfTWyPQWIQUiPQ/Oshhm2W0iffVfhprWkntTRsVYiuCQdp6iedHf5m+m1b7a8RXc2mkW8Vpd/q9cQpzUcXKUJWftIdXj2ko' +
            'VqtlprhRPEg6Sfdfe/lYcWV6i1nNXoyDjcbFoqeavkfXZyfNhTSKhknOnRUxsakldiSTjkjexVkFdHi9fZwzbNc/nJsTi2NZObgi' +
            'o3qNh9e5a+RVVx//r5gsbbj3dPbRkSlxauijh5PEocPdaza5SughgLRYa2aSeseutZY4x8ngWmcvcahq0JhnvhbuyNmSimuup0m0' +
            'jgbnm/R7ewgtPjkpp8Plpbo8n8GBajkUtwaTtCxsepQ5fbomdUjLgGVjdrkbqdZ7VtmFkngruTVdiZrUgIW/uz08l6oaTDu/XaZx' +
            'itPpkEaVgwwKa0YKa3r4iSWRbki+i5jJs8ygbYn5jipwaJhW'
    },
    U: {
        forma: [32, 10],
        grande: 0.503985,
        testo:
            'tFTbxWxdpUkF//w3rSpjuBZXqPWvcAUWtjWdnTbSTiogu7IBb5oKaMUEVfNDeDmPrGX4nmZXXzqOcZ2vjqswa6jJdIllj2RybQp6' +
            'pIjVRJXdeOKtt3jfyGhEVbitaxPCm6cOkJRkrrkIZXhUOIZIeheHWBcUeIaSiOepWXM00r3Oh+t7R9j5iqorjngnX7vrgyc2pIX+' +
            'nrnkqNZeRtY+Ueq5phYzsXngcPrOpdbgsQlLmzh6qelAtlkgsUb6o0c4T3YDfukFeZYcp/e8xDYrh3cflRkZfVhc7Obbg1RqeLeS' +
            'xncBrGmnetXJSSXTTMTSYEk2fBaEXCgMVOQ9ozUQZhokjtevbJXwY1qFm/wtOgjrfqlNZcb/Z/rBhRcHRHWprCrEm1n0grmMjejt' +
            'bUYlyWvdqyYpIge2oEPeWLlTj4oqaGeyhLb3drpUUG3kvwwLRffrnsZrYpowjQt8pod7geuch8Xpmnv/q/lHlgQ2vmgOXktgdFP3' +
            'lqXztKiLmllsogmvicpXVtiabwZcdkuDi7KGd1hdsJZLkWP7pkcgeGbHkpoEozqzdyYbZWxykMmLugmuVTmNnsovddpurorFoIn2' +
            'dyoThRiNm/VkpsWHqkbUuIV5rXuQemi6mWVV37we'
    }
};
