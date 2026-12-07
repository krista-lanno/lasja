/* Eksami vastused 117...163: elektrostaatika ja alalisvool. Konspektid LAJSA10 ja LAJSA11. */
(function () {
const R = String.raw;

A(117, [
  ['Sõnastus', R`Kaks vaakumis asuvat punktlaengut mõjutavad teineteist jõuga, mis on võrdeline nende laengute korrutisega ja pöördvõrdeline nende vahekauguse ruuduga.`],
  ['Valem', R`$$F_e = \frac{q_1q_2}{4\pi\varepsilon_0r^2}$$ $q_1$ ja $q_2$ on laengud (C), $r$ nendevaheline kaugus (m), $\varepsilon_0 = 8.85\cdot10^{-12}$ F/m elektriline konstant.`],
  ['Jõu suund', R`Samamärgilised laengud tõukuvad ($q_1q_2 > 0$, $F_e > 0$), erimärgilised tõmbuvad ($q_1q_2 < 0$, $F_e < 0$).`],
  ['Kehtivus', R`Kehtib punktlaengute ja sümmeetriliselt laetud kerade korral. Kerade puhul mõõdetakse $r$ keskpunktide vahel.`]
], { src: 'LAJSA10, lk 1', fig: FIG.coulomb });

A(118, [
  ['Mõiste', R`Staatiline elektriseerimine on nähtus, mille käigus erinevast materjalist kehad omandavad üksteise vastu hõõrdudes elektrilaengud.`],
  ['Selgitus', [
    R`Aatomis on positiivne tuum, mille ümber tiirlevad negatiivsed elektronid.`,
    R`Hõõrdumisel läheb osa elektrone ühelt kehalt teisele.`,
    R`Elektrone juurde saanud keha omandab negatiivse, elektrone kaotanud keha positiivse laengu.`,
    R`Tekkinud laengud on võrdsed ja vastandmärgilised, kehade summaarne laeng ei muutu.`
  ]],
  ['Näited', R`Merevaik saab villase riidega hõõrudes negatiivse, klaas siidiriidega hõõrudes positiivse laengu.`]
], { src: 'LAJSA10, lk 1–2' });

A(119, [
  ['Elektrilaengu jäävuse seadus', R`Suletud süsteemis sisalduvate elektrilaengute algebraline summa on jääv suurus.`]
], { src: 'LAJSA10, lk 2' });

A(120, [
  ['Punktlaengu väljatugevus', R`$$E = \frac{Q}{4\pi\varepsilon_0r^2}$$ $Q$ on välja tekitav laeng, $r$ kaugus temast.`],
  ['Suund', R`Positiivse laengu väli on suunatud temast eemale, negatiivse laengu väli tema poole.`],
  ['Jõud proovilaengule', R`$$\vec F_e = q\vec E$$ Positiivsele proovilaengule mõjub jõud välja suunas, negatiivsele vastassuunas.`],
  ['Superpositsiooni printsiip', R`Punktlaengute süsteemi tekitatud elektrivälja tugevus võrdub üksikute laengute tekitatud väljatugevuste vektoriaalse summaga: $\vec E_\Sigma = \vec E_1 + \vec E_2 + \dots$`]
], { src: 'LAJSA10, lk 2–4', fig: FIG.superpos });

A(121, [
  ['Tuletuskäik', [
    R`Laengust $Q$ on kaugusel $r_0$ vastasmärgiline proovilaeng $q_0$. Temale mõjub elektriline tõmbejõud $F_e = \dfrac{Qq_0}{4\pi\varepsilon_0r^2}$.`,
    R`Laengu viimiseks kaugusele $r_1$ tuleb mõjuda elektrilisele jõule võrdvastupidise jõuga $-\vec F_e$.`,
    R`Jõud sõltub kaugusest, seega $A = -\displaystyle\int_{r_0}^{r_1}F_e\,dr = -\dfrac{Qq_0}{4\pi\varepsilon_0}\int_{r_0}^{r_1}\dfrac{dr}{r^2}$.`,
    R`Integreerime ja asendame rajad: $A = \dfrac{Qq_0}{4\pi\varepsilon_0r_1} - \dfrac{Qq_0}{4\pi\varepsilon_0r_0}$.`
  ]],
  ['Märkus', R`Erimärgiliste laengute korral on $Qq_0 < 0$, seega eemaldamisel ($r_1 > r_0$) tuleb töö positiivne.`]
], { src: 'LAJSA10, lk 4', fig: FIG.laenguToo });

A(122, [
  ['Valem', R`$$W_p = \frac{Qq_0}{4\pi\varepsilon_0r}$$ $Q$ ja $q_0$ on vaakumis asuvad punktlaengud, $r$ nendevaheline kaugus.`],
  ['Põhjendus', R`Elektrostaatiline jõud sõltub ainult koordinaatidest, seega on ta konservatiivne ja tema vastu tehtud töö on $A = W_{p1} - W_{p0}$. Võrdleme seda valemiga $A = \dfrac{Qq_0}{4\pi\varepsilon_0r_1} - \dfrac{Qq_0}{4\pi\varepsilon_0r_0}$.`]
], { src: 'LAJSA10, lk 5' });

A(123, [
  ['Potentsiaal', R`Vaakumis asuva punktlaengu $Q$ elektrivälja potentsiaal kaugusel $r$: $$\varphi = \frac{Q}{4\pi\varepsilon_0r}$$ Ühik on 1 volt. Positiivne laeng tekitab positiivse, negatiivne negatiivse potentsiaali.`],
  ['Seos potentsiaalse energiaga', R`$$W_p = q_0\varphi$$ kus $\varphi$ on potentsiaal proovilaengu $q_0$ asukohas.`],
  ['Töö', R`Laengu liigutamisel elektriliste jõudude vastu tehtud töö: $$A = q_0(\varphi_1 - \varphi_0)$$ $\varphi_0$ on potentsiaal algasukohas, $\varphi_1$ lõppasukohas.`]
], { src: 'LAJSA10, lk 5' });

A(124, [
  ['Printsiip', R`Punktlaengute süsteemi tekitatud summaarne potentsiaal võrdub üksikute punktlaengute tekitatud potentsiaalide algebralise summaga: $$\varphi = \varphi_1 + \varphi_2 + \dots + \varphi_n$$`],
  ['Märgid', R`Algebraline summa tähendab, et potentsiaale liidetakse märke arvestades. Potentsiaal on skalaar, mitte vektor.`]
], { src: 'LAJSA10, lk 6' });

A(125, [
  ['Definitsioon', R`Elektrivälja jõujooned on kõverad, millele elektrivälja tugevuse vektor on igas punktis puutujaks. Nende suund ühtib vektori $\vec E$ suunaga.`],
  ['Tihedus', R`Seal, kus elektriväli on tugevam, paiknevad jõujooned tihedamalt.`]
], { src: 'LAJSA10, lk 7' });

A(126, [
  ['Üksik punktlaeng', R`Jõujooned on radiaalsed. Positiivse laengu korral on nad suunatud laengust eemale, negatiivse korral laengu poole.`],
  ['Kaks võrdvastandmärgilist laengut', R`Igas punktis leitakse superpositsiooni printsiibiga summaarne $\vec E$ ja jõujoon tõmmatakse nii, et $\vec E$ oleks talle puutujaks. Kummagi laengu vahetus läheduses sarnaneb pilt üksiku laengu omaga.`],
  ['Üldreegel', R`Elektrostaatilise välja jõujooned algavad positiivsetelt laengutelt ja suunduvad negatiivsetele laengutele.`]
], { src: 'LAJSA10, lk 7–8', fig: FIG.joujooned });

A(127, [
  ['Valem', R`$$d\Phi_E = \vec E\cdot\vec n\,dS = E\,dS\cos\alpha$$`],
  ['Selgitused', R`$dS$ on pinnaelemendi pindala, $E$ elektrivälja tugevus tema asukohas, $\vec n$ pinnaelemendi normaal-ühikvektor, $\alpha$ nurk vektorite $\vec E$ ja $\vec n$ vahel. „Lõpmata väike“ tähendab, et väljatugevust võib pinna ulatuses lugeda konstantseks.`]
], { src: 'LAJSA10, lk 8', fig: FIG.vooE });

A(128, [
  ['Arvutuskäik', [
    R`Jagame pinna lõpmata väikesteks pinnaelementideks $dS_i$.`,
    R`Määrame iga elemendi asukohas väljatugevuse $\vec E_i$ ja nurga $\alpha_i$ vektori $\vec E_i$ ja normaali vahel.`,
    R`Arvutame iga elemendi voo $d\Phi_i = E_i\,dS_i\cos\alpha_i$.`,
    R`Liidame tulemused: $\Phi_E(S) = \displaystyle\sum_{i=1}^n E_i\,dS_i\cos\alpha_i$.`
  ]]
], { src: 'LAJSA10, lk 8–9', fig: FIG.vooLop });

A(129, [
  ['Tähendus', R`Elektrivälja tugevuse voog läbi pinna võrdub seda pinda läbivate elektrivälja jõujoonte arvuga.`],
  ['Põhjendus', R`Mida tugevam on väli, seda tihedamalt on jõujooned ja seda rohkem neid pinda läbib. Mida väiksem on nurk normaali ja jõujoonte vahel (suurem $\cos\alpha$), seda rohkem jooni pinda läbib. Sama ütleb valem $d\Phi_E = E\,dS\cos\alpha$.`],
  ['Suletud pind', R`Voog võrdub väljuvate ja sisenevate jõujoonte arvu vahega: $\Phi_E(S_{suletud}) = N_{välja} - N_{sisse}$.`]
], { src: 'LAJSA10, lk 9–10' });

A(130, [
  ['Sõnastus', R`Elektrivälja tugevuse vektori voog läbi suletud pinna võrdub pinna sees olevate laengute algebralise summaga, mis on jagatud suurusega $\varepsilon_0$.`],
  ['Valem', R`$$\Phi_E(S_{suletud}) = \frac{\sum q}{\varepsilon_0}$$`],
  ['Tuletus punktlaengu korral', [
    R`Võtame sfääri raadiusega $r$, mille keskpunktis on positiivne laeng $q$, ja jagame selle pinnaelementideks $dS_i$.`,
    R`$\vec E$ ja $\vec n$ on mõlemad suunatud keskpunktist eemale, seega $\alpha = 0$, $\cos\alpha = 1$ ja $d\Phi_i = E\,dS_i$.`,
    R`Sfääri pinnal on $E = \dfrac{q}{4\pi\varepsilon_0r^2}$, see on kõikjal sama.`,
    R`Liidame: $\Phi_E = \dfrac{q}{4\pi\varepsilon_0r^2}\sum dS_i = \dfrac{q}{4\pi\varepsilon_0r^2}S$.`,
    R`Sfääri pindala on $S = 4\pi r^2$, taandamine annab $\Phi_E = \dfrac{q}{\varepsilon_0}$.`
  ]],
  ['Suvaline pind', R`Iga laengust lähtuv jõujoon väljub pinnast ühe korra rohkem, kui siseneb. Seega ei sõltu voog pinna kujust, vaid ainult pinna sees olevast laengust. Kui pinna sees laenguid ei ole, on voog null.`]
], { src: 'LAJSA10, lk 10–13', fig: FIG.gauss });

A(131, [
  ['Tuletuskäik', [
    R`Tasandi laengu pindtihedus on $\sigma = q/S$. Sümmeetria tõttu on jõujooned tasandiga risti ja samal kaugusel on $E$ igal pool sama.`,
    R`Konstrueerime risttahuka, mille põhjad on tasandiga paralleelsed ja asuvad tasandist kaugusel $r$.`,
    R`Voog läbi risttahuka on $\Phi_E = 2\Phi_E(S_{põhi}) + \Phi_E(S_{külg})$.`,
    R`Külgtahkudega on jõujooned paralleelsed ja neid ei läbi: $\Phi_E(S_{külg}) = 0$. Põhjadel $\alpha = 0$, seega $\Phi_E = 2ES_{põhi}$.`,
    R`Gaussi teoreemist $\Phi_E = \dfrac{q}{\varepsilon_0}$, kus risttahuka sees olev laeng on $q = \sigma S_{põhi}$.`,
    R`Võrdsustame: $\dfrac{\sigma S_{põhi}}{\varepsilon_0} = 2ES_{põhi}$, millest $E = \dfrac{\sigma}{2\varepsilon_0}$.`
  ]],
  ['Tulemus', R`$$E = \frac{\sigma}{2\varepsilon_0}$$ Reaalse tasandi korral sobib see punktides, mis on tasandile palju lähemal kui on tasandi mõõtmed ja ei asu serva lähedal.`]
], { src: 'LAJSA10, lk 13–15', fig: FIG.tasand });

A(132, [
  ['Dielektrik', R`Dielektrik ehk isolaator on aine, mis ei juhi elektrivoolu.`],
  ['Coulombi seadus dielektrikus', R`$$F_e = \frac{q_1q_2}{4\pi\varepsilon_0\varepsilon r^2}$$ Jõud on $\varepsilon$ korda nõrgem kui samal kaugusel vaakumis.`],
  ['Dielektriline läbitavus', R`$\varepsilon$ on dielektrikut iseloomustav konstant, mis näitab, mitu korda on laengutevaheline jõud selles keskkonnas väiksem kui vaakumis. Dielektrikutes $\varepsilon > 1$, vaakumis $\varepsilon = 1$, destilleeritud vees 81, gaasides ligikaudu 1.`]
], { src: 'LAJSA10, lk 15' });

A(133, [
  ['Põhjendus', [
    R`Asetame dielektrikust plaadi välja $\vec E_0$. Väli mõjub tuumadele välja suunas ja elektronidele vastassuunas.`,
    R`Molekulid venivad välja: tuumad nihkuvad plaadi ühe, elektronid teise põhja poole.`,
    R`Plaadi põhjadele tekivad polarisatsioonilaengud, ühel negatiivne ja teisel positiivne. Seda nimetatakse dielektriku polarisatsiooniks.`,
    R`Polarisatsioonilaengud tekitavad plaadi sees välja $\vec E_p$, mis on suunatud väljale $\vec E_0$ vastu.`,
    R`Summaarne väli dielektrikus on nõrgem: $E = E_0 - E_p$.`
  ]],
  ['Valem', R`$$E = \frac{E_0}{\varepsilon}$$`]
], { src: 'LAJSA10, lk 15–19', fig: FIG.dielektrik });

A(134, [
  ['Väljatugevus', R`Metallide sisemuses on staatiline elektriväli võrdne nulliga.`],
  ['Põhjendus', [
    R`Metallis on vabad elektronid, mis võivad liikuda kogu metallitüki ulatuses.`,
    R`Välise välja mõjul nihkuvad elektronid ühe tahu poole. See tahk saab negatiivse, vastastahk positiivse pinnalaengu.`,
    R`Pinnalaengute väli on suunatud välisele väljale vastu.`,
    R`Elektronide liikumist ei piira miski, seega liiguvad nad seni, kuni pinnalaengute väli tasakaalustab välise välja täielikult.`
  ]],
  ['Potentsiaal', R`Metallide sisemuses ja pinnal on potentsiaal konstantne. Kuna $\vec E = -\text{grad}\,\varphi = 0$, on potentsiaali tuletised kõigi koordinaatide järgi nullid.`]
], { src: 'LAJSA10, lk 19–20' });

A(135, [
  ['Definitsioon', R`Juhi mahtuvus on juhi omadus salvestada elektrilaenguid.`],
  ['Valem', R`$$C = \frac{q}{\varphi}$$ $q$ on juhil olev summaarne laeng, $\varphi$ selle laengu mõjul saadud juhi potentsiaal. Ühik on 1 farad (1 F).`]
], { src: 'LAJSA10, lk 20' });

A(136, [
  ['Arvutuskäik', [
    R`Metallkerale raadiusega $r$ antakse laeng $q$.`,
    R`Kera pinnal ja sees on potentsiaal $\varphi = \dfrac{q}{4\pi\varepsilon_0\varepsilon r}$.`,
    R`Asendame selle mahtuvuse valemisse $C = \dfrac{q}{\varphi}$.`,
    R`Pärast taandamist $C = 4\pi\varepsilon_0\varepsilon r$.`
  ]],
  ['Järeldus', R`Kera mahtuvus on võrdeline raadiusega. 1 m raadiusega kera mahtuvus on ainult umbes $10^{-10}$ F, 1 F mahtuvusega kera raadius oleks $9\cdot10^9$ m.`]
], { src: 'LAJSA10, lk 20–21' });

A(137, [
  ['Tuletuskäik', [
    R`Plaatidel on võrdvastandmärgilised laengud $q$ ja $-q$. Positiivse plaadi väli $\vec E_+$ on suunatud plaadist eemale, negatiivse plaadi väli $\vec E_-$ plaadi poole.`,
    R`Kumbki plaat on nagu laetud tasand, seega $E_+ = E_- = \dfrac{\sigma}{2\varepsilon_0\varepsilon}$, kus $\sigma = \dfrac{q}{S}$.`,
    R`Väljaspool kondensaatorit on väljad vastassuunalised ja annavad kokku nulli.`,
    R`Plaatide vahel on väljad samasuunalised ja liituvad: $E = E_+ + E_- = \dfrac{\sigma}{\varepsilon_0\varepsilon} = \dfrac{q}{\varepsilon_0\varepsilon S}$.`
  ]],
  ['Eeldus', R`Plaatidevaheline kaugus $d$ on palju väiksem plaatide mõõtmetest.`]
], { src: 'LAJSA10, lk 21–22', fig: FIG.kondensaator });

A(138, [
  ['Tuletuskäik', [
    R`Pinge kahe punkti vahel on proovilaengu $q_0$ üleviimisel tehtud töö jagatud laenguga: $U = \dfrac{A}{q_0}$.`,
    R`Viime laengu ühelt plaadilt teisele, teepikkus on $d$: $A = F_ed$.`,
    R`Jõud on $F_e = q_0E$, seega $A = q_0Ed$.`,
    R`Asendame: $U = Ed$.`,
    R`Kondensaatori väljatugevus on $E = \dfrac{\sigma}{\varepsilon_0\varepsilon}$, seega $U = \dfrac{\sigma d}{\varepsilon_0\varepsilon} = \dfrac{qd}{\varepsilon_0\varepsilon S}$.`
  ]]
], { src: 'LAJSA10, lk 22' });

A(139, [
  ['Tuletuskäik', [
    R`Mahtuvuse definitsioon on $C = \dfrac{q}{\varphi}$. Kondensaatoril on kaks plaati, seega võtame potentsiaali asemel plaatide vahelise pinge: $C = \dfrac{q}{U}$.`,
    R`Pinge on $U = \dfrac{qd}{\varepsilon_0\varepsilon S}$.`,
    R`Asendame ja taandame laengu: $C = \dfrac{\varepsilon_0\varepsilon S}{d}$.`
  ]],
  ['Selgitused', R`$S$ on ühe plaadi pindala, $d$ plaatidevaheline kaugus, $\varepsilon$ plaatidevahelise aine dielektriline läbitavus.`]
], { src: 'LAJSA10, lk 22–23' });

A(140, [
  ['Valem', R`$$W_p = \frac12\sum_{i=1}^n\varphi_iq_i$$`],
  ['Selgitused', R`$q_i$ on $i$-s laeng ja $\varphi_i$ potentsiaal tema asukohas, mille tekitavad ülejäänud $n-1$ laengut: $$\varphi_i = \frac{1}{4\pi\varepsilon_0\varepsilon}\sum_{j\ne i}\frac{q_j}{r_{ij}}$$ $r_{ij}$ on laengute $q_i$ ja $q_j$ vahekaugus.`],
  ['Kust tuleb ½', R`Kahe laengu energia võib kirjutada $W_p = \varphi_1q_1 = \varphi_2q_2 = \frac12(\varphi_1q_1 + \varphi_2q_2)$. Sama kuju üldistatakse $n$ laengule.`]
], { src: 'LAJSA10, lk 23–24' });

A(141, [
  ['Tuletuskäik', [
    R`Olgu juba salvestatud laeng $q$ ja potentsiaal $\varphi$. Toome juurde väikese laengu $dq$ lõpmata kaugelt, kus potentsiaal on null.`,
    R`Selleks tehtud töö on $dA = \varphi\,dq$ ja sama palju kasvab potentsiaalne energia: $dW_p = \varphi\,dq$.`,
    R`Mahtuvuse definitsioonist $\varphi = \dfrac{q}{C}$, seega $dW_p = \dfrac{q}{C}\,dq$.`,
    R`Integreerime laengust 0 kuni $Q$: $W_p = \displaystyle\int_0^Q\dfrac{q}{C}\,dq = \dfrac{Q^2}{2C}$.`
  ]],
  ['Kondensaatori energia', R`Kondensaatori korral on potentsiaali asemel plaatide vaheline pinge $U = Q/C$: $$W = \frac{Q^2}{2C} = \frac{CU^2}{2} = \frac{QU}{2}$$`]
], { src: 'LAJSA10, lk 24; LAJSA13, lk 15', note: R`Konspektis on tuletus tehtud üldiselt laetud juhi jaoks (valem 10.20). Kondensaatori jaoks asendub $\varphi$ pingega $U$, nagu mahtuvuse valemi tuletamisel.` });

A(142, [
  ['Definitsioon', R`Elektrivool on elektrilaengute suunatud liikumine.`],
  ['Tekketingimused', R`1) vabade laengukandjate olemasolu, 2) elektrivälja olemasolu. Vabad laengukandjad on laetud osakesed, mis võivad aines vabalt liikuda: vabad elektronid, ioonid, augud.`],
  ['Voolu suund', R`Positiivsete laengukandjate liikumise suund, s.t kõrgemalt potentsiaalilt madalamale. Metallis liiguvad vabad elektronid kokkuleppelisele voolusuunale vastu.`],
  ['Voolu alalhoidmine', R`Potentsiaalide vahet tuleb hoida konstantsena. Seda teeb vooluallikas mitteelektriliste jõudude abil.`]
], { src: 'LAJSA11, lk 1–3' });

A(143, [
  ['Ehitus', R`Happe vesilahusega täidetud anum ja kaks erinevast metallist elektroodi, enamasti tsink ja vask.`],
  ['Tööpõhimõte', [
    R`Vees laguneb hape ioonideks, näiteks $HCl \to H^+ + Cl^-$.`,
    R`Metallelektroodid reageerivad happejääkioonidega ja omandavad mõlemad negatiivse potentsiaali.`,
    R`Tsink on keemiliselt aktiivsem, reageerib intensiivsemalt ja saab negatiivsema potentsiaali kui vask.`,
    R`Elektroodide vahel tekib potentsiaalide vahe, tsingi ja vase korral 1,1 V.`
  ]],
  ['Millest see sõltub', R`Potentsiaalide vahe on seda suurem, mida kaugemal on metallid keemilise aktiivsuse pingereas. Laenguid paigutatakse ümber keemiliste reaktsioonide energia arvel.`]
], { src: 'LAJSA11, lk 3–4', fig: FIG.galvaani });

A(144, [
  ['Selgitus', R`Vabad laengukandjad põrkuvad juhi molekulidega. Molekulid hakkavad kiiremini liikuma ja juhi temperatuur tõuseb.`],
  ['Kasutamine', R`Hõõglambid, küttekehad, elektrikeevitus.`]
], { src: 'LAJSA11, lk 5' });

A(145, [
  ['Keemiline toime', R`Elektrivoolu läbiminekul võib muutuda aine keemiline koostis.`],
  ['Elektrolüüs', R`Ainete lagundamine ja/või eraldamine elektrivoolu toimel. Näide: vaskkloriidilahuse elektrolüüs.`],
  ['Kasutamine', R`Esemete katmine metallikihiga, metallide eraldamine maakidest (näiteks alumiiniumi tootmine).`]
], { src: 'LAJSA11, lk 5–6' });

A(146, [
  ['Selgitus', R`Paigalseisvat laengut ümbritseb elektriväli, liikuva laengu ümber tekib lisaks magnetväli. Seega ümbritseb magnetväli igasugust vooluga juhti.`],
  ['Kasutamine', R`Elektromagnetid ja elektrimootorid.`]
], { src: 'LAJSA11, lk 6' });

A(147, [
  ['Ampri definitsioon', R`Kui kaks lõpmata pikka ja lõpmata peenikest paralleelset juhet on teineteisest ühe meetri kaugusel, neid läbib ühesugune vool ja juhtmete igale meetripikkusele lõigule mõjub magnetiline jõud $2\cdot10^{-7}$ N, siis on voolutugevus neis juhtmetes üks amper.`]
], { src: 'LAJSA11, lk 6' });

A(148, [
  ['Kuloni definitsioon', R`Üks kulon on laeng, mis läbib juhtme ristlõiget ühe sekundi jooksul siis, kui voolutugevus juhtmes on 1 A: $$1\ \text{C} = 1\ \text{A}\cdot\text{s}$$`],
  ['Üldine seos', R`Vool $I$ viib aja $t$ jooksul läbi ristlõike laengu $q = It$. Ühele kulonile vastab umbes $6\cdot10^{18}$ elektroni laeng.`]
], { src: 'LAJSA11, lk 6' });

A(149, [
  ['Sõnastus', R`Voolutugevus läbi tarbija on võrdeline pingega tarbija klemmidel.`],
  ['Valem', R`$$I = \frac{U}{R}$$ $U$ on pinge tarbija klemmidel, $R$ tarbija takistus (ühik 1 Ω).`],
  ['Katse', R`Tarbija klemmidele antakse pinge $U$. Pinget mõõdab tarbijaga rööbiti ühendatud voltmeeter, voolu jadamisi ühendatud ampermeeter.`],
  ['Juhtme takistus', R`$R = \dfrac{\rho l}{S}$, kus $\rho$ on materjali eritakistus, $l$ juhtme pikkus, $S$ ristlõikepindala.`]
], { src: 'LAJSA11, lk 7', fig: FIG.ohm });

A(150, [
  ['Sõnastus', R`Juhis mingi aja vältel eraldunud soojushulk võrdub juhti läbiva voolutugevuse, juhi otstele rakendatud pinge ja selle aja korrutisega: $$Q = IUt$$`],
  ['Tuletuskäik', [
    R`Pinge on töö, mis kulub 1 C laengu viimiseks läbi juhi. Laengu $q$ viimiseks tuleb teha töö $A = qU$.`,
    R`Vool $I$ viib aja $t$ jooksul läbi juhi laengu $q = It$.`,
    R`Asendame: $A = IUt$.`,
    R`See töö kulub juhi takistuse ületamiseks ja muundub soojuseks, seega $Q = A = IUt$.`
  ]],
  ['Tarbijal eralduv võimsus', R`Jagame soojushulga ajaga ja kasutame Ohmi seadust: $$N = UI = I^2R = \frac{U^2}{R}$$`]
], { src: 'LAJSA11, lk 8' });

A(151, [
  ['Vabad laengukandjad', R`Metallides on vabadeks laengukandjateks vabad elektronid. Valentselektronid on aatomitega nõrgalt seotud ja liiguvad metalliioonidest kristallvõres vabalt ringi. Iga iooni kohta tuleb üks kuni kolm vaba elektroni, seepärast on metallid väga head juhid.`],
  ['Elektrivool metallis', R`Elektrivälja mõjul hakkavad vabad elektronid lisaks soojusliikumisele triivima väljale vastassuunas.`],
  ['Takistus ja temperatuur', R`Temperatuuri tõustes metallide takistus suureneb.`],
  ['Põhjendus', [
    R`Takistuse peamine põhjus on elektronide põrked metalliioonidega.`,
    R`Ioonid võnguvad oma asukoha ümber. Temperatuuri tõustes võnkeamplituud suureneb.`,
    R`Siis on tõenäolisem, et elektron põrkub iooniga, ja elektronide suunatud liikumine on rohkem takistatud.`
  ]]
], { src: 'LAJSA11, lk 1 ja 8–10', fig: FIG.metall });

A(152, [
  ['Laengukandjate teke', R`Elektrolüütide (alused, happed, soolad) lahustumisel vees lagunevad molekulid vastasmärgilisteks ioonideks. Seda nimetatakse elektrolüütiliseks dissotsiatsiooniks, näiteks $NaCl \to Na^+ + Cl^-$. Vabad laengukandjad on positiivsed ja negatiivsed ioonid, mis liiguvad elektriväljas vastassuundades.`],
  ['Takistus ja temperatuur', R`Temperatuuri tõustes elektrolüüdi eritakistus väheneb.`],
  ['Põhjendus', R`Kõrgemal temperatuuril kulgeb dissotsiatsioon intensiivsemalt ja vabade laengukandjate kontsentratsioon suureneb.`]
], { src: 'LAJSA11, lk 10' });

A(153, [
  ['Laengukandjate teke', [
    R`Pooljuhis (räni, germaanium) on aatomid seotud kovalentsete sidemetega: kahe naaberaatomi vahel on valentselektronide paar.`,
    R`Need elektronid on aatomitega nõrgalt seotud. Soojusliikumine võib mõne neist välja lüüa, temast saab vaba elektron.`,
    R`Vabanenud koht ehk auk käitub positiivse laenguna.`,
    R`Augu võib täita mõne naaberpaari elektron, seega liigub ka auk kristallis ringi.`
  ]],
  ['Vabad laengukandjad', R`Vabad elektronid ja augud.`],
  ['Takistus ja temperatuur', R`Temperatuuri tõustes pooljuhi eritakistus väheneb (eksponentsiaalselt).`],
  ['Põhjendus', R`Soojusliikumine muutub intensiivsemaks, rohkem elektrone lüüakse välja ning vabade elektronide ja aukude arv kasvab.`]
], { src: 'LAJSA11, lk 10–11' });

A(154, [
  ['Pinge', R`Summaarne töö, mis tehakse laengu 1 kulon viimiseks ühest punktist teise: $$U = \frac{A_\Sigma}{q}$$`],
  ['Potentsiaalide vahe', R`Elektriliste jõudude töö, mis tehakse laengu 1 kulon viimiseks ühest punktist teise: $$\Delta\varphi = \frac{A_e}{q}$$`],
  ['Elektromotoorjõud', R`Mitteelektriliste jõudude töö, mis tehakse laengu 1 kulon viimiseks ühest punktist teise: $$\varepsilon = \frac{A_{me}}{q}$$`]
], { src: 'LAJSA11, lk 11–12' });

A(155, [
  ['Sõnastus', R`Pinge vooluahela otstel (ahela kogutakistuse ja voolutugevuse korrutis) võrdub ahela otstele rakendatud potentsiaalide vahe ja ahelas sisalduvate elektromotoorjõudude summaga.`],
  ['Tuletuskäik', [
    R`Laengu $q$ viimisel läbi ahela teevad tööd elektrilised ja mitteelektrilised jõud: $A_\Sigma = A_e + A_{me}$.`,
    R`Pinge, potentsiaalide vahe ja elektromotoorjõu definitsioonidest: $qU = q\Delta\varphi + q\varepsilon$.`,
    R`Jagame laenguga: $U = \Delta\varphi + \varepsilon$.`,
    R`Ohmi seaduse järgi on pinge voolu ja kogutakistuse korrutis: $U = I(R + r)$.`,
    R`Kokku: $I(R + r) = \varphi_1 - \varphi_2 + \varepsilon$.`
  ]],
  ['Valem', R`$$U = I(R + r) = \varphi_1 - \varphi_2 + \varepsilon$$ $R$ on tarbijate kogutakistus, $r$ allikate summaarne sisetakistus, $\varphi_1$ ja $\varphi_2$ otspunktide potentsiaalid, $\varepsilon$ summaarne elektromotoorjõud.`]
], { src: 'LAJSA11, lk 12–13', fig: FIG.avatud });

A(156, [
  ['Sõnastus', R`Vooluringi läbiva voolu tugevuse korrutis tarbija takistuse ja elektromotoorjõu allika sisetakistuse summaga võrdub elektromotoorjõuga vooluringis.`],
  ['Valem', R`$$I(R + r) = \varepsilon\quad\Rightarrow\quad I = \frac{\varepsilon}{R + r}$$`],
  ['Põhjendus', R`Suletud vooluringis langevad ahela algus- ja lõpp-punkt kokku, seega $\varphi_1 = \varphi_2$ ja üldistatud Ohmi seadusest kaob potentsiaalide vahe.`]
], { src: 'LAJSA11, lk 13', fig: FIG.suletud });

A(157, [
  ['Sõnastus', R`Vooluringi igasse sõlme sisenevate voolude summa võrdub sellest sõlmest väljuvate voolude summaga. Sõlm on punkt, millest lähtub rohkem kui kaks juhet.`],
  ['Valem', R`$$\Sigma I_{sisse} = \Sigma I_{välja}$$`],
  ['Tuletuskäik', [
    R`Aja $t$ jooksul siseneb sõlme laeng $q_{sisse} = \Sigma I_{sisse}\,t$.`,
    R`Sama aja jooksul väljub laeng $q_{välja} = \Sigma I_{välja}\,t$.`,
    R`Laengud ei saa sõlme kuhjuda, laengu jäävuse seaduse järgi $q_{sisse} = q_{välja}$.`,
    R`Taandame aja: $\Sigma I_{sisse} = \Sigma I_{välja}$.`
  ]]
], { src: 'LAJSA11, lk 13–14', fig: FIG.solm });

A(158, [
  ['Sõnastus', R`Suletud vooluahelas asuvate allikate elektromotoorjõudude algebraline summa võrdub kõigil selle ahela tarbijatel ja elektromotoorjõu allikatel olevate pingelangude algebralise summaga.`],
  ['Valem', R`$$\sum_{i=1}^n\varepsilon_i = \sum_{i=1}^n i_ir_i + \sum_{j=1}^m I_jR_j$$ $\varepsilon_i$, $i_i$, $r_i$ on $i$-nda allika elektromotoorjõud, vool ja sisetakistus, $I_j$ ja $R_j$ on $j$-nda tarbija vool ja takistus.`],
  ['Tuletuskäik', [
    R`Joule’i-Lenzi seaduse järgi eraldub tarbijal soojus $Q = IUt$. Kuna $q = It$ ja $U = IR$, siis $Q = qIR$.`,
    R`Kui laeng $q$ läbib kogu suletud ahela, eraldub kokku $Q = q\left(\sum i_ir_i + \sum I_jR_j\right)$.`,
    R`Töö tehakse elektromotoorjõu allikate energia arvel: $A = q\sum\varepsilon_i$.`,
    R`Energia jäävuse seaduse järgi $A = Q$, laenguga jagades saame Kirchhoffi teise seaduse.`
  ]],
  ['Märkus', R`I seadus on laengu jäävuse, II seadus energia jäävuse seaduse erikuju.`]
], { src: 'LAJSA11, lk 14–15' });

A(159, [
  ['Voolutugevus', R`Igas ahela osas ühesugune: $I = \text{const}$. Laengud ei kuhju ja iga laeng läbib järjest kõik tarbijad.`],
  ['Kogutakistus', R`$$R = R_1 + R_2 + R_3 + \dots$$ Tarbijate lisamisel kogutakistus suureneb.`],
  ['Pinge', R`$$U = U_1 + U_2 + U_3 + \dots,\qquad U_i = IR_i$$ Pingelang tarbijal on võrdeline tema takistusega.`],
  ['Võimsus', R`$$N = N_1 + N_2 + N_3 + \dots,\qquad N_i = I^2R_i$$ Suurema takistusega tarbijal eraldub suurem võimsus.`]
], { src: 'LAJSA11, lk 15–17', fig: FIG.jada });

A(160, [
  ['Pinge', R`Kõigil tarbijatel ühesugune: $U = \text{const}$, sest kõik on ühendatud samade sõlmede A ja B vahele.`],
  ['Voolutugevus', R`$$I = I_1 + I_2 + I_3 + \dots,\qquad I_i = \frac{U}{R_i}$$ Vool läbi tarbija on pöördvõrdeline tema takistusega.`],
  ['Kogutakistus', R`$$\frac1R = \frac1{R_1} + \frac1{R_2} + \frac1{R_3} + \dots$$ Tarbijate lisamisel kogutakistus väheneb.`],
  ['Võimsus', R`$$N_i = UI_i = \frac{U^2}{R_i}$$ Suurem võimsus eraldub väiksema takistusega tarbijal.`]
], { src: 'LAJSA11, lk 17–19', fig: FIG.roop });

A(161, [
  ['Tuletuskäik', [
    R`Allika tehtud töö laengu $q$ viimiseks läbi vooluringi on $A = q\varepsilon$. Ajaga jagades saame koguvõimsuse $N = \varepsilon I$.`,
    R`Kasulik võimsus ehk tarbijal eralduv võimsus on $N_{kas} = UI$.`,
    R`Kasutegur on $\eta = \dfrac{N_{kas}}{N}\cdot100\% = \dfrac{U}{\varepsilon}\cdot100\%$.`,
    R`Asendame $U = IR$ ja $\varepsilon = I(R + r)$ ning taandame voolu: $\eta = \dfrac{R}{R + r}\cdot100\%$.`
  ]],
  ['Järeldus', R`Mida suurem on tarbija takistus, seda suurem on kasutegur. Ülejäänud võimsus kulub vooluallika soojendamiseks.`]
], { src: 'LAJSA11, lk 19–21' });

A(162, [
  ['Kasuliku võimsuse valem', R`$N_{kas} = I^2R$, kus $I = \dfrac{\varepsilon}{R + r}$: $$N_{kas} = \frac{\varepsilon^2R}{(r + R)^2}$$`],
  ['Maksimumi leidmine', [
    R`Maksimumi kohal on tuletis tarbija takistuse järgi null: $\dfrac{dN_{kas}}{dR} = 0$.`,
    R`Jagatise tuletis: $\dfrac{dN_{kas}}{dR} = \dfrac{\varepsilon^2(r + R)^2 - 2\varepsilon^2R(r + R)}{(r + R)^4} = \dfrac{\varepsilon^2(r - R)}{(r + R)^3}$.`,
    R`See on null, kui $R = r$.`,
    R`Asendame kasuliku võimsuse valemisse: $N_{kas,max} = \dfrac{\varepsilon^2}{4r}$.`
  ]],
  ['Järeldus', R`Kasulik võimsus on suurim, kui tarbija takistus võrdub allika sisetakistusega. Kasutegur on siis ainult 50%.`]
], { src: 'LAJSA11, lk 21–22', fig: FIG.kasvoimsus });

A(163, [
  ['Mis see on', R`Lühiühendus ehk lühis on olukord, kus tarbija takistus on null, $R = 0$.`],
  ['Vool ja koguvõimsus', R`Vool on suurim: $I = \dfrac{\varepsilon}{r}$. Koguvõimsus $N = \dfrac{\varepsilon^2}{r + R}$ on samuti maksimaalne: $N = \dfrac{\varepsilon^2}{r}$.`],
  ['Kasutegur', R`Null. Kogu võimsus eraldub ainult vooluallikal, mis võib ülekuumenemise tõttu läbi põleda.`]
], { src: 'LAJSA11, lk 22' });
})();
