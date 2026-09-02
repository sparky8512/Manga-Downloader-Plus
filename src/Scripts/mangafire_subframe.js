(function() {
    if (!window.location.hash.startsWith("#7d093b4b-ad4c-4790-b0bf-3063fd4c8f67:http")) {
        return;
    }

    const parentOrigin = window.location.hash.substring(38);

    let done = false;

    XMLHttpRequest.prototype.origOpen = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function(method, url, ...args) {
        const urlObj = new URL(url, window.location);
        if (urlObj.pathname.match(/^\/api\/(chapters|volumes)\//)) {
            const message = {
                ident: "7d093b4b-ad4c-4790-b0bf-3063fd4c8f67",
                cmd: "done",
                result: urlObj.href
            };
            window.parent.postMessage(message, parentOrigin);
            window.stop();
            done = true;
        }
        if (done) {
            throw Error();
        }
        return this.origOpen(method, url, ...args);
    };
}());
