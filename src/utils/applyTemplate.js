export function applyTemplate(template) {
    const cvPreview = document.getElementById("cvPreview");

    if (cvPreview) {
        cvPreview.classList.remove(
            "template-classic",
            "template-modern",
            "template-minimal"
        );
    
        cvPreview.classList.add("template-" + template);
    }

    localStorage.setItem("template", template);
}