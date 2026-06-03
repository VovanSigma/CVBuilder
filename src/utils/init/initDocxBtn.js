import { BorderStyle, Document, ImageRun, Packer, Paragraph, Table, TableCell, TableRow, TextRun, VerticalAlign, WidthType } from "docx";
import { getPhotoForDocx } from "../getPhotoForDocx";
import { getTemplateStyles } from "../getTemplateStyles";

export function initDocxBtn(docxBtn) {
    docxBtn.addEventListener("click", async () => {
        const name = document.getElementById("name").value.trim() || "Ваше ім'я";
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const city = document.getElementById("city").value.trim();
        const about = document.getElementById("about").value.trim();
        const education = document.getElementById("education").value.trim();
        const skills = document.getElementById("skills").value.trim();
        const projects = document.getElementById("projects").value.trim();

        const templateStyles = getTemplateStyles();

        const mainColor = templateStyles.mainColor.replace("#", "");
        const nameColor = templateStyles.nameColor.replace("#", "");
        const sectionColor = templateStyles.sectionColor.replace("#", "");
        const textColor = templateStyles.textColor.replace("#", "");
        const contactColor = templateStyles.contactColor.replace("#", "");

        const photoData = await getPhotoForDocx(templateStyles.mainColor);

        const content = [];

        const contactLines = [];

        if (email) {
            contactLines.push("Email: " + email);
        }

        if (phone) {
            contactLines.push("Телефон: " + phone);
        }

        if (city) {
            contactLines.push("Місто: " + city);
        }

        if (photoData) {
            content.push(
                new Table({
                    width: {
                        size: 100,
                        type: WidthType.PERCENTAGE
                    },
                    borders: {
                        top: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
                        bottom: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
                        left: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
                        right: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
                        insideHorizontal: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
                        insideVertical: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" }
                    },
                    rows: [
                        new TableRow({
                            children: [
                                new TableCell({
                                    width: {
                                        size: 25,
                                        type: WidthType.PERCENTAGE
                                    },
                                    verticalAlign: VerticalAlign.CENTER,
                                    borders: {
                                        top: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
                                        bottom: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
                                        left: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
                                        right: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" }
                                    },
                                    children: [
                                        new Paragraph({
                                            children: [
                                                new ImageRun({
                                                    type: "png",
                                                    data: photoData,
                                                    transformation: {
                                                        width: 125,
                                                        height: 125
                                                    },
                                                })
                                            ]
                                        })
                                    ]
                                }),
                                new TableCell({
                                    width: {
                                        size: 75,
                                        type: WidthType.PERCENTAGE
                                    },
                                    verticalAlign: VerticalAlign.CENTER,
                                    borders: {
                                        top: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
                                        bottom: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
                                        left: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
                                        right: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" }
                                    },
                                    children: [
                                        new Paragraph({
                                            spacing: {
                                                after: 160
                                            },
                                            children: [
                                                new TextRun({
                                                    text: name,
                                                    bold: true,
                                                    size: 42,
                                                    color: nameColor,
                                                    font: "Arial"
                                                })
                                            ]
                                        }),
                                        new Paragraph({
                                            spacing: {
                                                after: 80
                                            },
                                            children: [
                                                new TextRun({
                                                    text: email,
                                                    size: 24,
                                                    color: contactColor,
                                                    font:"Arial"
                                                })
                                            ]
                                        }),
                                        new Paragraph({
                                            spacing: {
                                                after: 80
                                            },
                                            children: [
                                                new TextRun({
                                                    text: phone,
                                                    size: 24,
                                                    color: contactColor,
                                                    font: "Arial"    
                                                })

                                            ]
                                        }),  
                                        new Paragraph({
                                            children: [
                                                new TextRun({
                                                    text: city,
                                                    size: 24,
                                                    color: contactColor,
                                                    font: "Arial"
                                                })
                                            ]
                                        })        
                                            
                                        
                                    ]
                                })
                            ]
                        })
                    ]
                })
            );
        } else {
            content.push(
                new Paragraph({
                    spacing: {
                        after: 160
                    },
                    children: [
                        new TextRun({
                            text: name,
                            bold: true,
                            size: 42,
                            color: nameColor,
                            font: "Arial"
                        })
                    ]
                })
            );

            if (contactLines.length > 0) {
                content.push(
                    new Paragraph({
                        spacing: {
                            after: 260
                        },
                        children: [
                            new TextRun({
                                text: contactLines.join("\n"),
                                size: 24,
                                color: contactColor,
                                font: "Arial"
                            })
                        ]
                    })
                );
            }
        }

        function addDocxSection(title, text) {
            if (!text) {
                return;
            }

            content.push(
                new Paragraph({
                    spacing: {
                        before: 220,
                        after: 100
                    },
                    border: {
                        bottom: {
                            color: mainColor,
                            space: 3,
                            style: BorderStyle.SINGLE,
                            size: 8
                        }
                    },
                    children: [
                        new TextRun({
                            text: title,
                            bold: true,
                            size: 34,
                            color: sectionColor,
                            font: "Arial"
                        })
                    ]
                }),
                new Paragraph({
                    spacing: {
                        after: 160
                    },
                    children: [
                        new TextRun({
                            text: text,
                            size: 26,
                            color: textColor,
                            font: "Arial"
                        })
                    ]
                })
            );
        }

        addDocxSection("Про себе", about);
        addDocxSection("Освіта", education);
        addDocxSection("Навички", skills);
        addDocxSection("Проєкти", projects);

        const documentDocx = new Document({
            sections: [
                {
                    properties: {
                        page: {
                            margin: {
                                top: 900,
                                right: 900,
                                bottom: 900,
                                left: 900
                            }
                        }
                    },
                    children: content
                }
            ]
        });

        const blob = await Packer.toBlob(documentDocx);

        window.saveAs(blob, "CV.docx");
    });
}