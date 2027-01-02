import type { Author, Release } from "./types";

/**
 * Public origin used for canonical, hreflang, sitemap, og:image and the app's update manifest (R3-WEB.2, AC-WEB-01).
 * The custom domain is the primary address; muse4ai.lovable.app answers with a 302 to it (measured 06/11/2026).
 */
export const SITE_URL = "https://muse4ai.andrewbabo.com";

/**
 * The public source repository (MIT). One entry so the site, the guide and the
 * machine mirrors can never point at different addresses.
 */
export const REPO = {
  owner: "andrew-babo",
  name: "muse4ai",
  url: "https://github.com/andrew-babo/muse4ai",
  cloneUrl: "https://github.com/andrew-babo/muse4ai.git",
  issuesUrl: "https://github.com/andrew-babo/muse4ai/issues",
  license: "MIT",
  language: "TypeScript",
  /** Top-level folders a reader can open straight away. */
  folders: ["desktop", "content", "agent-kit", "scripts", "docs"],
} as const;


export const AUTHOR: Author = {
  name: "Andrew Babo",
  bio: null,
  // Only profiles Andrew provides and that are live (R3-AUTHOR.2).
  sameAs: [],
};

/** Newest first. `url = null` keeps the download page in "private beta" mode. */
export const RELEASES: Release[] = [
{
  "version": "2.1.1-beta.11",
  "date": "2027-01-02",
  "bytes": 176964275,
  "sha256": "409FC466F747E24D4CAF3D485F7B1F0BE69F172B72219ACA19E4264F1975383C",
  "url": "/__l5e/assets-v1/4ee9cf6f-70eb-40ec-a813-2a5d4dfcaac0/muse4ai-setup-win-x64.exe",
  "linux": {
    "url": "/__l5e/assets-v1/985a6b77-9ac5-4d9e-adf8-9c994fdf3c62/muse4ai-linux-x64.tar.gz",
    "bytes": 140338035,
    "sha256": "2266e09ff0d145e666b339365fe983ea0f5f4f840548100e200e466b1e231cfc"
  },
  "mac": {
    "url": "/__l5e/assets-v1/2adc5c24-896f-468d-885d-8e6fc17875e8/muse4ai-mac-arm64.zip",
    "bytes": 136484217,
    "sha256": "24eb4397174910e60c62574f6ff993c9db9eca9285a66554e4871bad69c04177"
  },
  "notes": [
    {
      "en": "Usage quota: a percent written with a comma (99,5%) is read correctly, and a line the app cannot parse is left blank instead of showing another section's 0% (issue #58; thanks to xcdr-123, PR #59).",
      "vi": "Hạn mức sử dụng: phần trăm viết theo kiểu dấu phẩy (99,5%) được đọc đúng, và dòng không đọc được sẽ để trống thay vì hiện 0% của phần khác (issue #58; cảm ơn xcdr-123, PR #59).",
      "zh": "使用配额：以逗号书写的百分比（99,5%）可被正确读取，无法解析的行将留空，而不会显示其他部分的 0%（issue #58；感谢 xcdr-123，PR #59）。",
      "ja": "使用量クォータ：カンマ区切りのパーセント（99,5%）を正しく読み取り、解析できない行は他の項目の0%を表示せず空欄にします（issue #58、xcdr-123 に感謝、PR #59）。",
      "ar": "حصّة الاستخدام: تُقرأ النسبة المكتوبة بفاصلة (99,5%) بشكل صحيح، ويُترَك السطر غير القابل للتحليل فارغًا بدلًا من عرض 0% من قسم آخر (issue #58؛ شكرًا لـxcdr-123، PR #59)."
    },
    {
      "en": "In-app updates no longer stall: a download that stops making progress is resumed with a bounded, verified retry, and a file that has already arrived in full is checked immediately instead of being deleted (issue #65; thanks to bigxinyuan222, PR #62, with maintainer follow-ups).",
      "vi": "Cập nhật trong app không còn bị đứng: tải dừng tiến độ được thử lại có giới hạn và có kiểm tra, còn tệp đã nhận đủ thì được kiểm ngay thay vì xoá đi (issue #65; cảm ơn bigxinyuan222, PR #62, kèm phần sửa bổ sung).",
      "zh": "应用内更新不再卡住：停止进度的下载会以有上限且经过校验的重试恢复，已完整接收的文件会立即校验而不是被删除（issue #65；感谢 bigxinyuan222，PR #62，另有维护者补充修复）。",
      "ja": "アプリ内アップデートが停止しなくなりました：進まないダウンロードは上限付きの検証付き再試行で復旧し、完全に届いたファイルは削除せずただちに検証します（issue #65、bigxinyuan222 に感謝、PR #62、保守側の追加修正を含む）。",
      "ar": "لم تعد التحديثات داخل التطبيق تتوقف: يُستأنف التنزيل الذي لم يعد يتقدّم بمحاولة محدودة ومُتحقَّق منها، ويُتحقَّق من الملف المستلَم بالكامل فورًا بدل حذفه (issue #65؛ شكرًا لـbigxinyuan222، PR #62، مع إصلاحات إضافية)."
    },
    {
      "en": "Vibes no longer reports \"out of quota\" from a word that merely contains a quota term; matches now need whole words (issue #60; thanks to xcdr-123, PR #61).",
      "vi": "Vibes không còn báo \"hết lượt\" vì một từ chỉ chứa một phần của cụm từ hạn mức; giờ phải khớp cả từ (issue #60; cảm ơn xcdr-123, PR #61).",
      "zh": "Vibes 不再因为某个词恰好包含配额字样而报告“额度用尽”；现在必须整词匹配（issue #60；感谢 xcdr-123，PR #61）。",
      "ja": "Vibes は、クォータの語を含むだけの単語で「上限到達」を報告しなくなりました。今は全文一致で判定します（issue #60、xcdr-123 に感謝、PR #61）。",
      "ar": "لم يعد Vibes يعلن «انتهاء الحصّة» لمجرد كلمة تحتوي على جزء من مصطلح الحصّة؛ الآن يجب تطابق الكلمة كاملة (issue #60؛ شكرًا لـxcdr-123، PR #61)."
    },
    {
      "en": "Prompt length counts characters, not UTF-16 code units, so emoji-heavy prompts are measured the same way everywhere (issue #63; thanks to 20241714221, PR #64).",
      "vi": "Độ dài câu lệnh đếm theo ký tự, không theo đơn vị UTF-16, nên câu lệnh nhiều emoji được đo giống nhau ở mọi nơi (issue #63; cảm ơn 20241714221, PR #64).",
      "zh": "提示词长度按字符计数，而不是按 UTF-16 码元，因此含大量 emoji 的提示词在各处的计量一致（issue #63；感谢 20241714221，PR #64）。",
      "ja": "プロンプトの長さは UTF-16 コード単位ではなく文字数で数えるため、絵文字を多く含むプロンプトはどこでも同じ基準で計測されます（issue #63、20241714221 に感謝、PR #64）。",
      "ar": "يُقاس طول المطالبة بالحروف لا بوحدات رمز UTF-16، فتُقاس المطالبات الغنيّة بالرموز التعبيرية بالمعيار نفسه في كل مكان (issue #63؛ شكرًا لـ20241714221، PR #64)."
    },
    {
      "en": "Dependencies refreshed: @tanstack/react-virtual, lucide-react and vite, plus the Be Vietnam Pro and JetBrains Mono web fonts (PRs #66, #67, #68).",
      "vi": "Cập nhật thư viện: @tanstack/react-virtual, lucide-react và vite, cùng phông chữ Be Vietnam Pro và JetBrains Mono (PR #66, #67, #68).",
      "zh": "依赖更新：@tanstack/react-virtual、lucide-react 与 vite，以及 Be Vietnam Pro 和 JetBrains Mono 网页字体（PR #66、#67、#68）。",
      "ja": "依存関係の更新：@tanstack/react-virtual、lucide-react、vite、および Web フォント Be Vietnam Pro と JetBrains Mono（PR #66、#67、#68）。",
      "ar": "تحديث الاعتماديات: @tanstack/react-virtual وlucide-react وvite، إضافةً إلى خطي الويب Be Vietnam Pro وJetBrains Mono (PR #66 و#67 و#68)."
    },
    {
      "en": "Unsigned Windows EXE/ZIP; the Linux x64 archive and the macOS zip are experimental. Every release's macOS zip is built, installed, started and quit on a macOS 15 machine; signing in to the real Muse on a Mac has not been tested by us.",
      "vi": "EXE/ZIP Windows chưa ký số; gói Linux x64 và gói zip macOS là bản thử nghiệm. Gói macOS của mỗi bản phát hành được dựng, cài, mở và thoát trên một máy macOS 15; đăng nhập Muse thật trên Mac thì chúng tôi chưa thử.",
      "zh": "Windows EXE/ZIP 未签名；Linux x64 压缩包和 macOS zip 为实验版。每个版本的 macOS zip 都会在一台 macOS 15 机器上构建、安装、启动并退出；在 Mac 上登录真正的 Muse，我们尚未测试。",
      "ja": "Windows EXE/ZIPは未署名で、Linux x64アーカイブとmacOS zipは実験版です。各リリースのmacOS zipは、macOS 15のマシンでビルド、インストール、起動、終了まで確認しています。Macで実際のMuseにサインインする検証は、私たちはまだ行っていません。",
      "ar": "EXE/ZIP لنظام Windows غير موقَّعة؛ وأرشيف Linux x64 وملف zip لـmacOS تجريبيان. يُبنى ملف zip لـmacOS في كل إصدار ويُثبَّت ويُفتح ويُغلق على جهاز macOS 15؛ لم نختبر تسجيل الدخول إلى Muse الحقيقي على Mac."
    }
  ]
},
{
  "version": "2.1.1-beta.10",
  "date": "2027-01-01",
  "bytes": 177140429,
  "sha256": "6EE99D143F6438039EF4CA81629EF9A5EFEB673657AE7D5A0A3BE1D8DE9ADA45",
  "url": "/__l5e/assets-v1/59b52f25-c2cd-4dc7-90c9-e11b3f6ad47c/muse4ai-setup-win-x64.exe",
  "linux": {
    "url": "/__l5e/assets-v1/8d44910f-1cfb-4f14-8532-2eff18b05ca6/muse4ai-linux-x64.tar.gz",
    "bytes": 140521032,
    "sha256": "55a7a69588d4f199c7e4edbde5657be3fc0377a73494867265486139c0a4ad96"
  },
  "mac": {
    "url": "/__l5e/assets-v1/b2f60f6f-5543-44cf-a496-d90bdee3d5ba/muse4ai-mac-arm64.zip",
    "bytes": 136665229,
    "sha256": "6bb0716e556ca916f651b7d3c2f03be38365eaefcb92905f8525a0db27785ec8"
  },
  "notes": [
    {
      "en": "Saved secrets: a malformed vault or an unreadable entry is reported without overwriting the existing file. Failed writes preserve the previous file (issue #55; thanks to 20241714221, PR #57).",
      "vi": "Bí mật đã lưu: tệp hỏng hoặc mục không đọc được sẽ báo lỗi thay vì ghi đè tệp cũ; ghi thất bại vẫn giữ bản trước (issue #55; cảm ơn 20241714221, PR #57).",
      "zh": "已保存的机密：损坏的文件或无法读取的条目会报告错误，不会覆盖原文件；写入失败时保留原文件（issue #55；感谢 20241714221，PR #57）。",
      "ja": "保存した秘密情報：破損したファイルや読み取れない項目は元のファイルを上書きせずにエラーを報告します。書き込みに失敗しても元のファイルを保持します（issue #55、20241714221 に感謝、PR #57）。",
      "ar": "الأسرار المحفوظة: يُبلّغ عن الملف التالف أو الإدخال غير المقروء دون استبدال الملف الموجود. فشل الكتابة يحافظ على الملف السابق (issue #55؛ شكرًا لـ20241714221، PR #57)."
    },
    {
      "en": "After manual control, accounts retain their paused, cooling-down or limited state. If hiding the Muse window fails, Done can be retried without releasing control early (thanks to LY-19418, PR #54, with maintainer follow-ups).",
      "vi": "Sau điều khiển thủ công, tài khoản giữ đúng trạng thái tạm dừng, nghỉ hoặc hết hạn mức. Nếu chưa ẩn được cửa sổ Muse, có thể bấm Đã xong lại mà không nhả quyền quá sớm (cảm ơn LY-19418, PR #54, kèm phần sửa bổ sung).",
      "zh": "手动控制结束后，账户保留暂停、冷却或限额状态。隐藏 Muse 窗口失败时可以重试“完成”，不会提前释放控制权（感谢 LY-19418，PR #54，另有维护者补充修复）。",
      "ja": "手動操作後、アカウントの一時停止、待機、上限到達の状態を維持します。Muse のウィンドウを隠せなかった場合、操作権を早く解放せずに「完了」を再試行できます（LY-19418 に感謝、PR #54、保守側の追加修正を含む）。",
      "ar": "بعد التحكم اليدوي، تحتفظ الحسابات بحالة الإيقاف أو الانتظار أو بلوغ الحد. إذا تعذّر إخفاء نافذة Muse، يمكن إعادة محاولة «تم» دون تحرير التحكم مبكرًا (شكرًا لـLY-19418، PR #54، مع إصلاحات إضافية)."
    },
    {
      "en": "Windows ZIP verification discovers runnable Python 3 correctly in the test environment (thanks to ZhangChengBo-NO1, PR #56).",
      "vi": "Kiểm tra gói ZIP Windows tìm đúng Python 3 chạy được trong môi trường kiểm thử (cảm ơn ZhangChengBo-NO1, PR #56).",
      "zh": "Windows ZIP 验证在测试环境中正确查找可运行的 Python 3（感谢 ZhangChengBo-NO1，PR #56）。",
      "ja": "Windows ZIP の検証で、テスト環境の実行可能な Python 3 を正しく見つけます（ZhangChengBo-NO1 に感謝、PR #56）。",
      "ar": "التحقق من ZIP على Windows يعثر على Python 3 القابل للتشغيل في بيئة الاختبار (شكرًا لـZhangChengBo-NO1، PR #56)."
    },
    {
      "en": "Unsigned Windows EXE/ZIP; the Linux x64 archive and the macOS zip are experimental. Every release's macOS zip is built, installed, started and quit on a macOS 15 machine; signing in to the real Muse on a Mac has not been tested by us.",
      "vi": "EXE/ZIP Windows chưa ký số; gói Linux x64 và gói zip macOS là bản thử nghiệm. Gói macOS của mỗi bản phát hành được dựng, cài, mở và thoát trên một máy macOS 15; đăng nhập Muse thật trên Mac thì chúng tôi chưa thử.",
      "zh": "Windows EXE/ZIP 未签名；Linux x64 压缩包和 macOS zip 为实验版。每个版本的 macOS zip 都会在一台 macOS 15 机器上构建、安装、启动并退出；在 Mac 上登录真正的 Muse，我们尚未测试。",
      "ja": "Windows EXE/ZIPは未署名で、Linux x64アーカイブとmacOS zipは実験版です。各リリースのmacOS zipは、macOS 15のマシンでビルド、インストール、起動、終了まで確認しています。Macで実際のMuseにサインインする検証は、私たちはまだ行っていません。"
    }
  ]
},
{
  "version": "2.1.1-beta.9",
  "date": "2027-01-01",
  "bytes": 177141423,
  "sha256": "9C6CEE482DFC5A9FDF7BB7D43FC40799634459FDAF1FE93001A69D0F2EFA62F7",
  "url": "/__l5e/assets-v1/1c12be07-3bfd-4e82-808c-0c4ec99f3613/muse4ai-setup-win-x64.exe",
  "linux": {
    "url": "/__l5e/assets-v1/7342f109-3958-436f-a150-dd0a03a16b22/muse4ai-linux-x64.tar.gz",
    "bytes": 140510906,
    "sha256": "5b236f72f48ee348ebb31650e62c8f1ab1d0cba9bdddcc125f622added45cbe5"
  },
  "mac": {
    "url": "/__l5e/assets-v1/0e54931c-02cf-482a-95dd-c6fb51a8ac74/muse4ai-mac-arm64.zip",
    "bytes": 136654472,
    "sha256": "51965ee5dcbf08ca6eda77a36e2a3f85f2566d1af3f219e30d11ec6e0a0bbf20"
  },
  "notes": [
    {
      "en": "Arabic interface: a shortened English request in the Queue keeps its cut-off mark at the end of the line, and a running time keeps its own order (23 s, no longer s 23).",
      "vi": "Giao diện tiếng Ả Rập: một câu lệnh tiếng Anh bị cắt ở Hàng chờ giờ giữ dấu ba chấm ở cuối dòng, và thời gian chạy giữ đúng thứ tự (23 s, không còn s 23).",
      "zh": "阿拉伯语界面：队列里被截断的英文请求现在把省略号留在行末，运行时间也保持自己的顺序（23 s，不再是 s 23）。",
      "ja": "アラビア語画面：キューで省略された英語の依頼文は行の末尾に三点リーフを保ち、実行時間も正しい順序で表示されます（23 s、s 23 にはなりません）。",
      "ar": "الواجهة العربية: طلب إنجليزي مقتضب في قائمة الانتظار يبقي علامة الحذف في نهاية السطر، والوقت المنقضي يحافظ على ترتيبه (23 s بدلًا من s 23)."
    },
    {
      "en": "The Arabic setup window keeps the version number in its own order in the title bar.",
      "vi": "Cửa sổ bộ cài tiếng Ả Rập giữ đúng thứ tự số phiên bản trên thanh tiêu đề.",
      "zh": "阿拉伯语安装程序的标题栏现在按正确顺序显示版本号。",
      "ja": "アラビア語のインストールウィザードのタイトルバーで、バージョン番号が正しい順序で表示されます。",
      "ar": "نافذة التثبيت بالعربية تحافظ على ترتيب رقم الإصدار في شريط العنوان."
    },
    {
      "en": "The app now tells Muse the system it actually runs on: a Linux or macOS build no longer announces itself as Windows (issue #52).",
      "vi": "App nay báo với Muse đúng hệ điều hành nó đang chạy: bản Linux hoặc macOS không còn tự nhận là Windows (issue #52).",
      "zh": "应用现在向 Muse 报告它实际运行的系统：Linux 或 macOS 版本不再自称 Windows（issue #52）。",
      "ja": "アプリが Muse に実際に動作しているシステムを報告するようになりました。Linux や macOS のビルドが Windows を名乗ることはなくなりました（issue #52）。",
      "ar": "يبلغ التطبيق الآن Muse بنظام التشغيل الذي يعمل عليه فعليًا: نسخة Linux أو macOS لم تعد تُعرّف نفسها كـ Windows (issue #52)."
    },
    {
      "en": "The proxy box now shows an address without a user name and password as an example, since those proxies work too (issue #52).",
      "vi": "Ô nhập proxy giờ có thêm ví dụ một địa chỉ không kèm tên đăng nhập và mật khẩu, vì những proxy như vậy vẫn dùng được (issue #52).",
      "zh": "代理输入框现在也显示不带用户名和密码的地址作为示例，因为这类代理同样可用（issue #52）。",
      "ja": "プロキシ入力欄に、ユーザー名とパスワードを付けないアドレスも例として表示されるようになりました。そうしたプロキシも使えます（issue #52）。",
      "ar": "حقل إدخال الوكيل يعرض الآن مثالًا بعنوان بلا اسم مستخدم وكلمة مرور، لأن هذه الوكائل تعمل أيضًا (issue #52)."
    },
    {
      "en": "Start-up waits for the operating system's key store to be ready before deciding whether secrets can be encrypted, instead of answering too early (issue #52).",
      "vi": "Lúc khởi động, app chờ két sắt của hệ thống sẵn sàng rồi mới quyết định có mã hoá được bí mật hay không, thay vì trả lời quá sớm (issue #52).",
      "zh": "启动时应用会等待系统密钥库就绪，再判断能否加密机密，而不是过早下结论（issue #52）。",
      "ja": "起動時に、システムのキーストアが準備できてから秘密情報の暗号化可否を判断するようになり、早すぎる判定はしなくなりました（issue #52）。",
      "ar": "عند الإقلاع، ينتظر التطبيق جهوزية مخزن مفاتيح نظام التشغيل قبل تقرير إمكانية تشفير الأسرار، بدلًا من الحكم مبكرًا (issue #52)."
    },
    {
      "en": "Unsigned Windows EXE/ZIP; the Linux x64 archive and the macOS zip are experimental. Every release's macOS zip is built, installed, started and quit on a macOS 15 machine; signing in to the real Muse on a Mac has not been tested by us.",
      "vi": "EXE/ZIP Windows chưa ký số; gói Linux x64 và gói zip macOS là bản thử nghiệm. Gói macOS của mỗi bản phát hành được dựng, cài, mở và thoát trên một máy macOS 15; đăng nhập Muse thật trên Mac thì chúng tôi chưa thử.",
      "zh": "Windows EXE/ZIP 未签名；Linux x64 压缩包和 macOS zip 为实验版。每个版本的 macOS zip 都会在一台 macOS 15 机器上构建、安装、启动并退出；在 Mac 上登录真正的 Muse，我们尚未测试。",
      "ja": "Windows EXE/ZIPは未署名で、Linux x64アーカイブとmacOS zipは実験版です。各リリースのmacOS zipは、macOS 15のマシンでビルド、インストール、起動、終了まで確認しています。Macで実際のMuseにサインインする検証は、私たちはまだ行っていません。"
    }
  ]
},
{
  "version": "2.1.1-beta.6",
  "date": "2027-01-01",
  "bytes": 177127716,
  "sha256": "0AB02BC34A7449CA25FE6F2D0044B878247FA5FAC1C7F451E2F6630D9B21C98E",
  "url": "/__l5e/assets-v1/5ade0267-6901-4470-b573-6a2c30b51687/muse4ai-setup-win-x64.exe",
  "linux": {
    "url": "/__l5e/assets-v1/e3113394-b5cf-4463-b718-5d641bc502ec/muse4ai-linux-x64.tar.gz",
    "bytes": 140497751,
    "sha256": "9936a39d047b18b49a464bead8a609735486393258337d21c7fd6b798039d797"
  },
  "mac": {
    "url": "/__l5e/assets-v1/b2058a6b-7065-4588-a6e1-9e75135e4e54/muse4ai-mac-arm64.zip",
    "bytes": 136639984,
    "sha256": "a7ec753237f40dd66b873ba032820c5ec963ca17de447ac49cedadc1cb067ad2"
  },
  "notes": [
    {
      "en": "Proxy check (issue #46, thanks to AngelaHelloKittyBaby, PR #48): a proxy is judged by whether it reaches Muse. When the IP lookup service is down or rate-limited, a working proxy is no longer shown as broken; the last known exit IP and country are kept.",
      "vi": "Kiểm tra proxy (issue #46, cảm ơn AngelaHelloKittyBaby, PR #48): proxy được đánh giá theo việc có tới được Muse hay không. Khi dịch vụ tra IP lỗi hoặc giới hạn lượt, proxy đang chạy tốt không còn bị báo hỏng; IP ra và quốc gia đã biết được giữ lại.",
      "zh": "代理检查（issue #46，感谢 AngelaHelloKittyBaby，PR #48）：以代理能否连到 Muse 为准。IP 查询服务出错或限流时，正常的代理不再被标为故障；已知的出口 IP 和国家会保留。",
      "ja": "プロキシの確認（issue #46、AngelaHelloKittyBabyに感謝、PR #48）：プロキシはMuseに到達できるかどうかで判定します。IP照会サービスが停止中またはレート制限中でも、正常なプロキシが故障と表示されることはなくなり、最後に確認した出口IPと国は保持されます。",
      "ar": "فحص الوكيل (issue #46، شكرًا لـ AngelaHelloKittyBaby، PR #48): يُحكم على الوكيل بحسب وصوله إلى Muse. عند تعطّل خدمة الاستعلام عن IP أو تقييدها، لم يعد الوكيل السليم يظهر معطّلًا؛ ويُحتفظ بآخر عنوان IP خارجي وبلد معروفين."
    },
    {
      "en": "Connected apps (issue #45): when an app asks to create, the consent page lets you choose View only or View and create; Manage employees needs its own tick. A new option, Status only over MCP, keeps download links, previews, file names, prompts and answers out of the agent's conversation.",
      "vi": "App đã kết nối (issue #45): khi một app xin quyền tạo, trang đồng ý cho chọn Chỉ xem hoặc Xem và tạo; Quản lý nhân viên phải tích riêng. Lựa chọn mới Chỉ trả trạng thái qua MCP giữ link tải, ảnh xem trước, tên tệp, prompt và câu trả lời ngoài hội thoại của agent.",
      "zh": "已连接的应用（issue #45）：应用请求创建权限时，授权页面可选择“仅查看”或“查看和创建”；“管理员工”需单独勾选。新增选项“MCP 仅返回状态”，下载链接、预览、文件名、提示词和回答不会进入智能体的对话。",
      "ja": "接続済みアプリ（issue #45）：アプリが作成権限を求めたとき、同意ページで「閲覧のみ」または「閲覧と作成」を選べます。「社員の管理」は個別のチェックが必要です。新しい選択肢「MCPでは状態のみ」を使うと、ダウンロードリンク、プレビュー、ファイル名、プロンプト、回答がエージェントの会話に入りません。",
      "ar": "التطبيقات المتصلة (issue #45): عندما يطلب تطبيق صلاحية الإنشاء، تتيح صفحة الموافقة اختيار «عرض فقط» أو «عرض وإنشاء»؛ و«إدارة الموظفين» تحتاج إلى تحديد مستقل. الخيار الجديد «الحالة فقط عبر MCP» يُبقي روابط التنزيل والمعاينات وأسماء الملفات والموجّهات والإجابات خارج محادثة الوكيل."
    },
    {
      "en": "Thanks to bigxinyuan222 (PR #51): when Auto cannot start because the ready accounts are kept for employees, the composer and the job card say so and offer to pick an account, instead of waiting silently.",
      "vi": "Cảm ơn bigxinyuan222 (PR #51): khi Tự động chưa thể bắt đầu vì các tài khoản sẵn sàng đang dành cho nhân viên, ô soạn và thẻ việc nói rõ lý do và cho chọn tài khoản, thay vì chờ im lặng.",
      "zh": "感谢 bigxinyuan222（PR #51）：就绪账号已为员工保留、自动分配无法开始时，输入区和任务卡片会说明原因并提供选择账号的入口，不再默默等待。",
      "ja": "bigxinyuan222に感謝します（PR #51）。準備完了のアカウントが社員用に確保されていて自動割り当てを開始できない場合、入力欄とジョブカードに理由が表示され、アカウントを選べます。黙って待ち続けることはありません。",
      "ar": "شكرًا لـ bigxinyuan222 (PR #51): عندما لا يستطيع التوزيع التلقائي البدء لأن الحسابات الجاهزة محجوزة للموظفين، يوضّح مربع الكتابة وبطاقة المهمة السبب ويعرضان اختيار حساب، بدل الانتظار بصمت."
    },
    {
      "en": "Thanks to LY-19418 (PR #49): a job resent after \"needs review\" is checked against Muse again instead of staying in \"submitting\". Thanks to kingdream-cn (PR #50, PR #53): on Linux a refused privileged port is no longer reported as \"port 80 is busy\", and the built-in browser sends a valid Accept-Language header.",
      "vi": "Cảm ơn LY-19418 (PR #49): việc được gửi lại sau \"cần xem lại\" được đối soát lại với Muse thay vì đứng ở \"đang gửi\". Cảm ơn kingdream-cn (PR #50, PR #53): trên Linux, cổng đặc quyền bị từ chối không còn bị báo là \"cổng 80 đang bận\", và trình duyệt trong app gửi header Accept-Language hợp lệ.",
      "zh": "感谢 LY-19418（PR #49）：“需要复核”后重新发送的任务会再次与 Muse 核对，不再停在“提交中”。感谢 kingdream-cn（PR #50、PR #53）：在 Linux 上，特权端口被拒绝不再被报告为“80 端口被占用”，内置浏览器发送的 Accept-Language 请求头格式正确。",
      "ja": "LY-19418に感謝します（PR #49）。「要確認」の後に再送したジョブは、「送信中」のまま止まらず、Museと再度照合されます。kingdream-cnに感謝します（PR #50、PR #53）。Linuxで特権ポートが拒否された場合に「ポート80が使用中」と表示されなくなり、内蔵ブラウザーは正しい形式のAccept-Languageヘッダーを送信します。",
      "ar": "شكرًا لـ LY-19418 (PR #49): المهمة التي يُعاد إرسالها بعد «تحتاج إلى مراجعة» تُطابَق مع Muse من جديد بدل أن تبقى في «جارٍ الإرسال». شكرًا لـ kingdream-cn (PR #50 وPR #53): على Linux لم يعد رفض المنفذ ذي الامتياز يُعرض على أنه «المنفذ 80 مشغول»، والمتصفح المدمج يرسل ترويسة Accept-Language صحيحة."
    },
    {
      "en": "Unsigned Windows EXE/ZIP; the Linux x64 archive and the macOS zip are experimental. Every release's macOS zip is built, installed, started and quit on a macOS 15 machine; signing in to the real Muse on a Mac has not been tested by us.",
      "vi": "EXE/ZIP Windows chưa ký số; gói Linux x64 và gói zip macOS là bản thử nghiệm. Gói macOS của mỗi bản phát hành được dựng, cài, mở và thoát trên một máy macOS 15; đăng nhập Muse thật trên Mac thì chúng tôi chưa thử.",
      "zh": "Windows EXE/ZIP 未签名；Linux x64 压缩包和 macOS zip 为实验版。每个版本的 macOS zip 都会在一台 macOS 15 机器上构建、安装、启动并退出；在 Mac 上登录真正的 Muse，我们尚未测试。",
      "ja": "Windows EXE/ZIPは未署名で、Linux x64アーカイブとmacOS zipは実験版です。各リリースのmacOS zipは、macOS 15のマシンでビルド、インストール、起動、終了まで確認しています。Macで実際のMuseにサインインする検証は、私たちはまだ行っていません。"
    }
  ]
},
{
  "version": "2.1.1-beta.5",
  "date": "2026-12-29",
  "bytes": 177096816,
  "sha256": "A1195A931D409C38D34CAB08E72B18B4D9320FB18FC65BE7FF97DCBFF7BAAD1E",
  "url": "/__l5e/assets-v1/d2d52b29-b4db-4bd2-b8a9-1b7f485cbde3/muse4ai-setup-win-x64.exe",
  "linux": {
    "url": "/__l5e/assets-v1/694bcd71-7e58-49f2-a70e-932c9c6c2e41/muse4ai-linux-x64.tar.gz",
    "bytes": 140466044,
    "sha256": "517f5a1b36be0ea6f852b9b5916c68982f1134211f8a8c445b82898d04a30281"
  },
  "mac": {
    "url": "/__l5e/assets-v1/deb78d23-6c3b-4b69-849e-843d58d923c8/muse4ai-mac-arm64.zip",
    "bytes": 136607104,
    "sha256": "8c86b5dfa7f59dbc391832401057b676c8f02679f9dc495c9b6a52a0ce53a93f"
  },
  "notes": [
    {
      "en": "Thanks to x19af (PR #42): Arabic for the app, the installer and the in-app guide, with a right-to-left layout. Choose العربية in setup or in Settings › Language. The guide's screenshots stay in English for now.",
      "vi": "Cảm ơn x19af (PR #42): tiếng Ả Rập cho app, bộ cài và Hướng dẫn trong app, kèm bố cục phải-sang-trái. Chọn العربية khi cài hoặc trong Cài đặt › Ngôn ngữ. Ảnh chụp trong Hướng dẫn tạm dùng bản tiếng Anh.",
      "zh": "感谢 x19af（PR #42）：应用、安装程序和应用内指南新增阿拉伯语，并支持从右到左的布局。可在安装时或在“设置 › 语言”中选择 العربية。指南中的截图暂时使用英文版。",
      "ja": "x19afに感謝します（PR #42）。アプリ、インストーラー、アプリ内ガイドがアラビア語に対応し、右から左へのレイアウトで表示されます。インストール時、または「設定 › 言語」で العربية を選べます。ガイドのスクリーンショットは当面、英語版のままです。",
      "ar": "شكرًا لـ x19af (PR #42): العربية للتطبيق والمثبّت والدليل داخل التطبيق، مع تخطيط من اليمين إلى اليسار. اختر العربية في المثبّت أو في الإعدادات › اللغة. وتبقى لقطات الشاشة في الدليل بالإنجليزية حاليًا."
    },
    {
      "en": "Sign-in diagnostics (issue #44): while a Muse sign-in window is waiting, the app's log records which step it is at — connection, Muse's own error page, or session not ready — in status words only, never page text or cookies. A report can now show where sign-in stopped.",
      "vi": "Chẩn đoán đăng nhập (issue #44): trong lúc cửa sổ đăng nhập Muse đang chờ, nhật ký của app ghi nó đang ở bước nào — kết nối, trang lỗi của chính Muse, hay phiên chưa sẵn sàng — chỉ bằng từ trạng thái, không ghi nội dung trang hay cookie. Báo lỗi giờ chỉ ra được đăng nhập dừng ở đâu.",
      "zh": "登录诊断（issue #44）：在 Muse 登录窗口等待期间，应用日志会记录当前处于哪一步——连接、Muse 自身的错误页面，或会话尚未就绪——只记录状态词，绝不记录页面内容或 Cookie。反馈问题时可以看出登录停在了哪里。",
      "ja": "サインインの診断（issue #44）：Museのサインインウィンドウが待機している間、アプリのログに現在の段階（接続、Muse自身のエラーページ、セッション未準備）を記録します。記録するのは状態を表す語だけで、ページの内容やCookieは含みません。報告の際に、サインインがどこで止まったかを示せます。",
      "ar": "تشخيص تسجيل الدخول (issue #44): أثناء انتظار نافذة تسجيل دخول Muse، يسجّل سجل التطبيق الخطوة الحالية — الاتصال، أو صفحة الخطأ الخاصة بـ Muse، أو أن الجلسة غير جاهزة — بكلمات حالة فقط، دون نص الصفحة أو ملفات تعريف الارتباط. ويمكن للبلاغ الآن أن يبيّن أين توقف تسجيل الدخول."
    },
    {
      "en": "Eight library updates, including Electron 45.8.2 (PR #43).",
      "vi": "Cập nhật tám thư viện, trong đó có Electron 45.8.2 (PR #43).",
      "zh": "更新了八个库，包括 Electron 45.8.2（PR #43）。",
      "ja": "Electron 45.8.2を含む8つのライブラリを更新しました（PR #43）。",
      "ar": "ثمانية تحديثات للمكتبات، منها Electron 45.8.2 (PR #43)."
    },
    {
      "en": "Unsigned Windows EXE/ZIP; the Linux x64 archive and the macOS zip are experimental. Every release's macOS zip is built, installed, started and quit on a macOS 15 machine; signing in to the real Muse on a Mac has not been tested by us.",
      "vi": "EXE/ZIP Windows chưa ký số; gói Linux x64 và gói zip macOS là bản thử nghiệm. Gói macOS của mỗi bản phát hành được dựng, cài, mở và thoát trên một máy macOS 15; đăng nhập Muse thật trên Mac thì chúng tôi chưa thử.",
      "zh": "Windows EXE/ZIP 未签名；Linux x64 压缩包和 macOS zip 为实验版。每个版本的 macOS zip 都会在一台 macOS 15 机器上构建、安装、启动并退出；在 Mac 上登录真正的 Muse，我们尚未测试。",
      "ja": "Windows EXE/ZIPは未署名で、Linux x64アーカイブとmacOS zipは実験版です。各リリースのmacOS zipは、macOS 15のマシンでビルド、インストール、起動、終了まで確認しています。Macで実際のMuseにサインインする検証は、私たちはまだ行っていません。"
    }
  ]
},
{
  "version": "2.1.1-beta.4",
  "date": "2026-12-19",
  "bytes": 176172446,
  "sha256": "72CB1B61F23A186EAA2AEC7A29B09D66BDB5CD696D24231C431A829A263F6428",
  "url": "/__l5e/assets-v1/104ee8e7-607f-41c3-9d18-66ab2c0acdbd/muse4ai-setup-win-x64.exe",
  "linux": {
    "url": "/__l5e/assets-v1/2f5c9f7d-da84-41e0-a49c-2645307fdf0f/muse4ai-linux-x64.tar.gz",
    "bytes": 139398207,
    "sha256": "bfc25c5fa923320bf9a137f900bbe01711bc3acde50d917bc889ac0e438ed340"
  },
  "mac": {
    "url": "/__l5e/assets-v1/629ec2c4-00ae-4e06-8604-fae78457d8be/muse4ai-mac-arm64.zip",
    "bytes": 135629539,
    "sha256": "4144e1c1fdc1dd2b0607d16c9f0b91e3536da65badcd0caa53eb37b267f789db"
  },
  "notes": [
    {
      "en": "Thanks to samniu: an experimental macOS build for Apple silicon (PR #33) — an unsigned zip with an install script — and an opt-in direct connection for an account that should not use a proxy (PR #34). No account goes out without a proxy unless you add that entry in Settings › Proxy and choose it for that account.",
      "vi": "Cảm ơn samniu: bản macOS thử nghiệm cho máy Mac chip Apple (PR #33) — gói zip chưa ký số kèm tệp cài — và kết nối trực tiếp tuỳ chọn cho tài khoản không cần proxy (PR #34). Không tài khoản nào ra mạng thiếu proxy, trừ khi bạn tự thêm mục đó trong Cài đặt › Proxy và chọn nó cho tài khoản ấy.",
      "zh": "感谢 samniu：适用于 Apple 芯片的 macOS 实验版（PR #33）——未签名的 zip，附带安装脚本——以及为不需要代理的账号提供的可选直连（PR #34）。除非你在“设置 › 代理”中自行添加该条目并为该账号选择它，否则任何账号都不会在没有代理的情况下联网。",
      "ja": "samniuに感謝します。Appleシリコン向けのmacOS試験版（PR #33。未署名のzipとインストールスクリプト）と、プロキシを使わないアカウント向けのオプトインの直接接続（PR #34）が加わりました。「設定 › プロキシ」でその項目を自分で追加し、そのアカウントに選ばない限り、プロキシなしで通信するアカウントはありません。"
    },
    {
      "en": "Thanks to cmaguire001 (PR #35): the muse4ai wait and muse4ai task commands show the options Muse offers, and muse4ai reply CODE --pick N answers with one of them.",
      "vi": "Cảm ơn cmaguire001 (PR #35): lệnh muse4ai wait và muse4ai task hiện các lựa chọn Muse đưa ra, và muse4ai reply MÃ --pick N trả lời bằng một trong các lựa chọn đó.",
      "zh": "感谢 cmaguire001（PR #35）：muse4ai wait 和 muse4ai task 命令会显示 Muse 给出的选项，muse4ai reply CODE --pick N 可用其中一项作答。",
      "ja": "cmaguire001に感謝します（PR #35）。muse4ai wait と muse4ai task コマンドがMuseの提示した選択肢を表示し、muse4ai reply CODE --pick N でそのうちの1つを選んで返信できます。"
    },
    {
      "en": "Thanks to eltociear for the Japanese README (PR #15), Edson-Edwin for the guide's glossary fix (PR #21) and lunar-me for wording fixes (PR #7, #8, #9). Nine library updates, including Electron 45.7.0 (PR #32).",
      "vi": "Cảm ơn eltociear với README tiếng Nhật (PR #15), Edson-Edwin với bản sửa bảng thuật ngữ trong Hướng dẫn (PR #21) và lunar-me với các chỗ sửa câu chữ (PR #7, #8, #9). Cập nhật chín thư viện, trong đó có Electron 45.7.0 (PR #32).",
      "zh": "感谢 eltociear 贡献日文 README（PR #15）、Edson-Edwin 修复指南术语表（PR #21）以及 lunar-me 的措辞修正（PR #7、#8、#9）。更新了九个库，包括 Electron 45.7.0（PR #32）。",
      "ja": "日本語READMEを提供してくれたeltociear（PR #15）、ガイドの用語集を修正してくれたEdson-Edwin（PR #21）、文言を直してくれたlunar-me（PR #7、#8、#9）に感謝します。Electron 45.7.0を含む9つのライブラリを更新しました（PR #32）。"
    },
    {
      "en": "Unsigned Windows EXE/ZIP; the Linux x64 archive and the macOS zip are experimental. Every release's macOS zip is built, installed, started and quit on a macOS 15 machine; signing in to the real Muse on a Mac has not been tested by us.",
      "vi": "EXE/ZIP Windows chưa ký số; gói Linux x64 và gói zip macOS là bản thử nghiệm. Gói macOS của mỗi bản phát hành được dựng, cài, mở và thoát trên một máy macOS 15; đăng nhập Muse thật trên Mac thì chúng tôi chưa thử.",
      "zh": "Windows EXE/ZIP 未签名；Linux x64 压缩包和 macOS zip 为实验版。每个版本的 macOS zip 都会在一台 macOS 15 机器上构建、安装、启动并退出；在 Mac 上登录真正的 Muse，我们尚未测试。",
      "ja": "Windows EXE/ZIPは未署名で、Linux x64アーカイブとmacOS zipは実験版です。各リリースのmacOS zipは、macOS 15のマシンでビルド、インストール、起動、終了まで確認しています。Macで実際のMuseにサインインする検証は、私たちはまだ行っていません。"
    }
  ]
},
{
  "version": "2.1.1-beta.3",
  "date": "2026-12-18",
  "bytes": 176265535,
  "sha256": "6536C9A36A402CA13D631B0F22BB0862FCFEF9AFCE518FACED963357951BBD06",
  "url": "/__l5e/assets-v1/186b4959-5c2d-43ea-8412-521cec3297ed/muse4ai-setup-win-x64.exe",
  "linux": {
    "url": "/__l5e/assets-v1/525ae040-bd6a-493f-b159-842d2b6ef4a3/muse4ai-linux-x64.tar.gz",
    "bytes": 139577638,
    "sha256": "3b7dfb75066963c10f3886cc49157e1b58e873f0025c3dfdf842ab7f96156e31"
  },
  "notes": [
    {
      "en": "Thanks to samniu for PR #30: Settings → API & agent refreshes when an agent requests connection, showing the confirmation code without reopening the page.",
      "vi": "Cảm ơn samniu với PR #30: Cài đặt → API & agent tự làm mới khi agent xin kết nối, hiện mã xác nhận mà không cần mở lại trang.",
      "zh": "感谢 samniu 的 PR #30：代理请求连接时，“设置 → API 与代理”会自动刷新，无需重新打开页面即可显示确认码。",
      "ja": "PR #30を提供してくれたsamniuに感謝します。エージェントが接続を要求すると「設定 → APIとエージェント」が更新され、ページを開き直さずに確認コードが表示されます。"
    },
    {
      "en": "Unanswered connection requests disappear when their ten-minute lifetime expires; the connected-app list also refreshes when a connection is closed for token reuse. Includes all beta.2 Muse follow-up and remembered-login fixes.",
      "vi": "Yêu cầu kết nối chưa trả lời tự biến mất khi hết hạn mười phút; danh sách ứng dụng cũng cập nhật khi kết nối bị đóng do token dùng lại. Giữ mọi sửa Muse hỏi lại và đăng nhập đã nhớ của beta.2.",
      "zh": "未答复的连接请求在十分钟有效期结束后自动消失；因令牌重复使用而关闭连接时，已连接应用列表也会刷新。包含 beta.2 的 Muse 后续回复和记忆账号登录修复。",
      "ja": "未回答の接続要求は10分の有効期間後に消えます。トークンの再利用で接続が閉じられた際も接続済みアプリ一覧を更新します。beta.2のMuse追加返信と記憶済みログインの修正も含みます。"
    },
    {
      "en": "Unsigned Windows EXE/ZIP and experimental Linux x64 archive. No macOS package or CLI expansion in this release; separate community contributions remain under review when submitted.",
      "vi": "EXE/ZIP Windows chưa ký số và gói Linux x64 thử nghiệm. Bản này chưa có gói Mac hay mở rộng CLI; đóng góp cộng đồng riêng sẽ được kiểm khi gửi PR.",
      "zh": "提供未签名的 Windows EXE/ZIP 和实验性 Linux x64 压缩包。本版本没有 macOS 安装包或 CLI 扩展；其他社区贡献将在提交 PR 后审查。",
      "ja": "未署名のWindows EXE/ZIPと実験的なLinux x64アーカイブを提供します。この版にMac用パッケージやCLI機能拡張はありません。別のコミュニティ貢献はPR提出後に確認します。"
    }
  ]
},
{
  "version": "2.1.1-beta.2",
  "date": "2026-12-17",
  "bytes": 176261851,
  "sha256": "160539A1541E085710B98D81B7B192974BEAB0971422771DA8CDE04CDF08A117",
  "url": "/__l5e/assets-v1/ec7b1e7e-2b9d-49f2-bb87-2676a8f6fc92/muse4ai-setup-win-x64.exe",
  "linux": {
    "url": "/__l5e/assets-v1/367c4e20-56b7-43b2-a328-9a3bd74a02f8/muse4ai-linux-x64.tar.gz",
    "bytes": 139572809,
    "sha256": "8545bb3c5a8f065fb09a075dc20e1c893f5898ee74fa76243e2aa364bc729e3d"
  },
  "notes": [
    {
      "en": "Muse option widgets are returned as verified labels to the app and API/MCP agents. Choose a label or send your own answer in the same conversation. Media replies keep their text and choices even when no file was returned; this does not guarantee a video when Muse reports provider or region limits.",
      "vi": "Nút lựa chọn Muse được trả thành nhãn có kiểm tra cho app và agent API/MCP. Chọn nhãn hoặc gửi câu trả lời riêng trong cùng hội thoại. Việc ảnh/video giữ lời trả lời và lựa chọn ngay cả khi chưa có tệp; không bảo đảm tạo video khi Muse báo giới hạn nhà cung cấp hoặc vùng.",
      "zh": "Muse 选项以经过验证的标签返回给应用及 API/MCP 代理。可选择标签或在同一对话中发送自己的回答。即使未返回文件，媒体任务也保留文本和选项；Muse 报告供应商或地区限制时，不保证生成视频。",
      "ja": "Museの選択肢を検証済みラベルとしてアプリとAPI/MCPエージェントに返します。ラベルまたは自分の回答を同じ会話に送れます。ファイルが返らなくてもメディアタスクの文章と選択肢を保持します。提供元や地域の制限がある場合、動画生成は保証しません。"
    },
    {
      "en": "Per-task automatic follow-up is off by default. Opt in to let Muse choose within the original request, at most six additional turns in the same conversation. The counter survives restarting. Real Muse verification completed a two-turn lighting choice; six-turn limits, cancellation and restart were tested separately. Plain-text questions without structured options still need a person or external agent to reply.",
      "vi": "Tự quyết theo từng việc mặc định tắt. Bật để Muse chọn trong phạm vi đề bài gốc, tối đa sáu lượt mới cùng hội thoại; bộ đếm giữ khi mở lại app. Muse thật đã hoàn tất việc chọn ánh sáng qua hai lượt; giới hạn sáu lượt, huỷ và khởi động lại đã kiểm riêng. Câu hỏi chỉ có chữ, không có lựa chọn có cấu trúc, vẫn cần người dùng hoặc agent ngoài trả lời.",
      "zh": "每项任务的自动后续回复默认关闭。启用后，Muse 在原始请求范围内选择，同一对话最多增加六轮，重启后保留计数。真实 Muse 已完成两轮灯光选择；六轮上限、取消和重启另有测试。没有结构化选项的纯文本问题仍需用户或外部代理回答。",
      "ja": "タスクごとの自動追加返信は初期状態でオフです。有効にすると元の依頼の範囲内でMuseが選び、同じ会話で最大6回追加返信します。再起動後も回数を保持します。実際のMuseで2往復の照明選択を確認しました。6回の上限、キャンセル、再起動は別途テスト済みです。構造化された選択肢のない文章だけの質問は、ユーザーまたは外部エージェントの返信が必要です。"
    },
    {
      "en": "Includes the large-reference and remembered-login fixes from beta.1. Real Windows login recovery used one click and verified the session; passwords and verification remain user-controlled. Updated desktop dependencies passed the vulnerability audit. Unsigned Windows EXE/ZIP and experimental Linux x64 archive; no macOS package is announced.",
      "vi": "Bao gồm sửa ảnh tham chiếu lớn và đăng nhập đã nhớ của beta.1. Kiểm thật Windows đã tự bấm một lần và xác minh phiên; mật khẩu và xác minh vẫn do người dùng xử lý. Phụ thuộc desktop đã cập nhật và qua kiểm lỗ hổng. EXE/ZIP Windows chưa ký số, Linux x64 thử nghiệm; chưa công bố bản Mac.",
      "zh": "包含 beta.1 的大参考图和记忆账号登录修复。Windows 实测通过一次点击恢复登录并验证会话；密码和身份验证仍由用户处理。桌面依赖已更新并通过漏洞检查。提供未签名的 Windows EXE/ZIP 和实验性 Linux x64 压缩包；尚未发布 macOS 软件包。",
      "ja": "beta.1の大きな参照画像と記憶済みログインの修正を含みます。Windows実測では1回のクリックでログインを復帰し、セッションを確認しました。パスワードと本人確認はユーザーが行います。デスクトップ依存関係を更新し、脆弱性検査を通過しました。未署名のWindows EXE/ZIPと実験的なLinux x64アーカイブを提供します。Mac版はまだ公開していません。"
    }
  ]
},
  {
    version: "2.1.1-beta.1",
    date: "2026-12-17",
    bytes: 176250743,
    sha256: "FBBED1C8CD6F0F356A170763C73641E680B3FA07C7DDFEB69FA24BB38D244338",
    url: "/__l5e/assets-v1/d4fa1173-2a41-4384-bc21-312f8d0a4c12/muse4ai-setup-win-x64.exe",
    linux: {
      url: "/__l5e/assets-v1/207d2677-18b6-4ed4-92cd-099514e25d86/muse4ai-linux-x64.tar.gz",
      bytes: 139559669,
      sha256: "4fdfecf01f0ac2fc67e140f8a1b6863e31d3185bc60af119d732e266ee82a438",
    },
    notes: [
      {
        en: "Large PNG/JPEG references are resized to fit Muse's direct channel without changing the original file. Live Windows checks produced videos from 5 MB and 7.49 MB inputs. A video showing only its cover is no longer immediately rejected as an image; the page is reopened once before a bounded review handoff.",
        vi: "Ảnh tham chiếu PNG/JPEG lớn được thu cho vừa kênh trực tiếp của Muse, không đổi tệp gốc. Kiểm thật trên Windows đã tạo video từ ảnh 5 MB và 7,49 MB. Video mới hiện ảnh bìa không còn bị kết luận ngay là ảnh; app mở lại trang một lần trước khi hết thời gian và chuyển Cần xem.",
        zh: "较大的 PNG/JPEG 参考图会缩小以符合 Muse 直连通道的限制，原始文件保持不变。Windows 实测已从 5 MB 和 7.49 MB 的图片生成视频。仅显示封面的视频不会立即被判定为图片；应用会重新打开页面一次，超时后交由用户检查。",
        ja: "大きなPNG/JPEG参照画像は、元のファイルを変更せずにMuseの直接接続に収まるよう縮小します。Windowsで5 MBと7.49 MBの画像から動画を生成できました。表紙だけ表示された動画を直ちに画像と判定せず、ページを一度開き直し、制限時間後は確認待ちにします。",
      },
      {
        en: "After a session expires, the app attempts Log in once only when Muse offers one remembered account. Passwords, verification and account switching remain user-controlled. Two signed-out accounts correctly handed back to the user when no remembered-login offer was available; successful automatic recovery still needs live verification.",
        vi: "Khi hết phiên, app thử Log in đúng một lần nếu Muse đưa ra một tài khoản đã nhớ. Mật khẩu, xác minh và đổi tài khoản vẫn do người dùng xử lý. Hai tài khoản hết phiên đã được trả lại cho người dùng đúng khi không có thẻ đăng nhập đã nhớ; trường hợp tự vào thành công còn cần kiểm thật.",
        zh: "会话过期后，只有当 Muse 显示一个已记住的账号时，应用才会尝试登录一次。密码、验证和切换账号仍由用户处理。两个已退出登录的账号在没有可用登录卡片时正确交回用户处理；自动恢复成功的场景仍需实测。",
        ja: "セッション切れ後、Museが記憶済みアカウントを一つ表示した場合に限り、ログインを一度試します。パスワード、本人確認、アカウント切り替えはユーザーが行います。記憶済みログインの提示がない二つのアカウントは正しくユーザーに引き継がれました。自動復帰に成功するケースは実環境での確認が必要です。",
      },
      {
        en: "Unsigned Windows EXE and ZIP, plus experimental Linux x64 archive. Native Muse option buttons and per-task autonomous follow-up are not included in this release.",
        vi: "Có EXE và ZIP Windows chưa ký số, cùng gói Linux x64 thử nghiệm. Bản này chưa có nút lựa chọn Muse và tự quyết theo từng việc.",
        zh: "提供未签名的 Windows EXE、ZIP 和实验性 Linux x64 压缩包。本版本尚不包含 Muse 原生选项按钮和每项任务的自动后续回复。",
        ja: "未署名のWindows EXEとZIP、実験的なLinux x64アーカイブを提供します。この版にはMuseの選択肢ボタンとタスク単位の自律的な追加返信は含まれていません。",
      },
    ],
  },
  {
  "version": "2.1.0-beta.4",
  "date": "2026-12-15",
  "bytes": 176240355,
  "sha256": "35DBEDEA0348BD9932027436D29D54DA0096B059BCD06FDCFD938A64D9B19C28",
  "url": "/__l5e/assets-v1/f6d2bf11-62d6-4ebe-ac77-518e7770d8c8/muse4ai-setup-win-x64.exe",
  "linux": {
    "url": "/__l5e/assets-v1/cb477c49-5679-4c81-b2d2-26c4d3446cc5/muse4ai-linux-x64.tar.gz",
    "bytes": 139543520,
    "sha256": "2164ab0c7e3464a4c44f21c49ce06787cbcc87f290397975b1ca16ca66eaaf23"
  },
  "notes": [
    {
      "en": "Simplified Chinese and Japanese join English and Vietnamese across the app, website and built-in guide. Choose your language in setup or change it in Settings; updating keeps your saved language and local data.",
      "vi": "Tiếng Trung giản thể và tiếng Nhật được thêm bên cạnh Anh và Việt trên app, website và hướng dẫn tích hợp. Chọn ngôn ngữ trong bộ cài hoặc đổi ở Cài đặt; cập nhật giữ lựa chọn đã lưu và dữ liệu trên máy.",
      "zh": "应用、网站和内置指南新增简体中文和日语，保留英语与越南语。可在安装程序中选择语言，或在设置中更改；更新会保留已保存的语言和本地数据。",
      "ja": "アプリ、ウェブサイト、内蔵ガイドに簡体字中国語と日本語を追加しました。英語とベトナム語も引き続き使えます。インストーラーまたは設定で言語を選択できます。更新時は保存した言語とローカルデータを保持します。"
    },
    {
      "en": "The built-in Muse account browser sends the interface language to websites. External pages may still follow the language saved in your Muse account. Screenshots and sample films on the Chinese and Japanese pages currently use English.",
      "vi": "Trình duyệt tài khoản Muse tích hợp gửi ngôn ngữ giao diện đến website. Trang ngoài vẫn có thể ưu tiên ngôn ngữ đã lưu trong tài khoản Muse. Ảnh hướng dẫn và phim minh hoạ trên trang Trung/Nhật tạm dùng bản tiếng Anh.",
      "zh": "内置 Muse 账号浏览器会向网站发送界面语言。外部页面仍可能优先使用 Muse 账号中保存的语言。中文和日语页面目前使用英文截图与示例视频。",
      "ja": "内蔵Museアカウントブラウザーは、ウェブサイトにインターフェースの言語を送信します。外部ページではMuseアカウントに保存された言語が優先される場合があります。中国語・日本語ページのスクリーンショットとサンプル動画は、現在英語版を使用しています。"
    },
    {
      "en": "Thanks to BlindTechLab for the Simplified Chinese contribution in PR #25. Japanese translations received automated checks and a wording review, but have not been reviewed by a native speaker. Community corrections are welcome.",
      "vi": "Cảm ơn BlindTechLab đã đóng góp tiếng Trung giản thể trong PR #25. Bản dịch Nhật đã được kiểm tự động và hiệu đính câu chữ, nhưng chưa có người bản ngữ duyệt. Mọi góp ý từ cộng đồng đều được hoan nghênh.",
      "zh": "感谢 BlindTechLab 在 PR #25 中贡献简体中文翻译。日语翻译经过自动检查和文字校对，但尚未由母语使用者审核。欢迎社区提出修正建议。",
      "ja": "PR #25で簡体字中国語の翻訳を提供してくださったBlindTechLabに感謝します。日本語訳は自動チェックと表現の見直しを行いましたが、日本語母語話者によるレビューはまだありません。コミュニティからの修正提案を歓迎します。"
    }
  ]
},
  {
    version: "2.1.0-beta.3",
    date: "2026-12-08",
    bytes: 175060587,
    sha256: "C44E8275B99687E57A81238B4FB2DFA8CE1BA3115135CE62E0DC649D609A11C8",
    url: "/__l5e/assets-v1/ad6c4be7-6be6-4dbe-be7c-cd30147101a2/muse4ai-setup-win-x64.exe",
    linux: {
      url: "/__l5e/assets-v1/b483131a-eb09-4d43-8a47-e524904a81d7/muse4ai-linux-x64.tar.gz",
      bytes: 138385198,
      sha256: "22db47e9a8b5f94deba96d55c0b392dec4a9e2aa0779045d0aa0b0c746ff8634",
    },
    notes: [
      { en: "Adding or opening an account behind a proxy that does not answer no longer looks like nothing happened or shows a blank window. The Muse window opens straight away and, if the page cannot load, explains that the proxy failed, what to check and offers Try again. The app never switches to a direct connection on its own.", vi: "Thêm hoặc mở một tài khoản dùng proxy không phản hồi không còn trông như không có gì xảy ra hay hiện cửa sổ trắng. Cửa sổ Muse mở ngay và, nếu trang không tải được, báo rõ proxy bị lỗi, cần kiểm gì và có nút Thử lại. App không bao giờ tự chuyển sang kết nối trực tiếp." },
      { en: "The account and its proxy are now marked as having a proxy error, with a notice in English or Vietnamese, instead of the sign-in ending silently.", vi: "Tài khoản và proxy của nó giờ được đánh dấu lỗi proxy, kèm thông báo tiếng Việt hoặc tiếng Anh, thay vì luồng đăng nhập kết thúc lặng lẽ." },
      { en: "Settings › Proxies: tick several proxies, then Check selected or Delete selected. Deleting stops before removing anything if one of them is serving a busy account.", vi: "Cài đặt › Proxy: tích chọn nhiều proxy rồi Kiểm đã chọn hoặc Xoá đã chọn. Lệnh xoá dừng trước khi xoá bất cứ thứ gì nếu một proxy đang phục vụ tài khoản đang bận." },
      { en: "Updating from 2.1.0-beta.2 keeps your accounts, employees, queue and library, and you can still go back from Settings › About.", vi: "Cập nhật từ 2.1.0-beta.2 vẫn giữ tài khoản, nhân viên, hàng chờ và thư viện của bạn, và vẫn quay lại bản trước được trong Cài đặt › Giới thiệu." },
    ],
  },
  {
    version: "2.1.0-beta.2",
    date: "2026-12-07",
    bytes: 175053033,
    sha256: "97D0AF758F3D8B8A08CD248A65983C425D002FC1EDBD084EAD28C209CAFD9A9B",
    url: "/__l5e/assets-v1/6fb8a21c-fb8d-4cee-b525-001b061ae081/muse4ai-setup-win-x64.exe",
    linux: {
      url: "/__l5e/assets-v1/4a6b1e63-b8f0-4719-825e-3393bc8594eb/muse4ai-linux-x64.tar.gz",
      bytes: 138374086,
      sha256: "54d4ab011b7725c0b12617200860dbe248b4bf82864a92c2a8b0882d5d6ea93d",
    },
    notes: [
      { en: "For AI agents: an agent can now tidy up after itself. With DELETE /v1/assets/{id} or the MCP tool muse_delete_output, a key or a connected app moves a result it created to your computer's Recycle Bin. Nothing is erased for good: you can put the file back from the Recycle Bin, and the task stays in the queue.", vi: "Cho AI agent: agent giờ tự dọn được phần mình tạo ra. Với DELETE /v1/assets/{id} hoặc công cụ MCP muse_delete_output, một khoá hay một ứng dụng đã kết nối chuyển kết quả do chính nó tạo vào Thùng rác của máy bạn. Không có gì bị xoá hẳn: bạn lấy lại tệp từ Thùng rác được, và việc vẫn nằm trong Hàng chờ." },
      { en: "An agent can only remove its own results. Files made by another key, by you in the app or by an employee's task are out of its reach, and so is a video that a running extension chain still needs. No new permission is added: this is part of “create”, and a read-only key cannot do it.", vi: "Agent chỉ bỏ được kết quả của chính nó. Tệp do khoá khác tạo, do bạn tạo trong app hay của việc giao cho nhân viên đều nằm ngoài tầm với, và video mà một chuỗi kéo dài đang chạy còn cần cũng vậy. Không thêm quyền mới: việc này thuộc quyền “tạo”, khoá chỉ xem không làm được." },
      { en: "Settings › API & agent › API call log now shows the name of a connected app on each of its calls instead of “—”, so you can see who created or removed what.", vi: "Cài đặt › API & agent › Nhật ký gọi API giờ ghi tên ứng dụng đã kết nối ở từng lời gọi của nó thay cho dấu “—”, để bạn biết ai đã tạo hay bỏ thứ gì." },
      { en: "Updating from 2.1.0-beta.1 keeps your accounts, employees, queue and library. This version does not change the app's data, so you can still go back to 2.1.0-beta.1 from Settings › About.", vi: "Cập nhật từ 2.1.0-beta.1 vẫn giữ tài khoản, nhân viên, hàng chờ và thư viện của bạn. Bản này không đổi dữ liệu của app, nên bạn vẫn quay lại 2.1.0-beta.1 được trong Cài đặt › Giới thiệu." },
    ],
  },
  {
    version: "2.1.0-beta.1",
    date: "2026-12-07",
    bytes: 174920148,
    sha256: "939939A16E0E8AD03322727FF572160E31C17C6A0B6AF6B8B7A05BE22080C109",
    url: "/__l5e/assets-v1/731a4e8a-ed35-4cc1-9e5c-aeb355f5bb49/muse4ai-setup-win-x64.exe",
    linux: {
      url: "/__l5e/assets-v1/43f1cfb1-9991-4bba-bba4-94b4152422f6/muse4ai-linux-x64.tar.gz",
      bytes: 137998343,
      sha256: "c17e7a694efb2299443391b2f1b706979075985fc1efc907e8d4ab569641f863",
    },
    notes: [
      { en: "New: Muse employees. Give the identity, memory and skills that live in a Muse account a name, and Muse4AI keeps a copy of them on your computer: backups you can restore, files you can read and edit, and a ZIP you can export or import.", vi: "Mới: Nhân viên Muse. Đặt tên cho phần danh tính, bộ nhớ và skill đang nằm trong một tài khoản Muse, Muse4AI giữ một bản trên máy bạn: có bản sao lưu để khôi phục, có tệp để xem và sửa, có gói ZIP để xuất hoặc nhập." },
      { en: "Assign tasks to an employee and follow each one by its task code (such as V-0001): status, result, follow-up messages in the same conversation, cancel and run again. One employee can work on several tasks at once, up to the account's “Maximum concurrent jobs” setting (1–20, default 10).", vi: "Giao việc cho nhân viên và theo dõi từng việc bằng mã việc (ví dụ V-0001): trạng thái, kết quả, nhắn tiếp trong cùng hội thoại, huỷ và chạy lại. Một nhân viên làm được nhiều việc cùng lúc, tối đa bằng mục “Tối đa việc cùng lúc” của tài khoản (1–20, mặc định 10)." },
      { en: "Move an employee to another of your Muse accounts in seven checked steps: the target account is backed up first, you choose Load on top or Clean, then load, every file is read back and compared, and you can undo. Old conversations stay in the old account. This is for moving your own work between your own accounts, not for getting around Muse's limits or terms.", vi: "Chuyển nhân viên sang một tài khoản Muse khác của bạn qua bảy bước có kiểm: tài khoản đích được sao lưu trước, bạn chọn Nạp thêm hoặc Làm sạch rồi nạp, từng tệp được đọc lại và so khớp, và có thể hoàn tác. Hội thoại cũ ở lại tài khoản cũ. Tính năng này để chuyển việc của chính bạn giữa các tài khoản của bạn, không phải để vượt hạn mức hay điều khoản của Muse." },
      { en: "For AI agents: new REST routes and MCP tools for employees and tasks, behind a separate “staff” permission that you grant per key or per connected app, plus a muse4ai command line for Windows and Linux.", vi: "Cho AI agent: thêm tuyến REST và công cụ MCP cho nhân viên và việc, nằm sau một quyền “staff” riêng do bạn cấp cho từng khoá hoặc từng ứng dụng kết nối; kèm dòng lệnh muse4ai cho Windows và Linux." },
      { en: "An experimental Linux build (x64, tar.gz) is now on the download page. It is the same app; signing in to Muse on Linux needs a screen and has not been tested by us with the real Muse yet.", vi: "Trang tải về giờ có bản Linux thử nghiệm (x64, tar.gz). Đây vẫn là app đó; đăng nhập Muse trên Linux cần màn hình và chúng tôi chưa thử với Muse thật." },
      { en: "Accounts whose Muse machine was asleep no longer pause themselves after a few failed connections: the app wakes the machine, waits for it, and replaces a hidden Muse page that failed to load when the app started.", vi: "Tài khoản có máy Muse đang ngủ không còn tự tạm dừng sau vài lần kết nối hỏng: app đánh thức máy, chờ máy sẵn sàng và thay trang Muse ẩn bị tải hỏng lúc app khởi động." },
      { en: "Connecting an agent without a key (OAuth) no longer stops with 403 on the approval page. MCP clients now get caching hints for the tool list, and the app's built-in browser engine is updated to Electron 45.5.0.", vi: "Kết nối agent không cần khoá (OAuth) không còn dừng với lỗi 403 ở trang đồng ý. Ứng dụng MCP giờ nhận gợi ý lưu đệm cho danh sách công cụ, và lõi trình duyệt bên trong app được cập nhật lên Electron 45.5.0." },
      { en: "Updating keeps your accounts, queue and library. The first start upgrades the app's data once and makes a backup first; after that, “go back to the previous version” is not offered for 2.0.0-beta.35, because that version cannot read the upgraded data.", vi: "Cập nhật vẫn giữ tài khoản, hàng chờ và thư viện của bạn. Lần mở đầu tiên app nâng cấp dữ liệu một lần và sao lưu trước; sau đó mục “quay lại bản trước” không hiện cho 2.0.0-beta.35 vì bản đó không đọc được dữ liệu đã nâng cấp." },
    ],
  },
  {
    version: "2.0.0-beta.35",
    date: "2026-11-10",
    bytes: 171759492,
    sha256: "D485A6A635257183DC7821E4636B7472242017E06A54FA71C0DDB59F6A519151",
    url: "/__l5e/assets-v1/aace6d3f-c440-4263-9bf4-9c29845d0207/muse4ai-setup-win-x64.exe",
    notes: [
      { en: "When one Muse account cannot connect, new jobs now go to your healthy accounts first. A job that has not been sent yet waits at most about a minute and a half, then moves to another account by itself — no more jobs stuck on “Preparing”.", vi: "Khi một tài khoản Muse không kết nối được, việc mới giờ được giao cho các tài khoản khoẻ trước. Việc chưa gửi đi chỉ chờ tối đa khoảng một phút rưỡi rồi tự chuyển sang tài khoản khác — không còn kẹt ở “Đang chuẩn bị”." },
      { en: "For AI agents: the REST API now also accepts request_id in the body (same as MCP), so one recipe works on both.", vi: "Cho AI agent: cổng REST giờ cũng nhận request_id trong nội dung gửi (giống MCP), một cách gọi dùng được cho cả hai." },
    ],
  },
  {
    version: "2.0.0-beta.34",
    date: "2026-11-06",
    bytes: 171756320,
    sha256: "B59214CAEDCF71C45F68DDC9ADFE0CCD405F8B9F941E07286A561D844B4655C5",
    url: "/__l5e/assets-v1/8670ef65-b3f2-4b3a-a2ec-5ed06c9a2dbb/muse4ai-setup-win-x64.exe",
    notes: [
      { en: "Muse4AI now checks for new versions by itself. When one is out, open Settings › About and choose Download and install: it downloads, checks the file, installs and opens again in about a minute — your accounts, queue and library stay as they are.", vi: "Muse4AI giờ tự kiểm tra bản mới. Khi có bản mới, mở Cài đặt › Giới thiệu và chọn Tải và cài: app tự tải, kiểm tệp, cài rồi mở lại sau khoảng một phút — tài khoản, hàng chờ và thư viện vẫn nguyên." },
      { en: "If a new version gives you trouble, go back to the previous one from the same screen. The app only offers this when that version can still read your data.", vi: "Nếu bản mới có vấn đề, bạn quay lại bản trước ngay trên màn hình đó. App chỉ mời quay lại khi bản đó còn đọc được dữ liệu của bạn." },
      { en: "Muse4AI now appears in Windows Settings › Apps. Uninstalling opens a small window in your language: your image and video library is always kept, and you choose whether to keep accounts and settings for later.", vi: "Muse4AI giờ có trong Cài đặt Windows › Ứng dụng. Khi gỡ, một cửa sổ nhỏ hiện bằng ngôn ngữ của bạn: thư viện ảnh và video luôn được giữ, còn tài khoản và cài đặt thì bạn chọn giữ lại hay xoá." },
      { en: "Pages opened from the Muse window now show each site's own icon on their tabs.", vi: "Các trang mở từ cửa sổ Muse giờ hiện biểu tượng riêng của từng trang trên thẻ tab." },
    ],
  },
  {
    version: "2.0.0-beta.33",
    date: "2026-11-06",
    bytes: 171737324,
    sha256: "C650505DD6BFFC6EDCE6E8ED3FB5843C62412CEDD43E3BCFFAFEF2E6E69C2C48",
    url: "/__l5e/assets-v1/ca7c4aba-2f74-4829-88d3-5a2ea37285d3/muse4ai-setup-win-x64.exe",
    notes: [
      { en: "If Muse4AI is open when you install, setup now closes it for you (the normal way, like choosing Quit) and carries on — no need to quit first.", vi: "Nếu Muse4AI đang mở lúc cài, bộ cài giờ tự đóng app (đóng bình thường, như khi chọn Thoát) rồi cài tiếp — không cần thoát trước nữa." },
      { en: "When setup cannot finish, it now tells you the real reason. It also works on computers where it is started from the newer PowerShell 7.", vi: "Khi không cài xong, bộ cài giờ nói rõ lý do. Bộ cài cũng chạy được trên máy mở nó từ PowerShell 7 đời mới." },
      { en: "A friendlier first screen in the installer, and the app's built-in browser engine (Electron 45.2.1) and other parts are updated to their latest patch releases.", vi: "Màn hình đầu của bộ cài thân thiện hơn; lõi trình duyệt bên trong app (Electron 45.2.1) và các thành phần khác được cập nhật lên bản vá mới nhất." },
    ],
  },
  {
    version: "2.0.0-beta.32",
    date: "2026-11-04",
    bytes: 171775932,
    sha256: "801F598845920E829EEA5AD4C98555F0600938D002AE132FA56AFD9661810274",
    url: null,
    notes: [
      { en: "When adding an account, each proxy now says which accounts already use it. Sharing a proxy is allowed — you just see it clearly.", vi: "Khi thêm tài khoản, mỗi proxy giờ ghi rõ đang dùng cho tài khoản nào. Vẫn dùng chung được — chỉ là nhìn ra rõ ràng." },
      { en: "In the Muse sign-in window, small pop-ups (like a tool's Connect or OAuth step) and links that open a new page now show up — the window itself stays as clean as before.", vi: "Trong cửa sổ đăng nhập Muse, cửa sổ nhỏ (như bước Connect hay OAuth của công cụ) và link mở trang mới giờ hiện được — cửa sổ chính vẫn gọn như cũ." },
    ],
  },
  {
    version: "2.0.0-beta.31",
    date: "2026-11-03",
    bytes: 171741048,
    sha256: "8BC00D84E495EDD18CDDFA3BF6D074F2FAF10FCB090F27308AB271F2A17B8B8A",
    url: null,
    notes: [
      { en: "Settings › API & agent now shows a no-key OAuth setup, and OAuth also works through your own domain, not only the temporary tunnel.", vi: "Cài đặt › API & agent giờ có mục kết nối không cần khoá (OAuth), và OAuth chạy được cả qua tên miền riêng chứ không chỉ đường tunnel tạm." },
    ],
  },
  {
    version: "2.0.0-beta.30",
    date: "2026-11-03",
    bytes: 171746215,
    sha256: "041A799FFE0FAAB007B30A1FEAB0DAA535090F56D9F6EC90D2C8717058CF53AE",
    url: null,
    notes: [
      { en: "Agents can now connect with OAuth: you approve each app by typing the 6-digit code shown in the Muse4AI window, and can disconnect it any time.", vi: "Agent giờ kết nối được bằng OAuth: bạn duyệt từng app bằng mã 6 số hiện trong cửa sổ Muse4AI, và ngắt được bất cứ lúc nào." },
    ],
  },
  {
    version: "2.0.0-beta.29",
    date: "2026-11-03",
    bytes: 171709298,
    sha256: "3BE1ADE96B0A3C235D2BC6D9AB6691B6A22A0B9DC782F5E701BDFA77E3EF600E",
    url: null,
    notes: [
      { en: "The installer now shows the app's own mascot art and friendly bilingual steps — no command window.", vi: "Bộ cài giờ hiện ảnh các bạn mascot của app cùng các bước song ngữ dễ chịu — không còn cửa sổ dòng lệnh." },
      { en: "A video made through HTTP/API can now be extended, and every step follows the video's own path.", vi: "Video tạo qua HTTP/API đã kéo dài được, và mỗi bước đi đúng đường của video nguồn." },
    ],
  },
  {
    version: "2.0.0-beta.28",
    date: "2026-11-03",
    bytes: null,
    sha256: null,
    url: null,
    notes: [
      { en: "Extend always follows the source video's path: agents calling REST or MCP never have to change an account setting.", vi: "Kéo dài luôn đi đúng đường của video nguồn: agent gọi qua REST hay MCP không cần đổi chế độ tài khoản." },
    ],
  },
  {
    version: "2.0.0-beta.27",
    date: "2026-11-03",
    bytes: null,
    sha256: null,
    url: null,
    notes: [
      { en: "The Extend button and the API say why a video cannot be extended before you click.", vi: "Nút Kéo dài và API nói rõ vì sao video không kéo dài được trước khi bạn bấm." },
      { en: "A video conversation now reports its extend steps and its newest video.", vi: "Hội thoại video nay báo các bước kéo dài và video mới nhất." },
    ],
  },
  {
    version: "2.0.0-beta.24",
    date: "2026-11-02",
    bytes: 162840722,
    sha256: "ED1D97D94111017F713D455479BE8A928FCAE7AAE6A8ADD966C981767DD5CE31",
    url: null,
    notes: [
      { en: "New name: Muse4AI (your data and settings stay where they were).", vi: "Tên mới: Muse4AI (dữ liệu và cài đặt của bạn giữ nguyên)." },
      { en: "Installer and app in English and Vietnamese.", vi: "Bộ cài và ứng dụng có tiếng Anh và tiếng Việt." },
    ],
  },
  {
    version: "2.0.0-beta.23",
    date: "2026-11-02",
    bytes: null,
    sha256: null,
    url: null,
    notes: [
      { en: "Queue shows a picture and the prompt for every job, with a quick preview on hover.", vi: "Hàng chờ hiện hình và prompt của từng việc, rê chuột để xem nhanh." },
      { en: "The whole app is available in English and Vietnamese; English is the default.", vi: "Toàn bộ ứng dụng có tiếng Anh và tiếng Việt; mặc định là tiếng Anh." },
      { en: "Faster Queue filtering and smooth scrolling with thousands of jobs.", vi: "Lọc Hàng chờ nhanh hơn, cuộn mượt với hàng nghìn việc." },
    ],
  },
  {
    version: "2.0.0-beta.19",
    date: "2026-11-02",
    bytes: null,
    sha256: null,
    url: null,
    notes: [
      { en: "Answers in Ask are shown as tidy articles (headings, lists, tables).", vi: "Câu trả lời trong Hỏi đáp hiện như bài viết gọn (tiêu đề, danh sách, bảng)." },
      { en: "Muse4AI now works with Muse only; support for another site was removed.", vi: "Muse4AI giờ chỉ làm việc với Muse; đã bỏ hỗ trợ một trang khác." },
    ],
  },
];

export const LATEST_RELEASE: Release = RELEASES[0] as Release;
