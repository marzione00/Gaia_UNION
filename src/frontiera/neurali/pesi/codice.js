/** Un codificatore 64-40-2 e un disegnatore 2-40-64, addestrati insieme sulle cifre.
 * Scritto da tools/neurali/addestra.py: non si modifica a mano. */
export default {
    A1: {
        forma: [64, 40],
        grande: 2.050138,
        testo:
            'eHc5fag+iqgQeteKhwj0godHdwjvgeb8fzdRehe2eVhSf2eng9h8cJfZdtfmc+gDf6fSdjfEdcc0ghdZc8oEctqtavg3bkZjasgD' +
            'jidgemfZikc0kddZjKhXlVl0d9dMj2WDeaemcPdXiEbtdfiMinXohDeEbYXdhIgtkegVbafTXYbzeAdrfUl+atg6g4exbLchfLgZ' +
            'eGj5eufIeTiujOWZhiZUdAdVbdZFoQdZcchRZ2kRk1cSg8dtd7c+eAhLiEk2h2hokUh9fol3izdze1f0gjjDdFjSemdEg0dicDfd' +
            'gBaUbWe2mDgIf3b0cnitiigyh4ePe9gvfEfRfCl9j9fRlFh8WDfwbiiObvf5jymKeyZZdzmTdWdSe4gijzgOd1mVgcgsiPbNacj5' +
            'bigzhcdticewlFkGgqeIlWnhlFcClGg1dyjJe6b9x8gPhndqe/hJVBUPgrX+e/nZddm+lkYwiVdxX4XfdNrohgbjcaUgofeOf1ac' +
            'cFgcl3WZdQiVf/b4ktiakdf0Z5azc0fFfFbcVZjGhwlQcerJmeZ1gpfYendWaMkwdBYAlRTfmZhho2X5ePfoYkXyVzhoflVVf0l4' +
            'ZkdkdsWxcRa7eJcSqHzOewcqjQXSgAZEeTfdX8hoPMzq3BSQ1F2dpKs60WCNu/NUm8TUL9Ro1vhEcqSBhQMQaAAAi0OKS/dc4H9J' +
            'x1I+48ZhqpOX7DgNUJPreWcjdzhMchi3cyadZBbfhOh/aYgJeVYug0YihnjmdLhlaJWLb8Ygo9facCgegYfBbVbOlKYliocBeEfZ' +
            'jBeUb7m7hei4fcfOgrfximmhjoeRaCksfsgMcgluifjce5eZcBe3Y2d+d0cCdNbGfha1j7hceYgWb9pdikkFkti2iZdKi4gfjhhh' +
            'iAfKgVYyfUeyfJhzjsc/etiAhuoFivjyZ5hqleklhLa2iykHhekgisbSgbe/lqjZg2iwfHh1jMe3lPbAdNfhmFkolQeucViWfmbz' +
            'aUcOhZcihIiOdbfkj1hgf4fkm4dNhwenaobHmpiiiCa5didqd6jQbceRi5dhf7kdn/hpmqfBUmnIcbfxlifwepgde0dWchb5hvc3' +
            'fJcmenoNnZeFcSdse/cKa+ckcKevWaf6e/fzdna5bAf6cci3icmdhhpPgjbbg0jGjCZFgdWfkZZ8htmMc9leXgiurvYycOfPhRcG' +
            'hrfjc3dQipedkjc2hudTiTaYibZoPempjJb0h7fZfAa1xbe6cTbsgWg1pzyqeUg2llYSani9qWdhbZuhiyRnUWmCXreqXRYcVsla' +
            'iNesea2Iy8oYZyrngIlCi6sFriqnZodwnRlWHfSTUktpWXhzVBrIW/g4ltpwcTbRcGoAfWgUhPfgY0YPh2fNkffSlGeGarfuijcx' +
            'dPcZvKeledkql1XPZqbFhbbKdCYdgEjZiGegQ2iKhthTiLkUhLdznffIhQfLcSonh+gbewfNc2pJhokahNhTrijQdcjBcHXUhKdc' +
            'e8e/dFlVfzmOc/cNdkgyg1hEg6ekgKeki6cmg6bNlTd8c+ekgUY2YpfVb2dKclcKiui0fkqwcpk0mPmTc3hxmBiGeFnRkUeGh+h0' +
            'qfoelBoLbckghghah2q8hkddfzhuoAiuiOdGkUY1dcj2iIh3gri6kRgzeVjff2bLndbUpJmpZ+d2hFqBc8bQeXhminkKZKjTmScn' +
            'bVfhtBepfuhQdWkYYvcdmojBimcdXXZWh9fyjdgagTiriNmsgWbvdgeCm0hnUASwZtiIhEYUgGhTfhZXetb3i7ildFomk3bHhRdJ' +
            'hKgWg8a5h6Y2gLkmisjji/iLXsbggCYQiTb2d/gFf3fzWwidfLmDgUiOkqfnfDbzoFVsO3jtjjcAisl5gTcUpOolfFcNaNq7jEpl' +
            'bKnSdweEX6nMm6eWlDnUfXelgLg+gujRiaeteTiEedgehMifhTjefBhqejghgYd6aAiVg8gbedfUhKgJizgXeLhhengmb2fRhYej' +
            'eqivcemMiiebkCemcUgKeplEi2UyXBkrm8jDkfiLjDe1wkgEffoYY7bEara7gqiNYNlEbrkUifbHeBdvfMf4bwj/bDcZn2f8efhi' +
            'ZSkuetY9Zjbihfrbctp/k6ctu+iybrgUizf7oOdwdtmcequOZWhde8hBb/ivjPe/jsh4fFbIkwhkfCgWacfnc9hLjiaRhbmDh4cN' +
            'hCiFe/b8gAbfkNd3gIecdmeadhpcpGiliEheablMg7nomMh7d+h4bJgkkidLf5cnkhfnh7cZiIiRfSdLgQhme3fshsfdhXcfbplf' +
            'dpfRlkfqmsapiZjJX6i8dNhYhDfeh4c5jxkGiXiudbftf/ddmYaqicbsbaednndKVXiKjwh4lFjAe/dvhkhYh0h5gceJafc3fWhU' +
            'dyT0bVifkdajcIgOhTl6hQalhciVahs5oTcyemj6kddqbNgAVlaNf5r7bfipfbhTa4iuYXgtlEg9psiVapoopDXOpFj3eTkKm/X7' +
            'jzcvV9ekb2ceqZhhaJk4n6ZxaFakbOU7pzilk9Z3dRfWkph+gXWub2kVnDVGfDgQg4c2cngef7bccMeUgxghiVitlbcyf9iedNc3' +
            'ggiii5cBdTf1e3gygXkEf6gegPildig8eUc2iwhRi5jTg7jRhuXvncgQjAh7hEhtdbeKaii1lBjYb4lgjwZ1iAjwgdltezgafYde' +
            'hRo9e8jSW5hleAfDgsa/ebmihtgsjRd2grfgjHeBeEfUfiVUU0cijckWgghQfSemkEhJeXdWZ9fmbOiogbimkigfbXdtbNb7f2cc' +
            'ane8o8iAfYdqlChCfflSfUfec+Y9ZHXxjgete4gvfVmYYrZXljYMg+fel5ozjmkNl0kohocLiHd+cPglcelApuo0hKelgUhJeXfX' +
            'dUiAhoeFhmd8jekocAcHjbile3ffkSd/a5VbjjkChBbOmQc7iRd9juZtaHdnZjiUiAiNeGhmg0bqdyiRczhnhnfggLaEjNe9dypq' +
            'hPdfcuj6cZhZibkBacYeZ2tpgugWdigOgcfFatcZbSdHcOj+gVdCZJhEoNciaIZlYvpNZPpJqBmLXVhdiYbsbbgchTaFgEiSjNjK' +
            'h+rcnVjTT4WKeykcjoeieXiGb8fyejfldxhsfweihHfzeteihvdufZfSgpfdk9b0hTf1igcHiwcrhhhGf+eLd/gIeJbVbrhxh1hH' +
            'gBgzhFggeEeNdPgSdnfkjBfDiNjmbrcmhDeThNhnewh5kDiNd7foeujpfieXgGhMfHgQgAhviSgpe7g+gajiiOjOZ5gHiWgjfUks' +
            'oahCfNqYj3lldFUvlKkXfOfPbiiJjJkfkShygxiUhhhKlti5ZMiZl+iYexl8iBgAeYe2hIg9mybWlHpUhAgfe6anaBaGc7bQkQgK' +
            'dlfCiXnOjUkIe9ixhilfi8bztJedY3nEg+fTlFn3e4dIhyada4iZoGgqhSr7fshMeqbOdugZhTS3kJcIYIocWzkOfDhHfUgTrSuB' +
            'fKdtv0auZ7eyhjdYjghafHlYhpgud8cYoJi4gReXeVhtk3aNf1gyjFpQZjd7jOjRgXcijhnEdYhzgCtccUYHjUfjh2dFmlfid2io' +
            'kzi5cqePhElIhFeSdokCbhdYiWctf3Wvhkjph3geracfjvlbabfCdvjofORVfmomV0lidyiFgpf5mef3kyiXkgjQiqewbqS8n5hX' +
            'Z9lHgFm2gdbXY1dciKozljeobbtVgSYCoyZbeaXeeHp/pekPclluhAfsWLdTl2dOeifgaylGf3byauergPhpg+fZjvh9U4eIcjlf' +
            'i+jgiUiIfdi0jMbiXtU8VXm/ZnqGhaldSaa4iggYhHfJd6fscBg8iwcpebizg3fOjXcDfVgNfPh3cDgGeIizicePdZf4d9epg/e5' +
            'kPgIewdWewilhRjVjDhSjkmwjja1g1agfHbuiOuEgEsGtJkiiqcXieVEfId4i8gqtzqfiyhhgoSVdAjxf6X1lMW3q2t3kYdVfvpC' +
            'nacfbJh/k9gBdfhwlGgPjod7dkhfd2e2hwaMcJfqgckhj2iwj8jlgbYtmwfKhQdnbAjhiZlqiNdajqoIjRhgZ6cKeqc9ehe6jBm9' +
            'hTjgd1euedfakybwkYimgMfDddhYn4f1YBZylbfqjcfyj0cRjWl7gAeylDfEhsmKbngGdWXzk9fGbNemdYfHczdscZfFXpqCefc1' +
            'docwkzfdftj1aniDZcoOdXfthweueujJfVc6jMjhqVlWk9c6jukCfkYqb/p4a6fccfgasTb1Y8edbnblkNgKmFo/a0hXaye2fOXA' +
            'leinlSeiiYqSbeeOiUgtqZf9okdDiylYkydNfleifCe0g/cMloZCZneJdIgXl1dRh3gPm0g6lOhEeplze4gonMcqeUkaeujJgmbB' +
            'iumYi6c5k9bCmzgpf1oYdkcll4m9pGi/cvnulQTjdtiCinpUrciOcAXvbTlXi5fcl3ekvXk3lHbSZxZmdAejiVdYdpdBdgkchSiR' +
            'bXaPdPieixbQbzhhgjhAhidjgQfRi4fNbci9kQiQfKdriVerhLhzfnbKhIdiXwpyfCl6aoZjfqamaFgDhJl3exfSg0kocegjhHi0' +
            'mgbelHkFbtaTcLczdje7dyjSh7gTfqh8lhhwgNkEfzoMc0gQeDgyeOeCeqmYitfrjbdvaHdTdvXbklfAgXlpYfccZmcmarYvgBaL' +
            'g0eUWKWBiJeRg6dQYQePdTc2cneLh0Z0d/W9fMh/eGhNgugNdUmqcrgqb5g7exfKeagmewivfyZUgzejiZePgAfwdWj5eEZucAiB' +
            'mWezn3lXkNedcHg9fmcrd1iwjflnkVeBf4qrg8irfucdlrivhPkHg5kQnyhgi5jSrDdMeskBfniFbeiKuVgElii1jJlDjpbEgmt5' +
            'jiZQlncFnoexXEhHf8cTmZbUoAqgl2m1e8fTdjcngQfoh3d2b/tObrd1bFgCiplomHhHcsfcfFeiljkQd3algmi9jYcSSCipkHZM' +
            'dGc1oQhAtTt/lzkGd6r9epkVmWeYaAlZgnhai6VFeImPy1bWiNbspSbZfgjPcQe9XhgzvnfOYmnDjCfyccljfaeQovjcfvgJfEl0' +
            'e4giqUXDlub0c+c0nuXF'
    },
    a1: {
        forma: [40],
        grande: 0.152835,
        testo: 'or3iuhtfZnSL5JRPsimxcmr1fwO2NsaVgr//TAl46MjH4gnbhOm9WCVujmyokopWqJWKbTrigLd6Y+Kh'
    },
    M: {
        forma: [40, 2],
        grande: 0.581148,
        testo:
            'CxfdurWDoMR/TZXxkOWopcfS//W2i1XlosdpEseCnTlfVkThlnoEQ9YtJUQ2Xryqo8TIU/34cLUreyxbil1hKyaIWHvgNIjjYNVY' +
            'UnbbQ+uQfrw6z2v7w8kQgvbFSTzhx9XZmxxRetNANfsgopkNght8cH2vacud'
    },
    m: {
        forma: [2],
        grande: 0.01831,
        testo: '//Bz'
    },
    D1: {
        forma: [2, 40],
        grande: 4.394194,
        testo:
            'UzIms0dRtpdRmEqLbOgjECvIf9mGfjg9Vll7fgYue2AAf8fXt4lwaAb4xON6eBm2kEE9sfdWLUi0a+kVTUrTsDZHPcd6fZXGrKln' +
            'bYfLfrdQfbf4XweMAwcXJNhvg5nhZyQ5NYYgpxkikInBgmkWgYkTeohOhVmu'
    },
    d1: {
        forma: [40],
        grande: 2.566961,
        testo: 'mTpCkZNoZ10OsIt3AARJxZFUsKVGr4t+5fuNl9T7Wrpsudm8ul9dwcXwFUVlINHWWCwyqbutZsVQsSB0'
    },
    D2: {
        forma: [40, 64],
        grande: 1.697789,
        testo:
            'ZFe+pVgkiekwhWhNZOaQiAYegpjQi3e4eZZrcpgSt4fIg9ddjAkUhfmdqAhxd5b0ayoyoNqZjjeAXla1crlHgmfVXEe2bAeHcTf6' +
            'oXZLXwg4VfeChNiKtcO5WQZwcNX+bTVDM8X9hfg7b1YObtODJceiiHXMXfX7eWP6XSnqgPdTUfafb/cGmabflGocYmc0a7jQl+aW' +
            'zitzjGaleEqhmykx2Mo1m9gveIbFULgTZ2eHphq+chVwMoQQjWun6D51gpYouerLkloMfGi7fXjZsQfkbTmnbYeed2jAepQsS2W/' +
            'YZgCcKftjEUULfPfgOeghdmSjIdCgBUBd9d5hLjTkVbuWBXRsmeigugyvypkZLnRl0fkiDbqvApJk/g7kMeijxoWslmhgmMaQak1' +
            'kFtCiUgri3IhLRjsjMfXZWaSkhAbV9jkfLbWXuVYbERPZ7qtl4eQgNf8g5kSh5nrkSgqeyutZLZFuTgyhSb9gYnWfBdeyWiLk8q4' +
            'vTmBhZlFtDfhhig+rqsIcyg0qZuwiXpj3zmHcSk1lFeXiYrq1ee2Q3oaoufhiEmfhSfjZce0Raj0g9VROYTfTxLkQ4gOg3UyZTUz' +
            'lINKV9nWd9jcf0p+ogZimWwBiujtqR7qfxdMwnxuY6bYh+mAl2YrWhSSb5dYmdd0j5nKbza0YiasixfDgEjkeTbPakYnfadZkBlu' +
            'jFUCZedjfLlViwk9iqa5YogUhkiUhri4afVsQhWif0lWhninbzdfXNXyhHmVhrbbZIYLV6e1gTa4Z+YXdkanW1VcaPnumZXOf8e6' +
            'X5iygRp1jGczalaDYRe6nhhLhJhUTIe+biennexfkFnad+X0eTWas3u2jXijdugGaHbjfkhqomjydRffcMc3eaVhd1jjeNeQZHd1' +
            'ZKZadrfnhZadbsdGZ6aza0gskofgdMhTkUgDjckOlekPaGg2kOV3cXavWKf2dDhqYHXlmAXVRQW0e/nKh0hjxwkqTWd+ZocvdUe6' +
            'rdbXYatQddcHWdaLaJkDqp22j/f4c2ekmNdEaAf5lueYgMejiMshgdfhiib3YxdFm/mZr+jomAekUvUOTca4koo1pLhCdWVPSqTW' +
            'Xyjxmauwwml9lvjCZqkUiNkZtghVhGcWWbf1lTlbdXaFccdqfjkspDqsg0adfjiNeon3pndJgKgqfgfYgNrWn/fKgahLcwYzn5n4' +
            'mtlVnNeoU6acjlrUqxrSbuZObCcbi6sUtAs5sBkFiriIc+gSr8qJlre4hlhPdYnukQjqgCVCbhepgYolfxfYQ8geawYOkDgFeePn' +
            'MGp1hWmTkpbcbjVAavshshjeaEYUdKcUkdragHZ6Yrd8caX0oWpte+XdYWcVe8YPncb7eCdxoxehaXi9gEnzlEhTsseQgXdyLkeW' +
            'wkkJjZdDktfxh3lyiDgse+qknce9p4fgd0rVj1ntfUdLdwTIoCrIuylLjER6gsbPndu6ojiDczaxiTfsjav3p2hrjlWZcicKQIgf' +
            'c6hXndZQhlgzLZUdaYmhjnazjqZaSUagZHkIZla9cwq4lhaOaIZTbIizmOiVrZm9aBcdYYfha5h5o3ijioW6VjUzdmfim7igmDYZ' +
            'V+behHfGfcmajZcBXYXNgRhxdRgsd1TxZTgNefgti7ike2aXVTcDhVlch0bqcNb+kMkCbieFb8iUpvtBqTcOXMgvfQjJmCiDkZat' +
            'YqdrdUf7cujKlBb4fUa2gIi7p7iimMjtjEdJfZl8nKoFk4hndVhbaPdzmLh2rFduY7hLWOe0h4kyphiUVmXqc6hNiDjzUzgNfSsa' +
            'nxdYWIRGXpffkkfcmoiMdaVYVeb2fidkmifueiXlT3VYfogXgYm2pJXeYFktdEhugDgRdpV3YwfAn1g1dEeLf+YAUJbxlQjsgbiy' +
            'cKa3YleRl3i3kPdHcSZXYabXcnoSmYdbc7a5dwgZgPltgNiAfFYYU3ZsZEdwnpdViYWlXWXMeUjLhNipkFc2XZaSe8hFfrlgdwTg' +
            'aEc4ZEcPg1jubHYZYPZFhhj9iodsbKaARXbFhTkNhuckYXZMY3eAm6nFiJd+SSVof0mftDibZajWN4bybrpRh+VggzZAYWafcxhk' +
            'gGZoiKXBVjYwdQlZiPVthud6raZzY9lcelieZmZQeoeKc4dqtun/Wvbqc+efc2bvpskZU7a3XGcQa4c+ckUDbQaDghg4asbyfIn7' +
            'rwZdigbMaNk6hujcaxb9kPfdfAnCjHb/kAgrWwcXYpdhkHmwrpf7UOczbnccibsFrNo1T5WjW/cIYAo+tBlqc/i3WgiJeZWRhYew' +
            'hJojYwcjZ6K1m3qzrdUAZEhZVecHwux70GdifvhQgIqWsAycmBe4aUfwfKyjk2swXDeOewZYYdXbZfh7aMdKgTebV1SGi+qifWai' +
            'ZdjaXGVYkZkAafgrebecZbO/h9lXSpjTzdy3hvhiZTehgQmzzIscogTBVUTrhlo3sYtwaza0geXxgovL0XcpX5XehJT6Y4tdrhba' +
            'CQMyRWXVXcxhv5cwGzVRczYpmz0xsqlUjxfwheh24Rq3qw1IhQy3vlsVyerYlQlvdMkapktuYiZRi+ZGZRbYgV//lhd2lSOtRYcU' +
            'pQ3SfehRmaOdBQTrluhigzhYkbdVaDd6p0j4immeiMkFxWgmrXlbZrfFlCoKurfplIpeLUipfrjmd1hflNbjWxoRj2iCkuhueVYw' +
            'YjdvgGgHj2hlaMnWkMgkeAa4gYb3chnthOdNcaYDdyhhUQd3bdk1faTYqKoyc5a+Vqgzg9RNtxdsLJf1m0hzcLrEmAmKYfwBruhZ' +
            'gBpyhqlVnayJmjffXMelg4o7osiMg6U6XzclgIlQmHh0inVqXEW3eVfkfrk9bjT0T6XJZmfqeUnnfITySJZrcCYLkLiIgLTpPhd+' +
            'bVkRgvhTX2WeSWVzl7kDbdd8cLNUSdb/fQpRqCcDZuVUbXe9iGSqiAkUlsh3c8nufffdfZsTpBmMc6geoGonk3luuLefhajQoQn0' +
            'hgkjaQflbljBgDYeTwjPkEficPflcATIdDg9qYhifGj1eIZWcHlWggc2gYgJkgYZkPpnZFUDh+cYXsXecpg0b3Yhc3cQW6g9bnSJ' +
            'gpgkd7frf0kTjEVvi0W4gOfogbbodAlbXRe+d6d2cddkrtemVGggeOowrKqGtucrTuc4dXbNdoeycMevl1iaf+hmWDXUc2lxq3qA' +
            'eDcRhWl/aNe6r9kTczl9fxr+TkXvdza1cQjoe/WJYsPaavblfYp/mqVviEMFTDctfPgyc6qL0JeXZzddiIhATLaYkWcSufdJjzib' +
            'etn+XcYQ4vbFZxamhylaXyiirEdMcmeDnWVhpU1ypjXujokkfRTvgjoshUambbjAazc0ghcbj1YseYgjjowah7ftd4ewaDVua5j2' +
            'fYXVevaad/W+Q0Wgf1fCg/b2dKh/ZoVBcNjVU0iQdwg9k2Z5kAfza+cnksprgOquapHkM2fEk+g1b6tFnNVxPzgnivYISantq7aj' +
            'WMcyhhLDeXjhlfeiiTrUrMbnXAf4hyotoSllorh4d51MYlZhk5r9r0h/jEqfUyf+rCsQpMnNg+aji5pSm0ssh5lDbJdLmpiaNQks' +
            'iGbXa7fZYqo2WsoRnJc8YlbshIsrqtlGiEp0Ywd0qF2ZjBktjIdKbjgjjSrpgpjpgyb2TCdrhPh+XVkil0aTUKdKlpiWZ3gec2iR' +
            'XkdljAZZcFhpiSYyg6iHfgsVn1oklheGksiGmLpPkojQk6pEqGbzeNpbsKljl8rgjeTtfXofqJkqislQPXSJnesIjMjlnkZ3KUST' +
            'nViMeMi0iMRzU0jGnnXbZorVmncwcYiJWGUxcRvvrcnXd/aBa3Z1fbnGqdlsZoe/cSeDjQkekwg6dJX8m3dMjejjienLdZdJdfWF' +
            'cMs5k8oZdxjJjjYdkDo1vXm+i8fbh4e5insOopoJg7bAc2hBm0smgzkVclaCbEbPh/lvhbfvYMXPhchYr8thpGfuTPh6m7hcwOqN' +
            'ngc8hZssedfFsJlYo9bBd2nBhkiqjKoXm4XBaPadgpinY6lbl+WYXzZVqUgaetqfjIf/XAduj/j7mjuVoMmla+dMnKpVknj0kBiM' +
            'aJckfGmDqcwBhlYcdXeLcZnWlciphvZkcBe9fVhHhFhRjfdqd3jydihAeCkJpCb2lkfBk7deaYg0jackjrd1cUgyiwqrjGdjcIi2' +
            'dOkajHkWoEk9dvi3d5YZjoljeAhUfCYthmekeBgHaXe2m+eWkQdHSfZKfTaccqfmaoawWaZAe+SseEcKaDdQTSeNezZVv+hvbPft' +
            'fDeieuh5zssRU5olmMdSmRhmuSgMW7uAzdj8fBcGlFT+dqv8sOiddScnYBfWcja2WHcOdhd5TKgXkudHQifHfzTAWpvfm5j3Umg3' +
            'dQZhket7fpcTdjcochhBunrwiIgmm3gZfomJtIsKWDY/n+ePYhoyliddX+kuhEbwbYpAavb6q9lbc7b3f+YoXzexpDrqkQU6bsdD' +
            'iDkwdIsTwKg9Y7dCrkhEZlqdtpiXd5gijajtllgUQDhGZ2ZDMUGhjHnya7ankjY6NbKdmylEjCbTa/fza+Uyq1jafNkKdVVqVzpz' +
            'm2fcknmFfDe9pfbpYDpbo9d+iiqioxfEdLipsVhdkAwhpYb1Talns+gsdfuAgXbMdosRX8fokTZXP6cyewdxYpgPe9elSRUNZgbU' +
            'SWkShKd6bJT9iEq+aup9bOi2r1k4X9e0i3mPqZlNeyVTcXn7t73Fl4cyZ3fehKd1n6rGiYZid0kpe2hSfxjHm4bEkefritfgZ1kP' +
            'ppfPiZdSikfgfRnknjc9fmcVgDkanmrul3cie0c6h7eHg7gOnylTe7d9X0hGknq/WGddmbiga8fiaEURY1lJmUlxfSdsbnYUZlpH' +
            'q+lQiRgujacravjEioeKcOaLUrZKcYe1UhemY2bWZjaoZsgFgSdXoGhcc1cebxdHfzjls4m1eyaHZEa9dEqGnMfwiYiSizm2dZft' +
            'eFdDoNlgoDngcrYjgrcxmwoRlunAbelmeeY3fKpcnDZugeecYuXrXFlmpre9acdXflZ+fTjCkXj6ZqaBeHfUf8nkmYrCkGYnemkh' +
            'kUl6mboKhwUahKksifn6'
    },
    d2: {
        forma: [64],
        grande: 1.445563,
        testo:
            'BMDWHXRqWHL8HPC7B4DaQtRrQcNANfCTCcAlKEMFJKQ+PkCrBPBCNhKELfUcPFCoDHD0PbGZJkUZIDCZDME+J+OVK/NfB8CkD9Ds' +
            'L2MWOGIZA+CrCzDkK5S8RYGTCCAA'
    }
};
