function mangabuddyF() {
    let templateFuncs = {};

    templateFuncs.isChapterListPage = function() {
        return document.querySelector('a[data-chapter-row="true"]') !== null;
    };

    templateFuncs.getChapterElems = function(addRowsCallback) {
        // this is just a convenient place to do this
        let batchButton = document.querySelector("button#md-batch-download-button");
        batchButton.classList.add("md-download-button");
        let floatChapterList = document.getElementById("md-float-chapter-list");
        floatChapterList.style["border-width"] = "1px";

        let chapterList = document.querySelector("div.md\\:grid-cols-2");
        let rows = chapterList.querySelectorAll('a[data-chapter-row="true"]');
        const observer = new MutationObserver((records) => {
            let newRows = [];
            for (record of records) {
                record.addedNodes.forEach((elem) => {
                    if (elem.matches('a[data-chapter-row="true"]')) {
                        newRows.push(elem);
                    }
                });
            }
            if (newRows) {
                addRowsCallback(newRows);
            }
        });
        observer.observe(chapterList, { childList: true });
        return rows;
    };

    templateFuncs.insertNote = function(note) {
        let chapterDiv = document.querySelector("div.md\\:grid-cols-2");
        chapterDiv.parentElement.insertBefore(note, chapterDiv);
    };

    templateFuncs.processChapterElem = function(elem, pdfButton, zipButton) {
        pdfButton.classList.add("md-download-button");
        zipButton.classList.add("md-download-button");

        let link = elem.href;
        let title = elem.querySelector("div:nth-child(2) > div:nth-child(1)").textContent;

        let div = document.createElement("div");
        elem.after(div);
        div.append(elem, pdfButton, zipButton);

        return [link, title];
    };

    templateFuncs.getChapterImageUrls = function(chapterUrl, buttonGroup, reportProgress) {
        return fetchText(chapterUrl, window.location.href).then((text) => {
            // convert text to html DOM
            let parser = new DOMParser();
            let doc = parser.parseFromString(text, "text/html");
            let script = doc.querySelector("script#__NEXT_DATA__");
            if (script) {
                let parts = script.innerText.match(/"images":\[([^\]]*)\]/);
                if (parts !== null) {
                    return Array.from(parts[1].matchAll(/"([^"]*)"/g).map(x => x[1]));
                }
            }
            throw "Image list not found";
        });
    };

    templateF(templateFuncs);
}
