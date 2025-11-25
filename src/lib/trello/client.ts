export const trelloClient = {
  getBoardLists: async (boardId: string) => {
    // In production, use fetch with API Key and Token
    // fetch(\`https://api.trello.com/1/boards/\${boardId}/lists?key=\${process.env.TRELLO_KEY}&token=\${process.env.TRELLO_TOKEN}\`)
    return []
  },
  getCards: async (listId: string) => {
    return []
  }
}
