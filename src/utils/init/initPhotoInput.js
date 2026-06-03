export function initPhotoInput(photoInput) {
    photoInput.addEventListener("change", function (event) {
        const file = event.target.files[0];

        if (!file) {
            return;
        }

        const photoFileName = document.getElementById("photoFileName");
        if (photoFileName) photoFileName.textContent = file.name;

        const reader = new FileReader();

        reader.onload = function (e) {
            const previewPhoto = document.getElementById("previewPhoto");
            if (previewPhoto) {
                previewPhoto.src = e.target.result;
                previewPhoto.classList.add("show");
            }

            localStorage.setItem("photo", e.target.result);
            localStorage.setItem("photoFileName", file.name);
        };

        reader.readAsDataURL(file);
    });
}