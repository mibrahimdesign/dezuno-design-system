// Registers a tag once, also when the file is loaded twice.
export function define(tag, element) {
    if (!customElements.get(tag))
        customElements.define(tag, element);
}
