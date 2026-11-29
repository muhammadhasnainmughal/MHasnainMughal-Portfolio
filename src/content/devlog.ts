/**
 * Dev log posts. The "Log" link in the navbar and the /log page only appear once there's at least one post.
 *
 * `body` supports a tiny markdown subset:
 *   blank line         → new paragraph
 *   ## Heading         → section heading
 *   - item             → bullet list
 *   ```                → code block (fence on its own line, open + close)
 *   `code`             → inline code
 *   **bold**           → bold
 *   [text](https://…)  → link
 */
export type Post = { slug: string; title: string; date: string; tags?: string[]; summary: string; body: string };

export const posts: Post[] = [];
