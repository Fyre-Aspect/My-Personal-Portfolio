/** Every card shows either a photo or a typographic mark, never neither. */
export type CoverSource =
  | { image: string; mark?: never }
  | { mark: string; image?: never };
