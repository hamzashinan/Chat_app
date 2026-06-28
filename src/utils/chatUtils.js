export const getChatId = (u1, u2) => {
  return u1 < u2 ? u1 + "_" + u2 : u2 + "_" + u1;
};