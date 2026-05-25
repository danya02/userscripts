// ==UserScript==
// @name         Microsoft Learn Locale Redirector
// @namespace    http://tampermonkey.net/
// @version      0.1
// @description  Redirect Microsoft Learn pages to English (en-us)
// @author       danya02
// @match        https://learn.microsoft.com/*/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';
    
    const currentUrl = window.location.href;
    
    // Match the locale pattern in Microsoft Learn URLs
    // Pattern: https://learn.microsoft.com/[locale]/...
    const localeMatch = currentUrl.match(/learn\.microsoft\.com\/([a-z]{2}-[a-z]{2})\//i);

    if (localeMatch) {
        const currentLocale = localeMatch[1];

        // Only redirect if it's not already en-us
        if (currentLocale.toLowerCase() !== 'en-us') {
            const newUrl = currentUrl.replace(
                /learn\.microsoft\.com\/[a-z]{2}-[a-z]{2}\//i,
                'learn.microsoft.com/en-us/'
            );
            window.location.href = newUrl;
        }
    }
})();
