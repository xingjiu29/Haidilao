var url = $request.url;
if (/\/app\/screenAds\/v2\/queryValidAds/.test(url)) {
  $done({ body: JSON.stringify({ success: true, msg: null, code: "ok", data: [] }) });
} else if (/\/app\/ads\/selectList/.test(url)) {
  $done({ body: JSON.stringify({ success: true, msg: null, code: "ok", data: [] }) });
} else {
  $done({});
}
