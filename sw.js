// garde l'appli sur le téléphone pour qu'elle s'ouvre sans connexion ; VERSION change à chaque construction
const VERSION = "tiqoun-f2d5d20475-r2511-g2012-cc2212v3-c24135c9bd16057a";
const FAMILLE = /^tiqoun-(?!allegee-)/;   // ne vide que les mémoires de sa propre version (26/11 : la complète et la Lite partagent le même site)
const FICHIERS = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-512-maskable.png", "icon-192-maskable.png", "apple-touch-icon.png", "favicon-32.png", "favicon-48.png", "ShalTitre-Cardo-500.woff2", "ShalTitre-EBGaramond-500.woff2", "ShalUI-Assistant-400.woff2", "ShalUI-Assistant-600.woff2", "ShalUI-SourceSans3-400.woff2", "ShalUI-SourceSans3-600.woff2"];
const BASE = {"index.html": "c24135c9bd16057acf6792a883d332bc8cac7bbdf64ce6ca9c2dc2129fa27c63", "manifest.webmanifest": "48112417f0055bf05800162443e2134a04cf5449f36d919484468af8d88b3c3e", "icon-192.png": "1023939e59bcd90289d3d66cd6ce8ef7bc89fa245a2fb6f165e8f9ed14cee1b9", "icon-512.png": "3de9f4a0935a48ebf8e8e629cf7c6018a300a755b0c36a35d54585e333a9d578", "icon-512-maskable.png": "b43b2949d5a3438d0ba330c48764e24ead0cefae7448b302f4f932f8960d13eb", "icon-192-maskable.png": "d109af80dd3050d8a6796e2c5eed61772454f1e22e14da18f30654255b5e33a3", "apple-touch-icon.png": "14c0e3066c8146893610533427cc19f86f6989119b44368007635eb57f931626", "favicon-32.png": "d9472b35a34aa001dc0bd2f541dfd3753913b3261c363c1b9e93a19ecd2b0934", "favicon-48.png": "f842f375dc08778b126923e6bf9ccc35b85d207965a5588cbf898ad9d659a5eb", "ShalTitre-Cardo-500.woff2": "864e6574cac0eca9a4191a2d356a3970dc19b0c7188f761aa8e8964b232e1505", "ShalTitre-EBGaramond-500.woff2": "5cdda47c7cdae2a2b49ab05f6aaa43923f1f1d1b42c8a3b18d75d709e2246c22", "ShalUI-Assistant-400.woff2": "0ca76eaa11431954ff613bcce40a84110aa589151777c6a58f69a7c61d773d9a", "ShalUI-Assistant-600.woff2": "9b2c729918d626c91a9abf8005b7a71cba92767c4203e1dd951983049e5dd2e8", "ShalUI-SourceSans3-400.woff2": "4157e3dc8385e534391886b9da36892176f9526cb05cbb22e3df5d422e911166", "ShalUI-SourceSans3-600.woff2": "edae2e628bbcb3b558e56864d36fb0bf5482ba89d5ff8fefc899fdc8295fff77"};
const LOTS = {"fr": ["trad/trad_1.json", "trad/trad_2.json", "trad/trad_3.json", "trad/trad_4.json", "trad/trad_5.json"], "rachi": ["trad/rachi_1.json", "trad/rachi_2.json", "trad/rachi_3.json", "trad/rachi_4.json", "trad/rachi_5.json"], "es": ["trad/es_trad_1.json", "trad/es_trad_2.json", "trad/es_trad_3.json", "trad/es_trad_4.json", "trad/es_trad_5.json"], "en": ["trad/en_trad_1.json", "trad/en_trad_2.json", "trad/en_trad_3.json", "trad/en_trad_4.json", "trad/en_trad_5.json"], "ru": ["trad/ru_trad_1.json", "trad/ru_trad_2.json", "trad/ru_trad_3.json", "trad/ru_trad_4.json", "trad/ru_trad_5.json"], "haftarot": ["trad/haftarot.json"]};
const SOMMES = {"trad/en_trad_1.json": "9a9bf591b763158815f5ab17004f6506f4d251cee6724690992de7a3b31eb7eb", "trad/en_trad_2.json": "c6b2fca98f1ba8dde5bd27a98d45162c394d75745b9b951930d9db8ba93ac846", "trad/en_trad_3.json": "5e75beec55b87d402df238ed0bf4ae18f6a46dbaa282b9273cb2069b03a6c449", "trad/en_trad_4.json": "7a61bb52ea65d199333c1090c49a5769a49de4efe8ff652f256b060e58f4e9d6", "trad/en_trad_5.json": "4a9a5ee773fda9a4e5eff5a195539f81d5ef4ad6f2e60c9e9f0c01e0f5096a4c", "trad/es_trad_1.json": "010b0efc03c4ad8d1a1d1a306c4f7e7c0bd7ba1dfc32490223ec1f0dd1a31f7b", "trad/es_trad_2.json": "b55800c50f2681fd5c6cb6ea8de14d51d789fe47c07d807630ce70ba8ef52655", "trad/es_trad_3.json": "f84e2f0a5b06bb3260c4e6e46b90b5be6667dd69f359924d8d611014ba2a6b08", "trad/es_trad_4.json": "f3e4596947af90275a6063bd69b1419255bd616efc66951681b76c360f52a099", "trad/es_trad_5.json": "b43a4bed5d61b32acff211f10352bc454f410490bf900908126ce5ec8c5b1f3e", "trad/haftarot.json": "e6b2eb04272afb9c963534b3915e11e5595a013e68b61eb92fcfea51f0ee360e", "trad/rachi_1.json": "09fe0f24ab6ac28a9d82718cdeff6678828cf693f08dceb7b0e06b9bc5ec052c", "trad/rachi_2.json": "dad7c31f6002bd6d2e73e8ba5eb1f1d0131bc7c29e28624702da7ef4c22b8e34", "trad/rachi_3.json": "245a9701e5f97ee80fd526048adfa8d2e12eb6c17264a473e86bff94ab55332e", "trad/rachi_4.json": "f5145819de259b0b1c283b958713f7d9503dda15d327122b13210d252c15f79e", "trad/rachi_5.json": "2c7b85372da3314b997109935204e6080ac63b5c28716ea4f5dae9fad0e3a879", "trad/ru_trad_1.json": "46f7ddeb5336ab1298e6ebfd7b395c39a1683f71f8920e0dca5f0446ec39339f", "trad/ru_trad_2.json": "7bfb43e5c673496d393509bba8225e25a3aaf7b6f476c56af0a24565a1bab3db", "trad/ru_trad_3.json": "d9834a4a9789ccace9148626e9b01ad4d041a7c35c915ec23765d2cee8672e7c", "trad/ru_trad_4.json": "a5320b805dbe18cbf8b48aed519ba92ce0ce3837873be7869cd303001e7efd91", "trad/ru_trad_5.json": "1a9de45027c64d69921e54b8f1ad2c91f30ae127302e4515a7171a54015ec1db", "trad/trad_1.json": "601934a642cfa3a1456310322735985220866eddb25cc037303b6d4b74d245f6", "trad/trad_2.json": "979dfac018a5eafa6ab61f47c4d049e094edd7d720056efd7686644d6b9f6e4d", "trad/trad_3.json": "f78489093bcedae97a72eb5329a8630993786429fe2ff3b3188bbbbc6a70a12e", "trad/trad_4.json": "6c73f22c741bcaf08c06f50304edea57b6af768fdee3fc123adbbd6c978a2ae6", "trad/trad_5.json": "fee5c05e192ceec538628d61167a6d2b0bfcae924b41d5e7e780d7ef9e7903f4"};
const scope = self.registration.scope;
const url = key => new URL(key, scope).href;
const lowerHex = bytes => Array.from(new Uint8Array(bytes), x => x.toString(16).padStart(2, "0")).join("");
async function correct(r, key) {
  if (!r || r.status !== 200 || !/json/i.test(r.headers.get("content-type") || "")) return false;
  try {
    const b = await r.clone().arrayBuffer();
    return lowerHex(await crypto.subtle.digest("SHA-256", b)) === SOMMES[key];
  } catch (e) { return false; }
}
const imagesLite = {
  "/tiqoun/ouverture_B_en.svg": "7fa8b17fcbc6029c84fa5cc94d870c4f3c24261b2d78e5f8dc3efeccf837afee",
  "/tiqoun/ouverture_B_en_sans_mouvement.svg": "6a9ca9e2aa422a1709bb5838794980d3e6e2c2960f510a0d2549ab64258404ae",
  "/tiqoun/ouverture_B_es.svg": "54545448ce27b3a26d10fd677a5bd1a3be3da6a7c193a2a74acb5ef16a130ad2",
  "/tiqoun/ouverture_B_es_sans_mouvement.svg": "2ad2a5291159511a5fb921191f4746a30be21b61ddfab3ccec64d7a0cecf98bc",
  "/tiqoun/ouverture_B_fr.svg": "0540878d5104761068725a65e2dedf5aa0ff352c3196b3506275fc09faf5f1ed",
  "/tiqoun/ouverture_B_fr_sans_mouvement.svg": "b9e9436f7483f766336e206b47731c549669fc83d9f747009be1af782d65c803",
  "/tiqoun/ouverture_B_he.svg": "cd2571645785a1e50973405bc22490b08bfa014329c71e9f1df7102efcdace9c",
  "/tiqoun/ouverture_B_he_sans_mouvement.svg": "3505e09db8e6d3a7936035ad85862c51fa70ef9d6837554027742ec9187cd346",
  "/tiqoun/ouverture_B_ru.svg": "8dc16eeb478e40d8fe35d7c326a673caf13f47236730d3d8d5350530a8370296",
  "/tiqoun/ouverture_B_ru_sans_mouvement.svg": "1936a4a274be4f88f66dc8008a3e45ede157ee1ab5c8a6defa077bdfe21a9908"
};
async function retenirImage(c,k) {
  const r=await fetch(url(k),{cache:"no-store",redirect:"error"});
  if(r.status!==200 || !/^image\/svg\+xml\b/i.test(r.headers.get("content-type")||"") ||
     lowerHex(await crypto.subtle.digest("SHA-256",await r.clone().arrayBuffer()))!==imagesLite[k])
    throw new Error("Ouverture invalide");
  await c.put(url(k),r.clone());
  return r;
}

const enCours = new Map();
async function assurer(key, reseau) {
  const local = await caches.open(VERSION);
  const u = url(key);
  const r = await local.match(u);
  if (await correct(r,key)) return [r,"local"];
  for (const n of await caches.keys()) {
    if (n === VERSION || !FAMILLE.test(n)) continue;
    const ancien = await (await caches.open(n)).match(u);
    if (await correct(ancien,key)) {
      await local.put(u, ancien.clone());
      return [ancien,"repris"];
    }
  }
  if (!reseau) return [null,"absent"];
  try {
    const distant = await fetch(u,{cache:"no-store"});
    if (!await correct(distant,key)) return [null,"invalide"];
    await local.put(u, distant.clone());
    return [distant,"reçu"];
  } catch (e) { return [null,e?.name==="QuotaExceededError"?"stockage":"interrompu"]; }
}
async function verifier(key, reseau) {
  if (!reseau) return assurer(key,false);
  if (!enCours.has(key)) enCours.set(key,assurer(key,true).finally(()=>enCours.delete(key)));
  const [r,etat] = await enCours.get(key);
  return [r && r.clone(),etat];
}
self.addEventListener("install", e=>e.waitUntil((async()=>{
  const local = await caches.open(VERSION);
  await local.addAll(Object.keys(BASE));
  for (const [path,empreinte] of Object.entries(BASE)) {
    const obj=await local.match(url(path));
    if (!obj || obj.status!==200 || lowerHex(await crypto.subtle.digest("SHA-256",await obj.arrayBuffer()))!==empreinte)
      throw new Error("Fichier à reprendre "+path);
  }
  await Promise.allSettled(Object.keys(imagesLite).map(k=>retenirImage(local,k)));
  await self.skipWaiting();
})()));
self.addEventListener("activate", e=>e.waitUntil(self.clients.claim()));
self.addEventListener("message", e=>{
  if (!e.ports[0] || !e.source || !e.source.url.startsWith(scope)) return;
  const {lot,prendre} = e.data || {};
  if (!Object.hasOwn(LOTS,lot)) return;
  e.waitUntil((async()=>{
    const rapport = {};
    for (const cle of LOTS[lot]) {
      try { rapport[cle] = (await verifier(cle,prendre===true))[1]; }
      catch (err) { rapport[cle]="stockage"; }
    }
    const ok = Object.values(rapport).every(t=>["local","repris","reçu"].includes(t));
    e.ports[0].postMessage({lot,ok,rapport,version:VERSION});
  })());
});
self.addEventListener("fetch", e=>{
  if (e.request.method!=="GET" || !e.request.url.startsWith(scope)) return;
  const path = e.request.url.slice(scope.length).split("?")[0];
  if (Object.hasOwn(SOMMES,path)) {
    e.respondWith((async()=>{
      try {const [r] = await verifier(path,true); if (r) return r;}
      catch (err) {return Response.error();}
      return Response.error();
    })());
  } else if (FICHIERS.includes(path || "./") || Object.hasOwn(imagesLite,new URL(e.request.url).pathname) && !new URL(e.request.url).search) {
    e.respondWith((async()=>{
      const k = await caches.open(VERSION);
      return (await k.match(url(path || "index.html"))) || fetch(e.request);
    })());
  } else if (e.request.destination !== "audio" && !path.startsWith("son/") && !e.request.headers.has("Range")
             && /\.(?:png|svg|jpe?g|gif|webp|css|woff2?|ttf|webmanifest)$/i.test(path)) {
    e.respondWith((async()=>{
      const k = await caches.open(VERSION);
      try {
        const r = await fetch(e.request);
        if (r.ok && r.status===200) { try { await k.put(e.request, r.clone()); } catch {} return r; }
        return await k.match(e.request) || r;
      } catch {
        for(const n of [VERSION,...(await caches.keys()).filter(n=>n!==VERSION && FAMILLE.test(n))]){
          const r = await (await caches.open(n)).match(e.request);
          if(r && r.ok) return r;
        }
        return Response.error();
      }
    })());
  }
});


self.addEventListener("message",e=>{
  if (!e.source?.url?.startsWith(scope)) return;
  const {entree,octets}=e.data||{};
  if(typeof entree!=="string" || !Object.hasOwn(SOMMES,entree) || !(octets instanceof ArrayBuffer)) return;
  e.waitUntil((async()=>{
    if(lowerHex(await crypto.subtle.digest("SHA-256",octets))!==SOMMES[entree])return;
    const c=await caches.open(VERSION);
    await c.put(url(entree), new Response(octets,{headers:{"Content-Type":"application/json"}}));
  })());
});

// Les onglets déjà ouverts peuvent interroger la version installée, même en attente.
const noticeM11={"cache":"app010-livres-tiqoun-1","rev":8,"id":"ba9ea38c2fc5d697770f3bcab61f920ab018ecbaacf5856951ee9d77f2f44f1e","pieces":[["9a433be6cec0e5e9eabe393bd8cd9cb99c1798822116c80324b475a7f116f6b2",106100],["6090a95b7525e522141c1c6462dc2c75bc0f93e35e8c65b56ac8f7f7ccb44bdc",130771,"cdb41a2f8f576cb1969da6503147828cf3c3392de6f8e1c6ffaad6fff4932c48","Esther","Mot à mot, Rachi et aides"],["aaacc1d1c1772d2b1310565b3b88bcb5ef304d4d94940c00b192c359bc67e6e0",41586,"e774998dab7c902f1667d915f8d2402225a085d27f3c7b562be775bb400611b5","Ruth","Mot à mot"],["10f0f19f049bae10fe4cca9abc307bb3ef29daafaa80317f2d9656914391a981",44630,"4a9e880b712ead31cda5cf2ba7681035536d49e12b899f7590a195673f08d2eb","Cantique des cantiques","Mot à mot"],["d828fe05793e469cf138a47efc4ad31da873259678b420a3e97df21e67330fbe",54596,"7fe1da59b2bed084dace9dfee1b2a9f458431331f704fd46e0060563a270c016","Eikha","Mot à mot"],["46825bce8cc2f313bb070c5da7b1c0150b718bbfe759442df4f0a626b02a1054",86455,"bce8923a1324da235cbb47b0d5df7e786306016769d810e18fe2c63f023614d3","Qohélet","Mot à mot"]]};
self.addEventListener("message",e=>{
  if(e.data?.catalogueM11!==noticeM11.cache || !e.ports[0] || !e.source?.url?.startsWith(scope))return;
  e.ports[0].postMessage(noticeM11);
});

