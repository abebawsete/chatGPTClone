import { encode } from "gpt-tokenizer";

export const countTokens = (text) => {
  return encode(text).length;
};
