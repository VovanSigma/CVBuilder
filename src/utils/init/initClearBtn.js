import { FORM_FIELDS } from "../../constants";
import { getDefaultText } from "../getDefaultText";
import { getPreviewId } from "../getPreviewId";

export function initClearBtn(clearBtn) {
    clearBtn.addEventListener("click", () => {
        FORM_FIELDS.forEach(field => {
            const input = document.getElementById(field);
            const preview = document.getElementById(getPreviewId(field));
    
            if (input && preview) {
                input.value = "";
                preview.textContent = getDefaultText(field);
            }
    
            localStorage.removeItem(field);
        });
    
        const previewPhoto = document.getElementById("previewPhoto");
        if (previewPhoto) {
            previewPhoto.src = "";
            previewPhoto.classList.remove("show");
        }
    
        const photo = document.getElementById("photo");
        const photoFileName = document.getElementById("photoFileName");
        if (photo && photoFileName) {
            photo.value = "";
            photoFileName.textContent = "Файл не вибрано";
        }
    
        localStorage.removeItem("photo");
        localStorage.removeItem("photoFileName");
    });
}