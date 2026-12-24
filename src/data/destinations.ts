/** Where the landing screen can take you. Each one is a landmark in its city. */
export const destinations = [
  { id: "ride", label: "Take a ride", hint: "Drive one trip across three apps" },
  { id: "shipped", label: "Just shipped", hint: "Private calls, live trip links and more" },
  { id: "dispatch", label: "Plan a shared ride", hint: "Three riders, one car, your route" },
  { id: "career", label: "Career", hint: "From UNESP to Driver Systems" },
  { id: "play", label: "Hit the pads", hint: "30 seconds of Muay Thai" },
  { id: "contact", label: "Say hello", hint: "Message me on LinkedIn" },
] as const;

export type Destination = (typeof destinations)[number]["id"];
