export function getPreviewId(field) {
    return "preview" + field.charAt(0).toUpperCase() + field.slice(1);
}