import { FORM_DEMO, FORM_DEMO_PHOTO, FORM_FIELDS } from "../../constants";
import { autoResizeTextarea } from "../autoResizeTextarea";
import { getPreviewId } from "../getPreviewId";

export function initDemoBtn(demoBtn) {
    demoBtn.addEventListener("click", () => {
        FORM_FIELDS.forEach(field => {
            const input = document.getElementById(field);
            const preview = document.getElementById(getPreviewId(field));
            
            if (input && preview) {
                input.value = FORM_DEMO[field];
                preview.textContent = FORM_DEMO[field];
                
                localStorage.setItem(field, FORM_DEMO[field]);
                
                if (input.tagName.toLowerCase() === "textarea") {
                    autoResizeTextarea(input);
                }
            }
        });
        
        const previewPhoto = document.getElementById("previewPhoto");
        if (previewPhoto) {
            previewPhoto.src = FORM_DEMO_PHOTO;
            previewPhoto.classList.add("show");
        }
    
        localStorage.setItem("photo", FORM_DEMO_PHOTO);
    });
}