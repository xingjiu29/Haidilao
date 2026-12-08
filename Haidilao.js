var url = $request.url;
var body = JSON.stringify({ success: true, msg: null, code: "ok", data: [] });
$done({ body: body });
