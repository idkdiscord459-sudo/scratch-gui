import {isNativeApp} from './tw-phone-mode';

const blobToBase64 = blob => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
        const result = String(reader.result);
        resolve(result.substring(result.indexOf(',') + 1));
    };
    reader.onerror = () => reject(reader.error || new Error('Could not read file'));
    reader.readAsDataURL(blob);
});

const safeFileName = name => String(name).replace(/[\\/:*?"<>|]/g, '_') || 'project.sb3';

/**
 * In the Android app, downloads from a blob URL do not work, so write the file to the app's
 * cache and open the Android share sheet, which has options such as Save to Files / Drive.
 * @param {string} filename File name
 * @param {Blob} blob File contents
 * @returns {Promise<boolean>} true if handled, false if the plugins are missing.
 */
const saveInNativeApp = async (filename, blob) => {
    const plugins = window.Capacitor && window.Capacitor.Plugins;
    if (!plugins || !plugins.Filesystem || !plugins.Share) {
        return false;
    }
    const name = safeFileName(filename);
    const data = await blobToBase64(blob);
    const written = await plugins.Filesystem.writeFile({
        path: name,
        data,
        directory: 'CACHE',
        recursive: true
    });
    await plugins.Share.share({
        title: name,
        dialogTitle: `Save ${name}`,
        url: written.uri
    });
    return true;
};

const downloadWithLink = (filename, blob) => {
    const downloadLink = document.createElement('a');
    document.body.appendChild(downloadLink);

    // Use special ms version if available to get it working on Edge.
    if (navigator.msSaveOrOpenBlob) {
        navigator.msSaveOrOpenBlob(blob, filename);
        return;
    }

    if ('download' in HTMLAnchorElement.prototype) {
        const url = window.URL.createObjectURL(blob);
        downloadLink.href = url;
        downloadLink.download = filename;
        downloadLink.type = blob.type;
        downloadLink.click();
        // remove the link after a timeout to prevent a crash on iOS 13 Safari
        window.setTimeout(() => {
            document.body.removeChild(downloadLink);
            window.URL.revokeObjectURL(url);
        }, 1000);
    } else {
        // iOS 12 Safari, open a new page and set href to data-uri
        let popup = window.open('', '_blank');
        const reader = new FileReader();
        reader.onloadend = function () {
            popup.location.href = reader.result;
            popup = null;
        };
        reader.readAsDataURL(blob);
    }
};

export default (filename, blob) => {
    if (isNativeApp()) {
        saveInNativeApp(filename, blob).then(handled => {
            if (!handled) {
                downloadWithLink(filename, blob);
            }
        })
            .catch(error => {
                // The user closing the share sheet is not an error worth reporting.
                if (!/cancel|dismiss/i.test(String(error && error.message))) {
                    // eslint-disable-next-line no-alert
                    alert(`Could not save the file: ${error && error.message ? error.message : error}`);
                }
            });
        return;
    }
    downloadWithLink(filename, blob);
};
