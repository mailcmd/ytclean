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


a = {
    "responseContext": {
        "serviceTrackingParams": [{
            "service": "GFEEDBACK",
            "params": [{
                "key": "ipcc",
                "value": "0"
            },
                {
                    "key": "is_alc_surface",
                    "value": "false"
                },
                {
                    "key": "is_viewed_live",
                    "value": "False"
                },
                {
                    "key": "wh_paused",
                    "value": "0"
                },
                {
                    "key": "logged_in",
                    "value": "1"
                }]},
            {
                "service": "CSI",
                "params": [{
                    "key": "c",
                    "value": "WEB"
                },
                    {
                        "key": "cver",
                        "value": "2.20261125.00.00"
                    },
                    {
                        "key": "yt_li",
                        "value": "1"
                    },
                    {
                        "key": "GetWatch_rid",
                        "value": "0x29c9d34f916d7362"
                    }]},
            {
                "service": "GUIDED_HELP",
                "params": [{
                    "key": "logged_in",
                    "value": "1"
                }]},
            {
                "service": "ECATCHER",
                "params": [{
                    "key": "client.version",
                    "value": "2.20261125"
                },
                    {
                        "key": "client.name",
                        "value": "WEB"
                    }]}],
        "maxAgeSeconds": 0,
        "mainAppWebResponseContext": {
            "datasyncId": "112869465874359796959||",
            "loggedOut": false,
            "trackingParam": "k5_fmPxhoXZRiI2nkD_gLUfU3KHHGG84ce3rE4STG0S446Ajyk2AbM5IozRMkuMYNLBwOcCw59TLtslLKPQGSS"
        },
        "responseId": "IhMI-Y346rKumAMVVD25Bh0XBCn8",
        "webResponseContextExtensionData": {
            "webResponseContextPreloadData": {
                "preloadMessageNames": ["miniplayerRenderer",
                    "playerCaptionsTracklistRenderer",
                    "playerStoryboardSpecRenderer",
                    "playerMicroformatRenderer"]},
            "hasDecorated": true
        }},
    "playabilityStatus": {
        "status": "OK",
        "playableInEmbed": true,
        "miniplayer": {
            "miniplayerRenderer": {
                "playbackMode": "PLAYBACK_MODE_ALLOW"
            }},
        "contextParams": "Q0FFU0FnZ0M="
    },
    "streamingData": {
        "expiresInSeconds": "21540",
        "formats": [{
            "itag": 18,
            "url": "https://rr2---sn-c8oxu-cipl.googlevideo.com/videoplayback?expire=1796018770&ei=8r0Ma_nMINT65OUPl4ik4Q8&ip=2800%3A560%3A3be%3Afa00%3Ae486%3A5e1f%3Ac387%3A3fd3&id=o-AFWDjzFr5Z7NPLPIDePw5FrHRZ9E2tCHVFPeszm5GGrD&itag=18&source=youtube&requiressl=yes&xpc=EgVo2aDSNQ%3D%3D&cps=351&met=1795997170%2C&mh=nH&mm=31%2C29&mn=sn-c8oxu-cipl%2Csn-j5c5nx-x1xee&ms=au%2Crdu&mv=m&mvi=2&pl=42&rms=au%2Cau&pcm2=no&initcwndbps=2298375&siu=1&bui=AZFAFb9z0xruEJs5D6BU5oIEQXOoHfDpwawXXZTb5HWnkImP9e1MT7PNWOiWFNIU7Dus2t-a5A&spc=nfZ8Zm0lN4o076lgut4VGY5N5Oue4HJ9jjjp2dq2T2RQOKEJV5tYKlk28P5d&vprv=1&svpuc=1&mime=video%2Fmp4&ns=QhOnERQJsnz4ToMUG9fKHCEa&rqh=1&cnr=14&ratebypass=yes&dur=286.905&lmt=1766278014944655&mt=1795996650&fvip=7&epbp=1&fexp=51565115%2C52250119&c=WEB&sefc=1&txp=5309224&n=OyCsu2i3KVwVZf-Qb&sparams=expire%2Cei%2Cip%2Cid%2Citag%2Csource%2Crequiressl%2Cxpc%2Cpcm2%2Csiu%2Cbui%2Cspc%2Cvprv%2Csvpuc%2Cmime%2Cns%2Crqh%2Ccnr%2Cratebypass%2Cdur%2Clmt&sig=AE0s2JYwRQIgJIRRGpPIcaZoSjKeTxDOj5HhPwnGtbT5e0iqcdyXsQgCIQC0n1zwgrDZUNkw3YxaZSpaaMv5b3EnF-BWk-xaIWUdvA%3D%3D&lsparams=cps%2Cmet%2Cmh%2Cmm%2Cmn%2Cms%2Cmv%2Cmvi%2Cpl%2Crms%2Cinitcwndbps&lsig=APaTxxMwRQIgc0ZbTwIExaBof410TYS2eQ9DNlHF6N4HQXtz6bKZqeUCIQCcIYm-EaDeiyTKr5m_-Zthno2tar0gYDg84v9aMYdxCA%3D%3D",
            "mimeType": "video/mp4; codecs=\"avc1.42001E, mp4a.40.2\"",
            "bitrate": 560143,
            "width": 640,
            "height": 360,
            "lastModified": "1766278014944655",
            "quality": "medium",
            "fps": 30,
            "qualityLabel": "360p",
            "projectionType": "RECTANGULAR",
            "audioQuality": "AUDIO_QUALITY_LOW",
            "approxDurationMs": "286905",
            "audioSampleRate": "44100",
            "audioChannels": 2,
            "qualityOrdinal": "QUALITY_ORDINAL_360P"
        }],
        "adaptiveFormats": [{
            "itag": 137,
            "mimeType": "video/mp4; codecs=\"avc1.640028\"",
            "bitrate": 4174401,
            "width": 1920,
            "height": 1080,
            "initRange": {
                "start": "0",
                "end": "741"
            },
            "indexRange": {
                "start": "742",
                "end": "1349"
            },
            "lastModified": "1766278014316316",
            "contentLength": "122643374",
            "quality": "hd1080",
            "fps": 30,
            "qualityLabel": "1080p",
            "projectionType": "RECTANGULAR",
            "averageBitrate": 3420227,
            "approxDurationMs": "286866",
            "qualityOrdinal": "QUALITY_ORDINAL_1080P"
        },
            {
                "itag": 248,
                "mimeType": "video/webm; codecs=\"vp9\"",
                "bitrate": 3553949,
                "width": 1920,
                "height": 1080,
                "initRange": {
                    "start": "0",
                    "end": "219"
                },
                "indexRange": {
                    "start": "220",
                    "end": "1066"
                },
                "lastModified": "1766278018914799",
                "contentLength": "90002891",
                "quality": "hd1080",
                "fps": 30,
                "qualityLabel": "1080p",
                "projectionType": "RECTANGULAR",
                "averageBitrate": 2509963,
                "colorInfo": {
                    "primaries": "COLOR_PRIMARIES_BT709",
                    "transferCharacteristics": "COLOR_TRANSFER_CHARACTERISTICS_BT709",
                    "matrixCoefficients": "COLOR_MATRIX_COEFFICIENTS_BT709"
                },
                "approxDurationMs": "286866",
                "qualityOrdinal": "QUALITY_ORDINAL_1080P"
            },
            {
                "itag": 399,
                "mimeType": "video/mp4; codecs=\"av01.0.08M.08\"",
                "bitrate": 2617739,
                "width": 1920,
                "height": 1080,
                "initRange": {
                    "start": "0",
                    "end": "699"
                },
                "indexRange": {
                    "start": "700",
                    "end": "1307"
                },
                "lastModified": "1782654161373216",
                "contentLength": "64620537",
                "quality": "hd1080",
                "fps": 30,
                "qualityLabel": "1080p",
                "projectionType": "RECTANGULAR",
                "averageBitrate": 1802110,
                "colorInfo": {
                    "primaries": "COLOR_PRIMARIES_BT709",
                    "transferCharacteristics": "COLOR_TRANSFER_CHARACTERISTICS_BT709",
                    "matrixCoefficients": "COLOR_MATRIX_COEFFICIENTS_BT709"
                },
                "approxDurationMs": "286866",
                "qualityOrdinal": "QUALITY_ORDINAL_1080P"
            },
            {
                "itag": 136,
                "mimeType": "video/mp4; codecs=\"avc1.64001F\"",
                "bitrate": 2141564,
                "width": 1280,
                "height": 720,
                "initRange": {
                    "start": "0",
                    "end": "739"
                },
                "indexRange": {
                    "start": "740",
                    "end": "1347"
                },
                "lastModified": "1766278013564622",
                "contentLength": "58533863",
                "quality": "hd720",
                "fps": 30,
                "qualityLabel": "720p",
                "projectionType": "RECTANGULAR",
                "averageBitrate": 1632368,
                "approxDurationMs": "286866",
                "qualityOrdinal": "QUALITY_ORDINAL_720P"
            },
            {
                "itag": 247,
                "mimeType": "video/webm; codecs=\"vp9\"",
                "bitrate": 2099500,
                "width": 1280,
                "height": 720,
                "initRange": {
                    "start": "0",
                    "end": "219"
                },
                "indexRange": {
                    "start": "220",
                    "end": "1058"
                },
                "lastModified": "1766278016849252",
                "contentLength": "49017697",
                "quality": "hd720",
                "fps": 30,
                "qualityLabel": "720p",
                "projectionType": "RECTANGULAR",
                "averageBitrate": 1366985,
                "colorInfo": {
                    "primaries": "COLOR_PRIMARIES_BT709",
                    "transferCharacteristics": "COLOR_TRANSFER_CHARACTERISTICS_BT709",
                    "matrixCoefficients": "COLOR_MATRIX_COEFFICIENTS_BT709"
                },
                "approxDurationMs": "286866",
                "qualityOrdinal": "QUALITY_ORDINAL_720P"
            },
            {
                "itag": 398,
                "mimeType": "video/mp4; codecs=\"av01.0.05M.08\"",
                "bitrate": 1505679,
                "width": 1280,
                "height": 720,
                "initRange": {
                    "start": "0",
                    "end": "699"
                },
                "indexRange": {
                    "start": "700",
                    "end": "1307"
                },
                "lastModified": "1782649572110691",
                "contentLength": "34329565",
                "quality": "hd720",
                "fps": 30,
                "qualityLabel": "720p",
                "projectionType": "RECTANGULAR",
                "averageBitrate": 957368,
                "colorInfo": {
                    "primaries": "COLOR_PRIMARIES_BT709",
                    "transferCharacteristics": "COLOR_TRANSFER_CHARACTERISTICS_BT709",
                    "matrixCoefficients": "COLOR_MATRIX_COEFFICIENTS_BT709"
                },
                "approxDurationMs": "286866",
                "qualityOrdinal": "QUALITY_ORDINAL_720P"
            },
            {
                "itag": 135,
                "mimeType": "video/mp4; codecs=\"avc1.4D401F\"",
                "bitrate": 1101554,
                "width": 854,
                "height": 480,
                "initRange": {
                    "start": "0",
                    "end": "740"
                },
                "indexRange": {
                    "start": "741",
                    "end": "1348"
                },
                "lastModified": "1766278013301162",
                "contentLength": "27292390",
                "quality": "large",
                "fps": 30,
                "qualityLabel": "480p",
                "projectionType": "RECTANGULAR",
                "averageBitrate": 761118,
                "approxDurationMs": "286866",
                "qualityOrdinal": "QUALITY_ORDINAL_480P"
            },
            {
                "itag": 244,
                "mimeType": "video/webm; codecs=\"vp9\"",
                "bitrate": 1012784,
                "width": 854,
                "height": 480,
                "initRange": {
                    "start": "0",
                    "end": "219"
                },
                "indexRange": {
                    "start": "220",
                    "end": "1042"
                },
                "lastModified": "1766278016139799",
                "contentLength": "24151932",
                "quality": "large",
                "fps": 30,
                "qualityLabel": "480p",
                "projectionType": "RECTANGULAR",
                "averageBitrate": 673539,
                "colorInfo": {
                    "primaries": "COLOR_PRIMARIES_BT709",
                    "transferCharacteristics": "COLOR_TRANSFER_CHARACTERISTICS_BT709",
                    "matrixCoefficients": "COLOR_MATRIX_COEFFICIENTS_BT709"

                },
                "approxDurationMs": "286866",
                "qualityOrdinal": "QUALITY_ORDINAL_480P"
            },
            {
                "itag": 397,
                "mimeType": "video/mp4; codecs=\"av01.0.04M.08\"",
                "bitrate": 864193,
                "width": 854,
                "height": 480,
                "initRange": {
                    "start": "0",
                    "end": "699"
                },
                "indexRange": {
                    "start": "700",
                    "end": "1307"
                },
                "lastModified": "1782647804469579",
                "contentLength": "18965083",
                "quality": "large",
                "fps": 30,
                "qualityLabel": "480p",
                "projectionType": "RECTANGULAR",
                "averageBitrate": 528890,
                "colorInfo": {
                    "primaries": "COLOR_PRIMARIES_BT709",
                    "transferCharacteristics": "COLOR_TRANSFER_CHARACTERISTICS_BT709",
                    "matrixCoefficients": "COLOR_MATRIX_COEFFICIENTS_BT709"
                },
                "approxDurationMs": "286866",
                "qualityOrdinal": "QUALITY_ORDINAL_480P"
            },
            {
                "itag": 134,
                "mimeType": "video/mp4; codecs=\"avc1.4D401E\"",
                "bitrate": 568510,
                "width": 640,
                "height": 360,
                "initRange": {
                    "start": "0",
                    "end": "740"
                },
                "indexRange": {
                    "start": "741",
                    "end": "1348"
                },
                "lastModified": "1766278013425392",
                "contentLength": "15485788",
                "quality": "medium",
                "fps": 30,
                "qualityLabel": "360p",
                "projectionType": "RECTANGULAR",
                "averageBitrate": 431861,
                "highReplication": true,
                "approxDurationMs": "286866",
                "qualityOrdinal": "QUALITY_ORDINAL_360P"
            },
            {
                "itag": 243,
                "mimeType": "video/webm; codecs=\"vp9\"",
                "bitrate": 532960,
                "width": 640,
                "height": 360,
                "initRange": {
                    "start": "0",
                    "end": "219"
                },
                "indexRange": {
                    "start": "220",
                    "end": "1028"
                },
                "lastModified": "1766278015912411",
                "contentLength": "13424622",
                "quality": "medium",
                "fps": 30,
                "qualityLabel": "360p",
                "projectionType": "RECTANGULAR",
                "averageBitrate": 374380,
                "colorInfo": {
                    "primaries": "COLOR_PRIMARIES_BT709",
                    "transferCharacteristics": "COLOR_TRANSFER_CHARACTERISTICS_BT709",
                    "matrixCoefficients": "COLOR_MATRIX_COEFFICIENTS_BT709"
                },
                "approxDurationMs": "286866",
                "qualityOrdinal": "QUALITY_ORDINAL_360P"
            },
            {
                "itag": 396,
                "mimeType": "video/mp4; codecs=\"av01.0.01M.08\"",
                "bitrate": 446097,
                "width": 640,
                "height": 360,
                "initRange": {
                    "start": "0",
                    "end": "699"
                },
                "indexRange": {
                    "start": "700",
                    "end": "1307"
                },
                "lastModified": "1782647801447591",
                "contentLength": "11543035",
                "quality": "medium",
                "fps": 30,
                "qualityLabel": "360p",
                "projectionType": "RECTANGULAR",
                "averageBitrate": 321907,
                "colorInfo": {
                    "primaries": "COLOR_PRIMARIES_BT709",
                    "transferCharacteristics": "COLOR_TRANSFER_CHARACTERISTICS_BT709",
                    "matrixCoefficients": "COLOR_MATRIX_COEFFICIENTS_BT709"
                },
                "approxDurationMs": "286866",
                "qualityOrdinal": "QUALITY_ORDINAL_360P"
            },
            {
                "itag": 133,
                "mimeType": "video/mp4; codecs=\"avc1.4D4015\"",
                "bitrate": 249197,
                "width": 426,
                "height": 240,
                "initRange": {
                    "start": "0",
                    "end": "739"
                },
                "indexRange": {
                    "start": "740",
                    "end": "1347"
                },
                "lastModified": "1766278013665845",
                "contentLength": "7617811",
                "quality": "small",
                "fps": 30,
                "qualityLabel": "240p",
                "projectionType": "RECTANGULAR",
                "averageBitrate": 212442,
                "approxDurationMs": "286866",
                "qualityOrdinal": "QUALITY_ORDINAL_240P"
            },
            {
                "itag": 242,
                "mimeType": "video/webm; codecs=\"vp9\"",
                "bitrate": 284120,
                "width": 426,
                "height": 240,
                "initRange": {
                    "start": "0",
                    "end": "218"
                },
                "indexRange": {
                    "start": "219",
                    "end": "1027"
                },
                "lastModified": "1766278017499459",
                "contentLength": "7288051",
                "quality": "small",
                "fps": 30,
                "qualityLabel": "240p",
                "projectionType": "RECTANGULAR",
                "averageBitrate": 203246,
                "colorInfo": {
                    "primaries": "COLOR_PRIMARIES_BT709",
                    "transferCharacteristics": "COLOR_TRANSFER_CHARACTERISTICS_BT709",
                    "matrixCoefficients": "COLOR_MATRIX_COEFFICIENTS_BT709"
                },
                "approxDurationMs": "286866",
                "qualityOrdinal": "QUALITY_ORDINAL_240P"
            },
            {
                "itag": 395,
                "mimeType": "video/mp4; codecs=\"av01.0.00M.08\"",
                "bitrate": 207088,
                "width": 426,
                "height": 240,
                "initRange": {
                    "start": "0",
                    "end": "699"
                },
                "indexRange": {
                    "start": "700",
                    "end": "1307"
                },
                "lastModified": "1782647852653436",
                "contentLength": "5862391",
                "quality": "small",
                "fps": 30,
                "qualityLabel": "240p",
                "projectionType": "RECTANGULAR",
                "averageBitrate": 163487,
                "colorInfo": {
                    "primaries": "COLOR_PRIMARIES_BT709",
                    "transferCharacteristics": "COLOR_TRANSFER_CHARACTERISTICS_BT709",
                    "matrixCoefficients": "COLOR_MATRIX_COEFFICIENTS_BT709"
                },
                "approxDurationMs": "286866",
                "qualityOrdinal": "QUALITY_ORDINAL_240P"
            },
            {
                "itag": 160,
                "mimeType": "video/mp4; codecs=\"avc1.4D400C\"",
                "bitrate": 115093,
                "width": 256,
                "height": 144,
                "initRange": {
                    "start": "0",
                    "end": "738"
                },
                "indexRange": {
                    "start": "739",
                    "end": "1346"
                },
                "lastModified": "1766278013134294",
                "contentLength": "3494672",
                "quality": "tiny",
                "fps": 30,
                "qualityLabel": "144p",
                "projectionType": "RECTANGULAR",
                "averageBitrate": 97457,
                "approxDurationMs": "286866",
                "qualityOrdinal": "QUALITY_ORDINAL_144P"
            },
            {
                "itag": 278,
                "mimeType": "video/webm; codecs=\"vp9\"",
                "bitrate": 134254,
                "width": 256,
                "height": 144,
                "initRange": {
                    "start": "0",
                    "end": "218"
                },
                "indexRange": {
                    "start": "219",
                    "end": "1026"
                },
                "lastModified": "1766278015824008",
                "contentLength": "3655033",
                "quality": "tiny",
                "fps": 30,
                "qualityLabel": "144p",
                "projectionType": "RECTANGULAR",
                "averageBitrate": 101930,
                "colorInfo": {
                    "primaries": "COLOR_PRIMARIES_BT709",
                    "transferCharacteristics": "COLOR_TRANSFER_CHARACTERISTICS_BT709",
                    "matrixCoefficients": "COLOR_MATRIX_COEFFICIENTS_BT709"
                },
                "approxDurationMs": "286866",
                "qualityOrdinal": "QUALITY_ORDINAL_144P"
            },
            {
                "itag": 394,
                "mimeType": "video/mp4; codecs=\"av01.0.00M.08\"",
                "bitrate": 93374,
                "width": 256,
                "height": 144,
                "initRange": {
                    "start": "0",
                    "end": "699"
                },
                "indexRange": {
                    "start": "700",
                    "end": "1307"
                },
                "lastModified": "1782647867788591",
                "contentLength": "2872285",
                "quality": "tiny",
                "fps": 30,
                "qualityLabel": "144p",
                "projectionType": "RECTANGULAR",
                "averageBitrate": 80101,
                "colorInfo": {
                    "primaries": "COLOR_PRIMARIES_BT709",
                    "transferCharacteristics": "COLOR_TRANSFER_CHARACTERISTICS_BT709",
                    "matrixCoefficients": "COLOR_MATRIX_COEFFICIENTS_BT709"
                },
                "approxDurationMs": "286866",
                "qualityOrdinal": "QUALITY_ORDINAL_144P"
            },
            {
                "itag": 140,
                "mimeType": "audio/mp4; codecs=\"mp4a.40.2\"",
                "bitrate": 130767,
                "initRange": {
                    "start": "0",
                    "end": "722"
                },
                "indexRange": {
                    "start": "723",
                    "end": "1102"
                },
                "lastModified": "1766278002154775",
                "contentLength": "4644590",
                "quality": "tiny",
                "projectionType": "RECTANGULAR",
                "averageBitrate": 129508,
                "highReplication": true,
                "audioQuality": "AUDIO_QUALITY_MEDIUM",
                "approxDurationMs": "286905",
                "audioSampleRate": "44100",
                "audioChannels": 2,
                "loudnessDb": -3.1599998,
                "trackAbsoluteLoudnessLkfs": -17.16,
                "qualityOrdinal": "QUALITY_ORDINAL_UNKNOWN"
            },
            {
                "itag": 140,
                "mimeType": "audio/mp4; codecs=\"mp4a.40.2\"",
                "bitrate": 130771,
                "initRange": {
                    "start": "0",
                    "end": "722"
                },
                "indexRange": {
                    "start": "723",
                    "end": "1102"
                },
                "lastModified": "1766278029416499",
                "contentLength": "4644617",
                "quality": "tiny",
                "xtags": "CggKA2RyYxIBMQ",
                "projectionType": "RECTANGULAR",
                "averageBitrate": 129509,
                "highReplication": true,
                "audioQuality": "AUDIO_QUALITY_MEDIUM",
                "approxDurationMs": "286905",
                "audioSampleRate": "44100",
                "audioChannels": 2,
                "loudnessDb": -2.7800007,
                "isDrc": true,
                "trackAbsoluteLoudnessLkfs": -16.78,
                "qualityOrdinal": "QUALITY_ORDINAL_UNKNOWN"
            },
            {
                "itag": 249,
                "mimeType": "audio/webm; codecs=\"opus\"",
                "bitrate": 64393,
                "initRange": {
                    "start": "0",
                    "end": "265"
                },
                "indexRange": {
                    "start": "266",
                    "end": "755"
                },
                "lastModified": "1766278066435327",
                "contentLength": "1912937",
                "quality": "tiny",
                "projectionType": "RECTANGULAR",
                "averageBitrate": 53344,
                "audioQuality": "AUDIO_QUALITY_LOW",
                "approxDurationMs": "286881",
                "audioSampleRate": "48000",
                "audioChannels": 2,
                "loudnessDb": -3.1599998,
                "trackAbsoluteLoudnessLkfs": -17.16,
                "qualityOrdinal": "QUALITY_ORDINAL_UNKNOWN"
            },
            {
                "itag": 249,
                "mimeType": "audio/webm; codecs=\"opus\"",
                "bitrate": 64645,
                "initRange": {
                    "start": "0",
                    "end": "265"
                },
                "indexRange": {
                    "start": "266",
                    "end": "755"
                },
                "lastModified": "1766278034242563",
                "contentLength": "1919433",
                "quality": "tiny",
                "xtags": "CggKA2RyYxIBMQ",
                "projectionType": "RECTANGULAR",
                "averageBitrate": 53525,
                "audioQuality": "AUDIO_QUALITY_LOW",
                "approxDurationMs": "286881",
                "audioSampleRate": "48000",
                "audioChannels": 2,
                "loudnessDb": -2.7800007,
                "isDrc": true,
                "trackAbsoluteLoudnessLkfs": -16.78,
                "qualityOrdinal": "QUALITY_ORDINAL_UNKNOWN"
            },
            {
                "itag": 250,
                "mimeType": "audio/webm; codecs=\"opus\"",
                "bitrate": 82497,
                "initRange": {
                    "start": "0",
                    "end": "265"
                },
                "indexRange": {
                    "start": "266",
                    "end": "755"
                },
                "lastModified": "1766278083796768",
                "contentLength": "2481503",
                "quality": "tiny",
                "projectionType": "RECTANGULAR",
                "averageBitrate": 69199,
                "audioQuality": "AUDIO_QUALITY_LOW",
                "approxDurationMs": "286881",
                "audioSampleRate": "48000",
                "audioChannels": 2,
                "loudnessDb": -3.1599998,
                "trackAbsoluteLoudnessLkfs": -17.16,
                "qualityOrdinal": "QUALITY_ORDINAL_UNKNOWN"
            },
            {
                "itag": 250,
                "mimeType": "audio/webm; codecs=\"opus\"",
                "bitrate": 82734,
                "initRange": {
                    "start": "0",
                    "end": "265"
                },
                "indexRange": {
                    "start": "266",
                    "end": "755"
                },
                "lastModified": "1766278034242517",
                "contentLength": "2490659",
                "quality": "tiny",
                "xtags": "CggKA2RyYxIBMQ",
                "projectionType": "RECTANGULAR",
                "averageBitrate": 69454,
                "audioQuality": "AUDIO_QUALITY_LOW",
                "approxDurationMs": "286881",
                "audioSampleRate": "48000",
                "audioChannels": 2,
                "loudnessDb": -2.7800007,
                "isDrc": true,
                "trackAbsoluteLoudnessLkfs": -16.78,
                "qualityOrdinal": "QUALITY_ORDINAL_UNKNOWN"
            },
            {
                "itag": 251,
                "mimeType": "audio/webm; codecs=\"opus\"",
                "bitrate": 150648,
                "initRange": {
                    "start": "0",
                    "end": "265"
                },
                "indexRange": {
                    "start": "266",
                    "end": "755"
                },
                "lastModified": "1766278091304054",
                "contentLength": "4781372",
                "quality": "tiny",
                "projectionType": "RECTANGULAR",
                "averageBitrate": 133333,
                "audioQuality": "AUDIO_QUALITY_MEDIUM",
                "approxDurationMs": "286881",
                "audioSampleRate": "48000",
                "audioChannels": 2,
                "loudnessDb": -3.1599998,
                "trackAbsoluteLoudnessLkfs": -17.16,
                "qualityOrdinal": "QUALITY_ORDINAL_UNKNOWN"
            },
            {
                "itag": 251,
                "mimeType": "audio/webm; codecs=\"opus\"",
                "bitrate": 150836,
                "initRange": {
                    "start": "0",
                    "end": "265"
                },
                "indexRange": {
                    "start": "266",
                    "end": "755"
                },
                "lastModified": "1766278034257512",
                "contentLength": "4804870",
                "quality": "tiny",
                "xtags": "CggKA2RyYxIBMQ",
                "projectionType": "RECTANGULAR",
                "averageBitrate": 133989,
                "audioQuality": "AUDIO_QUALITY_MEDIUM",
                "approxDurationMs": "286881",
                "audioSampleRate": "48000",
                "audioChannels": 2,
                "loudnessDb": -2.7800007,
                "isDrc": true,
                "trackAbsoluteLoudnessLkfs": -16.78,
                "qualityOrdinal": "QUALITY_ORDINAL_UNKNOWN"
            }],
        "serverAbrStreamingUrl": "https://rr2---sn-c8oxu-cipl.googlevideo.com/videoplayback?expire=1796018770&ei=8r0Ma_nMINT65OUPl4ik4Q8&ip=2800%3A560%3A3be%3Afa00%3Ae486%3A5e1f%3Ac387%3A3fd3&id=o-AFWDjzFr5Z7NPLPIDePw5FrHRZ9E2tCHVFPeszm5GGrD&source=youtube&requiressl=yes&xpc=EgVo2aDSNQ%3D%3D&cps=351&met=1795997170%2C&mh=nH&mm=31%2C29&mn=sn-c8oxu-cipl%2Csn-j5c5nx-x1xee&ms=au%2Crdu&mv=m&mvi=2&pl=42&rms=au%2Cau&pcm2=no&initcwndbps=2298375&siu=1&spc=nfZ8Zm0mN4o076lgut4VGY5N5Oue4HJ9jjjp2dq2T2RQOKEJV5tYKlkG9Q&svpuc=1&ns=r2_gIthwQWdZ4HUg6ESDTS8a&sabr=1&rqh=1&mt=1795996650&fvip=7&epbp=1&keepalive=yes&fexp=51565115%2C52250119&c=WEB&n=fgbpJS2kpCGNyPd-W&sparams=expire%2Cei%2Cip%2Cid%2Csource%2Crequiressl%2Cxpc%2Cpcm2%2Csiu%2Cspc%2Csvpuc%2Cns%2Csabr%2Crqh&sig=AE0s2JYwRgIhAIAvni39rXQKGeS4_Idlsv1QlDXYLkfdpcYCJWjq3ReZAiEA3kzbVdR-_yo-R97mEr1AIecQBKcKbfghmP8lhS9UAjA%3D&lsparams=cps%2Cmet%2Cmh%2Cmm%2Cmn%2Cms%2Cmv%2Cmvi%2Cpl%2Crms%2Cinitcwndbps&lsig=APaTxxMwRQIgc0ZbTwIExaBof410TYS2eQ9DNlHF6N4HQXtz6bKZqeUCIQCcIYm-EaDeiyTKr5m_-Zthno2tar0gYDg84v9aMYdxCA%3D%3D"
    },
    "playbackTracking": {
        "videostatsPlaybackUrl": {
            "baseUrl": "https://s.youtube.com/api/stats/playback?cl=1027742681&docid=nRHuMCt-iKc&ei=8r0Ma_nMINT65OUPl4ik4Q8&feature=g-high-rec&fexp=&ns=yt&plid=AAZhcy1euU4Ellty&referrer=https%3A%2F%2Fwww.youtube.com%2F&sdetail=p%3A%2F&sourceid=y&autonav=1&autoplay=1&delay=10&el=detailpage&len=287&mos=1&of=XEMcGGHxxmutsKhmv6Y86A&uga=m42&vm=CAEQARgEOjJBSHFpSlRLUW1iU081bjlDWGgxOGdQYnNlNVA0MC1LNkRUak9wTVlObl9jUDBWVDNnQWJeQUJjV25zUWE2LXhzWWxRNEJ3alA0RlNNcTlhaUVyTDR3ZWFNa0VvYlhSMzVpME5HdzNINnZjazhHNFktT2JvWWY2VU42Z2hWX002WDRFVHVSMUVzMFVjZzNDaXZlUQ"
        },
        "videostatsDelayplayUrl": {
            "baseUrl": "https://s.youtube.com/api/stats/delayplay?cl=1027742681&docid=nRHuMCt-iKc&ei=8r0Ma_nMINT65OUPl4ik4Q8&feature=g-high-rec&fexp=&ns=yt&plid=AAZhcy1euU4Ellty&referrer=https%3A%2F%2Fwww.youtube.com%2F&sdetail=p%3A%2F&sourceid=y&autonav=1&autoplay=1&delay=10&el=detailpage&len=287&mos=1&of=XEMcGGHxxmutsKhmv6Y86A&uga=m42&vm=CAEQARgEOjJBSHFpSlRLUW1iU081bjlDWGgxOGdQYnNlNVA0MC1LNkRUak9wTVlObl9jUDBWVDNnQWJeQUJjV25zUWE2LXhzWWxRNEJ3alA0RlNNcTlhaUVyTDR3ZWFNa0VvYlhSMzVpME5HdzNINnZjazhHNFktT2JvWWY2VU42Z2hWX002WDRFVHVSMUVzMFVjZzNDaXZlUQ",
            "elapsedMediaTimeSeconds": 10
        },
        "videostatsWatchtimeUrl": {
            "baseUrl": "https://s.youtube.com/api/stats/watchtime?cl=1027742681&docid=nRHuMCt-iKc&ei=8r0Ma_nMINT65OUPl4ik4Q8&feature=g-high-rec&fexp=&ns=yt&plid=AAZhcy1euU4Ellty&referrer=https%3A%2F%2Fwww.youtube.com%2F&sdetail=p%3A%2F&sourceid=y&autonav=1&autoplay=1&el=detailpage&len=287&mos=1&of=XEMcGGHxxmutsKhmv6Y86A&uga=m42&vm=CAEQARgEOjJBSHFpSlRLUW1iU081bjlDWGgxOGdQYnNlNVA0MC1LNkRUak9wTVlObl9jUDBWVDNnQWJeQUJjV25zUWE2LXhzWWxRNEJ3alA0RlNNcTlhaUVyTDR3ZWFNa0VvYlhSMzVpME5HdzNINnZjazhHNFktT2JvWWY2VU42Z2hWX002WDRFVHVSMUVzMFVjZzNDaXZlUQ"
        },
        "ptrackingUrl": {
            "baseUrl": "https://www.youtube.com/ptracking?ei=8r0Ma_nMINT65OUPl4ik4Q8&oid=bcLMhMVicdtKXuI9gK5E4A&plid=AAZhcy1euU4Ellty&pltype=content&ptchn=aJ-3AFrtb5isPHKc_Yxgxw&ptk=youtube_single&video_id=nRHuMCt-iKc"
        },
        "qoeUrl": {
            "baseUrl": "https://s.youtube.com/api/stats/qoe?cl=1027742681&docid=nRHuMCt-iKc&ei=8r0Ma_nMINT65OUPl4ik4Q8&el=detailpage&event=streamingstats&feature=g-high-rec&fexp=&ns=yt&plid=AAZhcy1euU4Ellty&sdetail=p%3A%2F&sourceid=y"
        },
        "atrUrl": {
            "baseUrl": "https://s.youtube.com/api/stats/atr?c=WEB&docid=nRHuMCt-iKc&ei=8r0Ma_nMINT65OUPl4ik4Q8&feature=g-high-rec&len=287&ns=yt&plid=AAZhcy1euU4Ellty&ver=2&vm=CAEQARgEOjJBSHFpSlRLUW1iU081bjlDWGgxOGdQYnNlNVA0MC1LNkRUak9wTVlObl9jUDBWVDNnQWJeQUJjV25zUWE2LXhzWWxRNEJ3alA0RlNNcTlhaUVyTDR3ZWFNa0VvYlhSMzVpME5HdzNINnZjazhHNFktT2JvWWY2VU42Z2hWX002WDRFVHVSMUVzMFVjZzNDaXZlUQ",
            "elapsedMediaTimeSeconds": 5
        },
        "videostatsScheduledFlushWalltimeSeconds": [10,
            20,
            30],
        "videostatsDefaultFlushIntervalSeconds": 40
    },
    "captions": {
        "playerCaptionsTracklistRenderer": {
            "captionTracks": [{
                "baseUrl": "https://www.youtube.com/api/timedtext?v=nRHuMCt-iKc&ei=8r0Ma_nMINT65OUPl4ik4Q8&caps=asr&opi=112496729&exp=xpo,xpe&xoaf=7&xowf=1&hl=es-419&ip=0.0.0.0&ipbits=0&expire=1796022370&sparams=ip,ipbits,expire,v,ei,caps,opi,exp,xoaf&signature=9AE5BABC5CBB903D13F0EA850DE6073B5251DECD.4E23B79CDD0690BBD7CA413A725D30FDA902D342&key=yt8&kind=asr&lang=es",
                "name": {
                    "simpleText": "Español (generado automáticamente)"
                },
                "vssId": "a.es",
                "languageCode": "es",
                "kind": "asr",
                "isTranslatable": true,
                "trackName": ""
            }],
            "audioTracks": [{
                "captionTrackIndices": [0],
                "defaultCaptionTrackIndex": 0,
                "hasDefaultTrack": true,
                "captionsInitialState": "CAPTIONS_INITIAL_STATE_ON_REQUIRED"
            }],
            "translationLanguages": [{
                "languageCode": "ab",
                "languageName": {
                    "simpleText": "Abjasio"
                }},
                {
                    "languageCode": "aa",
                    "languageName": {
                        "simpleText": "Afar"
                    }},
                {
                    "languageCode": "af",
                    "languageName": {
                        "simpleText": "Afrikáans"
                    }},
                {
                    "languageCode": "ay",
                    "languageName": {
                        "simpleText": "Aimara"
                    }},
                {
                    "languageCode": "ak",
                    "languageName": {
                        "simpleText": "Akan"
                    }},
                {
                    "languageCode": "sq",
                    "languageName": {
                        "simpleText": "Albanés"
                    }},
                {
                    "languageCode": "de",
                    "languageName": {
                        "simpleText": "Alemán"
                    }},
                {
                    "languageCode": "am",
                    "languageName": {
                        "simpleText": "Amárico"
                    }},
                {
                    "languageCode": "ar",
                    "languageName": {
                        "simpleText": "Árabe"
                    }},
                {
                    "languageCode": "hy",
                    "languageName": {
                        "simpleText": "Armenio"
                    }},
                {
                    "languageCode": "as",
                    "languageName": {
                        "simpleText": "Asamés"
                    }},
                {
                    "languageCode": "az",
                    "languageName": {
                        "simpleText": "Azerbaiyano"
                    }},
                {
                    "languageCode": "ba",
                    "languageName": {
                        "simpleText": "Baskir"
                    }},
                {
                    "languageCode": "bn",
                    "languageName": {
                        "simpleText": "Bengalí"
                    }},
                {
                    "languageCode": "bho",
                    "languageName": {
                        "simpleText": "Bhoyapurí"
                    }},
                {
                    "languageCode": "be",
                    "languageName": {
                        "simpleText": "Bielorruso"
                    }},
                {
                    "languageCode": "my",
                    "languageName": {
                        "simpleText": "Birmano"
                    }},
                {
                    "languageCode": "bs",
                    "languageName": {
                        "simpleText": "Bosnio"
                    }},
                {
                    "languageCode": "br",
                    "languageName": {
                        "simpleText": "Bretón"
                    }},
                {
                    "languageCode": "bg",
                    "languageName": {
                        "simpleText": "Búlgaro"
                    }},
                {
                    "languageCode": "kn",
                    "languageName": {
                        "simpleText": "Canarés"
                    }},
                {
                    "languageCode": "ca",
                    "languageName": {
                        "simpleText": "Catalán"
                    }},
                {
                    "languageCode": "ceb",
                    "languageName": {
                        "simpleText": "Cebuano"
                    }},
                {
                    "languageCode": "cs",
                    "languageName": {
                        "simpleText": "Checo"
                    }},
                {
                    "languageCode": "zh-Hans",
                    "languageName": {
                        "simpleText": "Chino (Simplificado)"
                    }},
                {
                    "languageCode": "zh-Hant",
                    "languageName": {
                        "simpleText": "Chino (Tradicional)"
                    }},
                {
                    "languageCode": "si",
                    "languageName": {
                        "simpleText": "Cingalés"
                    }},
                {
                    "languageCode": "ko",
                    "languageName": {
                        "simpleText": "Coreano"
                    }},
                {
                    "languageCode": "co",
                    "languageName": {
                        "simpleText": "Corso"
                    }},
                {
                    "languageCode": "mfe",
                    "languageName": {
                        "simpleText": "Criollo Mauriciano"
                    }},
                {
                    "languageCode": "crs",
                    "languageName": {
                        "simpleText": "Criollo Seychelense"
                    }},
                {
                    "languageCode": "hr",
                    "languageName": {
                        "simpleText": "Croata"
                    }},
                {
                    "languageCode": "da",
                    "languageName": {
                        "simpleText": "Danés"
                    }},
                {
                    "languageCode": "dv",
                    "languageName": {
                        "simpleText": "Divehi"
                    }},
                {
                    "languageCode": "dz",
                    "languageName": {
                        "simpleText": "Dzongkha"
                    }},
                {
                    "languageCode": "sk",
                    "languageName": {
                        "simpleText": "Eslovaco"
                    }},
                {
                    "languageCode": "sl",
                    "languageName": {
                        "simpleText": "Esloveno"
                    }},
                {
                    "languageCode": "es",
                    "languageName": {
                        "simpleText": "Español"
                    }},
                {
                    "languageCode": "eo",
                    "languageName": {
                        "simpleText": "Esperanto"
                    }},
                {
                    "languageCode": "et",
                    "languageName": {
                        "simpleText": "Estonio"
                    }},
                {
                    "languageCode": "ee",
                    "languageName": {
                        "simpleText": "Ewé"
                    }},
                {
                    "languageCode": "fo",
                    "languageName": {
                        "simpleText": "Feroés"
                    }},
                {
                    "languageCode": "fil",
                    "languageName": {
                        "simpleText": "Filipino"
                    }},
                {
                    "languageCode": "fi",
                    "languageName": {
                        "simpleText": "Finés"
                    }},
                {
                    "languageCode": "fj",
                    "languageName": {
                        "simpleText": "Fiyiano"
                    }},
                {
                    "languageCode": "fr",
                    "languageName": {
                        "simpleText": "Francés"
                    }},
                {
                    "languageCode": "fy",
                    "languageName": {
                        "simpleText": "Frisón Occidental"
                    }},
                {
                    "languageCode": "gaa",
                    "languageName": {
                        "simpleText": "Ga"
                    }},
                {
                    "languageCode": "gd",
                    "languageName": {
                        "simpleText": "Gaélico Escocés"
                    }},
                {
                    "languageCode": "cy",
                    "languageName": {
                        "simpleText": "Galés"
                    }},
                {
                    "languageCode": "gl",
                    "languageName": {
                        "simpleText": "Gallego"
                    }},
                {
                    "languageCode": "lg",
                    "languageName": {
                        "simpleText": "Ganda"
                    }},
                {
                    "languageCode": "ka",
                    "languageName": {
                        "simpleText": "Georgiano"
                    }},
                {
                    "languageCode": "el",
                    "languageName": {
                        "simpleText": "Griego"
                    }},
                {
                    "languageCode": "kl",
                    "languageName": {
                        "simpleText": "Groenlandés"
                    }},
                {
                    "languageCode": "gn",
                    "languageName": {
                        "simpleText": "Guaraní"
                    }},
                {
                    "languageCode": "gu",
                    "languageName": {
                        "simpleText": "Guyaratí"
                    }},
                {
                    "languageCode": "ht",
                    "languageName": {
                        "simpleText": "Haitiano"
                    }},
                {
                    "languageCode": "ha",
                    "languageName": {
                        "simpleText": "Hausa"
                    }},
                {
                    "languageCode": "haw",
                    "languageName": {
                        "simpleText": "Hawaiano"
                    }},
                {
                    "languageCode": "iw",
                    "languageName": {
                        "simpleText": "Hebreo"
                    }},
                {
                    "languageCode": "hi",
                    "languageName": {
                        "simpleText": "Hindi"
                    }},
                {
                    "languageCode": "hmn",
                    "languageName": {
                        "simpleText": "Hmong"
                    }},
                {
                    "languageCode": "hu",
                    "languageName": {
                        "simpleText": "Húngaro"
                    }},
                {
                    "languageCode": "ig",
                    "languageName": {
                        "simpleText": "Igbo"
                    }},
                {
                    "languageCode": "id",
                    "languageName": {
                        "simpleText": "Indonesio"
                    }},
                {
                    "languageCode": "en",
                    "languageName": {
                        "simpleText": "Inglés"
                    }},
                {
                    "languageCode": "iu",
                    "languageName": {
                        "simpleText": "Inuktitut"
                    }},
                {
                    "languageCode": "ga",
                    "languageName": {
                        "simpleText": "Irlandés"
                    }},
                {
                    "languageCode": "is",
                    "languageName": {
                        "simpleText": "Islandés"
                    }},
                {
                    "languageCode": "it",
                    "languageName": {
                        "simpleText": "Italiano"
                    }},
                {
                    "languageCode": "ja",
                    "languageName": {
                        "simpleText": "Japonés"
                    }},
                {
                    "languageCode": "jv",
                    "languageName": {
                        "simpleText": "Javanés"
                    }},
                {
                    "languageCode": "km",
                    "languageName": {
                        "simpleText": "Jemer"
                    }},
                {
                    "languageCode": "kk",
                    "languageName": {
                        "simpleText": "Kazajo"
                    }},
                {
                    "languageCode": "kha",
                    "languageName": {
                        "simpleText": "Khasi"
                    }},
                {
                    "languageCode": "rw",
                    "languageName": {
                        "simpleText": "Kinyarwanda"
                    }},
                {
                    "languageCode": "ky",
                    "languageName": {
                        "simpleText": "Kirguís"
                    }},
                {
                    "languageCode": "rn",
                    "languageName": {
                        "simpleText": "Kirundi"
                    }},
                {
                    "languageCode": "kri",
                    "languageName": {
                        "simpleText": "Kri"
                    }},
                {
                    "languageCode": "ku",
                    "languageName": {
                        "simpleText": "Kurdo"
                    }},
                {
                    "languageCode": "lo",
                    "languageName": {
                        "simpleText": "Lao"
                    }},
                {
                    "languageCode": "la",
                    "languageName": {
                        "simpleText": "Latín"
                    }},
                {
                    "languageCode": "lv",
                    "languageName": {
                        "simpleText": "Letón"
                    }},
                {
                    "languageCode": "ln",
                    "languageName": {
                        "simpleText": "Lingala"
                    }},
                {
                    "languageCode": "lt",
                    "languageName": {
                        "simpleText": "Lituano"
                    }},
                {
                    "languageCode": "lua",
                    "languageName": {
                        "simpleText": "Luba-Lulua"
                    }},
                {
                    "languageCode": "luo",
                    "languageName": {
                        "simpleText": "Luo"
                    }},
                {
                    "languageCode": "lb",
                    "languageName": {
                        "simpleText": "Luxemburgués"
                    }},
                {
                    "languageCode": "mk",
                    "languageName": {
                        "simpleText": "Macedonio"
                    }},
                {
                    "languageCode": "ml",
                    "languageName": {
                        "simpleText": "Malabar"
                    }},
                {
                    "languageCode": "ms",
                    "languageName": {
                        "simpleText": "Malayo"
                    }},
                {
                    "languageCode": "mg",
                    "languageName": {
                        "simpleText": "Malgache"
                    }},
                {
                    "languageCode": "mt",
                    "languageName": {
                        "simpleText": "Maltés"
                    }},
                {
                    "languageCode": "gv",
                    "languageName": {
                        "simpleText": "Manés"
                    }},
                {
                    "languageCode": "mi",
                    "languageName": {
                        "simpleText": "Maorí"
                    }},
                {
                    "languageCode": "mr",
                    "languageName": {
                        "simpleText": "Maratí"
                    }},
                {
                    "languageCode": "mn",
                    "languageName": {
                        "simpleText": "Mongol"
                    }},
                {
                    "languageCode": "nl",
                    "languageName": {
                        "simpleText": "Neerlandés"
                    }},
                {
                    "languageCode": "ne",
                    "languageName": {
                        "simpleText": "Nepalí"
                    }},
                {
                    "languageCode": "new",
                    "languageName": {
                        "simpleText": "Nevarí"
                    }},
                {
                    "languageCode": "no",
                    "languageName": {
                        "simpleText": "Noruego"
                    }},
                {
                    "languageCode": "ny",
                    "languageName": {
                        "simpleText": "Nyanja"
                    }},
                {
                    "languageCode": "oc",
                    "languageName": {
                        "simpleText": "Occitano"
                    }},
                {
                    "languageCode": "or",
                    "languageName": {
                        "simpleText": "Oriya"
                    }},
                {
                    "languageCode": "om",
                    "languageName": {
                        "simpleText": "Oromo"
                    }},
                {
                    "languageCode": "os",
                    "languageName": {
                        "simpleText": "Osético"
                    }},
                {
                    "languageCode": "pam",
                    "languageName": {
                        "simpleText": "Pampanga"
                    }},
                {
                    "languageCode": "ps",
                    "languageName": {
                        "simpleText": "Pastún"
                    }},
                {
                    "languageCode": "fa",
                    "languageName": {
                        "simpleText": "Persa"
                    }},
                {
                    "languageCode": "pl",
                    "languageName": {
                        "simpleText": "Polaco"
                    }},
                {
                    "languageCode": "pt",
                    "languageName": {
                        "simpleText": "Portugués"
                    }},
                {
                    "languageCode": "pt-PT",
                    "languageName": {
                        "simpleText": "Portugués (Portugal)"
                    }},
                {
                    "languageCode": "pa",
                    "languageName": {
                        "simpleText": "Punyabí"
                    }},
                {
                    "languageCode": "qu",
                    "languageName": {
                        "simpleText": "Quechua"
                    }},
                {
                    "languageCode": "ro",
                    "languageName": {
                        "simpleText": "Rumano"
                    }},
                {
                    "languageCode": "ru",
                    "languageName": {
                        "simpleText": "Ruso"
                    }},
                {
                    "languageCode": "sm",
                    "languageName": {
                        "simpleText": "Samoano"
                    }},
                {
                    "languageCode": "sg",
                    "languageName": {
                        "simpleText": "Sango"
                    }},
                {
                    "languageCode": "sa",
                    "languageName": {
                        "simpleText": "Sánscrito"
                    }},
                {
                    "languageCode": "sr",
                    "languageName": {
                        "simpleText": "Serbio"
                    }},
                {
                    "languageCode": "nso",
                    "languageName": {
                        "simpleText": "Sesotho Del Norte"
                    }},
                {
                    "languageCode": "st",
                    "languageName": {
                        "simpleText": "Sesotho Del Sur"
                    }},
                {
                    "languageCode": "tn",
                    "languageName": {
                        "simpleText": "Setsuana"
                    }},
                {
                    "languageCode": "sn",
                    "languageName": {
                        "simpleText": "Shona"
                    }},
                {
                    "languageCode": "sd",
                    "languageName": {
                        "simpleText": "Sindi"
                    }},
                {
                    "languageCode": "so",
                    "languageName": {
                        "simpleText": "Somalí"
                    }},
                {
                    "languageCode": "sw",
                    "languageName": {
                        "simpleText": "Suajili"
                    }},
                {
                    "languageCode": "ss",
                    "languageName": {
                        "simpleText": "Suazi"
                    }},
                {
                    "languageCode": "sv",
                    "languageName": {
                        "simpleText": "Sueco"
                    }},
                {
                    "languageCode": "su",
                    "languageName": {
                        "simpleText": "Sundanés"
                    }},
                {
                    "languageCode": "th",
                    "languageName": {
                        "simpleText": "Tailandés"
                    }},
                {
                    "languageCode": "ta",
                    "languageName": {
                        "simpleText": "Tamil"
                    }},
                {
                    "languageCode": "tt",
                    "languageName": {
                        "simpleText": "Tártaro"
                    }},
                {
                    "languageCode": "tg",
                    "languageName": {
                        "simpleText": "Tayiko"
                    }},
                {
                    "languageCode": "te",
                    "languageName": {
                        "simpleText": "Telugu"
                    }},
                {
                    "languageCode": "bo",
                    "languageName": {
                        "simpleText": "Tibetano"
                    }},
                {
                    "languageCode": "ti",
                    "languageName": {
                        "simpleText": "Tigriña"
                    }},
                {
                    "languageCode": "to",
                    "languageName": {
                        "simpleText": "Tongano"
                    }},
                {
                    "languageCode": "ts",
                    "languageName": {
                        "simpleText": "Tsonga"
                    }},
                {
                    "languageCode": "tum",
                    "languageName": {
                        "simpleText": "Tumbuka"
                    }},
                {
                    "languageCode": "tr",
                    "languageName": {
                        "simpleText": "Turco"
                    }},
                {
                    "languageCode": "tk",
                    "languageName": {
                        "simpleText": "Turcomano"
                    }},
                {
                    "languageCode": "uk",
                    "languageName": {
                        "simpleText": "Ucraniano"
                    }},
                {
                    "languageCode": "ug",
                    "languageName": {
                        "simpleText": "Uigur"
                    }},
                {
                    "languageCode": "ur",
                    "languageName": {
                        "simpleText": "Urdu"
                    }},
                {
                    "languageCode": "uz",
                    "languageName": {
                        "simpleText": "Uzbeko"
                    }},
                {
                    "languageCode": "eu",
                    "languageName": {
                        "simpleText": "Vasco"
                    }},
                {
                    "languageCode": "ve",
                    "languageName": {
                        "simpleText": "Venda"
                    }},
                {
                    "languageCode": "vi",
                    "languageName": {
                        "simpleText": "Vietnamita"
                    }},
                {
                    "languageCode": "war",
                    "languageName": {
                        "simpleText": "Waray"
                    }},
                {
                    "languageCode": "wo",
                    "languageName": {
                        "simpleText": "Wólof"
                    }},
                {
                    "languageCode": "xh",
                    "languageName": {
                        "simpleText": "Xhosa"
                    }},
                {
                    "languageCode": "yi",
                    "languageName": {
                        "simpleText": "Yidis"
                    }},
                {
                    "languageCode": "yo",
                    "languageName": {
                        "simpleText": "Yoruba"
                    }},
                {
                    "languageCode": "zu",
                    "languageName": {
                        "simpleText": "Zulú"
                    }}],
            "defaultAudioTrackIndex": 0
        }},
    "videoDetails": {
        "videoId": "nRHuMCt-iKc",
        "title": "💔  CRISIS en la PAREJA 😩",
        "lengthSeconds": "287",
        "keywords": ["humor",
            "jero freixas",
            "jero freixas mundial",
            "jero freixas mondiola",
            "jero freixas pelo",
            "pareja argentina mundial",
            "pareja argentina viral",
            "bloopers de futbol",
            "jero freixas amateur",
            "jero freixas pelado",
            "pareja mundial",
            "jero",
            "freixas",
            "rayados de monterrey",
            "tigres de mexico",
            "rayados tigres",
            "rayados tigres final",
            "tigres rayados",
            "tigres rayados semifinal 2019",
            "espn fc",
            "espn fans",
            "rayados contra tigres",
            "liga mexicana",
            "final regia",
            "clasico regio",
            "tigres oficial",
            "concacaf"],
        "channelId": "UCaJ-3AFrtb5isPHKc_Yxgxw",
        "isOwnerViewing": false,
        "shortDescription": "A Jose le mandaron una camiseta que puede provocar la ruptura de la pareja.\n\nRayados de Monterrey vs TIGRES UANL - El sábado es el Clásico Regio......Qué deberíamos apostar con Jose? Comenten que nos encanta leerlos.\n\nEdición Rocío Blanco\n\nPD: aclaro que ningún animal fue lastimado durante la realización de este video 🐯 ...lo digo por el final...\n\nLes dejamos nuestras CUENTAS de INSTAGRAM y FACEBOOK:\n\n@jerofreixas\nhttps://www.instagram.com/jerofreixas\nhttps://www.facebook.com/jerofreixas\nhttps://www.twitter.com/jerofreixas\nhttps://www.youtube.com/jerofreixas\n\n\n@josedecabo\nhttps://www.instagram.com/josedecabo/\n\n\n#RayadosdeMonterrey #TigresUANL #ClásicoRegio",
        "isCrawlable": true,
        "thumbnail": {
            "thumbnails": [{
                "url": "https://i.ytimg.com/vi/nRHuMCt-iKc/hqdefault.jpg?sqp=-oaymwEbCKgBEF5IVfKriqkDDggBFQAAiEIYAXABwAEG&rs=AOn4CLBbSdSS8IRJeU25LGjnlYBjljX55w",
                "width": 168,
                "height": 94
            },
                {
                    "url": "https://i.ytimg.com/vi/nRHuMCt-iKc/hqdefault.jpg?sqp=-oaymwEbCMQBEG5IVfKriqkDDggBFQAAiEIYAXABwAEG&rs=AOn4CLB8bUOoexu_MiM2XswPmLgBM9TZwA",
                    "width": 196,
                    "height": 110
                },
                {
                    "url": "https://i.ytimg.com/vi/nRHuMCt-iKc/hqdefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCFofzmEdoFHpGurEvuBRtZ7c_tjA",
                    "width": 246,
                    "height": 138
                },
                {
                    "url": "https://i.ytimg.com/vi/nRHuMCt-iKc/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAfcjb0DcV-_fHgYTeIX9OGN_CFbA",
                    "width": 336,
                    "height": 188
                },
                {
                    "url": "https://i.ytimg.com/vi_webp/nRHuMCt-iKc/maxresdefault.webp",
                    "width": 1920,
                    "height": 1080
                }]},
        "allowRatings": true,
        "viewCount": "541343",
        "author": "Jero Freixas",
        "isPrivate": false,
        "isUnpluggedCorpus": false,
        "isLiveContent": false,
        "isTvfilmVideo": false
    },
    "playerConfig": {
        "granularVariableSpeedConfig": {
            "minimumPlaybackRate": 25,
            "maximumPlaybackRate": 200,
            "stepSize": 5,
            "defaultPlaybackRateOptions": [{
                "label": "1.0",
                "value": 100,
                "isPremiumUpsell": false,
                "priority": 5
            },
                {
                    "label": "1.25",
                    "value": 125,
                    "isPremiumUpsell": false,
                    "priority": 2
                },
                {
                    "label": "1.5",
                    "value": 150,
                    "isPremiumUpsell": false,
                    "priority": 3
                },
                {
                    "label": "1.75",
                    "value": 175,
                    "isPremiumUpsell": false,
                    "priority": 0
                },
                {
                    "label": "2.0",
                    "value": 200,
                    "isPremiumUpsell": false,
                    "priority": 4
                },
                {
                    "label": "3.0",
                    "value": 300,
                    "isPremiumUpsell": true,
                    "priority": 1
                }]},
        "vssClientConfig": {
            "vssUsePostRequest": true
        },
        "audioConfig": {
            "loudnessDb": -3.1599998,
            "perceptualLoudnessDb": -17.16,
            "muteOnStart": true,
            "enablePerFormatLoudness": true,
            "trackAbsoluteLoudnessLkfs": -17.16,
            "loudnessTargetLkfs": -14,
            "loudnessNormalizationConfig": {
                "applyStatefulNormalization": false,
                "preserveStatefulLoudnessTarget": true,
                "maxStatefulTimeThresholdSec": 300,
                "minimumLoudnessTargetLkfs": -31
            }},
        "streamSelectionConfig": {
            "maxBitrate": "18387000"
        },
        "playerControlsConfig": {
            "showCachedInTimebar": true
        },
        "daiConfig": {
            "sendSsdaiMissingAdBreakReasons": true
        },
        "mediaCommonConfig": {
            "dynamicReadaheadConfig": {
                "minReadAheadMediaTimeMs": 15000,
                "readAheadGrowthRateMs": 1000
            },
            "mediaUstreamerRequestConfig": {
                "videoPlaybackUstreamerConfig": "CuIICuAECAAlAACAPy0zM3M_NT0Klz9yBAoAGACgAQGoAQC4AgHaAn0QsOoBGIDd2wEgoJwBKKCcAXCIJ4AB9APgAQOYAgzQAgLoAgSAAwKIA4gnqAMDwAMByAMBgAQB0AQB2AQB-AQHgAV9wAUByAUB4AXQD_gF0A-QBgHQBgHwBgGAB9APgAgBiAgBnQjNzEw-oAjoB-AIAegI____________AfoCRagB0IYDhQKamRk_jQIAAIA_wALfA_0CzczMPZADAZ0DCtcjPdUEAAAgQbUGvTeGNb0GMzODQMgHAeUHAIAJRPAHAYAIAagDAbADA9ADAdgDAcoEHAoTCMCpBxCYdRjoByUAAAAAKAAwABDg1AMY0A_SBA8KCAiwCRCwCSABIIgnKAHaBA0KBgjwLhDwLiDwLigBmAYBqAaAgALSBhQI6AcQZBoNCIgnFQAAAD8dzcxMP9gGAbgHAaAIAdIIBggBEAEYAakJAAAAAAAA8L-xCQAAAAAAAPC_0AkB2gkgRllhNm5EVk1vSEFUakRqMlJHaFhsbDRpbGM2Y21nPT2gCwGoCwHqCwSLBowGgAwBqAyQAeANAcgPAdAPAZgQAegQAZARAaARAdASAeASAegSAYATAbATAdgTAOgTAYgUAJEUAAAAAAAA8L-ZFAAAAAAAAPC_yhQRdjIwMjUwOTIyXzEyMjYuMDDYFIgn4hQ0CgASMENBTVNJQlVadWJiSkRKUUNuUnU5OEEtNkR3U2VESzBFS19NRXlRVUpud1lLc3dGWoEVAAAAAAAA8L-YFQGoFQG4FQHIFQGIp6HKCwEyDAiJARCc3visus2RAzIMCPgBEO-zka-6zZEDMgwIjwMQoJCvoIiqlQMyDAiIARDO7cqsus2RAzIMCPcBEOSqk666zZEDMgwIjgMQ4-KElPeplQMyDAiHARCq47qsus2RAzIMCPQBEJeE6K26zZEDMgwIjQMQy8KUyfCplQMyDAiGARDwrcKsus2RAzIMCPMBENuT2q26zZEDMgwIjAMQp4ncx_CplQMyDAiFARC1hNGsus2RAzIMCPIBEMOCu666zZEDMgwIiwMQ_LaR4PCplQMyDAigARDWy7Csus2RAzIMCJYCEIjh1K26zZEDMgwIigMQr5qt5_CplQMyDAiMARCXupKnus2RAzIcCIwBELOwkrS6zZEDGg5DZ2dLQTJSeVl4SUJNUTIMCPkBEP_p5cW6zZEDMhwI-QEQg_i4trrNkQMaDkNnZ0tBMlJ5WXhJQk1RMgwI-gEQoL6JzrrNkQMyHAj6ARDV97i2us2RAxoOQ2dnS0EyUnlZeElCTVEyDAj7ARD22NPRus2RAzIcCPsBEOjsuba6zZEDGg5DZ2dLQTJSeVl4SUJNUToAUiYaACgAMhhVQ2FKLTNBRnJ0YjVpc1BIS2NfWXhneHdAAFgAYAB4AJIBAggFmgEECgJlc6ABAbABBboBAwQFMcIBCAECAwQFCCow0AEAgAIAEkwAe82kdDBFAiAn88rYrWdDzsFrn58B30EOIXswBdBM8na4ykl-Bs8D9gIhAPobcQzMAorNtnx11n_LedlSd0qYRKnv_InbNkSaGlSCGgJlaQ=="
            },
            "useServerDrivenAbr": true,
            "serverPlaybackStartConfig": {
                "enable": true,
                "playbackStartPolicy": {
                    "startMinReadaheadPolicy": [{
                        "minReadaheadMs": 1200
                    }]}},
            "platypusUseEnvoyNetFetch": false,
            "fixLivePlaybackModelDefaultPosition": false
        },
        "webPlayerConfig": {
            "useCobaltTvosDash": true,
            "webPlayerActionsPorting": {
                "getSharePanelCommand": {
                    "clickTrackingParams": "CAAQu2kiEwj5jfjqsq6YAxVUPbkGHRcEKfzKAQSbBj4a",
                    "commandMetadata": {
                        "webCommandMetadata": {
                            "sendPost": true,
                            "apiUrl": "/youtubei/v1/share/get_web_player_share_panel"
                        }},
                    "webPlayerShareEntityServiceEndpoint": {
                        "serializedShareEntity": "CgtuUkh1TUN0LWlLYw%3D%3D"
                    }},
                "subscribeCommand": {
                    "clickTrackingParams": "CAAQu2kiEwj5jfjqsq6YAxVUPbkGHRcEKfzKAQSbBj4a",
                    "commandMetadata": {
                        "webCommandMetadata": {
                            "sendPost": true,
                            "apiUrl": "/youtubei/v1/subscription/subscribe"
                        }},
                    "subscribeEndpoint": {
                        "channelIds": ["UCaJ-3AFrtb5isPHKc_Yxgxw"],
                        "params": "EgIIBxgA"
                    }},
                "unsubscribeCommand": {
                    "clickTrackingParams": "CAAQu2kiEwj5jfjqsq6YAxVUPbkGHRcEKfzKAQSbBj4a",
                    "commandMetadata": {
                        "webCommandMetadata": {
                            "sendPost": true,
                            "apiUrl": "/youtubei/v1/subscription/unsubscribe"
                        }},
                    "unsubscribeEndpoint": {
                        "channelIds": ["UCaJ-3AFrtb5isPHKc_Yxgxw"],
                        "params": "CgIIBxgA"
                    }},
                "addToWatchLaterCommand": {
                    "clickTrackingParams": "CAAQu2kiEwj5jfjqsq6YAxVUPbkGHRcEKfzKAQSbBj4a",
                    "commandMetadata": {
                        "webCommandMetadata": {
                            "sendPost": true,
                            "apiUrl": "/youtubei/v1/browse/edit_playlist"
                        }},
                    "playlistEditEndpoint": {
                        "playlistId": "WL",
                        "actions": [{
                            "addedVideoId": "nRHuMCt-iKc",
                            "action": "ACTION_ADD_VIDEO"
                        }]}},
                "removeFromWatchLaterCommand": {
                    "clickTrackingParams": "CAAQu2kiEwj5jfjqsq6YAxVUPbkGHRcEKfzKAQSbBj4a",
                    "commandMetadata": {
                        "webCommandMetadata": {
                            "sendPost": true,
                            "apiUrl": "/youtubei/v1/browse/edit_playlist"
                        }},
                    "playlistEditEndpoint": {
                        "playlistId": "WL",
                        "actions": [{
                            "action": "ACTION_REMOVE_VIDEO_BY_VIDEO_ID",
                            "removedVideoId": "nRHuMCt-iKc"
                        }]}}}},
        "inlinePlaybackConfig": {
            "showAudioControls": true,
            "showScrubbingControls": true
        }},
    "storyboards": {
        "playerStoryboardSpecRenderer": {
            "spec": "https://i.ytimg.com/sb/nRHuMCt-iKc/storyboard3_L$L/$N.jpg?sqp=-oaymwENSDfyq4qpAwVwAcABBqLzl_8DBgjfwoKEBg==|48#27#100#10#10#0#default#rs$AOn4CLB70vufWMPVLvPLqFX_N9Sy9tZe6w|80#45#145#10#10#2000#M$M#rs$AOn4CLC80Z1cXHoVB-F3i6XV4ia_v-3y8w|160#90#145#5#5#2000#M$M#rs$AOn4CLAxXMTfgFqvBmeGz9jrgDa5IsEACQ",
            "recommendedLevel": 2,
            "highResolutionRecommendedLevel": 2
        }},
    "microformat": {
        "playerMicroformatRenderer": {
            "thumbnail": {
                "thumbnails": [{
                    "url": "https://i.ytimg.com/vi/nRHuMCt-iKc/maxresdefault.jpg",
                    "width": 1280,
                    "height": 720
                }]},
            "embed": {
                "iframeUrl": "https://www.youtube.com/embed/nRHuMCt-iKc",
                "width": 1280,
                "height": 720
            },
            "title": {
                "simpleText": "💔  CRISIS en la PAREJA 😩"
            },
            "description": {
                "simpleText": "A Jose le mandaron una camiseta que puede provocar la ruptura de la pareja.\n\nRayados de Monterrey vs TIGRES UANL - El sábado es el Clásico Regio......Qué deberíamos apostar con Jose? Comenten que nos encanta leerlos.\n\nEdición Rocío Blanco\n\nPD: aclaro que ningún animal fue lastimado durante la realización de este video 🐯 ...lo digo por el final...\n\nLes dejamos nuestras CUENTAS de INSTAGRAM y FACEBOOK:\n\n@jerofreixas\nhttps://www.instagram.com/jerofreixas\nhttps://www.facebook.com/jerofreixas\nhttps://www.twitter.com/jerofreixas\nhttps://www.youtube.com/jerofreixas\n\n\n@josedecabo\nhttps://www.instagram.com/josedecabo/\n\n\n#RayadosdeMonterrey #TigresUANL #ClásicoRegio"
            },
            "lengthSeconds": "287",
            "ownerProfileUrl": "http://www.youtube.com/@JeroFreixas",
            "externalChannelId": "UCaJ-3AFrtb5isPHKc_Yxgxw",
            "isFamilySafe": true,
            "availableCountries": ["AD",
                "AE",
                "AF",
                "AG",
                "AI",
                "AL",
                "AM",
                "AO",
                "AQ",
                "AR",
                "AS",
                "AT",
                "AU",
                "AW",
                "AX",
                "AZ",
                "BA",
                "BB",
                "BD",
                "BE",
                "BF",
                "BG",
                "BH",
                "BI",
                "BJ",
                "BL",
                "BM",
                "BN",
                "BO",
                "BQ",
                "BR",
                "BS",
                "BT",
                "BV",
                "BW",
                "BY",
                "BZ",
                "CA",
                "CC",
                "CD",
                "CF",
                "CG",
                "CH",
                "CI",
                "CK",
                "CL",
                "CM",
                "CN",
                "CO",
                "CR",
                "CU",
                "CV",
                "CW",
                "CX",
                "CY",
                "CZ",
                "DE",
                "DJ",
                "DK",
                "DM",
                "DO",
                "DZ",
                "EC",
                "EE",
                "EG",
                "EH",
                "ER",
                "ES",
                "ET",
                "FI",
                "FJ",
                "FK",
                "FM",
                "FO",
                "FR",
                "GA",
                "GB",
                "GD",
                "GE",
                "GF",
                "GG",
                "GH",
                "GI",
                "GL",
                "GM",
                "GN",
                "GP",
                "GQ",
                "GR",
                "GS",
                "GT",
                "GU",
                "GW",
                "GY",
                "HK",
                "HM",
                "HN",
                "HR",
                "HT",
                "HU",
                "ID",
                "IE",
                "IL",
                "IM",
                "IN",
                "IO",
                "IQ",
                "IR",
                "IS",
                "IT",
                "JE",
                "JM",
                "JO",
                "JP",
                "KE",
                "KG",
                "KH",
                "KI",
                "KM",
                "KN",
                "KP",
                "KR",
                "KW",
                "KY",
                "KZ",
                "LA",
                "LB",
                "LC",
                "LI",
                "LK",
                "LR",
                "LS",
                "LT",
                "LU",
                "LV",
                "LY",
                "MA",
                "MC",
                "MD",
                "ME",
                "MF",
                "MG",
                "MH",
                "MK",
                "ML",
                "MM",
                "MN",
                "MO",
                "MP",
                "MQ",
                "MR",
                "MS",
                "MT",
                "MU",
                "MV",
                "MW",
                "MX",
                "MY",
                "MZ",
                "NA",
                "NC",
                "NE",
                "NF",
                "NG",
                "NI",
                "NL",
                "NO",
                "NP",
                "NR",
                "NU",
                "NZ",
                "OM",
                "PA",
                "PE",
                "PF",
                "PG",
                "PH",
                "PK",
                "PL",
                "PM",
                "PN",
                "PR",
                "PS",
                "PT",
                "PW",
                "PY",
                "QA",
                "RE",
                "RO",
                "RS",
                "RU",
                "RW",
                "SA",
                "SB",
                "SC",
                "SD",
                "SE",
                "SG",
                "SH",
                "SI",
                "SJ",
                "SK",
                "SL",
                "SM",
                "SN",
                "SO",
                "SR",
                "SS",
                "ST",
                "SV",
                "SX",
                "SY",
                "SZ",
                "TC",
                "TD",
                "TF",
                "TG",
                "TH",
                "TJ",
                "TK",
                "TL",
                "TM",
                "TN",
                "TO",
                "TR",
                "TT",
                "TV",
                "TW",
                "TZ",
                "UA",
                "UG",
                "UM",
                "US",
                "UY",
                "UZ",
                "VA",
                "VC",
                "VE",
                "VG",
                "VI",
                "VN",
                "VU",
                "WF",
                "WS",
                "YE",
                "YT",
                "ZA",
                "ZM",
                "ZW"],
            "isUnlisted": false,
            "hasYpcMetadata": false,
            "viewCount": "541343",
            "category": "Comedy",
            "publishDate": "2021-04-21T14:57:59-07:00",
            "ownerChannelName": "Jero Freixas",
            "uploadDate": "2021-04-21T14:57:59-07:00",
            "isShortsEligible": false,
            "externalVideoId": "nRHuMCt-iKc",
            "likeCount": "24493",
            "canonicalUrl": "https://www.youtube.com/watch?v=nRHuMCt-iKc"
        }},
    "trackingParams": "CAAQu2kiEwj5jfjqsq6YAxVUPbkGHRcEKfzKAQSbBj4a",
    "adBreakHeartbeatParams": "Q0FBJTNE",
    "frameworkUpdates": {
        "entityBatchUpdate": {
            "mutations": [{
                "entityKey": "Eg0KC25SSHVNQ3QtaUtjIPYBKAE%3D",
                "type": "ENTITY_MUTATION_TYPE_REPLACE",
                "payload": {
                    "offlineabilityEntity": {
                        "key": "Eg0KC25SSHVNQ3QtaUtjIPYBKAE%3D",
                        "addToOfflineButtonState": "ADD_TO_OFFLINE_BUTTON_STATE_UNKNOWN"
                    }}}],
            "timestamp": {
                "seconds": "1795997170",
                "nanos": 585425880
            }}}

}