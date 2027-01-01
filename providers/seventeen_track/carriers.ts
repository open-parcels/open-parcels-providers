/**
 * 17TRACK's numeric codes of our carriers, from its public carrier list
 * (https://res.17track.net/asset/carrier/info/apicarrier.all.json, read 2027-01-01). Only carriers
 * with exactly one code there that fits: one it splits by country or service (DHL, GLS, InPost,
 * PostNord, Aramex) is left out, since a wrong code finds nothing.
 */
const CARRIER_CODES: ReadonlyMap<string, number> = new Map([
  ["4px", 190094], // 4PX
  ["an_post", 9051], // An Post
  ["apple_express", 100527], // AppleExpress
  ["better_trucks", 100473], // Better Trucks
  ["box_now", 101008], // BOX NOW
  ["bpost", 2061], // Bpost
  ["brt", 100026], // BRT Bartolini(DPD)
  ["budbee", 100609], // Budbee
  ["canadapost", 3041], // Canada Post
  ["canpar", 100146], // Canpar Express
  ["cargus", 100174], // Cargus
  ["cdl", 100263], // CDL Last Mile
  ["ceska_posta", 3221], // Czech Post
  ["colis_prive", 100027], // Colis Prive(Colis Privé)
  ["correos", 19181], // Correos Spain
  ["dao", 100148], // dao
  ["delhivery", 100060], // Delhivery
  ["dpd", 100007], // DPD (DE)
  ["early_bird", 100225], // Early Bird
  ["econt", 100568], // Еконт (Econt)
  ["ecoscooting", 100435], // Ecoscooting
  ["elta_courier", 100179], // ELTA Courier
  ["evri", 100331], // EVRi
  ["fan_courier", 100629], // FAN Courier
  ["fedex", 100003], // FedEx
  ["geniki_taxydromiki", 100224], // Geniki Taxydromiki
  ["gobolt", 101116], // GoBolt
  ["helthjem", 100181], // Helthjem
  ["hermes", 100031], // Hermes (DE)
  ["hrvatska_posta", 3191], // Croatian Post
  ["ics_courier", 100638], // ICS Courier
  ["la_poste", 6051], // La Poste (Colissimo)
  ["magyar_posta", 8051], // Magyar Posta
  ["matkahuolto", 100161], // Matkahuolto
  ["mondial_relay", 100304], // Mondial Relay
  ["nz_post", 14061], // NZ Post (New Zealand Post)
  ["oesterreichische_post", 1161], // Austrian Post
  ["ontrac", 100049], // OnTrac
  ["orlen_paczka", 100675], // ORLEN Paczka
  ["packeta", 100132], // Packeta
  ["planzer", 100734], // Planzer Parcel
  ["poste_italiane", 9071], // Poste Italiane
  ["posten_bring", 14081], // Norway Post
  ["posti", 6041], // Posti
  ["postnl", 14041], // PostNL
  ["ppl_cz", 100176], // PPL CZ
  ["purolator", 100042], // Purolator
  ["seur", 100438], // Seur
  ["slovak_parcel_service", 100407], // Slovak Parcel Service
  ["speedee", 100447], // Spee-Dee Delivery
  ["speedx", 190844], // SpeedX
  ["sunyou", 190072], // SUNYOU
  ["swiss_post", 19251], // Swiss Post
  ["tipsa", 100185], // TIPSA
  ["ukrposhta", 21021], // Ukrposhta
  ["uniuni", 100134], // UniUni
  ["ups", 100002], // UPS
  ["usps", 21051], // USPS
  ["vinted_go", 101020], // Vinted Go
]);

/** The code to register a number of this carrier with; undefined when there is no certain one. */
export function carrierCodeOf(carrier: string | undefined): number | undefined {
  return carrier === undefined ? undefined : CARRIER_CODES.get(carrier);
}
