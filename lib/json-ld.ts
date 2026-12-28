/** JSON for an inline <script>: "<" is escaped so that no value can close the tag. */
export const jsonLd = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");
