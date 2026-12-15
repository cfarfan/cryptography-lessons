// 日本語: lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "passkeys": {
    "title": "passkey: 署名でサインイン",
    "summary": "Ana はスマホで bank.example にサインインします。サイトごとの鍵ペアが、オリジンに結びついた新しいチャレンジに署名するので、フィッシングされたり漏れたりするパスワードがありません。",
    "nodes": {
      "phone": { "label": "Ana のスマホ", "sub": "サイトごとに鍵1つ", "tag": "認証器" },
      "priv": { "label": "秘密鍵", "sub": "セキュアなハードウェア", "tag": "bank.example" },
      "bio": { "label": "Face ID", "sub": "スマホ上で確認" },
      "browser": { "label": "ブラウザ", "sub": "本当のオリジンを見る" },
      "server": { "label": "bank.example", "sub": "署名を検証", "tag": "RP" },
      "db": { "label": "ユーザー DB", "sub": "公開鍵 + クレデンシャル ID" },
      "mal": { "label": "bank-example.co", "sub": "Mallory の偽サイト", "tag": "攻撃者" },
      "atk": { "label": "攻撃者", "sub": "漏洩 DB を所持", "tag": "攻撃者" }
    },
    "edges": {
      "s-d": "保存",
      "bio-p": "ロック解除",
      "m-b": "サインイン?"
    },
    "steps": [
      {
        "title": "登録: このサイト用の新しい鍵ペア",
        "text": [
          "Ana は bank.example に passkey を追加します。彼女のスマホ、つまり<b>認証器</b>が、このサイト専用の新しい鍵ペアを作ります。",
          "秘密鍵はスマホのセキュアなハードウェアに残ります。銀行（リライングパーティ）が保存するのは公開鍵とクレデンシャル ID だけです。"
        ],
        "metrics": [
          { "label": "公開鍵（P-256）", "value": "65 B" },
          { "label": "保存パスワード", "value": "0" }
        ],
        "flows": [ "公開鍵", "公開鍵", null ]
      },
      {
        "title": "サインインは新しいチャレンジから",
        "text": [
          "翌朝、Ana がサインインします。サーバーは<b>チャレンジ</b>を送ります: このサインインのためだけに作られた32ランダムバイトです。",
          "それへの応答は後で再利用できません。次のサインインでは別のチャレンジになるからです。"
        ],
        "metrics": [
          { "label": "チャレンジ", "value": "32 B" },
          { "label": "使用", "value": "1回" }
        ],
        "flows": [ "チャレンジ", "チャレンジ" ],
        "callout": "challenge: 7f3c 09e1 … a91e (32 B)"
      },
      {
        "title": "Face ID がスマホ上で鍵を解除",
        "text": [
          "スマホは Ana に画面を見るよう求めます。この<b>ユーザー検証</b>（Face ID、指紋、端末の PIN）が、秘密鍵をローカルで解除します。",
          "顔のスキャンはスマホから出ません。銀行が知るのは検証が行われたことだけで、Ana の顔は知りません。"
        ],
        "metrics": [ { "label": "銀行に送る生体情報", "value": "なし" } ]
      },
      {
        "title": "チャレンジとオリジンに署名",
        "text": [
          "ブラウザは実際に読み込んだ<b>オリジン</b> https://bank.example を加えます。スマホはチャレンジとそれを一緒に、通常は ES256（ECDSA P-256）で署名します。Ed25519 も使えます。",
          "サーバーは保存した公開鍵で署名を確認します。検証成功: Ana はログインしました。"
        ],
        "takeaway": "サインイン = サイトのオリジンに結びついた新しいチャレンジへの署名。",
        "subs": { "server": "Ana がサインイン" },
        "labels": { "s-d": "鍵を検索" },
        "metrics": [
          { "label": "署名（ES256）", "value": "≈ 70 B" },
          { "label": "サインイン", "value": "OK" }
        ],
        "flows": [ "署名", "署名" ],
        "callout": "署名対象: チャレンジ + オリジン bank.example"
      },
      {
        "title": "フィッシング: 入力するものも盗むものもない",
        "text": [
          "Mallory は Ana を完璧なコピー bank-example.co に誘導します。ブラウザはその本当のオリジンを伝え、スマホにはそのサイトの passkey がないので、何も提示されません。",
          "署名を中継できたとしても違うオリジンが記されているので、銀行は拒否します。passkey は<b>フィッシング耐性</b>があります。"
        ],
        "subs": { "phone": "このサイトの鍵なし" },
        "metrics": [ { "label": "bank-example.co の鍵", "value": "0" } ],
        "flows": [ null, "オリジン: bank-example.co" ]
      },
      {
        "title": "漏洩しても役立つものは漏れない",
        "text": [
          "数か月後、銀行のテーブルが漏れます。攻撃者が得るのは公開鍵とクレデンシャル ID: 解読すべき<b>パスワード hash</b> もなく、サインインに使えるものは何もありません。",
          "同期される passkey（プラットフォームのキーチェーン内）は、同じ秘密鍵をエンドツーエンドで暗号化したコピーで、銀行は決して見ません。"
        ],
        "takeaway": "passkey は共有の秘密をサイトごとの鍵ペアに置き換えます: サーバーには盗む価値のあるものがありません。",
        "subs": { "phone": "サイトごとに鍵1つ" },
        "metrics": [
          { "label": "解読する hash", "value": "0" },
          { "label": "可能なログイン", "value": "0" }
        ],
        "flows": [ "公開鍵" ]
      }
    ],
    "quiz": [
      {
        "q": "Ana は bank-examp1e.com にある銀行の完璧なコピーを開き、「passkey でサインイン」をタップします。攻撃者が彼女のアカウントに入れないのはなぜ?",
        "options": [
          "Face ID がページを偽物と見抜く",
          "チャレンジが暗号化されていて、コピーには読めない",
          "ブラウザが偽のオリジンを伝えるので、銀行の passkey は使われない",
          "コピーは銀行の証明書を読み込めない"
        ],
        "why": "passkey は登録したサイトに結びついていて、オリジンを伝えるのはページではなくブラウザです。あるオリジン向けの署名は、別のオリジンでは役に立ちません。"
      },
      {
        "q": "passkey だけを使うショップのユーザーテーブルが盗まれました。泥棒が得るのは?",
        "options": [
          "公開鍵とクレデンシャル ID で、サインインには使えない",
          "GPU でオフライン解読できるパスワード hash",
          "各ユーザーの PIN で暗号化された秘密鍵",
          "ほかのスマホでも使える Face ID のデータ"
        ],
        "why": "サーバーが保存するのは公開鍵だけです。サインインには秘密鍵が必要で、それはユーザーの端末から一度も出ていません。"
      }
    ]
  },
  "oauth-pkce": {
    "title": "OAuth: パスワードではなく鍵を",
    "summary": "写真プリントアプリは、Ana のパスワードを一度も見ずに、写真を読むための限定的で短命な token を得ます。PKCE は盗まれたワンタイムコードを無価値にします。",
    "nodes": {
      "ana": { "label": "Ana", "sub": "ブラウザ上" },
      "as": { "label": "photos.example", "sub": "サインイン + 同意", "tag": "認可サーバー" },
      "app": { "label": "prints.example", "sub": "Ana の写真がほしい", "tag": "クライアント" },
      "api": { "label": "Photos API", "sub": "Ana の写真2,400枚", "tag": "リソースサーバー" },
      "mal": { "label": "Mallory", "sub": "スマホの偽アプリ", "tag": "攻撃者" },
      "ver": { "label": "code_verifier", "sub": "ランダム64文字", "tag": "アプリが保持" }
    },
    "edges": {
      "p-a": "リダイレクト",
      "a-s": "認可?",
      "s-a": "リダイレクト",
      "a-p": "コード",
      "p-s": "コード",
      "s-p": "token",
      "p-r": "Bearer token",
      "r-p": "写真",
      "a-m": "盗んだコード",
      "m-s": "引き換え"
    },
    "steps": [
      {
        "title": "パスワードを渡さない",
        "text": [
          "prints.example は photos.example にある Ana の写真を印刷したいと考えています。写真サービスのパスワードをプリントアプリに入力すれば、完全なアクセスを永久に与えてしまいます。",
          "OAuth では、<b>クライアント</b>と呼ばれるアプリが、代わりに Ana のブラウザを photos.example の認可サーバーへ送ります。"
        ],
        "metrics": [ { "label": "アプリが見るパスワード", "value": "一度もない" } ],
        "callout": "client_id=prints · scope=photos.read"
      },
      {
        "title": "Ana はサインインしてスコープを承認",
        "text": [
          "Ana は photos.example 自身のページでサインインするので、プリントアプリには何も見えません。次に<b>スコープ</b>を承認します: <code>photos.read</code>。",
          "アプリが得るのはそれだけです: 写真を読むこと。削除も、アカウントの変更もできません。"
        ],
        "subs": { "as": "Ana が photos.read を承認" },
        "metrics": [ { "label": "スコープ", "value": "photos.read" } ],
        "flows": [ "許可" ],
        "callout": "prints.example があなたの写真の閲覧を求めています。[許可]"
      },
      {
        "title": "ワンタイムコードを持って戻る",
        "text": [
          "photos.example は URL に<b>認可コード</b>を付けて、ブラウザを prints.example にリダイレクトします。",
          "コードはまだアクセス権ではありません。1回だけ使え、数分で失効します。URL は履歴やログに残るからです。"
        ],
        "metrics": [
          { "label": "コードの使用回数", "value": "1" },
          { "label": "コードの寿命", "value": "≤ 10分" }
        ],
        "callout": "prints.example/cb?code=Q7xK…"
      },
      {
        "title": "コードをアクセス token と交換",
        "text": [
          "アプリはコードを TLS で直接認可サーバーに送り、<b>アクセス token</b> を得ます: 有効期間3,600秒、<code>photos.read</code> 専用です。",
          "その token でリソースサーバーである Photos API を呼びます。Ana はパスワードを変えずに、いつでもそれを取り消せます。"
        ],
        "takeaway": "アクセス token はユーザーのパスワードではなく、限定的で期限付きの鍵です。",
        "subs": { "app": "写真を読める、1時間" },
        "labels": { "s-p": "アクセス token" },
        "metrics": [
          { "label": "token の期限", "value": "3,600秒" },
          { "label": "写真を削除", "value": "不可" }
        ]
      },
      {
        "title": "罠: Mallory がコードを奪う",
        "text": [
          "スマホでは、プリントアプリはクライアントシークレットを隠せません: 誰でもアプリを展開できます。Mallory の偽アプリは同じコールバックを登録し、リダイレクトを受け取ります。",
          "この<b>コード横取り</b>で、彼女は先にコードを引き換え、token を持ち去ります。"
        ],
        "subs": { "as": "コードは有効に見える" },
        "metrics": [ { "label": "Mallory が得る token", "value": "1" } ]
      },
      {
        "title": "PKCE: 先に秘密を約束する",
        "text": [
          "対策: リダイレクトの前に、アプリはランダムな <b>code_verifier</b> を作って手元に置きます。送るのは <code>code_challenge = BASE64URL(SHA-256(verifier))</code>、方式 S256 だけです。",
          "チャレンジはリクエストに同行し、サーバーはそれをコードの隣に保存します。"
        ],
        "subs": { "as": "チャレンジを保存" },
        "labels": {
          "p-a": "+ code_challenge",
          "a-s": "+ code_challenge"
        },
        "metrics": [ { "label": "verifier の送信", "value": "まだ" } ],
        "callout": "保存: challenge E9Mel…（S256）"
      },
      {
        "title": "引き換えられるのは本物のアプリだけ",
        "text": [
          "交換時、アプリはコードと verifier を送ります。サーバーは verifier を hash して保存したチャレンジと比べます: 一致、token を発行。",
          "Mallory はコードを持っていても verifier は持っておらず、SHA-256 は逆算できません: <b>invalid_grant</b> です。"
        ],
        "takeaway": "PKCE: フローを始めた者が verifier を持つので、盗まれたコードは役に立ちません。",
        "subs": { "as": "hash がチャレンジと一致" },
        "labels": {
          "m-s": "コードだけ",
          "p-s": "コード + verifier"
        },
        "metrics": [
          { "label": "Mallory が得る token", "value": "0" },
          { "label": "方式", "value": "S256" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "テレビのアプリに写真の閲覧を許可しました（スコープ photos.read）。数か月後、そのアクセス token が漏れます。泥棒に何ができる?",
        "options": [
          "token が失効するか取り消すまで、あなたの写真を読める",
          "あなたのパスワードで photos.example にサインインできる",
          "token はアカウントに結びついているので、写真を削除できる",
          "何も。token はそのテレビ専用に暗号化されている"
        ],
        "why": "アクセス token が持つのは、承認したスコープと有効期限だけです。パスワードは photos.example から出ておらず、bearer token は持っている人なら誰でも使えるので、短い寿命が重要です。"
      },
      {
        "q": "スマホアプリが S256 の PKCE を使っています。悪意のあるアプリがリダイレクトを横取りし、認可コードを得ました。token を得られないのはなぜ?",
        "options": [
          "コードは本物のアプリの公開鍵で暗号化されている",
          "SHA-256 がチャレンジと一致する verifier を送れない",
          "2つ目のアプリが使う前にコードが失効する",
          "サーバーは同じ IP アドレスからのコードしか受け付けない"
        ],
        "why": "サーバーは verifier の hash であるチャレンジを保存しました。コードの引き換えには verifier そのものが必要で、それを持っていたのはフローを始めたアプリだけです。"
      }
    ]
  },
  "oidc-id-token": {
    "title": "OpenID Connect: ID token",
    "summary": "Ana は shop.example で「accounts.example でサインイン」を使います。ショップは彼女が誰かを示す署名付き JWT を受け取り、署名とクレームを確認してから信用します。",
    "nodes": {
      "ana": { "label": "Ana", "sub": "ブラウザ上" },
      "prov": { "label": "accounts.example", "sub": "ID token に署名", "tag": "OpenID プロバイダー" },
      "jwks": { "label": "JWKS", "sub": "公開鍵、kid ごと" },
      "shop": { "label": "shop.example", "sub": "これは誰?", "tag": "クライアント" },
      "mal": { "label": "Mallory", "sub": "token を偽造", "tag": "攻撃者" },
      "hdr": { "label": "ヘッダー", "sub": "eyJhbGci…" },
      "pay": { "label": "ペイロード", "sub": "eyJpc3Mi…" },
      "sig": { "label": "署名", "sub": "SflKxw…" }
    },
    "edges": {
      "s-a": "リダイレクト",
      "a-p": "サインイン",
      "p-s": "id_token",
      "j-s": "公開鍵",
      "j-g": "検証",
      "m-s": "偽物"
    },
    "groups": {
      "jwt": "ID token = ヘッダー . ペイロード . 署名"
    },
    "steps": [
      {
        "title": "OAuth は「何を」を言い、「誰か」は言わない",
        "text": [
          "Ana は shop.example で「accounts.example でサインイン」をクリックします。素の OAuth では、ショップが受け取るのは何かの API 用の token で、「これは誰?」への信頼できる答えではありません。",
          "<b>OpenID Connect</b>（OIDC）はその答えを加えます: ショップはスコープ <code>openid</code> を要求します。"
        ],
        "metrics": [ { "label": "ショップが見るパスワード", "value": "一度もない" } ],
        "callout": "scope=openid email · nonce=n-0S6…"
      },
      {
        "title": "ID token が返ってくる",
        "text": [
          "Ana は accounts.example でサインインします。OAuth と同じコード交換の後、ショップはアクセス token と <b>ID token</b> を受け取ります。",
          "それはプロバイダーの声明です: 誰が、いつ、どのアプリのためにサインインしたか。"
        ],
        "metrics": [ { "label": "受け取った token", "value": "2" } ]
      },
      {
        "title": "JWT: 3つの部分と2つのドット",
        "text": [
          "ID token は <b>JWT</b> です: header.payload.signature で、各部分は base64url でエンコードされています。ヘッダーにはアルゴリズム RS256 と鍵 ID が書かれています。",
          "エンコードは暗号化ではありません: token を持つ人なら誰でもデコードしてペイロードを読めます。秘密は決して入れないこと。"
        ],
        "subs": { "hdr": "alg RS256 · kid k1" },
        "metrics": [
          { "label": "部分", "value": "3" },
          { "label": "ペイロードの暗号化", "value": "なし" }
        ],
        "callout": "base64url デコード → ただの JSON"
      },
      {
        "title": "クレーム: 誰が、誰から、誰のために",
        "text": [
          "ペイロードには<b>クレーム</b>が入っています。iss: 発行者。sub: このプロバイダーでの Ana の不変の ID（メールアドレスではなくこちらを使う）。aud: 発行先のアプリ。",
          "exp: 有効期限。nonce: ショップが最初に送ったランダムな値。"
        ],
        "subs": { "pay": "iss · sub · aud · exp · nonce" },
        "metrics": [ { "label": "exp", "value": "現在 + 3,600秒" } ],
        "callout": "iss accounts.example · sub 24400320 · aud shop-123"
      },
      {
        "title": "JWKS で署名を検証",
        "text": [
          "ショップはプロバイダーの公開鍵、<b>JWKS</b> を取得し、kid が k1 の鍵を選んで、ステップ10と同じように RS256 の署名を検証します。",
          "使うのは自分が期待するアルゴリズムで、ヘッダーの主張ではありません。有効: accounts.example がまさにこの token を作りました。"
        ],
        "subs": { "sig": "RS256 · 有効" },
        "metrics": [
          { "label": "署名", "value": "有効" },
          { "label": "鍵", "value": "kid k1" }
        ]
      },
      {
        "title": "次にクレームを確認",
        "text": [
          "有効な署名が証明するのは、誰が書いたかだけです。ショップはさらに確認します: iss が accounts.example、aud が自分のクライアント ID、exp が未来であること。",
          "そして nonce が送ったものと一致するので、古い token を<b>リプレイ</b>できません。すべて合格: Ana はサインインしました。"
        ],
        "takeaway": "ID token を信用するのは、署名と iss、aud、exp、nonce をすべて確認してから。",
        "subs": { "shop": "Ana = sub 24400320" },
        "metrics": [ { "label": "iss · aud · exp · nonce", "value": "4 / 4" } ]
      },
      {
        "title": "よくある間違い",
        "text": [
          "Mallory は <b>alg: none</b> で署名が空の token を送ります。ヘッダーを信じたりデコードだけしたりするショップなら、彼女を誰としてでも通してしまいます。このショップは RS256 を期待しているので拒否します。",
          "アクセス token をサインインした人の証明として扱ったり、aud の確認を省いたりしてもいけません。"
        ],
        "takeaway": "デコードは検証ではありません: まず、期待するアルゴリズムで署名を確認すること。",
        "subs": { "shop": "拒否: 署名なし" },
        "metrics": [ { "label": "偽造サインイン", "value": "0" } ],
        "callout": "{\"alg\":\"none\"} . {\"sub\":\"24400320\"} .（空）"
      }
    ],
    "quiz": [
      {
        "q": "quiz.example も「accounts.example でサインイン」を使っています。その運営者が、正しく署名された Ana の ID token を shop.example にリプレイします。止めるのはどの確認?",
        "options": [
          "署名の確認。token がコピーされたから",
          "aud の確認: token には quiz.example のクライアント ID が書かれている",
          "exp の確認。コピーされた token は常に期限切れだから",
          "なし: 正しく署名された token は受け入れなければならない"
        ],
        "why": "署名は本物で、token はまだ新しいかもしれません。aud は token がどのアプリに発行されたかを示します。別のアプリ向けの token は拒否しなければなりません。"
      },
      {
        "q": "ある開発者は ID token を base64url デコードし、exp が未来なら sub を信用しています。何が問題?",
        "options": [
          "sub はサインインのたびに変わるので Ana を識別できない",
          "exp を確認してよいのはプロバイダーだけで、アプリ自身ではない",
          "そのペイロードは誰でも書ける。検証しなければ何も証明しない",
          "base64url は JSON を安全に運べないので、クレームが失われる"
        ],
        "why": "デコードに鍵はいらないので、誰でも任意の sub と exp のペイロードを作れます。プロバイダーの公開鍵で確認した署名だけが、本当にプロバイダーから来たことを示します。"
      }
    ]
  },
  "video-drm": {
    "title": "動画 DRM: Widevine と暗号化メディア",
    "summary": "Ana は stream.example で映画を見ます: 全員共通の AES で暗号化されたファイルが1つと、鍵を Web ページではなく端末の CDM に渡すライセンス。",
    "nodes": {
      "pack": { "label": "パッケージャー", "sub": "一度だけ暗号化", "tag": "stream.example" },
      "cdn": { "label": "CDN", "sub": "film.mp4、暗号化済み" },
      "player": { "label": "Ana のプレーヤー", "sub": "ブラウザの Web アプリ", "tag": "JavaScript" },
      "lic": { "label": "ライセンスサーバー", "sub": "コンテンツ鍵を保持", "tag": "stream.example" },
      "cdm": { "label": "Widevine CDM", "sub": "非公開モジュール", "tag": "ブラウザ / OS 内" },
      "disp": { "label": "画面", "sub": "Ana が視聴" },
      "mal": { "label": "Mallory", "sub": "コピーがほしい", "tag": "攻撃者" }
    },
    "edges": {
      "p-c": "暗号文",
      "p-l": "鍵",
      "c-pl": "セグメント",
      "m-d": "フレーム",
      "d-x": "カメラ",
      "m-x": "鍵?"
    },
    "steps": [
      {
        "title": "ファイルは1つ、暗号化は1回",
        "text": [
          "stream.example は映画を AES-128 とランダムなコンテンツ鍵で一度だけ暗号化します。<b>Common Encryption</b>（CENC、ISO/IEC 23001-7）を使い、方式 <code>cenc</code> は AES-CTR、<code>cbcs</code> はブロックのパターンに対する AES-CBC です。",
          "全員が CDN から同じバイト列をダウンロードします。ファイルには鍵 ID が書かれていて、鍵そのものは決して入っていません。"
        ],
        "metrics": [
          { "label": "コンテンツ鍵", "value": "128ビット" },
          { "label": "暗号化コピー", "value": "1" }
        ],
        "callout": "scheme cenc · KID 3f2a…9c (16 B)"
      },
      {
        "title": "再生したら鍵のかかったファイル",
        "text": [
          "Ana が再生を押します。プレーヤーアプリは4秒のセグメントをダウンロードし、それが KID 3f2a…9c で暗号化されていると知ります。",
          "W3C の API であるブラウザの <b>Encrypted Media Extensions</b>（EME）を通じて、ページはその鍵 ID を CDM に渡します。ページ自身は何も復号しません。"
        ],
        "metrics": [ { "label": "セグメント", "value": "4秒" } ],
        "flows": [ null, "KID" ]
      },
      {
        "title": "CDM がライセンスを求める",
        "text": [
          "<b>CDM</b>（Content Decryption Module）、ここでは Widevine は、ブラウザや OS と一緒に配布される非公開のモジュールです。その鍵 ID のライセンス要求を作ります。",
          "アプリはこの中身の見えないデータをライセンスサーバーへ中継するだけで、読むことも変えることもできません。"
        ],
        "metrics": [ { "label": "アプリが読める要求", "value": "いいえ" } ],
        "flows": [ "要求", "要求" ]
      },
      {
        "title": "この端末向けに包まれたライセンス",
        "text": [
          "サーバーは Ana の契約を確認し、<b>ライセンス</b>を返します: 彼女の CDM だけが取り出せるよう暗号化したコンテンツ鍵と、有効期限などのルールです。",
          "アプリは <code>session.update()</code> でそれを渡します。ライセンスは持っていても、使える鍵は一度も持っていません。"
        ],
        "takeaway": "全員のために一度だけ暗号化し、各端末にはその端末だけが開けるライセンスを送る。",
        "subs": {
          "lic": "契約は有効",
          "cdm": "コンテンツ鍵あり"
        },
        "metrics": [ { "label": "アプリが見る鍵", "value": "なし" } ],
        "flows": [ "ライセンス", "ライセンス" ]
      },
      {
        "title": "L1: 復号とデコードをハードウェアで",
        "text": [
          "Widevine <b>L1</b> の端末では、復号とデコードは信頼できる実行環境（TEE）の中で行われ、フレームは画面に直行します。",
          "鍵もデコードしたフレームも、アプリや通常の OS には届きません。サービスはここでは最大 4K で配信します。"
        ],
        "subs": {
          "cdm": "L1 · TEE の中",
          "disp": "4K"
        },
        "metrics": [
          { "label": "セキュリティレベル", "value": "L1" },
          { "label": "最高画質", "value": "4K" }
        ]
      },
      {
        "title": "L3: ソフトウェアのみ、上限は低め",
        "text": [
          "多くのデスクトップブラウザのようにそのハードウェアがない場合、CDM は <b>L3</b> で動きます: 普通のメモリ上のソフトウェアで、主に難読化で守られています。",
          "鍵を掘り出しやすいので、サービスは L3 を 480p〜720p に制限することがよくあります。"
        ],
        "subs": {
          "cdm": "L3 · ソフトウェア",
          "disp": "720p"
        },
        "metrics": [
          { "label": "セキュリティレベル", "value": "L3" },
          { "label": "最高画質", "value": "720p" }
        ]
      },
      {
        "title": "正直な結末: DRM はコストを上げる",
        "text": [
          "Mallory はそれでも画面にカメラを向けられますし、L3 の鍵は過去に抜き出されています。DRM はコピーを不可能にはしません。",
          "DRM は<b>コストを上げます</b>: ファイルのコピー＆ペーストは不可、鍵は端末ごと、最高画質はハードウェアで守られた端末だけ。"
        ],
        "takeaway": "DRM = AES + 信頼できるコードへの鍵の配送。コピーを遅らせはしても、止めはしません。",
        "subs": {
          "cdm": "L1 · TEE の中",
          "disp": "4K"
        },
        "metrics": [ { "label": "コピー", "value": "困難だが不可能ではない" } ]
      }
    ],
    "quiz": [
      {
        "q": "あるサービスの契約者は200万人です。CENC では1本の映画の暗号化コピーをいくつ保存する?",
        "options": [
          "契約者ごとに1つ、それぞれ自分の鍵で",
          "端末の種類ごとに1つ: テレビ、スマホ、ブラウザ",
          "全員共通の1つ。各端末は自分のライセンスを受け取る",
          "なし: CDN が配信ごとにその場で暗号化する"
        ],
        "why": "Common Encryption はファイルをコンテンツ鍵で一度だけ暗号化します。ユーザーごと・端末ごとの制御はライセンスにあり、ライセンスがその鍵を1つの CDM 向けに包みます。"
      },
      {
        "q": "ある配信 Web ページは Widevine の EME を使っています。L1 の端末では、復号された映像はどこに存在する?",
        "options": [
          "ページの JavaScript の中。そこからフレームを video 要素に渡す",
          "信頼できる環境の中、画面へ向かう途中",
          "ライセンスサーバー上。復号したフレームを配信する",
          "ブラウザのキャッシュ内。初回視聴後に復号される"
        ],
        "why": "アプリは中身の見えない要求とライセンスを中継するだけです。L1 では CDM が TEE の中で復号とデコードを行うので、鍵もフレームもページや OS には届きません。"
      }
    ]
  }
});
