import { autoResizeTextarea } from "../autoResizeTextarea";
import { getDefaultText } from "../getDefaultText";
import { getPreviewId } from "../getPreviewId";

export function initFormInput(field) {
    const input = document.getElementById(field);
    const preview = document.getElementById(getPreviewId(field));

    const savedValue = localStorage.getItem(field);

    if (input && preview) {
        if (savedValue) {
            input.value = savedValue;
            preview.textContent = savedValue;
    
            if (input.tagName.toLowerCase() === "textarea") {
                autoResizeTextarea(input);
            }
        } else {
            preview.textContent = getDefaultText(field);
        }
    
        input.addEventListener("input", () => {
            preview.textContent = input.value.trim() === ""
                ? getDefaultText(field)
                : input.value;
    
            localStorage.setItem(field, input.value);
    
            if (input.tagName.toLowerCase() === "textarea") {
                autoResizeTextarea(input);
            }
        });
    }
}