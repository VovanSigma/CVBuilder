import { getPhotoForPdf } from "../getPhotoForPdf";
import { getTemplateStyles } from "../getTemplateStyles";
import pdfMake from "pdfmake/build/pdfmake";
import pdfFonts from "pdfmake/build/vfs_fonts";

pdfMake.vfs = pdfFonts.vfs || pdfFonts.pdfMake?.vfs;

export function initPdfBtn(pdfBtn) {
    pdfBtn.addEventListener("click", async () => {
        const name = document.getElementById("name").value.trim() || "Ваше ім'я";
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const city = document.getElementById("city").value.trim();
        const about = document.getElementById("about").value.trim();
        const education = document.getElementById("education").value.trim();
        const skills = document.getElementById("skills").value.trim();
        const projects = document.getElementById("projects").value.trim();

        const templateStyles = getTemplateStyles();

        const photoData = await getPhotoForPdf(templateStyles.mainColor);

        const headerColumns = [];

        if (photoData) {
            headerColumns.push({
                image: photoData,
                width: 95,
                height: 95,
                margin: [0, 0, 20, 0]
            });
        }

        headerColumns.push({
            stack: [
                {
                    text: name,
                    fontSize: 30,
                    bold: true,
                    color: templateStyles.nameColor,
                    margin: [0, 0, 0, 10]
                },
                {
                    text:
                        (email ? email + "\n" : "") +
                        (phone ? phone + "\n" : "") +
                        (city ? city : ""),
                    fontSize: 13,
                    color: templateStyles.contactColor,
                    lineHeight: 1.4
                }
            ]
        });

        const content = [
            {
                columns: headerColumns,
                columnGap: 15,
                margin: [0, 0, 0, 22]
            }
        ];

        function addSection(title, text) {
            if (!text) {
                return;
            }

            content.push(
                {
                    text: title,
                    fontSize: 22,
                    bold: true,
                    color: templateStyles.sectionColor,
                    margin: [0, 14, 0, 4]
                },
                {
                    canvas: [
                        {
                            type: "line",
                            x1: 0,
                            y1: 0,
                            x2: 515,
                            y2: 0,
                            lineWidth: 1.3,
                            lineColor: templateStyles.mainColor
                        }
                    ],
                    margin: [0, 0, 0, 8]
                },
                {
                    text: text,
                    fontSize: 13,
                    color: templateStyles.textColor,
                    lineHeight: 1.4,
                    margin: [0, 0, 0, 8]
                }
            );
        }

        addSection("Про себе", about);
        addSection("Освіта", education);
        addSection("Навички", skills);
        addSection("Проєкти", projects);

        const docDefinition = {
            pageSize: "A4",
            pageMargins: [40, 40, 40, 40],

            content: content,

            defaultStyle: {
                font: "Roboto"
            },

            info: {
                title: "CV",
                author: name,
                subject: "Резюме",
                keywords: "CV, resume, резюме"
            }
        };

        pdfMake.createPdf(docDefinition).download("CV.pdf");
    });
}