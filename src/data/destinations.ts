/** Where the landing screen can take you. Each one is a landmark in its city. */
export const destinations = ["ride", "shipped", "dispatch", "career", "play", "contact"] as const;

export type Destination = (typeof destinations)[number];
