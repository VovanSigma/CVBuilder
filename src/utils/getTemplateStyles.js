export function getTemplateStyles() {
    const templateEl = document.getElementById("templateSelect");
    const template = templateEl ? templateEl.value : "modern";

    if (template === "modern") {
        return {
            mainColor: "#2563eb",
            nameColor: "#2563eb",
            sectionColor: "#2563eb",
            textColor: "#111827",
            contactColor: "#374151"
        };
    }

    if (template === "minimal") {
        return {
            mainColor: "#9ca3af",
            nameColor: "#111827",
            sectionColor: "#111827",
            textColor: "#111827",
            contactColor: "#374151"
        };
    }

    return {
        mainColor: "#3d6b5c",
        nameColor: "#1f2937",
        sectionColor: "#1f2937",
        textColor: "#111827",
        contactColor: "#374151"
    };
}