var url = $request.url;
var EMPTY = JSON.stringify({ success: true, msg: null, code: "ok", data: [] });
if (/\/app\/screenAds\/v2\/queryValidAds/.test(url)) {
  $done({ body: EMPTY });
} else if (/\/app\/ads\/selectList/.test(url)) {
  $done({ body: EMPTY });
} else if (/\/card\/activity\/dialog\/benefit\/v3show/.test(url)) {
  $done({ body: EMPTY });
} else if (/\/activity\/wxapp\/member\/task\/first\/list/.test(url)) {
  $done({ body: EMPTY });
} else {
  $done({});
}
