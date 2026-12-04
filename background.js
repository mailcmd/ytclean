// 1. Listen for YouTube API player requests
browser.webRequest.onBeforeRequest.addListener(
    (details) => {
        // 2. Create a response stream filter
        const filter = browser.webRequest.filterResponseData(details.requestId);
        const decoder = new TextDecoder("utf-8");
        const encoder = new TextEncoder();

        let responseBody = "";

        // 3. Accumulate data chunks
        filter.ondata = (event) => {
            // stream: true allows handling of truncated multi-byte characters
            console.log('[MSANTE] Receiving data:', event.data);
            responseBody += decoder.decode(event.data, {
                stream: true
            });
        };

        // 4. After the stream ends, uniformly modify and write back
        filter.onstop = () => {
            // Attempt to remove ad fields from the JSON string (simple string replacement)
            // Note: This is a simplified example and may not handle all edge cases
            console.log('[MSANTE] Get:', responseBody);

            let modifiedBody = JSON.parse(responseBody);
            delete modifiedBody.adPlacements;
            delete modifiedBody.playerAds;
            delete modifiedBody.adSlots;
            delete modifiedBody.adBreakHeartbeatParams;
            console.log('[MSANTE] adPlacements:', modifiedBody.adPlacements);
            filter.write(encoder.encode(JSON.stringify(modifiedBody)));
            filter.close(); // Must close, otherwise the request remains suspended
        };

        return {}; // For blocking listeners, returning an empty object indicates we are handling it
    },
    {
        urls: ["*://www.youtube.com/youtubei/v1/player*"],
        types: ["xmlhttprequest"] // YouTube API requests are usually XHR/fetch
    },
    ["blocking"]
);

console.log('[MSANTE] YTClean background loaded!');

