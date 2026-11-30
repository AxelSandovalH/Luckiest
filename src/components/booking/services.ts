export type ServiceId = "pesca" | "snorkel" | "ballenas";

export const SERVICES: {
  id: ServiceId;
  name: string;
  short: string;
}[] = [
  { id: "pesca", name: "Pesca deportiva", short: "Pez vela, dorado, marlín" },
  { id: "snorkel", name: "Snorkel y paseo", short: "Bahía y aguas tranquilas" },
  { id: "ballenas", name: "Avistamiento de ballenas", short: "Temporada de invierno" },
];

export const WHATSAPP_NUMBER = "523143571044";
