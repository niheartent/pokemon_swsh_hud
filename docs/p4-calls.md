# P4.2 · 逐函数调用表

共 1837 个语法节点。分类请按组号查[函数组索引](p4-index.md)，限制见[分析口径](p4-internals.md)。F 编号仅在当前基线有效。编号按源码顺序，位置为起始行.列–末行，列从 1 起。匿名项可通过父编号回溯。

调用为当前函数体解析到的直接目标编号，引用是其余可静态绑定的函数值，如事件回调和别名来源。引用不代表实际执行。信号为本体词法命中，子函数单列。宿主与状态列为选定标识，不能据此推断读写方向。— 表示本栏未检出。

## 启动与宿主 · F0001

|编号|名称|位置|父|组|调用|引用|DOM 或标记|宿主与状态|
|---|---|---|---|---|---|---|---|---|
|F0001|立即执行|1.2–10340|—|F0001|F0002 F0060 F1828|—|document|WIN|
|F0002|立即执行|3.10|F0001|F0002|—|—|document · body|window|
|F0003|pkVerCompare|12.1–29|F0001|F0003|F0004|—|—|—|
|F0004|p|13.3|F0003|F0003|—|—|—|—|
|F0005|pkSha256Text|35.1–40|F0001|F0005|—|—|—|WIN · window|
|F0006|匿名|38.87|F0005|F0005|—|—|—|—|
|F0007|匿名|38.149|F0006|F0005|—|—|—|—|
|F0008|匿名|38.220|F0005|F0005|—|—|—|—|
|F0009|pkWithTimeout|41.1–46|F0001|F0009|—|—|—|—|
|F0010|匿名|42.22–45|F0009|F0009|—|—|—|WIN|
|F0011|匿名|43.37|F0010|F0009|—|—|—|—|
|F0012|匿名|44.35|F0010|F0009|—|—|—|WIN|
|F0013|匿名|44.105|F0010|F0009|—|—|—|WIN|
|F0014|pkDbOpen|47.1–64|F0001|F0014|—|—|—|—|
|F0015|匿名|49.27–62|F0014|F0014|F0016|—|—|indexedDB · WIN · window|
|F0016|fail|51.5|F0015|F0014|—|—|—|WIN|
|F0017|匿名|55.25|F0015|F0014|F0016|—|—|—|
|F0018|onupgradeneeded|57.27|F0015|F0014|F0016|—|—|—|
|F0019|onblocked|58.21|F0015|F0014|F0016|—|—|—|
|F0020|onsuccess|59.21|F0015|F0014|—|—|—|WIN|
|F0021|onversionchange|59.151|F0020|F0014|—|—|—|—|
|F0022|onerror|60.19|F0015|F0014|F0016|—|—|—|
|F0023|pkSlotRead|65.1–80|F0001|F0023|F0014|—|—|—|
|F0024|匿名|66.26–79|F0023|F0023|—|—|—|—|
|F0025|匿名|67.24–78|F0024|F0023|F0026|—|—|WIN|
|F0026|fin|69.7|F0025|F0023|—|—|—|WIN|
|F0027|匿名|72.27|F0025|F0023|F0026|—|—|—|
|F0028|onsuccess|74.21|F0025|F0023|F0026|—|—|—|
|F0029|onerror|75.19|F0025|F0023|F0026|—|—|—|
|F0030|onabort|76.20|F0025|F0023|F0026|—|—|—|
|F0031|pkSlotWrite|81.1–97|F0001|F0031|F0014|—|—|—|
|F0032|匿名|82.26–96|F0031|F0031|—|—|—|—|
|F0033|匿名|83.24–95|F0032|F0031|F0034|—|—|WIN|
|F0034|fin|85.7|F0033|F0031|—|—|—|WIN|
|F0035|匿名|88.27|F0033|F0031|F0034|—|—|—|
|F0036|oncomplete|91.23|F0033|F0031|F0034|—|—|—|
|F0037|onerror|92.20|F0033|F0031|F0034|—|—|—|
|F0038|onabort|93.20|F0033|F0031|F0034|—|—|—|
|F0039|pkInstallRecord|98.1–118|F0001|F0039|F0005|—|—|—|
|F0040|匿名|99.37–117|F0039|F0039|F0014|—|—|—|
|F0041|匿名|101.28–116|F0040|F0039|—|—|—|—|
|F0042|匿名|102.26–115|F0041|F0039|F0043|—|—|WIN|
|F0043|fin|104.9|F0042|F0039|—|—|—|WIN|
|F0044|匿名|107.29|F0042|F0039|F0043|—|—|—|
|F0045|onsuccess|109.23|F0042|F0039|F0043|—|—|—|
|F0046|onerror|110.21|F0042|F0039|F0043|—|—|—|
|F0047|oncomplete|111.25|F0042|F0039|F0043|—|—|—|
|F0048|onerror|112.22|F0042|F0039|F0043|—|—|—|
|F0049|onabort|113.22|F0042|F0039|F0043|—|—|—|
|F0050|pkRollbackRecord|119.1–121|F0001|F0050|F0023|—|—|—|
|F0051|匿名|120.38|F0050|F0050|F0031|—|—|—|
|F0052|匿名|120.120|F0051|F0050|—|—|—|—|
|F0053|pkMarkHealthy|122.1–124|F0001|F0053|F0023|—|—|—|
|F0054|匿名|123.36|F0053|F0053|F0031|—|—|—|
|F0055|匿名|123.166|F0054|F0053|—|—|—|—|
|F0056|pkRollbackPending|125.1–127|F0001|F0056|F0023|—|—|—|
|F0057|匿名|126.36|F0056|F0056|F0050|—|—|—|
|F0058|匿名|126.137|F0057|F0056|—|—|—|—|
|F0059|pkValidRecord|128.1–133|F0001|F0059|F0005|—|—|—|
|F0060|runPkmHud|134.1–10296|F0001|F0060|F0061 F0162 F0088 F0094 F0240 F0247 F0241 F0269 F0264 F0300 F0281 F0321 F0857 F1340 F1460 F1767 F1825|F0680 F0600 F0856 F1550|getElementById · document · parentNode · removeChild · querySelectorAll · textContent · removeEventListener · createElement · appendChild · body · documentElement · firstChild · HTML|WIN · hudScope · navigator · __TAURI__ · localStorage · window|
|F0061|createHudScope|138.1–154|F0060|F0061|—|—|—|—|
|F0062|setTimeout|141.16|F0061|F0061|—|—|—|WIN|
|F0063|匿名|141.103|F0062|F0061|F0088|—|—|—|
|F0064|clearTimeout|142.18|F0061|F0061|—|—|—|WIN|
|F0065|setInterval|143.17|F0061|F0061|—|—|—|WIN|
|F0066|匿名|143.105|F0065|F0061|F0088|—|—|—|
|F0067|clearInterval|144.19|F0061|F0061|—|—|—|WIN|
|F0068|listen|145.12|F0061|F0061|—|—|addEventListener|—|
|F0069|匿名|145.158|F0068|F0061|—|—|removeEventListener|—|
|F0070|emitter|146.13|F0061|F0061|F0088|—|—|—|
|F0071|匿名|146.115|F0070|F0061|—|—|removeEventListener|—|
|F0072|observe|147.13|F0061|F0061|—|—|—|—|
|F0073|controller|148.16|F0061|F0061|—|—|—|—|
|F0074|uncontroller|149.18|F0061|F0061|—|—|—|—|
|F0075|cleanup|150.13|F0061|F0061|—|—|—|—|
|F0076|destroy|151.13|F0061|F0061|—|—|—|—|
|F0077|匿名|151.64|F0076|F0061|—|—|—|WIN|
|F0078|匿名|151.134|F0076|F0061|—|—|—|WIN|
|F0079|匿名|151.205|F0076|F0061|—|—|—|—|
|F0080|匿名|151.270|F0076|F0061|—|—|—|—|
|F0081|destroyed|152.18|F0061|F0061|—|—|—|—|
|F0082|timerCount|152.49|F0061|F0061|—|—|—|—|
|F0083|intervalCount|152.90|F0061|F0061|—|—|—|—|
|F0084|observerCount|152.134|F0061|F0061|—|—|—|—|
|F0085|controllerCount|152.180|F0061|F0061|—|—|—|—|
|F0086|hudDiagInc|156.1|F0060|F0086|—|—|—|—|
|F0087|hudDiagEvent|157.1|F0060|F0087|—|—|—|—|
|F0088|hudDiagError|158.1|F0060|F0088|F0086|—|—|—|
|F0089|hudDiagExternal|159.1|F0060|F0089|F0086|—|—|—|
|F0090|hudIsOpaqueError|160.1|F0060|F0090|—|—|—|—|
|F0091|匿名|163.18|F0060|F0091|—|—|—|WIN · hudScope|
|F0092|hudNewAbortController|164.1–167|F0060|F0092|—|—|—|WIN|
|F0093|abort|166.29|F0092|F0092|—|—|—|—|
|F0094|pkmRepoFirst|171.1|F0060|F0094|—|—|—|—|
|F0095|pkmRepoMirror|172.1|F0060|F0095|—|—|—|—|
|F0096|hudFetch|173.1–193|F0060|F0096|F0094 F0095 F0097|—|—|—|
|F0097|once|177.3–189|F0096|F0096|F0092 F0086|—|—|hudScope · AbortSignal · fetch · WIN|
|F0098|匿名|182.119|F0097|F0096|—|—|—|—|
|F0099|匿名|186.50|F0097|F0096|—|—|—|—|
|F0100|匿名|187.48|F0097|F0096|—|—|—|WIN|
|F0101|匿名|187.82|F0100|F0096|—|—|—|—|
|F0102|匿名|188.26|F0097|F0096|F0088|—|—|—|
|F0103|匿名|188.178|F0097|F0096|—|—|—|WIN · hudScope|
|F0104|匿名|192.21|F0096|F0096|F0097|—|—|—|
|F0105|匿名|192.70|F0096|F0096|F0097|—|—|—|

## 缓存及图片 · F0106

|编号|名称|位置|父|组|调用|引用|DOM 或标记|宿主与状态|
|---|---|---|---|---|---|---|---|---|
|F0106|hudIsCacheKey|197.1|F0060|F0106|—|—|—|—|
|F0107|hudCacheDb|198.1|F0060|F0107|—|—|—|—|
|F0108|匿名|198.81|F0107|F0107|—|—|—|indexedDB · WIN · window|
|F0109|匿名|198.245|F0108|F0107|—|—|—|—|
|F0110|onupgradeneeded|198.368|F0108|F0107|—|—|—|—|
|F0111|onblocked|198.510|F0108|F0107|—|—|—|WIN|
|F0112|onsuccess|198.641|F0108|F0107|—|—|—|WIN|
|F0113|onversionchange|198.769|F0112|F0107|—|—|—|—|
|F0114|onerror|198.846|F0108|F0107|—|—|—|WIN|
|F0115|hudCacheEvictIfNeeded|199.1|F0060|F0115|F0137|—|—|—|
|F0116|匿名|199.121|F0115|F0115|—|—|—|—|
|F0117|hudCachePut|200.1|F0060|F0117|F0115 F0107|—|—|—|
|F0118|匿名|200.137|F0117|F0117|—|—|—|—|
|F0119|匿名|200.169|F0118|F0117|—|—|—|WIN|
|F0120|匿名|200.313|F0119|F0117|—|—|—|—|
|F0121|oncomplete|200.401|F0119|F0117|—|—|—|WIN|
|F0122|onabort|200.467|F0119|F0117|—|—|—|WIN|
|F0123|匿名|200.552|F0117|F0117|F0088|—|—|—|
|F0124|hudCacheTouch|201.1|F0060|F0124|F0117|—|—|—|
|F0125|hudCachePutMany|202.1|F0060|F0125|F0107|—|—|—|
|F0126|匿名|202.55|F0125|F0125|—|—|—|—|
|F0127|匿名|202.181|F0125|F0125|—|—|—|—|
|F0128|匿名|202.272|F0125|F0125|—|—|—|—|
|F0129|匿名|202.304|F0128|F0125|F0130|—|—|WIN|
|F0130|fin|202.350|F0129|F0125|—|—|—|WIN|
|F0131|匿名|202.542|F0129|F0125|—|—|—|—|
|F0132|匿名|202.605|F0129|F0125|F0130|—|—|—|
|F0133|oncomplete|202.701|F0129|F0125|F0130|—|—|—|
|F0134|onerror|202.740|F0129|F0125|F0130|—|—|—|
|F0135|onabort|202.811|F0129|F0125|F0130|—|—|—|
|F0136|匿名|202.916|F0125|F0125|F0088|—|—|—|
|F0137|hudCacheDeleteKeys|203.1|F0060|F0137|F0107|—|—|—|
|F0138|匿名|203.80|F0137|F0137|—|—|—|—|
|F0139|匿名|203.215|F0137|F0137|—|—|—|—|
|F0140|匿名|203.247|F0139|F0137|F0141|—|—|WIN|
|F0141|fin|203.293|F0140|F0137|—|—|—|WIN|
|F0142|匿名|203.485|F0140|F0137|—|—|—|—|
|F0143|匿名|203.531|F0140|F0137|F0141|—|—|—|
|F0144|oncomplete|203.635|F0140|F0137|F0141|—|—|—|
|F0145|onerror|203.674|F0140|F0137|F0141|—|—|—|
|F0146|onabort|203.752|F0140|F0137|F0141|—|—|—|
|F0147|匿名|203.865|F0137|F0137|F0088|—|—|—|
|F0148|hudCacheDeletePrefixes|204.1–207|F0060|F0148|F0107|—|—|—|
|F0149|匿名|205.58|F0148|F0148|—|—|—|—|
|F0150|匿名|205.87|F0149|F0148|—|—|—|—|
|F0151|匿名|206.28|F0148|F0148|—|—|—|—|
|F0152|匿名|206.60|F0151|F0148|F0153|—|—|WIN|
|F0153|fin|206.106|F0152|F0148|—|—|—|WIN|
|F0154|匿名|206.322|F0152|F0148|F0153|—|—|—|
|F0155|onsuccess|206.424|F0152|F0148|—|—|—|—|
|F0156|匿名|206.505|F0155|F0148|—|—|—|—|
|F0157|onerror|206.581|F0152|F0148|F0153|—|—|—|
|F0158|oncomplete|206.661|F0152|F0148|F0153|—|—|—|
|F0159|onerror|206.700|F0152|F0148|F0153|—|—|—|
|F0160|onabort|206.780|F0152|F0148|F0153|—|—|—|
|F0161|匿名|206.892|F0148|F0148|F0088|—|—|—|
|F0162|hudCacheInit|210.1–236|F0060|F0162|F0106 F0125 F0088 F0107|—|—|localStorage|
|F0163|匿名|221.24|F0162|F0162|—|—|—|localStorage|
|F0164|匿名|222.51|F0162|F0162|—|—|—|—|
|F0165|匿名|222.85|F0164|F0162|—|—|—|localStorage|
|F0166|匿名|224.41–234|F0162|F0162|—|—|—|—|
|F0167|匿名|224.73–234|F0166|F0162|F0168|—|—|WIN|
|F0168|fin|226.5|F0167|F0162|—|—|—|WIN|
|F0169|匿名|229.25|F0167|F0162|F0168|—|—|—|
|F0170|onsuccess|230.20|F0167|F0162|F0086 F0168|—|—|hudScope|
|F0171|匿名|230.91|F0170|F0162|—|—|—|—|
|F0172|匿名|230.175|F0170|F0162|—|—|—|—|
|F0173|匿名|230.578|F0170|F0162|F0137|—|—|—|
|F0174|onerror|231.18|F0167|F0162|F0168|—|—|—|
|F0175|onabort|232.18|F0167|F0162|F0168|—|—|—|
|F0176|匿名|234.15|F0162|F0162|F0088|—|—|—|
|F0177|匿名|238.18|F0060|F0177|—|—|—|—|
|F0178|匿名|238.91|F0177|F0177|—|—|—|—|
|F0179|匿名|238.139|F0177|F0177|—|—|—|—|
|F0180|hudDiyAssetDb|242.1|F0060|F0180|—|—|—|—|
|F0181|匿名|242.93|F0180|F0180|—|—|—|indexedDB · WIN · window|
|F0182|匿名|242.261|F0181|F0180|—|—|—|—|
|F0183|onupgradeneeded|242.374|F0181|F0180|—|—|—|—|
|F0184|onblocked|242.606|F0181|F0180|—|—|—|WIN|
|F0185|onsuccess|242.727|F0181|F0180|—|—|—|WIN|
|F0186|onversionchange|242.855|F0185|F0180|—|—|—|—|
|F0187|onerror|242.935|F0181|F0180|—|—|—|WIN|
|F0188|hudBlobHash|243.1|F0060|F0188|—|—|—|WIN|
|F0189|匿名|243.189|F0188|F0188|—|—|—|—|
|F0190|匿名|243.247|F0188|F0188|—|—|—|—|
|F0191|匿名|243.331|F0190|F0188|—|—|—|—|
|F0192|hudDataUrlBlob|244.1|F0060|F0192|—|—|—|—|
|F0193|hudDiyAssetStoreBlob|245.1|F0060|F0193|F0188|—|—|—|
|F0194|匿名|245.160|F0193|F0193|F0180|—|—|—|
|F0195|匿名|245.201|F0194|F0193|—|—|—|—|
|F0196|匿名|245.233|F0195|F0193|—|—|—|WIN|
|F0197|匿名|245.463|F0196|F0193|—|—|—|—|
|F0198|oncomplete|245.551|F0196|F0193|—|—|—|WIN|
|F0199|onabort|245.762|F0196|F0193|—|—|—|WIN|
|F0200|hudDiyAssetGet|246.1|F0060|F0200|F0180|—|—|—|
|F0201|匿名|246.189|F0200|F0200|—|—|—|—|
|F0202|匿名|246.221|F0201|F0200|—|—|—|WIN|
|F0203|匿名|246.362|F0202|F0200|—|—|—|—|
|F0204|onsuccess|246.449|F0202|F0200|—|—|—|WIN|
|F0205|onerror|246.515|F0202|F0200|—|—|—|WIN|
|F0206|hudHydrateDiyDomOnly|247.1–253|F0060|F0206|F0223 F0088 F0086|—|document · overlay · pageOverlay|—|
|F0207|hudScheduleVisualRefresh|254.1–262|F0060|F0207|—|—|—|hudScope|
|F0208|匿名|256.45–261|F0207|F0207|F0206|—|—|—|
|F0209|hudDiyAssetResolve|263.1|F0060|F0209|F0200|—|—|—|
|F0210|匿名|263.299|F0209|F0209|F0207|—|—|—|
|F0211|匿名|263.469|F0209|F0209|F0088|—|—|—|
|F0212|匿名|263.538|F0209|F0209|—|—|—|—|
|F0213|hudDiyAssetResolveSync|264.1|F0060|F0213|F0209|—|—|—|
|F0214|hudDiyAssetCanonicalRef|266.1–272|F0060|F0214|—|—|—|—|
|F0215|hudDiyAssetPersistValue|273.1–307|F0060|F0215|F0214 F0200 F0193 F0192|—|—|window · WIN · fetch|
|F0216|hudDiyAssetToDataUrl|308.1|F0060|F0216|F0200|—|—|—|
|F0217|匿名|308.209|F0216|F0216|—|—|—|—|
|F0218|匿名|308.295|F0217|F0216|—|—|—|FileReader|
|F0219|onload|308.347|F0218|F0216|—|—|—|—|
|F0220|onerror|308.398|F0218|F0216|—|—|—|—|
|F0221|hudDiyImgAttrs|309.1|F0060|F0221|F0213 F0736|—|—|—|
|F0222|hudDiyImgTag|310.1|F0060|F0222|F0213 F0736|—|HTML|—|
|F0223|hudResolvePkidbImages|311.1|F0060|F0223|F0224 F0088|—|querySelectorAll · document|—|
|F0224|立即执行|311.135|F0223|F0223|F0209|—|getAttribute|—|
|F0225|匿名|311.215|F0224|F0223|—|—|—|—|
|F0226|匿名|312.18|F0060|F0226|—|—|—|—|
|F0227|匿名|312.94|F0226|F0226|—|—|—|—|
|F0228|匿名|312.142|F0226|F0226|—|—|—|—|
|F0229|匿名|312.224|F0226|F0226|—|—|—|—|

## 状态与身份 · F0230

|编号|名称|位置|父|组|调用|引用|DOM 或标记|宿主与状态|
|---|---|---|---|---|---|---|---|---|
|F0230|__pkmHudAssetLocksHandler|1004.33|F0060|F0230|F0258 F0088|—|—|—|
|F0231|__pkmHudAssetStorageHandler|1005.35|F0060|F0231|F0258 F0088|—|—|—|
|F0232|cloneStat|1048.1|F0060|F0232|—|—|—|WIN|
|F0233|mergeStat|1049.1–1054|F0060|F0233|F0232 F0234|—|—|—|
|F0234|m|1051.3|F0233|F0233|F0234|—|—|—|
|F0235|loadFromMvu|1055.1–1081|F0060|F0235|F0233|—|frameElement · closest · getAttribute · querySelectorAll · document|Mvu · WIN · window · getMvuData|
|F0236|loadFromText|1082.1–1122|F0060|F0236|F0232|—|—|—|
|F0237|匿名|1088.40–1092|F0236|F0236|—|—|—|—|
|F0238|匿名|1116.142|F0236|F0236|—|—|—|—|
|F0239|loadStatDataLight|1123.1–1135|F0060|F0239|F0235 F0723 F0236 F0232|—|querySelector · document · textContent|localStorage · WIN|
|F0240|loadStatData|1136.1–1140|F0060|F0240|F0235 F0723 F0239|—|—|localStorage|
|F0241|hudRebuildLocationIndex|1145.1–1150|F0060|F0241|F0305 F0242 F0249 F0088 F0086|—|—|stat_data|
|F0242|add|1147.3|F0241|F0241|—|—|—|—|
|F0243|匿名|1148.231|F0241|F0241|—|—|—|—|
|F0244|匿名|1148.286|F0243|F0241|F0305 F0242 F0249|—|—|—|
|F0245|hudComputeStateFingerprint|1151.1|F0060|F0245|—|—|—|stat_data|
|F0246|hudMarkStateDirty|1152.1|F0060|F0246|F0245 F0087|—|—|—|
|F0247|hudExternalStateChanged|1153.1–1155|F0060|F0247|F0245|—|—|—|
|F0248|hudEnsureLocationIndex|1156.1|F0060|F0248|F0241|—|—|—|
|F0249|pkmHudClone|1163.1|F0060|F0249|—|—|—|WIN|
|F0250|pkmHudMvuTarget|1164.1–1188|F0060|F0250|—|—|querySelectorAll · document · getAttribute|Mvu · WIN · window · getMvuData|
|F0251|pkmHudPersistStatData|1189.1–1213|F0060|F0251|F0304 F0087 F0088 F0246 F0249|—|—|stat_data|
|F0252|匿名|1196.51|F0251|F0251|—|—|—|—|
|F0253|匿名|1196.83–1211|F0251|F0251|F0250 F0249|—|—|replaceMvuData|
|F0254|匿名|1205.36–1210|F0253|F0251|F0723 F0241 F1810|—|—|localStorage|
|F0255|匿名|1210.14|F0253|F0251|—|—|—|—|
|F0256|pkmHudAuthoritativeAssetMutation|1214.1–1239|F0060|F0256|F0316 F0305 F0249 F0251|—|—|stat_data|
|F0257|匿名|1234.76–1238|F0256|F0256|F0246 F0241 F0258 F0249 F0318|—|—|—|
|F0258|pkmHudRenderCurrent|1240.1–1242|F0060|F0258|F1743 F1764 F1369|—|—|—|
|F0259|lsGet|1246.1–1253|F0060|F0259|F0106 F0124 F0249 F0117 F0088|—|—|localStorage|
|F0260|匿名|1249.143|F0259|F0259|—|—|—|localStorage|
|F0261|lsSet|1254.1–1257|F0060|F0261|F0106 F0117 F0249 F0088|—|—|localStorage|
|F0262|diyNormalizeData|1264.1–1271|F0060|F0262|—|—|—|—|
|F0263|hudDiyIndexKey|1272.1|F0060|F0263|—|—|—|—|
|F0264|hudBuildDiyIndex|1273.1–1278|F0060|F0264|F0086|—|—|diyData|
|F0265|put|1275.3|F0264|F0264|F0719 F0263|—|—|—|
|F0266|匿名|1276.31|F0264|F0264|F0265|—|—|—|
|F0267|匿名|1276.208|F0266|F0264|F0265|—|—|—|
|F0268|hudDiyLookup|1279.1|F0060|F0268|F0263 F0719|—|—|—|
|F0269|diyLoad|1280.1–1283|F0060|F0269|F0262 F0088|—|—|localStorage|
|F0270|匿名|1287.21|F0060|F0270|F0290|—|—|—|
|F0271|hudLegacyDiySnapshot|1289.1–1295|F0060|F0271|—|—|—|diyData|
|F0272|__pkmDiyData|1296.22|F0060|F0272|F0271|—|—|—|
|F0273|__pkmDiyData|1297.41|F0060|F0273|F0271|—|—|—|
|F0274|diySyncFromStorage|1301.1–1310|F0060|F0274|F0262 F0264 F0300 F0088|—|—|localStorage · diyData|
|F0275|diyCanonicalizeRuntimeUrls|1311.1–1316|F0060|F0275|—|F0275|—|—|
|F0276|匿名|1314.53|F0275|F0275|F0275|—|—|—|
|F0277|diySave|1317.1–1326|F0060|F0277|F0262 F0275 F0264 F0088 F0300 F0278|—|—|diyData · localStorage|
|F0278|hudScheduleDiyMigration|1327.1–1333|F0060|F0278|—|—|—|hudScope|
|F0279|匿名|1329.44–1332|F0278|F0278|F0290|—|—|—|
|F0280|匿名|1331.56|F0279|F0278|F0088|—|—|—|
|F0281|hudDiyVisualFingerprint|1334.1–1341|F0060|F0281|—|—|—|localStorage · diyData|
|F0282|hudRefreshDiyVisuals|1342.1–1355|F0060|F0282|F0274 F0281 F0206 F0086 F0264 F0300 F0258 F0088|—|—|—|
|F0283|hudScheduleDiyVisualRefresh|1356.1–1363|F0060|F0283|—|—|—|hudScope|
|F0284|匿名|1359.48–1362|F0283|F0283|F0282|—|—|—|
|F0285|匿名|1365.51–1370|F0060|F0285|F0274 F0264 F0300 F0290 F0088|—|—|—|
|F0286|匿名|1368.55|F0285|F0285|F0283|—|—|—|
|F0287|匿名|1368.102|F0285|F0285|F0283|—|—|—|
|F0288|匿名|1371.59–1375|F0060|F0288|F0206 F0086|—|—|—|
|F0289|匿名|1376.35|F0060|F0289|F0274 F0283|—|—|—|
|F0290|hudMigrateInlineDiyAssets|1377.1–1401|F0060|F0290|F0300 F0206 F0086 F0291|—|—|__PokemonPhoneSuite · WIN · window|
|F0291|立即执行|1380.27–1399|F0290|F0290|F0088 F0277 F0087|—|—|diyData|
|F0292|one|1382.5–1388|F0291|F0290|F0193 F0192 F0209 F0215|—|—|—|
|F0293|匿名|1385.90|F0292|F0290|—|—|—|—|
|F0294|匿名|1387.75|F0292|F0290|—|—|—|—|
|F0295|匿名|1387.142|F0292|F0290|F0088|—|—|—|
|F0296|匿名|1390.59|F0291|F0290|F0292|—|—|diyData|
|F0297|匿名|1390.154|F0296|F0290|F0292|—|—|—|
|F0298|匿名|1391.56|F0291|F0290|F0292|—|—|diyData|
|F0299|匿名|1399.16|F0290|F0290|—|—|—|—|
|F0300|diyPreloadImages|1403.1–1423|F0060|F0300|F0301|—|—|diyData|
|F0301|add|1406.5–1412|F0300|F0300|F0209|—|Image|—|
|F0302|onerror|1411.89|F0301|F0300|—|—|—|—|
|F0303|diyRefreshTeam|1424.1–1431|F0060|F0303|F0752 F0757 F0619 F1268 F0223 F1764 F0088|—|querySelector · document · outerHTML|—|
|F0304|hudPhoneIdentityCore|1435.1|F0060|F0304|—|—|—|__PokemonPhoneSuite · WIN · window|
|F0305|hudPokemonId|1436.1|F0060|F0305|F0304|—|—|—|
|F0306|hudPokemonReferenceId|1437.1|F0060|F0306|F0304 F0305|—|—|—|
|F0307|hudIsCloudStub|1438.1|F0060|F0307|—|—|—|—|
|F0308|hudAssetChatKey|1439.1|F0060|F0308|—|—|—|WIN · SillyTavern|
|F0309|hudAssetLocks|1440.1|F0060|F0309|F0308|—|—|localStorage · WIN|
|F0310|hudPokemonLockById|1441.1|F0060|F0310|F0309|—|—|—|
|F0311|hudPokemonLock|1442.1|F0060|F0311|F0310 F0305|—|—|—|
|F0312|hudAssertPokemonMutable|1443.1|F0060|F0312|F0304 F1676 F0088 F0307 F0311|—|—|—|
|F0313|hudPhoneAssetBridge|1444.1|F0060|F0313|—|—|—|__PokemonPhoneSuite · WIN · window|
|F0314|hudEnsurePokemonIdentity|1445.1–1451|F0060|F0314|F0304 F0088 F0305 F0313|—|—|—|
|F0315|hudRecordAssetMutation|1452.1–1460|F0060|F0315|F0314 F0313|—|—|—|
|F0316|hudFindPokemonLocations|1461.1|F0060|F0316|F0248|—|—|—|
|F0317|匿名|1461.129|F0316|F0316|F0249|—|—|—|
|F0318|hudStateRevision|1462.1|F0060|F0318|F0245|—|—|—|
|F0319|hudDiyCanonicalData|1465.1–1472|F0060|F0319|F0262 F0274 F0249|—|—|localStorage · diyData|
|F0320|hudResolveDiyPokemonInfo|1473.1–1481|F0060|F0320|F0274 F0268 F0249|—|—|—|

## 公开接口 · F0321

|编号|名称|位置|父|组|调用|引用|DOM 或标记|宿主与状态|
|---|---|---|---|---|---|---|---|---|
|F0321|立即执行|1484.2–1546|F0060|F0321|—|—|—|__pkmHudApi · WIN · window|
|F0322|getStatData|1488.17|F0321|F0322|F0249|—|—|stat_data|
|F0323|getNearbyDiagnostics|1489.26|F0321|F0323|F0249 F0820|—|—|—|
|F0324|getTeam|1490.13|F0321|F0324|F0249|—|—|stat_data|
|F0325|getBoxes|1491.14|F0321|F0325|F0249|—|—|stat_data|
|F0326|getPokemon|1492.16|F0321|F0326|F0316 F0249|—|—|—|
|F0327|findPokemonLocations|1493.26|F0321|F0327|F0316|—|—|—|
|F0328|getPokemonLock|1494.20|F0321|F0328|F0310 F0249|—|—|—|
|F0329|isCloudStub|1495.17|F0321|F0329|F0307|—|—|—|
|F0330|ensurePokemonIdentity|1496.27|F0321|F0330|F0314|—|—|—|
|F0331|getPokemonIdentity|1497.24|F0321|F0331|F0304 F0249 F0305|—|—|—|
|F0332|getPokemonReferenceId|1498.27|F0321|F0332|F0306|—|—|—|
|F0333|getPokemonIdentityDiagnostics|1499.35|F0321|F0333|F0304|—|—|—|
|F0334|scanLegacyPokemonIdentity|1500.31|F0321|F0334|F0304|—|—|—|
|F0335|recordAssetMutation|1501.25|F0321|F0335|F0315|—|—|—|
|F0336|applyAssetMutation|1502.24|F0321|F0336|F0256|—|—|—|
|F0337|getStateRevision|1503.22|F0321|F0337|F0318|—|—|—|
|F0338|getDiyData|1504.16|F0321|F0338|F0249 F0274|—|—|__PokemonPhoneSuite · WIN · window · diyData|
|F0339|getDiyDataCanonical|1505.25|F0321|F0339|F0249 F0319|—|—|__PokemonPhoneSuite · WIN · window|
|F0340|getDiyPokemonInfo|1506.23|F0321|F0340|F0249 F0320|—|—|—|
|F0341|canonicalizeImageRef|1507.26|F0321|F0341|F0214|—|—|—|
|F0342|persistImageValue|1508.23|F0321|F0342|F0215|—|—|—|
|F0343|resolveImageRef|1509.21|F0321|F0343|F0209|—|—|—|
|F0344|refreshDiyAssets|1510.22|F0321|F0344|F0290|—|—|—|
|F0345|匿名|1510.90|F0344|F0344|F0282|—|—|—|
|F0346|匿名|1510.143|F0344|F0344|F0282|—|—|—|
|F0347|hydrateDiyDomOnly|1511.23|F0321|F0347|F0206|—|—|—|
|F0348|getSpriteProviders|1512.24|F0321|F0348|F0249 F0652|—|—|—|
|F0349|buildPokemonSpriteUrls|1513.28|F0321|F0349|F0653|—|—|—|
|F0350|匿名|1513.89|F0349|F0349|F0249|—|—|—|
|F0351|reloadDiy|1514.15|F0321|F0351|F0274 F0282|—|—|—|
|F0352|installDiyBundle|1515.22–1524|F0321|F0352|F0274 F0264 F0300 F0282|—|—|__PokemonPhoneSuite · WIN · window|
|F0353|匿名|1520.87|F0352|F0352|F0249|—|—|—|
|F0354|匿名|1520.262|F0352|F0352|F0274 F0264 F0300 F0282|—|—|—|
|F0355|persist|1525.13|F0321|F0355|F0251|—|—|—|
|F0356|flushPendingWrites|1526.24|F0321|F0356|—|—|—|—|
|F0357|匿名|1526.69|F0356|F0356|—|—|—|—|
|F0358|refreshView|1527.17|F0321|F0358|F0258|—|—|—|
|F0359|refreshFromMvuSilent|1528.26|F0321|F0359|F1722|—|—|—|
|F0360|refreshFromMvu|1529.20|F0321|F0360|F1723|—|—|—|
|F0361|setTeamSlot|1530.17–1542|F0321|F0361|F0312 F0314 F0311 F0307 F0249 F0251|—|—|stat_data|
|F0362|匿名|1538.43–1541|F0361|F0361|F0246 F0241 F0258|—|—|stat_data|

## DIY 与世界书 · F0363

|编号|名称|位置|父|组|调用|引用|DOM 或标记|宿主与状态|
|---|---|---|---|---|---|---|---|---|
|F0363|diyGet|1548.1|F0060|F0363|—|—|—|diyData|
|F0364|diyHas|1549.1–1553|F0060|F0364|F0268 F0719|—|—|diyData|
|F0365|diyLabel|1554.1|F0060|F0365|—|—|—|—|
|F0366|diyVal|1555.1|F0060|F0366|—|—|getElementById · document|—|
|F0367|diyInput|1556.1|F0060|F0367|F0736|—|HTML|—|
|F0368|diyArea|1557.1|F0060|F0368|F0736|—|HTML|—|
|F0369|diyStatInput|1558.1|F0060|F0369|F0736|—|HTML|—|
|F0370|diyStatsText|1559.1–1563|F0060|F0370|—|—|—|—|
|F0371|diyVisionDefaults|1565.1|F0060|F0371|—|—|—|—|
|F0372|diyVisionDefaultBase|1567.1–1571|F0060|F0372|—|—|—|—|
|F0373|diyVisionDefaultPrompt|1572.1–1574|F0060|F0373|—|—|—|—|
|F0374|diyVisionCfg|1575.1–1586|F0060|F0374|F0371 F0372|—|—|localStorage · sessionStorage|
|F0375|匿名|1577.178|F0374|F0374|—|—|—|—|
|F0376|diyVisionSave|1587.1–1592|F0060|F0376|F0371 F0088|—|—|localStorage · sessionStorage|
|F0377|diyVisionSet|1593.1|F0060|F0377|F0374 F0376|—|—|—|
|F0378|diyVisionProviderChange|1595.1–1607|F0060|F0378|F0374 F0376 F0372 F0397|—|getElementById · document · style · innerHTML|—|
|F0379|diyVisionBtnHTML|1608.1–1610|F0060|F0379|—|—|HTML|—|
|F0380|openVisionSettings|1611.1–1658|F0060|F0380|F1018 F0374 F0736 F0372|—|HTML · innerHTML · overlay · classList · getElementById · document · addEventListener · querySelector|—|
|F0381|匿名|1641.38|F0380|F0380|F0378|—|—|—|
|F0382|匿名|1643.37|F0380|F0380|F0377|—|—|—|
|F0383|匿名|1645.37|F0380|F0380|F0377|—|—|—|
|F0384|匿名|1647.37|F0380|F0380|F0377|—|—|—|
|F0385|匿名|1649.37|F0380|F0380|F0377|—|—|—|
|F0386|匿名|1651.37|F0380|F0380|F0377|—|—|—|
|F0387|匿名|1653.37|F0380|F0380|F0377|—|—|—|
|F0388|匿名|1655.37|F0380|F0380|F0391|—|—|—|
|F0389|匿名|1657.39|F0380|F0380|F0396|—|closest · getAttribute|—|
|F0390|diyVisionSaveFromModal|1659.1–1680|F0060|F0390|F0374 F0376 F1018|—|getElementById · document · checked · classList · overlay|—|
|F0391|diyVisionPickModels|1681.1–1709|F0060|F0391|F0374 F0397 F0394 F0399 F0398|—|getElementById · document · querySelector · textContent · disabled · innerHTML · HTML · style|—|
|F0392|匿名|1699.52–1704|F0391|F0391|F0394 F0397|—|textContent · disabled|—|
|F0393|匿名|1704.5–1708|F0391|F0391|F0397|—|textContent · disabled · style · innerHTML|—|
|F0394|diyVisionRenderModelsPanel|1710.1–1718|F0060|F0394|—|—|getElementById · document · style · innerHTML|—|
|F0395|匿名|1714.26–1716|F0394|F0394|F0736|—|HTML|—|
|F0396|diyVisionPickSelect|1719.1–1725|F0060|F0396|F0377 F0397|—|getElementById · document · style|—|
|F0397|diyVisionModelsMsg|1726.1–1729|F0060|F0397|—|—|getElementById · document · textContent|—|
|F0398|diyVisionModelsURL|1730.1–1734|F0060|F0398|—|—|—|—|
|F0399|diyVisionFetchModels|1735.1–1737|F0060|F0399|F0432|—|—|—|
|F0400|匿名|1736.39|F0399|F0399|F0401|—|—|—|
|F0401|diyVisionParseModels|1738.1–1747|F0060|F0401|—|—|—|—|
|F0402|diyEvoEnsureDescShown|1748.1–1756|F0060|F0402|F0550 F0551|—|getElementById · document · innerHTML · textContent|—|
|F0403|diyEvoUpload|1757.1–1761|F0060|F0403|—|—|getElementById · document · click|—|
|F0404|diyEvoFileChange|1762.1–1769|F0060|F0404|F0563 F0193|—|—|—|
|F0405|匿名|1768.35|F0404|F0404|F1676|—|getElementById · document|—|
|F0406|匿名|1768.188|F0404|F0404|F0088 F0563|—|—|—|
|F0407|diyItemUpload|1770.1|F0060|F0407|—|—|getElementById · document · click|—|
|F0408|diyItemFileChange|1771.1–1777|F0060|F0408|F0563 F0193|—|—|—|
|F0409|匿名|1776.35|F0408|F0408|F1676|—|getElementById · document|—|
|F0410|匿名|1776.163|F0408|F0408|F0088 F0563|—|—|—|
|F0411|diyEvoVision|1778.1–1783|F0060|F0411|F0366 F0563 F0412|—|—|—|
|F0412|openVisionPrompt|1784.1–1799|F0060|F0412|F1018 F0221 F0736 F0373 F0223|—|HTML · innerHTML · overlay · classList · querySelector · document · addEventListener|—|
|F0413|匿名|1798.39|F0412|F0412|F0414|—|—|—|
|F0414|diyVisionRunFromPrompt|1800.1–1818|F0060|F0414|F0366 F0417|—|getElementById · document · querySelector · textContent · disabled · style|—|
|F0415|匿名|1808.33–1814|F0414|F0414|F0402|—|textContent · disabled · getElementById · document · style|—|
|F0416|匿名|1814.5–1817|F0414|F0414|—|—|textContent · disabled · style|—|
|F0417|diyVisionRecognize|1819.1–1826|F0060|F0417|F0374 F0373 F0216 F0420|—|—|—|
|F0418|匿名|1824.66|F0417|F0417|F0420|—|—|—|
|F0419|匿名|1824.139|F0417|F0417|—|—|—|—|
|F0420|diyVisionRecognizeResolved|1827.1–1830|F0060|F0420|F0422 F0429 F0421|—|—|—|
|F0421|diyVisionOpenAI|1831.1–1835|F0060|F0421|F0438|—|—|—|
|F0422|diyVisionGemini|1836.1–1854|F0060|F0422|F0423 F0096|—|—|—|
|F0423|go|1839.3–1842|F0422|F0422|F0438|—|—|—|
|F0424|匿名|1847.24|F0422|F0422|—|—|—|—|
|F0425|匿名|1847.110–1852|F0422|F0422|—|—|—|FileReader|
|F0426|onload|1849.17|F0425|F0422|F0423|—|—|—|
|F0427|onerror|1850.18|F0425|F0422|—|—|—|—|
|F0428|匿名|1852.14|F0422|F0422|—|—|—|—|
|F0429|diyVisionClaude|1855.1–1866|F0060|F0429|F0438|—|—|—|
|F0430|diyVisionProxyBase|1867.1–1871|F0060|F0430|—|—|—|—|
|F0431|diyVisionCancel|1873.1|F0060|F0431|—|—|—|—|
|F0432|diyVisionDoFetch|1874.1–1880|F0060|F0432|F0431 F0430 F0092 F0096|—|—|—|
|F0433|匿名|1879.12|F0432|F0432|—|—|—|—|
|F0434|匿名|1879.45|F0433|F0432|—|—|—|—|
|F0435|匿名|1879.189|F0432|F0432|—|—|—|—|
|F0436|匿名|1879.228|F0432|F0432|—|—|—|—|
|F0437|匿名|1879.528|F0432|F0432|—|—|—|—|
|F0438|diyVisionFetch|1881.1–1887|F0060|F0438|F0432|—|—|—|
|F0439|匿名|1882.40–1886|F0438|F0438|F0440|—|—|—|
|F0440|diyVisionExtract|1888.1–1898|F0060|F0440|—|—|—|—|
|F0441|diyTypeSelectHTML|1902.1–1905|F0060|F0441|—|—|HTML|—|
|F0442|匿名|1903.56|F0441|F0441|—|—|HTML|—|
|F0443|diyTypesHTML|1906.1–1910|F0060|F0443|F0441|—|—|—|
|F0444|diyAddType|1911.1–1918|F0060|F0444|F0443|—|getElementById · document · innerHTML|—|
|F0445|fetchAbiList|1920.1–1939|F0060|F0445|F0259 F1034|—|—|—|
|F0446|匿名|1925.51–1938|F0445|F0445|F0261|—|—|—|
|F0447|diyAbilityWrapHTML|1941.1–1953|F0060|F0447|—|—|HTML|diyData|
|F0448|匿名|1944.36|F0447|F0447|F0736|—|HTML|—|
|F0449|匿名|1949.39|F0447|F0447|F0736|—|HTML|—|
|F0450|diyAbilityHTML|1954.1–1956|F0060|F0450|F0447|—|HTML|—|
|F0451|diyFilterAbility|1957.1–1968|F0060|F0451|—|—|getElementById · document · querySelectorAll|—|
|F0452|diyLoadAbiOptions|1969.1–1978|F0060|F0452|F0445|—|—|—|
|F0453|匿名|1970.16–1977|F0452|F0452|—|—|getElementById · document · innerHTML · HTML|—|
|F0454|匿名|1975.77|F0453|F0452|F0736|—|HTML|—|
|F0455|tryParentLorebooks|1985.1–1997|F0060|F0455|—|—|—|WIN|
|F0456|匿名|1995.20|F0455|F0455|—|—|—|—|
|F0457|匿名|1995.93|F0455|F0455|—|—|—|—|
|F0458|fetchLorebookList|1998.1–2028|F0060|F0458|F0455|—|querySelectorAll · document|WIN · SillyTavern|
|F0459|匿名|2005.39|F0458|F0458|—|—|—|—|
|F0460|匿名|2010.24|F0458|F0458|—|—|—|—|
|F0461|匿名|2013.135–2018|F0458|F0458|—|—|—|—|
|F0462|匿名|2014.59–2017|F0461|F0458|—|—|—|—|
|F0463|匿名|2021.17–2025|F0458|F0458|—|—|—|—|
|F0464|getCsrfToken|2029.1–2034|F0060|F0464|F0096|—|—|—|
|F0465|匿名|2031.11|F0464|F0464|—|—|—|—|
|F0466|匿名|2032.11|F0464|F0464|—|—|—|—|
|F0467|匿名|2033.12|F0464|F0464|—|—|—|—|
|F0468|getLorebookData|2035.1–2062|F0060|F0468|F0469 F0563|—|—|localStorage · WIN · window|
|F0469|parse|2036.3|F0468|F0468|—|—|—|—|
|F0470|saveLorebookData|2063.1–2069|F0060|F0470|—|—|—|localStorage · WIN · window|
|F0471|diyLoreText|2070.1–2093|F0060|F0471|F0538 F0370 F0515|—|—|—|
|F0472|diyLorebookValue|2094.1–2102|F0060|F0472|—|—|getElementById · document|—|
|F0473|diySetLoreMode|2103.1–2115|F0060|F0473|—|—|getElementById · document · style|localStorage|
|F0474|diyFillLorebookOptions|2116.1–2130|F0060|F0474|F0458|—|getElementById · document|—|
|F0475|匿名|2119.21–2129|F0474|F0474|—|—|body · document · HTML · innerHTML|—|
|F0476|匿名|2123.24–2127|F0475|F0474|F0736|—|HTML|—|
|F0477|diyLorebookHTML|2131.1–2140|F0060|F0477|F0736|—|HTML|—|
|F0478|diyLoreCreateCmd|2141.1–2147|F0060|F0478|F0471 F0365|—|—|—|
|F0479|diyWriteLorebook|2148.1–2170|F0060|F0479|F0363 F0564 F0472 F0563 F0471 F0365 F1372 F0478|—|—|—|
|F0480|diyDisableLorebook|2171.1–2180|F0060|F0480|F0472 F0365 F1372|—|—|—|

## 随机模式 · F0481

|编号|名称|位置|父|组|调用|引用|DOM 或标记|宿主与状态|
|---|---|---|---|---|---|---|---|---|
|F0481|randomModeContent|2188.1–2191|F0060|F0481|—|—|—|localStorage|
|F0482|randomModeSaveContent|2192.1|F0060|F0482|—|—|—|localStorage|
|F0483|randomModeSetOn|2193.1–2196|F0060|F0483|—|—|—|localStorage|
|F0484|randomModeSyncUI|2197.1–2204|F0060|F0484|—|—|querySelector · document · checked · getElementById · style|—|
|F0485|randomModeBook|2205.1–2208|F0060|F0485|F0472|—|—|—|
|F0486|randomModeTitleEsc|2209.1–2211|F0060|F0486|—|—|—|—|
|F0487|randomModeMatchingUids|2212.1–2240|F0060|F0487|F0488|—|—|localStorage · WIN · window|
|F0488|scan|2214.3–2226|F0487|F0487|F0489|—|—|—|
|F0489|hit|2218.5–2220|F0488|F0487|—|—|—|—|
|F0490|randomModeDisableCmd|2241.1–2243|F0060|F0490|—|—|—|—|
|F0491|匿名|2242.19|F0490|F0490|—|—|—|—|
|F0492|randomModeMsg|2244.1–2248|F0060|F0492|F1676|—|getElementById · document · textContent|—|
|F0493|randomModeOn|2249.1–2262|F0060|F0493|F0485 F0484 F0492 F0481 F0486 F0487 F0490 F1372 F0483 F0472|—|—|—|
|F0494|randomModeOff|2263.1–2273|F0060|F0494|F0485 F0484 F0492 F0486 F0487 F0490 F1372 F0483 F0472|—|—|—|
|F0495|randomModePushContent|2274.1–2282|F0060|F0495|F0485 F0492 F0486 F1372|—|—|—|
|F0496|randomModeApply|2283.1–2288|F0060|F0496|F0481 F0482 F0495 F0472|—|getElementById · document|—|
|F0497|randomModeRestore|2289.1–2294|F0060|F0497|F0482 F0495 F0472|—|getElementById · document|—|
|F0498|randomModeHTML|2295.1–2306|F0060|F0498|F0736 F0481|—|HTML|—|
|F0499|entertainmentModeHTML|2307.1–2311|F0060|F0499|—|—|HTML|—|
|F0500|openEntertainmentMode|2312.1–2317|F0060|F0500|F1018 F0498 F1383|—|innerHTML · overlay · HTML · classList|—|

## 旧编辑器与分享 · F0501

|编号|名称|位置|父|组|调用|引用|DOM 或标记|宿主与状态|
|---|---|---|---|---|---|---|---|---|
|F0501|diyFormHTML|2318.1–2333|F0060|F0501|F0555 F0367 F0368 F0556|—|HTML|—|
|F0502|diyEncode|2334.1–2336|F0060|F0502|—|—|—|—|
|F0503|diyDecode|2337.1–2339|F0060|F0503|—|—|—|—|
|F0504|diyCopyText|2340.1–2346|F0060|F0504|F0580|—|—|clipboard · navigator|
|F0505|匿名|2343.47|F0504|F0504|—|—|—|—|
|F0506|匿名|2343.77|F0504|F0504|F0580|—|—|—|
|F0507|diyShare|2347.1–2371|F0060|F0507|F0363 F0563 F0509 F0508 F0502 F0365 F1018 F0736|—|innerHTML · overlay · HTML · classList|—|
|F0508|pick|2353.5|F0507|F0507|F0363|—|—|—|
|F0509|scanAbi|2354.5|F0507|F0507|F0508|—|—|—|
|F0510|diyImportHTML|2372.1–2374|F0060|F0510|—|—|HTML|—|
|F0511|diyImport|2375.1–2415|F0060|F0511|F0366 F0563 F0503 F0277 F0501 F0557 F0479 F0513 F0303|—|getElementById · document · innerHTML · querySelectorAll · classList · getAttribute|diyData|
|F0512|匿名|2389.37–2398|F0511|F0511|—|—|—|diyData|
|F0513|立即执行|2411.6|F0511|F0511|—|—|—|hudScope|
|F0514|匿名|2411.42|F0513|F0511|F0479|—|—|—|
|F0515|diyChainText|2416.1–2427|F0060|F0515|F0370|—|—|—|
|F0516|匿名|2424.57|F0515|F0515|—|—|—|—|
|F0517|diyEvoTypesHTML|2428.1–2436|F0060|F0517|—|—|HTML|—|
|F0518|匿名|2430.56|F0517|F0517|—|—|HTML|—|
|F0519|diyEvoAddType|2437.1–2446|F0060|F0519|F0517|—|getElementById · document · innerHTML|—|
|F0520|diyEvoAbiWrapHTML|2447.1–2460|F0060|F0520|—|—|HTML|diyData|
|F0521|匿名|2451.36|F0520|F0520|F0736|—|HTML|—|
|F0522|匿名|2456.39|F0520|F0520|F0736|—|HTML|—|
|F0523|diyEvoAbiHTML|2461.1–2465|F0060|F0523|F0520|—|HTML|—|
|F0524|diyStageFallbackLabel|2466.1|F0060|F0524|—|—|—|—|
|F0525|diyMoveSelOpts|2467.1–2472|F0060|F0525|F0736|—|HTML|diyData|
|F0526|diyMoveFormOptions|2473.1–2479|F0060|F0526|F0736 F0524|—|HTML|—|
|F0527|diyMoveFormLabelOptions|2480.1–2488|F0060|F0527|F0366 F0524 F0736|—|HTML|—|
|F0528|diyMoveRowHTML|2489.1–2496|F0060|F0528|F0526 F0736 F0525|—|HTML|—|
|F0529|diyMovesHTML|2497.1–2502|F0060|F0529|F0528|—|HTML|—|
|F0530|diyMoveCapture|2503.1–2508|F0060|F0530|F0366|—|—|—|
|F0531|diyMoveAdd|2509.1–2515|F0060|F0531|F0530 F0529 F0533|—|getElementById · document · innerHTML|—|
|F0532|diyMoveDel|2516.1–2523|F0060|F0532|F0530 F0529 F0533|—|getElementById · document · innerHTML|—|
|F0533|diyMoveFormRefresh|2524.1–2531|F0060|F0533|F0527|—|getElementById · document · innerHTML|—|
|F0534|diyMoveFormLabel|2532.1–2535|F0060|F0534|F0524|—|—|—|
|F0535|diyMoveText|2536.1–2541|F0060|F0535|—|—|—|—|
|F0536|diyMovesText|2542.1–2545|F0060|F0536|—|F0535|—|—|
|F0537|diyMoveTextLore|2546.1–2551|F0060|F0537|—|—|—|—|
|F0538|diyMovesTextLore|2552.1–2555|F0060|F0538|—|F0537|—|—|
|F0539|diyPkmItemHTML|2556.1–2561|F0060|F0539|F0736|—|HTML|diyData|
|F0540|diyEvoFilterAbility|2562.1–2573|F0060|F0540|—|—|getElementById · document · querySelectorAll|—|
|F0541|diyEvoLoadAbiOptions|2574.1–2583|F0060|F0541|F0445|—|—|—|
|F0542|匿名|2575.16–2582|F0541|F0541|—|—|getElementById · document · innerHTML · HTML|—|
|F0543|匿名|2580.77|F0542|F0541|F0736|—|HTML|—|
|F0544|diyEvoLoadAbi|2584.1–2594|F0060|F0544|F0445|—|—|—|
|F0545|匿名|2585.16–2593|F0544|F0544|—|—|getElementById · document · innerHTML · HTML|—|
|F0546|匿名|2590.88|F0545|F0544|F0736|—|HTML|—|
|F0547|diyEvoBranchesHTML|2595.1–2604|F0060|F0547|—|—|HTML|—|
|F0548|diyEvoAddBranch|2605.1–2611|F0060|F0548|F0547|—|getElementById · document · innerHTML|—|
|F0549|diyEvoDelBranch|2612.1–2624|F0060|F0549|F0366 F0547|—|getElementById · document · innerHTML|—|
|F0550|diyEvoDescHTML|2625.1–2630|F0060|F0550|F0736|—|HTML|—|
|F0551|diyEvoDescAutosize|2631.1–2637|F0060|F0551|—|—|getElementById · document · style · scrollHeight|—|
|F0552|diyEvoToggleDesc|2638.1–2649|F0060|F0552|F0550 F0551|—|getElementById · document · innerHTML · textContent|—|
|F0553|diyEvoSyncNext|2650.1–2656|F0060|F0553|—|—|getElementById · document · textContent|—|
|F0554|diyEvoAddPage|2657.1–2684|F0060|F0554|F0366 F0530 F0556 F0555 F0551 F0553 F0533 F0544|—|getElementById · document · innerHTML|—|
|F0555|diyBtnsHTML|2685.1–2687|F0060|F0555|—|—|HTML|—|
|F0556|diyPkmFormHTML|2688.1–2713|F0060|F0556|F0367 F0517 F0523 F0369 F0550 F0547 F0529 F0539|—|HTML|—|
|F0557|diyListHTML|2714.1–2721|F0060|F0557|F0365|—|HTML|diyData|
|F0558|匿名|2718.22–2720|F0557|F0557|F0736|—|HTML|—|
|F0559|diyHTML|2722.1–2727|F0060|F0559|F0477 F0379 F0755 F0501 F0557 F0510|—|HTML|—|
|F0560|匿名|2723.52–2725|F0559|F0559|F0365|—|HTML|—|
|F0561|diyBuildObj|2728.1–2770|F0060|F0561|F0366 F0534|—|—|—|
|F0562|diyAdd|2771.1–2794|F0060|F0562|F0366 F0563 F0561 F0277 F0501 F0557 F0479 F0303|—|getElementById · document · innerHTML|diyData|
|F0563|diyMsg|2795.1–2798|F0060|F0563|F0736|—|innerHTML · overlay · HTML · classList|—|
|F0564|diyDoneMsg|2799.1–2802|F0060|F0564|—|—|innerHTML · overlay · HTML · classList|—|
|F0565|diyView|2803.1–2832|F0060|F0565|F0363 F0756 F0736 F0221 F0536 F0370 F0223|—|HTML · innerHTML · overlay · classList|—|
|F0566|匿名|2814.99|F0565|F0565|F1293|—|—|—|
|F0567|匿名|2820.123|F0565|F0565|F0736 F0370|—|—|—|
|F0568|匿名|2820.365|F0567|F0565|—|—|—|—|
|F0569|diyEvoSetAbiAfterLoad|2833.1–2841|F0060|F0569|F0445|—|—|—|
|F0570|匿名|2834.16–2840|F0569|F0569|—|—|getElementById · document · HTML · innerHTML|—|
|F0571|匿名|2837.69|F0570|F0569|F0736|—|HTML|—|
|F0572|diyEdit|2842.1–2907|F0060|F0572|F0363 F0563 F0556 F0555 F0569 F0553 F0533 F0501 F0575 F1764|—|classList · overlay · querySelectorAll · document · getAttribute · getElementById · innerHTML · querySelector · textContent|diyData|
|F0573|匿名|2866.27–2875|F0572|F0572|F0524|—|—|—|
|F0574|匿名|2884.52|F0572|F0572|—|—|getElementById · document|—|
|F0575|set|2899.13|F0572|F0572|—|—|getElementById · document|—|
|F0576|diyCopy|2908.1–2936|F0060|F0576|F0363 F0538 F0370 F0515 F0580|F0577|—|clipboard · navigator|
|F0577|done|2930.3|F0576|F0576|—|—|querySelector · document · textContent|—|
|F0578|匿名|2933.47|F0576|F0576|F0577|—|—|—|
|F0579|匿名|2933.71|F0576|F0576|F0580|F0577|—|—|
|F0580|diyCopyFallback|2937.1–2941|F0060|F0580|—|—|createElement · document · style · appendChild · body · removeChild|—|
|F0581|diyDelStart|2942.1–2945|F0060|F0581|F0582|—|—|—|
|F0582|diyConfirmModal|2946.1–2949|F0060|F0582|F0365 F0736|—|innerHTML · overlay · HTML · classList|—|
|F0583|diyDelConfirm|2950.1–2964|F0060|F0583|F0277 F0480 F0557 F0303 F0582|—|classList · overlay · getElementById · document · innerHTML|diyData|
|F0584|diyClearStart|2965.1–2968|F0060|F0584|F0585|—|—|—|
|F0585|diyClearConfirmModal|2969.1–2972|F0060|F0585|F0365|—|innerHTML · overlay · HTML · classList|—|
|F0586|diyClearConfirm|2973.1–2983|F0060|F0586|F0501 F0585|—|getElementById · document · innerHTML · classList · overlay|—|

## 道具图和精灵图 · F0587

|编号|名称|位置|父|组|调用|引用|DOM 或标记|宿主与状态|
|---|---|---|---|---|---|---|---|---|
|F0587|toHalfWidth|2990.1|F0060|F0587|—|—|—|—|
|F0588|匿名|2990.70|F0587|F0587|—|—|—|—|
|F0589|normItemName|2991.1|F0060|F0589|F0587|—|—|—|
|F0590|normNameKey|2994.1|F0060|F0590|—|—|—|—|
|F0591|serebiiItemSlug|2995.1|F0060|F0591|—|—|—|—|
|F0592|serebiiItemSlugAlt|2996.1|F0060|F0592|—|—|—|—|
|F0593|serebiiItemUrl|2997.1|F0060|F0593|F0591 F0094|—|—|—|
|F0594|itemSlugOf|2998.1–3003|F0060|F0594|F0595 F0591|—|—|—|
|F0595|itemIconName|3004.1–3007|F0060|F0595|F0598|—|—|—|
|F0596|itemImgOf|3020.1–3034|F0060|F0596|F0589|—|—|—|
|F0597|匿名|3026.37|F0596|F0596|—|—|—|—|
|F0598|normSlug|3035.1|F0060|F0598|—|—|—|—|
|F0599|psItemUrl|3036.1–3041|F0060|F0599|F0094 F0591|—|—|—|
|F0600|itemImgErr|3042.1–3048|F0060|F0600|F0095|—|getAttribute · hasAttribute · outerHTML · HTML · setAttribute|—|
|F0601|pkmEnName|3052.1|F0060|F0601|F0719|—|—|—|
|F0602|spriteCacheKey|3056.1|F0060|F0602|F0637|—|—|—|
|F0603|cachedSpriteCss|3057.1–3066|F0060|F0603|F0602 F0259|—|—|—|
|F0604|setCachedSprite|3067.1–3073|F0060|F0604|F0602 F0261|—|—|—|
|F0605|cachedIconCss|3076.1–3082|F0060|F0605|F0259|—|—|—|
|F0606|setCachedIcon|3083.1–3089|F0060|F0606|F0261|—|—|—|
|F0607|pkImgSmart|3090.1–3108|F0060|F0607|F0609 F0213 F0364 F0605 F0603|—|—|—|
|F0608|pkImgHTML|3110.1–3126|F0060|F0608|F0607 F0736|—|HTML|—|
|F0609|diyPokemonImageRef|3127.1–3133|F0060|F0609|F0274 F0268|—|—|—|
|F0610|diyPokemonSprite|3134.1–3138|F0060|F0610|F0609 F0213|—|—|—|
|F0611|pkmDexAvailable|3139.1–3153|F0060|F0611|F0716 F0274 F0364 F1034|—|—|—|
|F0612|匿名|3146.49–3152|F0611|F0611|F0637 F1039 F1040|—|—|—|
|F0613|pkmDexBtnResolve|3154.1–3167|F0060|F0613|F0614|—|document · querySelectorAll|—|
|F0614|立即执行|3159.6–3165|F0613|F0613|F0611|—|getAttribute · setAttribute|—|
|F0615|匿名|3162.92–3164|F0614|F0613|—|—|style|—|
|F0616|fetchPkmSlug|3168.1–3191|F0060|F0616|F0637 F0261 F0259 F1034|—|—|—|
|F0617|finish|3176.3–3180|F0616|F0616|F0261|—|—|—|
|F0618|匿名|3181.49–3190|F0616|F0616|F1039 F1040 F0261 F0617|—|—|—|
|F0619|resolvePkmImgs|3192.1–3208|F0060|F0619|F0613 F0620|—|querySelectorAll · document|—|
|F0620|立即执行|3196.6–3206|F0619|F0619|F0651 F0364 F0603 F0616|—|getAttribute · style · classList · textContent · removeAttribute|—|
|F0621|匿名|3203.19–3205|F0620|F0619|F0669|—|—|—|
|F0622|ensureSlugFix|3211.1–3223|F0060|F0622|F0096|—|—|—|
|F0623|匿名|3214.11|F0622|F0622|—|—|—|—|
|F0624|匿名|3215.11–3220|F0622|F0622|—|—|—|—|
|F0625|匿名|3221.12|F0622|F0622|—|—|—|—|
|F0626|fixSlug|3224.1|F0060|F0626|—|—|—|—|
|F0627|normMegaLetter|3225.1|F0060|F0627|—|—|—|—|
|F0628|匿名|3225.102|F0627|F0627|—|—|—|—|
|F0629|normGenderSlug|3227.1–3232|F0060|F0629|—|—|—|—|
|F0630|slugCandidates|3233.1–3250|F0060|F0630|F0627|—|—|—|
|F0631|pkmDefaultFormBase|3251.1–3256|F0060|F0631|—|—|—|—|
|F0632|ensureSpriteMap|3259.1–3271|F0060|F0632|F0096|—|—|—|
|F0633|匿名|3262.11|F0632|F0632|—|—|—|—|
|F0634|匿名|3263.11–3268|F0632|F0632|—|—|—|—|
|F0635|匿名|3269.12|F0632|F0632|—|—|—|—|
|F0636|spriteMapBase|3272.1–3277|F0060|F0636|F0631|—|—|—|
|F0637|pkmFormParse|3290.111–3333|F0060|F0637|F0719|—|—|—|
|F0638|匿名|3327.15|F0637|F0637|—|—|—|—|
|F0639|pkmFormHintIdx|3336.1–3369|F0060|F0639|F0640 F0637 F0598|—|—|—|
|F0640|np|3341.3|F0639|F0639|—|—|—|—|
|F0641|resolvePkmIconRepo|3371.19–3409|F0060|F0641|F0632 F0622|—|—|—|
|F0642|匿名|3372.57–3408|F0641|F0641|F0629 F0627 F0626 F0636 F0644 F0647|—|classList · style · textContent · removeAttribute|—|
|F0643|匿名|3376.73–3378|F0642|F0641|—|—|—|—|
|F0644|candsFor|3384.3–3387|F0642|F0641|F0630|—|—|—|
|F0645|apply|3389.3|F0642|F0641|F0606|—|style · classList · textContent · removeAttribute|—|
|F0646|fail|3390.3|F0642|F0641|—|—|classList · style · textContent · removeAttribute|—|
|F0647|next|3391.3–3406|F0642|F0641|F0646 F0644 F0094 F0659 F0095 F0656|—|—|—|
|F0648|onload|3403.15|F0647|F0641|F0645|—|—|—|
|F0649|onerror|3404.16|F0647|F0641|F0656 F0647|F0647|—|—|
|F0650|onload|3404.64|F0649|F0641|F0645|—|—|—|
|F0651|resolvePkmIcon|3410.1–3412|F0060|F0651|F0641|—|—|—|
|F0652|hudSpriteProviders|3412.2–3431|F0060|F0652|—|—|—|—|
|F0653|hudBuildPokemonSpriteUrls|3432.1–3452|F0060|F0653|F0622|—|—|—|
|F0654|匿名|3434.31–3451|F0653|F0653|F0626 F0598 F0630 F0652 F0655|—|—|—|
|F0655|fill|3444.3|F0654|F0653|—|—|—|—|
|F0656|noRefImg|3453.1|F0060|F0656|—|—|Image|—|
|F0657|pkmRepoFormSuf|3455.1–3459|F0060|F0657|—|—|—|—|
|F0658|匿名|3456.62–3458|F0657|F0657|—|—|—|—|
|F0659|pkmRepoUrl|3460.1–3462|F0060|F0659|—|—|—|—|
|F0660|pkmSrcSlugs|3463.1–3466|F0060|F0660|F0630|—|—|—|
|F0661|resolvePkmBgRepo|3467.1–3508|F0060|F0661|F0632 F0622|—|—|—|
|F0662|匿名|3468.57–3507|F0661|F0661|F0637 F0657 F0629 F0627 F0626 F0631 F0636 F0660 F0665|—|—|—|
|F0663|apply|3482.3–3488|F0662|F0661|F0604|—|style · classList · textContent · removeAttribute|—|
|F0664|fail|3489.3|F0662|F0661|—|—|classList · style · textContent|—|
|F0665|next|3490.3–3505|F0662|F0661|F0664 F0660 F0094 F0659 F0095 F0656|—|—|—|
|F0666|onload|3502.15|F0665|F0661|F0663|—|—|—|
|F0667|onerror|3503.16|F0665|F0661|F0656 F0665|F0665|—|—|
|F0668|onload|3503.64|F0667|F0661|F0663|—|—|—|
|F0669|resolvePkmBg|3508.2–3510|F0060|F0669|F0661|—|—|—|

## 徽章、队伍与训练家 · F0670

|编号|名称|位置|父|组|调用|引用|DOM 或标记|宿主与状态|
|---|---|---|---|---|---|---|---|---|
|F0670|ensureBadgeRules|3515.1|F0060|F0670|F0096|—|—|—|
|F0671|匿名|3515.141|F0670|F0670|—|—|—|—|
|F0672|匿名|3515.187|F0670|F0670|F0258|—|—|—|
|F0673|匿名|3515.610|F0670|F0670|—|—|—|—|
|F0674|badgeMinH|3518.1|F0060|F0674|—|—|createElement · document · className · style · innerHTML · appendChild · body · offsetHeight · parentNode · removeChild|—|
|F0675|匿名|3518.292|F0674|F0674|F0689 F0684|—|—|—|
|F0676|cityKey|3519.1|F0060|F0676|—|—|—|—|
|F0677|badgeCands|3520.1|F0060|F0677|F0676|—|—|—|
|F0678|匿名|3520.67|F0677|F0677|F0676|—|—|—|
|F0679|badgeUrl|3521.1|F0060|F0679|F0094|—|—|—|
|F0680|badgeImgErr|3522.1–3528|F0060|F0680|F0095|—|getAttribute · hasAttribute · style · setAttribute|—|
|F0681|parseBadges|3531.1|F0060|F0681|—|—|—|stat_data|
|F0682|匿名|3531.129|F0681|F0681|—|—|—|—|
|F0683|匿名|3531.397|F0682|F0681|—|—|—|—|
|F0684|badgeGot|3532.1|F0060|F0684|F0677 F0676|—|—|—|
|F0685|badgeCount|3533.1|F0060|F0685|—|—|—|—|
|F0686|badgeTotal|3534.1|F0060|F0686|—|—|—|—|
|F0687|匿名|3534.44|F0686|F0686|F0685|—|—|—|
|F0688|pickRegion|3535.1|F0060|F0688|—|—|—|localStorage|
|F0689|badgeImg|3536.1|F0060|F0689|F0679 F0736|—|HTML|—|
|F0690|badgeRowHTML|3537.1|F0060|F0690|F0681 F0688 F0689 F0684 F0736 F0685|—|HTML|—|
|F0691|parseAura|3538.1|F0060|F0691|—|—|—|—|
|F0692|匿名|3538.296|F0691|F0691|—|—|—|—|
|F0693|auraActiveSlot|3539.1|F0060|F0693|—|—|—|—|
|F0694|auraNonEmptyCount|3540.1|F0060|F0694|—|—|—|—|
|F0695|匿名|3540.57|F0694|F0694|—|—|—|—|
|F0696|auraRebuild|3541.1|F0060|F0696|—|—|—|—|
|F0697|btHasText|3542.1|F0060|F0697|—|—|—|—|
|F0698|btSideHasContent|3543.1–3554|F0060|F0698|—|—|—|—|
|F0699|匿名|3544.44|F0698|F0698|—|—|—|—|
|F0700|inBattle|3555.1|F0060|F0700|F0697 F0698|—|—|stat_data|
|F0701|auraRowHTML|3556.1|F0060|F0701|F0691 F0694 F0693 F0700 F0736|—|HTML|stat_data|
|F0702|auraPickerHTML|3557.1|F0060|F0702|F0691|—|HTML|stat_data|
|F0703|匿名|3557.94|F0702|F0702|F0736|—|HTML|—|
|F0704|openAuraPicker|3558.1|F0060|F0704|F0700 F1676 F1018 F0702|—|innerHTML · overlay · classList|—|
|F0705|setActiveAura|3559.1|F0060|F0705|F0700 F1676 F0691 F1018 F0696 F0251|—|classList · overlay|stat_data|
|F0706|匿名|3559.505|F0705|F0705|F0258|—|—|—|
|F0707|匿名|3559.540|F0705|F0705|F0258|—|—|—|
|F0708|milestoneHTML|3560.1–3571|F0060|F0708|F0755|—|HTML|stat_data|
|F0709|匿名|3563.35|F0708|F0708|—|—|—|—|
|F0710|匿名|3563.73|F0708|F0708|—|—|—|—|
|F0711|匿名|3565.22–3569|F0708|F0708|F0736|—|HTML|—|
|F0712|badgePageHTML|3572.1|F0060|F0712|F0681 F0688 F0674 F0754 F0736 F0685|—|HTML|—|
|F0713|匿名|3572.185|F0712|F0712|F0736|—|HTML|—|
|F0714|匿名|3572.340|F0712|F0712|—|—|—|—|
|F0715|匿名|3572.459|F0712|F0712|F0689 F0684|—|—|—|
|F0716|pkmHideNamePrefix|3573.1|F0060|F0716|—|—|—|—|
|F0717|partnerTrendIcon|3575.1|F0060|F0717|F0094 F0736|—|HTML|—|
|F0718|partnerIcon|3576.1|F0060|F0718|F0094|—|HTML|—|
|F0719|baseName|3577.1|F0060|F0719|F0720|—|—|—|
|F0720|trimSep|3577.171|F0719|F0719|—|—|—|—|
|F0721|addSpecies|3578.1|F0060|F0721|F0719|—|—|—|
|F0722|ownedSpecies|3579.1|F0060|F0722|F0721|—|—|stat_data|
|F0723|chatKey|3580.1|F0060|F0723|—|—|—|WIN · SillyTavern|
|F0724|seenKey|3581.1|F0060|F0724|F0723|—|—|stat_data|
|F0725|loadSeen|3582.1|F0060|F0725|F0724|—|—|localStorage|
|F0726|seenFullKey|3583.1|F0060|F0726|F0723|—|—|stat_data|
|F0727|loadSeenFull|3584.1|F0060|F0727|F0726|—|—|localStorage|
|F0728|addFull|3585.1–3597|F0060|F0728|F1183 F0732 F0733 F0719|—|—|—|
|F0729|ownedFull|3598.1–3604|F0060|F0729|F0728|—|—|stat_data|
|F0730|recordSeen|3605.1–3615|F0060|F0730|F0725 F0727 F0722 F0729 F0721 F0728 F0724 F0726|—|—|stat_data · localStorage|
|F0731|hitSpecies|3616.1|F0060|F0731|—|—|—|—|
|F0732|seenFormKey|3617.1|F0060|F0732|F0637|—|—|—|
|F0733|pkmIconFormKey|3620.1–3635|F0060|F0733|—|—|—|—|
|F0734|formSeen|3636.1–3654|F0060|F0734|F0732|—|—|—|
|F0735|num|3655.1|F0060|F0735|—|—|—|—|
|F0736|esc|3656.1|F0060|F0736|—|—|—|—|
|F0737|parseHP|3657.1|F0060|F0737|F0735|—|—|—|
|F0738|genderOf|3658.1|F0060|F0738|—|—|—|—|
|F0739|btNameHTML|3659.1|F0060|F0739|F0740 F0736 F0716 F0741|—|—|—|
|F0740|btTeraParse|3659.247|F0060|F0740|F0988 F1291|F0988|—|—|
|F0741|teraTagHTML|3659.632|F0060|F0741|F1291 F0736 F0094 F1289|—|HTML|—|
|F0742|statusTag|3659.951|F0060|F0742|F0740 F0741 F0736|—|HTML|—|
|F0743|battleStatusFor|3660.1–3688|F0060|F0743|F0716|—|—|stat_data|
|F0744|relFavOf|3689.1–3710|F0060|F0744|F1183 F0735|—|—|stat_data|
|F0745|companionRowsHTML|3711.1–3727|F0060|F0745|—|—|—|stat_data|
|F0746|匿名|3714.36|F0745|F0745|—|—|—|—|
|F0747|匿名|3714.74|F0745|F0745|—|—|—|—|
|F0748|匿名|3716.21–3726|F0745|F0745|F0744 F0736|—|HTML|—|
|F0749|匿名|3717.57|F0748|F0745|—|—|—|—|
|F0750|匿名|3720.18–3723|F0748|F0745|—|—|—|—|
|F0751|cardFromPkm|3728.1|F0060|F0751|F0737 F0735 F0793 F0743|—|—|—|
|F0752|buildCards|3729.1|F0060|F0752|F0751|—|—|stat_data|
|F0753|cardHTML|3733.1–3755|F0060|F0753|F0738 F0742 F0737 F0608 F0363 F0596 F0222 F0736 F0716 F0094 F1335 F0718|—|HTML|—|
|F0754|frame|3756.1|F0060|F0754|—|—|HTML|—|
|F0755|frameP|3756.164|F0060|F0755|—|—|HTML|—|
|F0756|infoRow|3757.1|F0060|F0756|—|—|HTML|—|
|F0757|teamHTML|3759.1|F0060|F0757|F0752|F0753|HTML|—|
|F0758|trainerHTML|3760.1|F0060|F0758|F0735 F0756 F0736 F0690 F0701 F1718|—|HTML|stat_data|
|F0759|tripStripHTML|3761.1–3769|F0060|F0759|F0736|—|HTML|stat_data|
|F0760|unitStripHTML|3770.1–3781|F0060|F0760|F0736|—|HTML|stat_data|
|F0761|envStripHTML|3782.1|F0060|F0761|F0736 F0759|—|HTML|stat_data|
|F0762|nearbyLookup|3784.1|F0060|F0762|—|—|—|—|
|F0763|匿名|3784.72|F0762|F0762|—|—|—|—|
|F0764|typeTableReady|3788.1|F0060|F0764|—|—|—|—|
|F0765|nearbyCleanType|3789.1–3800|F0060|F0765|F1183 F0764|—|—|—|
|F0766|匿名|3797.40|F0765|F0765|—|—|—|—|

## 附近和背包 · F0767

|编号|名称|位置|父|组|调用|引用|DOM 或标记|宿主与状态|
|---|---|---|---|---|---|---|---|---|
|F0767|nearbyTypeChipsHTML|3801.1–3803|F0060|F0767|F1293|—|—|—|
|F0768|nearbyTypeBarHTML|3804.1–3808|F0060|F0768|F1293 F0736|—|HTML|—|
|F0769|nearbyTypeCacheKeyOf|3809.1–3815|F0060|F0769|F0770|—|—|—|
|F0770|nearbyEnSlug|3816.1–3822|F0060|F0770|—|—|—|—|
|F0771|nearbyPickForm|3823.1–3864|F0060|F0771|F1183|—|—|—|
|F0772|nearbyFetchTypes|3865.1–3912|F0060|F0772|F0769 F0259 F0777|F0776|—|—|
|F0773|fin|3876.3–3882|F0772|F0772|F0764 F0261|—|—|—|
|F0774|viaName|3883.3–3893|F0772|F0772|F1100|—|—|—|
|F0775|匿名|3886.23–3891|F0774|F0772|F0771 F0765 F0773|—|—|—|
|F0776|step|3897.3|F0772|F0772|F0773 F0774|F0776|—|—|
|F0777|viaRepo|3898.3–3910|F0772|F0772|F1034|—|—|—|
|F0778|匿名|3899.51–3909|F0777|F0772|F0770 F1039 F0773 F0765|—|—|—|
|F0779|resolveNearbyTypes|3913.1–3935|F0060|F0779|F0780|—|document · querySelectorAll|—|
|F0780|立即执行|3916.34–3934|F0779|F0779|F0772|—|getAttribute|—|
|F0781|匿名|3921.33–3933|F0780|F0779|F0767 F0804 F0805|—|parentNode · removeChild · innerHTML · closest · classList · style · querySelector|—|
|F0782|nearbySpecialNormKey|3939.1|F0060|F0782|—|—|—|—|
|F0783|nearbySpecialRawGet|3940.1|F0060|F0783|—|—|—|—|
|F0784|nearbySpecialIndex|3941.1|F0060|F0784|F0782|—|—|—|
|F0785|nearbySlugSpecialClass|3943.1–3955|F0060|F0785|F0784 F0783 F0782|—|—|—|
|F0786|nearbySpecialClass|3956.1–3974|F0060|F0786|F0788 F1183 F0787 F0770 F0629 F0627 F0784 F0783 F0782 F0785|F1183|—|—|
|F0787|add|3959.3|F0786|F0786|—|—|—|—|
|F0788|addCn|3960.3|F0786|F0786|F0803 F0787|—|—|—|
|F0789|ensureNearbySpecial|3975.1|F0060|F0789|F0096|—|—|—|
|F0790|匿名|3975.156|F0789|F0789|—|—|—|—|
|F0791|匿名|3975.202|F0789|F0789|F0258 F0827 F0847|—|pageOverlay · classList · querySelector|—|
|F0792|匿名|3975.793|F0789|F0789|—|—|—|—|
|F0793|nearbyTruthy|3976.1|F0060|F0793|—|—|—|—|
|F0794|nearbyList|3977.1|F0060|F0794|—|—|—|—|
|F0795|匿名|3977.78|F0794|F0794|—|—|—|—|
|F0796|匿名|3977.189|F0794|F0794|—|—|—|—|
|F0797|匿名|3977.259|F0794|F0794|—|—|—|—|
|F0798|nearbyNormalizeEntry|3978.1|F0060|F0798|F0794 F0793|—|—|—|
|F0799|匿名|3978.253|F0798|F0798|—|—|—|—|
|F0800|匿名|3978.367|F0798|F0798|—|—|—|—|
|F0801|匿名|3978.644|F0798|F0798|F0794|—|—|—|
|F0802|匿名|3978.678|F0801|F0798|—|—|—|—|
|F0803|nearbyNormName|3979.1|F0060|F0803|F0719|F0719|—|—|
|F0804|nearbyTypeColor|3980.1|F0060|F0804|—|—|—|—|
|F0805|nearbyHexToRgba|3981.1|F0060|F0805|—|—|—|—|
|F0806|nearbyAllText|3982.1|F0060|F0806|F0798|—|—|—|
|F0807|nearbyCategoryMeta|3983.1|F0060|F0807|F0798 F0803 F0806 F0786 F0769 F0804 F0805|—|—|—|
|F0808|nearbyCardPriority|3984.1|F0060|F0808|F0807|—|—|—|
|F0809|nearbySortedKeys|3985.1|F0060|F0809|—|—|—|—|
|F0810|匿名|3985.64|F0809|F0809|F0808|—|—|—|
|F0811|匿名|3985.132|F0809|F0809|—|—|—|—|
|F0812|匿名|3985.176|F0809|F0809|—|—|—|—|
|F0813|nearbyMarkHTML|3986.1|F0060|F0813|F0736|—|HTML|—|
|F0814|nearbyPillHTML|3987.1|F0060|F0814|F0736|—|HTML|—|
|F0815|nearbyNameIconsHTML|3988.1|F0060|F0815|F0094|—|HTML|—|
|F0816|nearbyPillsHTML|3989.1|F0060|F0816|F0814|—|—|—|
|F0817|nearbyCellClasses|3990.1|F0060|F0817|—|—|—|—|
|F0818|nearbyCellStyle|3991.1|F0060|F0818|—|—|—|—|
|F0819|nearbyCardHTML|3992.1|F0060|F0819|F0807 F0608 F0736 F0817 F0735 F0716 F0818 F0815 F0816 F0768|—|HTML|—|
|F0820|nearbyDiagnostics|3993.1|F0060|F0820|—|—|—|stat_data|
|F0821|匿名|3993.90|F0820|F0820|F0807|—|—|—|
|F0822|nearbyHTML|3994.1|F0060|F0822|F0809 F0754|—|HTML|stat_data|
|F0823|匿名|3994.210|F0822|F0822|F0819|—|—|—|
|F0824|匿名|3994.301|F0822|F0822|F0807|—|—|—|
|F0825|nearbyPageHTML|3995.1|F0060|F0825|F0809|—|HTML|stat_data|
|F0826|匿名|3995.226|F0825|F0825|F0819|—|—|—|
|F0827|openNearbyPage|3996.1|F0060|F0827|F1672 F0825 F1575 F0619 F0779 F0223|—|innerHTML · pageOverlay · HTML · classList|—|
|F0828|匿名|4008.31|F0060|F0828|—|—|—|—|
|F0829|ensureItemCategories|4011.1|F0060|F0829|F0096|—|—|—|
|F0830|匿名|4011.140|F0829|F0829|—|—|—|—|
|F0831|匿名|4011.186|F0829|F0829|F0836|—|—|—|
|F0832|匿名|4011.496|F0829|F0829|—|—|—|—|
|F0833|bagCatIconURL|4012.1|F0060|F0833|F0094|—|—|—|
|F0834|bagCatIcon|4013.1|F0060|F0834|F0736 F0833|—|HTML|—|
|F0835|itemCategoryOf|4014.1|F0060|F0835|F0589|—|—|—|
|F0836|refreshBagLists|4015.1|F0060|F0836|F0841 F1268|—|querySelectorAll · document · innerHTML · pageOverlay · getElementById|—|
|F0837|bagCategories|4016.1|F0060|F0837|—|—|—|stat_data|
|F0838|匿名|4016.48|F0837|F0837|—|—|—|—|
|F0839|匿名|4016.179|F0837|F0837|F0835|—|—|—|
|F0840|匿名|4016.314|F0839|F0837|—|—|—|—|
|F0841|bagItemsHTML|4020.1–4021|F0060|F0841|F0837|—|HTML|—|
|F0842|匿名|4020.68|F0841|F0841|—|—|—|—|
|F0843|匿名|4020.204–4021|F0841|F0841|F1214 F0736 F0599 F0595 F1245 F0596|—|HTML|—|
|F0844|bagHTML|4022.1|F0060|F0844|F0837 F0754 F0841|—|HTML|—|
|F0845|匿名|4022.49|F0844|F0844|F0736 F0834|—|HTML|—|

## 地图 · F0846

|编号|名称|位置|父|组|调用|引用|DOM 或标记|宿主与状态|
|---|---|---|---|---|---|---|---|---|
|F0846|resolveMapImgUrl|4027.1|F0060|F0846|F0094|—|—|—|
|F0847|refreshOpenMapPageIfNeeded|4028.1|F0060|F0847|F0882 F0892 F1575 F1762|—|pageOverlay · classList · querySelector · innerHTML|stat_data|
|F0848|匿名|4028.286|F0847|F0847|—|—|—|—|
|F0849|ensureMapLocations|4029.1|F0060|F0849|F0096|—|—|—|
|F0850|匿名|4029.151|F0849|F0849|—|—|—|—|
|F0851|匿名|4029.197|F0849|F0849|F0249 F0258 F0847|—|—|—|
|F0852|匿名|4029.339|F0851|F0849|F0846|—|—|—|
|F0853|匿名|4029.509|F0852|F0849|F0846|—|—|—|
|F0854|匿名|4029.820|F0849|F0849|—|—|—|—|
|F0855|mapImgSrc|4032.1|F0060|F0855|—|—|—|—|
|F0856|mapImgErr|4033.1|F0060|F0856|F0095|—|getAttribute · hasAttribute · style · setAttribute|—|
|F0857|立即执行|4035.2–4043|F0060|F0857|—|—|—|indexedDB · WIN · window|
|F0858|onerror|4040.29|F0857|F0857|—|—|—|—|
|F0859|onsuccess|4041.18|F0857|F0857|F0086|—|—|—|
|F0860|saveMapFilter|4049.1|F0060|F0860|—|—|—|localStorage|
|F0861|updateMapLabels|4054.1–4074|F0060|F0861|—|—|querySelector · offsetWidth · clientWidth · offsetHeight · querySelectorAll · getAttribute · style|—|
|F0862|mapHasOwnSpots|4075.1–4078|F0060|F0862|—|—|—|—|
|F0863|mapOwnSpots|4079.1–4095|F0060|F0863|—|—|—|—|
|F0864|mapAllSpots|4096.1–4116|F0060|F0864|F0863|—|—|—|
|F0865|cnNumToInt|4118.1–4135|F0060|F0865|—|—|—|—|
|F0866|cnNumNormalize|4136.1–4139|F0060|F0866|—|—|—|—|
|F0867|匿名|4138.43|F0866|F0866|F0865|—|—|—|
|F0868|normLoc|4140.1|F0060|F0868|F0866 F1183|—|—|—|
|F0869|normLocParts|4141.1–4149|F0060|F0869|F0868|—|—|—|
|F0870|spotMatchMeta|4150.1–4175|F0060|F0870|F0869|—|—|—|
|F0871|locSegments|4176.1–4187|F0060|F0871|F0868|—|—|—|
|F0872|segMatchesMeta|4188.1–4202|F0060|F0872|—|—|—|—|
|F0873|mapOwnsRegion|4203.1–4217|F0060|F0873|F0868 F0870|—|—|—|
|F0874|locNameHit|4219.1–4231|F0060|F0874|—|—|—|—|
|F0875|makeIslandHubSpot|4232.1–4234|F0060|F0875|—|—|—|—|
|F0876|findSpot|4235.1–4351|F0060|F0876|F0868 F0864 F0875 F0874 F0871 F0872|—|—|—|
|F0877|匿名|4240.25|F0876|F0876|F0870|—|—|—|
|F0878|匿名|4242.28|F0876|F0876|F0870|—|—|—|
|F0879|匿名|4243.33|F0876|F0876|—|—|—|—|
|F0880|resolveParentMapName|4352.1–4359|F0060|F0880|F0873|—|—|—|
|F0881|匿名|4354.16|F0880|F0880|—|—|—|—|
|F0882|regionOfLocation|4360.1–4446|F0060|F0882|F1076 F0880 F0868 F0871 F0873 F0864 F0870 F0874|—|—|—|
|F0883|mapSpotLabelsHTML|4447.1–4452|F0060|F0883|—|—|—|—|
|F0884|匿名|4448.18–4451|F0883|F0883|F0868 F0736|—|HTML|—|
|F0885|mapControlsHTML|4453.1–4462|F0060|F0885|—|—|HTML|—|
|F0886|mapToolbarHTML|4463.1–4465|F0060|F0886|—|—|HTML|—|
|F0887|mapManualControlsHTML|4466.1–4480|F0060|F0887|—|—|HTML|—|
|F0888|mapViewerFrameHTML|4481.1–4483|F0060|F0888|F0887|—|HTML|—|
|F0889|mapIslandLabelsHTML|4484.1–4495|F0060|F0889|—|—|—|—|
|F0890|匿名|4486.22–4494|F0889|F0889|F0736|—|HTML|—|
|F0891|mapWrapHTML|4496.1–4516|F0060|F0891|F0863 F0868 F0883 F0736 F0855 F0888|—|HTML|—|
|F0892|mapHTML|4517.1–4587|F0060|F0892|F0882 F0873 F0876 F0736 F0886 F0885 F0891 F0862 F0889 F0888 F0855 F0868|—|HTML|stat_data|
|F0893|匿名|4519.17|F0892|F0892|—|—|—|—|
|F0894|匿名|4520.21|F0892|F0892|—|—|—|—|
|F0895|匿名|4524.21|F0892|F0892|F0736|—|HTML|—|
|F0896|bindMapViewer|4588.1–4734|F0060|F0896|F0913|F0905 F0906 F0907 F0910 F0901 F0900 F0902 F0917|querySelector · addEventListener · ResizeObserver · closest · removeEventListener|WIN · hudScope · window|
|F0897|computeFit|4594.3–4601|F0896|F0896|—|—|clientWidth · clientHeight · offsetWidth · offsetHeight|—|
|F0898|apply|4602.3–4610|F0896|F0896|F0861|—|clientWidth · clientHeight · offsetWidth · offsetHeight · style|—|
|F0899|zoomAt|4611.3–4619|F0896|F0896|F0898|—|clientWidth · clientHeight|—|
|F0900|zoomBy|4620.3|F0896|F0896|F0899|—|clientWidth · clientHeight|—|
|F0901|panBy|4621.3|F0896|F0896|F0898|—|—|—|
|F0902|resetView|4622.3|F0896|F0896|F0898|—|—|—|
|F0903|npts|4624.3|F0896|F0896|—|—|—|—|
|F0904|dist|4625.3|F0896|F0896|—|—|—|—|
|F0905|pointerDown|4626.3–4632|F0896|F0896|F0903 F0904|—|classList|—|
|F0906|pointerMove|4633.3–4647|F0896|F0896|F0903 F0898 F0904|—|getBoundingClientRect|—|
|F0907|rel|4648.3–4652|F0896|F0896|F0903|—|classList|—|
|F0908|匿名|4661.40–4666|F0896|F0896|F0904|—|classList|—|
|F0909|匿名|4667.39–4676|F0896|F0896|F0898 F0904|—|getBoundingClientRect|—|
|F0910|touchEnd|4677.5|F0896|F0896|—|—|classList|—|
|F0911|匿名|4680.33–4684|F0896|F0896|F0899|—|getBoundingClientRect|—|
|F0912|匿名|4685.36|F0896|F0896|F0902|—|—|—|
|F0913|fitMap|4688.3–4713|F0896|F0896|F1760 F0897 F0898|—|closest · getBoundingClientRect · querySelector · offsetHeight · style|—|
|F0914|refit|4714.65|F0896|F0896|F0913|—|—|—|
|F0915|getState|4714.113|F0896|F0896|—|—|—|—|
|F0916|匿名|4715.106|F0896|F0896|F0913|—|—|—|
|F0917|_scheduleFit|4718.3|F0896|F0896|—|—|—|hudScope|
|F0918|匿名|4718.69|F0917|F0896|F1762 F0913|—|—|—|
|F0919|匿名|4722.136|F0896|F0896|—|—|—|—|
|F0920|匿名|4727.22|F0896|F0896|—|F0917|removeEventListener|WIN|
|F0921|匿名|4732.164|F0896|F0896|—|F0917|removeEventListener|—|

## 关系、世界与战场 · F0922

|编号|名称|位置|父|组|调用|引用|DOM 或标记|宿主与状态|
|---|---|---|---|---|---|---|---|---|
|F0922|foldHTML|4737.57|F0060|F0922|—|—|HTML|—|
|F0923|bagPlainHTML|4737.328|F0060|F0923|F0837 F0841|—|HTML|—|
|F0924|匿名|4737.381|F0923|F0923|F0736 F0834|—|HTML|—|
|F0925|relPlainHTML|4737.682|F0060|F0925|—|—|HTML|stat_data|
|F0926|匿名|4737.879|F0925|F0925|F0735 F0951 F0736|—|HTML|—|
|F0927|quickHTML|4738.1|F0060|F0927|F0094|—|HTML|—|
|F0928|匿名|4738.381|F0927|F0927|F1388 F0736|—|HTML|—|
|F0929|homeFoldHTML|4738.763|F0060|F0929|F0922 F0094|F0923 F0925|HTML|—|
|F0930|boxHTML|4738.1147|F0060|F0930|F0754|—|HTML|stat_data|
|F0931|匿名|4738.1642|F0930|F0930|F0736|—|HTML|—|
|F0932|匿名|4738.1867|F0930|F0930|—|—|—|—|
|F0933|匿名|4738.1931|F0930|F0930|—|—|—|—|
|F0934|匿名|4738.2015|F0930|F0930|F0608 F0736 F0716|—|HTML|—|
|F0935|tasksHTML|4740.1|F0060|F0935|F0697 F0736 F0755|—|HTML|stat_data|
|F0936|worldHTML|4741.1|F0060|F0936|F0697 F0937|—|HTML|stat_data|
|F0937|ln|4741.55|F0936|F0936|F0736|—|HTML|—|
|F0938|relHTML|4742.1|F0060|F0938|F0754|—|HTML|stat_data|
|F0939|匿名|4742.170|F0938|F0938|F0735 F0951 F0736|—|HTML|—|
|F0940|relPortraitUrl|4743.1|F0060|F0940|F0947 F0094|—|—|—|
|F0941|showRelPortrait|4744.1|F0060|F0941|F0947 F1018 F0949 F0222 F0736 F0940 F0095 F0223|—|HTML · innerHTML · overlay · classList|—|
|F0942|ensurePortraits|4746.1–4766|F0060|F0942|F0096|—|—|—|
|F0943|done|4750.3–4756|F0942|F0942|F0952|—|—|—|
|F0944|匿名|4758.11|F0942|F0942|—|—|—|—|
|F0945|匿名|4759.11–4764|F0942|F0942|F1183 F0943|—|—|—|
|F0946|匿名|4765.12|F0942|F0942|F0943|—|—|—|
|F0947|relNormName|4767.1–4771|F0060|F0947|F1183|—|—|—|
|F0948|relUserMap|4772.1–4774|F0060|F0948|—|—|—|localStorage · WIN|
|F0949|relUserPortrait|4775.1–4779|F0060|F0949|F0947 F0948|—|—|—|
|F0950|relSetUserPortrait|4780.1–4786|F0060|F0950|F0947 F0948|—|—|localStorage · WIN|
|F0951|relHasPortrait|4787.1–4791|F0060|F0951|F0949 F0947|—|—|—|
|F0952|refreshRelViews|4792.1–4795|F0060|F0952|F0929 F1268 F0223 F0938|—|querySelector · document · innerHTML · pageOverlay · classList|—|
|F0953|relSettingsUpload|4796.1–4807|F0060|F0953|—|—|getElementById · document · createElement · style · appendChild · body · addEventListener · setAttribute · click|—|
|F0954|匿名|4802.35|F0953|F0953|F0955|—|—|—|
|F0955|relSettingsFileChange|4808.1–4820|F0060|F0955|F1676 F0193|—|getAttribute|—|
|F0956|匿名|4814.35–4819|F0955|F0955|F0950 F1676 F0960 F0952|—|—|—|
|F0957|匿名|4819.12|F0955|F0955|F0088 F1676|—|—|—|
|F0958|relSettingsUrl|4821.1–4830|F0060|F0958|F0949 F0950 F0960 F0952|—|—|WIN|
|F0959|relSettingsClear|4831.1–4836|F0060|F0959|F0950 F1676 F0960 F0952|—|—|—|
|F0960|openRelSettings|4837.1–4850|F0060|F0960|F1676 F1018|—|innerHTML · overlay · HTML · classList|stat_data|
|F0961|匿名|4842.19–4847|F0960|F0960|F0949 F0947 F0736|—|HTML|—|
|F0962|deleteRel|4851.1–4861|F0060|F0962|F1676 F1571 F1743 F1764 F1673|—|overlay · classList|stat_data|
|F0963|匿名|4856.43|F0962|F0962|—|—|—|stat_data|
|F0964|deleteRelAsk|4862.1–4864|F0060|F0964|F1677|—|—|—|
|F0965|匿名|4863.60|F0964|F0964|F0962|—|—|—|
|F0966|openRelDelete|4865.1–4875|F0060|F0966|F1676 F1018|—|innerHTML · overlay · HTML · classList|stat_data|
|F0967|匿名|4870.19–4872|F0966|F0966|F0736|—|HTML|—|
|F0968|rivalsHTML|4876.1|F0060|F0968|F0745 F0755|—|HTML|stat_data|
|F0969|匿名|4876.407|F0968|F0968|F0736|—|HTML|—|
|F0970|breedingHTML|4877.1|F0060|F0970|F0754 F0756 F0736 F0735|—|—|stat_data|
|F0971|abiLinksHTML|4878.1|F0060|F0971|F0736|—|—|—|
|F0972|匿名|4878.122|F0971|F0971|F0736|—|HTML|—|
|F0973|btAbiLink|4878.484|F0060|F0973|F0971|—|—|—|
|F0974|btItemLink|4878.530|F0060|F0974|F0736|—|HTML|—|
|F0975|btNatureLink|4878.679|F0060|F0975|F0736|—|HTML|—|
|F0976|btMoveLinks|4878.832|F0060|F0976|—|—|—|—|
|F0977|匿名|4878.903|F0976|F0976|F0736|—|HTML|—|
|F0978|btCardLine|4878.1051|F0060|F0978|F0976 F0974 F0973 F0989 F0975 F0736|—|HTML|—|
|F0979|匿名|4878.1638|F0978|F0978|—|—|—|—|
|F0980|sideOf|4878.2287|F0060|F0980|—|—|—|—|
|F0981|btCard|4878.2427|F0060|F0981|F0980 F0740 F0992 F0736 F0978 F0741 F0739|—|HTML|—|
|F0982|匿名|4878.3407|F0981|F0981|F0988|—|—|—|
|F0983|匿名|4878.3629|F0981|F0981|F0988|—|—|—|
|F0984|匿名|4878.3864|F0981|F0981|—|—|HTML|—|
|F0985|匿名|4878.4179|F0981|F0981|F0742|—|—|—|
|F0986|匿名|4878.4604|F0981|F0981|F1290 F0988|—|—|—|
|F0987|匿名|4878.4704|F0981|F0981|F1295|—|—|—|
|F0988|btNormType|4878.5370|F0060|F0988|—|—|—|—|
|F0989|btTypeLine|4878.5524|F0060|F0989|F1290 F0988 F0736|—|HTML|—|
|F0990|匿名|4878.5833|F0989|F0989|—|—|—|—|
|F0991|匿名|4878.6068|F0989|F0989|F1295|—|—|—|
|F0992|btKnownTypes|4878.6258|F0060|F0992|F1290 F0988|—|—|—|
|F0993|匿名|4878.6347|F0992|F0992|—|—|—|—|
|F0994|btQueueName|4878.6513|F0060|F0994|F0992 F0740|—|—|—|
|F0995|匿名|4878.6977|F0994|F0994|F0988|—|—|—|
|F0996|btQueueLine|4878.7216|F0060|F0996|F0976 F0989 F0973 F0975 F0974 F0736|—|HTML|—|
|F0997|匿名|4878.7513|F0996|F0996|—|—|—|—|
|F0998|btQueueCard|4878.8160|F0060|F0998|F1289 F0736 F0716 F0741|F0996|HTML|—|
|F0999|匿名|4878.8248|F0998|F0998|F1290 F0988|—|—|—|
|F1000|匿名|4878.8365|F0998|F0998|F1295|—|—|—|
|F1001|btSideHTML|4878.8992–4907|F0060|F1001|F0994 F0736 F0947 F0951|F0998|HTML|—|
|F1002|匿名|4879.44|F1001|F1001|—|—|—|—|
|F1003|匿名|4901.57|F1001|F1001|F0736|—|HTML|—|
|F1004|btSpeedHTML|4909.1–4917|F0060|F1004|—|—|HTML|stat_data|
|F1005|匿名|4912.30–4915|F1004|F1004|F0736|—|HTML|—|
|F1006|battleHTML|4918.1–4928|F0060|F1006|F0697 F1007 F1004|—|HTML|stat_data|
|F1007|ln|4920.3|F1006|F1006|F0736|—|HTML|—|
|F1008|匿名|4921.43|F1006|F1006|F0697|—|—|—|
|F1009|匿名|4924.53|F1006|F1006|F0981|—|—|—|
|F1010|匿名|4925.29|F1006|F1006|F1001|—|—|—|

## 招式和资料库 · F1011

|编号|名称|位置|父|组|调用|引用|DOM 或标记|宿主与状态|
|---|---|---|---|---|---|---|---|---|
|F1011|ivsHTML|4930.1|F0060|F1011|—|—|HTML|—|
|F1012|匿名|4930.115|F1011|F1011|F0736|—|HTML|—|
|F1013|movesHTML|4931.1|F0060|F1013|—|—|HTML|—|
|F1014|匿名|4931.124|F1013|F1013|F0736 F1292 F1306|—|HTML|—|
|F1015|pushBack|4933.1|F0060|F1015|—|—|overlay · innerHTML|—|
|F1016|popBack|4934.1|F0060|F1016|—|—|—|—|
|F1017|restoreBack|4935.1–4943|F0060|F1017|F1112 F1121 F0223|—|overlay · innerHTML · getElementById · document · setAttribute|—|
|F1018|clearBack|4944.1|F0060|F1018|—|—|—|—|
|F1019|cleanText|4945.1–4954|F0060|F1019|—|—|—|—|
|F1020|effectText|4955.1–4973|F0060|F1020|—|—|—|—|
|F1021|renderEffect|4974.1–4995|F0060|F1021|F1020|—|—|—|
|F1022|匿名|4980.157|F1021|F1021|—|—|—|—|
|F1023|descFromWiki|4996.1–5007|F0060|F1023|—|—|—|—|
|F1024|descFromHtml|5008.1–5050|F0060|F1024|—|—|querySelectorAll · textContent · parentElement · className · querySelector|—|
|F1025|effFromHtml|5051.1–5086|F0060|F1025|F1026|—|querySelectorAll · textContent · parentElement · className · querySelector|—|
|F1026|clean|5052.3–5057|F1025|F1025|—|—|querySelectorAll · textContent|—|
|F1027|匿名|5072.45–5076|F1025|F1025|—|—|querySelectorAll|—|
|F1028|匿名|5074.48|F1027|F1025|F1026|—|—|—|
|F1029|parseMove|5087.1–5107|F0060|F1029|F1019 F1030 F1183 F1024 F1025 F1021 F1023|—|DOMParser|—|
|F1030|grab|5089.1|F1029|F1029|—|—|—|—|
|F1031|pkmDbBuildIndex|5111.1–5124|F0060|F1031|F0589 F0590|—|—|—|
|F1032|pkmDexEnFill|5125.1–5146|F0060|F1032|—|—|—|—|
|F1033|pkmDbEnsureFields|5147.1–5157|F0060|F1033|F1031|—|—|—|
|F1034|pkmDbLoad|5158.1–5182|F0060|F1034|F1033 F1032 F0259 F1031 F0096|—|—|—|
|F1035|匿名|5163.77|F1034|F1034|F1033|—|—|—|
|F1036|匿名|5166.11|F1034|F1034|—|—|—|—|
|F1037|匿名|5167.11–5175|F1034|F1034|F1031 F1032 F0261|—|—|—|
|F1038|匿名|5176.12–5181|F1034|F1034|—|—|—|—|
|F1039|pkmDbLookup|5183.1–5191|F0060|F1039|F0589 F0590|—|—|—|
|F1040|pkmDbLookupPrefix|5192.1–5203|F0060|F1040|F0590|—|—|—|
|F1041|pkmDbLookupAll|5204.1–5210|F0060|F1041|—|—|—|—|
|F1042|pkmNoName|5211.1–5219|F0060|F1042|—|—|—|—|
|F1043|moveById|5220.1–5224|F0060|F1043|—|—|—|—|
|F1044|moveNameById|5225.1|F0060|F1044|F1043|—|—|—|
|F1045|formRegionOf|5226.1–5233|F0060|F1045|—|—|—|—|
|F1046|fetchMove|5234.1–5250|F0060|F1046|F0363 F1213 F0259 F1034|—|—|—|
|F1047|匿名|5240.52–5249|F1046|F1046|F1039 F1213 F0261|—|—|—|
|F1048|preloadMoves|5251.1–5265|F0060|F1048|—|—|—|hudScope|
|F1049|匿名|5253.42–5257|F1048|F1048|—|—|—|—|
|F1050|匿名|5259.39–5263|F1048|F1048|F1046|—|—|hudScope|
|F1051|showMoveInfo|5266.1–5287|F0060|F1051|F0736 F1052 F1046|—|innerHTML · subOverlay · HTML · classList|—|
|F1052|rows|5267.3–5278|F1051|F1051|F0736 F1292|—|HTML|—|
|F1053|匿名|5282.18–5286|F1051|F1051|F1052|—|querySelector · document · innerHTML · HTML|—|
|F1054|fetchDex|5289.1–5312|F0060|F1054|F0259 F1034|—|—|—|
|F1055|匿名|5294.49–5311|F1054|F1054|F0261|—|—|—|
|F1056|dexCellSlug|5314.1–5340|F0060|F1056|F1039 F1041 F0639 F0637 F0657 F0631 F0629 F0627 F0626 F0598|—|—|—|
|F1057|dexCellImgUrl|5341.1–5346|F0060|F1057|F1056 F0659|—|—|—|
|F1058|dexThumbGet|5349.1–5352|F0060|F1058|—|—|—|—|
|F1059|dexThumbSet|5353.1–5355|F0060|F1059|—|—|—|—|
|F1060|dexThumbFetch|5356.1–5358|F0060|F1060|—|—|—|—|
|F1061|dexLoadImg|5359.1–5391|F0060|F1061|F0636 F0659 F0095|—|getAttribute · removeAttribute|—|
|F1062|onerror|5386.15–5389|F1061|F1061|—|—|style|—|

## 图鉴、形态与进化 · F1063

|编号|名称|位置|父|组|调用|引用|DOM 或标记|宿主与状态|
|---|---|---|---|---|---|---|---|---|
|F1063|setupDexLazy|5392.1–5412|F0060|F1063|F1061|—|getElementById · document · querySelectorAll · IntersectionObserver|WIN · hudScope|
|F1064|匿名|5403.19–5408|F1063|F1063|F1061|—|—|—|
|F1065|clearDexGrid|5413.1–5423|F0060|F1065|—|—|getElementById · document · querySelectorAll · removeAttribute · innerHTML|—|
|F1066|dexThumbsEnabled|5424.1|F0060|F1066|—|—|—|localStorage|
|F1067|dexThumbsToggle|5425.1–5432|F0060|F1067|F1066 F1085 F1071|—|querySelector · pageOverlay · textContent|localStorage|
|F1068|renderDexGrid|5433.1–5457|F0060|F1068|F1066 F1063|—|getElementById · document · classList · innerHTML · HTML · textContent|—|
|F1069|匿名|5442.16–5454|F1068|F1068|F1376 F0731 F0736 F1057|—|HTML|—|
|F1070|dexApplyFilter|5459.1–5475|F0060|F1070|—|—|getElementById · document · querySelectorAll · classList · getAttribute · style|—|
|F1071|dexSearch|5476.1–5479|F0060|F1071|—|F1070|—|hudScope|
|F1072|ensureRegionalDex|5482.1–5491|F0060|F1072|F0096|—|—|—|
|F1073|匿名|5484.71|F1072|F1072|—|—|—|—|
|F1074|匿名|5484.117–5489|F1072|F1072|F0258|—|—|—|
|F1075|匿名|5489.12|F1072|F1072|—|—|—|—|
|F1076|regionFromLocation|5493.1–5514|F0060|F1076|F1183|—|—|—|
|F1077|fetchRegionalDex|5519.1–5523|F0060|F1077|F1072|—|—|—|
|F1078|匿名|5522.28|F1077|F1077|—|—|—|—|
|F1079|loadDexList|5524.1–5535|F0060|F1079|F1054 F0259 F1077|—|—|—|
|F1080|匿名|5531.25–5534|F1079|F1079|F0261|—|—|—|
|F1081|dexRegionTabsHTML|5536.1–5539|F0060|F1081|—|—|HTML|—|
|F1082|匿名|5538.78|F1081|F1081|F0736|—|HTML|—|
|F1083|dexCountHTML|5540.1–5550|F0060|F1083|F1376|—|HTML|—|
|F1084|匿名|5543.16–5547|F1083|F1083|F1376 F0731|—|—|—|
|F1085|renderDexRegion|5551.1–5568|F0060|F1085|F0722 F0725 F1079|—|getElementById · document · innerHTML · HTML|—|
|F1086|go|5556.3–5562|F1085|F1085|F1068 F1083 F1070|—|getElementById · document · innerHTML|—|
|F1087|匿名|5563.25–5567|F1085|F1085|F1086 F1034|—|—|—|
|F1088|匿名|5566.51|F1087|F1085|F1086|—|—|—|
|F1089|dexFilterHTML|5569.1–5572|F0060|F1089|—|—|HTML|—|
|F1090|匿名|5571.50|F1089|F1089|—|—|HTML|—|
|F1091|pokedexHTML|5573.1–5580|F0060|F1091|F1066 F0754 F1081 F1089|—|HTML|hudScope|
|F1092|匿名|5578.23|F1091|F1091|F1085|—|—|—|
|F1093|parsePkmn|5582.1–5619|F0060|F1093|F1097 F1094 F1183 F1095|—|—|—|
|F1094|g|5587.3|F1093|F1093|—|—|—|—|
|F1095|g0|5588.3|F1093|F1093|—|—|—|—|
|F1096|gs2|5593.1|F1093|F1093|—|—|—|—|
|F1097|statsOf|5594.1|F1093|F1093|F1096|—|—|—|
|F1098|genFileOf|5620.1–5632|F0060|F1098|—|—|—|—|
|F1099|genToPkmAll|5633.1–5665|F0060|F1099|F1045|—|—|—|
|F1100|fetchPokemon|5667.1–5704|F0060|F1100|F0259 F1102|—|—|—|
|F1101|done|5676.3–5682|F1100|F1100|F0261|—|—|—|
|F1102|localLookup|5683.3–5702|F1100|F1100|F0637 F1101 F1034|—|—|—|
|F1103|匿名|5688.51–5701|F1102|F1100|F1039 F1040 F1101 F1098 F1034|—|—|—|
|F1104|匿名|5696.60–5700|F1103|F1100|F1041 F1099 F1101|—|—|—|
|F1105|ensureFormCryMap|5707.1–5719|F0060|F1105|F0096|—|—|—|
|F1106|匿名|5710.11|F1105|F1105|—|—|—|—|
|F1107|匿名|5711.11–5716|F1105|F1105|F1124|F1124|—|—|
|F1108|匿名|5717.12|F1105|F1105|—|—|—|—|
|F1109|pkmCryId|5720.1–5724|F0060|F1109|—|—|—|—|
|F1110|pkmPreviewFallback|5725.1–5757|F0060|F1110|F0095 F0636 F1111 F0094 F0659 F0629 F0627 F0626 F0598|—|getAttribute · style|—|
|F1111|pushU|5732.5–5736|F1110|F1110|F0095|—|—|—|
|F1112|bindPkmSlider|5759.1–5783|F0060|F1112|F1113|F1113|getAttribute · querySelector · addEventListener|—|
|F1113|paint|5765.3–5769|F1112|F1112|—|—|style|—|
|F1114|setFromClientX|5771.3–5776|F1112|F1112|F1119|—|setAttribute|—|
|F1115|匿名|5779.37|F1112|F1112|F1114|—|getBoundingClientRect|—|
|F1116|匿名|5780.37|F1112|F1112|F1114|—|—|—|
|F1117|匿名|5781.35|F1112|F1112|—|—|—|—|
|F1118|匿名|5782.39|F1112|F1112|—|—|—|—|
|F1119|pkmScheduleRender|5785.1–5793|F0060|F1119|—|—|—|—|
|F1120|匿名|5787.37–5792|F1119|F1119|F1122|—|getElementById · document|—|
|F1121|updatePkmStats|5794.1–5796|F0060|F1121|F1119|—|—|—|
|F1122|updatePkmStatsNow|5797.1–5837|F0060|F1122|F1123|—|getElementById · document · textContent · getAttribute · HTML · innerHTML · setAttribute · querySelector|—|
|F1123|range|5809.3–5815|F1122|F1122|—|—|—|—|
|F1124|renderPkmForm|5838.1–5895|F0060|F1124|F1138 F0736 F1293 F1109 F1112 F1121 F1162 F1169|—|getElementById · document · overlay · classList · querySelectorAll · querySelector · textContent · HTML · innerHTML · addEventListener|—|
|F1125|匿名|5856.44|F1124|F1124|F1110|—|—|—|
|F1126|dexStr|5895.2|F0060|F1126|—|—|—|—|
|F1127|md5|5896.1–5933|F0060|F1127|F1135 F1137 F1136|—|—|—|
|F1128|safeAdd|5897.3|F1127|F1127|—|—|—|—|
|F1129|bitRol|5898.3|F1127|F1127|—|—|—|—|
|F1130|md5cmn|5899.3|F1127|F1127|F1128 F1129|—|—|—|
|F1131|md5ff|5900.3|F1127|F1127|F1130|—|—|—|
|F1132|md5gg|5901.3|F1127|F1127|F1130|—|—|—|
|F1133|md5hh|5902.3|F1127|F1127|F1130|—|—|—|
|F1134|md5ii|5903.3|F1127|F1127|F1130|—|—|—|
|F1135|binl2hex|5904.3|F1127|F1127|—|—|—|—|
|F1136|str2binl|5905.3|F1127|F1127|—|—|—|—|
|F1137|coreMD5|5906.3–5931|F1127|F1127|F1131 F1132 F1133 F1134 F1128|—|—|—|
|F1138|pickHomeImg|5933.2–5945|F0060|F1138|F0629 F0627 F0626 F0598 F0094 F0659|—|—|—|
|F1139|loadEvolution|5947.1–5955|F0060|F1139|F0096|—|—|—|
|F1140|匿名|5952.11|F1139|F1139|—|—|—|—|
|F1141|匿名|5953.11|F1139|F1139|—|—|—|—|
|F1142|匿名|5954.12|F1139|F1139|—|—|—|—|
|F1143|loadMoveset|5958.1–5981|F0060|F1143|F0096|—|—|—|
|F1144|fin|5966.3–5970|F1143|F1143|—|—|—|—|
|F1145|匿名|5973.11|F1143|F1143|—|—|—|—|
|F1146|匿名|5974.11|F1143|F1143|F1144|—|—|—|
|F1147|匿名|5975.12–5980|F1143|F1143|F1143 F1144|—|—|—|
|F1148|匿名|5978.33|F1147|F1143|F1144|—|—|—|
|F1149|evoName|5982.1|F0060|F1149|F1042|—|—|—|
|F1150|evoNoMeta|5985.1–6016|F0060|F1150|F0639|—|—|—|
|F1151|evoNameHTML|6017.1–6032|F0060|F1151|F0736 F1149 F1150 F1042 F1152|—|HTML|—|
|F1152|evoFormMeta|6037.1–6131|F0060|F1152|F1156 F1157 F1158 F1153 F0637 F1154|—|—|—|
|F1153|np|6048.3|F1152|F1152|—|—|—|—|
|F1154|en0|6049.3|F1152|F1152|—|—|—|—|
|F1155|segs|6050.3|F1152|F1152|—|—|—|—|
|F1156|imgTok|6052.3–6058|F1152|F1152|—|—|—|—|
|F1157|isPure|6059.3–6063|F1152|F1152|F1154|—|—|—|
|F1158|matchTok|6064.3–6077|F1152|F1152|F1157 F1154 F1155|—|—|—|
|F1159|evoFormHTML|6132.1–6136|F0060|F1159|F1152 F0736|—|HTML|—|
|F1160|evoFormName|6137.1–6153|F0060|F1160|—|—|—|—|
|F1161|evoChainRender|6154.1–6175|F0060|F1161|F1159 F1160 F1149 F1151 F0736|—|HTML|—|
|F1162|renderEvoInto|6176.1–6193|F0060|F1162|F1034|—|getElementById · document · innerHTML · HTML|—|
|F1163|匿名|6182.49–6192|F1162|F1162|F1139|—|—|—|
|F1164|匿名|6184.19–6191|F1163|F1162|F1161|—|getElementById · document · innerHTML · HTML|—|
|F1165|mvRowHead|6194.1–6196|F0060|F1165|—|—|HTML|—|
|F1166|mvRows|6197.1–6215|F0060|F1166|F1165 F1043 F0736 F1293 F1306|—|HTML|—|
|F1167|movesetRender|6216.1–6231|F0060|F1167|F1166|—|HTML|—|
|F1168|匿名|6222.39|F1167|F1167|—|—|—|—|
|F1169|renderMovesInto|6232.1–6249|F0060|F1169|F1143|—|getElementById · document · innerHTML · HTML|—|
|F1170|匿名|6239.32–6248|F1169|F1169|F1034|—|getElementById · document · innerHTML · HTML|—|
|F1171|匿名|6243.54–6247|F1170|F1169|F1167|—|getElementById · document · innerHTML|—|
|F1172|mvTabSwitch|6250.1–6256|F0060|F1172|—|—|getElementById · document · querySelectorAll · classList · getAttribute · style|—|
|F1173|showPokemonInfo|6257.1–6304|F0060|F1173|F1105 F1015 F1018 F0736 F1100|—|innerHTML · overlay · HTML · classList|—|
|F1174|showDex|6266.3–6294|F1173|F1173|F1376 F0727 F0639 F1124|—|getElementById · document · innerHTML · HTML|—|
|F1175|匿名|6272.21–6275|F1174|F1173|F1376 F0734|—|—|—|
|F1176|匿名|6291.57|F1174|F1173|F0736|—|HTML|—|
|F1177|匿名|6295.32–6303|F1173|F1173|F1174 F1100|—|—|—|
|F1178|匿名|6298.38–6302|F1177|F1173|F1174|—|—|—|

## 特性与道具 · F1179

|编号|名称|位置|父|组|调用|引用|DOM 或标记|宿主与状态|
|---|---|---|---|---|---|---|---|---|
|F1179|ensureT2S|6308.1|F0060|F1179|F0096|—|—|—|
|F1180|匿名|6308.109|F1179|F1179|—|—|—|—|
|F1181|匿名|6308.155|F1179|F1179|F0258 F0827 F0847|—|pageOverlay · classList · querySelector|—|
|F1182|匿名|6308.680|F1179|F1179|—|—|—|—|
|F1183|t2s|6309.1|F0060|F1183|—|—|—|—|
|F1184|匿名|6309.86|F1183|F1183|—|—|—|—|
|F1185|parseAbi|6312.1–6327|F0060|F1185|F1186 F1019 F1190|—|DOMParser|—|
|F1186|g|6317.3|F1185|F1185|—|—|—|—|
|F1187|cleanAbiText|6328.1–6344|F0060|F1187|—|—|—|—|
|F1188|匿名|6342.22|F1187|F1187|—|—|—|—|
|F1189|匿名|6342.60|F1187|F1187|—|—|—|—|
|F1190|abiDetailFromHtml|6345.1–6405|F0060|F1190|F1192|—|querySelectorAll · parentElement · className · querySelector|—|
|F1191|stripBad|6346.3–6350|F1190|F1190|—|—|querySelectorAll · parentNode · removeChild|—|
|F1192|nodeText|6351.3–6354|F1190|F1190|F1191|—|textContent|—|
|F1193|ensureAbilityAlias|6407.30|F0060|F1193|F0096|—|—|—|
|F1194|匿名|6407.180|F1193|F1193|—|—|—|—|
|F1195|匿名|6407.226|F1193|F1193|—|—|—|—|
|F1196|匿名|6407.483|F1193|F1193|—|—|—|—|
|F1197|abiCleanName|6408.1|F0060|F1197|—|—|—|—|
|F1198|abiKey|6408.103|F0060|F1198|F1193 F1183 F1197|—|—|—|
|F1199|fetchAbility|6409.1–6424|F0060|F1199|F0363 F1034|—|—|—|
|F1200|匿名|6414.51–6423|F1199|F1199|F1039 F1198 F0261|—|—|—|
|F1201|showAbilityInfo|6425.1–6434|F0060|F1201|F0736 F1199|—|innerHTML · subOverlay · HTML · classList|—|
|F1202|匿名|6428.21–6433|F1201|F1201|F0736|—|getElementById · document · innerHTML · HTML|—|
|F1203|ensureItemAlias|6437.27|F0060|F1203|F0096|—|—|—|
|F1204|匿名|6437.162|F1203|F1203|—|—|—|—|
|F1205|匿名|6437.208|F1203|F1203|—|—|—|—|
|F1206|匿名|6437.465|F1203|F1203|—|—|—|—|
|F1207|itemKey|6437.544|F0060|F1207|F1203|—|—|—|
|F1208|ensureMoveAlias|6439.27|F0060|F1208|F0096|—|—|—|
|F1209|匿名|6439.162|F1208|F1208|—|—|—|—|
|F1210|匿名|6439.208|F1208|F1208|—|—|—|—|
|F1211|匿名|6439.465|F1208|F1208|—|—|—|—|
|F1212|normMidDot|6439.544|F0060|F1212|—|—|—|—|
|F1213|moveKey|6439.650|F0060|F1213|F1208 F1183 F1212|—|—|—|
|F1214|tmMoveName|6440.1–6448|F0060|F1214|—|—|—|—|
|F1215|itemCands|6449.1–6464|F0060|F1215|F1207|—|—|—|
|F1216|匿名|6458.37|F1215|F1215|—|—|—|—|
|F1217|匿名|6460.31|F1215|F1215|—|—|—|—|
|F1218|parseItemList|6466.1–6516|F0060|F1218|F1219|—|—|—|
|F1219|enNorm|6517.1–6529|F0060|F1219|—|—|—|—|
|F1220|itemListMaps|6530.1–6534|F0060|F1220|—|—|—|—|
|F1221|itemPageTitles|6535.1–6543|F0060|F1221|F1183|—|—|—|
|F1222|itemBagIconEn|6544.1–6553|F0060|F1222|—|—|—|stat_data|
|F1223|匿名|6549.63|F1222|F1222|—|—|—|—|
|F1224|itemEnCands|6554.1–6564|F0060|F1224|—|—|—|—|
|F1225|匿名|6561.40|F1224|F1224|—|—|—|—|
|F1226|itemDetailFromHtml|6565.1–6674|F0060|F1226|F1229 F1228|—|querySelectorAll · parentElement · className · querySelector|—|
|F1227|stripBad|6566.3–6600|F1226|F1226|—|—|querySelectorAll · parentNode · removeChild · closest · textContent|—|
|F1228|nodeText|6601.3–6604|F1226|F1226|F1227|—|textContent|—|
|F1229|hLvl|6605.3|F1226|F1226|—|—|—|—|
|F1230|itemWikiLineClean|6675.1–6687|F0060|F1230|—|—|—|—|
|F1231|itemDetailFromWiki|6688.1–6772|F0060|F1231|F1232 F1230 F1233|—|—|—|
|F1232|flushRow|6710.3–6713|F1231|F1231|—|—|—|—|
|F1233|wikiCell|6714.3–6722|F1231|F1231|F1230|—|—|—|
|F1234|parseItemDetail|6773.1–6780|F0060|F1234|F1226 F1231|—|DOMParser|—|
|F1235|itemIntroFromHtml|6781.1–6790|F0060|F1235|—|—|querySelectorAll · textContent|—|
|F1236|parseItemPage|6791.1–6817|F0060|F1236|F1235 F1019|—|DOMParser · querySelectorAll · textContent|—|
|F1237|fetchItem|6818.1–6837|F0060|F1237|F0363 F1034|—|—|—|
|F1238|匿名|6824.52–6836|F1237|F1237|F1039 F1207 F0593 F0261|—|—|—|
|F1239|loadPhoneCases|6839.1–6847|F0060|F1239|F0096|—|—|—|
|F1240|匿名|6841.69|F1239|F1239|—|—|—|—|
|F1241|匿名|6841.118–6845|F1239|F1239|—|—|—|—|
|F1242|匿名|6845.12|F1239|F1239|—|—|—|—|
|F1243|phoneCaseIconURL|6848.1–6854|F0060|F1243|F0094|—|—|—|
|F1244|phoneCurrentIconURL|6855.1–6860|F0060|F1244|F1243 F0596 F0094|—|—|stat_data|
|F1245|bagPhoneIcon|6861.1–6867|F0060|F1245|F1243|—|—|stat_data|
|F1246|openPhoneCasePicker|6868.1–6882|F0060|F1246|F1239|—|—|—|
|F1247|匿名|6869.25–6881|F1246|F1246|F1676 F0736 F0596 F0094 F1018|—|HTML · innerHTML · overlay · classList|stat_data|
|F1248|匿名|6874.21–6877|F1247|F1246|F0736 F1243|—|HTML|—|
|F1249|openBagRecatPicker|6883.1–6894|F0060|F1249|F0835 F1018 F0736|—|innerHTML · overlay · HTML · classList|stat_data|
|F1250|匿名|6887.25–6890|F1249|F1249|F0736 F0833|—|HTML|—|
|F1251|pickBagCat|6895.1–6911|F0060|F1251|F1676 F0251|F1252|—|stat_data|
|F1252|done|6901.12–6909|F1251|F1251|F1018 F0841 F1268 F0258|—|classList · overlay · pageOverlay · querySelector · innerHTML|—|
|F1253|pickPhoneCase|6912.1–6928|F0060|F1253|F0251|F1254|—|stat_data|
|F1254|done|6918.12–6926|F1253|F1253|F1018 F0841 F1268 F0258|—|classList · overlay · pageOverlay · querySelector · innerHTML|—|
|F1255|showItemInfo|6929.1–6945|F0060|F1255|F1015 F1018 F0736 F1237|—|subOverlay · overlay · innerHTML · HTML · classList|—|
|F1256|匿名|6937.25–6944|F1255|F1255|F0736 F1244|—|getElementById · document · innerHTML · HTML|—|
|F1257|itemCleanTarget|6946.1–6955|F0060|F1257|—|—|—|—|
|F1258|itemEnOf|6957.1–6967|F0060|F1258|F1034|—|—|—|
|F1259|匿名|6961.52–6966|F1258|F1258|F1039 F1207|—|—|—|
|F1260|fetchItemSprite|6968.1–6972|F0060|F1260|F1258|—|—|—|
|F1261|匿名|6971.17|F1260|F1260|F1262|—|—|—|
|F1262|_fetchItemSprite|6973.1–6985|F0060|F1262|F0259 F0363 F0209 F0596 F0594 F0593|—|—|—|
|F1263|匿名|6979.72|F1262|F1262|—|—|—|—|
|F1264|itemEnSlugIndex|6987.1–7004|F0060|F1264|F0591 F0592|—|—|—|
|F1265|itemLookupByIcon|7005.1–7019|F0060|F1265|F1264 F0591 F0592 F1039 F0595|—|—|—|
|F1266|resolveBagItemClick|7020.1–7068|F0060|F1266|F0363 F1034|—|querySelectorAll · document · getAttribute · setAttribute · style · classList · removeAttribute|—|
|F1267|匿名|7042.52–7067|F1266|F1266|F1039 F1207 F1265|—|getAttribute · setAttribute · style · classList · removeAttribute|—|
|F1268|resolveItemImgs|7069.1–7104|F0060|F1268|F1269 F1272 F1266|—|querySelectorAll · document|—|
|F1269|立即执行|7072.6–7085|F1268|F1268|F1260|—|getAttribute|—|
|F1270|匿名|7075.31–7084|F1269|F1268|—|—|createElement · document · className · getAttribute · parentNode|—|
|F1271|onerror|7081.23|F1270|F1268|—|—|createElement · document · className · textContent · parentNode|—|
|F1272|立即执行|7089.6–7101|F1268|F1268|F1046|—|getAttribute|—|
|F1273|匿名|7091.22–7100|F1272|F1268|F1291 F0599|—|createElement · document · className · parentNode|—|
|F1274|onerror|7097.23|F1273|F1268|—|—|createElement · document · className · textContent · parentNode|—|
|F1275|ensureTypeData|7108.1–7132|F0060|F1275|F0096|—|—|—|
|F1276|匿名|7110.61|F1275|F1275|—|—|—|—|
|F1277|匿名|7110.107–7130|F1275|F1275|F0258|—|—|—|
|F1278|匿名|7130.12|F1275|F1275|—|—|—|—|
|F1279|typeMul|7133.1–7143|F0060|F1279|—|—|—|—|

## 属性、搭档与详情 · F1280

|编号|名称|位置|父|组|调用|引用|DOM 或标记|宿主与状态|
|---|---|---|---|---|---|---|---|---|
|F1280|typeChartCalc|7144.1–7181|F0060|F1280|F1279 F1281|—|getElementById · document · innerHTML · HTML|—|
|F1281|row|7169.3–7172|F1280|F1280|—|—|HTML|—|
|F1282|匿名|7171.231|F1281|F1280|F1293|—|—|—|
|F1283|typeChartCalcAtk|7182.1–7206|F0060|F1283|F1279 F1284|—|getElementById · document · innerHTML · HTML|—|
|F1284|row|7196.3–7199|F1283|F1283|—|—|HTML|—|
|F1285|匿名|7198.231|F1284|F1283|F1293|—|—|—|
|F1286|typeChartSwitchMode|7207.1–7215|F0060|F1286|F1283 F1280|—|getElementById · document · querySelectorAll · classList · getAttribute · style|—|
|F1287|typeChartHTML|7216.1–7230|F0060|F1287|F0094 F0755|—|HTML|—|
|F1288|匿名|7217.56|F1287|F1287|—|—|HTML|—|
|F1289|typeColor|7231.1|F0060|F1289|F1183|—|—|—|
|F1290|typeLabel|7232.1|F0060|F1290|F1183|—|—|—|
|F1291|typeSlug|7233.1–7240|F0060|F1291|F1183|—|—|—|
|F1292|typeIconImg|7241.1–7245|F0060|F1292|F1291 F0736 F0094|—|HTML|—|
|F1293|typeChipHTML|7246.1|F0060|F1293|F1289 F1292 F0736 F1290|—|HTML|—|
|F1294|typesHTML|7247.1|F0060|F1294|F1293|—|HTML|—|
|F1295|typeWeakChipHTML|7248.1|F0060|F1295|F1289 F0736 F1292 F1290|—|HTML|—|
|F1296|detailTypesHTML|7249.1|F0060|F1296|F1290 F1295|—|HTML|—|
|F1297|showTypeWeakness|7250.1–7283|F0060|F1297|F1279 F1300 F0736|—|HTML · innerHTML · subOverlay · classList|—|
|F1298|匿名|7251.51|F1297|F1297|F1290|—|—|—|
|F1299|匿名|7251.93|F1297|F1297|—|—|—|—|
|F1300|row|7270.3–7273|F1297|F1297|—|—|HTML|—|
|F1301|匿名|7272.231|F1300|F1297|F1293|—|—|—|
|F1302|genderText|7284.1|F0060|F1302|—|—|—|—|
|F1303|movesArr|7285.1–7291|F0060|F1303|—|—|—|—|
|F1304|匿名|7287.40–7290|F1303|F1303|—|—|—|—|
|F1305|匿名|7290.13|F1303|F1303|—|—|—|—|
|F1306|moveCatIcon|7292.1|F0060|F1306|F0094 F0736|—|HTML|—|
|F1307|moveGridItemHTML|7293.1–7299|F0060|F1307|F1290 F1289 F1292 F0736|—|HTML|—|
|F1308|moveCellHTML|7300.1–7305|F0060|F1308|F1289 F0736 F1292 F1290 F1306|—|HTML|—|
|F1309|moveGridHTML|7306.1–7315|F0060|F1309|F1303 F0736|F1307|HTML|—|
|F1310|showAllMoves|7316.1–7320|F0060|F1310|F1303|F1307|innerHTML · subOverlay · HTML · classList|—|
|F1311|resolveMoveTypes|7321.1|F0060|F1311|F1312|—|querySelectorAll · document|—|
|F1312|立即执行|7321.136|F1311|F1311|F1046|—|getAttribute|—|
|F1313|匿名|7321.218|F1312|F1311|F1290 F1289 F1292 F0736|—|setAttribute · querySelector · createElement · document · className · firstChild · style · innerHTML|—|
|F1314|toggleDtPage|7322.1|F0060|F1314|—|—|querySelector · document · classList · textContent|—|
|F1315|ensureNatures|7325.1|F0060|F1315|F0096|—|—|—|
|F1316|匿名|7325.125|F1315|F1315|—|—|—|—|
|F1317|匿名|7325.171|F1315|F1315|—|—|—|—|
|F1318|匿名|7325.623|F1315|F1315|—|—|—|—|
|F1319|natureLookup|7326.1|F0060|F1319|F1183|—|—|—|
|F1320|natureEffectText|7327.1–7332|F0060|F1320|F1319|—|—|—|
|F1321|showNatureInfo|7333.1–7344|F0060|F1321|F0736 F1322 F1315|F1322|—|—|
|F1322|render|7335.14–7341|F1321|F1321|F1319 F0736 F1320|—|HTML · innerHTML · subOverlay · classList|—|
|F1323|ptLabelOf|7347.1|F0060|F1323|—|—|—|—|
|F1324|pkmPartnerTier|7348.1|F0060|F1324|F0735|—|—|—|
|F1325|pkmPartnerBonus|7349.1|F0060|F1325|F0735|—|—|—|
|F1326|ptSplitRaw|7350.1|F0060|F1326|—|—|—|—|
|F1327|ptDirOf|7351.1|F0060|F1327|F1326|—|—|—|
|F1328|ptStatsOf|7352.1|F0060|F1328|F1326|—|—|—|
|F1329|ptHasStats|7353.1|F0060|F1329|F1328|—|—|—|
|F1330|ptJoin|7354.1|F0060|F1330|—|—|—|—|
|F1331|ptNormDirKey|7355.1–7365|F0060|F1331|—|—|—|—|
|F1332|ptDirNames|7366.1–7374|F0060|F1332|F1327|—|—|—|
|F1333|匿名|7369.38–7372|F1332|F1332|F1331|—|—|—|
|F1334|pkmIsPartnerName|7375.1|F0060|F1334|—|—|—|—|
|F1335|pkmPartnerEligible|7376.1|F0060|F1335|F1334 F1329|—|—|—|
|F1336|pkmStatSum|7377.1|F0060|F1336|F0735|—|—|—|
|F1337|pkmPartnerParse|7378.1–7386|F0060|F1337|F1328 F0735|—|—|—|
|F1338|pkmPartnerObjOf|7387.1–7392|F0060|F1338|—|—|getAttribute|stat_data|
|F1339|pkmPartnerAutoZero|7395.1–7398|F0060|F1339|—|—|—|—|
|F1340|pkmPartnerFitStr|7399.1|F0060|F1340|F0735|—|—|—|
|F1341|pkmPartnerFit|7400.1–7407|F0060|F1341|F1336|—|—|—|
|F1342|pkmPartnerInputClamp|7408.1–7420|F0060|F1342|F1365 F0735|—|closest · getAttribute · querySelectorAll|—|
|F1343|pkmPartnerInfo|7421.1–7430|F0060|F1343|F0735 F1324 F1325 F1336 F1337|—|—|stat_data|
|F1344|pkmPartnerStats|7431.1–7480|F0060|F1344|F0274 F0268 F1336 F1349|—|—|—|
|F1345|isTempForm|7443.3–7447|F1344|F1344|—|—|—|—|
|F1346|pickStats|7448.3–7467|F1344|F1344|F0637 F0639 F1348 F1347|—|—|—|
|F1347|isBaseF|7453.7|F1346|F1344|—|—|—|—|
|F1348|okForm|7454.7|F1346|F1344|F1345 F1336|—|—|—|
|F1349|query|7468.3–7475|F1344|F1344|F1034|—|—|—|
|F1350|匿名|7469.51–7474|F1349|F1344|F0637 F1039 F1040 F1100|—|—|—|
|F1351|匿名|7473.25|F1350|F1344|F1346|—|—|—|
|F1352|匿名|7476.14–7479|F1344|F1344|F1349|—|—|—|
|F1353|partnerRowHTML|7481.1–7488|F0060|F1353|F1332 F1329 F1337 F0735 F1323 F1334|—|HTML|—|
|F1354|匿名|7486.30|F1353|F1353|F0736|—|HTML|—|
|F1355|evoRowHTML|7489.1–7493|F0060|F1355|—|—|HTML|—|
|F1356|pkmObjOfCard|7494.1–7498|F0060|F1356|—|—|—|stat_data|
|F1357|pkmPartnerBlockHTML|7499.1–7501|F0060|F1357|—|—|HTML|—|
|F1358|pkmPartnerOpen|7503.1–7519|F0060|F1358|F1018 F0736 F0716 F1344|—|overlay · innerHTML · HTML · classList|—|
|F1359|匿名|7511.43–7518|F1358|F1358|F1338 F1339 F1343 F1360|—|overlay · classList · querySelector|—|
|F1360|pkmPartnerDraw|7520.1–7562|F0060|F1360|F1343 F1332 F1329 F1323 F1337 F0735 F1334|—|setAttribute · HTML · innerHTML · querySelectorAll · addEventListener · querySelector|—|
|F1361|匿名|7524.33|F1360|F1360|—|—|—|—|
|F1362|匿名|7525.35|F1360|F1360|—|—|—|—|
|F1363|匿名|7549.66–7559|F1360|F1360|—|—|getAttribute · setAttribute · querySelectorAll|—|
|F1364|匿名|7561.37|F1360|F1360|F1366|—|—|—|
|F1365|pkmPartnerRecalc|7563.1–7571|F0060|F1365|F0735|—|getAttribute · querySelectorAll · querySelector · textContent · style|—|
|F1366|pkmPartnerSave|7572.1–7582|F0060|F1366|F1338 F0312 F1330 F1328 F0251 F1367|F1367|getAttribute|—|
|F1367|done|7579.12|F1366|F1366|F1368|—|—|—|
|F1368|pkmPartnerBackDetail|7583.1–7592|F0060|F1368|F1370 F0619 F1311 F1268 F0223 F1369 F1018 F0258|—|overlay · innerHTML · classList|—|
|F1369|pkmPartnerDotsRefresh|7593.1–7599|F0060|F1369|—|—|document · querySelectorAll · style|—|
|F1370|detailHTML|7600.1–7610|F0060|F1370|F0738 F0608 F0736 F0716 F0094 F1335 F0718 F1309 F1296 F1355 F0971 F0742 F1353 F1011 F1357|—|HTML|—|
|F1371|actionHTML|7612.1|F0060|F1371|F0807 F0608 F0816 F0768 F0815 F0817 F0818 F0736 F0716 F0735|—|HTML|—|

## 宿主发送与设置 · F1372

|编号|名称|位置|父|组|调用|引用|DOM 或标记|宿主与状态|
|---|---|---|---|---|---|---|---|---|
|F1372|sendMessage|7614.1–7632|F0060|F1372|—|—|querySelector · document · dispatchEvent · click|WIN · postMessage|
|F1373|sendAction|7633.1|F0060|F1373|F1559 F1372|—|querySelector · document · classList|—|
|F1374|menuHTML|7635.1|F0060|F1374|—|—|HTML|—|
|F1375|匿名|7635.63|F1374|F1374|F1388 F0736|—|HTML|—|
|F1376|devUnlocked|7640.1|F0060|F1376|—|—|—|localStorage|
|F1377|setDevUnlock|7641.1|F0060|F1377|—|—|—|localStorage|
|F1378|devPanelOn|7642.1|F0060|F1378|—|—|—|localStorage|
|F1379|setDevPanelOn|7643.1|F0060|F1379|—|—|—|localStorage|
|F1380|devPanelHTML|7644.1–7652|F0060|F1380|F1378 F0736 F1376|—|HTML|—|
|F1381|bindDevPanel|7653.1–7656|F0060|F1381|—|—|querySelector · pageOverlay · addEventListener|—|
|F1382|匿名|7655.39|F1381|F1381|F1377|—|checked|—|
|F1383|bindRandomMode|7657.1–7668|F0060|F1383|F0484|—|pageOverlay · querySelector · addEventListener|—|
|F1384|匿名|7660.39|F1383|F1383|F0493 F0494|—|checked|—|
|F1385|匿名|7662.40|F1383|F1383|F0482|—|—|—|
|F1386|匿名|7664.40|F1383|F1383|F0496|—|—|—|
|F1387|匿名|7666.38|F1383|F1383|F0497|—|—|—|
|F1388|getIconSize|7687.1–7691|F0060|F1388|—|—|—|localStorage|
|F1389|匿名|7688.23|F1388|F1388|—|—|—|—|
|F1390|iszIconHTML|7692.1|F0060|F1390|F0736|—|HTML|—|
|F1391|iconSizeListHTML|7693.1–7700|F0060|F1391|F1388 F0736 F1390|—|HTML|—|
|F1392|applyInlineH|7705.1–7708|F0060|F1392|—|—|getElementById · document · style|—|
|F1393|applyFabSize|7712.1–7734|F0060|F1393|—|—|getElementById · document · style · querySelector|WIN · localStorage|
|F1394|openFabSize|7735.1–7744|F0060|F1394|F1018 F0094|—|innerHTML · overlay · HTML · classList|—|
|F1395|fabStep|7745.1–7752|F0060|F1395|—|—|getElementById · document · style|—|
|F1396|fabApply|7753.1–7760|F0060|F1396|F1393 F1676|—|getElementById · document · classList · overlay|—|
|F1397|fabReset|7761.1–7766|F0060|F1397|F1393 F1676|—|classList · overlay|—|
|F1398|openInlineH|7767.1–7776|F0060|F1398|F1018|—|innerHTML · overlay · HTML · classList|—|
|F1399|inlineHStep|7777.1–7783|F0060|F1399|—|—|getElementById · document · textContent|—|
|F1400|inlineHApply|7784.1–7792|F0060|F1400|F1392 F1676|—|getElementById · document · classList · overlay|localStorage|
|F1401|inlineHReset|7793.1–7799|F0060|F1401|F1392 F1676|—|classList · overlay|localStorage|
|F1402|applyFabImg|7800.1–7819|F0060|F1402|—|—|getElementById · document · querySelector · textContent · createElement · style · appendChild|localStorage|
|F1403|onerror|7813.18|F1402|F1402|—|—|parentNode · textContent|—|
|F1404|fabImgPreview|7820.1–7824|F0060|F1404|F0736|—|getElementById · document · innerHTML · HTML|—|
|F1405|openFabImg|7825.1–7854|F0060|F1405|F1018 F0736|—|innerHTML · overlay · HTML · classList · getElementById · document · addEventListener|—|
|F1406|匿名|7839.33|F1405|F1405|—|—|click|—|
|F1407|匿名|7840.36–7852|F1405|F1405|F1676|—|—|FileReader|
|F1408|onload|7845.17–7850|F1407|F1405|F1404|—|getElementById · document|—|
|F1409|fabImgApply|7855.1–7862|F0060|F1409|F1402 F1676|—|getElementById · document · classList · overlay|—|
|F1410|fabImgReset|7863.1–7869|F0060|F1410|F1402 F1676|—|classList · overlay|localStorage|
|F1411|hudReadWidth|7870.1–7872|F0060|F1411|—|—|—|localStorage|
|F1412|applyHudWidth|7873.1–7879|F0060|F1412|F1411|—|querySelector · document · style|—|
|F1413|openWidth|7880.1–7887|F0060|F1413|F1411 F1018|—|innerHTML · overlay · HTML · classList · querySelector · addEventListener|—|
|F1414|匿名|7883.603|F1413|F1413|—|—|HTML|—|
|F1415|匿名|7886.38|F1413|F1413|—|—|querySelector · overlay · textContent|—|
|F1416|widthApply|7888.1–7897|F0060|F1416|F1411 F1412 F1764|—|getElementById · document · classList · overlay|localStorage|
|F1417|widthReset|7898.1–7903|F0060|F1417|F1412 F1764|—|classList · overlay|localStorage|
|F1418|openIconSize|7904.1–7908|F0060|F1418|F1018 F1391|—|innerHTML · overlay · HTML · classList|—|
|F1419|iszStep|7909.1–7918|F0060|F1419|F1390|—|getElementById · document · innerHTML|—|
|F1420|匿名|7916.23|F1419|F1419|—|—|—|—|
|F1421|iszApply|7919.1–7931|F0060|F1421|F1743 F1764|—|getElementById · document · classList · overlay|localStorage|
|F1422|iszReset|7932.1–7937|F0060|F1422|F1743 F1764|—|classList · overlay|localStorage|
|F1423|pokeosPxClearSpriteCache|7938.1–7941|F0060|F1423|—|—|—|localStorage|
|F1424|hudDiagSnapshot|7942.1–7963|F0060|F1424|F0318 F0249|—|—|hudScope|
|F1425|匿名|7943.53|F1424|F1424|—|—|—|—|
|F1426|匿名|7961.57|F1424|F1424|—|—|—|—|
|F1427|__pkmHudDiagnostics|7964.29|F0060|F1427|F0249 F1424|—|—|—|
|F1428|diagInfo|7965.1–7973|F0060|F1428|F1424|—|—|localStorage|
|F1429|diagHTML|7974.1–7986|F0060|F1429|F1428 F0736|—|HTML|—|
|F1430|hudFmtBytes|7987.1–7993|F0060|F1430|—|—|—|—|
|F1431|hudUtf8Bytes|7994.1–8001|F0060|F1431|—|—|—|WIN|
|F1432|hudCacheValBytes|8002.1–8007|F0060|F1432|F1431|—|—|—|
|F1433|hudCacheUsageItems|8010.1–8039|F0060|F1433|F1432 F1431 F0106|—|—|localStorage|
|F1434|匿名|8011.48|F1433|F1433|—|—|—|—|
|F1435|hudCacheUsageSnapshot|8040.1–8063|F0060|F1435|F1433 F1436|F0180|—|—|
|F1436|scanStore|8042.3–8056|F1435|F1435|—|—|—|—|
|F1437|匿名|8043.23–8055|F1436|F1435|—|—|—|—|
|F1438|匿名|8044.26–8054|F1437|F1435|F1439|F1439|—|WIN|
|F1439|finish|8046.9|F1438|F1435|—|—|—|WIN|
|F1440|onsuccess|8051.24|F1438|F1435|F1439|—|—|—|
|F1441|匿名|8055.14|F1436|F1435|—|—|—|—|
|F1442|匿名|8057.49–8062|F1435|F1435|—|—|—|—|
|F1443|renderCacheUsage|8064.1–8093|F0060|F1443|F0736 F1430|—|HTML · innerHTML · overlay|—|
|F1444|openCacheUsage|8094.1–8105|F0060|F1444|F1435|—|overlay · innerHTML · HTML · classList|—|
|F1445|匿名|8098.32–8101|F1444|F1444|F1443|—|classList · overlay|—|
|F1446|匿名|8101.12–8104|F1444|F1444|—|—|classList · overlay · innerHTML · HTML|—|
|F1447|pkThemeReadHue|8107.1|F0060|F1447|—|—|—|localStorage|
|F1448|pkThemeReadLight|8108.1|F0060|F1448|—|—|—|localStorage|
|F1449|pkThemeHexToHsl|8109.1|F0060|F1449|—|—|—|—|
|F1450|pkThemeApplyScheme|8110.1|F0060|F1450|F1447 F1448 F1449|—|—|—|
|F1451|匿名|8110.725|F1450|F1450|—|—|getElementById · document · style|—|
|F1452|pkThemeSetHue|8111.1|F0060|F1452|F1450|—|—|localStorage|
|F1453|pkThemeSetLight|8112.1|F0060|F1453|F1450|—|—|localStorage|
|F1454|pkThemeApplyPreset|8114.1|F0060|F1454|F1452|—|querySelector · document|—|
|F1455|settingsHTML|8115.1–8125|F0060|F1455|F1447 F1448 F0754 F0499 F1429 F0736 F1380|—|HTML|—|
|F1456|匿名|8117.52|F1455|F1455|—|—|HTML|—|
|F1457|匿名|8119.23|F1455|F1455|—|—|HTML|—|

## 更新与缓存清理 · F1458

|编号|名称|位置|父|组|调用|引用|DOM 或标记|宿主与状态|
|---|---|---|---|---|---|---|---|---|
|F1458|pkSetUpdateMsg|8129.1|F0060|F1458|—|—|getElementById · document · textContent|—|
|F1459|applyFabUpdateBadge|8130.1–8147|F0060|F1459|—|—|getElementById · document · querySelector · createElement · className · appendChild · parentNode · removeChild|—|
|F1460|pkReadUpdateCache|8148.1–8157|F0060|F1460|F0003|—|—|localStorage|
|F1461|pkMarkHasUpdate|8158.1–8168|F0060|F1461|F1459|—|querySelectorAll · document · querySelector · createElement · className · textContent · appendChild|localStorage|
|F1462|pkAutoCheckUpdate|8169.1–8186|F0060|F1462|F0096|—|—|—|
|F1463|匿名|8172.13|F1462|F1462|—|—|—|—|
|F1464|匿名|8173.13–8183|F1462|F1462|F0003 F1461|—|—|—|
|F1465|匿名|8184.14|F1462|F1462|—|—|—|—|
|F1466|showNoticeModal|8187.1–8193|F0060|F1466|F0736|—|HTML · innerHTML · overlay · classList|—|
|F1467|openUpdateContent|8194.1–8204|F0060|F1467|F1676 F1018 F0736|—|innerHTML · overlay · HTML · classList|—|
|F1468|pkCheckUpdate|8205.1–8224|F0060|F1468|F1458 F0096|—|querySelector · document · style|—|
|F1469|匿名|8211.13|F1468|F1468|—|—|—|—|
|F1470|匿名|8212.13–8221|F1468|F1468|F1458 F0003 F1461 F1466|—|style|—|
|F1471|匿名|8222.14|F1468|F1468|F1458|—|—|—|
|F1472|pkTauriInvoke|8225.1–8229|F0060|F1472|—|—|—|WIN · window|
|F1473|pkTauriDesc|8230.1–8238|F0060|F1473|—|—|—|—|
|F1474|pkTtStemGet|8239.1–8242|F0060|F1474|—|—|—|localStorage|
|F1475|pkTtStemSet|8243.1–8246|F0060|F1475|—|—|—|localStorage|
|F1476|pkTauriSanitize|8247.1–8257|F0060|F1476|—|—|—|—|
|F1477|pkTauriErrText|8258.1–8263|F0060|F1477|—|—|—|—|
|F1478|pkTauriFindHud|8264.1–8277|F0060|F1478|F1479|—|—|—|
|F1479|scan|8265.3–8275|F1478|F1478|—|—|—|—|
|F1480|pkTauriGetCharacter|8278.1–8291|F0060|F1480|F1481|—|—|—|
|F1481|t|8286.3–8289|F1480|F1480|F1472|—|—|—|
|F1482|匿名|8288.52|F1481|F1480|—|—|—|—|
|F1483|匿名|8288.85|F1481|F1480|F1481|—|—|—|
|F1484|pkTauriUpdateScript|8292.1–8389|F0060|F1484|—|—|—|—|
|F1485|匿名|8293.22–8388|F1484|F1484|F1472|—|—|—|
|F1486|done|8295.5|F1485|F1484|—|—|—|—|
|F1487|modifySave|8296.5–8357|F1485|F1484|F1473 F1474 F1493|—|—|—|
|F1488|stems|8306.7–8311|F1487|F1484|F1489 F1476|—|—|—|
|F1489|add|8308.9|F1488|F1484|—|—|—|—|
|F1490|probe|8312.7–8315|F1487|F1484|F1472|—|—|—|
|F1491|匿名|8314.60|F1490|F1484|—|—|—|—|
|F1492|匿名|8314.92|F1490|F1484|F1490|—|—|—|
|F1493|saveWith|8316.7–8355|F1487|F1484|F1472|—|—|—|
|F1494|tryCardData|8319.9–8340|F1493|F1484|—|—|—|—|
|F1495|匿名|8320.30–8339|F1494|F1484|F1496 F1472|—|—|—|
|F1496|pick|8324.13–8329|F1495|F1484|F1496|—|—|—|
|F1497|匿名|8342.17|F1493|F1484|F1475 F1486|—|—|—|
|F1498|匿名|8343.18–8354|F1493|F1484|F1477 F1494|—|—|—|
|F1499|匿名|8346.21|F1498|F1484|F1475 F1486|—|—|—|
|F1500|匿名|8347.22–8353|F1498|F1484|F1486 F1477 F1490 F1488|—|—|—|
|F1501|匿名|8349.38|F1500|F1484|—|—|—|—|
|F1502|匿名|8349.70–8352|F1500|F1484|F1493 F1486 F1477|—|—|—|
|F1503|processList|8358.5–8373|F1485|F1484|F1478 F1487 F1504|—|—|—|
|F1504|next|8362.7–8371|F1503|F1484|F1486 F1480|—|—|—|
|F1505|匿名|8365.31–8370|F1504|F1484|F1504 F1473 F1478 F1487|—|—|—|
|F1506|匿名|8374.62–8387|F1485|F1484|F1486 F1503|—|—|—|
|F1507|匿名|8383.34|F1506|F1484|—|—|—|—|
|F1508|匿名|8387.14|F1485|F1484|F1486|—|—|—|
|F1509|pkUpdateScript|8390.1–8424|F0060|F1509|—|—|—|—|
|F1510|匿名|8391.22–8423|F1509|F1509|F1484 F1517|—|—|SillyTavern · WIN|
|F1511|匿名|8417.34–8419|F1510|F1509|—|—|—|—|
|F1512|匿名|8419.10–8421|F1510|F1509|—|—|—|—|
|F1513|pkGetCsrf|8426.1–8433|F0060|F1513|—|—|—|—|
|F1514|匿名|8427.22–8432|F1513|F1513|F0464|F1515|—|hudScope|
|F1515|fin|8429.5|F1514|F1513|—|—|—|—|
|F1516|匿名|8431.25|F1514|F1513|F1515|—|—|—|
|F1517|pkSaveCharacter|8434.1–8481|F0060|F1517|F1513|—|—|WIN|
|F1518|匿名|8464.29–8477|F1517|F1517|F1519|—|—|—|
|F1519|post|8470.7–8475|F1518|F1517|F0096|—|—|—|
|F1520|匿名|8471.78–8474|F1519|F1517|—|—|—|—|
|F1521|匿名|8473.32|F1520|F1517|—|—|—|—|
|F1522|匿名|8476.49|F1518|F1517|F1519|—|—|—|
|F1523|pkClearHasUpdate|8482.1–8490|F0060|F1523|F1459|—|querySelectorAll · document · removeChild · parentNode|localStorage|
|F1524|pkValidateScriptText|8492.1–8495|F0060|F1524|—|—|—|—|
|F1525|pkDoUpdate|8496.1–8536|F0060|F1525|F1458 F0003 F1524 F1541 F0039|—|—|—|
|F1526|匿名|8506.53–8531|F1525|F1525|F1523 F1509 F1458|—|querySelector · document · style|—|
|F1527|匿名|8511.51–8521|F1526|F1525|F1458|—|querySelector · document · style|—|
|F1528|匿名|8521.16–8525|F1526|F1525|F1458|—|querySelector · document · style|—|
|F1529|匿名|8531.12–8535|F1525|F1525|F1458|—|querySelector · document · style|—|
|F1530|匿名|8535.14|F1525|F1525|—|—|—|—|
|F1531|pkRepair|8538.1–8591|F0060|F1531|F1458 F0096|—|—|—|
|F1532|匿名|8544.13|F1531|F1531|—|—|—|—|
|F1533|匿名|8545.13–8587|F1531|F1531|F1458 F1524 F1541 F0039|—|—|—|
|F1534|匿名|8557.46–8582|F1533|F1531|F1523 F1509 F1458|—|querySelector · document · style|—|
|F1535|匿名|8562.45–8572|F1534|F1531|F1458|—|querySelector · document · style|—|
|F1536|匿名|8572.22–8576|F1534|F1531|F1458|—|querySelector · document · style|—|
|F1537|匿名|8582.18–8586|F1533|F1531|F1458|—|querySelector · document · style|—|
|F1538|匿名|8588.14|F1531|F1531|F1458|—|—|—|
|F1539|匿名|8589.16|F1531|F1531|—|—|—|—|
|F1540|recordOwnedOnly|8593.1–8599|F0060|F1540|F0722 F0729 F0724 F0726|—|—|localStorage|
|F1541|doClear|8600.1–8627|F0060|F1541|F1540 F1377 F1380 F1381 F0148|—|querySelector · document · innerHTML|localStorage|
|F1542|匿名|8605.200|F1541|F1541|—|—|—|localStorage|
|F1543|匿名|8609.234|F1541|F1541|—|—|—|localStorage|
|F1544|匿名|8620.17|F1541|F1541|—|—|—|localStorage|
|F1545|confirmClearModal|8628.1–8640|F0060|F1545|F1541|—|innerHTML · overlay · HTML · classList|—|

## 页面与指令 · F1546

|编号|名称|位置|父|组|调用|引用|DOM 或标记|宿主与状态|
|---|---|---|---|---|---|---|---|---|
|F1546|pageContent|8641.1|F0060|F1546|F0844 F0930 F0938 F0968 F0970 F1091 F0712 F0708 F0559 F0892 F1455 F1287|—|HTML|—|
|F1547|pageHTML|8642.1|F0060|F1547|—|—|HTML|—|
|F1548|hudArmGestureShield|8647.1–8650|F0060|F1548|—|—|—|—|
|F1549|hudDisarmGestureShield|8651.1–8654|F0060|F1549|—|—|—|—|
|F1550|hudGhostClickGuard|8655.1–8667|F0060|F1550|—|—|parentElement · closest|—|
|F1551|hudSetInert|8669.1–8673|F0060|F1551|—|—|setAttribute · removeAttribute|—|
|F1552|hudSyncModalIsolation|8674.1–8701|F0060|F1552|F1551|—|pageOverlay · classList · overlay · subOverlay · parentElement · body · document · children · getElementById|—|
|F1553|匿名|8684.50–8691|F1552|F1552|F1551|—|overlay · subOverlay · pageOverlay · parentElement|—|
|F1554|hudBindModalIsolation|8702.1–8711|F0060|F1554|F1552|—|MutationObserver · overlay · subOverlay · pageOverlay|hudScope|
|F1555|匿名|8705.69|F1554|F1554|F1552|—|—|—|
|F1556|cmdPanelHTML|8718.467|F0060|F1556|—|—|HTML|—|
|F1557|匿名|8718.509|F1556|F1556|F0736|—|HTML|—|
|F1558|bindCmdPanel|8718.953|F0060|F1558|—|—|—|—|
|F1559|fillInput|8718.1005|F0060|F1559|—|—|querySelector · document · dispatchEvent · focus · setSelectionRange|WIN · hudScope|
|F1560|匿名|8718.1298|F1559|F1559|—|—|—|—|
|F1561|hudCmdBarHTML|8724.1–8744|F0060|F1561|F0736|—|HTML|hudPendingActions|
|F1562|hudClearInjected|8746.1–8756|F0060|F1562|—|—|—|WIN · SillyTavern · setExtensionPrompt|
|F1563|hudCancelCleanup|8759.1–8763|F0060|F1563|—|—|—|hudScope|
|F1564|hudClearAll|8764.1–8769|F0060|F1564|F1563 F1562|—|—|hudPendingActions|
|F1565|hudBindCleanup|8771.1–8792|F0060|F1565|F0088|F1566|—|eventSource · hudScope|
|F1566|done|8777.28–8780|F1565|F1565|F1564 F1743 F1764|—|—|—|
|F1567|hudCleanupUnsub|8783.25|F1565|F1565|—|F1566|—|eventSource|
|F1568|hudCleanupUnsub|8786.25|F1565|F1565|—|F1566|—|eventSource|
|F1569|匿名|8791.39|F1565|F1565|F1564 F1743 F1764|—|—|—|
|F1570|hudRefreshInjection|8794.1–8824|F0060|F1570|F1562 F1563 F1565|—|—|hudPendingActions · WIN · SillyTavern · setExtensionPrompt|
|F1571|hudSend|8826.1–8833|F0060|F1571|F0251 F1570 F1676|—|—|hudPendingActions|
|F1572|undo|8827.112|F1571|F1571|—|—|—|—|
|F1573|hudRemoveAction|8835.1–8850|F0060|F1573|F0251 F1570 F1743 F1764 F0841 F1268 F1673|—|pageOverlay · classList · querySelector · innerHTML|hudPendingActions|
|F1574|bindHudCmdBar|8852.1|F0060|F1574|—|—|—|—|

## 页面事件 · F1575

|编号|名称|位置|父|组|调用|引用|DOM 或标记|宿主与状态|
|---|---|---|---|---|---|---|---|---|
|F1575|bindPageInteractions|8854.1–9062|F0060|F1575|F0452 F0474 F0553 F0544 F0896 F1381|F1071 F1280 F1283|querySelector · pageOverlay · addEventListener · querySelectorAll · closest|—|
|F1576|匿名|8855.97|F1575|F1575|F0966|—|—|—|
|F1577|匿名|8856.63|F1575|F1575|—|—|addEventListener|—|
|F1578|匿名|8856.104|F1577|F1575|F0941|—|getAttribute|—|
|F1579|匿名|8857.64|F1575|F1575|—|—|addEventListener|—|
|F1580|匿名|8857.105|F1579|F1575|F1048 F0751 F1018 F1370 F0619 F1311 F1268 F0223 F1369|—|getAttribute · innerHTML · overlay · classList|stat_data|
|F1581|匿名|8858.67|F1575|F1575|—|—|addEventListener|—|
|F1582|匿名|8858.108|F1581|F1575|F1018 F1371 F0619 F0779|—|getAttribute · innerHTML · overlay · classList|stat_data|
|F1583|匿名|8859.62|F1575|F1575|—|—|addEventListener|—|
|F1584|匿名|8859.105|F1583|F1575|F0841 F1268|—|getAttribute · querySelectorAll · pageOverlay · querySelector · innerHTML|—|
|F1585|匿名|8859.204|F1584|F1575|—|—|classList|—|
|F1586|匿名|8860.68|F1575|F1575|—|—|addEventListener|—|
|F1587|匿名|8860.107|F1586|F1575|F0712 F1575|—|getAttribute · querySelector · pageOverlay · scrollTop · scrollLeft · innerHTML|localStorage|
|F1588|匿名|8861.62|F1575|F1575|—|—|addEventListener|—|
|F1589|匿名|8861.105|F1588|F1575|F1695|—|getAttribute|—|
|F1590|匿名|8863.40|F1575|F1575|F0844 F1575 F1268|—|innerHTML · querySelector · pageOverlay|—|
|F1591|匿名|8865.40|F1575|F1575|F0844 F1575 F1268|—|innerHTML · querySelector · pageOverlay|—|
|F1592|匿名|8866.60|F1575|F1575|—|—|addEventListener|—|
|F1593|匿名|8866.103|F1592|F1575|F1249|—|getAttribute|—|
|F1594|匿名|8868.36|F1575|F1575|F1697|—|—|—|
|F1595|匿名|8870.36|F1575|F1575|F1701|—|—|—|
|F1596|匿名|8871.85|F1575|F1575|F0930 F1575 F0619|—|innerHTML · querySelector · pageOverlay|—|
|F1597|匿名|8874.58|F1575|F1575|—|—|addEventListener|—|
|F1598|匿名|8874.97|F1597|F1575|F1085|—|getAttribute · querySelectorAll · pageOverlay|—|
|F1599|匿名|8874.208|F1598|F1575|—|—|classList|—|
|F1600|匿名|8875.58|F1575|F1575|—|—|addEventListener|—|
|F1601|匿名|8875.97|F1600|F1575|F1070|—|getAttribute · querySelectorAll · pageOverlay|—|
|F1602|匿名|8875.208|F1601|F1575|—|—|classList|—|
|F1603|匿名|8877.36|F1575|F1575|F1067|—|—|—|
|F1604|匿名|8878.61|F1575|F1575|—|—|addEventListener|—|
|F1605|匿名|8878.101|F1604|F1575|—|—|checked · getAttribute|—|
|F1606|匿名|8880.37|F1575|F1575|—|—|checked|localStorage|
|F1607|匿名|8882.37|F1575|F1575|—|—|checked|localStorage|
|F1608|匿名|8884.36|F1575|F1575|F0500|—|—|—|
|F1609|匿名|8886.36|F1575|F1575|F1545|—|—|—|
|F1610|匿名|8887.56|F1575|F1575|—|—|addEventListener|—|
|F1611|匿名|8887.95|F1610|F1575|F0501 F0557|—|getAttribute · querySelectorAll · pageOverlay · querySelector · innerHTML|—|
|F1612|匿名|8887.218|F1611|F1575|—|—|classList|—|
|F1613|匿名|8888.82|F1575|F1575|F0562 F0584 F0444 F0554 F0519 F0548 F0549 F0552 F0403 F0411 F0531 F0532 F0407|—|closest · getAttribute|—|
|F1614|匿名|8888.1572|F1575|F1575|F0451 F0540 F0553 F0533 F0551|—|—|—|
|F1615|匿名|8888.2069|F1575|F1575|F0408 F0404 F0447 F0452 F0520 F0541|—|getElementById · document · innerHTML|—|
|F1616|匿名|8889.82|F1575|F1575|F0581 F0507 F0565|—|closest · getAttribute|—|
|F1617|匿名|8890.93|F1575|F1575|F0511|—|—|—|
|F1618|匿名|8891.94|F1575|F1575|F0511|—|—|—|
|F1619|匿名|8893.38|F1575|F1575|F0473|—|—|—|
|F1620|匿名|8895.38|F1575|F1575|F0473|—|—|—|
|F1621|匿名|8897.37|F1575|F1575|—|—|—|localStorage|
|F1622|匿名|8899.38|F1575|F1575|—|—|—|localStorage|
|F1623|匿名|8901.38|F1575|F1575|F0380|—|—|—|
|F1624|匿名|8905.52|F1575|F1575|—|—|addEventListener|—|
|F1625|匿名|8905.91|F1624|F1575|F0892 F1575|—|getAttribute · innerHTML · querySelector · pageOverlay|—|
|F1626|匿名|8907.36|F1575|F1575|F1673|—|—|—|
|F1627|匿名|8909.38|F1575|F1575|F1424 F0504|—|—|—|
|F1628|匿名|8909.171|F1627|F1575|—|—|textContent|—|
|F1629|匿名|8911.38|F1575|F1575|F1673|—|—|—|
|F1630|匿名|8913.36|F1575|F1575|F1444|—|—|—|
|F1631|匿名|8919.41–8929|F1575|F1575|—|—|classList · querySelector · pageOverlay · setAttribute|hudScope|
|F1632|匿名|8928.96|F1631|F1575|—|—|—|—|
|F1633|匿名|8933.55–8938|F1575|F1575|—|—|addEventListener|—|
|F1634|匿名|8933.98–8938|F1633|F1575|—|—|getAttribute · clientWidth · clientHeight|—|
|F1635|匿名|8939.56–8942|F1575|F1575|—|—|addEventListener|—|
|F1636|匿名|8939.99–8942|F1635|F1575|—|—|getAttribute|—|
|F1637|匿名|8948.32–8954|F1575|F1575|—|—|classList|—|
|F1638|匿名|8959.32–8962|F1575|F1575|—|—|classList|—|
|F1639|匿名|8964.40|F1575|F1575|—|—|classList|—|
|F1640|匿名|8966.53–8976|F1575|F1575|—|—|addEventListener|—|
|F1641|匿名|8967.30–8975|F1640|F1575|F0860|—|getAttribute · classList · querySelector · pageOverlay|—|
|F1642|匿名|8979.32–8988|F1575|F1575|F0861|—|querySelector · pageOverlay · textContent|localStorage|
|F1643|匿名|8990.57–8996|F1575|F1575|—|—|addEventListener|—|
|F1644|匿名|8991.31–8995|F1643|F1575|—|—|querySelectorAll · pageOverlay · classList|—|
|F1645|匿名|8993.61|F1644|F1575|—|—|classList|—|
|F1646|匿名|8997.59–9009|F1575|F1575|—|—|addEventListener|—|
|F1647|匿名|8998.37|F1646|F1575|—|—|—|—|
|F1648|匿名|8999.31–9008|F1646|F1575|F0892 F1575|—|getAttribute · querySelector · pageOverlay · innerHTML|—|
|F1649|匿名|9002.23|F1648|F1575|—|—|—|—|
|F1650|匿名|9011.46|F1575|F1575|F0892 F1575|—|querySelector · pageOverlay · innerHTML|—|
|F1651|匿名|9019.77|F1575|F1575|F1286|—|getAttribute|—|
|F1652|匿名|9022.38|F1575|F1575|F1418|—|—|—|
|F1653|匿名|9024.38|F1575|F1575|F1413|—|—|—|
|F1654|匿名|9026.38|F1575|F1575|F1394|—|—|—|
|F1655|匿名|9028.38|F1575|F1575|F1398|—|—|—|
|F1656|匿名|9029.60|F1575|F1575|—|—|addEventListener|—|
|F1657|匿名|9029.100|F1656|F1575|F1423 F1743 F1673|—|checked · getAttribute|localStorage|
|F1658|匿名|9030.86|F1575|F1575|F1452|—|—|—|
|F1659|匿名|9031.98|F1575|F1575|—|—|querySelector · pageOverlay · style|—|
|F1660|匿名|9032.88|F1575|F1575|F1453|—|querySelector · pageOverlay · textContent|—|
|F1661|匿名|9033.61|F1575|F1575|—|—|addEventListener|—|
|F1662|匿名|9033.100|F1661|F1575|F1454|—|getAttribute|—|
|F1663|匿名|9034.100|F1575|F1575|F1452 F1453|—|querySelector · pageOverlay · textContent|—|
|F1664|匿名|9037.38|F1575|F1575|F1405|—|—|—|
|F1665|匿名|9039.38|F1575|F1575|F1468|—|—|—|
|F1666|匿名|9041.38|F1575|F1575|F1525|—|—|—|
|F1667|匿名|9043.38|F1575|F1575|F1467|—|—|—|
|F1668|匿名|9045.38|F1575|F1575|F1531|—|—|—|
|F1669|匿名|9047.36–9060|F1575|F1575|F1379 F1380 F1381|—|querySelector · pageOverlay · innerHTML · focus|—|
|F1670|bindBadge|9064.1|F0060|F1670|—|—|—|—|
|F1671|badgeClick|9065.1|F0060|F1671|F0681 F0688 F0758 F0223 F1673|—|querySelector · document · outerHTML|localStorage|
|F1672|pageOverlayPopout|9067.1–9077|F0060|F1672|F1552|—|pageOverlay · classList · parentElement · body · document · appendChild|—|
|F1673|openPage|9078.1–9092|F0060|F1673|F0882 F1672 F1547 F1546 F1552 F1575 F0619 F1268 F0223 F1762|—|classList · pageOverlay · style · innerHTML|stat_data|
|F1674|匿名|9079.19|F1673|F1673|—|—|—|—|
|F1675|匿名|9083.24|F1673|F1673|—|—|—|—|
|F1676|hudMsg|9094.1–9098|F0060|F1676|F0736|—|overlay · innerHTML · HTML · classList|—|
|F1677|hudConfirm|9099.1–9103|F0060|F1677|F0736|—|innerHTML · overlay · HTML · classList|—|

## 业务操作 · F1678

|编号|名称|位置|父|组|调用|引用|DOM 或标记|宿主与状态|
|---|---|---|---|---|---|---|---|---|
|F1678|getCardPkm|9104.1–9114|F0060|F1678|—|—|—|stat_data|
|F1679|boxDisp|9115.1–9118|F0060|F1679|—|—|—|—|
|F1680|findBoxSlot|9119.1–9124|F0060|F1680|—|—|—|stat_data|
|F1681|getBagCount|9125.1–9128|F0060|F1681|—|—|—|stat_data|
|F1682|bagItemIconOf|9129.1–9135|F0060|F1682|F0595|—|—|stat_data|
|F1683|addBagItem|9136.1–9145|F0060|F1683|F1682|—|—|stat_data|
|F1684|removeBagItem|9146.1–9152|F0060|F1684|—|—|—|stat_data|
|F1685|storePkm|9153.1–9170|F0060|F1685|F1678 F1676 F0312 F0314 F1680 F1571 F1679 F0315 F1743 F1764|—|—|stat_data|
|F1686|匿名|9163.64–9166|F1685|F1685|—|—|—|stat_data|
|F1687|withdrawPkm|9171.1–9191|F0060|F1687|F1678 F1676 F0312 F0314 F1571 F1679 F0315 F1743 F1764 F1673|—|—|stat_data|
|F1688|匿名|9183.79–9186|F1687|F1687|—|—|—|stat_data|
|F1689|equipPkm|9192.1–9223|F0060|F1689|F1678 F1676 F0312 F1681 F0835 F1682 F1683 F1684 F1571 F1743 F1764|—|—|stat_data|
|F1690|匿名|9214.115–9219|F1689|F1689|F1683 F1684|—|—|—|
|F1691|unequipPkmByCard|9224.1–9249|F0060|F1691|F1678 F1676 F0312 F0835 F1683 F1682 F1571 F1743 F1764|—|—|stat_data|
|F1692|匿名|9241.57–9245|F1691|F1691|F1684|—|—|—|
|F1693|discardBagItem|9250.1–9268|F0060|F1693|F1681 F1676 F0835 F1682 F1684 F1571 F1743 F1764 F0841 F1268|—|pageOverlay · classList · querySelector · innerHTML|stat_data|
|F1694|匿名|9259.48–9261|F1693|F1693|F1683|—|—|—|
|F1695|discardBagItemAsk|9269.1–9271|F0060|F1695|F1677|—|—|—|
|F1696|匿名|9270.43|F1695|F1695|F1693|—|—|—|
|F1697|openNewBoxModal|9272.1–9276|F0060|F1697|—|—|innerHTML · overlay · HTML · classList|hudScope|
|F1698|匿名|9275.23|F1697|F1697|—|—|getElementById · document · focus|—|
|F1699|createBox|9278.1–9292|F0060|F1699|F1676 F1571 F1743 F1764 F1673|—|classList · overlay|stat_data|
|F1700|匿名|9284.46–9286|F1699|F1699|—|—|—|stat_data|
|F1701|openDeleteBoxConfirm|9294.1–9303|F0060|F1701|F1676 F1677|—|—|stat_data|
|F1702|匿名|9297.54–9300|F1701|F1701|—|—|—|stat_data|
|F1703|匿名|9302.43|F1701|F1701|F1704|—|—|—|
|F1704|deleteBox|9305.1–9319|F0060|F1704|F1676 F1571 F1743 F1764 F1673|—|classList · overlay|stat_data|
|F1705|匿名|9311.38–9313|F1704|F1704|—|—|—|stat_data|
|F1706|openMoveBoxPicker|9321.1–9330|F0060|F1706|F1676|—|HTML · innerHTML · overlay · classList|stat_data|
|F1707|匿名|9323.50|F1706|F1706|—|—|—|—|
|F1708|匿名|9326.17|F1706|F1706|F0736|—|HTML|—|
|F1709|moveBoxPkm|9332.1–9355|F0060|F1709|F1678 F1676 F0312 F0314 F1680 F1571 F1679 F0315 F1743 F1764 F1673|—|—|stat_data|
|F1710|匿名|9345.71–9348|F1709|F1709|—|—|—|stat_data|
|F1711|openBoxPicker|9357.1–9369|F0060|F1711|—|—|HTML · innerHTML · overlay · classList|stat_data|
|F1712|匿名|9364.19|F1711|F1711|F0736|—|HTML|—|
|F1713|openSlotPicker|9370.1–9384|F0060|F1713|F0736 F1676|—|HTML · innerHTML · overlay · classList|stat_data|
|F1714|openItemPicker|9385.1–9397|F0060|F1714|F1676|—|HTML · innerHTML · overlay · classList|stat_data|
|F1715|匿名|9387.50–9390|F1714|F1714|F1681|—|—|stat_data|
|F1716|匿名|9393.17|F1714|F1714|F0736 F1681|—|HTML|—|

## 刷新与根事件 · F1717

|编号|名称|位置|父|组|调用|引用|DOM 或标记|宿主与状态|
|---|---|---|---|---|---|---|---|---|
|F1717|refreshIconHTML|9398.1–9400|F0060|F1717|F0094|—|HTML|—|
|F1718|refreshBtnHTML|9401.1–9403|F0060|F1718|F1717|—|HTML|—|
|F1719|hudBindRefreshProgrammaticGuard|9404.1–9420|F0060|F1719|F1720 F0088|—|querySelectorAll · document · matches|—|
|F1720|立即执行|9410.36–9418|F1719|F1719|F0088|F1721|click|—|
|F1721|safeClick|9415.21|F1720|F1719|F0086 F0206|—|—|—|
|F1722|hudRefreshFromMvuSilent|9421.1–9429|F0060|F1722|F1810 F0240 F0247 F0241 F0206 F0086 F0088 F0258|—|—|stat_data · hudPendingActions|
|F1723|hudRefresh|9431.1–9461|F0060|F1723|F0086 F0240 F0247 F0241 F0088 F0274 F0730 F1743 F0206 F1764 F1759|—|querySelector · document · getAttribute · classList · disabled · querySelectorAll|hudPendingActions · stat_data · hudScope|
|F1724|匿名|9451.23–9459|F1723|F1723|F1719|—|querySelector · document · classList · disabled · innerHTML · HTML|hudScope|
|F1725|匿名|9455.25–9458|F1724|F1723|F1717 F1719|—|querySelector · document · innerHTML|—|
|F1726|bindHudRefresh|9462.1|F0060|F1726|—|—|—|—|
|F1727|hudActiveTab|9463.1|F0060|F1727|—|—|querySelector · getAttribute|—|
|F1728|refreshHudPanels|9464.1–9478|F0060|F1728|F1727 F0752 F1561 F0758 F0757 F0927 F0822 F0929 F0761 F0760 F0936 F0935 F0968 F1556 F1006 F1374 F1048 F1719 F0619 F1268 F0779 F0223 F0086|—|getElementById · document · querySelector · innerHTML · HTML · querySelectorAll|—|
|F1729|匿名|9466.69|F1728|F1728|—|—|querySelector · scrollTop|—|
|F1730|匿名|9473.44|F1728|F1728|—|—|classList · getAttribute|—|
|F1731|匿名|9474.46|F1728|F1728|—|—|classList · scrollTop|—|
|F1732|hudBindRootDelegation|9479.1–9517|F0060|F1732|F0086|—|addEventListener|—|
|F1733|匿名|9483.137–9485|F1732|F1732|—|—|addEventListener|—|
|F1734|匿名|9484.35|F1733|F1732|—|—|parentElement · closest|—|
|F1735|匿名|9486.32–9516|F1732|F1732|F0086 F0206 F1723 F1728 F1764 F1573 F1676 F1559 F1673 F0960 F0929 F1268 F0223 F0941 F0841 F1695 F1249 F1051 F1255 F1671 F0704 F0251 F0258 F1018 F1370 F0619 F1311 F1369 F1371 F0779 F0822 F1201 F1321 F1297|—|parentElement · closest · getAttribute · textContent · querySelectorAll · querySelector · innerHTML · overlay · classList · outerHTML|hudScope · stat_data|
|F1736|匿名|9496.199|F1735|F1732|—|—|textContent|—|
|F1737|匿名|9497.121|F1735|F1732|—|—|classList|—|
|F1738|匿名|9497.216|F1735|F1732|—|—|classList|—|
|F1739|匿名|9502.190|F1735|F1732|—|—|classList|—|
|F1740|匿名|9511.210|F1735|F1732|F0258|—|—|—|
|F1741|匿名|9511.245|F1735|F1732|F0258|—|—|—|
|F1742|匿名|9515.779|F1735|F1732|—|—|—|—|

## 渲染和内嵌事件 · F1743

|编号|名称|位置|父|组|调用|引用|DOM 或标记|宿主与状态|
|---|---|---|---|---|---|---|---|---|
|F1743|render|9518.1–9680|F0060|F1743|F1767 F1392 F1412 F1728 F1764 F1561 F0758 F0757 F0927 F0822 F0929 F0761 F0760 F0936 F0935 F0968 F1556 F1006 F1374 F1719 F1179 F1203 F1193 F1275 F1072 F1208 F0942 F0829 F0789 F0670 F0849 F0619 F1268 F0779 F1554 F0752 F1048 F1732 F0223 F1450|—|getElementById · document · createElement · appendChild · body · querySelector · innerHTML · HTML · overlay · className · subOverlay · pageOverlay · addEventListener|—|
|F1744|匿名|9554.83–9558|F1743|F1743|—|—|addEventListener · pageOverlay · overlay · subOverlay|—|
|F1745|匿名|9555.41|F1744|F1743|—|—|—|—|
|F1746|匿名|9556.37|F1744|F1743|—|—|—|—|
|F1747|匿名|9557.40|F1744|F1743|—|—|—|—|
|F1748|匿名|9566.40–9599|F1743|F1743|F1695 F1249 F1173 F1051 F1255 F1548 F1672 F1065 F0758 F0223|—|closest · getAttribute · innerHTML · overlay · HTML · classList · pageOverlay · getElementById · document · style · body · querySelector · outerHTML|—|
|F1749|匿名|9600.36–9670|F1743|F1743|F1016 F1017 F0953 F0958 F0959 F0964 F1246 F1253 F1251 F1255 F1548 F0431 F1018 F0705 F1699 F1711 F1713 F1706 F1714 F1691 F1685 F1709 F1687 F1689 F0583 F0586 F0576 F0572 F0504 F0390 F1419 F1421 F1422 F1416 F1417 F1395 F1396 F1397 F1399 F1400 F1401 F1409 F1404 F1410 F1356 F0312 F1370 F0619 F1311 F1268 F0223 F1369 F0251 F0258 F1358 F1310 F1172 F1051 F0094 F1201 F1321 F1297 F1124 F1545 F1444 F1525 F1173 F0637 F1373|—|closest · classList · overlay · getAttribute · getElementById · document · textContent · innerHTML · Audio|stat_data|
|F1750|匿名|9630.131|F1749|F1743|—|—|textContent|—|
|F1751|匿名|9650.506|F1749|F1743|F0258|—|—|—|
|F1752|匿名|9650.541|F1749|F1743|F0258|—|—|—|
|F1753|onerror|9655.204|F1749|F1743|F0095|—|Audio|—|
|F1754|onerror|9655.284|F1753|F1743|—|—|—|—|
|F1755|匿名|9664.128|F1749|F1743|—|—|textContent|—|
|F1756|匿名|9665.136|F1749|F1743|—|—|textContent|hudScope|
|F1757|匿名|9665.204|F1756|F1743|F1018|—|classList · overlay|—|
|F1758|匿名|9671.39–9679|F1743|F1743|F1051 F1201 F1321 F1255|—|closest · classList · subOverlay · innerHTML · getAttribute|—|

## 窗口与生命周期 · F1759

|编号|名称|位置|父|组|调用|引用|DOM 或标记|宿主与状态|
|---|---|---|---|---|---|---|---|---|
|F1759|fail|9682.1|F0060|F1759|—|—|getElementById · document · body · insertAdjacentHTML · HTML|—|
|F1760|vpSize|9683.1–9690|F0060|F1760|—|—|offsetLeft · offsetTop|WIN · window|
|F1761|hudClampFab|9692.1–9706|F0060|F1761|F1760|—|style|—|
|F1762|hudSyncMapPopoutHeight|9708.1–9721|F0060|F1762|F1760|—|pageOverlay · classList · getComputedStyle · querySelector · style|WIN|
|F1763|hudMeasureNaturalH|9724.1–9734|F0060|F1763|—|—|querySelector · document · style · scrollHeight|—|
|F1764|resizeFrame|9735.1–9756|F0060|F1764|F1760 F1763|—|querySelector · document · getElementById · frameElement · scrollHeight · style · offsetHeight|window|
|F1765|preloadBadges|9757.1|F0060|F1765|F0679|—|Image|—|
|F1766|匿名|9759.18|F0060|F1766|—|—|—|—|
|F1767|ensureHud|9760.1–10108|F0060|F1767|F1761 F0061 F1760 F0736 F1459 F1768|F1801|getElementById · document · style · classList · innerHTML · body · parentNode · removeChild · querySelectorAll · createElement · HTML · appendChild · addEventListener|localStorage · WIN · window|
|F1768|fixPos|9825.3–9833|F1767|F1767|—|—|getBoundingClientRect · style|—|
|F1769|centerWin|9851.3–9865|F1767|F1767|F1760|—|offsetWidth · offsetHeight · style · getBoundingClientRect|—|
|F1770|匿名|9868.36|F1767|F1767|—|—|—|—|
|F1771|匿名|9869.35–9886|F1767|F1767|—|—|closest · parentElement · body · document · documentElement · scrollTop|—|
|F1772|open|9888.1–9905|F1767|F1767|F0240 F0247 F0241 F0730 F1743 F1759 F1778|—|style · classList · body · document|stat_data · hudScope|
|F1773|匿名|9897.23–9900|F1772|F1767|F1769 F1764|—|—|—|
|F1774|匿名|9902.23–9904|F1772|F1767|F1764|—|—|—|
|F1775|closeHud|9906.1–9924|F1767|F1767|F1778 F1760|—|style · classList · body · document|localStorage|
|F1776|toggleHud|9925.3|F1767|F1767|F1775 F1772|—|classList|—|
|F1777|showMapFab|9940.1–9947|F1767|F1767|—|—|getBoundingClientRect · style · classList|—|
|F1778|hideMapFab|9948.1|F1767|F1767|—|—|classList|—|
|F1779|匿名|9949.33–9958|F1767|F1767|F1548 F1778 F1772 F1673|—|classList|—|
|F1780|匿名|9959.39–9962|F1767|F1767|F1778|—|closest|—|
|F1781|startDrag|9963.1–9976|F1767|F1767|F1778|—|style|hudScope|
|F1782|匿名|9968.38–9975|F1781|F1767|F1549 F1777|—|—|navigator|
|F1783|moveDrag|9977.1–9990|F1767|F1767|F1778 F1761|—|style|hudScope|
|F1784|fabToggleHud|9991.1–9995|F1767|F1767|F1548 F1778 F1776|—|—|—|
|F1785|endDrag|9996.1–10017|F1767|F1767|F1761 F1548 F1549 F1778|—|style|hudScope · localStorage|
|F1786|匿名|10019.38–10024|F1767|F1767|F1781|—|—|—|
|F1787|hudFabTouch|10026.3–10029|F1767|F1767|—|—|—|—|
|F1788|匿名|10031.51–10037|F1767|F1767|F1787 F1783|—|—|—|
|F1789|匿名|10039.50–10045|F1767|F1767|F1787 F1785|—|—|—|
|F1790|匿名|10047.53–10053|F1767|F1767|F1787 F1778|—|—|hudScope|
|F1791|匿名|10055.37|F1767|F1767|F1781|—|—|—|
|F1792|匿名|10056.46|F1767|F1767|F1783|—|—|—|
|F1793|匿名|10057.44|F1767|F1767|F1785|—|—|—|
|F1794|匿名|10059.33–10063|F1767|F1767|F1784|—|—|—|
|F1795|hudFabIsHudTarget|10065.3–10068|F1767|F1767|—|—|parentElement · closest|—|
|F1796|hudFabGuardActive|10069.3–10071|F1767|F1767|—|—|—|—|
|F1797|匿名|10072.45–10076|F1767|F1767|F1796 F1795|—|—|—|
|F1798|匿名|10077.43–10082|F1767|F1767|F1796 F1795|—|blur|—|
|F1799|匿名|10084.34|F1767|F1767|F1548 F1775|—|—|—|
|F1800|匿名|10085.35|F1767|F1767|F1548 F1775|—|—|—|
|F1801|_repos|10089.16–10100|F1767|F1767|F1760 F1769|—|style · classList|—|
|F1802|restoreInlineTabs|10111.1–10118|F0060|F1802|—|—|querySelectorAll · document · classList · getAttribute|—|
|F1803|renderStatusBar|10119.1–10157|F0060|F1803|F1810 F1743 F1802 F1673|—|querySelector · document · getAttribute · pageOverlay · classList · querySelectorAll · getElementById · parentElement · body · createElement · appendChild|stat_data|
|F1804|匿名|10137.60|F1803|F1803|—|—|—|—|

## 同步和版本启动 · F1805

|编号|名称|位置|父|组|调用|引用|DOM 或标记|宿主与状态|
|---|---|---|---|---|---|---|---|---|
|F1805|pkRefreshData|10160.1–10175|F0060|F1805|F0240 F0247 F0241 F0088 F1767 F0730 F1803 F1743 F1764|—|getElementById · document · querySelector · classList|hudPendingActions · stat_data|
|F1806|pkBindAutoRefresh|10176.1–10194|F0060|F1806|F0087 F0088|—|—|WIN · SillyTavern · eventSource|
|F1807|handler|10188.17|F1806|F1806|—|—|—|hudScope|
|F1808|匿名|10188.48|F1807|F1806|F1805 F1810|—|—|stat_data|
|F1809|匿名|10189.17|F1806|F1806|—|F1807|—|hudScope · eventSource|
|F1810|pkmStateSnapshot|10200.1–10202|F0060|F1810|—|—|—|—|
|F1811|pkmAutoCheck|10203.1–10217|F0060|F1811|F1767 F0239 F1810 F0247 F0241 F0730 F1803 F1743 F1764 F0086 F0088|—|querySelector · document · getElementById · classList|hudPendingActions · stat_data|
|F1812|pkmAutoSchedule|10218.1–10222|F0060|F1812|—|—|—|hudScope|
|F1813|匿名|10221.23|F1812|F1812|F1811|—|—|—|
|F1814|pkmStartAutoUpdate|10223.1–10253|F0060|F1814|F1810 F1806 F0087 F0088|F1816|querySelector · document · body · MutationObserver|stat_data · window · WIN · hudScope|
|F1815|匿名|10231.67–10239|F1814|F1814|F1812|—|matches · querySelector|—|
|F1816|h|10247.18|F1814|F1814|F1812|—|—|—|
|F1817|匿名|10251.39|F1814|F1814|F1811|—|document|WIN|
|F1818|safeRender|10254.1–10272|F0060|F1818|F1462 F1806 F1814 F0730 F1803 F1765 F1743 F1759 F1764 F0088|F1805 F1764|querySelector · document|WIN · hudScope · window|
|F1819|匿名|10267.58|F1818|F1818|—|—|—|window|
|F1820|匿名|10267.129|F1819|F1818|F1764|—|—|window|
|F1821|showErr|10274.1–10286|F0060|F1821|—|—|getElementById · document · body · createElement · style · textContent · appendChild|—|
|F1822|onclick|10283.16|F1821|F1821|—|—|parentNode · removeChild|—|
|F1823|匿名|10287.29|F0060|F1823|F0090 F0089 F0088 F1821|—|—|—|
|F1824|匿名|10288.42|F0060|F1824|F0090 F0089 F0088 F1821|—|—|—|
|F1825|立即执行|10292.2–10295|F0060|F1825|F1826|F1826|—|—|
|F1826|finish|10293.25|F1825|F1825|F1818|—|—|—|
|F1827|匿名|10294.70|F1825|F1825|—|—|—|hudScope|
|F1828|立即执行|10303.4–10338|F0001|F1828|F0023 F0003 F0059 F0050 F0060|—|—|WIN · window|
|F1829|coreReady|10304.23|F1828|F1828|—|—|—|—|
|F1830|ready|10304.42|F1828|F1828|—|—|—|—|
|F1831|reportError|10304.67|F1828|F1828|—|—|—|—|
|F1832|coreReady|10310.36|F1828|F1828|—|—|—|—|
|F1833|ready|10310.68|F1828|F1828|F0053|—|—|—|
|F1834|reportError|10310.138|F1828|F1828|—|—|—|—|
|F1835|coreReady|10323.44|F1828|F1828|—|—|—|—|
|F1836|ready|10323.76|F1828|F1828|F0053|—|—|—|
|F1837|reportError|10323.145|F1828|F1828|—|—|—|—|
