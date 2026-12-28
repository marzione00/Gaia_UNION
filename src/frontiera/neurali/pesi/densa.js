/** Una rete densa che ha visto le cifre soltanto al centro di un foglio di 12 per 12.
 * Scritto da tools/neurali/addestra.py: non si modifica a mano. */
export default {
    W1: {
        forma: [144, 24],
        grande: 1.115554,
        testo:
            'gOdqgIbRj9kBgjh7gViVjxcRc/gTiPh9hwbUcqcAjDfYiKh9dgj8mYZ8aObujMcMkHhTgHfofwkPdIfBhFlPeVdoeakMfyjWZykC' +
            'iXbXf4kQfqkBoWiiegcgfugsfafkigb8a8cikrgHk3iKehhZhxbSbBlJgzibegdNjfgreTe8dOfOlMdSkVhlg7dVcuh3c/cacZa1' +
            'dBgldgjFisk+gecHkAZ1ipbDiHbZjyfNfAkqlHiJaTdQjXk1gufsg8eUcKiDgRiai6amh/hUizcMg/ehfCfpf+eedNh3d6kGgmjV' +
            'cThIdrdgfgeAg7iAhXfGcUcqegZhk2flfEifhoizevgIfccdk9hxY+hAcbh6epePcsg/gliOllizjjdEeqljfGcbjtmGhmc1iKZq' +
            'iOg/jncUg0gKaiaXduhXgIjdgUjBg0iNfjkTlPccmPfResbmiue9debIj0dxezoDkdiofEiKbZhmcUcMZqiEhchNiMexbvZdeUj7' +
            'gFfuaKdTdzdqm4hYereggMbEjebyeCdjdqaCdRfFeHdafplEjNf7kRdFlxgUcTkAjOZreEdzcVaXaOibhWlzc9mAgNc0bnbXc6jf' +
            'lagEg+fQmql/h7gWZhlYjJe3hjgAfEc8dlamiCmTbBgOh6gMj7a7i5fDdXiLe2ZSd4hnewdyfKhIhLf6mbgRZiegjMebivg1lglz' +
            'elgSkEbaeMlIjdfmeYe3gQdEgIgvgUhleUlLaEX2fCiQiBbXfpetkOfyiWacfJc0iAaghAiAhje3jeeHheiblFdNcUdpcYdKkTfg' +
            'bZn3hpdgkBhIcubugEfNYUh9iofgf2g3crfZj2ajf7gwcfdiaDb3clikgEohdFh9fEdzhdfFlWjkdOkjedoZeKcLbLe+ddb0cne8' +
            'gOknaIeRd/cQdBfGhDf+fuhpiJe8grbminhTe6crl0gunAdJiDcfijj/cLdodfhThwhjjBjKb8aseLgNize0bHf9c+etflhGZQcg' +
            'egfcgEeyj2cBhzidfujPe0fZc5iveIhBfGjviofBczeDh2h/cOgzjkcafPfNfLeZbTiehmjdksfEgjiBjyhldMgee5foY8dybMdr' +
            'ethNmqcpcFhqcDgIc7d9e6d6amfXgTiyfrguiAirlbgcdrjqlPgQiZbvdjcYgjb/e2f9hCe5eud6m2kqefiQbKcReJi9dac+j+Y/' +
            'iBiccmfRrcdVgRcOeUaQlyf9dKgOhchGaYgriCfohiY+mLdKlUmNgtbwiVfRfUdjk8d7b/d9bqeqeHdhgSd5jMjAgxdfh5iunUnj' +
            'YgVwpuhZbRYPdPUriUe+lCh0mHdYibn2vynrjwnWbtd6nJhnlIYfizn9mVYUeKXKfOV+lDjcc3too4lEtPqSo3nbeddycqo/jXfi' +
            'hAtMmJU0fck5W5kuftc3dKmDlri7rQlAlvkviWcvcbr9jNfSy6m8jzVVd7hdfmfgfYZCdMc2jOh6tVlKlgf/pOWMi+oRSoXLo8oI' +
            'oNTClQRledYkn6tgeIgY1O1c4xh5c6V5uolgpwneP6WEnLrCtgQacVWYa0SlgawphqdWsmrwo9t8lFP2ufy0lJXso8TLYSVpdbg4' +
            'cIY3hwkQfxXZdNUihGf8l2n7rydMgQnFeZgdgnebiaiLf7hfbNgLZWh5cmitoyd5jrhEd4d4iniHirb/czhShFeJkckOcaeif/X3' +
            'iGiNjobhcahZfll8eMfvdakneAhOjPiEZkg8g8eWbFgJhSfFbQfseFnwcsnfmyhzmeitg7e0gQhBbPhZdYhBmpgLfthnbFiWgmgX' +
            'dXbaeVhYjziFfohakGe4e7iFrShWbvkUdEeZdmfxjyhCdbfpeCkEf7bceweTdceRgChDk/knhynRf6Ugp7mXaGRMfxWYlBeRt5YT' +
            'gehotvm/rBo0gcsAZkVchio1u1YvlfqAogTXaVn8f/hWfLehhbyggAc4lDnhnEpPcYakhBjRlMnQgFkmfwhUfcqwfbkmiylOZre8' +
            'f7bUnEnDjfiuhigUojjkcbbBaDizeFZSaKa5cAjwkfbih2bhrMw72Hh2WWrBoDmJWXhKjpkzT3dujjZ6hjiGfpvGhiZChzl0mEvh' +
            'yIdGYjkOy9k5YAJRk5c+beklmJaJeQhacGsom6OWhCeRh6iRtOnkjkNlrgSKkTZ6m9VlhrefhSejeFYjl/YBeVZeghaXirggkXny' +
            'suhqgOnrfub3faaxdpeqiCiafWgOhziWXqb4iwbqgbiJbde8gvgaahgOgmiHi5e8fTbqdebyflhdgugndmfFjDbjlBdzlFh8eyjJ' +
            'fKgGf3f9c2czcqgRfyeDfrfZixaheqdVjtf3jTf+jbdIeWYWm8iuevg7aAZ/hKeSaTdDd6hchQd1edgaY0gocMgEY6gZeUhogvbl' +
            'e0iyaoZyitc0gxg+gChhmIgKlnlUgUe8d7fofYhqjVdKcneBfmhoaUgdmepUliayhKc6ebbMdIbngMp8mkmamgUxeEd+hwfUl6li' +
            'j+wsb+cwsPm4dkntc8i+dlvvWDu+jYQhV8WelhpXXIhSqgW/Z0upT0Ysgsu8j/YXc/dQi607f+mHpuilS4MpbOjRdIyTjOTud0Tb' +
            'Z9iiPWpYg3S2j0fPmoXMcVeBwy0An7mPO6eMvjyaWkSE4Cs/G+g3TmvRlsvlfDqzUcUAclrRg/dtttruXFk8kHm9fxOGyZznT4SN' +
            'cBt1ajujgJvuhVRdgLimX8U4ekomiOUalqoJnXeomglEfOhCdwf/eQfeb4cMlLeVg+YGZ0fGcNgXq9eeYfezhQgVf4gYeQd5gFgK' +
            'iVgteFgTabhng0iAXbkfWDcRfMgQb0fpfveLjtkahReOYwjtfLa4fjiNdLa6mGgGh4hdYihKhCmBdgfSa4c5fLg+eOlAizfMkyh4' +
            'ehauiGeKkLe5Yvfch7dOeeeRkQfle0bua8koj3e3i/gje/eNhmcveUdifzf/eriZeLgzeikZcnd0f9fehccRgJeHiEdxaPjMdlgo' +
            'i9edbgjbcDbznsd7jHethgaxh4fxgopjzqzXhQh8c9eDg5bIUytBgtq3c7VVUufaukb7jjk7j3mxhU3WmGjPsprOfGrfX4UmT8yv' +
            'fyrbleT7PzlHrYeFhgsoXEVFl+rPbBrSqj1GdLoRl3XKdcwNi5wmuLf2QzdUmdLPptkNg/Y/gbRfe73CdCjihHhuY6VInwkAgehW' +
            'wPrsdIkLcFSYrMmWhfcNr+kLM+jagXkhdDj2i6VobQccdVk7l3gXp3w3pbjUjDy92/OosWn/UvSXZFioiCaLf8ZtNxVkdsXfdXZ6' +
            'nayxyXmRTp08gtntfAe8eigciZdig5kpjAeYgFemcUhqe4YRe9cVdHjCdMc5auhcf1d7ZygyhkiJiagebijVkXhljclhYab0eWgA' +
            'iAiSfGb4gUc+fncbZ7bUfKgzlmgsg1dudefld6fmiFleezcQgOdSgHkweKfHeychiFi4hsjshJgDayWid8mChQWxfFiQYbgjcTjZ' +
            'f1p1aOf2aujAihmJgMbRdQcmdIgoj/ipgvfIf9ctfKkNeweeewgjdOcNe+b0jPgkcHfYhviUePe9gPi0hTmRhllKiSbfcNaPcSkl' +
            'wccyVZmHn6V5bck1gCX3iBdpW+iXf8OUc3dsdBf1vfgMcCuAqfiLaMp/nNcEhupLbHgqfgfCWymVdQXiVxddbcu5tfcidfnplMdP' +
            'pIiyX+g/pXn1i6kGeKo/0GmvaWcRn6nebAh2kEQNcFgErKafjOabqzeVeIqFcmcnc+tSwzfFedXti2tdWqensuRIjse+f9fxgWmI' +
            'k8mhkRlHacnWi4cHRsjWlWYtZkc5lbqlvIbRqsrTnQcKf3iGojfcckiSerfNaeWWVicIbfUbb2dJq7rKzIjkmPxFfZcVgddMh1b4' +
            'hKglZchXhDWVg+hZh2fseaeQiLmKfDfChhXwgke6bBk5dThFmtemcxjYbAiSdYiwaVgdeEWRe9bzkSaghnl6gSgVhcelg0iYgXlO' +
            'jXlpfhi6ctkcmImwcqgPhGdRhQimemfwepjDmFfbqebKeViGdPiLjfg7e9i8hWiVftcRb6gUhNg0fef4k6gveOikiwcAfbpuV/i3' +
            'f3eEefeHoecrc0h0hChejRbxi0dYcgimjJh6eJh4dFYohNgxhinEjWgdfzjjeheaYXeLcBhje3hQ1/UIyYaUtge3axh6f0aIgTd6' +
            'VHLfgMTPZ/c2Xzdt0plSbIinoooPtLruacSDo9qIi+oycfznnVdSctgbODZwi8LwjSnEQRS49XkAm5afWIAAd3uJZYTCfKo50NtQ' +
            'eTQSb7j/YJbYtHflQBiItOR3hEnco3cfgMx0hEVjejmerleolkbOejjgeyhSnfW3hVlsSdZbfHo/xIsbdgogb/igaogkboYJfKnu' +
            'YRYAgbUbtmcax3ZZYJj2YZkKwjuubjt4eOs7fltIbWlAiOZoZGY9SddIoqjHjMZvetkEbXbwjrbueWh3e+fecfgulwg8gBgIf5ia' +
            'ebd+aLgrceffgCfci4bFcQb7cPcwdxeVk7b7dZgzh1i0fCffgqitaMaef8ath5khehk7csgdgdkAeKepg8f2dmc1iWfZibkDilbg' +
            'jOkYiXjVhacKfxi9hQg3eneLiSnOiHe/iCghniiqjYgjefdLdjfMhLh0jyn5hggCcRg6i2cifcgZkMkfkJcCpze/ZQdxalnBf/fb' +
            'hBg0ePf/f0gjjMiJjBjMfkjSfRdxkgalf9fcZLcveuh+eHk4fqjAecaml4bvnSmydKaKdhh1dEa3oUUGhjh+YZd9fDaQjMdnmXVQ' +
            'Z/kGqhrrfxgqmJfTbGtZf+z4r6ZMdkoWQxZ1q7TWbpr6fzWQrVqsg+cxiFOHZHgaekgmd4vxrElUiNZQavfIiZugoLsfSZgwomrZ' +
            'cHjmmcgJfBh7YBZcjLkFqHhefHpqi3parnSXh5vrW6lIiGxITlpjq2fbftepebf+fwuvstjgeRpSeUm8mhPqMnx3ciOEfOqpX/Yj' +
            'gskfYFiLlfiVcZsorHtrbiaejsqXfzhKQaqogsdNgCZtgqc0oKeVjplGa6VIeCejjgeYnLhxlDr7oVkmYUiUhXgLgugfl3daaDio' +
            'j3gaf2gBjfazhecad4dhdsixdGe/cChRdOesi3m1d0emgWllbjl4dIfibGg2hpeyZyffgxfsfQk5d6damUgwicexXlf8Y/YyeClC' +
            'fAeYdufObgo6cLg3bMmhgIlpeVkWdYh+kodhhdk/lGimgvaHlMc2kaiMkWeyhGeMgpgYjTe4e+bohccKgqgQbKkudgjuY1kBioeM' +
            'hNcyjOlUcogUb3dXdhiue2exhLgIqjq5gVY2gpcBlXY/j2a5gpkajTjKY3g1iQqwt1d6iQlbg+bQk7m+iESximobkIMfknZPkgXz' +
            'fpiKgNe3nzrgu1pGs1jgkJepjHsXdqbypCoFcEb9nzg4i0gqfpoPhcowh1iSkNefptkHiZjjeLodgJrPsdoQldjvXWqlfKoQmuhI' +
            'ZUuTe0oJivUqRlpegYcLlhr0XKgsiAgIgDmcfKnWdkwHtKlBbigKqMs9h5R9RUmZYWb4s/izhhaJXAWVNUi9dKX/ecoFnyrVdBWv' +
            'uivAsvrKP8kqcJpOq6ZfjAjARbS6ZjjCklUem4i9hitmeVcuyoq5mkv4W6h0c7v6gFiXgLg8gcgefvaPedf5gpgDdUekZSiJgPhR' +
            'iUivhVebdmfAjxcUgNg9cKhdbndQbJiqd8hAdIb1fLgefDeVe2fgi2gdgNcGgihggFfbZwgIfraVfCjqf5ind2hif8jgmfYRfshf' +
            'bxi+eSkxjpkVdXg8ilmUgUiPgufWaXeGf0fscpfiidZegHgjd+jVf2gsjoihfMh0gdbwiVfkcPdzdtgccte6cIhmcaayhdhCfLh+' +
            'ghgsjkjid7a/gWlVhmlskNfnhei/fSjfdncKm5ivfmlUm9o+Zhi9jZaUbketlEklpBdmkJlIiIeYhJVXhgdEfRimiqZ/gHidg4hd' +
            'iWekeecxbtgvcidVduiUmqcVe7iGhJffb7hnfGddeUhmeqg+c/g+hNgDkhjDd7lTfvmtdAhrjwi/gxe1eiexdpecb9c2huZfjffz' +
            'bmdIh3e1gZbOgRisfolBoifdkLgOfYgbdQcEhZiai8fQh/iPXahycFcziDkybucbdZdSehfBaQjHgDeJhkfliSjHj7fFiRYfaHjN' +
            'dHhte0dhgtetf/fKf7gWiigohSc2eacuhPgXgFffhJboduiGlOZxeldVi/eXhvc9Z4enf4bSa8lVZzfNcpimiPhcmpkoadhsfwfr' +
            'g2iKjZhHhHgbc1k1gzePgBjgbflkkCk/cWm5eri/fhh4gmgkgCdacbinkIcEkEbXjimLjYe3bxkEjyhYYBk4edeZhijvjpfikGju' +
            'gPbpghbamEhdeTfoa2iZe/dYeRfzcAg2blh7a5g5hdiFj2iZhBizfFcneucMhVcEiejpgAnudYeCjWePhLgxgagIhBdRhXdaeMeD' +
            'l5j1h4fRcyh6gNkRcfkKi/h+kNf2hGgGbBkxhPcKiYkQkwizihfscYjajddlj6fZjKefgxd5jWjydxfFefh+gqgglYfThYemhmlR' +
            'YQfwgufreqePlvh0gKdBfupvgmZzithWg5gsdyfCZCktmRiShSafeUaKcIislCfBnRjiZqfJjsh1jeYMjQcSgtlbhBfpiIdue1iJ' +
            'aWb1mAdfiJk2gjd1h6cHoimDdOh6cvfzeqfWhQafhue+ckkEg2ddhmf3iWgcXFW0byf0gRdZbYjJe2kChHkwiec9kPhPeCiciwfa' +
            'hMf9gEdVcedymif0nkhTdWdLgDiHi1lOd+e+dGlmkqfEgMY1gnesdhfsiIgwhxl6k8lJgtjpe0e0hifwcxm5b9XldWl7i6iTgXgm' +
            'hAeSgYcajKc4'
    },
    b1: {
        forma: [24],
        grande: 0.231901,
        testo: 'sWqo223ht5zvkC88dM1TdQ3yyEdrb0o/pfqF3pxJ//pfsNtG'
    },
    W2: {
        forma: [24, 10],
        grande: 1.331696,
        testo:
            'a5nirzSmsHhahWnpbEMjjXTcwfdfFfpItQPjTLa5nONUh6SWr8M3Q3qQwCswwwh9LWPzkhcgmLTRpfesavOXXUxUpcwtsoWdOgQi' +
            'TkT2QjvwWKu1X6Y5cOuZe4ZOUCOYViwiiwettBdeeJoFG3Q4yMJSlpV7h/a0e6iZf3ZygPimeZiSiNVOqAIOPgZ6bCSYs8S+n3wK' +
            'mKbDYBfrpkeWcqexi+lGjIbalxiUa4JApEYWk0SpHzlatNlUYkZbnNbTqJLWW5uifCLajJ0vuzR8aMfUcAaIiRqYi+ZahbZ5gAkx' +
            'seaagbjEaJreU0GFs6xBDotrjJigX/kvN4fYdQpLM6u5pAuTUQZ5WKnKeqahnJc/ouokHRX4H9rleTfqSJMZgSYbhyUuRyxuAApo' +
            'jTUoMlUmvCr3fNxFZdVbyFZg2cghVdaiiiRfVyisZYj+J+uAV0euPhjhhRoUcRvaUjPSoMYFIAnwPVov'
    },
    b2: {
        forma: [10],
        grande: 0.143432,
        testo: 'e/J/PZ//2RIDjtx9ixPQ'
    }
};
