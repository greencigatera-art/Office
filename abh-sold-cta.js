/* abh-sold-cta.js — 아카이브보사하우스 품절 상품 '비슷한 옷' 자동 버튼 (2026-12-05)
   품절(SOLD OUT) 상품 상세에서만, 브랜드(없으면 아이템) 링크 버튼을 자동으로 띄운다.
   판매중 상품에는 아무것도 하지 않는다. */
(function () {
  "use strict";
  var BRANDS = {"annasui":["ANNA SUI", "/category/ANNA-SUI/141/"],"abercrombieandfitch":["Abercrombie & Fitch", "/category/Abercrombie--Fitch/169/"],"adidas":["Adidas", "/category/Adidas/170/"],"americaneagle":["American Eagle", "/category/American-Eagle/171/"],"ash":["Ash", "/category/Ash/172/"],"ask":["ASK", "/category/ASK/173/"],"abathingape":["A BATHING APE", "/category/A-BATHING-APE/193/"],"abahousedevinette":["Abahouse Devinette", "/category/Abahouse-Devinette/195/"],"aeropostale":["Aeropostale", "/category/Aeropostale/196/"],"airwalk":["Airwalk", "/category/Airwalk/197/"],"alysi":["ALYSI", "/category/ALYSI/198/"],"anneklein":["Anne Klein", "/category/Anne-Klein/201/"],"antoniandalison":["Antoni & Alison", "/category/Antoni--Alison/202/"],"armani":["Armani", "/category/Armani/204/"],"bmakowsky":["B Makowsky", "/category/B-Makowsky/208/"],"bnx":["BNX", "/category/BNX/213/"],"buckaroo":["Buckaroo", "/category/Buckaroo/217/"],"burberry":["Burberry", "/category/Burberry/219/"],"basquiat":["BASQUIAT", "/category/BASQUIAT/407/"],"coach":["Coach", "/category/Coach/174/"],"cecilmcbee":["Cecil McBee", "/category/Cecil-McBee/224/"],"converse":["Converse", "/category/Converse/175/"],"custobarcelona":["Custo Barcelona", "/category/Custo-Barcelona/176/"],"calvinklein":["Calvin Klein", "/category/Calvin-Klein/220/"],"camper":["Camper", "/category/Camper/221/"],"colza":["Colza", "/category/Colza/233/"],"commecaism":["Comme ca ISM", "/category/Comme-ca-ISM/234/"],"commedesgarcons":["COMME des GARCONS", "/category/COMME-des-GARCONS/235/"],"crocs":["Crocs", "/category/Crocs/240/"],"carlosfalchi":["Carlos Falchi", "/category/Carlos-Falchi/222/"],"catherinemalandrino":["Catherine Malandrino", "/category/Catherine-Malandrino/223/"],"champion":["Champion", "/category/Champion/225/"],"christianlouboutin":["Christian Louboutin", "/category/Christian-Louboutin/226/"],"clearimpression":["Clear Impression", "/category/Clear-Impression/227/"],"clride":["CLRIDE", "/category/CLRIDE/228/"],"cocolulu":["Cocolulu", "/category/Cocolulu/231/"],"conus":["Conus", "/category/Conus/236/"],"coogi":["Coogi", "/category/Coogi/237/"],"crocodileladies":["Crocodile Ladies", "/category/Crocodile-Ladies/239/"],"diesel":["Diesel", "/category/Diesel/177/"],"dandg":["D&G", "/category/DG/242/"],"dkny":["DKNY", "/category/DKNY/250/"],"daks":["Daks", "/category/Daks/243/"],"dianevonfurstenberg":["Diane von Furstenberg", "/category/Diane-von-Furstenberg/246/"],"dickies":["Dickies", "/category/Dickies/247/"],"disney":["Disney", "/category/Disney/249/"],"danu":["DANU", "/category/DANU/244/"],"discovered":["Discovered", "/category/Discovered/248/"],"dooneyandbourke":["Dooney & Bourke", "/category/Dooney--Bourke/251/"],"drmartens":["Dr. Martens", "/category/Dr.-Martens/252/"],"evisu":["EVISU", "/category/EVISU/406/"],"ermannoscervino":["Ermanno Scervino", "/category/Ermanno-Scervino/259/"],"earthmusicandecology":["Earth Music & Ecology", "/category/Earth-Music--Ecology/253/"],"emsexcite":["EMSEXCITE", "/category/EMSEXCITE/258/"],"edwin":["EDWIN", "/category/EDWIN/255/"],"egoist":["EGOIST", "/category/EGOIST/256/"],"eastpak":["Eastpak", "/category/Eastpak/254/"],"exr":["EXR", "/category/EXR/262/"],"elle":["ELLE", "/category/ELLE/257/"],"fubu":["FUBU", "/category/FUBU/267/"],"fjallraven":["Fjallraven", "/category/Fjallraven/264/"],"forallmankind":["For All Mankind", "/category/For-All-Mankind/265/"],"freepeople":["Free People", "/category/Free-People/266/"],"guess":["Guess", "/category/Guess/179/"],"gap":["GAP", "/category/GAP/178/"],"gregory":["Gregory", "/category/Gregory/272/"],"giuseppezanotti":["Giuseppe Zanotti", "/category/Giuseppe-Zanotti/271/"],"gabs":["GABS", "/category/GABS/268/"],"hollister":["Hollister", "/category/Hollister/180/"],"hardrockcafe":["Hard Rock Cafe", "/category/Hard-Rock-Cafe/275/"],"hystericglamour":["Hysteric Glamour", "/category/Hysteric-Glamour/279/"],"haruta":["Haruta", "/category/Haruta/276/"],"head":["HEAD", "/category/HEAD/278/"],"isabelmarant":["Isabel Marant", "/category/Isabel-Marant/283/"],"invu":["INVU", "/category/INVU/282/"],"iceame":["Ice-ame", "/category/Ice-ame/280/"],"juicycouture":["Juicy Couture", "/category/Juicy-Couture/181/"],"jansport":["JanSport", "/category/JanSport/287/"],"kipling":["Kipling", "/category/Kipling/182/"],"kswiss":["K-SWISS", "/category/K-SWISS/292/"],"kenzo":["Kenzo", "/category/Kenzo/296/"],"katespade":["Kate Spade", "/category/Kate-Spade/295/"],"kappa":["Kappa", "/category/Kappa/293/"],"lovcat":["LOVCAT", "/category/LOVCAT/304/"],"lizlisa":["Liz Lisa", "/category/Liz-Lisa/303/"],"lesportsac":["Lesportsac", "/category/Lesportsac/183/"],"levis":["Levi's", "/category/Levi's/300/"],"linei":["LI NEI", "/category/LI-NEI/301/"],"lancel":["Lancel", "/category/Lancel/298/"],"marcjacobs":["Marc Jacobs", "/category/Marc-Jacobs/184/"],"misssixty":["Miss Sixty", "/category/Miss-Sixty/185/"],"moschino":["Moschino", "/category/Moschino/324/"],"melissa":["Melissa", "/category/Melissa/312/"],"maisondefleur":["Maison de FLEUR", "/category/Maison-de-FLEUR/305/"],"mcginn":["McGinn", "/category/McGinn/310/"],"mcm":["MCM", "/category/MCM/311/"],"missoni":["MISSONI", "/category/MISSONI/318/"],"mlb":["MLB", "/category/MLB/319/"],"maitresse":["Maitresse", "/category/Maitresse/306/"],"majestic":["Majestic", "/category/Majestic/307/"],"metrocity":["METROCITY", "/category/METROCITY/314/"],"michaelkors":["Michael Kors", "/category/Michael-Kors/316/"],"morgan":["Morgan", "/category/Morgan/323/"],"nike":["NIKE", "/category/NIKE/186/"],"ninaricci":["Nina Ricci", "/category/Nina-Ricci/328/"],"nicole":["Nicole", "/category/Nicole/327/"],"oakley":["OAKLEY", "/category/OAKLEY/330/"],"oldnavy":["OLD NAVY", "/category/OLD-NAVY/332/"],"o2nd":["O'2nd", "/category/O'2nd/329/"],"oilily":["OILILY", "/category/OILILY/331/"],"orangefox":["Orange Fox", "/category/Orange-Fox/341/"],"ozoc":["OZOC", "/category/OZOC/342/"],"poloralphlauren":["Polo Ralph Lauren", "/category/Polo-Ralph-Lauren/188/"],"paulsmith":["Paul Smith", "/category/Paul-Smith/345/"],"pinkyanddianne":["Pinky & Dianne", "/category/Pinky--Dianne/346/"],"puma":["PUMA", "/category/PUMA/349/"],"paulfrank":["Paul Frank", "/category/Paul-Frank/187/"],"passardi":["Passardi", "/category/Passardi/343/"],"prada":["Prada", "/category/Prada/347/"],"quiksilver":["Quiksilver", "/category/Quiksilver/350/"],"robertocavalli":["Roberto Cavalli", "/category/Roberto-Cavalli/361/"],"rilakkuma":["Rilakkuma", "/category/Rilakkuma/358/"],"rockfish":["Rockfish", "/category/Rockfish/364/"],"rebeccaminkoff":["Rebecca Minkoff", "/category/Rebecca-Minkoff/353/"],"raybeams":["Ray Beams", "/category/Ray-Beams/352/"],"reneevon":["RENEEVON", "/category/RENEEVON/356/"],"renoma":["Renoma", "/category/Renoma/357/"],"riverisland":["River Island", "/category/River-Island/359/"],"robertapieri":["Roberta Pieri", "/category/Roberta-Pieri/360/"],"sakroots":["SAKROOTS", "/category/SAKROOTS/366/"],"sandro":["Sandro", "/category/Sandro/367/"],"stussy":["Stussy", "/category/Stussy/377/"],"soniarykiel":["Sonia Rykiel", "/category/Sonia-Rykiel/374/"],"sanrio":["SANRIO", "/category/SANRIO/368/"],"seebychloe":["See by Chloe", "/category/See-by-Chloe/371/"],"soup":["SOUP", "/category/SOUP/375/"],"truereligion":["True Religion", "/category/True-Religion/189/"],"thenorthface":["The North Face", "/category/The-North-Face/382/"],"thursdayisland":["Thursday Island", "/category/Thursday-Island/384/"],"tommyhilfiger":["Tommy Hilfiger", "/category/Tommy-Hilfiger/389/"],"timberland":["Timberland", "/category/Timberland/385/"],"tassetasse":["TASSE TASSE", "/category/TASSE-TASSE/379/"],"theory":["THEORY", "/category/THEORY/383/"],"tods":["Tod's", "/category/Tod's/387/"],"ugg":["UGG", "/category/UGG/391/"],"victoriassecret":["Victoria's Secret", "/category/Victoria's-Secret/190/"],"viviennewestwood":["Vivienne Westwood", "/category/Vivienne-Westwood/191/"],"vondutch":["Von Dutch", "/category/Von-Dutch/192/"],"valentino":["Valentino", "/category/Valentino/396/"],"vans":["VANS", "/category/VANS/397/"],"versace":["VERSACE", "/category/VERSACE/398/"],"ysl":["YSL", "/category/YSL/402/"],"zara":["ZARA", "/category/ZARA/404/"],"zard":["ZARD", "/category/ZARD/405/"],"abercrombie":["Abercrombie & Fitch", "/category/Abercrombie--Fitch/169/"],"ralphlauren":["Polo Ralph Lauren", "/category/Polo-Ralph-Lauren/188/"],"northface":["The North Face", "/category/The-North-Face/382/"],"lovemoschino":["Moschino", "/category/Moschino/324/"],"moschinolove":["Moschino", "/category/Moschino/324/"],"tommihfilger":["Tommy Hilfiger", "/category/Tommy-Hilfiger/389/"]};
  var ITEMS = [
[/원피스|드레스|dress|슬립|롬퍼|점프수트|jumpsuit/i,"원피스","/category/DRESSES/48/"],
[/스커트|치마|skirt/i,"스커트","/category/Skirts/85/"],
[/청바지|데님|진바지|jeans|denim/i,"데님","/category/Denim/81/"],
[/반바지|숏팬츠|쇼츠|shorts/i,"반바지","/category/Shorts/80/"],
[/카프리|capri/i,"카프리팬츠","/category/Capri-Pants/82/"],
[/카고|cargo/i,"카고팬츠","/category/Cargo-Pants/84/"],
[/트레이닝|트랙팬츠|조거|track ?pants|jogger/i,"트랙팬츠","/category/Track-Pants/83/"],
[/니트|스웨터|sweater|knit|가디건|cardigan|모헤어|mohair|터틀넥/i,"니트·가디건","/category/Kintwear/69/"],
[/후드|hoodie|후디/i,"후드","/category/Hoodies/68/"],
[/집업|zip.?up|바람막이|점퍼|재킷|자켓|jacket|코트|coat|패딩|puffer|야상|블루종|무스탕/i,"아우터","/category/OUTER/45/"],
[/블라우스|blouse/i,"블라우스","/category/Blouses/105/"],
[/민소매|나시|슬리브리스|sleeveless|홀터넥|캐미솔|탱크탑/i,"민소매","/category/Sleeveless-Tops/72/"],
[/반팔|티셔츠|t.?shirt|tee/i,"티셔츠","/category/T-Shirts/67/"],
[/셔츠|shirt/i,"셔츠","/category/Shirts/71/"],
[/맨투맨|스웨트|sweat|긴팔|long ?sleeve/i,"긴팔·맨투맨","/category/Long-Sleeves/70/"],
[/조끼|베스트|vest/i,"베스트","/category/Vests/76/"],
[/셋업|세트|투피스|set.?up/i,"세트","/category/SETS/110/"],
[/부츠|boots?/i,"부츠","/category/Boots/92/"],
[/스니커즈|스니커|sneaker|하이탑|운동화/i,"스니커즈","/category/Sneakers/93/"],
[/로퍼|옥스퍼드|loafer|oxford/i,"로퍼","/category/Loafers--Oxfords/94/"],
[/플랫|발레리나|flats?/i,"플랫","/category/Flats/95/"],
[/샌들|슬리퍼|sandals?|slipper|크록스|crocs|젤리/i,"샌들","/category/Sandals--Slippers/96/"],
[/힐|펌프스|heels?|pumps?|스틸레토/i,"힐","/category/Heels--Pumps/97/"],
[/백팩|backpack|배낭/i,"백팩","/category/Backpacks/98/"],
[/크로스백|crossbody|크로스/i,"크로스백","/category/Crossbody-Bags/99/"],
[/숄더|호보|hobo|shoulder/i,"숄더백","/category/Shoulder-Bags/100/"],
[/토트|tote|에코백/i,"토트백","/category/Tote-Bags/101/"],
[/파우치|클러치|pouch|clutch/i,"파우치","/category/Pouches/102/"],
[/가방|bag/i,"가방","/category/BAGS/51/"],
[/지갑|wallet/i,"지갑","/category/Wallets/87/"],
[/스카프|머플러|숄|scarf|muffler|shawl|장갑|glove/i,"스카프·머플러","/category/Scarves--Gloves/88/"],
[/모자|볼캡|버킷햇|비니|beanie|hat|cap/i,"모자","/category/Hats/89/"],
[/벨트|belt/i,"벨트","/category/Belts/90/"],
[/목걸이|펜던트|necklace/i,"목걸이","/category/Necklaces/106/"],
[/팔찌|bracelet/i,"팔찌","/category/Bracelets/107/"],
[/귀걸이|이어링|earring|안경|선글라스|sunglass|액세서리|accessor/i,"액세서리","/category/ACCESORIES/50/"]
];

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function findBrand(text) {
    var t = text.toLowerCase()
      .replace(/^\s*\d{2,3}\s*/, "")
      .replace(/&/g, "and")
      .replace(/[\s\-\.'\u2019]/g, "");
    var best = null, bestLen = 0, k, i, before, after;
    for (k in BRANDS) {
      if (!BRANDS.hasOwnProperty(k) || k.length < 2) continue;
      i = -1;
      while ((i = t.indexOf(k, i + 1)) >= 0) {
        before = i === 0 ? "" : t.charAt(i - 1);
        after = t.charAt(i + k.length);
        if (!/[a-z0-9]/.test(before) && !/[a-z0-9]/.test(after)) {
          if (k.length > bestLen) { best = BRANDS[k]; bestLen = k.length; }
          break;
        }
      }
    }
    return best;
  }

  function lastItem(text) {
    var best = null, bestPos = -1, i, re, m, last;
    for (i = 0; i < ITEMS.length; i++) {
      re = new RegExp(ITEMS[i][0].source, "gi");
      last = -1;
      while ((m = re.exec(text)) !== null) {
        last = m.index + m[0].length;
        if (m.index === re.lastIndex) re.lastIndex++;
      }
      if (last > bestPos) { bestPos = last; best = ITEMS[i]; }
    }
    return best;
  }

  function firstItem(text) {
    for (var i = 0; i < ITEMS.length; i++) {
      if (ITEMS[i][0].test(text)) return ITEMS[i];
    }
    return null;
  }

  function findItem(name, detail, alts) {
    return lastItem(name) || lastItem(detail) || firstItem(alts);
  }

  function isSoldOut(d) {
    var sub = d.querySelector(".action_button .sub_sold");
    if (sub && sub.offsetParent !== null && window.getComputedStyle(sub).display !== "none") return true;
    var so = d.querySelector(".ec-base-button.soldout");
    if (so && so.offsetParent !== null) return true;
    if (d.querySelector('img[alt="품절"]')) return true;
    return false;
  }

  function build() {
    var d = document.querySelector(".xans-product-detail");
    if (!d || document.getElementById("abh-sold-cta") || !isSoldOut(d)) return;

    var h = d.querySelector(".headingArea h1") || d.querySelector("h1");
    var name = (h ? h.textContent : document.title).replace(/\s+/g, " ").trim();
    var alts = [].map.call(
      d.querySelectorAll(".imgArea img,.prdImg img,.thumbnail img"),
      function (im) { return im.getAttribute("alt") || ""; }
    ).join(" ");
    var pdet = document.getElementById("prdDetail");
    var detail = "";
    if (pdet) {
      var cl = pdet.cloneNode(true);
      [].forEach.call(cl.querySelectorAll("style,script,noscript"), function (n) {
        n.parentNode.removeChild(n);
      });
      detail = cl.textContent.replace(/\s+/g, " ").slice(0, 3000);
    }
    var hay = name + " " + detail + " " + alts;

    var brand = findBrand(hay);
    var item = findItem(name, detail, alts);
    var url, label, extra = "";
    if (brand) {
      url = brand[1];
      label = "비슷한 " + brand[0] + " 보러가기";
    } else if (item) {
      url = item[2];
      label = "비슷한 " + item[1] + " 더 보러가기";
    } else {
      url = "/category/VINTAGE/42/";
      label = "비슷한 빈티지 아이템 더 보러가기";
    }
    if (brand && item) {
      extra = '<a class="abh-more" href="' + item[2] + '">다른 ' + esc(item[1]) + " 아이템도 보기 →</a>";
    }
    var msg = brand
      ? "비슷한 <em>" + esc(brand[0]) + "</em> 옷을 모아뒀어요"
      : (item
        ? "비슷한 <em>" + esc(item[1]) + "</em> 아이템을 모아뒀어요"
        : "비슷한 빈티지 아이템을 모아뒀어요");

    var box = document.createElement("div");
    box.id = "abh-sold-cta";
    box.innerHTML = '<span class="abh-tag">SOLD OUT</span>' +
      '<p class="abh-msg">이 옷은 주인을 찾았어요!<br>' + msg + "</p>" +
      '<a class="abh-btn" href="' + url + '">' + esc(label) + " →</a>" + extra;

    var act = d.querySelector(".productAction") || d.querySelector(".action_button");
    if (act && act.parentNode) {
      act.parentNode.insertBefore(box, act.nextSibling);
    } else {
      var da = d.querySelector(".detailArea");
      if (!da || !da.parentNode) return;
      da.parentNode.insertBefore(box, da.nextSibling);
    }
  }

  var css = "" +
    ".ec-base-button.soldout .btnSubmit,.ec-base-button.soldout .btnSubmit:hover,.ec-base-button.soldout .btnSubmit:active,.ec-base-button.soldout .btnSubmit:focus{background:#7AE2C5!important;background-color:#7AE2C5!important;border-color:#7AE2C5!important;color:#1F5E52!important}" +
    "#abh-sold-cta{margin:16px 0 8px;padding:20px 18px 18px;background:#EDFBF5;border:2px solid #7AE2C5;border-radius:16px;text-align:center;font-family:'Apple SD Gothic Neo','Malgun Gothic',sans-serif}" +
    "#abh-sold-cta .abh-tag{display:inline-block;font-family:'Courier New',monospace;font-size:10px;letter-spacing:.16em;color:#0D936C!important;background:#fff;border:1px solid #A8F3D8;border-radius:999px;padding:4px 11px}" +
    "#abh-sold-cta .abh-msg{margin:11px 0 14px;font-size:15px;line-height:1.6;font-weight:700;color:#2C4A2E!important;word-break:keep-all}" +
    "#abh-sold-cta .abh-msg em{font-style:normal;color:#FF4D9A!important}" +
    "#abh-sold-cta .abh-btn{display:inline-block;max-width:100%;background:#FF4D9A!important;border-radius:11px;color:#fff!important;-webkit-text-fill-color:#fff!important;font-size:14px;font-weight:700;line-height:1.35;padding:13px 24px;text-decoration:none!important;box-shadow:0 3px 0 #E4177A;word-break:keep-all}" +
    "#abh-sold-cta .abh-btn:hover{background:#F43D90!important}" +
    "#abh-sold-cta .abh-more{display:block;margin:11px 0 0;font-size:12px;color:#5C7563!important;text-decoration:underline!important;text-underline-offset:2px}" +
    "@media all and (max-width:767px){#abh-sold-cta{margin:14px 0 6px;padding:17px 12px 15px}#abh-sold-cta .abh-msg{font-size:14px}#abh-sold-cta .abh-btn{display:block;font-size:13.5px;padding:12px 14px}#abh-sold-cta .abh-more{font-size:11.5px}}";

  function start() {
    var st = document.createElement("style");
    st.id = "abh-sold-cta-style";
    st.appendChild(document.createTextNode(css));
    (document.head || document.documentElement).appendChild(st);
    build();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
