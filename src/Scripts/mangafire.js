function mangafireF() {
    let templateFuncs = {};

    let isChapterList = false;

    templateFuncs.isChapterListPage = function() {
        isChapterList = document.querySelector("div.title-detail__list") !== null;
        return isChapterList;
    };

    templateFuncs.getChapterElems = function(addRowsCallback) {
        // this is just a convenient place to do this
        const batchButton = document.querySelector("button#md-batch-download-button");
        batchButton.classList.add("md-download-button");

        const observer = new MutationObserver((records) => {
            let addList = [];
            let removedList = false;

            for (record of records) {
                record.addedNodes.forEach((node) => {
                    if (node.nodeType === Node.ELEMENT_NODE &&
                        node.classList.contains("title-detail__row")) {
                        const link = node.querySelector("a.title-detail__row-link");
                        if (link) {
                            addList.push(link);
                        }
                    }
                });
                record.removedNodes.forEach((node) => {
                    if (node.nodeType === Node.ELEMENT_NODE &&
                        node.classList.contains("title-detail__row")) {
                        removedList = true;
                    }
                });
            }
            if (addList || removedList) {
                addRowsCallback(addList, removedList);
            }
        });
        observer.observe(document.querySelector("div.title-detail__list"), { childList: true });

        return document.querySelectorAll("a.title-detail__row-link");
    };

    templateFuncs.insertNote = function(note) {
        let chapterDiv = (document.querySelector("div.title-detail__list"));
        chapterDiv.parentElement.insertBefore(note, chapterDiv);
    };

    templateFuncs.processChapterElem = function(elem, pdfButton, zipButton) {
        pdfButton.classList.add("md-download-button");
        zipButton.classList.add("md-download-button");

        let link = elem.href;
        let title = elem.innerText.trim().replaceAll(/\s+/g, " ");

        elem.before(pdfButton, zipButton);

        return [link, title];
    };

    let pageListUrlCache = {};

    function getImageListUrl(chapterUrl) {
        return new Promise((resolve, reject) => {
            if (chapterUrl in pageListUrlCache) {
                return pageListUrlCache[chapterUrl];
            }

            let tid = setTimeout(() => {
                document.body.removeChild(iframe);
                window.removeEventListener("message", handleMessage);
                reject("Timeout out determining image list URL");
            }, 30000);

            let iframeUrl = new URL(chapterUrl, window.location);
            iframeUrl.hash = "#7d093b4b-ad4c-4790-b0bf-3063fd4c8f67:" + window.location.origin;

            let iframe = document.createElement("iframe");
            iframe.src = iframeUrl.href;
            iframe.style.display = "none";

            function handleMessage(event) {
                if (event.origin != iframeUrl.origin) {
                    return;
                }

                if (event.source !== iframe.contentWindow) {
                    return;
                }

                if (event.data.ident != "7d093b4b-ad4c-4790-b0bf-3063fd4c8f67") {
                    return;
                }

                if (event.data.cmd == "done") {
                    clearTimeout(tid);
                    document.body.removeChild(iframe);
                    window.removeEventListener("message", handleMessage);
                    let url = event.data.result;
                    pageListUrlCache[chapterUrl] = url;
                    resolve(url);
                    return;
                }

                console.log("unhandled cmd:", event.data.cmd);
            }

            window.addEventListener("message", handleMessage);

            document.body.appendChild(iframe);
        });
    }

    templateFuncs.getChapterImageUrls = function(chapterUrl, buttonGroup, reportProgress) {
        reportProgress(0);
        return getImageListUrl(chapterUrl).then((url) => {
            reportProgress(0.5);
            return fetchText(url, chapterUrl).then((text) => {
                const parsed = JSON.parse(text);
                let chapImgs = [];
                for (const page of parsed.data.pages) {
                    chapImgs.push(page.url);
                }
                return chapImgs;
            });
        });
    };

    templateF(templateFuncs);

    // handle both deferred loading of the chapter list element and navigation
    // to chapter list page from non-chapter-list page
    const rootElem = document.querySelector("div#app-root");
    if (rootElem) {
        const observer = new MutationObserver(() => {
            if (isChapterList != (document.querySelector("div.title-detail__list") !== null)) {
                templateF(templateFuncs);
            }
        });
        observer.observe(rootElem, { childList: true, subtree: true });
    }
}
