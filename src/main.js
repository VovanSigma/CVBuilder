import { applyTemplate } from "./utils/applyTemplate";
import { initClearBtn } from "./utils/init/initClearBtn";
import { initThemeBtn } from "./utils/init/initThemeBtn";
import { initDemoBtn } from "./utils/init/initDemoBtn";
import { FORM_FIELDS } from "./constants";
import { initPhotoInput } from "./utils/init/initPhotoInput";
import { initFormInput } from "./utils/init/initFormInput";
import { initDocxBtn } from "./utils/init/initDocxBtn";
import { initPdfBtn } from "./utils/init/initPdfBtn";

function main() {
    const savedPhotoFileName = localStorage.getItem("photoFileName");
    const photoFileName = document.getElementById("photoFileName")
    if (photoFileName && savedPhotoFileName) {
        photoFileName.textContent = savedPhotoFileName;
    }
    
    const savedPhoto = localStorage.getItem("photo");
    const previewPhoto = document.getElementById("previewPhoto");
    if (previewPhoto) {
        if (savedPhoto) {
            previewPhoto.src = savedPhoto;
            previewPhoto.classList.add("show");
        } else {
            previewPhoto.src = "";
            previewPhoto.classList.remove("show");
        }
    }
    
    const savedTemplate = localStorage.getItem("template") || "classic";
    const templateSelect = document.getElementById("templateSelect");
    if (templateSelect) {
        templateSelect.value = savedTemplate;
        applyTemplate(savedTemplate);
        
        templateSelect.addEventListener("change", () => {
            applyTemplate(templateSelect.value);
        });
    }

    /* Init input elements */
    const clearBtn = document.getElementById("clearBtn");
    const themeBtn = document.getElementById("themeBtn");
    const demoBtn = document.getElementById("demoBtn");
    const photoInput = document.getElementById("photo");
    const pdfBtn = document.getElementById("pdfBtn");
    const docxBtn = document.getElementById("docxBtn");
    
    if (clearBtn) initClearBtn(clearBtn);
    if (themeBtn) initThemeBtn(themeBtn);
    if (demoBtn) initDemoBtn(demoBtn);
    if (photoInput) initPhotoInput(photoInput);
    if (pdfBtn) initPdfBtn(pdfBtn);
    if (docxBtn) initDocxBtn(docxBtn);
    
    FORM_FIELDS.forEach(field => initFormInput(field));
}

main();

