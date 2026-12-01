const states = {
  characters: {
    icon: "M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 22v-3a8 8 0 0 1 16 0v3",
    title: "A new story starts here",
    text: "Build an Operator, an AI, or an Overseer. Your character, equipment and progression will live in this workspace.",
    action: "",
  },
  bank: {
    icon: "M3 7h18v14H3V7Zm0-3h15v3M16 12h5v5h-5v-5Z",
    title: "Your campaign finances, together",
    text: "Create a character to open a wallet and bank account. Track credits, equipment and transactions in one place.",
    action:
      '<a class="button primary" href="#characters">Create a character <span aria-hidden="true">↗</span></a>',
  },
};
export function emptyStateHtml(kind: keyof typeof states) {
  const state = states[kind];
  return (
    '<div class="empty-state"><div class="empty-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="' +
    state.icon +
    '"/></svg></div><span class="empty-kicker">' +
    (kind === "characters" ? "PERSONNEL ARCHIVE" : "CAMPAIGN LEDGER") +
    "</span><h2>" +
    state.title +
    "</h2><p>" +
    state.text +
    "</p>" +
    state.action +
    "</div>"
  );
}
