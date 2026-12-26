<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Admin - HHC – Hazira Homemade Cake</title>
<style>
:root{--bg:#fff5f7;--card:#fff;--ink:#3b1720;--soft:#8a646c;--main:#a8204a;--line:#f1d3da}
@media(prefers-color-scheme:dark){:root{color-scheme:dark;--bg:#22121a;--card:#321c25;--ink:#ffeef1;--soft:#c9a3ac;--line:#4d2d38}}
*{box-sizing:border-box;margin:0}
body{background:var(--bg);color:var(--ink);font:16px/1.45 system-ui,sans-serif;padding-bottom:40px}
header{background:var(--main);color:#fff;padding:24px 18px 30px;border-radius:0 0 50% 50%/0 0 22px 22px;display:flex;justify-content:space-between;gap:10px}
h1{font:700 36px Georgia,serif}h2{font:700 21px Georgia,serif;margin:18px 0 10px}
main{max-width:640px;margin:auto;padding:0 14px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}
.card{background:var(--card);border:1px solid var(--line);border-radius:16px;overflow:hidden;margin-bottom:8px}
.pad{padding:10px}
.pic{width:100%;aspect-ratio:1;object-fit:cover;display:block}
small{color:var(--soft);display:block}
button{font:inherit;font-weight:600;border:0;border-radius:10px;padding:10px 14px;background:var(--main);color:#fff}
button:disabled{opacity:.45}
.alt{background:transparent;color:var(--main);border:1px solid var(--main)}
header .alt{color:#fff;border-color:#fff;align-self:start}
input,textarea{width:100%;font:inherit;color:var(--ink);background:var(--card);border:1px solid var(--line);border-radius:10px;padding:10px;margin-bottom:8px}
.row{display:flex;gap:8px;align-items:center;justify-content:space-between;padding:6px 0}
.hide{display:none}
body{padding-bottom:84px;background:#f2f2f4}
header{display:block;position:sticky;top:0;z-index:2;border-radius:0;padding:10px 12px}
header input{margin:8px 0 0;border:0;background:#fff;color:#222;border-radius:4px}
#logo{font-weight:800;font-size:22px}#logo span{font-weight:400;font-size:13px}
main{padding:0 8px}h2{font:600 18px system-ui,sans-serif;scroll-margin-top:110px}
#notice{margin-top:8px;padding:28px 16px;border-radius:6px;background:var(--main);color:#fff;font-size:21px;font-weight:700}
.grid{grid-template-columns:repeat(2,1fr);gap:8px}
.card{border:0;border-radius:6px}.pad{padding:8px}
.price{color:var(--main);font-size:19px;font-weight:700}
s{color:var(--soft);font-size:13px;margin-right:6px}
.grid .pad button{width:100%;margin-top:6px;border-radius:4px;padding:8px}
#order{width:100%}
nav{position:fixed;bottom:0;left:0;right:0;display:flex;background:var(--card);border-top:1px solid var(--line);z-index:2}
nav button{flex:1;background:none;color:var(--ink);font-size:12px;padding:8px}
@media(prefers-color-scheme:dark){body{background:var(--bg)}}
#lock{position:fixed;inset:0;z-index:5;background:#0008;display:flex;align-items:center;justify-content:center;padding:20px}
#lock.hide{display:none}#lock .card{width:100%;max-width:340px;padding:16px}
#toast{position:fixed;left:16px;right:16px;bottom:88px;z-index:6;background:#222;color:#fff;padding:12px;border-radius:8px;text-align:center}
#toast.hide{display:none}
.order{display:block;text-align:center;text-decoration:none;font-weight:600;background:var(--main);color:#fff;border-radius:4px;padding:8px 14px;margin-top:6px}
header{background:var(--card);color:var(--main);border-bottom:1px solid var(--line)}
#bar{display:flex;border:2px solid var(--main);border-radius:12px;padding:3px;margin-top:8px}
#bar input{margin:0;background:transparent;color:var(--ink);border:0}#bar button{padding:6px 14px}
#bar.hide{display:none}
#perks{display:flex;justify-content:space-between;background:#4a3b40;color:#fff;margin:0 -8px;padding:9px 10px;font-size:12px;font-weight:600}
#cats{display:flex;gap:6px;overflow-x:auto;padding:12px 0}
#cats button{flex:0 0 68px;background:none;color:var(--ink);padding:0;font-size:12px}
#cats i{display:block;font:30px/56px serif;background:var(--card);border:1px solid var(--line);border-radius:14px;width:56px;margin:0 auto 4px}
#voucher{border:2px solid var(--main);border-radius:10px;background:var(--card);padding:10px}
#notice{margin:0;padding:0;background:none;color:var(--main);font-size:18px}
#hotBox{background:var(--main);border-radius:12px;padding:2px 8px 10px;margin-top:10px;color:#fff}
#hotBox h2{margin:8px 0}#hot{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
#hot div{background:var(--card);color:var(--ink);border-radius:8px;overflow:hidden;text-align:center;font-weight:700;font-size:14px}
#hot img{margin-bottom:4px}
#login{position:fixed;inset:0;z-index:4;display:flex;flex-direction:column;align-items:center;overflow:auto;background:linear-gradient(#fdfdfe,#f3f5fc 55%,#fff);color:#15195c;padding:0 14px 24px}
#login.hide{display:none}
#login svg{width:110px;margin-top:11vh;fill:var(--main);flex:none}
#login strong{font:800 46px/1.1 system-ui,sans-serif;letter-spacing:1px;color:var(--main)}
#login p{margin:28px 0 40px;font-size:19px;font-weight:600;text-align:center}
#loginGoogle{width:100%;max-width:420px;display:grid;grid-template-columns:32px 1fr 32px;align-items:center;background:#fff;color:#111;font-size:19px;border-radius:2px;padding:18px 14px;box-shadow:0 1px 4px #0001}
#loginGoogle img{width:26px;height:26px}
@media(prefers-color-scheme:dark){#login{background:var(--bg);color:var(--ink)}}
nav button,nav a{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;padding:8px 2px;border-radius:0;font:600 12px system-ui,sans-serif;color:var(--ink);text-decoration:none}
nav svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
nav i{font-size:28px;line-height:30px;color:#1877f2}
nav button,nav a{justify-content:center;position:relative;min-height:56px}
nav svg{width:30px;height:30px;stroke-width:1.5}
#count{position:absolute;top:4px;left:58%;font-size:11px;color:var(--main)}

:root{color-scheme:light;--bg:#fff3f8;--card:#fff;--ink:#3d0a20;--soft:#8a5a6c;--line:#f6b9d3;--main:#9b0a40;--pink:#ffdcea}
body,#login{background:var(--bg);color:var(--ink)}
header{position:static;background:linear-gradient(#ffd9ea,var(--bg));border:0;padding:6px 10px}
#top{display:flex;align-items:center;gap:8px;max-width:640px;margin:auto}#logo{flex:1;min-width:0}#logo img{width:100%;max-width:330px;display:block;mix-blend-mode:multiply}
#logo .a,.adm #logo .h,#adminBtn,.adm #top .ic{display:none}.adm #logo .a,.adm #adminBtn{display:block}
#top .ic{background:none;padding:4px;font-size:28px;color:var(--main)}#wa{color:#1faf38!important;font-size:36px!important}
#bar{max-width:640px;margin:6px auto 0;border:1px solid var(--line);border-radius:30px;background:#fff;align-items:center;padding:4px 4px 4px 14px}#bar button{border-radius:30px;padding:10px 20px}
#cats{gap:7px}#cats button{flex:1 0 64px;background:var(--pink);border:1px solid var(--line);border-radius:14px;padding:6px 2px;font-size:12px}
#cats button img{width:100%;max-width:62px;border-radius:10px;display:block;margin:auto}#cats button.on{background:var(--main);color:#fff}
#banner{display:block;width:100%;border-radius:16px}#voucher{border:0;background:none;text-align:center;padding:6px}#notice{font-size:14px}
.head{display:flex;justify-content:space-between;align-items:center}.head h2{color:var(--main);font-size:21px;font-weight:800}
.head button{background:var(--pink);color:var(--main);border-radius:20px;padding:6px 14px;font-size:13px}
#hotBox{background:none;padding:0;color:var(--ink)}#hot{display:flex;gap:8px;overflow-x:auto}
#hot .deal{flex:0 0 82%;max-width:300px;display:flex;text-align:left;background:#fff;border:1px solid var(--line);border-radius:14px;padding:4px;position:relative}
#hot .deal>img{width:48%;margin:0;border-radius:10px}.deal .pad{flex:1;min-width:0}.deal button,.deal .order{width:100%;font-size:12px;padding:7px;border-radius:20px;margin-top:6px}
.off{position:absolute;top:10px;left:10px;background:#e5106a;color:#fff;border-radius:20px;padding:2px 9px;font-size:12px}
.grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}.card{border-radius:14px;box-shadow:0 1px 6px #9b0a4022}#list .pad{padding:6px;font-size:13px}#list .price{font-size:16px}
.grid .pad button,.grid .order{font-size:11px;padding:7px 2px;border-radius:20px;width:100%}
nav{border-radius:22px 22px 0 0;border-top:1px solid var(--line);background:#fff}
nav button,nav a{font-size:12px;color:var(--main)}nav svg{width:28px;height:28px}nav i{font-size:28px;color:inherit}
#count{top:2px;background:#e5103f;color:#fff;border-radius:20px;min-width:20px;padding:1px 5px}
.adm nav{background:var(--main)}.adm nav button,.adm nav a{color:#fff}
#adminBtn{border-radius:12px;white-space:nowrap;padding:12px}
.acct{display:flex;gap:8px;margin:8px 0}#who{flex:1;min-width:0;overflow-wrap:anywhere;background:var(--pink);border-radius:12px;padding:10px;font-size:13px}#google{background:var(--main);color:#fff}
.box{background:#fff8fb;border:1px solid var(--line);border-radius:18px;padding:12px}.box h2{margin-top:0;color:var(--main)}
.up{display:grid;grid-template-columns:1.3fr 1fr;gap:10px;margin-bottom:10px}.up label{border:2px dashed var(--main);border-radius:14px;text-align:center;padding:10px;min-width:0}
.up label i{font-size:34px;color:var(--main)}#photo{font-size:11px;padding:0;border:0;margin:6px 0 0}#photo::file-selector-button{background:var(--main);color:#fff;border:0;border-radius:20px;padding:7px 12px}
.up div{background:var(--pink);border-radius:14px;padding:12px;font-size:13px}
.f{position:relative}.f i{position:absolute;left:14px;top:14px;color:var(--main);font-size:20px}.f input,.f textarea{padding:13px 10px 13px 48px;border-radius:14px}
#stock{accent-color:var(--main);transform:scale(1.5);margin-right:8px!important}
#save,#saveSet{width:100%;border-radius:14px;padding:13px}
#login{padding:0}#login img.art{width:100%;max-width:480px;display:block;flex:none}
#loginGoogle{width:92%;border:2px solid var(--main);border-radius:40px;margin:6px 0}
#phone{width:92%;max-width:420px;border-radius:40px;padding:18px;font-size:19px;margin:8px 0;flex:none}
#login .or{color:var(--main);font-weight:700}
</style>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
</head>
<body class="adm">
<header><div id="top"><div id="logo"><img class="a" alt="HHC" src="data:image/jpeg;base64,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
