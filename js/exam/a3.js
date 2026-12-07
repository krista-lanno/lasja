/* Eksami vastused 64...116: aine ehitus, soojus, vedelikud, ideaalne gaas, termodünaamika. Konspektid LAJSA8, LAJSA9. */
(function () {
const R = String.raw;

A(64, [
  ['Demokritose seisukohad', R`<ol>
<li>Kõik ained koosnevad üliväikestest osakestest ehk molekulidest.</li>
<li>Molekulide vahel mõjuvad tõmbejõud. Nende mõjuulatus on samas suurusjärgus molekulide mõõtmetega.</li>
<li>Molekulid on pidevas kaootilises liikumises. Temperatuuri tõustes nende kiirus kasvab.</li></ol>`]
], { src: 'LAJSA8, lk 1' });

A(65, [
  ['Tahke olek', R`Molekulide vahekaugused on samas suurusjärgus molekulide mõõtmetega ja tõmbejõud on tugevad. Igal molekulil on kindel asukoht, mille ümber ta võngub. Tahkel ainel on kindel kuju ja ruumala.`],
  ['Kristallid', R`Molekulid paiknevad korrapäraselt, seepärast on ka kristalli väliskuju korrapärane. Näited: keedusool (NaCl), kvartsikristall.`],
  ['Amorfsed ained', R`Molekulid paiknevad ebakorrapäraselt. Näited: kvartsklaas, tavaline klaas, vaha, pigi.`]
], { src: 'LAJSA8, lk 1–2 ja 6', fig: FIG.kristall });

A(66, [
  ['Vedel olek', R`Molekulide vahekaugus on samas suurusjärgus molekulide mõõtmetega, tõmbejõud on nõrgad. Molekulid võivad liikuda vedeliku piires. Vedelikul on kindel ruumala, aga kuju puudub.`],
  ['Gaasiline olek', R`Vahekaugused on kümneid kordi suuremad molekulide mõõtmetest, tõmbejõud puuduvad. Molekulide liikumine pole millegagi piiratud. Gaasil puuduvad kuju ja ruumala.`],
  ['Plasmaolek', R`Ioniseeritud gaas. Kõrgel temperatuuril lagunevad molekulid positiivseteks ja negatiivseteks ioonideks ning elektronideks.`]
], { src: 'LAJSA8, lk 2–3' });

A(67, [
  ['Temperatuur', R`Molekulide kineetilise energia mõõt. Mida kõrgem on temperatuur, seda kiiremini liiguvad molekulid.`],
  ['Difusioon', R`Ainete iseeneslik segunemine molekulide soojusliikumise tõttu.`],
  ['Näited', R`<ul><li>Vedelikku tilgutatud värv levib laiali, kõrgemal temperatuuril kiiremini.</li><li>Mitu aastat kokku surutud poleeritud plii- ja vaskplaat jäid üksteise külge kinni ja puutekohas tekkis plii ja vase sulam.</li></ul>`]
], { src: 'LAJSA8, lk 3' });

A(68, [
  ['Seos', R`Molekulide soojusliikumise kineetiline energia on võrdeline aine temperatuuriga.`],
  ['Põhjendus', R`Difusioonikatsed näitasid, et molekulide kiirus on võrdeline ruutjuurega temperatuurist. Kineetiline energia on võrdeline kiiruse ruuduga, seega temperatuuriga.`],
  ['Absoluutne nulltemperatuur', R`Madalaim võimalik temperatuur −273 °C. Seal on molekulide kineetiline energia null, molekulid seisavad paigal. Madalamat ei saa olla, sest kineetiline energia $mv^2/2$ ei saa olla negatiivne.`],
  ['Kelvini skaala', R`Absoluutne null on Kelvini skaala nullpunkt: $T = t + 273$, kus $T$ on temperatuur kelvinites ja $t$ Celsiuse kraadides.`]
], { src: 'LAJSA8, lk 3–4' });

A(69, [
  ['Valem', R`$$Q = mc(t_2 - t_1)$$`],
  ['Selgitused', R`$m$ on aine mass, $c$ aine erisoojus, $t_1$ alg- ja $t_2$ lõpptemperatuur. Jahtumisel vabaneb sama soojushulk uuesti.`],
  ['Näide', R`Vee erisoojus on 4200 J/(kg·°C): 1 kg vee soojendamiseks 1 °C võrra kulub 4200 J. See on suurem kui enamikul ainetel, seepärast on vesi hea soojuskandja.`]
], { src: 'LAJSA8, lk 4' });

A(70, [
  ['Sulamine', R`Aine üleminek tahkest olekust vedelasse. Molekulide kiirus on nii suur, et tõmbejõud ei suuda neid enam oma kohal hoida.`],
  ['Tahkumine', R`Sulamise pöördprotsess: üleminek vedelast olekust tahkesse.`],
  ['Kristalli sulamine', R`Kõik molekulid on korrapäraselt ja ühesuguse arvu naabritega, seega hoiavad neid ühesugused jõud. Järelikult lahkuvad kõik oma kohalt samal temperatuuril: kristallil on kindel sulamistemperatuur. Sulamise ajal temperatuur ei muutu, sest kogu soojus kulub molekulide lahtirebimiseks.`],
  ['Amorfse aine sulamine', R`Kindlat sulamistemperatuuri ei ole. Molekulidel on erinev arv naabreid, seega lahkuvad nad oma kohalt erineval temperatuuril. Aine muutub soojendamisel järjest plastsemaks ja läheb sujuvalt üle vedelikuks.`]
], { src: 'LAJSA8, lk 4–6' });

A(71, [
  ['Valem', R`$$Q = \lambda m$$`],
  ['Selgitused', R`$m$ on aine mass, $\lambda$ aine sulamissoojus. Valem kehtib aine kohta, mis on juba sulamistemperatuurini kuumutatud.`],
  ['Näide', R`1 kg nullkraadise jää sulatamiseks kulub 330 000 J. Jää temperatuur sulamise ajal ei muutu.`]
], { src: 'LAJSA8, lk 5' });

A(72, [
  ['Protsessi käik', [
    R`Vedeliku jahutamisel langeb tema temperatuur kuni sulamistemperatuurini.`,
    R`Sulamistemperatuuril hakkavad molekulid uuesti kristalle moodustama.`,
    R`Vabaneb soojus, mis enne kulus kristalli sulatamiseks (energia jäävus), seepärast temperatuur jahutamisest hoolimata ei lange.`,
    R`Kui kogu vedelik on tahkunud, hakkab temperatuur uuesti langema.`
  ]]
], { src: 'LAJSA8, lk 5–6' });

A(73, [
  ['Aurumine', R`Aine üleminek vedelast olekust gaasilisse. Vedeliku pinnalt lendavad välja molekulid, mille kiirus on juhuslikult nii suur, et nad suudavad ületada molekulidevahelised tõmbejõud. Seepärast vedeliku temperatuur aurumisel väheneb.`],
  ['Kondenseerumine', R`Vastupidine protsess: üleminek gaasilisest olekust vedelasse.`]
], { src: 'LAJSA8, lk 6' });

A(74, [
  ['Aurumist kiirendavad', R`<ol><li>kõrgem temperatuur,</li><li>suurem vaba pind,</li><li>nõrgemad tõmbejõud molekulide vahel,</li><li>tuul vedeliku vaba pinna kohal.</li></ol>`]
], { src: 'LAJSA8, lk 6' });

A(75, [
  ['Keemine', R`Molekulide väljalendamine vedeliku pinnalt ja seest. Temperatuuri, mil see toimub, nimetatakse keemistemperatuuriks. Keemise ajal temperatuur ei muutu.`],
  ['Aurustamiseks vajalik soojushulk', R`$$Q = Lm$$ $m$ on vedeliku mass, $L$ aurustumissoojus. Kehtib juba keemistemperatuurini kuumutatud vedeliku kohta.`],
  ['Keemistemperatuur ja õhurõhk', R`Rõhu kasvades keemistemperatuur reeglina tõuseb. Merepinna lähedal (1 atm) keeb vesi 100 °C juures, Mount Everesti tipus (0,35 atm) juba 70 °C juures.`]
], { src: 'LAJSA8, lk 6–7' });

A(76, [
  ['Graafiku lõigud', [
    R`Tahke aine soojeneb: soojus kulub molekulide võnkumise kiirendamiseks, temperatuur tõuseb.`,
    R`Sulamine: temperatuur püsib sulamistemperatuuril, kogu soojus kulub molekulide üksteise küljest lahti rebimiseks.`,
    R`Vedelik soojeneb: temperatuur tõuseb uuesti.`,
    R`Keemine: temperatuur püsib keemistemperatuuril, kogu soojus kulub molekulide eemaldamiseks vedelikust.`,
    R`Gaas soojeneb: kui kogu vedelik on aurustunud, tõuseb temperatuur jälle.`
  ]]
], { src: 'LAJSA8, lk 5–7', fig: FIG.sulamine });

A(77, [
  ['Sublimatsioon', R`Aine üleminek tahkest olekust otse gaasilisse. See vajab lisasoojust molekulidevaheliste tõmbejõudude ületamiseks. Näited: süsihappelumi, kristalne jood, naftaliin, talvel väljas kuivav jäätunud pesu.`],
  ['Härmatumine', R`Vastupidine protsess: gaasist otse tahkesse. Soojus vabaneb. Näited: lumehelveste teke pilvedes, härmatis külmadel kehadel.`]
], { src: 'LAJSA8, lk 7–8' });

A(78, [
  ['Definitsioon', R`Latentne ehk varjatud soojus on soojus, mis neeldub või vabaneb aine üleminekul ühest olekust teise. Aine temperatuur seejuures ei muutu.`],
  ['Praktilised näited', R`<ul>
<li><b>Veeaur soojuskandjana.</b> 1 kg vee aurustamiseks kulub 2,3 MJ, kuumutamiseks 20 kraadilt 100 kraadini ainult 0,34 MJ. Aur kannab palju rohkem soojust. Samal põhjusel on auru põletus ohtlikum kui kuuma vee oma.</li>
<li><b>Jahutamine lumega.</b> Keha jahtub nullkraadises lumes kiiremini kui nullkraadises vees, sest soojust kulub ka lume sulatamiseks.</li>
<li><b>Jahutamine märja riidega.</b> Aurustuv vesi viib latentse soojuse kaasa.</li>
<li><b>Higistamine.</b> Keha jahtub higi aurumisel.</li></ul>`]
], { src: 'LAJSA8, lk 8–9' });

A(79, [
  ['Kuidas soojus üles liigub', [
    R`Päikesekiirgus soojendab veekogu pinda ja osa veest aurustub. Vee kohale tekib soe ja niiske õhk.`,
    R`Sooja õhu tihedus on väiksem, ta kerkib üles ja viib veeauru kaasa.`,
    R`Kõrgemal on külmem, õhk jahtub ning veeaur kondenseerub või härmatub.`,
    R`Vabaneb latentne soojus (2,3 MJ/kg kondenseerumisel, 2,7 MJ/kg härmatumisel) ja troposfääri ülaosa temperatuur tõuseb.`
  ]],
  ['Tagajärg', R`Õhutemperatuur langeb kõrgusega umbes 6,5 kraadi kilomeetri kohta. Kuiva atmosfääri korral oleks langus umbes 10 kraadi kilomeetri kohta.`]
], { src: 'LAJSA8, lk 9', note: R`Küsimuste failis on „metroloogias“, konspektis on see peatükk „Latentse soojuse tähtsus meteoroloogias“.` });

A(80, [
  ['Definitsioon', R`Soojusjuhtivus on soojusenergia iseeneslik ülekandumine kuumemalt kehalt külmemale molekulidevaheliste põrgete kaudu.`],
  ['Mehhanism', [
    R`Temperatuur mõõdab molekulide keskmist kineetilist energiat, seega kuumemas osas liiguvad molekulid kiiremini kui külmemas.`,
    R`Osade piiril põrkub kiire molekul aeglasega ja annab osa oma kineetilisest energiast ära.`,
    R`Aeglasem molekul hakkab kiiremini liikuma, kiirem jääb aeglasemaks.`,
    R`Külmema osa temperatuur tõuseb ja kuumema osa temperatuur langeb.`
  ]]
], { src: 'LAJSA8, lk 9–11', note: R`Konspekti lk 11 lauses on vasak ja parem pool vahetusse läinud. Joonise järgi on kuumem pool vasakul, seega tema temperatuur langeb.` });

A(81, [
  ['Head soojusjuhid', R`Metallid. Soojust kannavad seal põhiliselt vabad elektronid, mis liiguvad kiiresti kogu metalli ulatuses. Reeglina juhib metall soojust seda paremini, mida paremini ta juhib elektrit.`],
  ['Halvad soojusjuhid', R`Gaasid ja vedelikud, samuti õhuvahesid sisaldavad poorsed ained: riie, vatt, penoplast, kivivill. Neid kasutatakse soojusisolatsiooniks.`]
], { src: 'LAJSA8, lk 11' });

A(82, [
  ['Valem', R`Aja $\Delta t$ jooksul läbi õhukese plaadi läinud soojushulk: $$Q = \frac{T_1 - T_2}{\Delta x}\,S\lambda\,\Delta t$$`],
  ['Selgitused', R`$T_1$ ja $T_2$ on temperatuurid kahel pool plaati, $\Delta x$ plaadi paksus, $S$ pindala, $\lambda$ soojusjuhtivustegur. Plaadi paksus on palju väiksem tema teistest mõõtmetest.`]
], { src: 'LAJSA8, lk 11–12', fig: FIG.fourier });

A(83, [
  ['Definitsioon', R`Konvektsioon on soojuse edasikandumine vedelikes ja gaasides ainehulkade liikumise vahendusel.`],
  ['Kuidas toimub', [
    R`Ainehulk soojeneb ja paisub, tema tihedus väheneb.`,
    R`Üleslükkejõud paneb soojema ainehulga ülespoole liikuma, soojus läheb kaasa.`,
    R`Asemele tulevad mujalt külmemad ainehulgad.`
  ]],
  ['Eeltingimus', R`Gravitatsioon. Ilma selleta ei tekiks üleslükkejõudu.`]
], { src: 'LAJSA8, lk 13' });

A(84, [
  ['Päeval', [
    R`Päike soojendab maad ja vett. Maapinna erisoojus on väiksem, seega soojeneb ta kiiremini.`,
    R`Maa kohal soojenenud õhk on väiksema tihedusega ja kerkib üles.`,
    R`Asemele tuleb külmem õhk mere poolt: päeval puhub briis merelt maale.`
  ]],
  ['Öösel', [
    R`Maapind jahtub kiiremini kui vesi.`,
    R`Nüüd on soojem õhk vee kohal ja kerkib seal üles.`,
    R`Asemele liigub külmem õhk maa kohalt: öösel puhub briis maalt merele.`
  ]]
], { src: 'LAJSA8, lk 13–14', fig: FIG.briis });

A(85, [
  ['Definitsioon', R`Soojuskiirgus on elektromagnetiline kiirgus, mis tekib aatomite või molekulide soojusliikumise tõttu aines. Seda kiirgab iga keha, mille temperatuur on ümbritseva keskkonna omast kõrgem. Levib vaakumis ja gaasides.`],
  ['Omadused', R`<ol><li>Temperatuuri tõustes suureneb kiiratavate lainete sagedus.</li><li>Temperatuuri tõustes suureneb pinna kiirgustugevus.</li><li>Kehad, mis neelavad kiirgust paremini, ka kiirgavad paremini.</li></ol>`]
], { src: 'LAJSA8, lk 14' });

A(86, [
  ['Absoluutselt must keha', R`Keha, mis neelab kogu temale langeva elektromagnetkiirguse. Ligilähedane näide: tahm (neelab umbes 96%).`],
  ['Absoluutselt valge keha', R`Keha, mis peegeldab kogu temale langeva elektromagnetkiirguse tagasi. Ligilähedased näited: lumi, poleeritud hõbe.`],
  ['Absoluutselt läbipaistev keha', R`Keha, mis laseb läbi kogu temale langeva elektromagnetkiirguse. Ligilähedane näide: klaas nähtava valguse korral (ultraviolettkiirguse ta neelab).`]
], { src: 'LAJSA8, lk 15' });

A(87, [
  ['Märgamine', R`Vedelik jääb tahke pinna külge kinni ja valgub mööda seda laiali. Toimub siis, kui vedeliku ja tahke aine molekulide vahelised tõmbejõud on tugevamad kui vedelikumolekulide omavahelised. Näide: vesi märgab klaasi ja puitu.`],
  ['Mittemärgamine', R`Vedelik püüab tahkel pinnal võtta kera kuju (raskusjõud surub selle püstsihis kokku). Toimub siis, kui vedelikumolekulide omavahelised tõmbejõud on tugevamad. Näited: elavhõbe klaasil, vesi rasvasel pinnal.`],
  ['Rakendus', R`Pesuvahendi lahus märgab rasva, seepärast saab temaga rasvaseid nõusid pesta.`]
], { src: 'LAJSA8, lk 15–16' });

A(88, [
  ['Selgitus', [
    R`Naabermolekulide vahel mõjuvad vedelikus suhteliselt tugevad tõmbejõud.`,
    R`Vedeliku sees on molekul igalt poolt ümbritsetud naabritega, tõmbejõudude resultant on null.`,
    R`Pinnal olevast molekulist kõrgemal naabreid ei ole. Resultant ei ole null ja on suunatud vedeliku sisse.`,
    R`Selle tulemusel tekib mõne molekuli paksune pinnakiht, kus molekulid paiknevad tihedamalt kui vedeliku sees.`
  ]],
  ['Omadused', R`Pinnakiht käitub nagu elastne kile ja suudab kanda kergeid esemeid, näiteks nööpnõela, kirjaklambrit või vesijooksikut. Pinnakile tõmbub võimalikult väikesele pindalale, seepärast püüavad tilgad võtta kera kuju.`]
], { src: 'LAJSA8, lk 16–18', fig: FIG.pind });

A(89, [
  ['Valem', R`$$F_{pp} = \sigma l$$ $\sigma$ on vedeliku pindpinevustegur, $l$ keha ja vedeliku kokkupuutepinna kontuuri pikkus.`],
  ['Tähendus', R`Pindpinevusjõud ei lase vedeliku pinnale asetatud kehal läbi pinna vajuda. Kui raskusjõud on suurem kui pindpinevusjõu ja üleslükkejõu summa, siis keha upub.`]
], { src: 'LAJSA8, lk 18' });

A(90, [
  ['Definitsioon', R`Kapillaarsus on vedelike tõusmine või langemine peenikestes torudes (kapillaarides) pindpinevusjõudude toimel.`],
  ['Märgav vedelik', R`Tõuseb torus välispinnast kõrgemale, seda kõrgemale, mida peenem on toru. Näide: klaastoru vees.`],
  ['Mittemärgav vedelik', R`Jääb torus välispinnast madalamale. Näide: klaastoru elavhõbedas.`]
], { src: 'LAJSA8, lk 18–19', fig: FIG.kapill });

A(91, [
  ['Tuletuskäik', [
    R`Torus (raadius $r$) olevale vedelikule mõjub üles pindpinevusjõud $F_{pp} = \sigma l$, kus $l = 2\pi r$ on toru ümbermõõt.`,
    R`Alla mõjub raskusjõud $mg = \rho Vg$, kus vedelikusamba ruumala on $V = \pi r^2h$.`,
    R`Suurimal kõrgusel on jõud tasakaalus: $2\pi r\sigma = \rho\pi r^2hg$.`,
    R`Avaldame kõrguse: $h = \dfrac{2\sigma}{\rho gr}$.`
  ]],
  ['Järeldus', R`Tõusukõrgus on pöördvõrdeline toru raadiusega. Mittemärgava vedeliku korral tuleb kõrgus negatiivne.`]
], { src: 'LAJSA8, lk 19–20', fig: FIG.tous });

A(92, [
  ['Ideaalne gaas on gaas, mille puhul', R`<ol>
<li>molekule vaadeldakse punktmassidena (omaruumala ei arvestata),</li>
<li>molekulide omavahelisi põrkeid ja põrkeid teiste kehadega vaadeldakse absoluutselt elastsetena,</li>
<li>molekulidevahelisi tõmbejõude ei arvestata.</li></ol>`],
  ['Millal sobib', R`Küllaltki täpselt normaalrõhul ($10^5$ Pa) ja temperatuuril umbes 300 K. Ei sobi väga tugevasti kokku surutud gaasi ega väga kõrgete temperatuuride korral.`]
], { src: 'LAJSA9, lk 1' });

A(93, [
  ['Tuletuskäik', [
    R`Gaasi rõhk tekib molekulide löökidest vastu seina. Ta sõltub ühe löögi tugevusest ja ajaühikus põrkuvate molekulide arvust.`,
    R`Löögi tugevuse määrab molekuli impulss $m_0v$, seega on see võrdeline massi ja kiirusega.`,
    R`Põrgete arv ajaühikus on võrdeline molekulide kiiruse $v$ ja kontsentratsiooniga $n = N/V$.`,
    R`Kokku: $p \sim m_0v^2n$.`,
    R`Seinaga põrkudes muutub ainult seinaga ristuv kiiruse projektsioon $v_x$, seega $p = m_0v_x^2n$.`,
    R`Molekulid liiguvad kaootiliselt: $\overline{v_x^2} = \overline{v_y^2} = \overline{v_z^2}$, seega $\overline{v^2} = 3\overline{v_x^2}$.`,
    R`Asendame ja saame $p = \dfrac{1}{3}m_0v^2n$.`
  ]],
  ['Tulemus', R`$$p = \frac{1}{3}m_0v^2n$$ $m_0$ on ühe molekuli mass, $v$ molekulide keskmine kiirus, $n$ kontsentratsioon. See on molekulaarkineetilise teooria põhivõrrand.`]
], { src: 'LAJSA9, lk 2–5', fig: FIG.seinaporge });

A(94, [
  ['Kineetilise energia kaudu', R`Kulgliikumise keskmine energia on $e_{kulg} = \dfrac{m_0v^2}{2}$. Asendame selle valemisse $p = \frac13m_0v^2n$: $$p = \frac{2}{3}e_{kulg}\,n$$ See ei sisalda molekuli massi, seega sobib ka gaaside segu jaoks.`],
  ['Tiheduse kaudu', R`Kuna $n = N/V$ ja $m_0N = m$, siis $p = \dfrac{mv^2}{3V}$ ning $$p = \frac{\rho v^2}{3}$$`],
  ['Järeldus', R`Rõhu ja tiheduse järgi saab arvutada molekulide keskmise kiiruse: $v = \sqrt{\dfrac{3p}{\rho}}$.`]
], { src: 'LAJSA9, lk 5–6', note: R`Konspekti vahesammus on trükiviga ($mv^2/2V$), õige on $mv^2/3V$. Lõppvalem (8.3) on konspektis õige.` });

A(95, [
  ['Aine siseenergia', R`Aine molekulide kineetiliste ja potentsiaalsete energiate summa, mis on arvutatud selle keha masskeskme suhtes.`],
  ['Ideaalse gaasi siseenergia', R`Gaasimolekulide kineetiliste energiate summa: $E_s = Ne_k = N(e_{kulg} + e_{pöörd})$. Potentsiaalset energiat ei ole, sest molekulide vahel vastasmõju puudub.`]
], { src: 'LAJSA9, lk 6' });

A(96, [
  ['Kulgliikumine', R`$$e_{kulg} = \frac{3}{2}kT$$`],
  ['Pöördliikumine', R`$$e_{pöörd} = \frac{i_p}{2}kT$$`],
  ['Summaarne kineetiline energia', R`$$e_k = \frac{3 + i_p}{2}kT$$ $T$ on temperatuur kelvinites, $k = 1.38\cdot10^{-23}\ \text{J/K}$ Boltzmanni konstant, $i_p$ pöördliikumise vabadusastmete arv.`]
], { src: 'LAJSA9, lk 6–8' });

A(97, [
  ['Vabadusastmete arv', R`Vähim sõltumatute parameetrite arv, millega saab süsteemi olekut üheselt määrata. Kulgliikumise vabadusastmeid on molekulil alati 3.`],
  ['Üheaatomiline molekul', R`Heelium, neoon, argoon: molekul on nagu punkt ja ei saa pöörelda. $i_p = 0$, $e_k = \dfrac32kT$.`],
  ['Kaheaatomiline või sirge molekul', R`$O_2$, CO, samuti sirge kolmeaatomiline $CO_2$: ei saa pöörelda ümber aatomeid ühendava telje. $i_p = 2$, $e_k = \dfrac52kT$.`],
  ['Mittesirge mitmeaatomiline molekul', R`Veeaur $H_2O$: $i_p = 3$, $e_k = 3kT$.`],
  ['Võnkumine', R`Aatomite võnkumisega tuleb arvestada alles kõrgel temperatuuril, normaaltingimustel mitte.`]
], { src: 'LAJSA9, lk 7–8' });

A(98, [
  ['Tuletuskäik', [
    R`Alustame rõhu valemist $p = \dfrac23e_{kulg}n$.`,
    R`Asendame kontsentratsiooni $n = \dfrac{N}{V}$: $p = \dfrac{2e_{kulg}N}{3V}$.`,
    R`Asendame $e_{kulg} = \dfrac32kT$ ja taandame: $p = \dfrac{kTN}{V}$.`,
    R`Avaldame molekulide arvu: $N = \dfrac{pV}{kT}$.`
  ]],
  ['Avogadro seadus', R`Kui kahe gaasikoguse rõhud, ruumalad ja temperatuurid on võrdsed, siis sisaldavad nad ühepalju molekule. Põhjendus: valemis ei ole midagi, mis sõltuks gaasi liigist.`]
], { src: 'LAJSA9, lk 8–9' });

A(99, [
  ['Põhimõte', [
    R`Võtame võrdse ruumalaga gaasikogused (nt õhupallid) samal rõhul ja temperatuuril.`,
    R`Avogadro seaduse järgi on neis ühepalju molekule.`,
    R`Järelikult on gaasi mass igas pallis võrdeline selle gaasi molekulmassiga.`,
    R`Kaalume gaasid: masside suhe ongi molekulmasside suhe.`
  ]],
  ['Näide', R`Heeliumi mass on 8 korda väiksem kui sama ruumala hapniku mass ja 4,5 korda väiksem kui veeauru mass. Seega on hapnikumolekul heeliumimolekulist 8 korda ja veemolekul 4,5 korda raskem.`]
], { src: 'LAJSA9, lk 9–10' });

A(100, [
  ['Arutluskäik', [
    R`Katse näitab: vesinik ja hapnik reageerivad täielikult siis, kui võrdsel rõhul ja temperatuuril on vesiniku ruumala kaks korda suurem hapniku ruumalast.`,
    R`Avogadro seaduse järgi on siis ka vesinikumolekule kaks korda rohkem kui hapnikumolekule.`,
    R`Pärast jahutamist esialgse temperatuurini on tekkinud veeauru ruumala võrdne vesiniku esialgse ruumalaga.`,
    R`Seega on veeaurus sama palju molekule kui oli vesinikus ja kaks korda rohkem kui oli hapnikus.`,
    R`Kahest vesinikumolekulist ja ühest hapnikumolekulist tekib kaks veemolekuli: $2H_2 + O_2 \to 2H_2O$.`
  ]]
], { src: 'LAJSA9, lk 10–11', fig: FIG.vesi, note: R`Konspekti viimases lauses on kirjas, et kaks vesiniku- ja üks hapnikumolekul kulub ühe veemolekuli tekkeks. Konspekti enda joonise 8.6 ja ruumalade järgi tekib neist kaks veemolekuli.` });

A(101, [
  ['Üks mool', R`Ainehulk, mis sisaldab sama palju molekule, kui on aatomeid kaheteistkümnes grammis süsinikus, s.t $6.02\cdot10^{23}$.`],
  ['Mooli mass', R`Ühe mooli aine mass grammides võrdub aine molekulmassiga. Näiteks 1 mool süsinikku on 12 g.`],
  ['Avogadro arv', R`Molekulide arv ühes moolis: $N_A = 6.02\cdot10^{23}\ \text{mol}^{-1}$.`]
], { src: 'LAJSA9, lk 11' });

A(102, [
  ['Tuletuskäik', [
    R`Avogadro valemist $N = \dfrac{pV}{kT}$ saame $\dfrac{pV}{T} = Nk$.`,
    R`Molekulide arvu asendame mõõdetavate suurustega. Moolide arv on $\dfrac{m}{\mu}$, seega $N = \dfrac{m}{\mu}N_A$.`,
    R`Asendame: $\dfrac{pV}{T} = \dfrac{mN_Ak}{\mu}$.`,
    R`Tähistame universaalse gaasikonstandi $R = N_Ak = 8.31\ \dfrac{\text{J}}{\text{K}\cdot\text{mol}}$.`,
    R`Saame $\dfrac{pV}{T} = \dfrac{mR}{\mu}$.`
  ]],
  ['Selgitused', R`$p$ on rõhk, $V$ ruumala, $T$ temperatuur kelvinites, $m$ gaasi mass, $\mu$ molaarmass. Gaaside segu korral $\dfrac{pV}{T} = R\sum\dfrac{m_i}{\mu_i}$.`]
], { src: 'LAJSA9, lk 11–12' });

A(103, [
  ['Sõnastus', R`Kui mingi gaasikogusega ei toimu keemilisi reaktsioone, siis selle rõhu ja ruumala korrutis jagatud temperatuuriga on konstantne suurus.`],
  ['Valem', R`$$\frac{p_1V_1}{T_1} = \frac{p_2V_2}{T_2}$$ Indeks 1 tähistab olekut enne ja indeks 2 pärast protsessi.`],
  ['Põhjendus', R`Suletud mahutis gaasi mass ja molaarmass ei muutu, seega on Mendelejev-Clapeyroni võrrandi parem pool $mR/\mu$ konstant.`]
], { src: 'LAJSA9, lk 12' });

A(104, [
  ['Definitsioon', R`Protsess, mille käigus ei muutu gaasi temperatuur.`],
  ['Valem (Boyle’i-Mariotte’i seadus)', R`Rõhu ja ruumala korrutis on konstantne: $$T = \text{const}\ \Rightarrow\ pV = \frac{mRT}{\mu} = \text{const},\qquad p_1V_1 = p_2V_2$$`],
  ['Graafik', R`$p = \dfrac{mRT}{\mu V}$ on pöördvõrdeline sõltuvus, kõverat nimetatakse isotermiks. Kõrgemal temperatuuril on isoterm kõrgemal.`],
  ['Näide', R`Gaasi aeglane kokkusurumine silindris, mille seinad juhivad hästi soojust.`]
], { src: 'LAJSA9, lk 13', fig: FIG.isoterm, note: R`Konspektis nimetatakse seda kõverat parabooliks, aga pöördvõrdelise sõltuvuse graafik on hüperbool.` });

A(105, [
  ['Definitsioon', R`Protsess, mille käigus ei muutu gaasi rõhk.`],
  ['Valem (konspektis Charles’i seadus)', R`Ruumala ja temperatuuri jagatis on konstantne: $$p = \text{const}\ \Rightarrow\ \frac{V}{T} = \frac{mR}{\mu p} = \text{const},\qquad \frac{V_1}{T_1} = \frac{V_2}{T_2}$$`],
  ['Graafik', R`$V = \dfrac{mR}{p\mu}T$ on nullpunkti läbiv sirge ehk isobaar. Mida suurem rõhk, seda väiksem tõus.`],
  ['Näide', R`Gaasi kuumutamine hermeetilises silindris, mille kolb saab vabalt liikuda.`]
], { src: 'LAJSA9, lk 13–15', fig: FIG.isobaar });

A(106, [
  ['Definitsioon', R`Protsess, mille käigus ei muutu gaasi ruumala.`],
  ['Valem (konspektis Gay-Lussaci seadus)', R`Rõhu ja temperatuuri jagatis on konstantne: $$V = \text{const}\ \Rightarrow\ \frac{p}{T} = \frac{mR}{\mu V} = \text{const},\qquad \frac{p_1}{T_1} = \frac{p_2}{T_2}$$`],
  ['Graafik', R`$p = \dfrac{mR}{V\mu}T$ on nullpunkti läbiv sirge ehk isohoor. Mida suurem ruumala, seda väiksem tõus.`],
  ['Näide', R`Gaasi kuumutamine hermeetiliselt suletud, konstantse ruumalaga anumas.`]
], { src: 'LAJSA9, lk 15–16', fig: FIG.isohoor });

A(107, [
  ['Tuletuskäik', [
    R`Gaas on kolviga silindris. Rõhk on $p$ ja kolvi pindala $S$, seega mõjub kolvile jõud $F = pS$.`,
    R`Kolb liigub väikese teepikkuse $ds$ võrra, nii et rõhku võib lugeda konstantseks. Töö on $dA = F\,ds = pS\,ds$.`,
    R`Korrutis $S\,ds$ on ruumala juurdekasv $dV$, seega $dA = p\,dV$.`,
    R`Lõpliku paisumise töö saame integreerides: $A = \displaystyle\int_{V_1}^{V_2}p(V)\,dV$.`
  ]],
  ['Selgitused', R`$V_1$ on algruumala, $V_2$ lõppruumala. Rõhk tuleb enne avaldada ainult ruumala funktsioonina.`]
], { src: 'LAJSA9, lk 17', fig: FIG.paisumine });

A(108, [
  ['Sõnastus', R`Gaasi siseenergia muut võrdub gaasile antud soojushulga ja gaasi poolt tehtud töö vahega.`],
  ['Valem', R`$$\Delta E_s = Q - A$$ See on energia jäävuse seaduse erikuju.`],
  ['Põhjendus', R`Paisudes teeb gaas tööd oma siseenergia arvel: molekulid annavad kolvile osa kineetilisest energiast. Gaasi kokkusurumisel siseenergia suureneb. Soojuse andmine suurendab siseenergiat, äravõtmine vähendab.`]
], { src: 'LAJSA9, lk 18' });

A(109, [
  ['Tuletuskäik', [
    R`Ideaalse gaasi siseenergia on molekulide arv korda ühe molekuli keskmine kineetiline energia: $E_s = Ne_k$.`,
    R`Molekulide arv on $N = \dfrac{mN_A}{\mu}$ ja ühe molekuli energia $e_k = \dfrac{3 + i_p}{2}kT$.`,
    R`Asendame: $E_s = \dfrac{(3 + i_p)mN_AkT}{2\mu}$.`,
    R`Arvestame, et $N_Ak = R$: $E_s = \dfrac{(3 + i_p)mRT}{2\mu}$.`
  ]],
  ['Järeldus', R`Antud gaasikoguse siseenergia sõltub ainult temperatuurist. Siin $i_p$ on pöördliikumise vabadusastmete arv.`]
], { src: 'LAJSA9, lk 18–19' });

A(110, [
  ['Erisoojus', R`Soojushulk, mis kulub ühe kilogrammi aine temperatuuri tõstmiseks ühe kraadi võrra: $$Q = mc(T_2 - T_1)$$`],
  ['Moolsoojus', R`Soojushulk, mis kulub ühe mooli aine temperatuuri tõstmiseks ühe kraadi võrra: $$Q = \frac{mC(T_2 - T_1)}{\mu}$$`]
], { src: 'LAJSA9, lk 19' });

A(111, [
  ['Tuletuskäik', [
    R`Isohoorilises protsessis ruumala ei muutu, gaas tööd ei tee: $A = 0$ ja $Q = \Delta E_s$.`,
    R`Siseenergia valemist $\Delta E_s = \dfrac{(3 + i_p)mR}{2\mu}(T_2 - T_1)$.`,
    R`Seega $Q = \dfrac{(3 + i_p)mR}{2\mu}(T_2 - T_1)$.`,
    R`Võrdleme valemitega $Q = mc_V(T_2 - T_1)$ ja $Q = \dfrac{m}{\mu}C_V(T_2 - T_1)$ ning avaldame $c_V$ ja $C_V$.`
  ]],
  ['Tulemus', R`$$c_V = \frac{(3 + i_p)R}{2\mu},\qquad C_V = \frac{(3 + i_p)R}{2}$$`]
], { src: 'LAJSA9, lk 19–20' });

A(112, [
  ['Töö isobaarilises protsessis', R`$p = \text{const}$, seega integraal asendub korrutisega: $$A = p(V_2 - V_1)$$`],
  ['Tuletuskäik', [
    R`Avaldame ruumalad Mendelejev-Clapeyroni võrrandist: $A = \dfrac{mR}{\mu}(T_2 - T_1)$.`,
    R`Termodünaamika I seadusest $Q = \Delta E_s + A$.`,
    R`Asendame siseenergia muudu ja töö: $Q = \dfrac{(3 + i_p)mR}{2\mu}(T_2 - T_1) + \dfrac{mR}{\mu}(T_2 - T_1)$.`,
    R`Liidame: $Q = \dfrac{(5 + i_p)mR}{2\mu}(T_2 - T_1)$.`,
    R`Võrdleme valemitega $Q = mc_p(T_2 - T_1)$ ja $Q = \dfrac{m}{\mu}C_p(T_2 - T_1)$ ning avaldame $c_p$ ja $C_p$.`
  ]],
  ['Tulemus', R`$$c_p = \frac{(5 + i_p)R}{2\mu},\qquad C_p = \frac{(5 + i_p)R}{2}$$ Need on suuremad kui $c_V$ ja $C_V$, sest osa soojusest kulub paisumistöö tegemiseks.`]
], { src: 'LAJSA9, lk 20–21' });

A(113, [
  ['Tuletuskäik', [
    R`Töö üldvalem on $A = \displaystyle\int_{V_1}^{V_2}p(V)\,dV$, rõhk tuleb avaldada ruumala kaudu.`,
    R`Mendelejev-Clapeyroni võrrandist $p = \dfrac{mRT}{\mu V}$.`,
    R`Temperatuur on konstantne, seega $A = \dfrac{mRT}{\mu}\displaystyle\int_{V_1}^{V_2}\dfrac{dV}{V}$.`,
    R`Integreerime: $A = \dfrac{mRT}{\mu}(\ln V_2 - \ln V_1)$.`,
    R`Logaritmide vahe on jagatise logaritm: $A = \dfrac{mRT}{\mu}\ln\dfrac{V_2}{V_1}$.`
  ]],
  ['Järeldus', R`Temperatuur ei muutu, seega $\Delta E_s = 0$ ja $A = Q$: kogu gaasile antud soojus kulub paisumistööks.`]
], { src: 'LAJSA9, lk 21–22' });

A(114, [
  ['Definitsioon', R`Adiabaatiline protsess on protsess, mille käigus ei toimu gaasi soojusvahetust ümbritseva keskkonnaga ($Q = 0$). Näide: gaasi kokkusurumine soojusisolatsiooniga silindris.`],
  ['Tuletuskäik', [
    R`$Q = 0$, seega väikese muutuse korral $dE_s = -dA$.`,
    R`Asendame $dE_s = \dfrac{(3 + i_p)mR}{2\mu}dT$ ja $dA = p\,dV$: $\dfrac{(3 + i_p)mR}{2\mu}dT = -p\,dV$.`,
    R`Diferentseerime Mendelejev-Clapeyroni võrrandit $pV = \dfrac{mRT}{\mu}$: $p\,dV + V\,dp = \dfrac{mR}{\mu}dT$.`,
    R`Asendame $dT$ ära: $\dfrac{3 + i_p}{2}(p\,dV + V\,dp) = -p\,dV$.`,
    R`Korrastame ja jagame $pV$-ga: $\dfrac{dp}{p} + \dfrac{5 + i_p}{3 + i_p}\cdot\dfrac{dV}{V} = 0$.`,
    R`Tähistame $\gamma = \dfrac{5 + i_p}{3 + i_p} = \dfrac{C_p}{C_V}$ ja integreerime: $\ln p + \gamma\ln V = \text{const}$.`,
    R`Siit $\ln(pV^\gamma) = \text{const}$ ja järelikult $pV^\gamma = \text{const}$.`
  ]],
  ['Tulemus', R`$$pV^\gamma = \text{const}$$`]
], { src: 'LAJSA9, lk 22–23' });

A(115, [
  ['Entroopia', R`Termodünaamilise süsteemi entroopia mingis olekus iseloomustab selle oleku tõenäosust teiste võimalike olekutega võrreldes. Tõenäolisemas olekus on entroopia suurem.`],
  ['Termodünaamika teine seadus ehk entroopia kasvu seadus', R`Mistahes termodünaamilises süsteemis toimuvad iseeneslikud protsessid viivad alati süsteemi entroopia kasvu suunas. Süsteem püüab minna oma kõige tõenäolisemasse olekusse.`]
], { src: 'LAJSA9, lk 23–25' });

A(116, [
  ['Gaas anumas', R`Kõik molekulid on vaheseinaga ühes anuma pooles (väike tõenäosus, väike entroopia). Vaheseina avamisel jaotuvad molekulid kiiresti ühtlaselt üle kogu anuma ja entroopia kasvab.`],
  ['Temperatuuride ühtlustumine', R`Keha eri osad on erineva temperatuuriga (väiksem entroopia). Kui välised mõjud lakkavad, jaotub soojus ühtlaselt ja entroopia kasvab.`],
  ['Vastupidine protsess', R`Füüsikaseadused ei keela seda otseselt, aga selle tõenäosus on kaduvväike.`]
], { src: 'LAJSA9, lk 23–25', fig: FIG.entroopia });
})();
