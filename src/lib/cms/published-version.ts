/** Optimistic concurrency guard. A tab must publish against the version it loaded. */
export class PublishedVersionConflict extends Error {
  constructor() {
    super("A versão publicada mudou ou a página foi aberta antes da atualização. Recarregue a página antes de publicar.");
    this.name = "PublishedVersionConflict";
  }
}
export function assertPublishedVersionMatches(expected: unknown, current: string | null) {
  if (typeof expected !== "string" || !current || expected !== current) throw new PublishedVersionConflict();
}
