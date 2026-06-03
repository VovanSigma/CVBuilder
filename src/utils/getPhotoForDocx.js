import { dataUrlToUint8Array } from "./dataUrlToUint8Array";

export async function getPhotoForDocx(borderColor) {
    const previewPhoto = document.getElementById("previewPhoto");

    if (!previewPhoto || !previewPhoto.classList.contains("show")) {
        return null;
    }

    return new Promise((resolve) => {
        const image = new Image();

        image.onload = function () {
            const canvas = document.createElement("canvas");

            canvas.width = 300;
            canvas.height = 300;

            const context = canvas.getContext("2d");

            if (context) {
                context.clearRect(0, 0, canvas.width, canvas.height);
    
                context.save();
    
                context.beginPath();
                context.arc(150, 150, 145, 0, Math.PI * 2);
                context.closePath();
                context.clip();
    
                context.drawImage(image, 0, 0, canvas.width, canvas.height);
    
                context.restore();
    
                context.beginPath();
                context.arc(150, 150, 145, 0, Math.PI * 2);
                context.lineWidth = 10;
                context.strokeStyle = borderColor;
                context.stroke();
            }


            const pngDataUrl = canvas.toDataURL("image/png");

            resolve(dataUrlToUint8Array(pngDataUrl));
        };

        image.onerror = function () {
            resolve(null);
        };

        image.src = previewPhoto.src;
    });
}